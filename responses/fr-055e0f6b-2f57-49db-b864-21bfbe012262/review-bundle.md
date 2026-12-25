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
  "seconds": 13.6,
  "detail": "run by the remote factory executor at 14b240e4c81919f5ef41bf28b9d3f241151c1ad0"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.2,
  "detail": "run by the remote factory executor at 14b240e4c81919f5ef41bf28b9d3f241151c1ad0"
 }
]
```

## lk-d37908bd-6a41-47d8-a8bc-1290f2f47b2b

- inputSha256: `45005c146f63568314158b8f830dc8ede9e44ce5dec02a1efc10571fa36e76e4`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-4676111a529899e1412e58ea (context), eu-construction-products-regulation-2024-3110/p-72d6e65c487b00ab20cc3034 (cited), eu-construction-products-regulation-2024-3110/p-9c3f5c07c3631fd46730dc3a (context), eu-construction-products-regulation-2024-3110/p-218c780402d675e28306fef8 (context), eu-construction-products-regulation-2024-3110/p-d27db463c9c43826ba194f26 (cited), eu-construction-products-regulation-2024-3110/p-7f6ff00a4480a3f58230b268 (context), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (context), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (cited), eu-construction-products-regulation-2024-3110/p-a15a9059c4e1af7f0f0083fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d37908bd-6a41-47d8-a8bc-1290f2f47b2b","kind":"exception","title":"CPR Article 61: for a bespoke non-series product the manufacturer may replace the performance assessment by specific technical documentation","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-72d6e65c487b00ab20cc3034","quote":"1. Als alternatief voor de vrijstelling in artikel 14, punt a), kan een fabrikant van een product dat voldoet aan de voorwaarden van artikel 14, punt a), de prestatiebeoordeling van het product vervangen door een specifiek deel in de in artikel 22, lid 3, bedoelde technische documentatie waaruit blijkt dat het product aan de toepasselijke eisen voldoet, waarbij de fabrikant gegevens verstrekt die gelijkwaardig zijn aan de gegevens die vereist zijn door deze verordening en de toepasselijke geharmoniseerde technische specificaties of het Europees beoordelingsdocument."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d27db463c9c43826ba194f26","quote":"het product is afzonderlijk of als maatwerk vervaardigd en voldoet aan alle volgende voorwaarden:"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d27db463c9c43826ba194f26","quote":"het is vervaardigd in een niet-seriematig productieproces;"},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d27db463c9c43826ba194f26","quote":"het is geproduceerd in verband met een specifieke bestelling;"},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d27db463c9c43826ba194f26","quote":"het is in één enkel geïdentificeerd bouwwerk geïnstalleerd door een fabrikant die ook verantwoordelijk is voor de veilige verwerking van het product in het bouwwerk, en"},{"id":"e6","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d27db463c9c43826ba194f26","quote":"het voldoet aan de toepasselijke nationale regels en het staat onder het toezicht van diegenen die uit hoofde van die regels als verantwoordelijken voor de veilige uitvoering van de bouwwerken zijn aangewezen;"},{"id":"e7","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-72d6e65c487b00ab20cc3034","quote":"2. Indien het toepasselijke beoordelings- en verificatiesysteem een prestatiebeoordeling door een aangemelde instantie zoals bedoeld in bijlage IX omvat, beoordeelt en certificeert een aangemelde instantie of TBI, in plaats van de prestaties van het product te beoordelen zoals beschreven in bijlage IX, of de in lid 1 van dit artikel bedoelde verplichtingen correct zijn nagekomen."},{"id":"e8","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d092721a41fab0b38bc03787","quote":"Zij is van toepassing met ingang van 8 januari 2026, met uitzondering van de artikelen 1 tot en met artikel 4, artikel 5, leden 1 tot en met 7, artikel 7, lid 1, artikel 9, artikel 10, artikel 12, lid 1, eerste alinea, artikel 16, lid 3, artikel 37, lid 4, artikel 63, artikel 89 en artikel 90, en bijlagen I, II, III, IV, VII, IX en X daarbij, die van toepassing zijn met ingang van 7 januari 2025, en artikel 92, dat van toepassing is met ingang van 8 januari 2027."}],"actor":{"text":"Manufacturer","evidenceIds":["e1"]},"action":{"text":"May, as an alternative to the exemption in Article 14(a), replace the performance assessment of the product by a specific part of the technical documentation referred to in Article 22(3) that shows that the product meets the applicable requirements, while providing data equivalent to those required by the Regulation and by the applicable harmonised technical specifications or the European assessment document.","evidenceIds":["e1"]},"conditions":[{"text":"The product satisfies Article 14(a): it is individually manufactured or custom-made and meets all of these conditions: (i) it is made in a non-series process; (ii) it is made in response to a specific order; (iii) it is installed in a single identified construction works by a manufacturer who is also responsible for its safe incorporation; and (iv) it complies with the applicable national rules and is under the supervision of those designated under those rules as responsible for the safe execution of the works.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},{"text":"Where the applicable assessment and verification system includes an assessment of performance by a notified body as referred to in Annex IX, a notified body or TAB assesses and certifies whether the obligations of Article 61(1) were correctly met, instead of assessing the performance as described in Annex IX. In that case the manufacturer's own documentation is not enough.","evidenceIds":["e7"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions.","Article 61(1) replaces only the performance assessment; it does not say that the declaration of performance and conformity is waived. The separate exemption is in Article 14(a). Article 61(2) is a conditional requirement, not a third-party duty for every bespoke product; it is recorded separately in lk-f8a39f8e-9f2d-4836-b58a-0052140d573c. Which system applies to a given product is not established here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-08","evidenceIds":["e8"],"note":"General date of application in Article 96, second paragraph, of Regulation (EU) 2024/3110; Articles 61 and 14 are not among the exceptions. Article 61 is in Chapter VII, so Article 95(9), which covers Chapters I to III, does not name it. The technical documentation of Article 22(3), on which it relies, falls under Article 95(9) and starts later for each product family; practical use can therefore start later than this date. The archived text is the Official Journal version; corrigenda and amending acts are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d85d324a-cd81-47df-b44c-3cca93bb528b

- inputSha256: `402a7caed948377ccc478c4043e5eb42c659581557d6a1cb71a632835265b444`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-9e93fdff5ab50b23d24ec7d7 (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (cited), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (context), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (cited), eu-construction-products-regulation-2024-3110/p-a15a9059c4e1af7f0f0083fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d85d324a-cd81-47df-b44c-3cca93bb528b","kind":"deadline","title":"CPR Article 94: staged repeal of Regulation 305/2011","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b00b697c73e5c88ab1c28501","quote":"Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d092721a41fab0b38bc03787","quote":"Zij is van toepassing met ingang van 8 januari 2026, met uitzondering van de artikelen 1 tot en met artikel 4, artikel 5, leden 1 tot en met 7, artikel 7, lid 1, artikel 9, artikel 10, artikel 12, lid 1, eerste alinea, artikel 16, lid 3, artikel 37, lid 4, artikel 63, artikel 89 en artikel 90, en bijlagen I, II, III, IV, VII, IX en X daarbij, die van toepassing zijn met ingang van 7 januari 2025, en artikel 92, dat van toepassing is met ingang van 8 januari 2027."}],"actor":{"text":"Regulatory applicability assessor","evidenceIds":["e1"]},"action":{"text":"Distinguish general repeal from the retained enumerated provisions and annexes; apply Article 95 transition before determining product obligations.","evidenceIds":["e1"]},"timing":[{"text":"General repeal 8 January 2026; listed exceptions repealed 8 January 2040.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-08","evidenceIds":["e2"],"note":"General date of application in Article 96, second paragraph, of Regulation (EU) 2024/3110; Article 94 is not among the exceptions. Article 94 also names 8 January 2026 as the date of the general repeal. The second stage, the repeal of the retained provisions, follows from 8 January 2040. The archived text is the Official Journal version; corrigenda and amending acts are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f8a39f8e-9f2d-4836-b58a-0052140d573c

- inputSha256: `9911988e267d45b868a1972f31722cff8f9561f0dec4156da2020c594347407b`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-4676111a529899e1412e58ea (context), eu-construction-products-regulation-2024-3110/p-72d6e65c487b00ab20cc3034 (cited), eu-construction-products-regulation-2024-3110/p-9c3f5c07c3631fd46730dc3a (context), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (context), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (cited), eu-construction-products-regulation-2024-3110/p-a15a9059c4e1af7f0f0083fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f8a39f8e-9f2d-4836-b58a-0052140d573c","kind":"obligation","title":"CPR Article 61(2): certification of bespoke assessment alternative","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-72d6e65c487b00ab20cc3034","quote":"2. Indien het toepasselijke beoordelings- en verificatiesysteem een prestatiebeoordeling door een aangemelde instantie zoals bedoeld in bijlage IX omvat, beoordeelt en certificeert een aangemelde instantie of TBI, in plaats van de prestaties van het product te beoordelen zoals beschreven in bijlage IX, of de in lid 1 van dit artikel bedoelde verplichtingen correct zijn nagekomen."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d092721a41fab0b38bc03787","quote":"Zij is van toepassing met ingang van 8 januari 2026, met uitzondering van de artikelen 1 tot en met artikel 4, artikel 5, leden 1 tot en met 7, artikel 7, lid 1, artikel 9, artikel 10, artikel 12, lid 1, eerste alinea, artikel 16, lid 3, artikel 37, lid 4, artikel 63, artikel 89 en artikel 90, en bijlagen I, II, III, IV, VII, IX en X daarbij, die van toepassing zijn met ingang van 7 januari 2025, en artikel 92, dat van toepassing is met ingang van 8 januari 2027."}],"actor":{"text":"Notified body or technical assessment body","evidenceIds":["e1"]},"action":{"text":"Assess and certify correct fulfilment of Article 61(1) obligations instead of assessing product performance under Annex IX.","evidenceIds":["e1"]},"conditions":[{"text":"Applicable assessment and verification system includes notified-body performance assessment.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-08","evidenceIds":["e2"],"note":"General date of application in Article 96, second paragraph, of Regulation (EU) 2024/3110; Article 61 is not among the exceptions. The rule addresses the notified body or technical assessment body, not an economic operator. Practical use depends on Article 61(1) and on the product-family transition of Article 95(9). The archived text is the Official Journal version; corrigenda and amending acts are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fe3532b2-0ae9-40b5-b054-3a47aa516c70

- inputSha256: `91871d57203ace8beda3c4b0e9aaf6f6642666a0ce9321f96ecb641a7028aa1a`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (context), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (cited), eu-construction-products-regulation-2024-3110/p-a15a9059c4e1af7f0f0083fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fe3532b2-0ae9-40b5-b054-3a47aa516c70","kind":"deadline","title":"CPR Article 95(9): product-family activation","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"De in de hoofdstukken I tot en met III vastgestelde vereisten en verplichtingen voor marktdeelnemers zijn alleen van toepassing op een bepaalde productfamilie of een bepaalde productcategorie binnen een dergelijke familie vanaf één jaar na de datum van vaststelling van een in artikel 5, lid 8, bedoelde uitvoeringshandeling die een geharmoniseerde norm verplicht stelt of een in artikel 6, lid 1, bedoelde uitvoeringshandeling die betrekking heeft op die productfamilie of -categorie, tenzij in de uitvoeringshandeling een latere toepassingsdatum is vastgesteld."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Marktdeelnemers kunnen er niettemin voor kiezen die geharmoniseerde technische specificaties vanaf de inwerkingtreding ervan toe te passen door de procedure te volgen die tot een prestatie- en conformiteitsverklaring leidt."},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d092721a41fab0b38bc03787","quote":"Zij is van toepassing met ingang van 8 januari 2026, met uitzondering van de artikelen 1 tot en met artikel 4, artikel 5, leden 1 tot en met 7, artikel 7, lid 1, artikel 9, artikel 10, artikel 12, lid 1, eerste alinea, artikel 16, lid 3, artikel 37, lid 4, artikel 63, artikel 89 en artikel 90, en bijlagen I, II, III, IV, VII, IX en X daarbij, die van toepassing zijn met ingang van 7 januari 2025, en artikel 92, dat van toepassing is met ingang van 8 januari 2027."}],"actor":{"text":"Economic operator","evidenceIds":["e1","e2"]},"action":{"text":"Apply Chapter I–III requirements for a product family/category once applicable implementing-act transition has elapsed.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Article 5(8) implementing act making harmonised standard mandatory, or Article 6(1) implementing act relating to family/category.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"May opt to apply specifications from entry into force via procedure leading to declaration of performance and conformity.","evidenceIds":["e1","e2"]}],"timing":[{"text":"One year after adoption unless act sets later date.","evidenceIds":["e1","e2"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.","Verify Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates before applying requirements. A contractor is not automatically an economic operator subject to every manufacturer duty. No verified product-specific effective period or executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-08","evidenceIds":["e3"],"note":"General date of application in Article 96, second paragraph, of Regulation (EU) 2024/3110; Article 95 is not among the exceptions. This dates the transition rule only. The start for a given product family or category depends on an implementing act under Article 5(8) or 6(1); none is archived. The archived text is the Official Journal version; corrigenda and amending acts are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-01e9b64d-0c9d-4ad2-91b5-ade8b4e10003

- inputSha256: `ebe8d380643930bd0c2bc1d7258ae73cdac2d3f43dcaeaaa24d8fc5b283519b2`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (cited), eu-cyber-resilience-act-2024-2847/p-932661a36c657c87d0cd444c (context), eu-cyber-resilience-act-2024-2847/p-6750d9992e113273747a6a66 (context), eu-cyber-resilience-act-2024-2847/p-b6516009617b218514f78b9a (cited), eu-cyber-resilience-act-2024-2847/p-5c2c7843493d81204bde08b6 (context), eu-cyber-resilience-act-2024-2847/p-aee8b647a6157ac6d41e562c (context), eu-cyber-resilience-act-2024-2847/p-dcd18c1a05c3cdc7011bbb5b (cited), eu-cyber-resilience-act-2024-2847/p-06e14e157108e240e7387bd8 (context), eu-cyber-resilience-act-2024-2847/p-d5b0479adce21af9418bb085 (context), eu-cyber-resilience-act-2024-2847/p-bac246b027fe8835a6202f20 (cited), eu-cyber-resilience-act-2024-2847/p-6c5481ece1662f94d9ef3809 (context), eu-cyber-resilience-act-2024-2847/p-5fa4fd6b0aa9b82ac95b1ef5 (context), eu-cyber-resilience-act-2024-2847/p-cae60e611a5cfc2f0bb48843 (cited), eu-cyber-resilience-act-2024-2847/p-025f9c0332917d7a8d92208c (context), eu-cyber-resilience-act-2024-2847/p-548a313d2e8b270ceb546eb7 (context), eu-cyber-resilience-act-2024-2847/p-25fc9ee2be5eec6d93d7b4b7 (cited), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context), eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-527f15ce20b8758644038fb2 (context), eu-cyber-resilience-act-2024-2847/p-ba1646247e866b97c7381d0d (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-01e9b64d-0c9d-4ad2-91b5-ade8b4e10003","kind":"obligation","title":"CRA: manufacturers must identify and document vulnerabilities and components, including through a machine-readable software bill of materials covering at least top-level dependencies","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ce4a6f566c1dcc4e210af04e","quote":"kwetsbaarheden en componenten in producten met digitale elementen vaststellen en documenteren, onder meer door een softwarestuklijst op te stellen in een algemeen gebruikt en machineleesbaar formaat waarin ten minste de afhankelijkheden van de producten op het hoogste niveau worden aangegeven;"},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b6516009617b218514f78b9a","quote":"“fabrikant”: een natuurlijke of rechtspersoon die producten met digitale elementen ontwikkelt of vervaardigt of die producten met digitale elementen laat ontwerpen, ontwikkelen of vervaardigen, en die onder zijn naam of merk tegen betaling, met een verdienmodel of gratis in de handel brengt;"},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ce4a6f566c1dcc4e210af04e","quote":"Fabrikanten van producten met digitale elementen moeten:"},{"id":"e4","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-dcd18c1a05c3cdc7011bbb5b","quote":"op de markt aangeboden producten met digitale elementen waarvan het beoogde doel of het redelijkerwijs voorzienbaar gebruik een directe of indirecte logische of fysieke gegevensverbinding met een apparaat of netwerk omvat."},{"id":"e5","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-bac246b027fe8835a6202f20","quote":"“softwarestuklijst”: een formeel document met gegevens en relaties in de toeleveringsketen van componenten die zijn opgenomen in de software-elementen van een product met digitale elementen;"},{"id":"e6","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-cae60e611a5cfc2f0bb48843","quote":"De Commissie kan door middel van uitvoeringshandelingen, rekening houdend met Europese of internationale normen en beste praktijken, het formaat en de elementen van de in deel II, punt 1, van bijlage I bedoelde softwarestuklijst specificeren."},{"id":"e7","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-25fc9ee2be5eec6d93d7b4b7","quote":"Fabrikanten zorgen ervoor, wanneer zij een product met digitale elementen in de handel brengen en gedurende de ondersteuningsperiode, dat de kwetsbaarheden van dat product, met inbegrip van de componenten daarvan, doeltreffend en in overeenstemming met de essentiële cyberbeveiligingsvereisten van deel II van bijlage I worden aangepakt."},{"id":"e8","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e9","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."},{"id":"e10","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"Voor producten met digitale elementen die vóór 11 december 2027 in de handel zijn gebracht, gelden de vereisten van deze verordening alleen indien die producten vanaf die datum ingrijpend worden gewijzigd."}],"actor":{"text":"Manufacturer: a person who develops or manufactures products with digital elements, or has them designed, developed or manufactured, and markets them under its own name or brand, for payment, through monetisation or free of charge.","evidenceIds":["e2","e3"]},"action":{"text":"Identify and document vulnerabilities and components in products with digital elements, including by drawing up a software bill of materials in a commonly used and machine-readable format that covers at least the top-level dependencies of the products.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The product with digital elements is made available on the market, and its intended purpose or reasonably foreseeable use includes a direct or indirect logical or physical data connection to a device or network.","evidenceIds":["e4"]},{"text":"A software bill of materials is a formal record of the details and supply-chain relationships of the components included in the software elements of a product with digital elements.","evidenceIds":["e5"]},{"text":"The Commission may specify the format and elements of the software bill of materials by implementing acts.","evidenceIds":["e6"]}],"timing":[{"text":"Vulnerabilities are handled in accordance with Annex I, Part II when the product is placed on the market and during the support period.","evidenceIds":["e7"]},{"text":"Applies from 11 December 2027, the general application date. Only Article 14 (11 September 2026) and Chapter IV (11 June 2026) apply earlier.","evidenceIds":["e8","e9"]},{"text":"Products placed on the market before 11 December 2027 are covered only if they are substantially modified from that date.","evidenceIds":["e10"]}],"limitations":["Read in the archived Dutch consolidated text dated 20 November 2024, which is for information only and lists two corrigenda (OJ L 90555, 2.7.2025; OJ L 90828, 17.10.2025). The authentic Official Journal text, delegated and implementing acts and any later amendment are not in the archive, so the dates are those of the archived text.","The exclusions and limits of Article 2(2) to (8) are not modelled here. Whether Flie is a covered product, or who would be its manufacturer, is not decided.","The support period of a given product is a separate rule (Article 13(8)). Whether the Commission has adopted an implementing act on the software bill of materials is unknown.","Research proposition, not validated and not an executable rule. Empty claim lists do not establish that no other condition or exception exists."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-12-11","evidenceIds":["e8","e9"],"note":"Future rule: Art. 71(2) of Regulation (EU) 2024/2847 lets the Regulation apply from 11 December 2027, and Art. 13 with Annex I is not among the provisions that apply earlier (Art. 14 from 11 September 2026, Chapter IV from 11 June 2026). Products placed on the market before that date are covered as Art. 69 sets out. A later postponement was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-109ab7f2-a8d1-42b7-9c3e-ace8f13b0004

- inputSha256: `3fb470317ad252b50751b336ac8b28478ba2abb9a01c4a852af983e4dcb846e2`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-eaa4f3e5c048ef61db54fb1c (context), eu-cyber-resilience-act-2024-2847/p-d445853fecedb4d36358a8b3 (cited), eu-cyber-resilience-act-2024-2847/p-024cd3fb60c54c8281103724 (context), eu-cyber-resilience-act-2024-2847/p-5c2c7843493d81204bde08b6 (cited), eu-cyber-resilience-act-2024-2847/p-d5b0479adce21af9418bb085 (cited), eu-cyber-resilience-act-2024-2847/p-bac246b027fe8835a6202f20 (context), eu-cyber-resilience-act-2024-2847/p-b6516009617b218514f78b9a (context), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context), eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context), eu-cyber-resilience-act-2024-2847/p-527f15ce20b8758644038fb2 (context), eu-cyber-resilience-act-2024-2847/p-ba1646247e866b97c7381d0d (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-109ab7f2-a8d1-42b7-9c3e-ace8f13b0004","kind":"obligation","title":"CRA: another person who substantially modifies a product with digital elements and makes it available on the market is considered a manufacturer","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-d445853fecedb4d36358a8b3","quote":"Een andere natuurlijke of rechtspersoon dan de fabrikant, de importeur of de distributeur die een ingrijpende wijziging uitvoert aan een product met digitale elementen en het op de markt aanbiedt, wordt voor de toepassing van deze verordening als fabrikant beschouwd."},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-d445853fecedb4d36358a8b3","quote":"De in lid 1 van dit artikel bedoelde persoon moet aan de in de artikelen 13 en 14, vermelde verplichtingen voldoen voor het deel van het product met digitale elementen waarop de ingrijpende wijziging betrekking heeft of, indien de ingrijpende wijziging gevolgen heeft voor de cyberbeveiliging van het product met digitale elementen als geheel, voor het gehele product."},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-d5b0479adce21af9418bb085","quote":"“ingrijpende wijziging”: een wijziging van het product met digitale elementen nadat het in de handel is gebracht, die gevolgen heeft voor de conformiteit van het product met digitale elementen met de essentiële cyberbeveiligingsvereisten van deel I van bijlage I of leidt tot een wijziging van het beoogde doel waarvoor het product met digitale elementen is beoordeeld;"},{"id":"e4","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-5c2c7843493d81204bde08b6","quote":"“op de markt aanbieden”: het in het kader van een handelsactiviteit, al dan niet tegen betaling, verstrekken van een product met digitale elementen met het oog op distributie of gebruik op de markt van de Unie;"},{"id":"e5","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e6","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."},{"id":"e7","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"Voor producten met digitale elementen die vóór 11 december 2027 in de handel zijn gebracht, gelden de vereisten van deze verordening alleen indien die producten vanaf die datum ingrijpend worden gewijzigd."},{"id":"e8","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"In afwijking van lid 2 van dit artikel zijn de in artikel 14 vastgestelde verplichtingen van toepassing op alle producten met digitale elementen die binnen het toepassingsgebied van deze verordening vallen en die vóór 11 december 2027 in de handel zijn gebracht."}],"actor":{"text":"Natural or legal person other than the manufacturer, importer or distributor.","evidenceIds":["e1"]},"action":{"text":"Is considered a manufacturer and must meet the obligations of Articles 13 and 14 for the part of the product affected by the substantial modification or, if the modification affects the cybersecurity of the product as a whole, for the entire product.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The person carries out a substantial modification and makes the product available on the market; both are required.","evidenceIds":["e1"]},{"text":"Substantial modification: a change after the product was placed on the market that affects its compliance with the essential cybersecurity requirements of Annex I, Part I, or changes the intended purpose for which it was assessed.","evidenceIds":["e3"]},{"text":"Making available on the market: supply for distribution or use on the Union market in the course of a commercial activity, for payment or free of charge. A change made only for own use, without such supply, does not meet this condition.","evidenceIds":["e4"]}],"timing":[{"text":"Article 22 applies from 11 December 2027. It is not one of the provisions that apply earlier; the earlier date of Article 14 (11 September 2026) does not by itself bring this status forward.","evidenceIds":["e5","e6"]},{"text":"Requirements other than those of Article 14: products placed on the market before 11 December 2027 are covered only if they are substantially modified from that date (Article 69(2)).","evidenceIds":["e7"]},{"text":"Obligations of Article 14: by derogation from Article 69(2), these apply to all products within the scope of the Regulation that were placed on the market before 11 December 2027, also without a substantial modification from that date (Article 69(3)).","evidenceIds":["e8"]}],"limitations":["Read in the archived Dutch consolidated text dated 20 November 2024, which is for information only and lists two corrigenda (OJ L 90555, 2.7.2025; OJ L 90828, 17.10.2025). The authentic Official Journal text, delegated and implementing acts and any later amendment are not in the archive, so the dates are those of the archived text.","UNKNOWN: how Article 69(3) works together with Article 22 for a person who carried out the substantial modification before 11 December 2027. The archived text does not say whether that person has the Article 14 obligations for that product, or from which date.","The exclusions and limits of Article 2(2) to (8) are not modelled here. Whether Flie is a covered product, or who would be its manufacturer, is not decided.","Importers and distributors who modify a product fall under Article 21, a separate rule. Whether a given change is substantial must be assessed on the facts.","Research proposition, not validated and not an executable rule. Empty claim lists do not establish that no other condition or exception exists."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-12-11","evidenceIds":["e5","e6"],"note":"Future rule: Art. 71(2) of Regulation (EU) 2024/2847 lets the Regulation apply from 11 December 2027, and Art. 22 is not among the provisions that apply earlier (Art. 14 from 11 September 2026, Chapter IV from 11 June 2026). For the reporting duties of Art. 14, which apply from 11 September 2026, this provision may already matter before this date. Products placed on the market before that date are covered as Art. 69 sets out. A later postponement was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1af2d8c3-a37b-4ce2-9d81-b6c21f3a0000

- inputSha256: `98bd6c62d25a76008225a8bd95092285faa17de64ac990753e3ca556cc66b5ed`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-886c3c688a250dff41ac2763 (context), eu-cyber-resilience-act-2024-2847/p-9b6c83734bdd3f5fbca982dd (cited), eu-cyber-resilience-act-2024-2847/p-1f46e27a2726ec6eec3d56d5 (cited), eu-cyber-resilience-act-2024-2847/p-18602c49d135914bb55807d3 (context), eu-cyber-resilience-act-2024-2847/p-d58d4c99c8b96a7c326aac81 (cited), eu-cyber-resilience-act-2024-2847/p-1f6585d7606fee7edb887523 (cited), eu-cyber-resilience-act-2024-2847/p-7fceb1a0740aa96791f9d741 (context), eu-cyber-resilience-act-2024-2847/p-894343d0dc40025a9fbd70dc (context), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context), eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context), eu-cyber-resilience-act-2024-2847/p-527f15ce20b8758644038fb2 (context), eu-cyber-resilience-act-2024-2847/p-ba1646247e866b97c7381d0d (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-1af2d8c3-a37b-4ce2-9d81-b6c21f3a0000","kind":"obligation","title":"CRA module H: a manufacturer with an approved quality system must meet its obligations and keep the system adequate and effective","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-9b6c83734bdd3f5fbca982dd","quote":"De fabrikant verbindt zich ertoe de verplichtingen die voortvloeien uit het goedgekeurde kwaliteitssysteem na te komen en ervoor te zorgen dat het systeem passend en doeltreffend blijft."},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-d58d4c99c8b96a7c326aac81","quote":"een conformiteitsbeoordeling op basis van volledige kwaliteitsborging (op basis van module H) zoals beschreven in bijlage VIII, of"},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-1f46e27a2726ec6eec3d56d5","quote":"De fabrikant brengt de aangemelde instantie die het kwaliteitssysteem heeft goedgekeurd op de hoogte van elke voorgenomen wijziging van het kwaliteitssysteem."},{"id":"e4","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-d58d4c99c8b96a7c326aac81","quote":"De fabrikant toont de conformiteit met de essentiële cyberbeveiligingsvereisten aan de hand van een van de volgende procedures aan:"},{"id":"e5","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-d58d4c99c8b96a7c326aac81","quote":"worden het betrokken product met digitale elementen en de door de fabrikant ingestelde processen met betrekking tot die essentiële cyberbeveiligingsvereisten aan een van de volgende procedures onderworpen:"},{"id":"e6","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-d58d4c99c8b96a7c326aac81","quote":"Indien het product een belangrijk product met digitale elementen is dat valt onder klasse II zoals beschreven in bijlage III, toont de fabrikant de conformiteit met de essentiële cyberbeveiligingsvereisten van bijlage I aan door middel van een van de volgende procedures:"},{"id":"e7","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-1f6585d7606fee7edb887523","quote":"Fabrikanten van producten met digitale elementen die als vrije en opensourcesoftware worden aangemerkt en die onder de categorieën van bijlage III vallen, kunnen aantonen dat zij aan de essentiële cyberbeveiligingsvereisten van bijlage I voldoen door middel van een van de in lid 1 van dit artikel bedoelde procedures, op voorwaarde dat de in artikel 31 bedoelde technische documentatie ter beschikking van het publiek wordt gesteld op het moment dat die producten in de handel worden gebracht."},{"id":"e8","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-9b6c83734bdd3f5fbca982dd","quote":"De aangemelde instantie beoordeelt het kwaliteitssysteem om te controleren of het aan de in punt 3.2 bedoelde vereisten voldoet."},{"id":"e9","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e10","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."},{"id":"e11","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"Voor producten met digitale elementen die vóór 11 december 2027 in de handel zijn gebracht, gelden de vereisten van deze verordening alleen indien die producten vanaf die datum ingrijpend worden gewijzigd."}],"actor":{"text":"Manufacturer whose quality system is approved under the conformity assessment based on full quality assurance (module H).","evidenceIds":["e1","e2","e3"]},"action":{"text":"Undertake to fulfil the obligations arising from the approved quality system and to ensure that it remains adequate and effective.","evidenceIds":["e1"]},"conditions":[{"text":"The manufacturer uses module H. It is one of several procedures under Article 32(1), not a general duty.","evidenceIds":["e4","e2"]},{"text":"The choice is narrower for important products: class I products for which harmonised standards, common specifications or suitable certification schemes are missing or not fully applied need module B with C, or module H; class II products need module B with C, module H or, where available, a European certification scheme. Free and open-source products in the Annex III categories may use any Article 32(1) procedure if the technical documentation is public when they are placed on the market.","evidenceIds":["e5","e6","e7"]},{"text":"A notified body has assessed and approved the quality system.","evidenceIds":["e8","e3"]}],"timing":[{"text":"Applies from 11 December 2027, the general application date. Only Article 14 (11 September 2026) and Chapter IV (11 June 2026) apply earlier.","evidenceIds":["e9","e10"]},{"text":"Products placed on the market before 11 December 2027 are covered only if they are substantially modified from that date.","evidenceIds":["e11"]}],"limitations":["Read in the archived Dutch consolidated text dated 20 November 2024, which is for information only and lists two corrigenda (OJ L 90555, 2.7.2025; OJ L 90828, 17.10.2025). The authentic Official Journal text, delegated and implementing acts and any later amendment are not in the archive, so the dates are those of the archived text.","The exclusions and limits of Article 2(2) to (8) are not modelled here. Whether Flie is a covered product, or who would be its manufacturer, is not decided.","Critical products (Article 32(4)) and the classification of a product under Annexes III and IV are not modelled here. Which procedure a given product needs, and which standards or schemes exist, is unknown.","Research proposition, not validated and not an executable rule. Empty claim lists do not establish that no other condition or exception exists."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-12-11","evidenceIds":["e9","e10"],"note":"Future rule: Art. 71(2) of Regulation (EU) 2024/2847 lets the Regulation apply from 11 December 2027, and Art. 32 with Annex VIII is not among the provisions that apply earlier (Art. 14 from 11 September 2026, Chapter IV from 11 June 2026). Products placed on the market before that date are covered as Art. 69 sets out. A later postponement was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1c62a9ed-a16b-46c8-8d3f-7c9e24b10000

- inputSha256: `17bb084d0cbf78b0729b6186a57cbfd2d2615a34c725321d0948ed80509828f1`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-6c5481ece1662f94d9ef3809 (context), eu-cyber-resilience-act-2024-2847/p-aaa37c81b66c92cff083f8a9 (cited), eu-cyber-resilience-act-2024-2847/p-0591af909d6aeded24f6a20e (cited), eu-cyber-resilience-act-2024-2847/p-6a6c54b62d07b449f266d09c (context), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context), eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1c62a9ed-a16b-46c8-8d3f-7c9e24b10000","kind":"exception","title":"CRA: Member States may not prevent unfinished, non-compliant software from being made available for a limited testing period if it is visibly marked","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-aaa37c81b66c92cff083f8a9","quote":"De lidstaten beletten niet dat onafgewerkte software die niet aan deze verordening voldoet, op de markt wordt aangeboden, op voorwaarde dat de software slechts voor een beperkte periode die nodig is voor testdoeleinden wordt aangeboden en dat een zichtbaar teken duidelijk aangeeft dat de software niet aan deze verordening voldoet en dat deze niet voor andere doeleinden dan tests op de markt zal worden aangeboden."},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-aaa37c81b66c92cff083f8a9","quote":"Lid 3 is niet van toepassing op veiligheidscomponenten als bedoeld in andere harmonisatiewetgeving van de Unie dan deze verordening."},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-0591af909d6aeded24f6a20e","quote":"Deze verordening belet de lidstaten niet om producten met digitale elementen te onderwerpen aan aanvullende cyberbeveiligingsvereisten voor de aankoop of het gebruik van die producten voor specifieke doeleinden"},{"id":"e4","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e5","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."}],"actor":{"text":"Member States.","evidenceIds":["e1"]},"action":{"text":"Must not prevent unfinished software that does not comply with the Regulation from being made available on the market.","evidenceIds":["e1"]},"conditions":[{"text":"The software is made available only for the limited period needed for testing.","evidenceIds":["e1"]},{"text":"A visible sign clearly indicates that the software does not comply with the Regulation and will not be made available on the market for purposes other than testing.","evidenceIds":["e1"]}],"exceptions":[{"text":"The rule does not apply to safety components referred to in other Union harmonisation legislation.","evidenceIds":["e2"]},{"text":"Member States remain free to set additional cybersecurity requirements for the purchase or use of products with digital elements for specific purposes, within the limits of Article 5(1).","evidenceIds":["e3"]}],"timing":[{"text":"Applies from 11 December 2027, the general application date. Only Article 14 (11 September 2026) and Chapter IV (11 June 2026) apply earlier.","evidenceIds":["e4","e5"]}],"limitations":["Read in the archived Dutch consolidated text dated 20 November 2024, which is for information only and lists two corrigenda (OJ L 90555, 2.7.2025; OJ L 90828, 17.10.2025). The authentic Official Journal text, delegated and implementing acts and any later amendment are not in the archive, so the dates are those of the archived text.","This limits what Member States may prohibit. It does not permit ordinary production use of non-compliant software and does not exempt from other Union law. The harmonisation legislation that defines safety components is not identified here.","Research proposition, not validated and not an executable rule. Empty claim lists do not establish that no other condition or exception exists."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-12-11","evidenceIds":["e4","e5"],"note":"Future rule: Art. 71(2) of Regulation (EU) 2024/2847 lets the Regulation apply from 11 December 2027, and Art. 4(3) is not among the provisions that apply earlier (Art. 14 from 11 September 2026, Chapter IV from 11 June 2026). Products placed on the market before that date are covered as Art. 69 sets out. A later postponement was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-24ec91c7-a39d-4c72-9b56-8e21d4f9a004

- inputSha256: `7e127d74384bd9738a66bd88e9fc6a8f747341897d1145ad0da9ab42ed5ffb1d`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-025f9c0332917d7a8d92208c (context), eu-cyber-resilience-act-2024-2847/p-033a198a79f41609190697cb (cited), eu-cyber-resilience-act-2024-2847/p-b399a48edea1fba954bcc93e (context), eu-cyber-resilience-act-2024-2847/p-6750d9992e113273747a6a66 (context), eu-cyber-resilience-act-2024-2847/p-b6516009617b218514f78b9a (cited), eu-cyber-resilience-act-2024-2847/p-5c2c7843493d81204bde08b6 (context), eu-cyber-resilience-act-2024-2847/p-aee8b647a6157ac6d41e562c (context), eu-cyber-resilience-act-2024-2847/p-dcd18c1a05c3cdc7011bbb5b (cited), eu-cyber-resilience-act-2024-2847/p-06e14e157108e240e7387bd8 (context), eu-cyber-resilience-act-2024-2847/p-d5b0479adce21af9418bb085 (context), eu-cyber-resilience-act-2024-2847/p-bac246b027fe8835a6202f20 (cited), eu-cyber-resilience-act-2024-2847/p-6c5481ece1662f94d9ef3809 (context), eu-cyber-resilience-act-2024-2847/p-d9a2c1519d91f97512bc7eb3 (cited), eu-cyber-resilience-act-2024-2847/p-50de55d9825793d0320e6190 (context), eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (context), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context), eu-cyber-resilience-act-2024-2847/p-527f15ce20b8758644038fb2 (context), eu-cyber-resilience-act-2024-2847/p-ba1646247e866b97c7381d0d (cited), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-24ec91c7-a39d-4c72-9b56-8e21d4f9a004","kind":"deadline","title":"CRA: manufacturers must report an actively exploited vulnerability with an early warning within 24 hours, a notification within 72 hours and a final report within 14 days after a remedy is available","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-033a198a79f41609190697cb","quote":"Een fabrikant doet tegelijkertijd aan het overeenkomstig lid 7 van dit artikel als coördinator aangewezen CSIRT en aan Enisa melding van elke actief uitgebuite kwetsbaarheid in het product met digitale elementen waarvan hij kennis krijgt."},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-033a198a79f41609190697cb","quote":"De fabrikant doet van die actief uitgebuite kwetsbaarheid melding via het op grond van artikel 16 opgerichte centrale meldingsplatform."},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-033a198a79f41609190697cb","quote":"zonder onnodige vertraging en in elk geval binnen 24 uur nadat de fabrikant er kennis van heeft gekregen"},{"id":"e4","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-033a198a79f41609190697cb","quote":"tenzij de relevante informatie reeds is verstrekt, een kwetsbaarheidsmelding, zonder onnodige vertraging en in elk geval binnen 72 uur"},{"id":"e5","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-033a198a79f41609190697cb","quote":"tenzij de relevante informatie reeds is verstrekt, een eindverslag, uiterlijk 14 dagen nadat een corrigerende of risicobeperkende maatregel beschikbaar is"},{"id":"e6","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b6516009617b218514f78b9a","quote":"“fabrikant”: een natuurlijke of rechtspersoon die producten met digitale elementen ontwikkelt of vervaardigt of die producten met digitale elementen laat ontwerpen, ontwikkelen of vervaardigen, en die onder zijn naam of merk tegen betaling, met een verdienmodel of gratis in de handel brengt;"},{"id":"e7","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-dcd18c1a05c3cdc7011bbb5b","quote":"op de markt aangeboden producten met digitale elementen waarvan het beoogde doel of het redelijkerwijs voorzienbaar gebruik een directe of indirecte logische of fysieke gegevensverbinding met een apparaat of netwerk omvat."},{"id":"e8","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-bac246b027fe8835a6202f20","quote":"“actief uitgebuite kwetsbaarheid”: een kwetsbaarheid waarvoor betrouwbare bewijzen bestaan dat een kwaadwillige actor die heeft uitgebuit in een systeem zonder toestemming van de systeemeigenaar;"},{"id":"e9","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-d9a2c1519d91f97512bc7eb3","quote":"De melding wordt ingediend met gebruikmaking van het elektronische endpoint voor melding van het als coördinator aangewezen CSIRT van de lidstaat waar de fabrikanten hun hoofdvestiging in de Unie hebben, en is tegelijkertijd toegankelijk voor Enisa."},{"id":"e10","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-d9a2c1519d91f97512bc7eb3","quote":"Voor de toepassing van deze verordening wordt een fabrikant geacht zijn hoofdvestiging in de Unie te hebben in de lidstaat waar de besluiten met betrekking tot de cyberbeveiliging van zijn product met digitale elementen hoofdzakelijk worden genomen. Indien niet kan worden bepaald welke lidstaat dat is, wordt de hoofdvestiging geacht zich te bevinden in de lidstaat waar de betrokken fabrikant de vestiging met het grootste aantal werknemers in de Unie heeft."},{"id":"e11","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-d9a2c1519d91f97512bc7eb3","quote":"Indien een fabrikant geen hoofdvestiging in de Unie heeft, dient hij de in de leden 1 en 3 bedoelde meldingen in met gebruikmaking van het elektronische endpoint voor melding van het als coördinator aangewezen CSIRT in de lidstaat die bepaald is op grond van onderstaande volgorde"},{"id":"e12","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-033a198a79f41609190697cb","quote":"met vermelding, in voorkomend geval, van de lidstaten op het grondgebied waarvan de fabrikant ervan op de hoogte is dat zijn product met digitale elementen beschikbaar is gesteld;"},{"id":"e13","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-033a198a79f41609190697cb","quote":"nadat de fabrikant kennis heeft gekregen van de actief uitgebuite kwetsbaarheid, waarin algemene informatie wordt verstrekt, voor zover beschikbaar, over het desbetreffende product met digitale elementen, de algemene aard van de uitbuiting en van de betroffen kwetsbaarheid, alsook alle genomen corrigerende of risicobeperkende maatregelen, en corrigerende of risicobeperkende maatregelen die gebruikers kunnen nemen"},{"id":"e14","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-033a198a79f41609190697cb","quote":"een beschrijving van de kwetsbaarheid, inclusief de ernst en de gevolgen ervan;"},{"id":"e15","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-033a198a79f41609190697cb","quote":"indien beschikbaar, informatie over elke kwaadwillige actor die de kwetsbaarheid heeft uitgebuit of die de kwetsbaarheid aan het uitbuiten is;"},{"id":"e16","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-033a198a79f41609190697cb","quote":"details over de beveiligingsupdate of andere corrigerende maatregelen die beschikbaar zijn gesteld om de kwetsbaarheid te verhelpen."},{"id":"e17","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."},{"id":"e18","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"In afwijking van lid 2 van dit artikel zijn de in artikel 14 vastgestelde verplichtingen van toepassing op alle producten met digitale elementen die binnen het toepassingsgebied van deze verordening vallen en die vóór 11 december 2027 in de handel zijn gebracht."}],"actor":{"text":"Manufacturer: a person who develops or manufactures products with digital elements, or has them designed, developed or manufactured, and markets them under its own name or brand, for payment, through monetisation or free of charge.","evidenceIds":["e6","e1"]},"action":{"text":"Notify every actively exploited vulnerability in the product that it becomes aware of simultaneously to the CSIRT designated as coordinator and to ENISA, through the single reporting platform.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The product with digital elements is made available on the market, and its intended purpose or reasonably foreseeable use includes a direct or indirect logical or physical data connection to a device or network.","evidenceIds":["e7"]},{"text":"Actively exploited vulnerability: there is reliable evidence that a malicious actor has exploited it in a system without the permission of the system owner. Other vulnerabilities do not trigger this duty.","evidenceIds":["e1","e8"]},{"text":"The notification goes to the coordinator CSIRT of the Member State of the main establishment in the Union: where decisions on the cybersecurity of the products are mainly taken or, if that cannot be determined, where the establishment with most employees is. Without a main establishment in the Union, the order of Article 14(7)(a) to (d) decides (authorised representative, importer, distributor, users).","evidenceIds":["e9","e10","e11"]}],"exceptions":[{"text":"The 72-hour notification and the final report are not required where the relevant information has already been provided. The text has no such exception for the 24-hour early warning.","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"Early warning: without undue delay and in any event within 24 hours of the manufacturer becoming aware, indicating where applicable the Member States where it knows the product has been made available.","evidenceIds":["e3","e12"]},{"text":"Vulnerability notification: without undue delay and in any event within 72 hours of the manufacturer becoming aware of the actively exploited vulnerability, with the general information available on the product, the exploitation and the vulnerability, the measures taken and the measures users can take.","evidenceIds":["e4","e13"]},{"text":"Final report: at the latest 14 days after a corrective or mitigating measure is available, with at least a description of the vulnerability including severity and impact, information on the malicious actor where available, and details of the security update or other corrective measures.","evidenceIds":["e5","e14","e15","e16"]},{"text":"Article 14 applies from 11 September 2026, also to all covered products placed on the market before 11 December 2027.","evidenceIds":["e17","e18"]}],"limitations":["Read in the archived Dutch consolidated text dated 20 November 2024, which is for information only and lists two corrigenda (OJ L 90555, 2.7.2025; OJ L 90828, 17.10.2025). The authentic Official Journal text, delegated and implementing acts and any later amendment are not in the archive, so the dates are those of the archived text.","The exclusions and limits of Article 2(2) to (8) are not modelled here. Whether Flie is a covered product, or who would be its manufacturer, is not decided.","Separate rules not modelled here: severe incidents (Article 14(3) to (5)), intermediate reports on request (Article 14(6)), information to users (Article 14(8)) and open-source software stewards (Article 24(3)). Commission acts on delaying dissemination or on the form of notifications (Article 14(9) and (10)) and the designated Belgian CSIRT are not identified.","Research proposition, not validated and not an executable rule. Empty claim lists do not establish that no other condition or exception exists."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-11","evidenceIds":["e17"],"note":"Art. 71(2), second subparagraph, of Regulation (EU) 2024/2847 lets Art. 14 apply from 11 September 2026, earlier than the general date of 11 December 2027. The definitions of Art. 3 are read together with Art. 14 from the same day; Art. 71(2) does not name them. Under Art. 69(3) the duty also covers products placed on the market before 11 December 2027. A later postponement was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2a91e703-0c9d-4ad2-91b5-ade8b4e10004

- inputSha256: `8f225944c39ccf4a1ddc6389c2d31066468619d74184a2bee8d9f4e5e2f457db`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (cited), eu-cyber-resilience-act-2024-2847/p-932661a36c657c87d0cd444c (cited), eu-cyber-resilience-act-2024-2847/p-53a46caedf7d5db92c1c4d9f (context), eu-cyber-resilience-act-2024-2847/p-6750d9992e113273747a6a66 (context), eu-cyber-resilience-act-2024-2847/p-b6516009617b218514f78b9a (cited), eu-cyber-resilience-act-2024-2847/p-5c2c7843493d81204bde08b6 (context), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-aee8b647a6157ac6d41e562c (context), eu-cyber-resilience-act-2024-2847/p-dcd18c1a05c3cdc7011bbb5b (cited), eu-cyber-resilience-act-2024-2847/p-06e14e157108e240e7387bd8 (context), eu-cyber-resilience-act-2024-2847/p-25fc9ee2be5eec6d93d7b4b7 (cited), eu-cyber-resilience-act-2024-2847/p-5fa4fd6b0aa9b82ac95b1ef5 (cited), eu-cyber-resilience-act-2024-2847/p-cae60e611a5cfc2f0bb48843 (context), eu-cyber-resilience-act-2024-2847/p-548a313d2e8b270ceb546eb7 (context), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context), eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-527f15ce20b8758644038fb2 (context), eu-cyber-resilience-act-2024-2847/p-ba1646247e866b97c7381d0d (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-2a91e703-0c9d-4ad2-91b5-ade8b4e10004","kind":"obligation","title":"CRA: manufacturers must put in place and enforce a coordinated vulnerability disclosure policy","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-932661a36c657c87d0cd444c","quote":"een beleid inzake gecoördineerde openbaarmaking van kwetsbaarheden invoeren en handhaven;"},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b6516009617b218514f78b9a","quote":"“fabrikant”: een natuurlijke of rechtspersoon die producten met digitale elementen ontwikkelt of vervaardigt of die producten met digitale elementen laat ontwerpen, ontwikkelen of vervaardigen, en die onder zijn naam of merk tegen betaling, met een verdienmodel of gratis in de handel brengt;"},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ce4a6f566c1dcc4e210af04e","quote":"Fabrikanten van producten met digitale elementen moeten:"},{"id":"e4","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-dcd18c1a05c3cdc7011bbb5b","quote":"op de markt aangeboden producten met digitale elementen waarvan het beoogde doel of het redelijkerwijs voorzienbaar gebruik een directe of indirecte logische of fysieke gegevensverbinding met een apparaat of netwerk omvat."},{"id":"e5","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-5fa4fd6b0aa9b82ac95b1ef5","quote":"Fabrikanten beschikken over passende beleidslijnen en procedures, met inbegrip van een gecoördineerd beleid inzake openbaarmaking van kwetsbaarheden, als bedoeld in deel II, punt 5, van bijlage I om potentiële kwetsbaarheden in het product met digitale elementen die door interne of externe bronnen zijn gemeld, te behandelen en te verhelpen."},{"id":"e6","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-932661a36c657c87d0cd444c","quote":"het centraal contactpunt waar informatie over kwetsbaarheden van het product met digitale elementen kan worden gemeld en ontvangen, en waar het beleid van de fabrikant inzake gecoördineerde openbaarmaking van kwetsbaarheden kan worden gevonden;"},{"id":"e7","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-25fc9ee2be5eec6d93d7b4b7","quote":"Fabrikanten zorgen ervoor, wanneer zij een product met digitale elementen in de handel brengen en gedurende de ondersteuningsperiode, dat de kwetsbaarheden van dat product, met inbegrip van de componenten daarvan, doeltreffend en in overeenstemming met de essentiële cyberbeveiligingsvereisten van deel II van bijlage I worden aangepakt."},{"id":"e8","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e9","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."},{"id":"e10","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"Voor producten met digitale elementen die vóór 11 december 2027 in de handel zijn gebracht, gelden de vereisten van deze verordening alleen indien die producten vanaf die datum ingrijpend worden gewijzigd."}],"actor":{"text":"Manufacturer: a person who develops or manufactures products with digital elements, or has them designed, developed or manufactured, and markets them under its own name or brand, for payment, through monetisation or free of charge.","evidenceIds":["e2","e3"]},"action":{"text":"Put in place and enforce a policy on coordinated vulnerability disclosure.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The product with digital elements is made available on the market, and its intended purpose or reasonably foreseeable use includes a direct or indirect logical or physical data connection to a device or network.","evidenceIds":["e4"]},{"text":"The policy is part of the appropriate policies and procedures that manufacturers must have to process and remedy potential vulnerabilities reported from internal or external sources.","evidenceIds":["e5"]},{"text":"Separately, the user information of Annex II names the single point of contact where vulnerabilities can be reported and where the policy can be found.","evidenceIds":["e6"]}],"timing":[{"text":"Vulnerabilities are handled in accordance with Annex I, Part II when the product is placed on the market and during the support period.","evidenceIds":["e7"]},{"text":"Applies from 11 December 2027, the general application date. Only Article 14 (11 September 2026) and Chapter IV (11 June 2026) apply earlier.","evidenceIds":["e8","e9"]},{"text":"Products placed on the market before 11 December 2027 are covered only if they are substantially modified from that date.","evidenceIds":["e10"]}],"limitations":["Read in the archived Dutch consolidated text dated 20 November 2024, which is for information only and lists two corrigenda (OJ L 90555, 2.7.2025; OJ L 90828, 17.10.2025). The authentic Official Journal text, delegated and implementing acts and any later amendment are not in the archive, so the dates are those of the archived text.","The exclusions and limits of Article 2(2) to (8) are not modelled here. Whether Flie is a covered product, or who would be its manufacturer, is not decided.","The text does not fix the content of the policy. The contact address (Annex I, Part II, point 6), the single point of contact (Article 13(17)) and the user information (Annex II) are separate duties.","Research proposition, not validated and not an executable rule. Empty claim lists do not establish that no other condition or exception exists."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-12-11","evidenceIds":["e8","e9"],"note":"Future rule: Art. 71(2) of Regulation (EU) 2024/2847 lets the Regulation apply from 11 December 2027, and Art. 13 with Annex I is not among the provisions that apply earlier (Art. 14 from 11 September 2026, Chapter IV from 11 June 2026). Products placed on the market before that date are covered as Art. 69 sets out. A later postponement was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3a61b2c9-a72c-4bd9-8e61-dc39a7b20000

- inputSha256: `de8fee4bb3114cdc646839acc198dd20c7836d2887cb94519b6cf1f1f8731850`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-18ce444508f3fcf450a9c098 (context), eu-cyber-resilience-act-2024-2847/p-c2ca313764f4aa2fcbf35864 (cited), eu-cyber-resilience-act-2024-2847/p-25173600543e4876112cfcfc (cited), eu-cyber-resilience-act-2024-2847/p-9f6b8f2c9684b025505a16cb (context), eu-cyber-resilience-act-2024-2847/p-b6516009617b218514f78b9a (context), eu-cyber-resilience-act-2024-2847/p-5c2c7843493d81204bde08b6 (cited), eu-cyber-resilience-act-2024-2847/p-d5b0479adce21af9418bb085 (context), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context), eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3a61b2c9-a72c-4bd9-8e61-dc39a7b20000","kind":"threshold","title":"CRA: fines for breaching Annex I or Articles 13 and 14 are at most EUR 15 million or, for an undertaking, 2.5% of worldwide annual turnover if that is higher","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-c2ca313764f4aa2fcbf35864","quote":"Niet-naleving van de essentiële cyberbeveiligingsvereisten van bijlage I en de in de artikelen 13 en 14 vastgestelde verplichtingen wordt bestraft met administratieve geldboeten tot 15 000 000 EUR of, als de overtreder een onderneming is, tot 2,5 % van haar totale wereldwijde jaarlijkse omzet voor het voorafgaande boekjaar, als dat hoger is."},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-c2ca313764f4aa2fcbf35864","quote":"Markttoezichtautoriteiten die administratieve geldboeten toepassen, delen de toepassing daarvan mee"},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-25173600543e4876112cfcfc","quote":"Afhankelijk van het rechtsstelsel van de lidstaten kunnen de regels voor administratieve geldboeten zodanig worden toegepast dat de boeten worden opgelegd door bevoegde nationale rechtbanken of andere instanties"},{"id":"e4","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-c2ca313764f4aa2fcbf35864","quote":"Bij het bepalen van het bedrag van de administratieve geldboete per geval worden alle relevante omstandigheden van de specifieke situatie in aanmerking genomen en wordt terdege rekening gehouden met het volgende:"},{"id":"e5","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-25173600543e4876112cfcfc","quote":"In afwijking van de leden 2 tot en met 9 zijn de in die leden bedoelde administratieve geldboeten niet van toepassing op:"},{"id":"e6","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-25173600543e4876112cfcfc","quote":"fabrikanten die kunnen worden aangemerkt als micro-ondernemingen of kleine ondernemingen met betrekking tot het niet naleven van de in artikel 14, lid 2, punt a), of artikel 14, lid 4, punt a), bedoelde termijn;"},{"id":"e7","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-5c2c7843493d81204bde08b6","quote":"respectievelijk micro-ondernemingen, kleine ondernemingen en middelgrote ondernemingen zoals gedefinieerd in de bijlage bij Aanbeveling 2003/361/EG;"},{"id":"e8","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-25173600543e4876112cfcfc","quote":"inbreuken op deze verordening door opensourcesoftwarestewards."},{"id":"e9","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e10","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."}],"actor":{"text":"Market surveillance authorities or, depending on the Member State's legal system, competent national courts or other bodies.","evidenceIds":["e2","e3"]},"action":{"text":"Punish non-compliance with the essential cybersecurity requirements of Annex I and the obligations of Articles 13 and 14 with administrative fines up to the stated maximum.","evidenceIds":["e1"]},"conditions":[{"text":"The amounts are ceilings. The fine in each case takes account of all relevant circumstances, including the nature, gravity and duration of the infringement, earlier fines for a similar infringement and the size and market share of the operator.","evidenceIds":["e1","e4"]}],"exceptions":[{"text":"These fines do not apply to manufacturers that are micro or small enterprises (Recommendation 2003/361/EC) for missing the 24-hour early-warning deadline of Article 14(2)(a) or 14(4)(a). Their other infringements are not excepted.","evidenceIds":["e5","e6","e7"]},{"text":"These fines do not apply to infringements by open-source software stewards.","evidenceIds":["e5","e8"]}],"timing":[{"text":"Article 64 applies from 11 December 2027. It is not one of the provisions that apply earlier, although the reporting duties of Article 14 apply from 11 September 2026.","evidenceIds":["e9","e10"]}],"quantities":[{"text":"At most EUR 15 000 000.","evidenceIds":["e1"]},{"text":"If the infringer is an undertaking: at most 2.5% of its total worldwide annual turnover for the preceding financial year, if that is higher than EUR 15 000 000.","evidenceIds":["e1"]}],"limitations":["Read in the archived Dutch consolidated text dated 20 November 2024, which is for information only and lists two corrigenda (OJ L 90555, 2.7.2025; OJ L 90828, 17.10.2025). The authentic Official Journal text, delegated and implementing acts and any later amendment are not in the archive, so the dates are those of the archived text.","The Belgian penalty rules, the competent Belgian authority or court and any fines for public bodies (Article 64(7)) are not identified. Recommendation 2003/361/EC is not bound here. Not a prediction of any fine.","Research proposition, not validated and not an executable rule. Empty claim lists do not establish that no other condition or exception exists."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-12-11","evidenceIds":["e9","e10"],"note":"Future rule: Art. 71(2) of Regulation (EU) 2024/2847 lets the Regulation apply from 11 December 2027, and Art. 64 is not among the provisions that apply earlier (Art. 14 from 11 September 2026, Chapter IV from 11 June 2026). This also holds for fines for breaches of Art. 14, although the duties of Art. 14 start earlier. Products placed on the market before that date are covered as Art. 69 sets out. A later postponement was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7b29f3c1-a72c-4bd9-8e61-dc39a7b20003

- inputSha256: `3368da859a87e6d814e36ac5d342cb5cbca1919adab866e161a38e2eb00e8f70`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-c2ca313764f4aa2fcbf35864 (context), eu-cyber-resilience-act-2024-2847/p-25173600543e4876112cfcfc (cited), eu-cyber-resilience-act-2024-2847/p-9f6b8f2c9684b025505a16cb (context), eu-cyber-resilience-act-2024-2847/p-6750d9992e113273747a6a66 (context), eu-cyber-resilience-act-2024-2847/p-b6516009617b218514f78b9a (cited), eu-cyber-resilience-act-2024-2847/p-5c2c7843493d81204bde08b6 (context), eu-cyber-resilience-act-2024-2847/p-024cd3fb60c54c8281103724 (context), eu-cyber-resilience-act-2024-2847/p-a64c4fd7451e46c5aa055a30 (cited), eu-cyber-resilience-act-2024-2847/p-de99a811566a62f4972ad1f4 (context), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context), eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7b29f3c1-a72c-4bd9-8e61-dc39a7b20003","kind":"exception","title":"CRA: the administrative fines of Article 64 do not apply to infringements by open-source software stewards","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-25173600543e4876112cfcfc","quote":"inbreuken op deze verordening door opensourcesoftwarestewards."},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b6516009617b218514f78b9a","quote":"“opensourcesoftwaresteward”: een rechtspersoon die geen fabrikant is en die als oogmerk of doelstelling heeft om systematisch en duurzaam ondersteuning te verlenen voor de ontwikkeling van specifieke producten met digitale elementen die als vrije en opensourcesoftware kunnen worden aangemerkt en voor handelsactiviteiten bestemd zijn, en die de levensvatbaarheid van die producten waarborgt;"},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-25173600543e4876112cfcfc","quote":"In afwijking van de leden 2 tot en met 9 zijn de in die leden bedoelde administratieve geldboeten niet van toepassing op:"},{"id":"e4","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-a64c4fd7451e46c5aa055a30","quote":"Opensourcesoftwarestewards voeren een cyberbeveiligingsbeleid in en documenteren dat op een verifieerbare manier"},{"id":"e5","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-a64c4fd7451e46c5aa055a30","quote":"De verplichtingen van artikel 14, lid 1, zijn van toepassing op opensourcesoftwarestewards voor zover zij betrokken zijn bij de ontwikkeling van de producten met digitale elementen."},{"id":"e6","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e7","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."}],"actor":{"text":"Open-source software steward: a legal person, other than a manufacturer, whose purpose or objective is to provide systematic and sustained support for the development of specific products with digital elements that qualify as free and open-source software and are intended for commercial activities, and that ensures the viability of those products.","evidenceIds":["e2"]},"action":{"text":"The administrative fines of Article 64(2) to (9) do not apply to its infringements of the Regulation.","evidenceIds":["e3","e1"]},"conditions":[{"text":"Every element of the definition is met. A natural person or a manufacturer is not a steward, and publishing under an open-source licence does not by itself make someone a steward.","evidenceIds":["e2"]}],"exceptions":[{"text":"Only the administrative fines fall away. Stewards keep their own duties, such as a documented cybersecurity policy and, to the extent that they are involved in developing the products, the reporting duty of Article 14(1).","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"Applies from 11 December 2027, the general application date. Only Article 14 (11 September 2026) and Chapter IV (11 June 2026) apply earlier.","evidenceIds":["e6","e7"]}],"limitations":["Read in the archived Dutch consolidated text dated 20 November 2024, which is for information only and lists two corrigenda (OJ L 90555, 2.7.2025; OJ L 90828, 17.10.2025). The authentic Official Journal text, delegated and implementing acts and any later amendment are not in the archive, so the dates are those of the archived text.","Other corrective or restrictive measures and national law are not assessed. Whether the reporting duty of stewards under Article 24(3) starts with Article 14 on 11 September 2026 or with Article 24 on 11 December 2027 is not settled here. Whether any person is the steward of Flie is not decided.","Research proposition, not validated and not an executable rule. Empty claim lists do not establish that no other condition or exception exists."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-12-11","evidenceIds":["e6","e7"],"note":"Future rule: Art. 71(2) of Regulation (EU) 2024/2847 lets the Regulation apply from 11 December 2027, and Art. 64(10) is not among the provisions that apply earlier (Art. 14 from 11 September 2026, Chapter IV from 11 June 2026). Products placed on the market before that date are covered as Art. 69 sets out. A later postponement was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9f3c21a7-c48a-49e1-8d72-b7c1a6e20002

- inputSha256: `e1c0cd9725fab9cd17a52cd332fc89571f2e3627e7f3fe4787f74f2b25abcfae`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context), eu-cyber-resilience-act-2024-2847/p-6750d9992e113273747a6a66 (context), eu-cyber-resilience-act-2024-2847/p-b6516009617b218514f78b9a (cited), eu-cyber-resilience-act-2024-2847/p-5c2c7843493d81204bde08b6 (context), eu-cyber-resilience-act-2024-2847/p-548a313d2e8b270ceb546eb7 (context), eu-cyber-resilience-act-2024-2847/p-25fc9ee2be5eec6d93d7b4b7 (cited), eu-cyber-resilience-act-2024-2847/p-5fa4fd6b0aa9b82ac95b1ef5 (context), eu-cyber-resilience-act-2024-2847/p-aee8b647a6157ac6d41e562c (context), eu-cyber-resilience-act-2024-2847/p-dcd18c1a05c3cdc7011bbb5b (cited), eu-cyber-resilience-act-2024-2847/p-06e14e157108e240e7387bd8 (context), eu-cyber-resilience-act-2024-2847/p-932661a36c657c87d0cd444c (context), eu-cyber-resilience-act-2024-2847/p-53a46caedf7d5db92c1c4d9f (cited), eu-cyber-resilience-act-2024-2847/p-513dc82e2ef930f3c6265a15 (context), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context), eu-cyber-resilience-act-2024-2847/p-527f15ce20b8758644038fb2 (context), eu-cyber-resilience-act-2024-2847/p-ba1646247e866b97c7381d0d (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-9f3c21a7-c48a-49e1-8d72-b7c1a6e20002","kind":"obligation","title":"CRA: products with digital elements must allow vulnerabilities to be fixed through security updates, where applicable through automatic updates that users can switch off or postpone","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Op basis van de in artikel 13, lid 2, bedoelde beoordeling van cyberbeveiligingsrisico’s en indien van toepassing, moeten producten met digitale elementen:"},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"garanderen dat kwetsbaarheden kunnen worden aangepakt door middel van beveiligingsupdates, waaronder, indien van toepassing, door automatische beveiligingsupdates die worden geïnstalleerd binnen een passende termijn en die als standaardinstelling zijn ingeschakeld, met een duidelijk en gebruiksvriendelijk opt-outmechanisme, door de melding van beschikbare updates aan gebruikers, en door de mogelijkheid om die tijdelijk uit te stellen;"},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b6516009617b218514f78b9a","quote":"“fabrikant”: een natuurlijke of rechtspersoon die producten met digitale elementen ontwikkelt of vervaardigt of die producten met digitale elementen laat ontwerpen, ontwikkelen of vervaardigen, en die onder zijn naam of merk tegen betaling, met een verdienmodel of gratis in de handel brengt;"},{"id":"e4","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-25fc9ee2be5eec6d93d7b4b7","quote":"zorgen zij ervoor dat dat product is ontworpen, ontwikkeld en geproduceerd overeenkomstig de essentiële cyberbeveiligingsvereisten van deel I van bijlage I."},{"id":"e5","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-dcd18c1a05c3cdc7011bbb5b","quote":"op de markt aangeboden producten met digitale elementen waarvan het beoogde doel of het redelijkerwijs voorzienbaar gebruik een directe of indirecte logische of fysieke gegevensverbinding met een apparaat of netwerk omvat."},{"id":"e6","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-25fc9ee2be5eec6d93d7b4b7","quote":"In de beoordeling van de cyberbeveiligingsrisico’s wordt vermeld of, en zo ja op welke wijze, de beveiligingsvereisten van deel I, punt 2, van bijlage I, van toepassing zijn op het desbetreffende product met digitale elementen"},{"id":"e7","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-25fc9ee2be5eec6d93d7b4b7","quote":"Indien bepaalde essentiële cyberbeveiligingsvereisten niet van toepassing zijn op het product met digitale elementen, neemt de fabrikant in die technische documentatie daarvoor een duidelijke motivering op."},{"id":"e8","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-53a46caedf7d5db92c1c4d9f","quote":"hoe de standaardinstelling die de automatische installatie van beveiligingsupdates mogelijk maakt, zoals voorgeschreven in deel I, punt 2, c), van bijlage I, kan worden uitgeschakeld;"},{"id":"e9","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e10","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."},{"id":"e11","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"Voor producten met digitale elementen die vóór 11 december 2027 in de handel zijn gebracht, gelden de vereisten van deze verordening alleen indien die producten vanaf die datum ingrijpend worden gewijzigd."}],"actor":{"text":"Manufacturer: a person who develops or manufactures products with digital elements, or has them designed, developed or manufactured, and markets them under its own name or brand, for payment, through monetisation or free of charge.","evidenceIds":["e3","e4"]},"action":{"text":"Ensure that vulnerabilities can be addressed through security updates, including, where applicable, automatic security updates installed within an appropriate timeframe and enabled by default, with a clear and easy-to-use opt-out, notification of available updates to users and the option to postpone them temporarily.","evidenceIds":["e2"]},"conditions":[{"text":"The product with digital elements is made available on the market, and its intended purpose or reasonably foreseeable use includes a direct or indirect logical or physical data connection to a device or network.","evidenceIds":["e5"]},{"text":"The requirement applies on the basis of the cybersecurity risk assessment of Article 13(2) and where applicable. Automatic updates are likewise required only where applicable.","evidenceIds":["e1","e2"]},{"text":"The risk assessment states whether and how the requirements of Annex I, Part I, point 2 apply to the product. If a requirement does not apply, the technical documentation contains a clear justification.","evidenceIds":["e6","e7"]},{"text":"Separately, the user information explains how to switch off the default automatic installation of security updates.","evidenceIds":["e8"]}],"timing":[{"text":"Applies from 11 December 2027, the general application date. Only Article 14 (11 September 2026) and Chapter IV (11 June 2026) apply earlier.","evidenceIds":["e9","e10"]},{"text":"Products placed on the market before 11 December 2027 are covered only if they are substantially modified from that date.","evidenceIds":["e11"]}],"limitations":["Read in the archived Dutch consolidated text dated 20 November 2024, which is for information only and lists two corrigenda (OJ L 90555, 2.7.2025; OJ L 90828, 17.10.2025). The authentic Official Journal text, delegated and implementing acts and any later amendment are not in the archive, so the dates are those of the archived text.","The exclusions and limits of Article 2(2) to (8) are not modelled here. Whether Flie is a covered product, or who would be its manufacturer, is not decided.","The text gives no number of days for the appropriate timeframe and does not require updates that users cannot refuse. The risk assessment of a specific product is not available here.","Research proposition, not validated and not an executable rule. Empty claim lists do not establish that no other condition or exception exists."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-12-11","evidenceIds":["e9","e10"],"note":"Future rule: Art. 71(2) of Regulation (EU) 2024/2847 lets the Regulation apply from 11 December 2027, and Art. 13 with Annex I is not among the provisions that apply earlier (Art. 14 from 11 September 2026, Chapter IV from 11 June 2026). Products placed on the market before that date are covered as Art. 69 sets out. A later postponement was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a1d3bf71-73d2-48b6-9fa1-fc7ab2e10002

- inputSha256: `57650b99539e45d406d9b11f5be51ab4d84ac2b0cd4c3cbab521977b7080de1c`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-548a313d2e8b270ceb546eb7 (context), eu-cyber-resilience-act-2024-2847/p-25fc9ee2be5eec6d93d7b4b7 (cited), eu-cyber-resilience-act-2024-2847/p-5fa4fd6b0aa9b82ac95b1ef5 (context), eu-cyber-resilience-act-2024-2847/p-6750d9992e113273747a6a66 (context), eu-cyber-resilience-act-2024-2847/p-b6516009617b218514f78b9a (cited), eu-cyber-resilience-act-2024-2847/p-5c2c7843493d81204bde08b6 (context), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (cited), eu-cyber-resilience-act-2024-2847/p-932661a36c657c87d0cd444c (context), eu-cyber-resilience-act-2024-2847/p-aee8b647a6157ac6d41e562c (context), eu-cyber-resilience-act-2024-2847/p-dcd18c1a05c3cdc7011bbb5b (cited), eu-cyber-resilience-act-2024-2847/p-06e14e157108e240e7387bd8 (context), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context), eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-527f15ce20b8758644038fb2 (context), eu-cyber-resilience-act-2024-2847/p-ba1646247e866b97c7381d0d (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-a1d3bf71-73d2-48b6-9fa1-fc7ab2e10002","kind":"obligation","title":"CRA: a manufacturer that finds a vulnerability in an integrated component must report it to whoever makes or maintains the component, fix it without delay and share any fix it developed","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-25fc9ee2be5eec6d93d7b4b7","quote":"Bij de vaststelling van een kwetsbaarheid in een component, met inbegrip van een opensourcecomponent, die in het product met digitale elementen is geïntegreerd, melden fabrikanten de kwetsbaarheid aan de persoon of entiteit die de component vervaardigt of onderhoudt, en pakken onverwijld de kwetsbaarheid aan en verhelpen die in overeenstemming met de vereisten inzake de respons op kwetsbaarheden van deel II van bijlage I."},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b6516009617b218514f78b9a","quote":"“fabrikant”: een natuurlijke of rechtspersoon die producten met digitale elementen ontwikkelt of vervaardigt of die producten met digitale elementen laat ontwerpen, ontwikkelen of vervaardigen, en die onder zijn naam of merk tegen betaling, met een verdienmodel of gratis in de handel brengt;"},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-25fc9ee2be5eec6d93d7b4b7","quote":"Wanneer fabrikanten een wijziging van software of hardware hebben ontwikkeld om de kwetsbaarheid van die component aan te pakken, delen zij de desbetreffende code of documentatie met de persoon of entiteit die de component vervaardigt of onderhoudt, indien passend in een machineleesbaar formaat."},{"id":"e4","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ce4a6f566c1dcc4e210af04e","quote":"kwetsbaarheden onverwijld aanpakken en verhelpen, onder meer door beveiligingsupdates te verstrekken;"},{"id":"e5","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-dcd18c1a05c3cdc7011bbb5b","quote":"op de markt aangeboden producten met digitale elementen waarvan het beoogde doel of het redelijkerwijs voorzienbaar gebruik een directe of indirecte logische of fysieke gegevensverbinding met een apparaat of netwerk omvat."},{"id":"e6","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e7","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."},{"id":"e8","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"Voor producten met digitale elementen die vóór 11 december 2027 in de handel zijn gebracht, gelden de vereisten van deze verordening alleen indien die producten vanaf die datum ingrijpend worden gewijzigd."}],"actor":{"text":"Manufacturer: a person who develops or manufactures products with digital elements, or has them designed, developed or manufactured, and markets them under its own name or brand, for payment, through monetisation or free of charge.","evidenceIds":["e2","e1"]},"action":{"text":"(1) Report the vulnerability to the person or entity manufacturing or maintaining the component. (2) Address and remedy it without delay in accordance with Annex I, Part II. (3) If the manufacturer developed a software or hardware change to address it, share the relevant code or documentation with that person or entity, where appropriate in a machine-readable format.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The product with digital elements is made available on the market, and its intended purpose or reasonably foreseeable use includes a direct or indirect logical or physical data connection to a device or network.","evidenceIds":["e5"]},{"text":"Reporting and remedying: the manufacturer identifies a vulnerability in a component, including an open-source component, integrated in its product.","evidenceIds":["e1"]},{"text":"Sharing code or documentation: only when the manufacturer has developed a software or hardware change to address the vulnerability of that component.","evidenceIds":["e3"]}],"timing":[{"text":"The vulnerability is addressed and remedied without delay; the text sets no number of days and no separate time limit for the report or the sharing.","evidenceIds":["e1","e3"]},{"text":"Applies from 11 December 2027, the general application date. Only Article 14 (11 September 2026) and Chapter IV (11 June 2026) apply earlier.","evidenceIds":["e6","e7"]},{"text":"Products placed on the market before 11 December 2027 are covered only if they are substantially modified from that date.","evidenceIds":["e8"]}],"limitations":["Read in the archived Dutch consolidated text dated 20 November 2024, which is for information only and lists two corrigenda (OJ L 90555, 2.7.2025; OJ L 90828, 17.10.2025). The authentic Official Journal text, delegated and implementing acts and any later amendment are not in the archive, so the dates are those of the archived text.","The exclusions and limits of Article 2(2) to (8) are not modelled here. Whether Flie is a covered product, or who would be its manufacturer, is not decided.","Due diligence when integrating components (Article 13(5)), handling during the support period (Article 13(8)) and reporting of actively exploited vulnerabilities (Article 14) are separate rules.","Research proposition, not validated and not an executable rule. Empty claim lists do not establish that no other condition or exception exists."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-12-11","evidenceIds":["e6","e7"],"note":"Future rule: Art. 71(2) of Regulation (EU) 2024/2847 lets the Regulation apply from 11 December 2027, and Art. 13 with Annex I is not among the provisions that apply earlier (Art. 14 from 11 September 2026, Chapter IV from 11 June 2026). Products placed on the market before that date are covered as Art. 69 sets out. A later postponement was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a67c4e92-c48a-49e1-8d72-b7c1a6e20005

- inputSha256: `d8bbdec516d927b976b14c588593aad1a8594b77b6c2330846ccb965ceb09140`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context), eu-cyber-resilience-act-2024-2847/p-548a313d2e8b270ceb546eb7 (context), eu-cyber-resilience-act-2024-2847/p-25fc9ee2be5eec6d93d7b4b7 (cited), eu-cyber-resilience-act-2024-2847/p-5fa4fd6b0aa9b82ac95b1ef5 (context), eu-cyber-resilience-act-2024-2847/p-6750d9992e113273747a6a66 (context), eu-cyber-resilience-act-2024-2847/p-b6516009617b218514f78b9a (cited), eu-cyber-resilience-act-2024-2847/p-5c2c7843493d81204bde08b6 (cited), eu-cyber-resilience-act-2024-2847/p-aee8b647a6157ac6d41e562c (context), eu-cyber-resilience-act-2024-2847/p-dcd18c1a05c3cdc7011bbb5b (cited), eu-cyber-resilience-act-2024-2847/p-06e14e157108e240e7387bd8 (cited), eu-cyber-resilience-act-2024-2847/p-429321872cd9df13cd0e37d3 (context), eu-cyber-resilience-act-2024-2847/p-eaa4f3e5c048ef61db54fb1c (cited), eu-cyber-resilience-act-2024-2847/p-d445853fecedb4d36358a8b3 (cited), eu-cyber-resilience-act-2024-2847/p-024cd3fb60c54c8281103724 (context), eu-cyber-resilience-act-2024-2847/p-d5b0479adce21af9418bb085 (cited), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context), eu-cyber-resilience-act-2024-2847/p-527f15ce20b8758644038fb2 (context), eu-cyber-resilience-act-2024-2847/p-ba1646247e866b97c7381d0d (cited), eu-cyber-resilience-act-2024-2847/p-bac246b027fe8835a6202f20 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a67c4e92-c48a-49e1-8d72-b7c1a6e20005","kind":"obligation","title":"CRA Annex I, Part I, point 2(f): the manufacturer must ensure that the product protects the integrity of data, commands, programs and configurations against manipulation or modification not authorised by the user, and reports corruption","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Op basis van de in artikel 13, lid 2, bedoelde beoordeling van cyberbeveiligingsrisico’s en indien van toepassing, moeten producten met digitale elementen:"},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"de integriteit van opgeslagen, verzonden of anderszins verwerkte gegevens, persoonsgegevens of andere gegevens, commando’s, programma’s en configuraties beschermen tegen manipulatie of wijziging die niet door de gebruiker is toegestaan, en melding maken van beschadiging;"},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-25fc9ee2be5eec6d93d7b4b7","quote":"Wanneer fabrikanten een product met digitale elementen in de handel brengen, zorgen zij ervoor dat dat product is ontworpen, ontwikkeld en geproduceerd overeenkomstig de essentiële cyberbeveiligingsvereisten van deel I van bijlage I."},{"id":"e4","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b6516009617b218514f78b9a","quote":"“fabrikant”: een natuurlijke of rechtspersoon die producten met digitale elementen ontwikkelt of vervaardigt of die producten met digitale elementen laat ontwerpen, ontwikkelen of vervaardigen, en die onder zijn naam of merk tegen betaling, met een verdienmodel of gratis in de handel brengt;"},{"id":"e5","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-25fc9ee2be5eec6d93d7b4b7","quote":"In de beoordeling van de cyberbeveiligingsrisico’s wordt vermeld of, en zo ja op welke wijze, de beveiligingsvereisten van deel I, punt 2, van bijlage I, van toepassing zijn op het desbetreffende product met digitale elementen en op welke wijze die vereisten worden uitgevoerd op basis van de beoordeling van de cyberbeveiligingsrisico’s."},{"id":"e6","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-25fc9ee2be5eec6d93d7b4b7","quote":"Indien bepaalde essentiële cyberbeveiligingsvereisten niet van toepassing zijn op het product met digitale elementen, neemt de fabrikant in die technische documentatie daarvoor een duidelijke motivering op."},{"id":"e7","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-dcd18c1a05c3cdc7011bbb5b","quote":"Deze verordening is van toepassing op op de markt aangeboden producten met digitale elementen waarvan het beoogde doel of het redelijkerwijs voorzienbaar gebruik een directe of indirecte logische of fysieke gegevensverbinding met een apparaat of netwerk omvat."},{"id":"e8","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-eaa4f3e5c048ef61db54fb1c","quote":"Een importeur of distributeur wordt voor de toepassing van deze verordening als een fabrikant beschouwd en moet aan de artikelen 13 en 14 voldoen wanneer die importeur of distributeur een product met digitale elementen onder zijn naam of merk in de handel brengt of een ingrijpende wijziging uitvoert aan een reeds in de handel gebrachte product met digitale elementen."},{"id":"e9","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-d445853fecedb4d36358a8b3","quote":"Een andere natuurlijke of rechtspersoon dan de fabrikant, de importeur of de distributeur die een ingrijpende wijziging uitvoert aan een product met digitale elementen en het op de markt aanbiedt, wordt voor de toepassing van deze verordening als fabrikant beschouwd."},{"id":"e10","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-d445853fecedb4d36358a8b3","quote":"De in lid 1 van dit artikel bedoelde persoon moet aan de in de artikelen 13 en 14, vermelde verplichtingen voldoen voor het deel van het product met digitale elementen waarop de ingrijpende wijziging betrekking heeft of, indien de ingrijpende wijziging gevolgen heeft voor de cyberbeveiliging van het product met digitale elementen als geheel, voor het gehele product."},{"id":"e11","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-dcd18c1a05c3cdc7011bbb5b","quote":"Deze verordening is niet van toepassing op producten met digitale elementen waarop de volgende rechtshandelingen van de Unie van toepassing zijn:"},{"id":"e12","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-dcd18c1a05c3cdc7011bbb5b","quote":"Verordening (EU) 2017/745;"},{"id":"e13","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-dcd18c1a05c3cdc7011bbb5b","quote":"Verordening (EU) 2017/746;"},{"id":"e14","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-dcd18c1a05c3cdc7011bbb5b","quote":"Verordening (EU) 2019/2144."},{"id":"e15","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-dcd18c1a05c3cdc7011bbb5b","quote":"Deze verordening is niet van toepassing op producten met digitale elementen die zijn gecertificeerd overeenkomstig Verordening (EU) 2018/1139."},{"id":"e16","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-dcd18c1a05c3cdc7011bbb5b","quote":"Deze verordening is niet van toepassing op uitrusting die binnen het toepassingsgebied van Richtlijn 2014/90/EU van het Europees Parlement en de Raad ( 1 ) valt."},{"id":"e17","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-06e14e157108e240e7387bd8","quote":"Deze verordening is niet van toepassing op reserveonderdelen die op de markt worden aangeboden ter vervanging van identieke componenten in producten door digitale elementen en die zijn vervaardigd volgens dezelfde specificaties als de componenten die zij beogen te vervangen."},{"id":"e18","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-06e14e157108e240e7387bd8","quote":"Deze verordening is niet van toepassing op producten met digitale elementen die uitsluitend voor doeleinden van nationale veiligheid of voor defensiedoeleinden zijn ontwikkeld of gewijzigd, noch op producten die specifiek zijn ontworpen voor de verwerking van gerubriceerde informatie."},{"id":"e19","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-5c2c7843493d81204bde08b6","quote":"“in de handel brengen”: een product met digitale elementen voor het eerst in de Unie op de markt aanbieden;"},{"id":"e20","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e21","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."},{"id":"e22","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"Voor producten met digitale elementen die vóór 11 december 2027 in de handel zijn gebracht, gelden de vereisten van deze verordening alleen indien die producten vanaf die datum ingrijpend worden gewijzigd."},{"id":"e23","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-d5b0479adce21af9418bb085","quote":"“ingrijpende wijziging”: een wijziging van het product met digitale elementen nadat het in de handel is gebracht, die gevolgen heeft voor de conformiteit van het product met digitale elementen met de essentiële cyberbeveiligingsvereisten van deel I van bijlage I of leidt tot een wijziging van het beoogde doel waarvoor het product met digitale elementen is beoordeeld;"},{"id":"e24","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"In afwijking van lid 2 van dit artikel zijn de in artikel 14 vastgestelde verplichtingen van toepassing op alle producten met digitale elementen die binnen het toepassingsgebied van deze verordening vallen en die vóór 11 december 2027 in de handel zijn gebracht."}],"actor":{"text":"Manufacturer that places a product with digital elements on the market (Article 13(1)): a natural or legal person that develops or manufactures such products, or has them designed, developed or manufactured, and markets them under its own name or trademark, whether for payment, with another form of monetisation or free of charge (Article 3).","evidenceIds":["e3","e4"]},"action":{"text":"Must ensure that the product was designed, developed and produced so that the product itself (a) protects the integrity of stored, transmitted or otherwise processed data, personal or other, and of commands, programs and configurations against any manipulation or modification not authorised by the user, and (b) reports corruption.","evidenceIds":["e3","e1","e2"]},"conditions":[{"text":"The requirement applies on the basis of the cybersecurity risk assessment under Article 13(2) and where applicable to the product. The assessment states whether and how the point 2 requirements apply to the product and how they are implemented (Article 13(3)). If a requirement does not apply to the product, the manufacturer includes a clear justification in the technical documentation (Article 13(4)).","evidenceIds":["e1","e5","e6"]},{"text":"The product is within the scope of the Regulation: a product with digital elements made available on the market whose intended purpose or reasonably foreseeable use includes a direct or indirect logical or physical data connection to a device or network (Article 2(1)).","evidenceIds":["e7"]},{"text":"An importer or distributor counts as the manufacturer, and must comply with Articles 13 and 14, if it places the product on the market under its own name or trademark or substantially modifies a product already placed on the market (Article 21). Another person that substantially modifies the product and makes it available on the market also counts as the manufacturer, for the part affected by the modification or, if the cybersecurity of the product as a whole is affected, for the whole product (Article 22).","evidenceIds":["e8","e9","e10"]}],"exceptions":[{"text":"The Regulation does not apply to products with digital elements to which Regulation (EU) 2017/745, (EU) 2017/746 or (EU) 2019/2144 applies (Article 2(2)), products certified under Regulation (EU) 2018/1139 (Article 2(3)) or equipment within the scope of Directive 2014/90/EU (Article 2(4)).","evidenceIds":["e11","e12","e13","e14","e15","e16"]},{"text":"The Regulation does not apply to spare parts made available to replace identical components in products with digital elements and manufactured to the same specifications as the components they are intended to replace (Article 2(6)).","evidenceIds":["e17"]},{"text":"The Regulation does not apply to products developed or modified exclusively for national security or defence purposes, nor to products specifically designed to process classified information (Article 2(7)).","evidenceIds":["e18"]}],"timing":[{"text":"When the manufacturer places the product on the market, that is, makes it available on the Union market for the first time (Article 13(1); Article 3).","evidenceIds":["e3","e19"]},{"text":"The Regulation applies from 11 December 2027 (Article 71(2)). Article 13 with Annex I is not among the provisions that apply earlier (Article 14 from 11 September 2026; Chapter IV from 11 June 2026).","evidenceIds":["e20","e21"]},{"text":"Products placed on the market before 11 December 2027 are covered only if they are substantially modified from that date (Article 69(2)): a change after placing on the market that affects compliance with Annex I, Part I, or changes the intended purpose for which the product was assessed (Article 3). The derogation in Article 69(3) concerns only the Article 14 obligations.","evidenceIds":["e22","e23","e24"]}],"limitations":["The reporting of corruption in point 2(f) is a property of the product. The text does not say to whom or how the product reports it. It is not the duty of the manufacturer to notify actively exploited vulnerabilities and severe incidents, which Article 14 governs separately with its own triggers and dates.","The authorisation that counts is that of the user. Point 2(f) does not say how the user gives it, and the definitions in Article 3 do not define 'user'. How this works together with automatic security updates (point 2(c)) is not stated.","Not worked out here: delegated acts under Article 2(5) that may limit or exclude application for products under other Union rules; Article 4(2) and (3) on non-compliant products shown at trade fairs and on unfinished software for testing; the separate position of open-source software stewards (Article 24). Whether a given product is covered, or who is its manufacturer, is not decided; that includes Flie.","Read in the archived Dutch consolidated text, which is for information only; the authentic Official Journal text, corrigenda, delegated and implementing acts and later amendments are not archived. The English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions.","LR5 improvement 2026-12-24 (Opus, session claude-20261224-b29-im5): the authorisation by the user and personal data were restored in the action; the manufacturer, the scope and its exclusions, the application date and the Article 69 transition were added with quotations. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-12-11","evidenceIds":["e20","e21"],"note":"Future rule: Art. 71(2) of Regulation (EU) 2024/2847 lets the Regulation apply from 11 December 2027, and Art. 13 with Annex I is not among the provisions that apply earlier (Art. 14 from 11 September 2026, Chapter IV from 11 June 2026). Products placed on the market before that date are covered as Art. 69 sets out. A later postponement was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-construction-products-regulation-2024-3110 p-4676111a529899e1412e58ea (context by lk-d37908bd-6a41-47d8-a8bc-1290f2f47b2b, lk-f8a39f8e-9f2d-4836-b58a-0052140d573c)

```text
Artikel 60
Gebruik van vereenvoudigde procedures door micro-ondernemingen
1. Een micro-onderneming kan het typeonderzoek of de typeberekening voor een essentieel kenmerk in het kader van het in bijlage IX, punt 5, beschreven beoordelings- en verificatiesysteem 3 vervangen door een specifiek deel in de in artikel 22, lid 3, bedoelde technische documentatie waarin gegevens worden verstrekt die gelijkwaardig zijn aan de voor dat essentiële kenmerk vereiste beoordeling overeenkomstig de toepasselijke geharmoniseerde technische specificaties of het Europees beoordelingsdocument.
2. In plaats van de in bijlage IX beschreven beoordeling van de prestaties van het product beoordeelt en certificeert een aangemelde instantie of TBI of de in lid 1 van dit artikel bedoelde verplichtingen correct zijn nagekomen.
```

### eu-construction-products-regulation-2024-3110 p-72d6e65c487b00ab20cc3034 (cited by lk-d37908bd-6a41-47d8-a8bc-1290f2f47b2b, lk-f8a39f8e-9f2d-4836-b58a-0052140d573c)

```text
Artikel 61
Als maatwerk vervaardigde niet-seriematige producten
1. Als alternatief voor de vrijstelling in artikel 14, punt a), kan een fabrikant van een product dat voldoet aan de voorwaarden van artikel 14, punt a), de prestatiebeoordeling van het product vervangen door een specifiek deel in de in artikel 22, lid 3, bedoelde technische documentatie waaruit blijkt dat het product aan de toepasselijke eisen voldoet, waarbij de fabrikant gegevens verstrekt die gelijkwaardig zijn aan de gegevens die vereist zijn door deze verordening en de toepasselijke geharmoniseerde technische specificaties of het Europees beoordelingsdocument.
2. Indien het toepasselijke beoordelings- en verificatiesysteem een prestatiebeoordeling door een aangemelde instantie zoals bedoeld in bijlage IX omvat, beoordeelt en certificeert een aangemelde instantie of TBI, in plaats van de prestaties van het product te beoordelen zoals beschreven in bijlage IX, of de in lid 1 van dit artikel bedoelde verplichtingen correct zijn nagekomen.
```

### eu-construction-products-regulation-2024-3110 p-9c3f5c07c3631fd46730dc3a (context by lk-d37908bd-6a41-47d8-a8bc-1290f2f47b2b, lk-f8a39f8e-9f2d-4836-b58a-0052140d573c)

```text
Artikel 62
Erkenning van de beoordeling en verificatie door een andere aangemelde instantie
1. Wanneer een aangemelde instantie een bepaald product moet beoordelen en verifiëren overeenkomstig bijlage IX, kan zij afzien van de beoordeling en de verificatie en de beoordeling en verificatie die door een andere aangemelde instantie voor dezelfde marktdeelnemer zijn uitgevoerd, erkennen indien aan elk van de volgende voorwaarden is voldaan:
a)
het product is correct beoordeeld en geverifieerd door de andere aangemelde instantie;
b)
de beoordeelde of geverifieerde marktdeelnemer stemt ermee in alle relevante gegevens en documenten te delen met de erkennende aangemelde instantie, en
c)
de geldigheid van het certificaat is beperkt tot de geldigheid van het door de andere aangemelde instantie afgegeven certificaat.
Dit lid is ook van toepassing op valideringsverslagen en op beoordelingen van de berekening van de ecologische duurzaamheid die zijn uitgevoerd in het kader van Verordening (EU) 2024/1781.
2. Wanneer een aangemelde instantie een bepaald product moet beoordelen en verifiëren overeenkomstig bijlage IX, kan zij afzien van de beoordeling en verificatie van de onderdelen of materialen ervan en de resultaten van de beoordeling en verificatie door een andere aangemelde instantie erkennen, indien de aanbieder van die onderdelen of materialen het vereiste beoordelings- en verificatiesysteem daarop heeft toegepast en er tussen de fabrikant van het product en de aanbieder een overeenkomst bestaat die de vrije uitwisseling van alle informatie tussen hen en de aangemelde instanties waarborgt met het oog op de naleving van deze verordening.
Dit lid is ook van toepassing op beoordelingen van berekeningen van de ecologische duurzaamheid die zijn uitgevoerd in het kader van Verordening (EU) 2024/1781.
HOOFDSTUK VIII
MARKTTOEZICHT- EN VRIJWARINGSPROCEDURES
```

### eu-construction-products-regulation-2024-3110 p-218c780402d675e28306fef8 (context by lk-d37908bd-6a41-47d8-a8bc-1290f2f47b2b)

```text
Artikel 13
Prestatie- en conformiteitsverklaring
1. Wanneer een product onder een overeenkomstig de artikelen 5 of 6 vastgestelde geharmoniseerde technische specificatie valt, wordt de fabrikant onderworpen aan het toepasselijke beoordelings- en controlesysteem van bijlage IX en stelt hij een prestatie- en conformiteitsverklaring op voordat een dergelijk product in de handel wordt gebracht. Wanneer een product onder een overeenkomstig artikel 7 vastgestelde geharmoniseerde technische specificatie valt, controleert de fabrikant ook of het product voldoet aan de toepasselijke productvereisten die in gedelegeerde handelingen zijn gespecificeerd. De fabrikant van een product dat niet onder een geharmoniseerde technische specificatie valt, kan een prestatie- en conformiteitsverklaring afgeven overeenkomstig het desbetreffende Europese beoordelingsdocument en de Europese technische beoordeling.
2. Door de prestatie- en conformiteitsverklaring op te stellen, neemt de fabrikant de verantwoordelijkheid op zich voor de conformiteit van het product met de aangegeven prestaties ervan en met alle toepasselijke productvereisten en wordt hij aansprakelijk overeenkomstig de Uniewetgeving en de nationale wetgeving inzake contractuele en niet-contractuele aansprakelijkheid. Zonder objectieve aanwijzingen voor het tegendeel gaan de lidstaten ervan uit dat de door de fabrikant opgestelde prestatie- en conformiteitsverklaring nauwkeurig en betrouwbaar is.
In geval van non-conformiteit of het ontbreken van een prestatie- en conformiteitsverklaring wanneer een dergelijke verklaring vereist is, mag het product niet op de markt worden aangeboden.
```

### eu-construction-products-regulation-2024-3110 p-d27db463c9c43826ba194f26 (cited by lk-d37908bd-6a41-47d8-a8bc-1290f2f47b2b)

```text
Artikel 14
Vrijstellingen van het opstellen van een prestatie- en conformiteitsverklaring
In afwijking van artikel 13, lid 1, mag een fabrikant besluiten de toepasselijke beoordeling en verificatie van de conformiteit van het product met de toepasselijke productvereisten niet te ondergaan en een prestatie- en conformiteitsverklaring niet op te stellen wanneer een van de volgende situaties van toepassing is:
a)
het product is afzonderlijk of als maatwerk vervaardigd en voldoet aan alle volgende voorwaarden:
i)
het is vervaardigd in een niet-seriematig productieproces;
ii)
het is geproduceerd in verband met een specifieke bestelling;
iii)
het is in één enkel geïdentificeerd bouwwerk geïnstalleerd door een fabrikant die ook verantwoordelijk is voor de veilige verwerking van het product in het bouwwerk, en
iv)
het voldoet aan de toepasselijke nationale regels en het staat onder het toezicht van diegenen die uit hoofde van die regels als verantwoordelijken voor de veilige uitvoering van de bouwwerken zijn aangewezen;
b)
het product is vervaardigd op een uitsluitend voor monumentenzorg geschikte manier in een niet-seriematig productieproces voor de deugdelijke renovatie van bouwwerken die als onderdeel van een als waardevol aangemerkt gebied of vanwege hun bijzondere architecturale of historische waarde, officieel beschermd zijn, overeenkomstig de toepasselijke nationale regels.
```

### eu-construction-products-regulation-2024-3110 p-7f6ff00a4480a3f58230b268 (context by lk-d37908bd-6a41-47d8-a8bc-1290f2f47b2b)

```text
Artikel 15
Inhoud van de prestatie- en conformiteitsverklaring
1. De prestatie- en conformiteitsverklaring wordt opgesteld volgens het model in bijlage V. In de prestatie- en conformiteitsverklaring worden de prestaties van producten geformuleerd met betrekking tot hun essentiële kenmerken overeenkomstig de relevante geharmoniseerde technische specificaties of het Europees beoordelingsdocument.
Wanneer overeenkomstig artikel 7 gespecificeerde productvereisten van toepassing zijn, wordt in de prestatie- en conformiteitsverklaring vermeld dat is aangetoond dat aan die eisen is voldaan.
2. De prestatie- en conformiteitsverklaring bevat de prestaties inzake ecologische duurzaamheid van het product gedurende de levenscyclus met betrekking tot de in bijlage II vermelde vooraf bepaalde essentiële milieukenmerken voor de aangegeven kenmerken. De prestaties omvatten de gebruikte of waarschijnlijk te gebruiken verpakking en worden berekend aan de hand van de meest recente versie van de software die gratis beschikbaar is op de website van de Commissie.
Updates van de in de eerste alinea bedoelde software worden één jaar na de bekendmaking ervan verplicht voor de toepassing van deze verordening. Dergelijke software-updates kunnen vanaf de datum van bekendmaking vrijwillig worden toegepast.
3. De prestatie- en conformiteitsverklaring heeft ten minste betrekking op de prestaties van een product gedurende de levenscyclus met betrekking tot de volgende essentiële kenmerken:
a)
de essentiële kenmerken in de punten a) tot en met d) van bijlage II, vanaf 8 januari 2026;
b)
de essentiële kenmerken in de punten e) tot en met m) van bijlage II, vanaf 9 januari 2030;
c)
de essentiële kenmerken in de punten n) tot en met s) van bijlage II, vanaf 9 januari 2032.
De prestatie- en conformiteitsverklaring heeft ook betrekking op de essentiële kenmerken die altijd moeten worden aangegeven, zoals bepaald in de overeenkomstig artikel 5, lid 5, vastgestelde gedelegeerde handelingen.
4. Op de prestatie- en conformiteitsverklaring mag geen andere markering dan de CE-markering worden aangebracht.
5. De Commissie is bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen om het model in bijlage V te wijzigen teneinde het aan te passen aan de technische vooruitgang met betrekking tot nieuwe informatiebehoeften, de naleving van de in de artikelen 76 en 77 vastgestelde vereisten inzake digitale productpaspoorten te vergemakkelijken en interoperabiliteit en correcte integratie met het systeem voor een digitaal productpaspoort voor de bouw overeenkomstig artikel 75 te waarborgen.
6. De informatie zoals bedoeld in artikel 31 of in voorkomend geval, in artikel 33 van Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad (27), wordt samen met de prestatie- en conformiteitsverklaring verstrekt.
```

### eu-construction-products-regulation-2024-3110 p-a0e7fd422e46bd34110ee851 (cited by lk-d37908bd-6a41-47d8-a8bc-1290f2f47b2b, lk-d85d324a-cd81-47df-b44c-3cca93bb528b, lk-f8a39f8e-9f2d-4836-b58a-0052140d573c, lk-fe3532b2-0ae9-40b5-b054-3a47aa516c70)

```text
Artikel 95
Afwijkingen en overgangsbepalingen
1. Uit hoofde van Verordening (EU) nr. 305/2011 aangewezen productcontactpunten voor de bouw worden ook geacht te zijn aangewezen uit hoofde van deze verordening.
2. Uit hoofde van Verordening (EU) nr. 305/2011 aangewezen of aangemelde TBI’s en aangemelde instanties worden ook geacht te zijn aangewezen of aangemeld uit hoofde van deze verordening. Zij worden echter opnieuw beoordeeld en aangewezen door de aanwijzende lidstaten in overeenstemming met hun periodieke herbeoordelingscyclus en uiterlijk op 8 januari 2030. De bezwaarprocedure van artikel 51, lid 5, van deze verordening is van toepassing.
3. Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken.
4. Europese beoordelingsdocumenten waarvan de referentienummers uiterlijk op 8 januari 2026 in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, blijven geldig tot 9 januari 2031, tenzij ze om andere redenen zijn vervallen. Producten worden niet in de handel gebracht op basis van Europese technische beoordelingen die na 9 januari 2036 overeenkomstig die Europese beoordelingsdocumenten zijn afgegeven.
5. Wanneer een overeenkomstig artikel 5, lid 8, of artikel 6, lid 1, van deze verordening vastgestelde geharmoniseerde technische specificatie betrekking heeft op hetzelfde product en hetzelfde beoogde gebruik als een Europees beoordelingsdocument waarvan het referentienummer is opgenomen in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst, wordt het Europees beoordelingsdocument niet langer gebruikt voor de toepassing van deze verordening en worden producten niet in de handel gebracht op basis van Europese technische beoordelingen die overeenkomstig dat Europees beoordelingsdocument zijn afgegeven.
6. Europese technische beoordelingen die zijn afgegeven op grond van Europese beoordelingsdocumenten waarvan de referentienummers op 8 januari 2026 niet in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, worden behandeld als verzoeken om Europese technische beoordeling in het kader van deze verordening. De administratieve overdracht vindt voor de fabrikant kosteloos plaats.
7. Certificaten, testverslagen en Europese technische beoordelingen die uit hoofde van Verordening (EU) nr. 305/2011 zijn afgegeven, kunnen worden gebruikt als technische basis om aan te tonen dat een product aan deze verordening voldoet wanneer het producttype overeenkomt met een producttype uit hoofde van deze verordening, en wanneer de vereisten en beoordelingsmethoden geldig zijn in het licht van de toepasselijke geharmoniseerde technische specificatie of het toepasselijke Europese beoordelingsdocument. Dergelijke documenten kunnen onder de voorwaarden van artikel 62 van deze verordening, die op overeenkomstige wijze worden toegepast, worden erkend.
8. Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen.
Voor de toepassing van artikel 5, lid 7, artikel 6, lid 1, en artikel 31, lid 2, van deze verordening worden geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die niet zijn ingetrokken, behandeld als geharmoniseerde prestatienormen.
9. De in de hoofdstukken I tot en met III vastgestelde vereisten en verplichtingen voor marktdeelnemers zijn alleen van toepassing op een bepaalde productfamilie of een bepaalde productcategorie binnen een dergelijke familie vanaf één jaar na de datum van vaststelling van een in artikel 5, lid 8, bedoelde uitvoeringshandeling die een geharmoniseerde norm verplicht stelt of een in artikel 6, lid 1, bedoelde uitvoeringshandeling die betrekking heeft op die productfamilie of -categorie, tenzij in de uitvoeringshandeling een latere toepassingsdatum is vastgesteld. Marktdeelnemers kunnen er niettemin voor kiezen die geharmoniseerde technische specificaties vanaf de inwerkingtreding ervan toe te passen door de procedure te volgen die tot een prestatie- en conformiteitsverklaring leidt.
10. Uiterlijk één jaar na de datum van toepassing van vereisten en verplichtingen met betrekking tot een bepaalde productfamilie of -categorie zoals bedoeld in lid 9 van dit artikel, schrapt de Commissie de referentienummers van geharmoniseerde normen en Europese beoordelingsdocumenten of delen daarvan, die overeenkomstig artikel 17, lid 5, en artikel 22 van Verordening (EU) nr. 305/2011 zijn bekendgemaakt, uit het Publicatieblad van de Europese Unie indien ze betrekking hebben op dezelfde productfamilie of -categorie.
```

### eu-construction-products-regulation-2024-3110 p-d092721a41fab0b38bc03787 (cited by lk-d37908bd-6a41-47d8-a8bc-1290f2f47b2b, lk-d85d324a-cd81-47df-b44c-3cca93bb528b, lk-f8a39f8e-9f2d-4836-b58a-0052140d573c, lk-fe3532b2-0ae9-40b5-b054-3a47aa516c70)

```text
Artikel 96
Inwerkingtreding
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van 8 januari 2026, met uitzondering van de artikelen 1 tot en met artikel 4, artikel 5, leden 1 tot en met 7, artikel 7, lid 1, artikel 9, artikel 10, artikel 12, lid 1, eerste alinea, artikel 16, lid 3, artikel 37, lid 4, artikel 63, artikel 89 en artikel 90, en bijlagen I, II, III, IV, VII, IX en X daarbij, die van toepassing zijn met ingang van 7 januari 2025, en artikel 92, dat van toepassing is met ingang van 8 januari 2027.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
Gedaan te Straatsburg, 27 november 2024.
Voor het Europees Parlement
De voorzitter
R. METSOLA
Voor de Raad
De voorzitter
BÓKA J.
(1) PB C 75 van 28.2.2023, blz. 159.
(2) Standpunt van het Europees Parlement van 10 april 2024 (nog niet in het Publicatieblad bekendgemaakt) en besluit van de Raad van 5 november 2024.
(3) Verordening (EU) nr. 305/2011 van het Europees Parlement en de Raad van 9 maart 2011 tot vaststelling van geharmoniseerde voorwaarden voor het verhandelen van bouwproducten en tot intrekking van Richtlijn 89/106/EEG van de Raad (PB L 88 van 4.4.2011, blz. 5).
(4) PB C 474 van 24.11.2021, blz. 41.
(5) Richtlijn 2014/35/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van elektrisch materiaal bestemd voor gebruik binnen bepaalde spanningsgrenzen (PB L 96 van 29.3.2014, blz. 357).
(6) Richtlijn 2014/30/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake elektromagnetische compatibiliteit (PB L 96 van 29.3.2014, blz. 79).
(7) Richtlijn 2014/53/EU van het Europees Parlement en de Raad van 16 april 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van radioapparatuur en tot intrekking van Richtlijn 1999/5/EG (PB L 153 van 22.5.2014, blz. 62).
(8) Richtlijn 2001/95/EG van het Europees Parlement en de Raad van 3 december 2001 inzake algemene productveiligheid (PB L 11 van 15.1.2002, blz. 4).
```

### eu-construction-products-regulation-2024-3110 p-a15a9059c4e1af7f0f0083fe (context by lk-d37908bd-6a41-47d8-a8bc-1290f2f47b2b, lk-d85d324a-cd81-47df-b44c-3cca93bb528b, lk-f8a39f8e-9f2d-4836-b58a-0052140d573c, lk-fe3532b2-0ae9-40b5-b054-3a47aa516c70; excerpt; retrieve the complete passage with source.passages)

```text
(9) Verordening (EU) nr. 1025/2012 van het Europees Parlement en de Raad van 25 oktober 2012 betreffende Europese normalisatie, tot wijziging van de Richtlijnen 89/686/EEG en 93/15/EEG van de Raad alsmede de Richtlijnen 94/9/EG, 94/25/EG, 95/16/EG, 97/23/EG, 98/34/EG, 2004/22/EG, 2007/23/EG, 2009/23/EG en 2009/105/EG van het Europees Parlement en de Raad en tot intrekking van Beschikking 87/95/EEG van de Raad en Besluit nr. 1673/2006/EG van het Europees Parlement en de Raad (PB L 316 van 14.11.2012, blz. 12).
(10) Besluit nr. 768/2008/EG van het Europees Parlement en de Raad van 9 juli 2008 betreffende een gemeenschappelijk kader voor het verhandelen van producten en tot intrekking van Besluit 93/465/EEG van de Raad (PB L 218 van 13.8.2008, blz. 82).
(11) Richtlijn 89/106/EEG van de Raad van 21 december 1988 betreffende de onderlinge aanpassing van de wettelijke en bestuursrechtelijke bepalingen der lidstaten inzake voor de bouw bestemde producten (PB L 40 van 11.2.1989, blz. 12).
(12) Verordening (EU) 2024/1781 van het Europees Parlement en de Raad van 13 juni 2024 betreffende de totstandbrenging van een kader voor het vaststellen van vereisten inzake ecologisch ontwerp voor duurzame producten, tot wijziging van Richtlijn (EU) 2020/1828 en Verordening (EU) 2023/1542, en tot intrekking van Richtlijn 2009/125/EG (PB L, 2024/1781, 28.6.2024, ELI: http://data.europa.eu/eli/reg/2024/1781/oj).
(13) Richtlijn 2008/98/EG van het Europees Parlement en de Raad van 19 november 2008 betreffende afvalstoffen en tot intrekking van een aantal richtlijnen (PB L 312 van 22.11.2008, blz. 3).
(14) Verordening (EG) nr. 765/2008 van het Europees Parlement en de Raad van 9 juli 2008 tot vaststelling van de eisen inzake accreditatie en tot intrekking van Verordening (EEG) nr. 339/93 (PB L 218 van 13.8.2008, blz. 30).
(15) Verordening (EU) 2019/1020 van het Europees Parlement en de Raad van 20 juni 2019 betreffende markttoezicht en conformiteit van producten en tot wijziging van Richtlijn 2004/42/EG en de Verordeningen (EG) nr. 765/2008 en (EU) nr. 305/2011 (PB L 169 van 25.6.2019, blz. 1).
(16) Verordening (EU) 2023/988 van het Europees Parlement en de Raad van 10 mei 2023 inzake algemene productveiligheid, tot wijziging van Verordening (EU) nr. 1025/2012 van het Europees Parlement en de Raad en Richtlijn (EU) 2020/1828 van het Europees Parlement en de Raad, en tot intrekking van Richtlijn 2001/95/EG van het Europees Parlement en de Raad en Richtlijn 87/357/EEG van de Raad (PB L 135 van 23.5.2023, blz. 1).
(17) PB L 123 van 12.5.2016, blz. 1.
(18) Verordening (EU) 2024/2748 van het Europees Parlement en de Raad van 9 oktober 2024 tot wijziging van de Verordeningen (EU) nr. 305/2011, (EU) 2016/424, (EU) 2016/425, (EU) 2016/426, (EU) 2023/988 en (EU) 2023/1230 inzake noodprocedures voor conformiteitsbeoordeling, vermoeden van conformiteit, vaststelling van gemeenschappelijke specificaties en markttoezicht in geval van noodsituaties op de interne markt (PB L, 2024/2748, 8.11.2024, ELI: http://data.europa.eu/eli/reg/2024/2748/oj).
(19) Verordening (EU) nr. 182/2011 van het Europees Parlement en de Raad van 16 februari 2011 tot vaststelling van de algemene voorschriften en beginselen die van toepassing zijn op de wijze waarop de lidstaten de uitoefening van de uitvoeringsbevoegdheden door de Commissie controleren (PB L 55 van 28.2.2011, blz. 13).
(20) Verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG (PB L 257 van 28.8.2014, blz. 73).
(21) Richtlijn 2014/33/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake liften en veiligheidscomponenten voor liften (PB L 96 van 29.3.2014, blz. 251).
(22) Richtlijn (EU) 2020/2184 van het Europees Parlement en de Raad van 16 december 2020 betreffende de kwaliteit van voor menselijke consumptie bestemd water (PB L 435 van 23.12.2020, blz. 1).
(23) Aanbeveling 2003/361/EG van de Commissie van 6 mei 2003 betreffende de definitie van kleine, middelgrote en micro-ondernemingen (PB L 124 van 20.5.2003, blz. 36).
(24) Verordening (EU) 2024/2747 van het Europees Parlement en de Raad van 9 oktober 2024 tot vaststelling van een kader van maatregelen in verband met noodsituaties op de interne markt en met de veerkracht van de interne markt en tot wijziging van Verordening (EG) nr. 2679/98 van de Raad (Verordening inzake noodsituaties op de interne markt en veerkracht van de interne markt) (PB L, 2024/2747, 8.11.2024, ELI: http://data.europa.eu/eli/reg/2024/2747/oj).
(25) Verordening (EU) 2018/1724 van het Europees Parlement en de Raad van 2 oktober 2018 tot oprichting van één digitale toegangspoort voor informatie, procedures en diensten voor ondersteuning en probleemoplossing en houdende wijziging van Verordening (EU) nr. 1024/2012 (PB L 295 van 21.11.2018, blz. 1).
(26) Richtlijn (EU) 2015/1535 van het Europees Parlement en de Raad van 9 september 2015 betreffende een informatieprocedure op het gebied van technische voorschriften en regels betreffende de diensten van de informatiemaatschappij (PB L 241 van 17.9.2015, blz. 1).
(27) Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad van 18 december 2006 inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie (PB L 396 van 30.12.2006, blz. 1).
(28) Verordening (EU) 2022/2065 van het Europees Parlement en de Raad van 19 oktober 2022 betreffende een een
[... 144 more characters]
```

### eu-construction-products-regulation-2024-3110 p-9e93fdff5ab50b23d24ec7d7 (context by lk-d85d324a-cd81-47df-b44c-3cca93bb528b)

```text
Artikel 93
Evaluatie
Uiterlijk op 9 januari 2033, en vervolgens ten minste om de zes jaar, voert de Commissie een evaluatie uit van deze verordening en van de bijdrage ervan aan de werking van de interne markt en de verbetering van de ecologische duurzaamheid van producten en bouwwerken en de gebouwde omgeving. Bij die evaluatie wordt onder meer gekeken naar de samenhang tussen deze verordening en Verordening (EU) 2024/1781 en naar de potentiële ecologische en economische voordelen en het effect van uitgebreide producentenverantwoordelijkheid voor fabrikanten van bepaalde bouwproducten, alsook van de terugname van overtollige en onverkochte producten op het niveau van de Unie. De Commissie evalueert tevens het effect van de toepassing van deze verordening op de marktsituatie voor verschillende categorieën gebruikte producten. De Commissie gaat na of de door de lidstaten opgelegde sancties doeltreffend zijn en of zij leiden tot versnippering van de interne markt. Indien nodig stelt de Commissie voor hoe die sancties kunnen worden geharmoniseerd.
De Commissie legt een verslag over haar belangrijkste bevindingen voor aan het Europees Parlement, de Raad, het Europees Economisch en Sociaal Comité en het Comité van de Regio’s. De lidstaten verstrekken de Commissie de nodige gegevens voor de opstelling van dat verslag.
Indien nodig gaat het verslag vergezeld van een wetgevingsvoorstel tot wijziging van de desbetreffende bepalingen van deze verordening.
```

### eu-construction-products-regulation-2024-3110 p-b00b697c73e5c88ab1c28501 (cited by lk-d85d324a-cd81-47df-b44c-3cca93bb528b, lk-fe3532b2-0ae9-40b5-b054-3a47aa516c70)

```text
Artikel 94
Intrekking
Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040.
Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar deze verordening en worden gelezen volgens de in bijlage XI bij deze verordening opgenomen concordantietabel.
```

### eu-cyber-resilience-act-2024-2847 p-90b34054b794b3e4673b4c87 (cited by lk-01e9b64d-0c9d-4ad2-91b5-ade8b4e10003, lk-109ab7f2-a8d1-42b7-9c3e-ace8f13b0004, lk-1af2d8c3-a37b-4ce2-9d81-b6c21f3a0000, lk-1c62a9ed-a16b-46c8-8d3f-7c9e24b10000, lk-24ec91c7-a39d-4c72-9b56-8e21d4f9a004, lk-2a91e703-0c9d-4ad2-91b5-ade8b4e10004, lk-3a61b2c9-a72c-4bd9-8e61-dc39a7b20000, lk-7b29f3c1-a72c-4bd9-8e61-dc39a7b20003, lk-9f3c21a7-c48a-49e1-8d72-b7c1a6e20002, lk-a1d3bf71-73d2-48b6-9fa1-fc7ab2e10002, lk-a67c4e92-c48a-49e1-8d72-b7c1a6e20005)

```text
Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
ESSENTIËLE CYBERBEVEILIGINGSVEREISTEN
Deel I Cyberbeveiligingsvereisten met betrekking tot de eigenschappen van producten met digitale elementen
1) Producten met digitale elementen worden zodanig ontworpen, ontwikkeld en geproduceerd dat zij een passend cyberbeveiligingsniveau op basis van de risico’s waarborgen.
2) Op basis van de in artikel 13, lid 2, bedoelde beoordeling van cyberbeveiligingsrisico’s en indien van toepassing, moeten producten met digitale elementen:
a)
op de markt worden aangeboden zonder bekende uitbuitbare kwetsbaarheden;
b)
op de markt worden aangeboden met een standaard beveiligde configuratie, tenzij anders overeengekomen tussen de fabrikant en de zakelijke gebruiker met betrekking tot een product met digitale elementen op maat, met inbegrip van de mogelijkheid om het product in zijn oorspronkelijke toestand te herstellen;
c)
garanderen dat kwetsbaarheden kunnen worden aangepakt door middel van beveiligingsupdates, waaronder, indien van toepassing, door automatische beveiligingsupdates die worden geïnstalleerd binnen een passende termijn en die als standaardinstelling zijn ingeschakeld, met een duidelijk en gebruiksvriendelijk opt-outmechanisme, door de melding van beschikbare updates aan gebruikers, en door de mogelijkheid om die tijdelijk uit te stellen;
d)
zorgen voor bescherming tegen ongeoorloofde toegang door middel van passende controlemechanismen, met inbegrip van maar niet beperkt tot authenticatie-, identiteits- of toegangsbeheersystemen, en melding maken van eventuele ongeoorloofde toegang;
e)
de vertrouwelijkheid van opgeslagen, verzonden of anderszins verwerkte persoonsgegevens of andere gegevens beschermen, bijvoorbeeld door relevante inactieve gegevens of gegevens in overdracht met behulp van geavanceerde mechanismen te versleutelen, en door andere technische middelen te gebruiken;
f)
de integriteit van opgeslagen, verzonden of anderszins verwerkte gegevens, persoonsgegevens of andere gegevens, commando’s, programma’s en configuraties beschermen tegen manipulatie of wijziging die niet door de gebruiker is toegestaan, en melding maken van beschadiging;
g)
```

### eu-cyber-resilience-act-2024-2847 p-ce4a6f566c1dcc4e210af04e (cited by lk-01e9b64d-0c9d-4ad2-91b5-ade8b4e10003, lk-109ab7f2-a8d1-42b7-9c3e-ace8f13b0004, lk-1af2d8c3-a37b-4ce2-9d81-b6c21f3a0000, lk-1c62a9ed-a16b-46c8-8d3f-7c9e24b10000, lk-24ec91c7-a39d-4c72-9b56-8e21d4f9a004, lk-2a91e703-0c9d-4ad2-91b5-ade8b4e10004, lk-3a61b2c9-a72c-4bd9-8e61-dc39a7b20000, lk-7b29f3c1-a72c-4bd9-8e61-dc39a7b20003, lk-9f3c21a7-c48a-49e1-8d72-b7c1a6e20002, lk-a1d3bf71-73d2-48b6-9fa1-fc7ab2e10002, lk-a67c4e92-c48a-49e1-8d72-b7c1a6e20005)

```text
uitsluitend persoons- of andere gegevens verwerken die toereikend en ter zake dienend zijn en beperkt zijn tot wat noodzakelijk is met betrekking tot het beoogde doel van het product met digitale elementen (minimale gegevensverwerking);
h)
de beschikbaarheid van essentiële en basisfuncties beschermen, ook na een incident, onder meer door middel van weerbaarheids- en beperkingsmaatregelen tegen denial of serviceaanvallen;
i)
de negatieve impact van de producten zelf of van verbonden apparaten op de beschikbaarheid van diensten die door andere apparaten of netwerken worden geleverd, tot een minimum beperken;
j)
worden ontworpen, ontwikkeld en geproduceerd om kwetsbaarheden voor aanvallen, met inbegrip van externe interfaces, te beperken;
k)
worden ontworpen, ontwikkeld en geproduceerd om de gevolgen van een incident te beperken met behulp van passende mechanismen en technieken om uitbuiting te beperken;
l)
beveiligingsgerelateerde informatie verstrekken door relevante interne activiteiten te registreren en te monitoren, met inbegrip van de toegang tot of wijziging van gegevens, diensten of functies, met een opt-outmechanisme voor de gebruiker;
m)
gebruikers de mogelijkheid bieden om alle gegevens en instellingen veilig en gemakkelijk permanent te verwijderen en, indien die gegevens naar andere producten of systemen kunnen worden overgedragen, ervoor zorgen dat dat op een veilige manier gebeurt.
Deel II Vereisten inzake de respons op kwetsbaarheden
Fabrikanten van producten met digitale elementen moeten:
1)
kwetsbaarheden en componenten in producten met digitale elementen vaststellen en documenteren, onder meer door een softwarestuklijst op te stellen in een algemeen gebruikt en machineleesbaar formaat waarin ten minste de afhankelijkheden van de producten op het hoogste niveau worden aangegeven;
2)
in verband met de risico’s die verbonden zijn aan producten met digitale elementen, kwetsbaarheden onverwijld aanpakken en verhelpen, onder meer door beveiligingsupdates te verstrekken; indien technisch haalbaar moeten nieuwe beveiligingsupdates afzonderlijk van de functionaliteitsupdates worden verstrekt;
3)
```

### eu-cyber-resilience-act-2024-2847 p-932661a36c657c87d0cd444c (cited by lk-01e9b64d-0c9d-4ad2-91b5-ade8b4e10003, lk-2a91e703-0c9d-4ad2-91b5-ade8b4e10004, lk-9f3c21a7-c48a-49e1-8d72-b7c1a6e20002, lk-a1d3bf71-73d2-48b6-9fa1-fc7ab2e10002)

```text
de beveiliging van het product met digitale elementen op doeltreffende en regelmatige wijze testen en evalueren;
4)
zodra een beveiligingsupdate beschikbaar is gesteld, informatie delen en openbaar maken over verholpen kwetsbaarheden, met inbegrip van een beschrijving van de kwetsbaarheden, informatie aan de hand waarvan gebruikers het betreffende product met digitale elementen kunnen identificeren, de gevolgen van de kwetsbaarheden, de ernst ervan en duidelijke en toegankelijke informatie die gebruikers helpt de kwetsbaarheden te verhelpen; in naar behoren gemotiveerde gevallen kunnen fabrikanten, wanneer zij van mening zijn dat de beveiligingsrisico’s van openbaarmaking zwaarder wegen dan de beveiligingsvoordelen, het openbaar maken van informatie over een verholpen kwetsbaarheid uitstellen totdat de gebruikers de mogelijkheid hebben gekregen de desbetreffende patch uit te voeren;
5)
een beleid inzake gecoördineerde openbaarmaking van kwetsbaarheden invoeren en handhaven;
6)
maatregelen nemen om het delen van informatie over potentiële kwetsbaarheden in hun product met digitale elementen en in componenten van derden in dat product te vergemakkelijken, onder meer door een contactadres te verstrekken voor de melding van de kwetsbaarheden die in het product met digitale elementen zijn ontdekt;
7)
voorzien in mechanismen om updates voor producten met digitale elementen veilig te verspreiden om ervoor te zorgen dat kwetsbaarheden tijdig en, waar van toepassing voor beveiligingsupdates, automatisch worden verholpen of beperkt;
8)
ervoor zorgen dat, wanneer er beveiligingsupdates beschikbaar zijn om vastgestelde beveiligingsproblemen aan te pakken, die onverwijld en — tenzij anders overeengekomen tussen een fabrikant en een zakelijke gebruiker met betrekking tot een product met digitale elementen op maat — kosteloos worden verspreid, vergezeld van adviezen met relevante informatie voor gebruikers, onder meer over eventueel te nemen maatregelen.
BIJLAGE II
INFORMATIE EN INSTRUCTIES VOOR DE GEBRUIKER
Het product met digitale elementen gaat ten minste vergezeld van:
1.
de naam, de geregistreerde handelsnaam of het geregistreerde merk van de fabrikant, en het postadres, het e-mailadres of een ander digitaal communicatiemiddel alsook, indien beschikbaar, de website waarop contact met de fabrikant kan worden opgenomen;
2.
het centraal contactpunt waar informatie over kwetsbaarheden van het product met digitale elementen kan worden gemeld en ontvangen, en waar het beleid van de fabrikant inzake gecoördineerde openbaarmaking van kwetsbaarheden kan worden gevonden;
3.
naam en type en eventuele aanvullende informatie die de unieke identificatie van het product met digitale elementen mogelijk maakt;
```

### eu-cyber-resilience-act-2024-2847 p-6750d9992e113273747a6a66 (context by lk-01e9b64d-0c9d-4ad2-91b5-ade8b4e10003, lk-24ec91c7-a39d-4c72-9b56-8e21d4f9a004, lk-2a91e703-0c9d-4ad2-91b5-ade8b4e10004, lk-7b29f3c1-a72c-4bd9-8e61-dc39a7b20003, lk-9f3c21a7-c48a-49e1-8d72-b7c1a6e20002, lk-a1d3bf71-73d2-48b6-9fa1-fc7ab2e10002, lk-a67c4e92-c48a-49e1-8d72-b7c1a6e20005)

```text
Artikel 3
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1)
“product met digitale elementen”: een software- of hardwareproduct en zijn oplossingen voor gegevensverwerking op afstand, met inbegrip van software- of hardwarecomponenten die afzonderlijk in de handel worden gebracht;
2)
“gegevensverwerking op afstand”: gegevensverwerking vanop een afstand waarvoor de software is ontworpen en ontwikkeld door de fabrikant of onder de verantwoordelijkheid van de fabrikant, en bij gebreke waarvan het product met digitale elementen een van zijn functies niet zou kunnen vervullen;
3)
“cyberbeveiliging”: cyberbeveiliging zoals gedefinieerd in artikel 2, punt 1, van Verordening (EU) 2019/881;
4)
“software”: het deel van een elektronisch informatiesysteem dat uit computercode bestaat;
5)
“hardware”: een fysiek elektronisch informatiesysteem, of delen daarvan, dat digitale gegevens kan verwerken, opslaan of verzenden;
6)
“component”: software of hardware die bedoeld is om in een elektronisch informatiesysteem te worden geïntegreerd;
7)
“elektronisch informatiesysteem”: een systeem, met inbegrip van elektrische of elektronische apparatuur, dat digitale gegevens kan verwerken, opslaan of verzenden;
8)
“logische verbinding”: een virtuele weergave van een gegevensverbinding die wordt geïmplementeerd via een software-interface;
9)
```

### eu-cyber-resilience-act-2024-2847 p-b6516009617b218514f78b9a (cited by lk-01e9b64d-0c9d-4ad2-91b5-ade8b4e10003, lk-109ab7f2-a8d1-42b7-9c3e-ace8f13b0004, lk-24ec91c7-a39d-4c72-9b56-8e21d4f9a004, lk-2a91e703-0c9d-4ad2-91b5-ade8b4e10004, lk-3a61b2c9-a72c-4bd9-8e61-dc39a7b20000, lk-7b29f3c1-a72c-4bd9-8e61-dc39a7b20003, lk-9f3c21a7-c48a-49e1-8d72-b7c1a6e20002, lk-a1d3bf71-73d2-48b6-9fa1-fc7ab2e10002, lk-a67c4e92-c48a-49e1-8d72-b7c1a6e20005)

```text
“fysieke verbinding”: een verbinding tussen elektronische informatiesystemen of componenten die met behulp van fysieke middelen tot stand wordt gebracht, onder meer via elektrische, optische of mechanische interfaces, draden of radiogolven;
10)
“indirecte verbinding”: een verbinding met een apparaat of netwerk die niet direct plaatsvindt, maar eerder als onderdeel van een groter systeem dat een directe verbinding kan maken met dat apparaat of netwerk;
11)
“endpoint”: een apparaat dat op een netwerk is aangesloten en als toegangspunt tot dat netwerk fungeert;
12)
“marktdeelnemer”: de fabrikant, de gemachtigde vertegenwoordiger, de importeur, de distributeur of een andere natuurlijke of rechtspersoon op wie overeenkomstig deze verordening verplichtingen van toepassing zijn ten aanzien van de vervaardiging van producten met digitale elementen of het op de markt aanbieden van producten met digitale elementen;
13)
“fabrikant”: een natuurlijke of rechtspersoon die producten met digitale elementen ontwikkelt of vervaardigt of die producten met digitale elementen laat ontwerpen, ontwikkelen of vervaardigen, en die onder zijn naam of merk tegen betaling, met een verdienmodel of gratis in de handel brengt;
14)
“opensourcesoftwaresteward”: een rechtspersoon die geen fabrikant is en die als oogmerk of doelstelling heeft om systematisch en duurzaam ondersteuning te verlenen voor de ontwikkeling van specifieke producten met digitale elementen die als vrije en opensourcesoftware kunnen worden aangemerkt en voor handelsactiviteiten bestemd zijn, en die de levensvatbaarheid van die producten waarborgt;
15)
“gemachtigde vertegenwoordiger”: een in de Unie gevestigde natuurlijke of rechtspersoon die schriftelijk door een fabrikant is gemachtigd om namens hem specifieke taken te vervullen;
16)
“importeur”: een in de Unie gevestigde natuurlijke of rechtspersoon die een product met digitale elementen in de handel brengt dat de naam of het merk van een buiten de Unie gevestigde natuurlijke of rechtspersoon draagt;
17)
“distributeur”: een andere natuurlijke of rechtspersoon in de toeleveringsketen dan de fabrikant of de importeur, die een product met digitale elementen in de Unie op de markt aanbiedt zonder de eigenschappen daarvan te beïnvloeden;
18)
“consument”: een natuurlijke persoon die handelt met doeleinden die geen verband houden met de handels-, bedrijfs-, ambachts- of beroepsactiviteit van die persoon;
19)
```

### eu-cyber-resilience-act-2024-2847 p-5c2c7843493d81204bde08b6 (cited by lk-01e9b64d-0c9d-4ad2-91b5-ade8b4e10003, lk-109ab7f2-a8d1-42b7-9c3e-ace8f13b0004, lk-24ec91c7-a39d-4c72-9b56-8e21d4f9a004, lk-2a91e703-0c9d-4ad2-91b5-ade8b4e10004, lk-3a61b2c9-a72c-4bd9-8e61-dc39a7b20000, lk-7b29f3c1-a72c-4bd9-8e61-dc39a7b20003, lk-9f3c21a7-c48a-49e1-8d72-b7c1a6e20002, lk-a1d3bf71-73d2-48b6-9fa1-fc7ab2e10002, lk-a67c4e92-c48a-49e1-8d72-b7c1a6e20005)

```text
“micro-ondernemingen”, “kleine ondernemingen” en “middelgrote ondernemingen”: respectievelijk micro-ondernemingen, kleine ondernemingen en middelgrote ondernemingen zoals gedefinieerd in de bijlage bij Aanbeveling 2003/361/EG;
20)
“ondersteuningsperiode”: de periode gedurende welke een fabrikant ervoor moet zorgen dat kwetsbaarheden van een product met digitale elementen doeltreffend en in overeenstemming met de essentiële cyberbeveiligingsvereisten van deel II van bijlage I worden aangepakt;
21)
“in de handel brengen”: een product met digitale elementen voor het eerst in de Unie op de markt aanbieden;
22)
“op de markt aanbieden”: het in het kader van een handelsactiviteit, al dan niet tegen betaling, verstrekken van een product met digitale elementen met het oog op distributie of gebruik op de markt van de Unie;
23)
“beoogde doel”: het gebruik waarvoor een product met digitale elementen door de fabrikant is bedoeld, met inbegrip van de specifieke context en voorwaarden van het gebruik, zoals gespecificeerd in de informatie die door de fabrikant in de gebruiksinstructies, reclame- of verkoopmaterialen en verklaringen, alsook in de technische documentatie is verstrekt;
24)
“redelijkerwijs voorzienbaar gebruik”: gebruik dat niet noodzakelijk het beoogde doel is dat door de fabrikant in de gebruiksinstructies, reclame- of verkoopmaterialen en verklaringen, alsook in de technische documentatie is verstrekt, maar dat waarschijnlijk voortvloeit uit redelijkerwijs voorzienbaar menselijk gedrag of redelijkerwijs voorzienbare technische handelingen of interacties;
25)
“redelijkerwijs voorzienbaar verkeerd gebruik”: het gebruik van een product met digitale elementen op een wijze die niet in overeenstemming is met het beoogde doel, maar die kan voortvloeien uit redelijkerwijs te voorzien menselijk gedrag of de redelijkerwijs voorzienbare interactie met andere systemen;
26)
“aanmeldende autoriteit”: de nationale autoriteit die verantwoordelijk is voor het opzetten en uitvoeren van de noodzakelijke procedures voor de beoordeling, aanwijzing en aanmelding van de conformiteitsbeoordelingsinstanties en de monitoring daarvan;
27)
“conformiteitsbeoordeling”: het proces waarbij wordt nagegaan of aan de essentiële cyberbeveiligingsvereisten van bijlage I is voldaan;
28)
“conformiteitsbeoordelingsinstantie”: een conformiteitsbeoordelingsinstantie zoals gedefinieerd in artikel 2, punt 13, van Verordening (EG) nr. 765/2008;
29)
```

### eu-cyber-resilience-act-2024-2847 p-aee8b647a6157ac6d41e562c (context by lk-01e9b64d-0c9d-4ad2-91b5-ade8b4e10003, lk-24ec91c7-a39d-4c72-9b56-8e21d4f9a004, lk-2a91e703-0c9d-4ad2-91b5-ade8b4e10004, lk-9f3c21a7-c48a-49e1-8d72-b7c1a6e20002, lk-a1d3bf71-73d2-48b6-9fa1-fc7ab2e10002, lk-a67c4e92-c48a-49e1-8d72-b7c1a6e20005)

```text
Artikel 1
Onderwerp
Bij deze verordening worden vastgesteld:
a)
regels voor het op de markt aanbieden van producten met digitale elementen om de cyberbeveiliging van dergelijke producten te waarborgen;
b)
essentiële cyberbeveiligingsvereisten voor het ontwerp, de ontwikkeling en de productie van producten met digitale elementen, en verplichtingen voor marktdeelnemers met betrekking tot die producten, op het gebied van cyberbeveiliging;
c)
essentiële cyberbeveiligingsvereisten voor de procedures inzake de respons op kwetsbaarheden die fabrikanten hebben ingesteld om de cyberbeveiliging van producten met digitale elementen te waarborgen gedurende de tijd dat de producten naar verwachting in gebruik zullen zijn, en verplichtingen voor marktdeelnemers met betrekking tot die procedures;
d)
voorschriften inzake markttoezicht, met inbegrip van monitoring, en handhaving van de in dit artikel bedoelde regels en vereisten.
```

### eu-cyber-resilience-act-2024-2847 p-dcd18c1a05c3cdc7011bbb5b (cited by lk-01e9b64d-0c9d-4ad2-91b5-ade8b4e10003, lk-24ec91c7-a39d-4c72-9b56-8e21d4f9a004, lk-2a91e703-0c9d-4ad2-91b5-ade8b4e10004, lk-9f3c21a7-c48a-49e1-8d72-b7c1a6e20002, lk-a1d3bf71-73d2-48b6-9fa1-fc7ab2e10002, lk-a67c4e92-c48a-49e1-8d72-b7c1a6e20005)

```text
Artikel 2
Toepassingsgebied
1.
Deze verordening is van toepassing op op de markt aangeboden producten met digitale elementen waarvan het beoogde doel of het redelijkerwijs voorzienbaar gebruik een directe of indirecte logische of fysieke gegevensverbinding met een apparaat of netwerk omvat.
2.
Deze verordening is niet van toepassing op producten met digitale elementen waarop de volgende rechtshandelingen van de Unie van toepassing zijn:
a)
Verordening (EU) 2017/745;
b)
Verordening (EU) 2017/746;
c)
Verordening (EU) 2019/2144.
3.
Deze verordening is niet van toepassing op producten met digitale elementen die zijn gecertificeerd overeenkomstig Verordening (EU) 2018/1139.
4.
Deze verordening is niet van toepassing op uitrusting die binnen het toepassingsgebied van Richtlijn 2014/90/EU van het Europees Parlement en de Raad ( 1 ) valt.
5.
De toepassing van deze verordening op producten met digitale elementen die vallen onder andere voorschriften van de Unie tot vaststelling van vereisten die betrekking hebben op alle of een deel van de risico’s die door de essentiële cyberbeveiligingsvereisten van bijlage I worden bestreken, kan worden beperkt of uitgesloten indien:
a)
een dergelijke beperking of uitsluiting strookt met het algemene regelgevingskader dat op die producten van toepassing is, en
```

### eu-cyber-resilience-act-2024-2847 p-06e14e157108e240e7387bd8 (cited by lk-01e9b64d-0c9d-4ad2-91b5-ade8b4e10003, lk-24ec91c7-a39d-4c72-9b56-8e21d4f9a004, lk-2a91e703-0c9d-4ad2-91b5-ade8b4e10004, lk-9f3c21a7-c48a-49e1-8d72-b7c1a6e20002, lk-a1d3bf71-73d2-48b6-9fa1-fc7ab2e10002, lk-a67c4e92-c48a-49e1-8d72-b7c1a6e20005)

```text
b)
de sectorale voorschriften hetzelfde of een hoger beschermingsniveau bieden als deze verordening.
De Commissie is bevoegd om overeenkomstig artikel 61 gedelegeerde handelingen vast te stellen om deze verordening aan te vullen door nader te bepalen of een dergelijke beperking of uitsluiting noodzakelijk is, welke producten en regels daarbij betrokken zijn en, voor zover relevant, wat het toepassingsgebied van de beperking is.
6.
Deze verordening is niet van toepassing op reserveonderdelen die op de markt worden aangeboden ter vervanging van identieke componenten in producten door digitale elementen en die zijn vervaardigd volgens dezelfde specificaties als de componenten die zij beogen te vervangen.
7.
Deze verordening is niet van toepassing op producten met digitale elementen die uitsluitend voor doeleinden van nationale veiligheid of voor defensiedoeleinden zijn ontwikkeld of gewijzigd, noch op producten die specifiek zijn ontworpen voor de verwerking van gerubriceerde informatie.
8.
De in deze verordening vastgelegde verplichtingen omvatten niet de verstrekking van informatie waarvan de bekendmaking strijdig zou zijn met de wezenlijke belangen van de lidstaten inzake nationale veiligheid, openbare veiligheid of defensie.
```

### eu-cyber-resilience-act-2024-2847 p-d5b0479adce21af9418bb085 (cited by lk-01e9b64d-0c9d-4ad2-91b5-ade8b4e10003, lk-109ab7f2-a8d1-42b7-9c3e-ace8f13b0004, lk-24ec91c7-a39d-4c72-9b56-8e21d4f9a004, lk-3a61b2c9-a72c-4bd9-8e61-dc39a7b20000, lk-a67c4e92-c48a-49e1-8d72-b7c1a6e20005)

```text
“aangemelde instantie”: een conformiteitsbeoordelingsinstantie die overeenkomstig artikel 43 en andere relevante harmonisatiewetgeving van de Unie is aangewezen;
30)
“ingrijpende wijziging”: een wijziging van het product met digitale elementen nadat het in de handel is gebracht, die gevolgen heeft voor de conformiteit van het product met digitale elementen met de essentiële cyberbeveiligingsvereisten van deel I van bijlage I of leidt tot een wijziging van het beoogde doel waarvoor het product met digitale elementen is beoordeeld;
31)
“CE-markering”: een markering waarmee een fabrikant aangeeft dat een product met digitale elementen en de door de fabrikant ingestelde processen in overeenstemming zijn met de essentiële cyberbeveiligingsvereisten van bijlage I en andere toepasselijke harmonisatiewetgeving van de Unie die in het aanbrengen ervan voorziet;
32)
“harmonisatiewetgeving van de Unie”: harmonisatiewetgeving van de Unie die is opgenomen in bijlage I bij Verordening (EU) 2019/1020 en alle andere Uniewetgeving tot harmonisering van de voorwaarden voor het verhandelen van producten waarop die verordening van toepassing is;
33)
“markttoezichtautoriteit”: een markttoezichtautoriteit zoals gedefinieerd in artikel 3, punt 4, van Verordening (EU) 2019/1020;
34)
“internationale norm”: een internationale norm zoals gedefinieerd in artikel 2, punt 1, a), van Verordening (EU) nr. 1025/2012;
35)
“Europese norm”: een Europese norm zoals gedefinieerd in artikel 2, punt 1, b), van Verordening (EU) nr. 1025/2012;
36)
“geharmoniseerde norm”: een geharmoniseerde norm zoals gedefinieerd in artikel 2, punt 1, c), van Verordening (EU) nr. 1025/2012;
37)
“cyberbeveiligingsrisico”: de mogelijkheid van verlies of verstoring als gevolg van een incident; dat wordt uitgedrukt als een combinatie van de omvang van een dergelijk verlies of een dergelijke verstoring en de waarschijnlijkheid dat het incident zich voordoet;
38)
“significant cyberbeveiligingsrisico”: een cyberbeveiligingsrisico waarvan op basis van de technische kenmerken kan worden aangenomen dat het zeer waarschijnlijk is dat zich een incident voordoet met ernstige negatieve gevolgen, onder meer door aanzienlijke materiële of immateriële verliezen of verstoringen te veroorzaken;
39)
```

### eu-cyber-resilience-act-2024-2847 p-bac246b027fe8835a6202f20 (cited by lk-01e9b64d-0c9d-4ad2-91b5-ade8b4e10003, lk-109ab7f2-a8d1-42b7-9c3e-ace8f13b0004, lk-24ec91c7-a39d-4c72-9b56-8e21d4f9a004, lk-a67c4e92-c48a-49e1-8d72-b7c1a6e20005)

```text
“softwarestuklijst”: een formeel document met gegevens en relaties in de toeleveringsketen van componenten die zijn opgenomen in de software-elementen van een product met digitale elementen;
40)
“kwetsbaarheid”: een zwakheid, vatbaarheid of gebrek van een product met digitale elementen die/dat door een cyberdreiging kan worden uitgebuit;
41)
“uitbuitbare kwetsbaarheid”: een kwetsbaarheid die onder praktische operationele omstandigheden effectief door een tegenstander zou kunnen worden gebruikt;
42)
“actief uitgebuite kwetsbaarheid”: een kwetsbaarheid waarvoor betrouwbare bewijzen bestaan dat een kwaadwillige actor die heeft uitgebuit in een systeem zonder toestemming van de systeemeigenaar;
43)
“incident”: een incident zoals gedefinieerd in artikel 6, punt 6, van Richtlijn (EU) 2022/2555;
44)
“incident dat gevolgen heeft voor de beveiliging van het product met digitale elementen”: een incident dat negatieve gevolgen heeft of kan hebben voor het vermogen van een product met digitale elementen om de beschikbaarheid, authenticiteit, integriteit of vertrouwelijkheid van gegevens of functies te beschermen;
45)
“bijna-incident”: een bijna-incident zoals gedefinieerd in artikel 6, punt 5, van Richtlijn (EU) 2022/2555;
46)
“cyberdreiging”: een cyberdreiging zoals gedefinieerd in artikel 2, punt 8, van Verordening (EU) 2019/881;
47)
“persoonsgegevens”: persoonsgegevens zoals gedefinieerd in artikel 4, punt 1, van Verordening (EU) 2016/679;
48)
“vrije en opensourcesoftware”: software waarvan de broncode openlijk wordt gedeeld en die beschikbaar wordt gesteld onder een vrije en opensourcelicentie die voorziet in alle rechten om die vrij toegankelijk, bruikbaar, wijzigbaar en herdistrueerbaar te maken;
49)
```

### eu-cyber-resilience-act-2024-2847 p-6c5481ece1662f94d9ef3809 (context by lk-01e9b64d-0c9d-4ad2-91b5-ade8b4e10003, lk-1c62a9ed-a16b-46c8-8d3f-7c9e24b10000, lk-24ec91c7-a39d-4c72-9b56-8e21d4f9a004)

```text
“terugroepen”: terugroepen zoals gedefinieerd in artikel 3, punt 22, van Verordening (EU) 2019/1020;
50)
“uit de handel nemen”: uit de handel nemen zoals gedefinieerd in artikel 3, punt 23, van Verordening (EU) 2019/1020;
51)
“als coördinator aangewezen CSIRT”: een CSIRT dat op grond van artikel 12, lid 1, van Richtlijn (EU) 2022/2555 als coördinator is aangewezen.
```

### eu-cyber-resilience-act-2024-2847 p-5fa4fd6b0aa9b82ac95b1ef5 (cited by lk-01e9b64d-0c9d-4ad2-91b5-ade8b4e10003, lk-2a91e703-0c9d-4ad2-91b5-ade8b4e10004, lk-9f3c21a7-c48a-49e1-8d72-b7c1a6e20002, lk-a1d3bf71-73d2-48b6-9fa1-fc7ab2e10002, lk-a67c4e92-c48a-49e1-8d72-b7c1a6e20005)

```text
Rekening houdend met de ADCO-aanbevelingen als bedoeld in artikel 52, lid 16, kan de Commissie overeenkomstig artikel 61 gedelegeerde handelingen vaststellen ter aanvulling van deze verordening door de minimale ondersteuningsperiode voor specifieke productcategorieën te specificeren wanneer uit de markttoezichtgegevens blijkt dat de ondersteuningsperioden ontoereikend zijn.
Fabrikanten nemen de informatie die in aanmerking is genomen om de ondersteuningsperiode van een product met digitale elementen te bepalen, op in de in bijlage VII beschreven technische documentatie.
Fabrikanten beschikken over passende beleidslijnen en procedures, met inbegrip van een gecoördineerd beleid inzake openbaarmaking van kwetsbaarheden, als bedoeld in deel II, punt 5, van bijlage I om potentiële kwetsbaarheden in het product met digitale elementen die door interne of externe bronnen zijn gemeld, te behandelen en te verhelpen.
9.
Fabrikanten zorgen ervoor dat elke beveiligingsupdate, als bedoeld in deel II, punt 8, van bijlage I, die tijdens de ondersteuningsperiode ter beschikking van de gebruikers is gesteld, na afgifte ten minste gedurende tien jaar beschikbaar blijft, of gedurende de rest van de ondersteuningsperiode, indien die langer is.
10.
Wanneer een fabrikant opeenvolgende ingrijpend gewijzigde versies van een softwareproduct in de handel heeft gebracht, mag die fabrikant ervoor zorgen dat alleen voor de laatst in de handel gebrachte versie aan het essentiële cyberbeveiligingsvereiste van deel II, punt 2, van bijlage I wordt voldaan, mits de gebruikers van de eerder in de handel gebrachte versies kosteloos toegang hebben tot de laatst in de handel gebrachte versie en geen extra kosten hoeven te maken voor de aanpassing van de hardware- en softwareomgeving waarin zij de oorspronkelijke versie van dat product gebruiken.
11.
Fabrikanten kunnen openbare softwarearchieven bijhouden om de toegang van gebruikers tot historische versies te verbeteren. In die gevallen worden gebruikers duidelijk en op gemakkelijk toegankelijke wijze geïnformeerd over de risico’s in verband met het gebruik van niet-ondersteunde software.
12.
Alvorens een product met digitale elementen in de handel te brengen, stellen fabrikanten de in artikel 31 bedoelde technische documentatie op.
Zij voeren de in artikel 32 bedoelde gekozen conformiteitsbeoordelingsprocedures uit of laten die uitvoeren.
Wanneer met die conformiteitsbeoordelingsprocedure is aangetoond dat het product met digitale elementen voldoet aan de essentiële cyberbeveiligingsvereisten van deel I van bijlage I en dat de door de fabrikant ingestelde processen voldoen aan de essentiële cyberbeveiligingsvereisten van deel II van bijlage I, stellen de fabrikanten de EU-conformiteitsverklaring op overeenkomstig artikel 28 en brengen zij de CE-markering aan overeenkomstig artikel 30.
13.
Fabrikanten houden de technische documentatie en de EU-conformiteitsverklaring gedurende ten minste tien jaar nadat het product met digitale elementen in de handel is gebracht of gedurende de ondersteuningsperiode indien die langer is, ter beschikking van de markttoezichtautoriteiten.
14.
Fabrikanten voeren procedures in om de conformiteit met deze verordening te waarborgen van producten met digitale elementen die deel uitmaken van een productiereeks. Fabrikanten houden naar behoren rekening met veranderingen in het ontwikkelings- en productieproces of in het ontwerp of de kenmerken van het product met digitale elementen en met wijzigingen in de in artikel 27 bedoelde geharmoniseerde normen, Europese cyberbeveiligingscertificeringsregelingen of gemeenschappelijke specificaties waarnaar wordt verwezen in de conformiteitsverklaring van het product met digitale elementen of op grond waarvan de conformiteit van het product wordt geverifieerd.
15.
Fabrikanten zorgen ervoor dat op hun producten met digitale elementen een type-, partij- of serienummer, dan wel een ander identificatiemiddel is aangebracht, of wanneer dat niet mogelijk is, dat die informatie op de verpakking ervan of in een bij het product met digitale elementen gevoegd document is vermeld.
16.
```

### eu-cyber-resilience-act-2024-2847 p-cae60e611a5cfc2f0bb48843 (cited by lk-01e9b64d-0c9d-4ad2-91b5-ade8b4e10003, lk-2a91e703-0c9d-4ad2-91b5-ade8b4e10004)

```text
Fabrikanten vermelden de naam, de geregistreerde handelsnaam of het geregistreerde merk van de fabrikant en het postadres, het e-mailadres of andere digitale contactgegevens, alsook, in voorkomend geval, de website waarop contact met de fabrikant kan worden opgenomen, op het product met digitale elementen, op de verpakking ervan of in een bij het product met digitale elementen gevoegd document. Die informatie wordt ook opgenomen in de in bijlage II vermelde informatie en instructies voor de gebruiker. De contactgegevens worden gesteld in een taal die de gebruikers en de markttoezichtautoriteiten gemakkelijk kunnen begrijpen.
17.
Voor de toepassing van deze verordening wijzen fabrikanten een centraal contactpunt aan om gebruikers in staat te stellen rechtstreeks en snel met hen te communiceren, onder meer om de melding van kwetsbaarheden van het product met digitale elementen te vergemakkelijken.
Fabrikanten zorgen ervoor dat het centraal contactpunt gemakkelijk te identificeren is voor de gebruikers. Zij nemen het centrale contactpunt ook op in de in bijlage II vermelde informatie en instructies voor de gebruiker.
Het centrale contactpunt biedt gebruikers de mogelijkheid om de communicatiemiddelen van hun voorkeur te kiezen en beperkt die middelen niet tot geautomatiseerde hulpmiddelen.
18.
Fabrikanten zorgen ervoor dat producten met digitale elementen vergezeld gaan van de in bijlage II vermelde informatie en instructies voor de gebruiker, op papier of in elektronische vorm. Die informatie en instructies worden verstrekt in een taal die de gebruikers en markttoezichtautoriteiten gemakkelijk kunnen begrijpen. Zij zijn duidelijk, begrijpelijk en leesbaar. Zij maken de veilige installatie, de veilige werking en het veilig gebruik van producten met digitale elementen mogelijk. Fabrikanten houden de in bijlage II vermelde informatie en instructies voor de gebruiker gedurende ten minste tien jaar nadat het product met digitale elementen in de handel is gebracht of gedurende de ondersteuningsperiode indien die langer is, ter beschikking van de gebruikers en de markttoezichtautoriteiten. Wanneer die informatie en instructies online worden verstrekt, zorgen de fabrikanten ervoor dat ze toegankelijk, gebruiksvriendelijk en online beschikbaar zijn gedurende ten minste tien jaar nadat het product met digitale elementen in de handel is gebracht of gedurende de ondersteuningsperiode indien die langer is.
19.
Fabrikanten zorgen ervoor dat de einddatum van de in lid 8 bedoelde ondersteuningsperiode, met inbegrip van ten minste de maand en het jaar, op het moment van aankoop op gemakkelijk toegankelijke wijze duidelijk en begrijpelijk wordt gespecificeerd en, in voorkomend geval, op het product met digitale elementen, op de verpakking ervan of met digitale middelen.
Indien dat in verband met de aard van het product met digitale elementen technisch haalbaar is, stellen fabrikanten gebruikers door de weergave van een notificatie ervan op de hoogte dat hun product met digitale elementen het einde van de ondersteuningsperiode heeft bereikt.
20.
Fabrikanten verstrekken een kopie van de EU-conformiteitsverklaring of een vereenvoudigde EU-conformiteitsverklaring bij het product met digitale elementen. Wanneer een vereenvoudigde EU-conformiteitsverklaring wordt verstrekt, bevat die het juiste internetadres waarop de volledige EU-conformiteitsverklaring kan worden geraadpleegd.
21.
Vanaf het in de handel brengen en gedurende de ondersteuningsperiode nemen fabrikanten die weten of die redenen hebben om aan te nemen dat het product met digitale elementen of de door de fabrikant ingestelde processen niet in overeenstemming zijn met de essentiële cyberbeveiligingsvereisten van bijlage I, onmiddellijk de nodige corrigerende maatregelen om dat product met digitale elementen of de processen van de fabrikant in overeenstemming te brengen, of om het product zo nodig uit de handel te nemen of terug te roepen.
22.
Fabrikanten verstrekken op een met redenen omkleed verzoek van een markttoezichtautoriteit aan die autoriteit, in een taal die die autoriteit gemakkelijk kan begrijpen, alle informatie en documentatie, schriftelijk of in elektronische vorm, die nodig is om de conformiteit van het product met digitale elementen en van de door de fabrikant ingestelde processen met de essentiële cyberbeveiligingsvereisten van bijlage I aan te tonen. Fabrikanten verlenen op verzoek van die autoriteit medewerking aan alle maatregelen die zijn genomen om de cyberbeveiligingsrisico’s van het product met digitale elementen dat zij in de handel hebben gebracht, weg te nemen.
23.
Een fabrikant die zijn activiteiten stopzet en daardoor niet in staat is aan deze verordening te voldoen, stelt de betrokken markttoezichtautoriteiten, voordat de stopzetting van de activiteiten van kracht wordt, alsook, met alle beschikbare middelen en voor zover mogelijk, de gebruikers van de betrokken producten met digitale elementen die in de handel zijn gebracht, in kennis van de aanstaande stopzetting van de activiteiten.
24.
De Commissie kan door middel van uitvoeringshandelingen, rekening houdend met Europese of internationale normen en beste praktijken, het formaat en de elementen van de in deel II, punt 1, van bijlage I bedoelde softwarestuklijst specificeren. Die uitvoeringshandelingen worden volgens de in artikel 62, lid 2, bedoelde onderzoeksprocedure vastgesteld.
```

### eu-cyber-resilience-act-2024-2847 p-025f9c0332917d7a8d92208c (context by lk-01e9b64d-0c9d-4ad2-91b5-ade8b4e10003, lk-24ec91c7-a39d-4c72-9b56-8e21d4f9a004)

```text
25.
Om te beoordelen of de lidstaten en de Unie als geheel afhankelijk zijn van softwarecomponenten en met name van componenten die als vrije en opensourcesoftware kunnen worden aangemerkt, kan de ADCO besluiten een EU-brede afhankelijkheidsbeoordeling uit te voeren voor specifieke categorieën producten met digitale elementen. Daartoe kunnen markttoezichtautoriteiten fabrikanten van dergelijke categorieën producten met digitale elementen verzoeken de desbetreffende softwarestuklijsten als bedoeld in deel II, punt 1, van bijlage I te verstrekken. Op basis van die informatie kunnen de markttoezichtautoriteiten aan de ADCO geanonimiseerde en geaggregeerde informatie over softwareafhankelijkheden verstrekken. De ADCO dient een verslag over de resultaten van de afhankelijkheidsbeoordeling in bij de op grond van artikel 14 van Richtlijn (EU) 2022/2555 opgerichte samenwerkingsgroep.
```

### eu-cyber-resilience-act-2024-2847 p-548a313d2e8b270ceb546eb7 (context by lk-01e9b64d-0c9d-4ad2-91b5-ade8b4e10003, lk-2a91e703-0c9d-4ad2-91b5-ade8b4e10004, lk-9f3c21a7-c48a-49e1-8d72-b7c1a6e20002, lk-a1d3bf71-73d2-48b6-9fa1-fc7ab2e10002, lk-a67c4e92-c48a-49e1-8d72-b7c1a6e20005)

```text
Artikel 12
AI-systemen met een hoog risico
1.
Onverminderd de in artikel 15 van Verordening (EU) 2024/1689 vastgestelde vereisten inzake nauwkeurigheid en robuustheid worden producten met digitale elementen die binnen het toepassingsgebied van deze verordening vallen en die op grond van artikel 6 van die verordening als AI-systemen met een hoog risico worden aangemerkt, geacht in overeenstemming te zijn met de in artikel 15 van die verordening vastgestelde cyberbeveiligingsvereisten indien:
a)
die producten voldoen aan de essentiële cyberbeveiligingsvereisten van deel I van bijlage I;
b)
de door de fabrikant ingestelde processen voldoen aan de essentiële cyberbeveiligingsvereisten van deel II van bijlage I, en
c)
in de krachtens deze verordening afgegeven EU-conformiteitsverklaring wordt aangetoond dat het krachtens artikel 15 van Verordening (EU) 2024/1689 vereiste niveau van bescherming van de cyberbeveiliging wordt bereikt.
2.
Op de in lid 1 van dit artikel bedoelde producten met digitale elementen en cyberbeveiligingsvereisten is de relevante conformiteitsbeoordelingsprocedure als voorgeschreven in artikel 43 van Verordening (EU) 2024/1689 van toepassing. Ten behoeve van die beoordeling zijn aangemelde instanties die uit hoofde van Verordening (EU) 2024/1689 bevoegd zijn om de conformiteit van de AI-systemen met een hoog risico te controleren, ook bevoegd om de conformiteit van AI-systemen met een hoog risico die binnen het toepassingsgebied van deze verordening vallen met de vereisten van bijlage I bij deze verordening te controleren, mits de naleving door die aangemelde instanties van de vereisten van artikel 39 van deze verordening in het kader van de aanmeldingsprocedure uit hoofde van Verordening (EU) 2024/1689 is beoordeeld.
3.
In afwijking van lid 2 van dit artikel zijn belangrijke producten met digitale elementen die zijn opgenomen in bijlage III bij deze verordening, die worden onderworpen aan de in artikel 32, lid 2, punten a) en b), en lid 3, van deze verordening bedoelde conformiteitsbeoordelingsprocedures en kritieke producten met digitale elementen die zijn opgenomen in bijlage IV bij deze verordening waarvoor een Europees cyberbeveiligingscertificaat op grond van artikel 8, lid 1, van deze verordening moet worden verkregen, of, bij gebreke daarvan, die worden onderworpen aan de in artikel 32, lid 3, van deze verordening bedoelde conformiteitsbeoordelingsprocedures, en die ook worden aangemerkt als AI-systemen met een hoog risico op grond van artikel 6 van Verordening (EU) 2024/1689, en waarop de in bijlage VI bij Verordening (EU) 2024/1689 bedoelde conformiteitsbeoordelingsprocedure op basis van interne controle van toepassing is, onderworpen aan de conformiteitsbeoordelingsprocedures waarin deze verordening voorziet voor zover het de essentiële cyberbeveiligingsvereisten van deze verordening betreft.
4.
Fabrikanten van in lid 1 van dit artikel bedoelde producten met digitale elementen kunnen deelnemen aan de in artikel 57 van Verordening (EU) 2024/1689 bedoelde AI-testomgeving voor regelgeving.
HOOFDSTUK II
VERPLICHTINGEN VAN MARKTDEELNEMERS EN BEPALINGEN IN VERBAND MET VRIJE EN OPENSOURCESOFTware
```

### eu-cyber-resilience-act-2024-2847 p-25fc9ee2be5eec6d93d7b4b7 (cited by lk-01e9b64d-0c9d-4ad2-91b5-ade8b4e10003, lk-2a91e703-0c9d-4ad2-91b5-ade8b4e10004, lk-9f3c21a7-c48a-49e1-8d72-b7c1a6e20002, lk-a1d3bf71-73d2-48b6-9fa1-fc7ab2e10002, lk-a67c4e92-c48a-49e1-8d72-b7c1a6e20005)

```text
Artikel 13
Verplichtingen van fabrikanten
1.
Wanneer fabrikanten een product met digitale elementen in de handel brengen, zorgen zij ervoor dat dat product is ontworpen, ontwikkeld en geproduceerd overeenkomstig de essentiële cyberbeveiligingsvereisten van deel I van bijlage I.
2.
Met het oog op de naleving van de in lid 1 vastgestelde verplichting beoordelen fabrikanten de cyberbeveiligingsrisico’s die verbonden zijn aan een product met digitale elementen, en houden zij rekening met het resultaat van die beoordeling tijdens de plannings-, ontwerp-, ontwikkelings-, productie-, leverings- en onderhoudsfase van het product met digitale elementen, teneinde de cyberbeveiligingsrisico’s tot een minimum te beperken, incidenten te voorkomen en de gevolgen daarvan tot een minimum te beperken, onder meer met betrekking tot de gezondheid en veiligheid van gebruikers.
3.
De beoordeling van de cyberbeveiligingsrisico’s wordt gedocumenteerd en zo nodig bijgewerkt tijdens een overeenkomstig lid 8 van dit artikel vast te stellen ondersteuningsperiode. Die beoordeling van de cyberbeveiligingsrisico’s omvat ten minste een analyse van cyberbeveiligingsrisico’s op basis van het beoogde doel en het redelijkerwijs voorzienbaar gebruik, alsook de voorwaarden van het gebruik, van het product met digitale elementen, zoals de operationele omgeving of de te beschermen activa, waarbij rekening wordt gehouden met de verwachte gebruiksduur van het product. In de beoordeling van de cyberbeveiligingsrisico’s wordt vermeld of, en zo ja op welke wijze, de beveiligingsvereisten van deel I, punt 2, van bijlage I, van toepassing zijn op het desbetreffende product met digitale elementen en op welke wijze die vereisten worden uitgevoerd op basis van de beoordeling van de cyberbeveiligingsrisico’s. Daarin wordt ook aangegeven hoe de fabrikant deel I, punt 1, van bijlage I, en de in deel II van bijlage I, vastgestelde vereisten inzake de respons op kwetsbaarheden toepast.
4.
Wanneer de fabrikant een product met digitale elementen in de handel brengt, neemt hij een beoordeling van de in lid 3 van dit artikel bedoelde cyberbeveiligingsrisico’s op in de technische documentatie als vereist op grond van artikel 31 en bijlage VII. Voor producten met digitale elementen als bedoeld in artikel 12, die ook onder andere rechtshandelingen van de Unie vallen, kan de beoordeling van de cyberbeveiligingsrisico’s deel uitmaken van de risicobeoordeling die op grond van die respectieve rechtshandelingen van de Unie vereist is. Indien bepaalde essentiële cyberbeveiligingsvereisten niet van toepassing zijn op het product met digitale elementen, neemt de fabrikant in die technische documentatie daarvoor een duidelijke motivering op.
5.
Met het oog op de naleving van lid 1 betrachten fabrikanten de passende zorgvuldigheid bij de integratie van van derden afkomstige componenten in producten met digitale elementen, zodat die componenten de cyberbeveiliging van het product met digitale elementen niet in gevaar brengen, ook bij integratie van componenten van vrije en opensourcesoftware die niet in het kader van een handelsactiviteit op de markt worden aangeboden.
6.
Bij de vaststelling van een kwetsbaarheid in een component, met inbegrip van een opensourcecomponent, die in het product met digitale elementen is geïntegreerd, melden fabrikanten de kwetsbaarheid aan de persoon of entiteit die de component vervaardigt of onderhoudt, en pakken onverwijld de kwetsbaarheid aan en verhelpen die in overeenstemming met de vereisten inzake de respons op kwetsbaarheden van deel II van bijlage I. Wanneer fabrikanten een wijziging van software of hardware hebben ontwikkeld om de kwetsbaarheid van die component aan te pakken, delen zij de desbetreffende code of documentatie met de persoon of entiteit die de component vervaardigt of onderhoudt, indien passend in een machineleesbaar formaat.
7.
De fabrikanten documenteren systematisch, op een wijze die in verhouding staat tot de aard en de cyberbeveiligingsrisico’s, relevante cyberbeveiligingsaspecten met betrekking tot de producten met digitale elementen, met inbegrip van kwetsbaarheden waarvan zij kennisnemen en alle relevante informatie die door derden wordt verstrekt, en werken, indien van toepassing, de beoordeling van de cyberbeveiligingsrisico’s van de producten bij.
8.
Fabrikanten zorgen ervoor, wanneer zij een product met digitale elementen in de handel brengen en gedurende de ondersteuningsperiode, dat de kwetsbaarheden van dat product, met inbegrip van de componenten daarvan, doeltreffend en in overeenstemming met de essentiële cyberbeveiligingsvereisten van deel II van bijlage I worden aangepakt.
Fabrikanten bepalen de ondersteuningsperiode op zodanige wijze dat die de verwachte gebruiksduur van het product weerspiegelt, waarbij met name rekening wordt gehouden met redelijke verwachtingen van de gebruikers, de aard van het product, met inbegrip van het beoogde doel van het product, en het relevante Unierecht dat de levensduur van producten met digitale elementen bepaalt. Bij het bepalen van de ondersteuningsperiode kunnen fabrikanten ook rekening houden met de ondersteuningsperioden voor producten met digitale elementen met een soortgelijke functionaliteit die door andere fabrikanten in de handel worden gebracht, de beschikbaarheid van de operationele omgeving, de ondersteuningsperioden voor geïntegreerde componenten die kernfuncties leveren en afkomstig zijn van derden, alsook relevante richtsnoeren van de op grond van artikel 52, lid 15, opgerichte speciale administratievesamenwerkingsgroep (ADCO) en de Commissie. De aangelegenheden waarmee rekening moet worden gehouden om de ondersteuningsperiode te bepalen, worden op zodanige wijze in aanmerking genomen dat de evenredigheid wordt gewaarborgd.
Onverminderd de tweede alinea bedraagt de ondersteuningsperiode ten minste vijf jaar. Wanneer het product met digitale elementen naar verwachting minder dan vijf jaar in gebruik zal zijn, stemt de ondersteuningsperiode overeen met de verwachte gebruiksduur.
```

### eu-cyber-resilience-act-2024-2847 p-3b488b4dd223d28584ceeb1e (context by lk-01e9b64d-0c9d-4ad2-91b5-ade8b4e10003, lk-109ab7f2-a8d1-42b7-9c3e-ace8f13b0004, lk-1af2d8c3-a37b-4ce2-9d81-b6c21f3a0000, lk-1c62a9ed-a16b-46c8-8d3f-7c9e24b10000, lk-24ec91c7-a39d-4c72-9b56-8e21d4f9a004, lk-2a91e703-0c9d-4ad2-91b5-ade8b4e10004, lk-3a61b2c9-a72c-4bd9-8e61-dc39a7b20000, lk-7b29f3c1-a72c-4bd9-8e61-dc39a7b20003, lk-9f3c21a7-c48a-49e1-8d72-b7c1a6e20002, lk-a1d3bf71-73d2-48b6-9fa1-fc7ab2e10002, lk-a67c4e92-c48a-49e1-8d72-b7c1a6e20005)

```text
Artikel 70
Evaluatie en toetsing
1.
Uiterlijk op 11 december 2030 en vervolgens om de vier jaar dient de Commissie bij het Europees Parlement en de Raad een verslag in over de evaluatie en de toetsing van deze verordening. Die verslagen worden openbaar gemaakt.
2.
Uiterlijk op 11 september 2028 dient de Commissie, na raadpleging van Enisa en het CSIRT-netwerk, bij het Europees Parlement en de Raad een verslag in met een beoordeling van de doeltreffendheid van het in artikel 16 bedoelde centrale meldingsplatform en van het effect van de toepassing van de in artikel 16, lid 2, bedoelde cyberbeveiligingsgerelateerde redenen door de als coördinatoren aangewezen CSIRT’s op de doeltreffendheid van het centrale meldingsplatform wat de tijdige verspreiding van ontvangen meldingen naar andere relevante CSIRT’s betreft.
```

### eu-cyber-resilience-act-2024-2847 p-3ea3848bfd46c583fe14ae28 (cited by lk-01e9b64d-0c9d-4ad2-91b5-ade8b4e10003, lk-109ab7f2-a8d1-42b7-9c3e-ace8f13b0004, lk-1af2d8c3-a37b-4ce2-9d81-b6c21f3a0000, lk-1c62a9ed-a16b-46c8-8d3f-7c9e24b10000, lk-24ec91c7-a39d-4c72-9b56-8e21d4f9a004, lk-2a91e703-0c9d-4ad2-91b5-ade8b4e10004, lk-3a61b2c9-a72c-4bd9-8e61-dc39a7b20000, lk-7b29f3c1-a72c-4bd9-8e61-dc39a7b20003, lk-9f3c21a7-c48a-49e1-8d72-b7c1a6e20002, lk-a1d3bf71-73d2-48b6-9fa1-fc7ab2e10002, lk-a67c4e92-c48a-49e1-8d72-b7c1a6e20005)

```text
Artikel 71
Inwerkingtreding en toepassing
1.
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
2.
Deze verordening is van toepassing met ingang van 11 december 2027.
```

### eu-cyber-resilience-act-2024-2847 p-527f15ce20b8758644038fb2 (context by lk-01e9b64d-0c9d-4ad2-91b5-ade8b4e10003, lk-109ab7f2-a8d1-42b7-9c3e-ace8f13b0004, lk-1af2d8c3-a37b-4ce2-9d81-b6c21f3a0000, lk-24ec91c7-a39d-4c72-9b56-8e21d4f9a004, lk-2a91e703-0c9d-4ad2-91b5-ade8b4e10004, lk-9f3c21a7-c48a-49e1-8d72-b7c1a6e20002, lk-a1d3bf71-73d2-48b6-9fa1-fc7ab2e10002, lk-a67c4e92-c48a-49e1-8d72-b7c1a6e20005)

```text
x
”
```

### eu-cyber-resilience-act-2024-2847 p-ba1646247e866b97c7381d0d (cited by lk-01e9b64d-0c9d-4ad2-91b5-ade8b4e10003, lk-109ab7f2-a8d1-42b7-9c3e-ace8f13b0004, lk-1af2d8c3-a37b-4ce2-9d81-b6c21f3a0000, lk-24ec91c7-a39d-4c72-9b56-8e21d4f9a004, lk-2a91e703-0c9d-4ad2-91b5-ade8b4e10004, lk-9f3c21a7-c48a-49e1-8d72-b7c1a6e20002, lk-a1d3bf71-73d2-48b6-9fa1-fc7ab2e10002, lk-a67c4e92-c48a-49e1-8d72-b7c1a6e20005)

```text
Artikel 69
Overgangsbepalingen
1.
Certificaten van EU-typeonderzoek en goedkeuringsbesluiten die zijn afgegeven met betrekking tot cyberbeveiligingsvereisten voor onder andere harmonisatiewetgeving van de Unie dan deze verordening vallende producten met digitale elementen, blijven geldig tot en met 11 juni 2028, tenzij zij vóór die datum vervallen, of tenzij anders bepaald in dergelijke andere harmonisatiewetgeving van de Unie, in welk geval zij geldig blijven als bedoeld in die wetgeving.
2.
Voor producten met digitale elementen die vóór 11 december 2027 in de handel zijn gebracht, gelden de vereisten van deze verordening alleen indien die producten vanaf die datum ingrijpend worden gewijzigd.
3.
In afwijking van lid 2 van dit artikel zijn de in artikel 14 vastgestelde verplichtingen van toepassing op alle producten met digitale elementen die binnen het toepassingsgebied van deze verordening vallen en die vóór 11 december 2027 in de handel zijn gebracht.
```

### eu-cyber-resilience-act-2024-2847 p-eaa4f3e5c048ef61db54fb1c (cited by lk-109ab7f2-a8d1-42b7-9c3e-ace8f13b0004, lk-a67c4e92-c48a-49e1-8d72-b7c1a6e20005)

```text
Artikel 21
Gevallen waarin de verplichtingen van fabrikanten van toepassing zijn op importeurs en distributeurs
Een importeur of distributeur wordt voor de toepassing van deze verordening als een fabrikant beschouwd en moet aan de artikelen 13 en 14 voldoen wanneer die importeur of distributeur een product met digitale elementen onder zijn naam of merk in de handel brengt of een ingrijpende wijziging uitvoert aan een reeds in de handel gebrachte product met digitale elementen.
```

### eu-cyber-resilience-act-2024-2847 p-d445853fecedb4d36358a8b3 (cited by lk-109ab7f2-a8d1-42b7-9c3e-ace8f13b0004, lk-a67c4e92-c48a-49e1-8d72-b7c1a6e20005)

```text
Artikel 22
Andere gevallen waarin de verplichtingen van fabrikanten van toepassing zijn
1.
Een andere natuurlijke of rechtspersoon dan de fabrikant, de importeur of de distributeur die een ingrijpende wijziging uitvoert aan een product met digitale elementen en het op de markt aanbiedt, wordt voor de toepassing van deze verordening als fabrikant beschouwd.
2.
De in lid 1 van dit artikel bedoelde persoon moet aan de in de artikelen 13 en 14, vermelde verplichtingen voldoen voor het deel van het product met digitale elementen waarop de ingrijpende wijziging betrekking heeft of, indien de ingrijpende wijziging gevolgen heeft voor de cyberbeveiliging van het product met digitale elementen als geheel, voor het gehele product.
```

### eu-cyber-resilience-act-2024-2847 p-024cd3fb60c54c8281103724 (context by lk-109ab7f2-a8d1-42b7-9c3e-ace8f13b0004, lk-7b29f3c1-a72c-4bd9-8e61-dc39a7b20003, lk-a67c4e92-c48a-49e1-8d72-b7c1a6e20005)

```text
Artikel 23
Identificatie van marktdeelnemers
1.
Marktdeelnemers verstrekken de markttoezichtautoriteiten op verzoek de volgende informatie:
a)
naam en adres van alle marktdeelnemers die hun een product met digitale elementen hebben geleverd;
b)
indien beschikbaar, naam en adres van alle marktdeelnemers aan wie zij een product met digitale elementen hebben geleverd.
2.
Marktdeelnemers moeten de in lid 1 bedoelde informatie kunnen verstrekken tot tien jaar nadat het product met digitale elementen aan hen is geleverd, en tot tien jaar nadat zij het product met digitale elementen hebben geleverd.
```

### eu-cyber-resilience-act-2024-2847 p-886c3c688a250dff41ac2763 (context by lk-1af2d8c3-a37b-4ce2-9d81-b6c21f3a0000)

```text
3.1.
De fabrikant dient voor de betrokken producten met digitale elementen bij een aangemelde instantie van zijn keuze een aanvraag tot beoordeling van zijn kwaliteitssysteem in.
De aanvraag omvat:
a)
de naam en het adres van de fabrikant en, indien de aanvraag wordt ingediend door de gemachtigde vertegenwoordiger van de fabrikant, de naam en het adres van die gemachtigde vertegenwoordiger;
b)
de technische documentatie voor één model van elke categorie producten met digitale elementen die bestemd is om te worden vervaardigd of ontwikkeld. De technische documentatie bevat, indien van toepassing, ten minste de in bijlage VII vermelde elementen;
c)
de documentatie over het kwaliteitssysteem, en
d)
een schriftelijke verklaring dat dezelfde aanvraag niet is ingediend bij een andere aangemelde instantie.
3.2.
Het kwaliteitssysteem waarborgt dat de producten met digitale elementen voldoen aan de essentiële cyberbeveiligingsvereisten van deel I van bijlage I en dat de door de fabrikant ingestelde procedures inzake de respons op kwetsbaarheden voldoen aan de cyberbeveiligingsvereisten van deel II van bijlage I.
Alle door de fabrikant vastgestelde elementen, vereisten en bepalingen worden systematisch en geordend gedocumenteerd in de vorm van schriftelijk vastgelegde beleidsmaatregelen, procedures en instructies. Aan de hand van die documentatie van het kwaliteitssysteem moeten de kwaliteitsprogramma’s, -plannen, -handboeken en -dossiers eenduidig kunnen worden geïnterpreteerd.
Zij bevat met name een behoorlijke beschrijving van:
a)
de kwaliteitsdoelstellingen en het organisatieschema, de verantwoordelijkheden en bevoegdheden van het management met betrekking tot ontwerp, ontwikkeling, productkwaliteit en respons op kwetsbaarheden;
b)
de technische ontwerp- en ontwikkelingsspecificaties, met inbegrip van normen, die zullen worden toegepast en, indien de relevante geharmoniseerde normen of technische specificaties niet volledig zullen worden toegepast, de middelen die zullen worden gebruikt om ervoor te zorgen dat aan de essentiële cyberbeveiligingsvereisten van deel I van bijlage I die op de producten met digitale elementen van toepassing zijn, wordt voldaan;
c)
```

### eu-cyber-resilience-act-2024-2847 p-9b6c83734bdd3f5fbca982dd (cited by lk-1af2d8c3-a37b-4ce2-9d81-b6c21f3a0000)

```text
de procedurele specificaties, met inbegrip van normen, die zullen worden toegepast en, indien de relevante geharmoniseerde normen of technische specificaties niet volledig zullen worden toegepast, de middelen die zullen worden gebruikt om ervoor te zorgen dat aan de essentiële cyberbeveiligingsvereisten van deel II van bijlage I die op de fabrikant van toepassing zijn, wordt voldaan;
d)
de controle op het ontwerp en de ontwikkeling, alsook verificatietechnieken, processen en systematische maatregelen voor ontwerp en ontwikkeling die zullen worden gebruikt bij het ontwerpen en ontwikkelen van de producten met digitale elementen in de betrokken productcategorie;
e)
de bijbehorende productie-, kwaliteitscontrole- en kwaliteitsborgingstechnieken, -processen en systematische maatregelen die zullen worden gebruikt;
f)
de onderzoeken en tests die voor, tijdens en na de productie zullen worden verricht, en de frequentie daarvan;
g)
de kwaliteitsdossiers, zoals inspectieverslagen, test- en kalibratiegegevens en rapporten betreffende de kwalificaties van het betrokken personeel;
h)
de middelen om het bereiken van de vereiste ontwerp- en productkwaliteit en de doeltreffende werking van het kwaliteitssysteem te monitoren.
3.3.
De aangemelde instantie beoordeelt het kwaliteitssysteem om te controleren of het aan de in punt 3.2 bedoelde vereisten voldoet.
Zij veronderstelt dat aan die vereisten wordt voldaan voor elementen van het kwaliteitssysteem die voldoen aan de desbetreffende specificaties van de nationale norm ter uitvoering van de desbetreffende geharmoniseerde norm of technische specificatie.
Het auditteam heeft ervaring met kwaliteitsmanagementsystemen. Bovendien heeft ten minste één lid van het team ervaring met beoordelingen in het betrokken productgebied en de betrokken producttechnologie en is op de hoogte van de toepasselijke vereisten van deze verordening. De audit omvat een beoordelingsbezoek aan de bedrijfsruimten van de fabrikant, indien dergelijke bedrijfsruimten bestaan. Het auditteam evalueert de in punt 3.1, b), bedoelde technische documentatie om te controleren of de fabrikant zich bewust is van de toepasselijke vereisten van deze verordening en in staat is het vereiste onderzoek te verrichten om te waarborgen dat het product met digitale elementen aan die vereisten voldoet.
De fabrikant of de gemachtigde vertegenwoordiger van de fabrikant wordt van de beslissing in kennis gesteld.
In die kennisgeving moeten de conclusies van de audit worden opgenomen, evenals de met redenen omklede beoordelingsbeslissing.
3.4.
De fabrikant verbindt zich ertoe de verplichtingen die voortvloeien uit het goedgekeurde kwaliteitssysteem na te komen en ervoor te zorgen dat het systeem passend en doeltreffend blijft.
3.5.
```

### eu-cyber-resilience-act-2024-2847 p-1f46e27a2726ec6eec3d56d5 (cited by lk-1af2d8c3-a37b-4ce2-9d81-b6c21f3a0000)

```text
De fabrikant brengt de aangemelde instantie die het kwaliteitssysteem heeft goedgekeurd op de hoogte van elke voorgenomen wijziging van het kwaliteitssysteem.
De aangemelde instantie evalueert de voorgestelde wijzigingen en beslist of het gewijzigde kwaliteitssysteem blijft voldoen aan de in punt 3.2 bedoelde vereisten dan wel of een nieuwe beoordeling noodzakelijk is.
Zij stelt de fabrikant van haar besluit in kennis. In die kennisgeving moeten de conclusies van het onderzoek worden opgenomen, evenals de met redenen omklede beoordelingsbeslissing.
4. Toezicht onder de verantwoordelijkheid van de aangemelde instantie
4.1.
Het toezicht heeft tot doel te controleren of de fabrikant naar behoren voldoet aan de verplichtingen die voortvloeien uit het goedgekeurde kwaliteitssysteem.
4.2.
De fabrikant verleent de aangemelde instantie voor beoordelingsdoeleinden toegang tot de ontwerp-, ontwikkelings-, productie-, inspectie-, test- en opslaglocaties en verstrekt haar alle nodige informatie, met name:
a)
de documentatie over het kwaliteitssysteem;
b)
de kwaliteitsdossiers als bedoeld in het deel van het kwaliteitssysteem dat betrekking heeft op het ontwerp, zoals resultaten van analyses, berekeningen en tests;
c)
de kwaliteitsdossiers als bedoeld in het deel van het kwaliteitssysteem dat betrekking heeft op de vervaardiging, zoals inspectieverslagen, test- en kalibratiegegevens en rapporten betreffende de kwalificaties van het betrokken personeel.
4.3.
De aangemelde instantie verricht periodieke audits om te controleren of de fabrikant het kwaliteitssysteem onderhoudt en toepast en verstrekt de fabrikant een auditverslag.
5. Conformiteitsmarkering en conformiteitsverklaring
5.1.
De fabrikant brengt de CE-markering en, onder de verantwoordelijkheid van de in punt 3.1 bedoelde aangemelde instantie, het identificatienummer van die instantie aan op elk afzonderlijk product met digitale elementen dat aan de vereisten van deel I van bijlage I voldoet.
5.2.
```

### eu-cyber-resilience-act-2024-2847 p-18602c49d135914bb55807d3 (context by lk-1af2d8c3-a37b-4ce2-9d81-b6c21f3a0000)

```text
Artikel 31
Technische documentatie
1.
De technische documentatie bevat alle relevante gegevens of bijzonderheden over de middelen die de fabrikant gebruikt om ervoor te zorgen dat het product met digitale elementen en de door de fabrikant ingestelde processen aan de essentiële cyberbeveiligingsvereisten van bijlage I voldoen. De technische documentatie bevat ten minste de in bijlage VII vermelde elementen.
2.
De technische documentatie wordt opgesteld voordat het product met digitale elementen in de handel wordt gebracht en wordt indien passend voortdurend bijgewerkt, in ieder geval tijdens de ondersteuningsperiode.
3.
Voor producten met digitale elementen als bedoeld in artikel 12, die ook onder andere rechtshandelingen van de Unie vallen die in technische documentatie voorzien, wordt één set van technische documentatie opgesteld die de in bijlage VII bedoelde informatie en de bij die rechtshandelingen van de Unie vereiste informatie bevat.
4.
De technische documentatie en de correspondentie met betrekking tot een conformiteitsbeoordelingsprocedure worden gesteld in een officiële taal van de lidstaat waar de aangemelde instantie is gevestigd of in een voor die instantie aanvaardbare taal.
5.
De Commissie is bevoegd om overeenkomstig artikel 61 gedelegeerde handelingen vast te stellen teneinde deze verordening aan te vullen door elementen toe te voegen die moeten worden opgenomen in de in bijlage VII vermelde technische documentatie, teneinde rekening te houden met technologische ontwikkelingen en ontwikkelingen die zich tijdens het uitvoeringsproces van deze verordening voordoen. Daartoe streeft de Commissie ernaar ervoor te zorgen dat de administratieve lasten voor micro-ondernemingen en kleine en middelgrote ondernemingen evenredig zijn.
```

### eu-cyber-resilience-act-2024-2847 p-d58d4c99c8b96a7c326aac81 (cited by lk-1af2d8c3-a37b-4ce2-9d81-b6c21f3a0000)

```text
Artikel 32
Conformiteitsbeoordelingsprocedures voor producten met digitale elementen
1.
De fabrikant voert een conformiteitsbeoordeling uit van het product met digitale elementen en van de processen die de fabrikant heeft ingesteld, om te bepalen of aan de essentiële cyberbeveiligingsvereisten van bijlage I is voldaan. De fabrikant toont de conformiteit met de essentiële cyberbeveiligingsvereisten aan de hand van een van de volgende procedures aan:
a)
de procedure voor interne controle (op basis van module A) zoals beschreven in bijlage VIII;
b)
de procedure voor EU-typeonderzoek (op basis van module B) zoals beschreven in bijlage VIII, gevolgd door conformiteit met het EU-type op basis van interne productiecontrole (op basis van module C) zoals beschreven in bijlage VIII;
c)
een conformiteitsbeoordeling op basis van volledige kwaliteitsborging (op basis van module H) zoals beschreven in bijlage VIII, of
d)
indien beschikbaar en van toepassing, een Europese cyberbeveiligingscertificeringsregeling op grond van artikel 27, lid 9.
2.
Wanneer de fabrikant bij de beoordeling van de conformiteit van een belangrijk product met digitale elementen dat valt onder klasse I zoals vastgesteld in bijlage III en van de door de fabrikant ingestelde processen met de essentiële cyberbeveiligingsvereisten van bijlage I, geen geharmoniseerde normen, gemeenschappelijke specificaties of Europese cyberbeveiligingscertificeringsregelingen op ten minste zekerheidsniveau “substantieel” als bedoeld in artikel 27 heeft toegepast of slechts gedeeltelijk heeft toegepast, of indien dergelijke geharmoniseerde normen, gemeenschappelijke specificaties of Europese cyberbeveiligingscertificeringsregelingen niet bestaan, worden het betrokken product met digitale elementen en de door de fabrikant ingestelde processen met betrekking tot die essentiële cyberbeveiligingsvereisten aan een van de volgende procedures onderworpen:
a)
de procedure voor EU-typeonderzoek (op basis van module B) zoals beschreven in bijlage VIII, gevolgd door conformiteit met het EU-type op basis van interne productiecontrole (op basis van module C) zoals beschreven in bijlage VIII, of
b)
een conformiteitsbeoordeling op basis van volledige kwaliteitsborging (op basis van module H) zoals beschreven in bijlage VIII.
3.
Indien het product een belangrijk product met digitale elementen is dat valt onder klasse II zoals beschreven in bijlage III, toont de fabrikant de conformiteit met de essentiële cyberbeveiligingsvereisten van bijlage I aan door middel van een van de volgende procedures:
```

### eu-cyber-resilience-act-2024-2847 p-1f6585d7606fee7edb887523 (cited by lk-1af2d8c3-a37b-4ce2-9d81-b6c21f3a0000)

```text
a)
de procedure voor EU-typeonderzoek (op basis van module B) zoals beschreven in bijlage VIII, gevolgd door conformiteit met het EU-type op basis van interne productiecontrole (op basis van module C) zoals beschreven in bijlage VIII;
b)
een conformiteitsbeoordeling op basis van volledige kwaliteitsborging (op basis van module H) zoals beschreven in bijlage VIII, of
c)
indien beschikbaar en van toepassing, een Europese cyberbeveiligingscertificeringsregeling op grond van artikel 27, lid 9, van deze verordening op ten minste zekerheidsniveau “substantieel” op grond van Verordening (EU) 2019/881.
4.
Voor kritieke producten met digitale elementen die zijn opgenomen in bijlage IV, wordt de conformiteit met de essentiële cyberbeveiligingsvereisten van bijlage I aangetoond door middel van een van de volgende procedures:
a)
een Europese cyberbeveiligingscertificeringsregeling overeenkomstig artikel 8, lid 1, of
b)
indien niet aan de voorwaarden van artikel 8, lid 1, is voldaan, een van de in lid 3 van dit artikel bedoelde procedures.
5.
Fabrikanten van producten met digitale elementen die als vrije en opensourcesoftware worden aangemerkt en die onder de categorieën van bijlage III vallen, kunnen aantonen dat zij aan de essentiële cyberbeveiligingsvereisten van bijlage I voldoen door middel van een van de in lid 1 van dit artikel bedoelde procedures, op voorwaarde dat de in artikel 31 bedoelde technische documentatie ter beschikking van het publiek wordt gesteld op het moment dat die producten in de handel worden gebracht.
6.
Bij het vaststellen van de vergoedingen voor conformiteitsbeoordelingsprocedures wordt rekening gehouden met de specifieke belangen en behoeften van micro-ondernemingen en kleine en middelgrote ondernemingen, met inbegrip van start-ups, en die vergoedingen worden verlaagd in verhouding tot hun specifieke belangen en behoeften.
```

### eu-cyber-resilience-act-2024-2847 p-7fceb1a0740aa96791f9d741 (context by lk-1af2d8c3-a37b-4ce2-9d81-b6c21f3a0000)

```text
De fabrikant stelt voor elk productmodel een schriftelijke conformiteitsverklaring op en houdt die verklaring tot tien jaar na het in de handel brengen van het product met digitale elementen of gedurende de ondersteuningsperiode, indien die langer is, ter beschikking van de nationale autoriteiten. In de conformiteitsverklaring wordt het productmodel geïdentificeerd waarvoor de verklaring is opgesteld.
Een kopie van de conformiteitsverklaring wordt op verzoek aan de relevante autoriteiten verstrekt.
6. De fabrikant houdt gedurende een periode van ten minste tien jaar nadat het product met digitale elementen in de handel is gebracht of gedurende de ondersteuningsperiode, indien die langer is, het volgende ter beschikking van de nationale autoriteiten:
a)
de in punt 3.1 bedoelde technische documentatie;
b)
de in punt 3.1 bedoelde documentatie over het kwaliteitssysteem;
c)
de in punt 3.5 bedoelde wijzigingen zoals die zijn goedgekeurd;
d)
de in de punten 3.5 en 4.3 bedoelde beslissingen en verslagen van de aangemelde instantie.
7. Elke aangemelde instantie brengt haar aanmeldende autoriteiten op de hoogte van de door haar verstrekte of ingetrokken goedkeuringen van kwaliteitssystemen en verstrekt haar aanmeldende autoriteiten op gezette tijden of op verzoek een lijst van geweigerde, geschorste of anderszins beperkte goedkeuringen voor kwaliteitssystemen.
Elke aangemelde instantie brengt de andere aangemelde instanties op de hoogte van de door haar geweigerde, geschorste of ingetrokken goedkeuringen voor kwaliteitssystemen alsook, op verzoek, van de door haar verleende goedkeuringen voor kwaliteitssystemen.
8. Gemachtigde vertegenwoordiger
De in de punten 3.1, 3.5, 5 en 6 vervatte verplichtingen van de fabrikant kunnen namens en onder de verantwoordelijkheid van de fabrikant worden vervuld door de gemachtigde vertegenwoordiger van de fabrikant, op voorwaarde dat de relevante verplichtingen in het mandaat gespecificeerd zijn.
Met betrekking tot deze verordening werd een verklaring afgelegd; die verklaring kan geraadpleegd worden in PB C, 2024/6786, 20.11.2024 en via de volgende link: ELI: http://data.europa.eu/eli/C/2024/6786/oj.
( ) Richtlijn 2014/90/EU van het Europees Parlement en de Raad van 23 juli 2014 inzake uitrusting van zeeschepen en tot intrekking van Richtlijn 96/98/EG van de Raad (PB L 257 van 28.8.2014, blz. 146).
( ) Richtlijn (EU) 2016/943 van het Europees Parlement en de Raad van 8 juni 2016 betreffende de bescherming van niet-openbaar gemaakte knowhow en bedrijfsinformatie (bedrijfsgeheimen) tegen het onrechtmatig verkrijgen, gebruiken en openbaar maken daarvan (PB L 157 van 15.6.2016, blz. 1).
( *1 ) Verordening (EU) 2024/2847 van het Europees Parlement en de Raad van 23 oktober 2024 betreffende horizontale cyberbeveiligingsvereisten voor producten met digitale elementen en tot wijziging van Verordeningen (EU) nr. 168/2013 en (EU) 2019/1020 en Richtlijn (EU) 2020/1828 (Verordening cyberweerbaarheid) (PB L, 2024/2847, 20.11.2024, ELI: http://data.europa.eu/eli/reg/2024/2847/oj)”.
( *2 ) Verordening (EU) 2024/2847 van het Europees Parlement en de Raad van 23 oktober 2024 betreffende horizontale cyberbeveiligingsvereisten voor producten met digitale elementen en tot wijziging van Verordeningen (EU) nr. 168/2013 en (EU) 2019/1020 en Richtlijn (EU) 2020/1828 (Verordening cyberweerbaarheid) (PB L, 2024/2847, 20.11.2024, ELI: http://data.europa.eu/eli/reg/2024/2847/oj).”
```

### eu-cyber-resilience-act-2024-2847 p-894343d0dc40025a9fbd70dc (context by lk-1af2d8c3-a37b-4ce2-9d81-b6c21f3a0000)

```text
Artikel 33
Steunmaatregelen voor micro-ondernemingen en kleine en middelgrote ondernemingen, met inbegrip van start-ups
1.
De lidstaten ondernemen, waar passend, de volgende acties die zijn afgestemd op de behoeften van micro-ondernemingen en kleine ondernemingen:
a)
specifieke bewustmakings- en opleidingsactiviteiten over de toepassing van deze verordening organiseren;
b)
een specifiek kanaal opzetten voor communicatie met micro-ondernemingen en kleine ondernemingen en, voor zover passend, lokale overheden om advies te verstrekken en vragen over de uitvoering van deze verordening te beantwoorden;
c)
ondersteunen van test- en conformiteitsbeoordelingsactiviteiten, voor zover relevant onder meer met de steun van het Europees kenniscentrum voor cyberbeveiliging.
2.
De lidstaten kunnen, indien passend, testomgevingen voor regelgeving inzake cyberweerbaarheid opzetten. Dergelijke testomgevingen voor regelgeving voorzien in gecontroleerde testomgevingen voor innovatieve producten met digitale elementen om de ontwikkeling, het ontwerp, de validering en het testen ervan te vergemakkelijken met het oog op de naleving van deze verordening gedurende een beperkte periode voordat zij in de handel worden gebracht. De Commissie en, voor zover passend, Enisa kunnen technische ondersteuning, advies en instrumenten verlenen voor de oprichting en werking van testomgevingen voor regelgeving. De testomgevingen voor regelgeving worden opgezet onder direct toezicht en met directe begeleiding en ondersteuning van de markttoezichtautoriteiten. De lidstaten stellen de Commissie en de andere markttoezichtautoriteiten via de ADCO in kennis van de oprichting van een testomgeving voor regelgeving. De testomgevingen voor regelgeving laten de toezichthoudende en corrigerende bevoegdheden van de bevoegde autoriteiten onverlet. De lidstaten zorgen voor open, eerlijke en transparante toegang tot testomgevingen voor regelgeving, en vergemakkelijken met name de toegang voor micro-ondernemingen en kleine ondernemingen, met inbegrip van start-ups.
3.
Overeenkomstig artikel 26 verstrekt de Commissie richtsnoeren voor micro-ondernemingen en kleine en middelgrote ondernemingen met betrekking tot de uitvoering van deze verordening.
4.
De Commissie maakt de beschikbare financiële steun in het regelgevingskader van bestaande programma’s van de Unie bekend, met name om de financiële lasten voor micro-ondernemingen en kleine ondernemingen te verlichten.
5.
Micro-ondernemingen en kleine ondernemingen kunnen alle elementen van de in bijlage VII gespecificeerde technische documentatie in vereenvoudigde vorm verstrekken. Daartoe specificeert de Commissie door middel van uitvoeringshandelingen het vereenvoudigde formulier voor technische documentatie dat gericht is op de behoeften van micro-ondernemingen en kleine ondernemingen, met inbegrip van de wijze waarop de in bijlage VII vermelde elementen moeten worden verstrekt. Wanneer een micro-onderneming of kleine onderneming ervoor kiest de in bijlage VII vermelde informatie op vereenvoudigde wijze te verstrekken, gebruikt zij het in dit lid bedoelde formulier. Aangemelde instanties aanvaarden dat formulier ten behoeve van de conformiteitsbeoordeling.
Die uitvoeringshandelingen worden volgens de in artikel 62, lid 2, bedoelde onderzoeksprocedure vastgesteld.
```

### eu-cyber-resilience-act-2024-2847 p-aaa37c81b66c92cff083f8a9 (cited by lk-1c62a9ed-a16b-46c8-8d3f-7c9e24b10000)

```text
Artikel 4
Vrij verkeer
1.
Voor de onder deze verordening vallende aangelegenheden belemmeren de lidstaten niet dat producten met digitale elementen die aan deze verordening voldoen, op de markt worden aangeboden.
2.
De lidstaten beletten niet dat op handelsbeurzen, tentoonstellingen, demonstraties of soortgelijke evenementen een product met digitale elementen wordt gepresenteerd of gebruikt dat niet aan deze verordening voldoet, met inbegrip van prototypes daarvan, mits het product wordt gepresenteerd met een zichtbaar teken dat duidelijk aangeeft dat het niet aan deze verordening voldoet en dat het pas op de markt mag worden aangeboden zodra het dat wel doet.
3.
De lidstaten beletten niet dat onafgewerkte software die niet aan deze verordening voldoet, op de markt wordt aangeboden, op voorwaarde dat de software slechts voor een beperkte periode die nodig is voor testdoeleinden wordt aangeboden en dat een zichtbaar teken duidelijk aangeeft dat de software niet aan deze verordening voldoet en dat deze niet voor andere doeleinden dan tests op de markt zal worden aangeboden.
4.
Lid 3 is niet van toepassing op veiligheidscomponenten als bedoeld in andere harmonisatiewetgeving van de Unie dan deze verordening.
```

### eu-cyber-resilience-act-2024-2847 p-0591af909d6aeded24f6a20e (cited by lk-1c62a9ed-a16b-46c8-8d3f-7c9e24b10000)

```text
Artikel 5
Aankoop of gebruik van producten met digitale elementen
1.
Deze verordening belet de lidstaten niet om producten met digitale elementen te onderwerpen aan aanvullende cyberbeveiligingsvereisten voor de aankoop of het gebruik van die producten voor specifieke doeleinden, ook wanneer die producten worden aangekocht of gebruikt voor doeleinden van nationale veiligheid of voor defensiedoeleinden, mits die vereisten stroken met de verplichtingen van de lidstaten uit hoofde van het Unierecht en noodzakelijk en evenredig zijn voor de verwezenlijking van die doeleinden.
2.
Onverminderd de Richtlijnen 2014/24/EU en 2014/25/EU zorgen de lidstaten ervoor dat wanneer producten met digitale elementen die binnen het toepassingsgebied van deze verordening vallen, worden aangekocht, in het aankoopproces rekening wordt gehouden met de naleving van de essentiële cyberbeveiligingsvereisten van bijlage I bij deze verordening, met inbegrip van het vermogen van fabrikanten om kwetsbaarheden doeltreffend aan te pakken.
```

### eu-cyber-resilience-act-2024-2847 p-6a6c54b62d07b449f266d09c (context by lk-1c62a9ed-a16b-46c8-8d3f-7c9e24b10000)

```text
Artikel 6
Vereisten voor producten met digitale elementen
Producten met digitale elementen worden alleen op de markt aangeboden indien:
a)
zij voldoen aan de essentiële cyberbeveiligingsvereisten van deel I van bijlage I, mits zij op passende wijze worden geïnstalleerd, onderhouden, gebruikt voor hun beoogde doel of in redelijkerwijs voorzienbare omstandigheden en, indien van toepassing, mits de nodige beveiligingsupdates zijn geïnstalleerd, en
b)
de door de fabrikant ingestelde processen voldoen aan de essentiële cyberbeveiligingsvereisten van deel II van bijlage I.
```

### eu-cyber-resilience-act-2024-2847 p-033a198a79f41609190697cb (cited by lk-24ec91c7-a39d-4c72-9b56-8e21d4f9a004)

```text
Artikel 14
Rapportageverplichtingen van fabrikanten
1.
Een fabrikant doet tegelijkertijd aan het overeenkomstig lid 7 van dit artikel als coördinator aangewezen CSIRT en aan Enisa melding van elke actief uitgebuite kwetsbaarheid in het product met digitale elementen waarvan hij kennis krijgt. De fabrikant doet van die actief uitgebuite kwetsbaarheid melding via het op grond van artikel 16 opgerichte centrale meldingsplatform.
2.
Ten behoeve van de in lid 1 bedoelde melding dient de fabrikant het volgende in:
a)
een vroegtijdige waarschuwing over een actief uitgebuite kwetsbaarheid, zonder onnodige vertraging en in elk geval binnen 24 uur nadat de fabrikant er kennis van heeft gekregen, met vermelding, in voorkomend geval, van de lidstaten op het grondgebied waarvan de fabrikant ervan op de hoogte is dat zijn product met digitale elementen beschikbaar is gesteld;
b)
tenzij de relevante informatie reeds is verstrekt, een kwetsbaarheidsmelding, zonder onnodige vertraging en in elk geval binnen 72 uur nadat de fabrikant kennis heeft gekregen van de actief uitgebuite kwetsbaarheid, waarin algemene informatie wordt verstrekt, voor zover beschikbaar, over het desbetreffende product met digitale elementen, de algemene aard van de uitbuiting en van de betroffen kwetsbaarheid, alsook alle genomen corrigerende of risicobeperkende maatregelen, en corrigerende of risicobeperkende maatregelen die gebruikers kunnen nemen, en waarin in voorkomend geval ook wordt aangegeven hoe gevoelig de fabrikant de gemelde informatie acht;
c)
tenzij de relevante informatie reeds is verstrekt, een eindverslag, uiterlijk 14 dagen nadat een corrigerende of risicobeperkende maatregel beschikbaar is, waarin ten minste het volgende is opgenomen:
i)
een beschrijving van de kwetsbaarheid, inclusief de ernst en de gevolgen ervan;
ii)
indien beschikbaar, informatie over elke kwaadwillige actor die de kwetsbaarheid heeft uitgebuit of die de kwetsbaarheid aan het uitbuiten is;
iii)
details over de beveiligingsupdate of andere corrigerende maatregelen die beschikbaar zijn gesteld om de kwetsbaarheid te verhelpen.
3.
Een fabrikant doet tegelijkertijd aan het overeenkomstig lid 7 van dit artikel als coördinator aangewezen CSIRT en aan Enisa melding van elk ernstig incident dat gevolgen heeft voor de beveiliging van het product met digitale elementen waarvan hij kennis krijgt. De fabrikant doet van dat incident melding via het op grond van artikel 16 opgerichte centrale meldingsplatform.
```

### eu-cyber-resilience-act-2024-2847 p-b399a48edea1fba954bcc93e (context by lk-24ec91c7-a39d-4c72-9b56-8e21d4f9a004)

```text
4.
Ten behoeve van de in lid 3 bedoelde melding dient de fabrikant het volgende in:
a)
een vroegtijdige waarschuwing over een ernstig incident dat gevolgen heeft voor de beveiliging van het product met digitale elementen, zonder onnodige vertraging en in elk geval binnen 24 uur nadat de fabrikant er kennis van heeft gekregen, waarin ten minste wordt vermeld of het incident vermoedelijk door onwettige of kwaadwillige handelingen is veroorzaakt, en waarin, in voorkomend geval, ook de lidstaten worden vermeld op het grondgebied waarvan de fabrikant ervan op de hoogte is dat zijn product met digitale elementen beschikbaar is gesteld;
b)
tenzij de relevante informatie reeds is verstrekt, een incidentmelding, zonder onnodige vertraging en in elk geval binnen 72 uur nadat de fabrikant kennis heeft gekregen van het incident, waarin algemene informatie wordt verstrekt, voor zover beschikbaar, over de aard van het incident, een eerste beoordeling van het incident, alsook alle genomen corrigerende of risicobeperkende maatregelen, en corrigerende of risicobeperkende maatregelen die gebruikers kunnen nemen, en waarin in voorkomend geval ook wordt aangegeven hoe gevoelig de fabrikant de gemelde informatie acht;
c)
tenzij de relevante informatie reeds is verstrekt, binnen één maand na de indiening van de incidentmelding uit hoofde van punt b), een eindverslag waarin ten minste het volgende is opgenomen:
i)
een gedetailleerde beschrijving van het incident, inclusief de ernst en de gevolgen ervan;
ii)
het soort bedreiging of de grondoorzaak die waarschijnlijk tot het incident heeft geleid;
iii)
toegepaste en lopende beperkende maatregelen.
5.
Voor de toepassing van lid 3 wordt een incident dat gevolgen heeft voor de beveiliging van het product met digitale elementen als ernstig beschouwd wanneer:
a)
het negatieve gevolgen heeft of negatieve gevolgen kan hebben voor het vermogen van een product met digitale elementen om de beschikbaarheid, authenticiteit, integriteit of vertrouwelijkheid van gevoelige of belangrijke gegevens of functies te beschermen, of
b)
het heeft geleid of kan leiden tot de invoering of uitvoering van kwaadwillige code in een product met digitale elementen of in de netwerk- en informatiesystemen van een gebruiker van het product met digitale elementen.
```

### eu-cyber-resilience-act-2024-2847 p-d9a2c1519d91f97512bc7eb3 (cited by lk-24ec91c7-a39d-4c72-9b56-8e21d4f9a004)

```text
6.
Indien nodig kan het als coördinator aangewezen CSIRT dat als eerste de melding ontvangt, fabrikanten verzoeken een tussentijds verslag te verstrekken over relevante updates van de status van de actief uitgebuite kwetsbaarheid of het ernstige incident dat gevolgen heeft voor de beveiliging van het product met digitale elementen.
7.
De in de leden 1 en 3 van dit artikel bedoelde meldingen worden ingediend via het in artikel 16 bedoelde centrale meldingsplatform met gebruikmaking van een van de in artikel 16, lid 1, bedoelde elektronische endpoints voor melding. De melding wordt ingediend met gebruikmaking van het elektronische endpoint voor melding van het als coördinator aangewezen CSIRT van de lidstaat waar de fabrikanten hun hoofdvestiging in de Unie hebben, en is tegelijkertijd toegankelijk voor Enisa.
Voor de toepassing van deze verordening wordt een fabrikant geacht zijn hoofdvestiging in de Unie te hebben in de lidstaat waar de besluiten met betrekking tot de cyberbeveiliging van zijn product met digitale elementen hoofdzakelijk worden genomen. Indien niet kan worden bepaald welke lidstaat dat is, wordt de hoofdvestiging geacht zich te bevinden in de lidstaat waar de betrokken fabrikant de vestiging met het grootste aantal werknemers in de Unie heeft.
Indien een fabrikant geen hoofdvestiging in de Unie heeft, dient hij de in de leden 1 en 3 bedoelde meldingen in met gebruikmaking van het elektronische endpoint voor melding van het als coördinator aangewezen CSIRT in de lidstaat die bepaald is op grond van onderstaande volgorde en op basis van de informatie waarover de fabrikant beschikt:
a)
de lidstaat waar de gemachtigde vertegenwoordiger die namens de fabrikant optreedt voor het grootste aantal producten met digitale elementen van die fabrikant, is gevestigd;
b)
de lidstaat waar de importeur is gevestigd die het grootste aantal producten met digitale elementen van die fabrikant in de handel brengt;
c)
de lidstaat waar de distributeur is gevestigd die het grootste aantal producten met digitale elementen van die fabrikant op de markt aanbiedt;
d)
de lidstaat waar het grootste aantal gebruikers van producten met digitale elementen van die fabrikant is gevestigd.
Met betrekking tot de derde alinea, punt d), kan een fabrikant bij hetzelfde als coördinator aangewezen CSIRT waaraan hij de eerste melding heeft gedaan, meldingen indienen in verband met elke volgende actief uitgebuite kwetsbaarheid of ernstig incident dat gevolgen heeft voor de beveiliging van het product met digitale elementen.
8.
Nadat de fabrikant kennis heeft gekregen van een actief uitgebuite kwetsbaarheid of een ernstig incident dat gevolgen heeft voor de beveiliging van het product met digitale elementen, stelt hij de getroffen gebruikers van het product met digitale elementen en indien passend alle gebruikers, op de hoogte van die kwetsbaarheid of van dat incident en, indien nodig, van risicobeperking en corrigerende maatregelen die de gebruikers kunnen nemen om de gevolgen van die kwetsbaarheid of dat incident te beperken, indien passend in een gestructureerd, machineleesbaar formaat dat gemakkelijk automatisch verwerkbaar is. Indien de fabrikant de gebruikers van het product met digitale elementen niet tijdig op de hoogte brengt, kunnen de als coördinatoren aangewezen CSIRT’s dergelijke informatie verstrekken aan de gebruikers wanneer dat evenredig en noodzakelijk wordt geacht om de gevolgen van die kwetsbaarheid of dat incident te voorkomen of te beperken.
9.
Uiterlijk op 11 december 2025 stelt de Commissie overeenkomstig artikel 61 van deze verordening gedelegeerde handelingen vast teneinde deze verordening aan te vullen door de voorwaarden te specificeren voor de toepassing van de cyberbeveiligingsgerelateerde redenen voor het uitstellen van de verspreiding van meldingen als bedoeld in artikel 16, lid 2 van deze verordening. De Commissie werkt samen met het op grond van artikel 15 van Richtlijn (EU) 2022/2555 opgerichte CSIRT-netwerk en Enisa bij het opstellen van de ontwerpen van gedelegeerde handelingen.
10.
```

### eu-cyber-resilience-act-2024-2847 p-50de55d9825793d0320e6190 (context by lk-24ec91c7-a39d-4c72-9b56-8e21d4f9a004)

```text
De Commissie kan door middel van uitvoeringshandelingen het formaat en de procedures van de in dit artikel en in de artikelen 15 en 16 bedoelde meldingen nader specificeren. Die uitvoeringshandelingen worden volgens de in artikel 62, lid 2, bedoelde onderzoeksprocedure vastgesteld. De Commissie werkt samen met het CSIRT-netwerk en Enisa bij het opstellen van die ontwerpuitvoeringshandelingen.
```

### eu-cyber-resilience-act-2024-2847 p-53a46caedf7d5db92c1c4d9f (cited by lk-2a91e703-0c9d-4ad2-91b5-ade8b4e10004, lk-9f3c21a7-c48a-49e1-8d72-b7c1a6e20002)

```text
4.
het beoogde doel van het product met digitale elementen, met inbegrip van de door de fabrikant geboden beveiligingsomgeving, alsook de essentiële functies en informatie over de beveiligingseigenschappen van het product;
5.
elke bekende of voorzienbare omstandigheid die verband houdt met het gebruik van het product met digitale elementen overeenkomstig het beoogde doel ervan of in een situatie van redelijkerwijs voorzienbaar verkeerd gebruik, die tot significante cyberbeveiligingsrisico’s kan leiden;
6.
indien van toepassing, het internetadres waarop de EU-conformiteitsverklaring kan worden geraadpleegd;
7.
het soort technische beveiligingsondersteuning dat door de fabrikant wordt aangeboden en de einddatum van de ondersteuningsperiode tijdens welke gebruikers kunnen verwachten dat kwetsbaarheden worden aangepakt en zij beveiligingsupdates ontvangen;
8.
gedetailleerde instructies of een internetadres met betrekking tot dergelijke gedetailleerde instructies en informatie over:
a)
de nodige maatregelen tijdens de eerste inbedrijfstelling en gedurende de hele levensduur van het product met digitale elementen om een veilig gebruik ervan te waarborgen;
b)
hoe veranderingen in het product met digitale elementen van invloed kunnen zijn op de beveiliging van gegevens;
c)
hoe veiligheidsrelevante updates kunnen worden geïnstalleerd;
d)
de veilige buitenbedrijfstelling van het product met digitale elementen, met inbegrip van informatie over de wijze waarop gebruikersgegevens veilig kunnen worden verwijderd;
e)
hoe de standaardinstelling die de automatische installatie van beveiligingsupdates mogelijk maakt, zoals voorgeschreven in deel I, punt 2, c), van bijlage I, kan worden uitgeschakeld;
```

### eu-cyber-resilience-act-2024-2847 p-18ce444508f3fcf450a9c098 (context by lk-3a61b2c9-a72c-4bd9-8e61-dc39a7b20000)

```text
Artikel 63
Vertrouwelijkheid
1.
Alle partijen die betrokken zijn bij de toepassing van deze verordening, eerbiedigen de vertrouwelijke aard van informatie en gegevens die zij hebben verkregen tijdens het uitvoeren van hun taken en activiteiten met het oog op de bescherming van:
a)
intellectuele-eigendomsrechten, en vertrouwelijke bedrijfsinformatie of bedrijfsgeheimen van een natuurlijke of rechtspersoon, met inbegrip van broncode, uitgezonderd de in artikel 5 van Richtlijn (EU) 2016/943 van het Europees Parlement en de Raad ( 2 ) genoemde gevallen;
b)
de doeltreffende uitvoering van deze verordening, met name ten behoeve van de uitvoering van inspecties, onderzoeken of audits;
c)
openbare en nationale veiligheidsbelangen;
d)
de integriteit van strafrechtelijke of bestuursrechtelijke procedures.
2.
Onverminderd lid 1 wordt informatie die op vertrouwelijke basis tussen de markttoezichtautoriteiten onderling en tussen de markttoezichtautoriteiten en de Commissie wordt uitgewisseld, niet openbaar gemaakt zonder voorafgaande toestemming van de markttoezichtautoriteit van oorsprong.
3.
De leden 1 en 2 doen geen afbreuk aan de rechten en verplichtingen van de Commissie, de lidstaten en de aangemelde instanties met betrekking tot de uitwisseling van informatie en de verspreiding van waarschuwingen, alsook aan de verplichtingen van de betrokken personen om in het kader van het strafrecht van de lidstaten informatie te verstrekken.
4.
De Commissie en de lidstaten kunnen indien nodig gevoelige informatie uitwisselen met relevante autoriteiten van derde landen waarmee zij bilaterale of multilaterale geheimhoudingsovereenkomsten hebben gesloten die een passend beschermingsniveau waarborgen.
```

### eu-cyber-resilience-act-2024-2847 p-c2ca313764f4aa2fcbf35864 (cited by lk-3a61b2c9-a72c-4bd9-8e61-dc39a7b20000, lk-7b29f3c1-a72c-4bd9-8e61-dc39a7b20003)

```text
Artikel 64
Sancties
1.
De lidstaten stellen voorschriften vast ten aanzien van de sancties die van toepassing zijn op inbreuken op deze verordening en nemen alle nodige maatregelen om ervoor te zorgen dat die sancties worden uitgevoerd. De sancties moeten doeltreffend, evenredig en afschrikkend zijn. De lidstaten stellen de Commissie onverwijld van die voorschriften en maatregelen in kennis en delen haar onverwijld alle latere wijzigingen daarvan mee.
2.
Niet-naleving van de essentiële cyberbeveiligingsvereisten van bijlage I en de in de artikelen 13 en 14 vastgestelde verplichtingen wordt bestraft met administratieve geldboeten tot 15 000 000 EUR of, als de overtreder een onderneming is, tot 2,5 % van haar totale wereldwijde jaarlijkse omzet voor het voorafgaande boekjaar, als dat hoger is.
3.
Niet-naleving van de in de artikelen 18 tot en met 23, artikel 28, artikel 30, leden 1 tot en met 4, artikel 31, leden 1 tot en met 4, artikel 32, leden 1, 2 en 3, artikel 33, lid 5, en de artikelen 39, 41, 47, 49 en 53 vastgestelde verplichtingen wordt bestraft met administratieve geldboeten tot 10 000 000 EUR of, als de overtreder een onderneming is, tot 2 % van haar totale wereldwijde jaarlijkse omzet voor het voorafgaande boekjaar, als dat hoger is.
4.
Voor het verstrekken van onjuiste, onvolledige of misleidende informatie aan aangemelde instanties en markttoezichtautoriteiten in antwoord op een verzoek, worden administratieve geldboeten opgelegd tot 5 000 000 EUR of, als de overtreder een onderneming is, tot 1 % van haar totale wereldwijde jaarlijkse omzet voor het voorafgaande boekjaar, als dat hoger is.
5.
Bij het bepalen van het bedrag van de administratieve geldboete per geval worden alle relevante omstandigheden van de specifieke situatie in aanmerking genomen en wordt terdege rekening gehouden met het volgende:
a)
de aard, ernst en duur van de inbreuk en de gevolgen ervan;
b)
of administratieve geldboeten reeds door dezelfde of andere markttoezichtautoriteiten voor een soortgelijke inbreuk op dezelfde marktdeelnemer zijn toegepast;
c)
de omvang, met name met betrekking tot micro-ondernemingen en kleine en middelgrote ondernemingen, met inbegrip van start-ups, en het marktaandeel van de marktdeelnemer die de inbreuk pleegt.
6.
Markttoezichtautoriteiten die administratieve geldboeten toepassen, delen de toepassing daarvan mee aan de markttoezichtautoriteiten van andere lidstaten via het in artikel 34 van Verordening (EU) 2019/1020 bedoelde informatie- en communicatiesysteem.
```

### eu-cyber-resilience-act-2024-2847 p-25173600543e4876112cfcfc (cited by lk-3a61b2c9-a72c-4bd9-8e61-dc39a7b20000, lk-7b29f3c1-a72c-4bd9-8e61-dc39a7b20003)

```text
7.
Elke lidstaat stelt regels vast betreffende de vraag of en in hoeverre administratieve geldboeten kunnen worden opgelegd aan in die lidstaat gevestigde overheidsinstanties en overheidsorganen.
8.
Afhankelijk van het rechtsstelsel van de lidstaten kunnen de regels voor administratieve geldboeten zodanig worden toegepast dat de boeten worden opgelegd door bevoegde nationale rechtbanken of andere instanties overeenkomstig de bevoegdheden die op nationaal niveau in die lidstaten zijn vastgesteld. De toepassing van zulke regels in die lidstaten heeft een gelijkwaardig effect.
9.
Naargelang van de omstandigheden van elk afzonderlijk geval kunnen administratieve geldboeten worden opgelegd naast eventuele andere corrigerende of beperkende maatregelen die de markttoezichtautoriteiten voor dezelfde inbreuk toepassen.
10.
►C1 In afwijking van de leden 2 tot en met 9 zijn de in die leden bedoelde administratieve geldboeten niet van toepassing op: ◄
a)
fabrikanten die kunnen worden aangemerkt als micro-ondernemingen of kleine ondernemingen met betrekking tot het niet naleven van de in artikel 14, lid 2, punt a), of artikel 14, lid 4, punt a), bedoelde termijn;
b)
inbreuken op deze verordening door opensourcesoftwarestewards.
```

### eu-cyber-resilience-act-2024-2847 p-9f6b8f2c9684b025505a16cb (context by lk-3a61b2c9-a72c-4bd9-8e61-dc39a7b20000, lk-7b29f3c1-a72c-4bd9-8e61-dc39a7b20003)

```text
Artikel 65
Representatieve vorderingen
Richtlijn (EU) 2020/1828 is van toepassing op de representatieve vorderingen die worden ingesteld tegen marktdeelnemers wegens inbreuken op bepalingen van deze verordening die de collectieve belangen van consumenten schaden of kunnen schaden.
HOOFDSTUK VIII
OVERGANGS- EN SLOTBEPALINGEN
```

### eu-cyber-resilience-act-2024-2847 p-a64c4fd7451e46c5aa055a30 (cited by lk-7b29f3c1-a72c-4bd9-8e61-dc39a7b20003)

```text
Artikel 24
Verplichtingen van opensourcesoftwarestewards
1.
Opensourcesoftwarestewards voeren een cyberbeveiligingsbeleid in en documenteren dat op een verifieerbare manier om de ontwikkeling van een veilig product met digitale elementen en een effectieve aanpak van kwetsbaarheden door de ontwikkelaars van dat product te bevorderen. Dat beleid bevordert ook de vrijwillige melding van kwetsbaarheden zoals bepaald in artikel 15 door de ontwikkelaars van dat product en houdt rekening met de specifieke aard van de opensourcesoftwaresteward en de juridische en organisatorische regelingen waaraan die is onderworpen. Dat beleid omvat met name aspecten die verband houden met het documenteren, aanpakken en verhelpen van kwetsbaarheden en bevordert de uitwisseling van informatie over ontdekte kwetsbaarheden binnen de opensourcegemeenschap.
2.
Opensourcesoftwarestewards werken op verzoek van markttoezichtautoriteiten met hen samen om de cyberbeveiligingsrisico’s van producten met digitale elementen die als vrije en opensourcesoftware worden aangemerkt, te beperken.
Op een met redenen omkleed verzoek van een markttoezichtautoriteit verstrekken opensourcesoftwarestewards die autoriteit, in een taal die die autoriteit gemakkelijk kan begrijpen, de in lid 1 bedoelde documentatie op papier of in elektronische vorm.
3.
De verplichtingen van artikel 14, lid 1, zijn van toepassing op opensourcesoftwarestewards voor zover zij betrokken zijn bij de ontwikkeling van de producten met digitale elementen. De verplichtingen van artikel 14, leden 3 en 8, zijn van toepassing op opensourcesoftwarestewards voor zover ernstige incidenten die gevolgen hebben voor de beveiliging van producten met digitale elementen van invloed zijn op de netwerk- en informatiesystemen die door de opensourcesoftwarestewards voor de ontwikkeling van dergelijke producten worden geleverd.
```

### eu-cyber-resilience-act-2024-2847 p-de99a811566a62f4972ad1f4 (context by lk-7b29f3c1-a72c-4bd9-8e61-dc39a7b20003)

```text
Artikel 25
Beveiligingsattestatie van vrije en opensourcesoftware
Om de naleving van de in artikel 13, lid 5, vastgestelde passendezorgvuldigheidsverplichting te vergemakkelijken, met name ten aanzien van fabrikanten die vrije en opensourcesoftwarecomponenten in hun producten met digitale elementen integreren, is de Commissie bevoegd om overeenkomstig artikel 61 gedelegeerde handelingen vast te stellen teneinde deze verordening aan te vullen door vrijwillige beveiligingsattestatieprogramma’s vast te stellen die ontwikkelaars of gebruikers van producten met digitale elementen die als vrije en opensourcesoftware aangemerkt worden, alsook andere derden in staat stellen de conformiteit van dergelijke producten met alle of bepaalde essentiële cyberbeveiligingsvereisten of andere in deze verordening vastgestelde verplichtingen te beoordelen.
```

### eu-cyber-resilience-act-2024-2847 p-513dc82e2ef930f3c6265a15 (context by lk-9f3c21a7-c48a-49e1-8d72-b7c1a6e20002)

```text
f)
indien het product met digitale elementen bestemd is om te worden geïntegreerd in andere producten met digitale elementen, de informatie die de integrator nodig heeft om te voldoen aan de essentiële cyberbeveiligingsvereisten van bijlage I en de documentatievereisten van bijlage VII.
9.
indien de fabrikant besluit de softwarestuklijst ter beschikking te stellen van de gebruiker, informatie over waar de softwarestuklijst kan worden geraadpleegd.
BIJLAGE III
BELANGRIJKE PRODUCTEN MET DIGITALE ELEMENTEN
Klasse I
1. software en hardware voor identiteitsbeheersystemen en voor het beheer van geprivilegieerde toegang, met inbegrip van lezers voor authenticatie en toegangscontrole, waaronder biometrische lezers
2. op zichzelf staande en ingebedde browsers
3. wachtwoordbeheer
4. software die kwaadaardige software opzoekt, verwijdert of in quarantaine plaatst
5. producten met digitale elementen met de functie van virtueel particulier netwerk (VPN)
6. netwerkbeheersystemen
7. Security information and event management-systemen (SIEM) (beveiligingsinformatie en evenementenbeheer)
8. bootmanagement
9. publiekesleutelinfrastructuur en software voor de afgifte van digitale certificaten
10. fysieke en virtuele netwerkinterfaces
11. besturingssystemen
12. routers, modems bestemd voor verbinding met het internet, en netwerkswitches
13. microprocessoren met beveiligingsgerelateerde functies
```

### eu-cyber-resilience-act-2024-2847 p-429321872cd9df13cd0e37d3 (context by lk-a67c4e92-c48a-49e1-8d72-b7c1a6e20005)

```text
Artikel 20
Verplichtingen van distributeurs
1.
Distributeurs die een product met digitale elementen op de markt aanbieden, betrachten de nodige zorgvuldigheid in verband met de vereisten van deze verordening.
2.
Alvorens een product met digitale elementen op de markt aan te bieden, gaan distributeurs na of:
a)
het product met digitale elementen is voorzien van de CE-markering;
b)
de fabrikant en de importeur hebben voldaan aan de verplichtingen van artikel 13, leden 15, 16, 18, 19 en 20, en artikel 19, lid 4, en alle nodige documenten hebben verstrekt aan de distributeur.
3.
Wanneer een distributeur, op grond van informatie in zijn bezit, van mening is of redenen heeft om aan te nemen dat een product met digitale elementen of de door de fabrikant ingestelde processen niet in overeenstemming zijn met de essentiële cyberbeveiligingsvereisten van bijlage I, mag de distributeur het product met digitale elementen niet op de markt aanbieden voordat dat product of de door de fabrikant ingestelde processen in overeenstemming zijn gebracht met deze verordening. Bovendien brengt de distributeur, indien het product met digitale elementen een significant cyberbeveiligingsrisico inhoudt, de fabrikant en de markttoezichtautoriteiten daarvan zonder onnodige vertraging op de hoogte.
4.
Distributeurs die, op grond van informatie in hun bezit, weten of redenen hebben om aan te nemen dat een door hen op de markt aangeboden product met digitale elementen of de door de fabrikant ingestelde processen niet in overeenstemming is/zijn met deze verordening, zorgen ervoor dat de nodige corrigerende maatregelen worden genomen om het product met digitale elementen of de door de fabrikant ingestelde processen in overeenstemming te brengen, of om het product zo nodig uit de handel te nemen of terug te roepen.
Wanneer distributeurs kennis krijgen van een kwetsbaarheid in het product met digitale elementen, stellen zij de fabrikant zonder onnodige vertraging in kennis van die kwetsbaarheid. Bovendien brengen distributeurs, indien het product met digitale elementen een significant cyberbeveiligingsrisico inhoudt, de markttoezichtautoriteiten van de lidstaten waar zij het product met digitale elementen op de markt hebben aangeboden daarvan onmiddellijk op de hoogte, waarbij zij in het bijzonder de non-conformiteit en alle genomen corrigerende maatregelen uitvoerig beschrijven.
5.
Distributeurs verstrekken op een met redenen omkleed verzoek van een markttoezichtautoriteit aan die autoriteit alle benodigde informatie en documentatie, schriftelijk of in elektronische vorm, om de conformiteit van het product met digitale elementen en van de processen die de fabrikant heeft ingesteld met deze verordening aan te tonen, in een voor die autoriteit gemakkelijk te begrijpen taal. Op verzoek van die autoriteit verlenen zij medewerking aan alle maatregelen die zijn genomen om de cyberbeveiligingsrisico’s van een product met digitale elementen dat zij op de markt hebben aangeboden, weg te nemen.
6.
Wanneer de distributeur van een product met digitale elementen, op grond van informatie in zijn bezit, er kennis van neemt dat de fabrikant van dat product zijn activiteiten heeft stopgezet en daardoor niet in staat is aan de verplichtingen van deze verordening te voldoen, stelt de distributeur de betrokken markttoezichtautoriteiten zonder onnodige vertraging in kennis van die situatie, alsook, met alle beschikbare middelen en voor zover mogelijk, de gebruikers van de producten met digitale elementen die in de handel zijn gebracht.
```

