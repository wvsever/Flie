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
  "seconds": 12.1,
  "detail": "run by the remote factory executor at a6e52ca9f271bd012e63cb070922e967ca7250ec"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.9,
  "detail": "run by the remote factory executor at a6e52ca9f271bd012e63cb070922e967ca7250ec"
 }
]
```

## lk-03ab801d-b19c-4c57-b16f-81208327df37

- inputSha256: `ef3f1bf46dac172d59fbfda21fa808dbed615122f091fde0da409fe35e1e9ece`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-beeea5eba69581b7c5cfa682 (context), eu-construction-products-regulation-2024-3110/p-320a8505a42e5bb00e5bee08 (cited), eu-construction-products-regulation-2024-3110/p-2cec8bf166c51c191bf282e8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-03ab801d-b19c-4c57-b16f-81208327df37","kind":"deadline","title":"CPR Article 5(8): activation of mandatory harmonised performance standard","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-320a8505a42e5bb00e5bee08","quote":"8. Wanneer een geharmoniseerde norm in overeenstemming is met de toepasselijke wettelijke eisen en voldoet aan de eisen waaraan moet worden voldaan met betrekking tot de in het normalisatieverzoek vastgestelde basisbeginselen en referentiepunten, alsook met betrekking tot de essentiële kenmerken die moeten worden bestreken in het licht van de fundamentele eisen voor bouwwerken, stelt de Commissie onverwijld een uitvoeringshandeling vast waarbij die norm verplicht wordt gesteld. Een jaar na die vaststelling wordt de geharmoniseerde prestatienorm verplicht voor de toepassing van deze verordening, tenzij in de uitvoeringshandeling een latere toepassingsdatum is vastgesteld. Een latere toepassingsdatum wordt alleen vastgesteld in uitzonderlijke gevallen en het gebruik ervan wordt naar behoren met redenen omkleed. Een geharmoniseerde prestatienorm kan vrijwillig worden toegepast vanaf de datum van vaststelling van de uitvoeringshandeling."}],"actor":{"text":"Commission; economic operator assessing applicable product requirements","evidenceIds":["e1"]},"action":{"text":"Distinguish adoption of the implementing act from the date the harmonised performance standard becomes mandatory.","evidenceIds":["e1"]},"timing":[{"text":"Normally one year after adoption; a later date is possible in justified exceptional cases. Voluntary use from adoption.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-b9cbda1ceed651839f59458d4f602379. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-33a8d6ac-8a09-4e16-a1fc-89a8deac9d3e

- inputSha256: `b4b6a472201eba899a4ce7a4048381d1b04d66adc5bc1eb7a5e2ca3d2e646bfc`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-9f2e520caaf4f4752866a3d3 (context), eu-construction-products-regulation-2024-3110/p-32ffde030c717707203b6f99 (cited), eu-construction-products-regulation-2024-3110/p-bdda08d5f4ea468f5408a29f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-33a8d6ac-8a09-4e16-a1fc-89a8deac9d3e","kind":"exception","title":"CPR Article 76: exemption from digital product passport","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-32ffde030c717707203b6f99","quote":"Producten waarvoor de vrijstelling van artikel 14 geldt, zijn eveneens vrijgesteld van de verplichting om een digitaal productpaspoort aan te bieden."}],"actor":{"text":"Economic operator supplying exempt products","evidenceIds":["e1"]},"action":{"text":"No obligation to offer a digital product passport for products covered by Article 14 exemption.","evidenceIds":["e1"]},"conditions":[{"text":"Article 14 exemption applies.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.","Verify Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates before applying requirements. A contractor is not automatically an economic operator subject to every manufacturer duty. No verified product-specific effective period or executable rule."]}
```

## lk-4c216ce8-4270-4ee1-bb88-6ee35e871197

- inputSha256: `9c3c9ea35744ebc14fab93f665770294f121f0f9bef5e498df96c2850312a209`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-b7b42960d84f0e265c4c0031 (context), eu-construction-products-regulation-2024-3110/p-d280928a2a8c580ab0ff56da (cited), eu-construction-products-regulation-2024-3110/p-6c6e992fbe69df93d9286223 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4c216ce8-4270-4ee1-bb88-6ee35e871197","kind":"definition","title":"CPR Article 3(4–5): making available versus placing on the market","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d280928a2a8c580ab0ff56da","quote":"“op de markt aanbieden”: het in het kader van een handelsactiviteit, al dan niet tegen betaling, verstrekken van een product met het oog op distributie of gebruik op de markt van de Unie, ongeacht of dat in het kader van het verlenen van een dienst plaatsvindt;"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d280928a2a8c580ab0ff56da","quote":"“in de handel brengen”: het voor het eerst in de Unie op de markt aanbieden van een product of het voor het eerst op de Uniemarkt aanbieden van een gebruikt product na de de-installatie ervan;"}],"actor":{"text":"Economic operator or applicability assessor","evidenceIds":["e1","e2"]},"action":{"text":"Distinguish commercial supply for EU distribution or use, with or without payment and including service provision, from first making available in the EU or first making a used product available after de-installation.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-b9cbda1ceed651839f59458d4f602379. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-4d88afc6-dd18-4f85-956e-be5ec975f801

- inputSha256: `fa6212644939fd81b332bb71f8c03dd72ea84c67438611bda2cd1ac3ece7d945`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-df86c8be1c0617688f7b6363 (context), eu-construction-products-regulation-2024-3110/p-6e9deff50296db605ec5fcbf (cited), eu-construction-products-regulation-2024-3110/p-162dbb1e3f90e1631d43bc9f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4d88afc6-dd18-4f85-956e-be5ec975f801","kind":"deadline","title":"CPR Article 72(3): free contact point response","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-6e9deff50296db605ec5fcbf","quote":"3. De productcontactpunten voor de bouw verstrekken informatie binnen 15 werkdagen na ontvangst van een verzoek uit hoofde van lid 2, en brengen daarvoor geen vergoeding in rekening."}],"actor":{"text":"Construction product contact point","evidenceIds":["e1"]},"action":{"text":"Provide requested information free of charge.","evidenceIds":["e1"]},"timing":[{"text":"Within 15 working days of receipt of an Article 72(2) request.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-534f28e4-cfb4-458f-8aa4-73195ae1b2ce

- inputSha256: `23261b4bc9ebd35a632ebab7412359aab00e9f55fb84ee0790f51802bb6e6fbc`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-df86c8be1c0617688f7b6363 (context), eu-construction-products-regulation-2024-3110/p-6e9deff50296db605ec5fcbf (cited), eu-construction-products-regulation-2024-3110/p-162dbb1e3f90e1631d43bc9f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-534f28e4-cfb4-458f-8aa4-73195ae1b2ce","kind":"obligation","title":"CPR Article 72(2): product contact point information","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-6e9deff50296db605ec5fcbf","quote":"2. Productcontactpunten voor de bouw verstrekken op verzoek van een marktdeelnemer of een bevoegde nationale autoriteit van een andere lidstaat alle nuttige informatie over producten, zoals:"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-6e9deff50296db605ec5fcbf","quote":"elektronische kopieën van of online toegang tot de nationale technische voorschriften en nationale administratieve procedures die van toepassing zijn op producten op het grondgebied waar de productcontactpunten voor de bouw zijn gevestigd;"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-6e9deff50296db605ec5fcbf","quote":"informatie over de vraag of voor die producten uit hoofde van het nationale recht een voorafgaande machtiging vereist is;"},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-6e9deff50296db605ec5fcbf","quote":"regels die van toepassing zijn op de verwerking, assemblage of installatie van producten."}],"actor":{"text":"Construction product contact point","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"On request, provide applicable national product technical and administrative requirements, prior authorisation information and processing, assembly or installation rules.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Request from an economic operator or competent national authority of another Member State.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-83126eb8-44c5-44fd-86db-1dc66cedc8de

- inputSha256: `67fcaa1d199db7a15949cc353cb22be886adcb6dfe2ba0043849111b715f31e3`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-4bb58ce0888079b5b737c8d2 (context), eu-construction-products-regulation-2024-3110/p-37b0cf6fc8ce2140bab2dd5e (cited), eu-construction-products-regulation-2024-3110/p-b850d9f0523de12e89b66034 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-83126eb8-44c5-44fd-86db-1dc66cedc8de","kind":"obligation","title":"CPR Article 65(3): Union-wide corrective measures","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-37b0cf6fc8ce2140bab2dd5e","quote":"3. De marktdeelnemer zorgt ervoor dat alle passende corrigerende maatregelen worden genomen met betrekking tot alle betrokken producten die de marktdeelnemer in de Unie op de markt heeft aangeboden."}],"actor":{"text":"Economic operator","evidenceIds":["e1"]},"action":{"text":"Ensure appropriate corrective measures are taken for all affected products the operator made available in the Union.","evidenceIds":["e1"]},"conditions":[{"text":"Within Article 65 non-conformity procedure.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-891cfb40-5a92-49f9-ae0c-000000000003

- inputSha256: `2249505df8ef297bf6fd2427a2c1f29872db366c2bdb942bc1af255858aa6149`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-2f52af77e53fa61cfd3e430d (context), eu-construction-products-regulation-2024-3110/p-37d727bb2e8ceb1b03a25814 (cited), eu-construction-products-regulation-2024-3110/p-041fd1d1da491d4bfe3b55a1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-891cfb40-5a92-49f9-ae0c-000000000003","kind":"deadline","title":"CPR Article 87(3,5): crisis performance declaration cut-off","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-37d727bb2e8ceb1b03a25814","quote":"3. De in lid 1 van dit artikel bedoelde uitvoeringshandelingen worden vastgesteld volgens de in artikel 90, lid 3, bedoelde onderzoeksprocedure en zijn van toepassing tot de laatste dag van de periode waarin de noodfase voor de interne markt geactiveerd is, tenzij die uitvoeringshandelingen worden gewijzigd of ingetrokken overeenkomstig lid 7 van dit artikel."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-37d727bb2e8ceb1b03a25814","quote":"5. Onverminderd de artikelen 13 en 15 kunnen de methoden en criteria die zijn voorzien in de in lid 1 van dit artikel bedoelde normen of gemeenschappelijke specificaties geheel of gedeeltelijk worden gebruikt voor het beoordelen en aangeven van de prestaties van de onder die normen of gemeenschappelijke specificaties vallende bouwproducten met betrekking tot hun essentiële kenmerken. Vanaf de dag na het verstrijken of deactiveren van de noodfase voor de interne markt is het niet langer mogelijk om prestatie- en conformiteitsverklaringen op basis van de normen of de gemeenschappelijke specificaties als bedoeld in de in lid 1 van dit artikel bedoelde uitvoeringshandeling, op te stellen."}],"actor":{"text":"Manufacturer using crisis standards or common specifications","evidenceIds":["e1","e2"]},"action":{"text":"Do not draw up new declarations on the basis of the crisis implementing act after the emergency phase expires or is deactivated.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Only where a relevant Article 87 implementing act applies; check whether it has been amended or repealed.","evidenceIds":["e1","e2"]}],"timing":[{"text":"From the day after expiry or deactivation of the internal market emergency phase.","evidenceIds":["e1","e2"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Annexes I, IV, V and VI are not Article 96 despite inherited navigation labels. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-891cfb40-5a92-49f9-ae0c-000000000004

- inputSha256: `ed8b25a0de93ec606c5ac6985ba85e8d92fe8331e3751ea288a2820d7e62f404`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-2f52af77e53fa61cfd3e430d (context), eu-construction-products-regulation-2024-3110/p-37d727bb2e8ceb1b03a25814 (cited), eu-construction-products-regulation-2024-3110/p-041fd1d1da491d4bfe3b55a1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-891cfb40-5a92-49f9-ae0c-000000000004","kind":"exception","title":"CPR Article 87(6): continuity of crisis declarations","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-37d727bb2e8ceb1b03a25814","quote":"6. In afwijking van artikel 85, lid 3, blijven de prestatie- en conformiteitsverklaringen voor bouwproducten die in overeenstemming met die normen of gemeenschappelijke specificaties in de handel zijn gebracht geldig na het verstrijken of de intrekking van een op grond van lid 3 van dit artikel vastgestelde uitvoeringshandeling en na het verstrijken of de deactivering van de noodfase voor de interne markt, tenzij er voldoende reden is om aan te nemen dat bouwproducten die onder de in lid 1 van dit artikel bedoelde normen of gemeenschappelijke specificaties vallen een risico vormen voor de gezondheid of veiligheid van mensen of er niet in slagen de aangegeven prestaties te halen."}],"actor":{"text":"Manufacturer or product compliance assessor","evidenceIds":["e1"]},"action":{"text":"Recognise continued validity of declarations for products placed on the market in accordance with the crisis standards or common specifications after the act and emergency phase end.","evidenceIds":["e1"]},"conditions":[{"text":"Unless sufficient reason exists to believe that products pose a human health or safety risk or fail to achieve declared performance.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Annexes I, IV, V and VI are not Article 96 despite inherited navigation labels. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-db3482ba-b1a3-4f1b-a984-85c2dd4dd723

- inputSha256: `6d8c0c542dd024aa3211d3a8efa36a2ca6c25a8b0371fde1f7a37ec878bc8d9c`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-ca0b2b5c209728695bbf2364 (context), eu-construction-products-regulation-2024-3110/p-418f9e14c191e83b8c4fbe7b (cited), eu-construction-products-regulation-2024-3110/p-a45c6a694aaa9c18704fec33 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-db3482ba-b1a3-4f1b-a984-85c2dd4dd723","kind":"deadline","title":"CPR Article 75(2)(i): passport system accessibility and availability","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-418f9e14c191e83b8c4fbe7b","quote":"zorgt ervoor dat het systeem toegankelijk is gedurende een periode van 25 jaar nadat het laatste product dat overeenkomt met het producttype in de handel is gebracht, en dat de marktdeelnemer het digitale productpaspoort ten minste 10 jaar beschikbaar stelt, zonder, in het geval van een langere periode, onevenredige kosten en lasten voor de marktdeelnemers te creëren;"}],"actor":{"text":"Commission when specifying the construction passport system; economic operator for passport availability","evidenceIds":["e1"]},"action":{"text":"Distinguish required system accessibility from the minimum economic-operator passport availability period.","evidenceIds":["e1"]},"conditions":[{"text":"System requirements are to be specified through the Article 75 delegated act; do not treat as an already operative universal retention rule.","evidenceIds":["e1"]}],"timing":[{"text":"System accessibility for 25 years after last product corresponding to the product type is placed on the market; operator passport availability at least 10 years.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-f8a39f8e-9f2d-4836-b58a-0052140d573c

- inputSha256: `1d7957375ea051640ec5f27bb7789111d9169d30578d3cdf1326614d5f23f1ce`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-4676111a529899e1412e58ea (context), eu-construction-products-regulation-2024-3110/p-72d6e65c487b00ab20cc3034 (cited), eu-construction-products-regulation-2024-3110/p-9c3f5c07c3631fd46730dc3a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f8a39f8e-9f2d-4836-b58a-0052140d573c","kind":"obligation","title":"CPR Article 61(2): certification of bespoke assessment alternative","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-72d6e65c487b00ab20cc3034","quote":"2. Indien het toepasselijke beoordelings- en verificatiesysteem een prestatiebeoordeling door een aangemelde instantie zoals bedoeld in bijlage IX omvat, beoordeelt en certificeert een aangemelde instantie of TBI, in plaats van de prestaties van het product te beoordelen zoals beschreven in bijlage IX, of de in lid 1 van dit artikel bedoelde verplichtingen correct zijn nagekomen."}],"actor":{"text":"Notified body or technical assessment body","evidenceIds":["e1"]},"action":{"text":"Assess and certify correct fulfilment of Article 61(1) obligations instead of assessing product performance under Annex IX.","evidenceIds":["e1"]},"conditions":[{"text":"Applicable assessment and verification system includes notified-body performance assessment.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-construction-products-regulation-2024-3110 p-beeea5eba69581b7c5cfa682 (context by lk-03ab801d-b19c-4c57-b16f-81208327df37)

```text
Artikel 4
Werkplan en voorbereidende fase voor de ontwikkeling van geharmoniseerde technische specificaties
1. De Commissie wordt ondersteund door een deskundigengroep (de “deskundigengroep voor het acquis bouwproductenverordening”). De deskundigengroep voor het acquis bouwproductenverordening bestaat op zijn minst uit door de lidstaten aangewezen deskundigen en vertegenwoordigers van Europese normalisatieorganisaties en van relevante Europese organisaties van belanghebbenden die financiering van de Unie ontvangen uit hoofde van Verordening (EU) nr. 1025/2012. De deskundigengroep voor het acquis bouwproductenverordening ondersteunt de Commissie bij de verwerking van verzoeken van de lidstaten om harmonisatie op Unieniveau door middel van geharmoniseerde technische specificaties. De deskundigengroep voor het acquis bouwproductenverordening staat de Commissie met name bij bij het opstellen en bijwerken van een werkplan voor de ontwikkeling van geharmoniseerde technische specificaties, bij het voorbereiden van de technische inhoud van geharmoniseerde technische specificaties, bij het nemen van besluiten over de noodzaak om procedures in te leiden met betrekking tot geharmoniseerde technische specificaties die tekortkomingen vertonen, niet beschikbaar zijn of niet geschikt zijn om onmiddellijke regelgevingsbehoeften te dekken, en bij het bepalen van de opname van gebruikte producten in geharmoniseerde technische specificaties.
2. Na raadpleging van de deskundigengroep voor het acquis bouwproductenverordening stelt de Commissie een werkplan op voor de ontwikkeling van geharmoniseerde technische specificaties voor de in bijlage VII vermelde productfamilies, met inbegrip van productvereisten alsook algemene productinformatie, gebruiksaanwijzingen en veiligheidsinformatie, voor ten minste de volgende periode van drie jaar. Voor de bepaling van de prioriteiten van het werkplan maakt de Commissie gebruik van een transparante en evenwichtige methode, die samen met het werkplan wordt bekendgemaakt. Die methode weerspiegelt ten minste de regelgevingsbehoeften van de lidstaten, de veiligheidskwesties in verband met bouwwerken en -producten en de doelstellingen van de Unie op het gebied van klimaat en circulaire economie.
De Commissie maakt het eerste werkplan uiterlijk op 8 januari 2026 bekend.
De Commissie vernieuwt en actualiseert het werkplan ten minste om de drie jaar. Zij maakt het werkplan voor de volgende periode van drie jaar, een jaar voordat het actuele werkplan afloopt, bekend.
De Commissie informeert het Europees Parlement en de lidstaten jaarlijks over de bij de uitvoering van het werkplan geboekte vooruitgang.
Indien de Commissie van mening is dat zij de in het werkplan bepaalde doelstellingen niet kan verwezenlijken, past zij het werkplan zonder onnodige vertraging dienovereenkomstig aan en brengt zij het Europees Parlement en de lidstaten op de hoogte van de redenen daarvoor.
3. Op basis van het uit hoofde van lid 2 vastgestelde werkplan delen de lidstaten de Commissie en de deskundigengroep voor het acquis bouwproductenverordening de essentiële kenmerken mee die zij voor een productfamilie of -categorie vereisen, met de beoordelingsmethoden, drempelniveaus of prestatieklassen, alsook de productvereisten, die zij noodzakelijk achten.
Wanneer de lidstaten hun regelgevingsbehoeften op grond van de eerste alinea meedelen aan de Commissie, neemt de Commissie die op of geeft zij de redenen op waarom dat niet mogelijk is.
4. Op basis van de in bijlage I vermelde fundamentele eisen voor bouwwerken en rekening houdend met de regelgevingsbehoeften die de lidstaten overeenkomstig lid 3 van dit artikel hebben meegedeeld, alsook met de veiligheids-, milieu-, circulariteits- en klimaatdoelstellingen van de Unie, stelt de Commissie, met de steun van de deskundigengroep voor het acquis bouwproductenverordening, vast welke technische aspecten nodig zijn om normalisatieverzoeken op te stellen, met inbegrip van de relevante essentiële kenmerken. Die essentiële kenmerken en de in bijlage II opgenomen lijst van vooraf bepaalde essentiële milieukenmerken vormen de basis voor de opstelling van de in artikel 5, lid 2, bedoelde normalisatieverzoeken en de in artikel 6, lid 1, bedoelde uitvoeringshandelingen.
5. De Commissie zorgt ervoor dat essentiële kenmerken onder geharmoniseerde technische specificaties vallen, voor zover de ontwikkeling van dergelijke specificaties in technisch en economisch opzicht evenredig is.
6. De Commissie stelt, met de steun van de deskundigengroep voor het acquis bouwproductenverordening, de in artikel 7 bedoelde productvereisten en andere geharmoniseerde technische specificaties vast en bepaalt of gebruikte producten onder een normalisatieverzoek of een geharmoniseerde technische specificatie moeten vallen of daarvan moeten worden uitgesloten. De deskundigengroep voor het acquis bouwproductenverordening wordt met spoed geraadpleegd over kennisgevingen van de lidstaten die overeenkomstig artikel 11, lid 5, zijn gedaan.
7. De Commissie is bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen tot wijziging van:
a)
de lijst van vooraf bepaalde essentiële milieukenmerken in bijlage II om die aan te passen aan de technische vooruitgang en nieuwe milieurisico’s en om te voldoen aan de prioriteiten die op grond van lid 2 van dit artikel zijn vastgesteld op basis van de regelgevingsbehoeften van de lidstaten;
b)
de in bijlage VII vermelde productfamilies, om die aan te passen aan de technische vooruitgang en aan de regelgevingsbehoeften van de lidstaten.
```

### eu-construction-products-regulation-2024-3110 p-320a8505a42e5bb00e5bee08 (cited by lk-03ab801d-b19c-4c57-b16f-81208327df37)

```text
Artikel 5
Geharmoniseerde normen tot vaststelling van essentiële kenmerken met betrekking tot prestaties
1. De methoden en criteria voor de beoordeling van de prestaties van een product met betrekking tot de essentiële kenmerken ervan worden vastgelegd in geharmoniseerde normen die verplicht worden gesteld door middel van de in lid 8 bedoelde uitvoeringshandelingen (“geharmoniseerde prestatienormen”). Geharmoniseerde prestatienormen voorzien indien passend en zonder de nauwkeurigheid, betrouwbaarheid en bestendigheid van de testresultaten in het gedrang te brengen, in methoden om de prestaties van de producten met betrekking tot hun essentiële kenmerken te beoordelen die minder belastend zijn dan tests.
2. De Commissie verzoekt overeenkomstig artikel 10 van Verordening (EU) nr. 1025/2012 een of meer Europese normalisatieorganisaties om geharmoniseerde normen op te stellen waarin voor een of meer productfamilies of voor een of meer productcategorieën binnen een familie de essentiële kenmerken en de beoordelingsmethoden ervan worden vastgelegd. In het normalisatieverzoek worden de basisbeginselen en referentiepunten voor de vaststelling van die essentiële kenmerken en de beoordelingsmethoden ervan vastgesteld. In het normalisatieverzoek wordt uitdrukkelijk vermeld of het gebruikte producten omvat dan wel die van het toepassingsgebied van het verzoek uitsluit.
3. In het kader van de in lid 2 van dit artikel bedoelde normalisatieverzoeken kan de Commissie de Europese normalisatieorganisaties ook verzoeken de technische details te verstrekken die nodig zijn voor de uitvoering van het beoordelings- en verificatiesysteem dat overeenkomstig de in artikel 10, lid 2, bedoelde gedelegeerde handelingen moet worden toegepast.
4. De in lid 2 bedoelde normalisatieverzoeken kunnen een verzoek omvatten om een of meer van de volgende elementen voor te stellen:
a)
vrijwillige of verplichte drempelniveaus met betrekking tot de essentiële kenmerken;
b)
prestatieklassen met betrekking tot de essentiële kenmerken;
c)
de essentiële kenmerken die altijd door de fabrikanten moeten worden opgegeven.
In die normalisatieverzoeken worden de basisbeginselen en referentiepunten voor de vaststelling van de gevraagde elementen vermeld.
5. Wanneer de Commissie bij haar normalisatieverzoek een verzoek om een voorstel overeenkomstig lid 4 van dit artikel heeft gevoegd, is zij bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen om deze verordening aan te vullen door voor de productfamilies of productcategorieën en voor de elementen waarop dat verzoek betrekking heeft, de in lid 4, eerste alinea, van dit artikel bedoelde elementen te bepalen.
Na raadpleging van de deskundigengroep voor het acquis bouwproductenverordening kan de Commissie van de voorstellen van de Europese normalisatieorganisatie afwijken.
De Commissie is bevoegd om, ongeacht een voorafgaand normalisatieverzoek, maar op advies van de deskundigengroep voor het acquis bouwproductenverordening, overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen om deze verordening aan te vullen door de in lid 4, eerste alinea, van dit artikel genoemde elementen te bepalen met betrekking tot een van de in bijlage X vermelde groepen essentiële kenmerken van horizontale aard.
6. Wanneer op grond van de aard of de technische kenmerken van een product blijkt dat tests onnodig of overbodig zijn, is de Commissie bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen om deze verordening aan te vullen door de voorwaarden vast te stellen waaronder een product geacht wordt aan een bepaald niveau of een bepaald drempelniveau te voldoen of in aanmerking te komen voor een prestatieklasse zonder tests of zonder verdere tests.
7. De Commissie beoordeelt of geharmoniseerde normen in overeenstemming zijn met de desbetreffende normalisatieverzoeken, met deze verordening en met ander Unierecht, met inbegrip van de algemene rechtsbeginselen. De Commissie kan beoordelen of geharmoniseerde normen voldoen aan andere geharmoniseerde normen in het kader van deze verordening of aan andere geharmoniseerde normen waarvan de referentienummers zijn bekendgemaakt in het Publicatieblad van de Europese Unie.
De Commissie voert de in de eerste alinea van dit lid bedoelde beoordeling uit en deelt haar redenen schriftelijk mee aan de betrokken Europese normalisatieorganisatie en aan de deskundigengroep voor het acquis bouwproductenverordening binnen zes maanden nadat de desbetreffende geharmoniseerde norm aan haar is toegezonden. Wanneer de Commissie van oordeel is dat een norm, of een deel daarvan, ontoereikend is, specificeert zij de tekortkomingen. Om de Commissie in staat te stellen binnen die termijn aan die verplichting te voldoen, brengen de Europese normalisatieorganisaties de Commissie regelmatig op de hoogte van de voortgang en de inhoud van het Europese normalisatieproduct overeenkomstig artikel 10, lid 5, van Verordening (EU) nr. 1025/2012.
8. Wanneer een geharmoniseerde norm in overeenstemming is met de toepasselijke wettelijke eisen en voldoet aan de eisen waaraan moet worden voldaan met betrekking tot de in het normalisatieverzoek vastgestelde basisbeginselen en referentiepunten, alsook met betrekking tot de essentiële kenmerken die moeten worden bestreken in het licht van de fundamentele eisen voor bouwwerken, stelt de Commissie onverwijld een uitvoeringshandeling vast waarbij die norm verplicht wordt gesteld. Een jaar na die vaststelling wordt de geharmoniseerde prestatienorm verplicht voor de toepassing van deze verordening, tenzij in de uitvoeringshandeling een latere toepassingsdatum is vastgesteld. Een latere toepassingsdatum wordt alleen vastgesteld in uitzonderlijke gevallen en het gebruik ervan wordt naar behoren met redenen omkleed. Een geharmoniseerde prestatienorm kan vrijwillig worden toegepast vanaf de datum van vaststelling van de uitvoeringshandeling.
```

### eu-construction-products-regulation-2024-3110 p-2cec8bf166c51c191bf282e8 (context by lk-03ab801d-b19c-4c57-b16f-81208327df37)

```text
Wanneer de Commissie een geharmoniseerde norm of een deel daarvan onbevredigend acht, kan zij een uitvoeringshandeling vaststellen waarbij die geharmoniseerde norm verplicht wordt gesteld met beperkingen.
De in de eerste en tweede alinea bedoelde uitvoeringshandelingen worden vastgesteld volgens de in artikel 90, lid 2, bedoelde raadplegingsprocedure.
Indien het niet mogelijk is een geharmoniseerde norm met beperkingen verplicht te stellen, kan de Commissie een uitvoeringshandeling vaststellen overeenkomstig artikel 6.
9. Wanneer een lidstaat, het Europees Parlement of de Commissie, de laatste met de steun van de deskundigengroep voor het acquis bouwproductenverordening, van oordeel is dat een geharmoniseerde prestatienorm niet volledig voldoet aan de toepasselijke wettelijke eisen of de eisen waaraan moet worden voldaan met betrekking tot de essentiële kenmerken die moeten worden bestreken in het licht van de fundamentele eisen voor bouwwerken, is de procedure voor formele bezwaren tegen geharmoniseerde normen van artikel 11 van Verordening (EU) nr. 1025/2012 van toepassing.
10. De Commissie is bevoegd om overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen om bijlage X te wijzigen door aanvullende groepen essentiële kenmerken van horizontale aard toe te voegen.
```

### eu-construction-products-regulation-2024-3110 p-9f2e520caaf4f4752866a3d3 (context by lk-33a8d6ac-8a09-4e16-a1fc-89a8deac9d3e)

```text
b)
is verbonden met een of meer gegevensdragers;
c)
is elektronisch toegankelijk via de weergegeven gegevensdrager, overeenkomstig artikel 18, lid 2, punt g);
d)
stemt overeen met het producttype en de unieke identificatiecode daarvan zoals bedoeld in artikel 22, lid 5;
e)
is kosteloos toegankelijk voor alle marktdeelnemers, klanten, gebruikers en autoriteiten via de gegevensdrager;
f)
biedt verschillende niveaus van toegang tot het systeem van digitale productpaspoorten voor de bouw;
g)
stelt actoren die in het systeem van digitale productpaspoorten voor de bouw beschreven zijn, in staat om de informatie in het digitale productpaspoort in te voeren of bij te werken;
h)
is toegankelijk gedurende een bepaalde periode nadat het laatste product dat overeenkomt met het producttype in de handel is gebracht.
3. Met de in lid 2 bedoelde voorwaarden:
a)
wordt ervoor gezorgd dat actoren in de waardeketen gemakkelijk toegang hebben tot de productinformatie die voor hen van belang is en dat ze die informatie begrijpen;
b)
wordt de verificatie van de productconformiteit door de bevoegde nationale autoriteiten vergemakkelijkt, en
c)
```

### eu-construction-products-regulation-2024-3110 p-32ffde030c717707203b6f99 (cited by lk-33a8d6ac-8a09-4e16-a1fc-89a8deac9d3e)

```text
wordt de traceerbaarheid van producten in de waardeketen verbeterd.
4. Producten waarvoor de vrijstelling van artikel 14 geldt, zijn eveneens vrijgesteld van de verplichting om een digitaal productpaspoort aan te bieden.
```

### eu-construction-products-regulation-2024-3110 p-bdda08d5f4ea468f5408a29f (context by lk-33a8d6ac-8a09-4e16-a1fc-89a8deac9d3e)

```text
Artikel 77
Algemene vereisten voor het digitale productpaspoort
1. Een digitaal productpaspoort voldoet aan de volgende voorwaarden:
a)
het is via een of meer gegevensdragers verbonden met een permanente unieke identificatiecode van het producttype;
b)
de gegevensdrager wordt aangebracht overeenkomstig artikel 18, lid 2, punt g);
c)
de gegevensdrager voldoet aan de eisen van artikel 79, lid 1;
d)
alle informatie in het digitale productpaspoort is gebaseerd op open normen die in een interoperabel formaat zijn ontwikkeld en is, waar passend, machineleesbaar, gestructureerd, doorzoekbaar en overdraagbaar via een open interoperabel gegevensuitwisselingsnetwerk zonder afhankelijkheid van één aanbieder, in overeenstemming met de essentiële vereisten van artikel 78; documenten die samen met de in artikel 76, lid 2, punt a), i), bedoelde prestatie- en conformiteitsverklaring en de in artikel 76, lid 2, punt a), iii), bedoelde technische documentatie worden verstrekt, worden van die verplichting vrijgesteld indien dat om technische redenen gerechtvaardigd is;
e)
persoonsgegevens met betrekking tot de eindgebruiker van het product worden niet in het digitale productpaspoort opgeslagen zonder de uitdrukkelijke toestemming van de eindgebruiker in overeenstemming met artikel 6 van Verordening (EU) 2016/679 van het Europees Parlement en de Raad (30);
f)
de informatie in het digitale productpaspoort bevat een verwijzing naar het in artikel 76, lid 2, punt d), bedoelde producttype;
g)
de toegang tot de informatie in het digitale productpaspoort wordt in overeenstemming met de essentiële vereisten van artikel 78 gereguleerd en de specifieke toegangsrechten worden vastgesteld in overeenstemming met de toegangsniveaus van het systeem van digitale productpaspoorten voor de bouw;
h)
de in artikel 76, lid 2, punt a), i), bedoelde prestatie- en conformiteitsverklaring volgt de overeenkomstig artikel 16, lid 3, afgegeven richtsnoeren.
2. Indien andere Uniewetgeving vereist of toestaat dat er specifieke informatie in het digitale productpaspoort wordt opgenomen, kan die informatie in het digitale productpaspoort worden opgenomen overeenkomstig de in artikel 75, lid 1, bedoelde gedelegeerde handeling.
```

### eu-construction-products-regulation-2024-3110 p-b7b42960d84f0e265c4c0031 (context by lk-4c216ce8-4270-4ee1-bb88-6ee35e871197)

```text
Artikel 2
Toepassingsgebied
1. Deze verordening is van toepassing op bouwproducten, met inbegrip van gebruikte producten, en op:
a)
belangrijke onderdelen van producten; alsook
b)
onderdelen of materialen die bestemd zijn om te worden gebruikt voor onder deze verordening vallende producten, indien de fabrikant van die onderdelen of materialen daarom verzoekt.
2. Deze verordening is niet van toepassing op:
a)
liften die het voorwerp zijn van Richtlijn 2014/33/EU van het Europees Parlement en de Raad (21), roltrappen of componenten daarvan;
b)
vereisten of prestatiebeoordeling die onder Richtlijn (EU) 2020/2184 van het Europees Parlement en de Raad (22) vallen en die onder de in artikel 11, lid 8, van die richtlijn bedoelde gedelegeerde handelingen van de Commissie vallen.
3. De lidstaten kunnen binnen het toepassingsgebied van deze verordening vallende producten die in de handel worden gebracht in de ultraperifere gebieden van de Unie in de zin van artikel 349 VWEU, vrijstellen van de toepassing van deze verordening. De lidstaten stellen de Commissie en de andere lidstaten in kennis van de nationale wettelijke en bestuursrechtelijke bepalingen waarbij dergelijke vrijstellingen worden verleend. Zij zorgen ervoor dat vrijgestelde producten niet voorzien zijn van de in artikel 17 bedoelde CE-markering. Producten die op basis van die vrijstelling in de handel worden gebracht, worden niet geacht in de Unie in de handel te zijn gebracht in de zin van deze verordening.
```

### eu-construction-products-regulation-2024-3110 p-d280928a2a8c580ab0ff56da (cited by lk-4c216ce8-4270-4ee1-bb88-6ee35e871197)

```text
Artikel 3
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1)
“bouwproduct”: elk gevormd of vormloos fysiek item — met inbegrip van 3D-geprinte producten — dat of een kit die in de handel wordt gebracht, onder meer door levering op de bouwplaats, om blijvend te worden verwerkt in bouwwerken of delen daarvan, met uitzondering van items die eerst in een kit of ander bouwproduct moeten worden geïntegreerd voordat zij blijvend in bouwwerken worden verwerkt;
2)
“product”: een bouwproduct of ander item dat binnen het toepassingsgebied van deze verordening valt, zoals bepaald in artikel 2;
3)
“blijvend”: bedoeld om na voltooiing van het bouw- of renovatieproces deel te blijven uitmaken van het bouwwerk of delen daarvan;
4)
“op de markt aanbieden”: het in het kader van een handelsactiviteit, al dan niet tegen betaling, verstrekken van een product met het oog op distributie of gebruik op de markt van de Unie, ongeacht of dat in het kader van het verlenen van een dienst plaatsvindt;
5)
“in de handel brengen”: het voor het eerst in de Unie op de markt aanbieden van een product of het voor het eerst op de Uniemarkt aanbieden van een gebruikt product na de de-installatie ervan;
6)
“prestaties”: de mate waarin een product bepaalde schaalbare essentiële kenmerken heeft;
7)
“essentiële kenmerken”: de kenmerken van het product die betrekking hebben op de in bijlage I vermelde fundamentele eisen voor bouwwerken, en de kenmerken die zijn opgenomen in de lijst van vooraf bepaalde essentiële milieukenmerken in bijlage II;
8)
“productvereiste”: een kenmerk zoals opgenomen in bijlage III dat een product moet hebben voordat het in de handel kan worden gebracht;
9)
```

### eu-construction-products-regulation-2024-3110 p-6c6e992fbe69df93d9286223 (context by lk-4c216ce8-4270-4ee1-bb88-6ee35e871197)

```text
“marktdeelnemer”: de fabrikant, de gemachtigde, de importeur, de distributeur, de fulfilmentdienstverlener of een andere natuurlijke of rechtspersoon die onder deze verordening valt met betrekking tot de vervaardiging of herproductie van producten, met inbegrip van te hergebruiken producten, of het op de markt aanbieden van die producten, overeenkomstig deze verordening;
10)
“fabrikant”: een fabrikant zoals gedefinieerd in artikel 3, punt 8, van Verordening (EU) 2019/1020;
11)
“3D-dataset”: een reeks numerieke gegevens die de vorm van een object beschrijven aan de hand van de buitenafmetingen en de holten ervan;
12)
“bouwwerken”: gebouwen en civieltechnische werken die zich boven of in de grond of het water kunnen bevinden, met inbegrip van, maar niet beperkt tot, wegen, bruggen, tunnels, masten en andere voorzieningen voor het transport van elektriciteit, communicatiekabels, pijpleidingen, aquaducten, dammen, luchthavens, havens, waterwegen en installaties die de basis vormen voor spoorwegrails;
13)
“niveau”: het resultaat van de prestatiebeoordeling van een product, met betrekking tot de essentiële kenmerken daarvan, uitgedrukt in een numerieke waarde;
14)
“klasse”: een reeks niveaus voor de prestaties van een product, die wordt begrensd door een minimum- en een maximumprestatiewaarde;
15)
“drempelniveau”: een minimum- of maximumprestatieniveau van een product met betrekking tot een bepaald essentieel kenmerk;
16)
“belangrijk onderdeel”: een onderdeel dat wordt gebruikt als component of reserveonderdeel van een product en dat in een geharmoniseerde technische specificatie is gespecificeerd als essentieel voor de karakterisering, veiligheid of prestaties van een product;
17)
“kit”: een product dat door één marktdeelnemer in de handel wordt gebracht als een set van ten minste twee afzonderlijke items, die op zichzelf geen product hoeven te zijn, en die bedoeld zijn om samen in het bouwwerk te worden verwerkt;
18)
“Europees beoordelingsdocument” of “EBD”: een document dat door de organisatie van technischebeoordelingsinstanties is vastgesteld met het oog op afgifte van Europese technische beoordelingen;
19)
```

### eu-construction-products-regulation-2024-3110 p-df86c8be1c0617688f7b6363 (context by lk-4d88afc6-dd18-4f85-956e-be5ec975f801, lk-534f28e4-cfb4-458f-8aa4-73195ae1b2ce)

```text
elke andere aanpak die zij heeft vastgesteld en de reden daarvoor.
5. De lidstaten zetten een nationaal informatiesysteem of een nationale e-maildistributiedienst op om hun bevoegde nationale autoriteiten, de op hun grondgebied actieve marktdeelnemers, TBI’s en aangemelde instanties met vestigingsplaats op hun grondgebied en, op verzoek, ook andere TBI’s en aangemelde instanties, te informeren over alle aangelegenheden die van belang zijn voor de juiste interpretatie of toepassing van de bij of op grond van deze verordening vastgestelde regels. Daarbij houden zij rekening met de informatie die beschikbaar is in het in lid 1 bedoelde informatie- en communicatiesysteem.
6. Bevoegde nationale autoriteiten, TBI’s en aangemelde instanties die in de respectieve lidstaat gevestigd zijn, registreren zich in het systeem of voor de e-maildistributiedienst en nemen alle via die kanalen doorgegeven informatie in aanmerking. Marktdeelnemers kunnen zich registreren in het systeem of voor de e-maildistributiedienst. De lidstaten nemen passende maatregelen om het systeem of de e-maildistributiedienst onder de aandacht van de marktdeelnemers te brengen.
7. Het nationale informatiesysteem of de nationale e-maildistributiedienst kan klachten ontvangen van natuurlijke of rechtspersonen, met inbegrip van TBI’s en aangemelde instanties, over de ongelijke toepassing van de bij of op grond van deze verordening vastgestelde regels. Wanneer dat passend wordt geacht, zendt het centrale contactpunt die klachten door aan haar collega’s in de andere lidstaten en aan de Commissie.
```

### eu-construction-products-regulation-2024-3110 p-6e9deff50296db605ec5fcbf (cited by lk-4d88afc6-dd18-4f85-956e-be5ec975f801, lk-534f28e4-cfb4-458f-8aa4-73195ae1b2ce)

```text
Artikel 72
Productcontactpunten voor de bouw
1. De lidstaten ondersteunen marktdeelnemers via productcontactpunten voor de bouw. De lidstaten wijzen op hun grondgebied ten minste één productcontactpunt voor de bouw aan en handhaven dat contactpunt, en zorgen ervoor dat hun productcontactpunten voor de bouw over voldoende bevoegdheden en toereikende middelen beschikken om hun taken naar behoren uit te voeren. Zij zorgen ervoor dat productcontactpunten voor de bouw hun diensten verlenen overeenkomstig Verordening (EU) 2018/1724 en dat zij samenwerken met de op grond van artikel 9, lid 1, van Verordening (EU) 2019/515 van het Europees Parlement en de Raad (29) ingestelde productcontactpunten voor wederzijdse erkenning.
2. Productcontactpunten voor de bouw verstrekken op verzoek van een marktdeelnemer of een bevoegde nationale autoriteit van een andere lidstaat alle nuttige informatie over producten, zoals:
a)
elektronische kopieën van of online toegang tot de nationale technische voorschriften en nationale administratieve procedures die van toepassing zijn op producten op het grondgebied waar de productcontactpunten voor de bouw zijn gevestigd;
b)
informatie over de vraag of voor die producten uit hoofde van het nationale recht een voorafgaande machtiging vereist is;
c)
regels die van toepassing zijn op de verwerking, assemblage of installatie van producten.
De productcontactpunten voor de bouw verstrekken ook informatie over productgerelateerde bepalingen van deze verordening en van de overeenkomstig deze verordening vastgestelde handelingen.
3. De productcontactpunten voor de bouw verstrekken informatie binnen 15 werkdagen na ontvangst van een verzoek uit hoofde van lid 2, en brengen daarvoor geen vergoeding in rekening.
4. De productcontactpunten voor de bouw zijn in staat hun taken op zodanige wijze uit te oefenen dat belangenconflicten worden voorkomen, met name waar het gaat om de procedures ter verkrijging van de CE-markering.
5. De leden 1 tot en met 4 zijn ook van toepassing op producten die nog niet onder geharmoniseerde technische specificaties vallen.
6. De Commissie maakt een lijst van de nationale productcontactpunten voor de bouw bekend en werkt die regelmatig bij.
```

### eu-construction-products-regulation-2024-3110 p-162dbb1e3f90e1631d43bc9f (context by lk-4d88afc6-dd18-4f85-956e-be5ec975f801, lk-534f28e4-cfb4-458f-8aa4-73195ae1b2ce)

```text
Artikel 73
Opleidingen en uitwisseling van personeelsleden
1. Markttoezichtautoriteiten, productcontactpunten voor de bouw, aanwijzende autoriteiten, TBI’s, aanmeldende autoriteiten en aangemelde instanties zorgen ervoor dat hun personeel:
a)
op de hoogte blijft van de ontwikkelingen op het betrokken bevoegdheidsterrein en daartoe periodiek bijscholing ontvangt, en
b)
regelmatig opleidingen volgt over de geharmoniseerde interpretatie en toepassing van de bij of op grond van deze verordening vastgestelde regels.
2. De Commissie organiseert op gezette tijden en ten minste eenmaal per jaar gezamenlijke opleidingsevenementen voor het personeel van markttoezichtautoriteiten, productcontactpunten voor de bouw, aanwijzende autoriteiten, aanmeldende autoriteiten en aangemelde instanties. De Commissie organiseert die opleidingsevenementen in samenwerking met de lidstaten.
De opleidingsevenementen staan open voor deelname van het personeel van de uit hoofde van artikel 25, lid 1, van Verordening (EU) 2019/1020 aangewezen autoriteiten, de uit hoofde van artikel 10, lid 3, van Verordening (EU) 2019/1020 aangewezen verbindingsbureaus en, indien passend, van andere autoriteiten van de lidstaten die betrokken zijn bij de uitvoering of handhaving van deze verordening.
3. De Commissie kan in samenwerking met de lidstaten programma’s organiseren voor de uitwisseling van personeel tussen de markttoezichtautoriteiten, de aanmeldende autoriteiten en de aangemelde instanties van twee of meer lidstaten.
```

### eu-construction-products-regulation-2024-3110 p-4bb58ce0888079b5b737c8d2 (context by lk-83126eb8-44c5-44fd-86db-1dc66cedc8de)

```text
Artikel 64
Markttoezichtautoriteiten en centraal contactpunt
1. De lidstaten wijzen onder hun markttoezichtautoriteiten een of meer autoriteiten aan die beschikken over de specifieke kennis die nodig is om producten zowel technisch als juridisch te beoordelen.
2. De lidstaten wijzen een centraal contactpunt aan dat fungeert als contactpunt voor contacten met de Commissie en de centrale contactpunten van andere lidstaten die uit hoofde van deze verordening bevoegd zijn, met inbegrip van verzoeken op grond van de artikelen 22, 23 en 24 van Verordening (EU) 2019/1020.
3. De overeenkomstig lid 1 van dit artikel aangewezen markttoezichtautoriteiten beschikken over alle in artikel 14 van Verordening (EU) 2019/1020 genoemde bevoegdheden. Voor de toepassing van deze verordening gelden die bevoegdheden ook voor alle marktdeelnemers die onder deze verordening vallen.
4. Met het oog op markttoezicht, onderzoek en handhaving hebben de bevoegde markttoezichtautoriteiten de bevoegdheid om van andere autoriteiten of instanties relevante informatie op te vragen die zij in hun bezit hebben.
```

### eu-construction-products-regulation-2024-3110 p-37b0cf6fc8ce2140bab2dd5e (cited by lk-83126eb8-44c5-44fd-86db-1dc66cedc8de)

```text
Artikel 65
Procedures voor non-conformiteit
1. Indien een markttoezichtautoriteit van een lidstaat voldoende redenen heeft om aan te nemen dat bepaalde producten die onder een geharmoniseerde technische specificatie vallen of waarvoor een Europese technische beoordeling is verstrekt, niet conform zijn of de fabrikant ervan niet aan de eisen voldoet, voert zij een evaluatie uit van die producten en van de betrokken fabrikant in het licht van de in deze verordening vastgestelde respectieve eisen. De desbetreffende marktdeelnemers werken zo nodig samen met de markttoezichtautoriteiten.
Wanneer de markttoezichtautoriteit bij die evaluatie vaststelt dat de producten of de fabrikant ervan niet aan de eisen en verplichtingen van deze verordening voldoen, vereist zij onverwijld van de betrokken marktdeelnemer dat die passende en evenredige corrigerende maatregelen neemt om, zoals bepaald in artikel 16, lid 3, van Verordening (EU) 2019/1020, een einde te maken aan de non-conformiteit, of indien dat niet mogelijk is, de producten allemaal binnen een redelijke termijn, die evenredig is met de aard van de non-conformiteit, uit de handel te nemen of terug te roepen.
De markttoezichtautoriteit stelt de eventueel betrokken aangemelde instanties daarvan op de hoogte.
2. Indien de markttoezichtautoriteit van mening is dat de non-conformiteit niet tot het nationale grondgebied van de autoriteit beperkt is, brengt zij de Commissie en de andere lidstaten via het centrale contactpunt op de hoogte van de resultaten van de evaluatie en van de maatregelen die zij van de marktdeelnemer heeft verlangd.
3. De marktdeelnemer zorgt ervoor dat alle passende corrigerende maatregelen worden genomen met betrekking tot alle betrokken producten die de marktdeelnemer in de Unie op de markt heeft aangeboden.
4. Wanneer de betrokken marktdeelnemer niet binnen de in lid 1, tweede alinea, bedoelde termijn de in lid 1, tweede alinea, bedoelde corrigerende maatregelen neemt of indien de non-conformiteit aanhoudt, zorgt de markttoezichtautoriteit ervoor dat het desbetreffende product uit de handel wordt genomen of wordt teruggeroepen of dat het op de markt aanbieden ervan wordt verboden of beperkt.
De markttoezichtautoriteit stelt het publiek en, via het centrale contactpunt, de Commissie en de andere lidstaten onverwijld in kennis van die maatregelen.
5. De in de tweede alinea van lid 4 bedoelde informatie omvat alle beschikbare details, met name de gegevens die nodig zijn om de non-conforme producten te identificeren en om de oorsprong van die producten, de aard van de beweerde non-conformiteit en van het risico, en de aard en de duur van de nationale maatregelen vast te stellen, evenals de argumenten die door de desbetreffende marktdeelnemer worden aangevoerd. De markttoezichtautoriteiten vermelden met name of de non-conformiteit een van de volgende redenen heeft:
a)
de producten halen de aangegeven prestatie niet;
b)
de producten voldoen niet aan de productvereisten die zijn vastgesteld in de in artikel 7, lid 1, bedoelde gedelegeerde handelingen;
c)
de fabrikant komt zijn verplichtingen niet na;
d)
er zijn tekortkomingen in de geharmoniseerde technische specificaties, in een Europees beoordelingsdocument, in de vrijwillige geharmoniseerde normen voor productvereisten waarvan de referentienummers overeenkomstig artikel 7, lid 5 of lid 6, in het Publicatieblad van de Europese Unie zijn bekendgemaakt of in de gemeenschappelijke specificaties die zijn vastgesteld bij de in artikel 8, lid 1, bedoelde uitvoeringshandelingen.
6. De andere lidstaten dan die welke de procedure in gang heeft gezet, brengen de Commissie en de andere lidstaten onverwijld op de hoogte van door hen genomen maatregelen en van aanvullende informatie waarover zij beschikken in verband met de non-conformiteit van de producten, en van hun bezwaren indien zij het niet eens zijn met de aangemelde nationale maatregel.
7. Indien een lidstaat noch de Commissie, binnen twee maanden na de ontvangst van de in lid 4 bedoelde informatie, bezwaar maakt tegen een voorlopige maatregel van een lidstaat jegens het betrokken product, wordt die maatregel geacht gerechtvaardigd te zijn.
```

### eu-construction-products-regulation-2024-3110 p-b850d9f0523de12e89b66034 (context by lk-83126eb8-44c5-44fd-86db-1dc66cedc8de)

```text
8. De lidstaten zorgen ervoor dat ten aanzien van het betrokken product of de betrokken fabrikant onverwijld de passende beperkende maatregelen worden genomen, zoals het uit de handel nemen van de producten op hun markt.
```

### eu-construction-products-regulation-2024-3110 p-2f52af77e53fa61cfd3e430d (context by lk-891cfb40-5a92-49f9-ae0c-000000000003, lk-891cfb40-5a92-49f9-ae0c-000000000004)

```text
Artikel 86
Prioritering van de beoordeling en verificatie van crisisrelevante bouwproducten
1. Dit artikel is van toepassing op bouwproducten die zijn opgenomen in de in artikel 85, lid 1, bedoelde uitvoeringshandeling en die onderworpen zijn aan taken van derden van aangemelde instanties in verband met de beoordeling en verificatie van bouwproducten overeenkomstig artikel 10, lid 1.
2. De aangemelde instanties stellen alles in het werk om verzoeken om taken van derden in verband met de in lid 1 bedoelde beoordeling en verificatie van bouwproducten met voorrang te verwerken, ongeacht of die verzoeken voor of na de activering van de noodprocedures op grond van artikel 85 zijn ingediend.
3. De prioritering van verzoeken om taken van derden in verband met de beoordeling en verificatie van bouwproducten op grond van lid 2 leidt niet tot onevenredige extra kosten voor de fabrikanten die die verzoeken hebben ingediend.
4. De aangemelde instanties leveren redelijke inspanningen om hun respectieve beoordelings- en verificatiecapaciteiten te vergroten met betrekking tot in lid 1 bedoelde bouwproducten in verband waarmee de aanmelding bij hen is gebeurd.
```

### eu-construction-products-regulation-2024-3110 p-37d727bb2e8ceb1b03a25814 (cited by lk-891cfb40-5a92-49f9-ae0c-000000000003, lk-891cfb40-5a92-49f9-ae0c-000000000004)

```text
Artikel 87
Beoordeling van de prestaties en prestatieverklaring op basis van normen en gemeenschappelijke specificaties
1. Wanneer bouwproducten als crisisrelevante goederen zijn aangemerkt, is de Commissie in de volgende gevallen bevoegd om uitvoeringshandelingen vast te stellen waarin passende normen worden opgenomen of gemeenschappelijke specificaties worden bepaald teneinde de methoden en criteria voor de beoordeling van de prestaties van die producten met betrekking tot hun essentiële kenmerken te bestrijken:
a)
wanneer er geen geharmoniseerde prestatienormen of uitvoeringshandelingen zijn vastgesteld overeenkomstig artikel 6, lid 1, die de desbetreffende methoden en criteria bestrijken voor de beoordeling van de prestaties van die producten met betrekking tot hun essentiële kenmerken, en dergelijke normen of handelingen naar verwachting ook niet binnen een redelijke termijn zullen worden vastgesteld, of
b)
wanneer ernstige verstoringen van de werking van de interne markt, die geleid hebben tot de activering van de noodfase voor de interne markt overeenkomstig artikel 18 van Verordening (EU) 2024/2747 de fabrikanten aanzienlijk beperken in hun mogelijkheden om gebruik te maken van overeenkomstig artikel 6, lid 1, van deze verordening vastgestelde geharmoniseerde prestatienormen of uitvoeringshandelingen die voorzien in de desbetreffende methoden en criteria voor de beoordeling van de prestaties van die producten met betrekking tot hun essentiële kenmerken.
2. In de in lid 1 bedoelde uitvoeringshandelingen wordt de meest geschikte alternatieve technische oplossing vastgesteld voor het verstrekken van beoordelingen en prestatieverklaringen overeenkomstig lid 5. Daartoe kunnen referentienummers van Europese normen of referentienummers van relevante toepasselijke internationale of nationale normen in die uitvoeringshandelingen worden bekendgemaakt of, indien er geen Europese norm of relevante toepasselijke internationale of nationale norm bestaat, kunnen in die uitvoeringshandelingen gemeenschappelijke specificaties worden vastgesteld.
3. De in lid 1 van dit artikel bedoelde uitvoeringshandelingen worden vastgesteld volgens de in artikel 90, lid 3, bedoelde onderzoeksprocedure en zijn van toepassing tot de laatste dag van de periode waarin de noodfase voor de interne markt geactiveerd is, tenzij die uitvoeringshandelingen worden gewijzigd of ingetrokken overeenkomstig lid 7 van dit artikel.
4. Alvorens het ontwerp van de in lid 1 van dit artikel bedoelde uitvoeringshandeling op te stellen, stelt de Commissie het in artikel 22 van Verordening (EU) nr. 1025/2012 bedoelde comité ervan in kennis dat zij van oordeel is dat aan de voorwaarden van lid 1 van dit artikel is voldaan. Bij het opstellen van dat ontwerp van uitvoeringshandeling neemt de Commissie de standpunten van de deskundigengroep voor het acquis inzake de bouwproductenverordening in aanmerking en raadpleegt zij alle betrokken belanghebbenden naar behoren.
5. Onverminderd de artikelen 13 en 15 kunnen de methoden en criteria die zijn voorzien in de in lid 1 van dit artikel bedoelde normen of gemeenschappelijke specificaties geheel of gedeeltelijk worden gebruikt voor het beoordelen en aangeven van de prestaties van de onder die normen of gemeenschappelijke specificaties vallende bouwproducten met betrekking tot hun essentiële kenmerken. Vanaf de dag na het verstrijken of deactiveren van de noodfase voor de interne markt is het niet langer mogelijk om prestatie- en conformiteitsverklaringen op basis van de normen of de gemeenschappelijke specificaties als bedoeld in de in lid 1 van dit artikel bedoelde uitvoeringshandeling, op te stellen.
6. In afwijking van artikel 85, lid 3, blijven de prestatie- en conformiteitsverklaringen voor bouwproducten die in overeenstemming met die normen of gemeenschappelijke specificaties in de handel zijn gebracht geldig na het verstrijken of de intrekking van een op grond van lid 3 van dit artikel vastgestelde uitvoeringshandeling en na het verstrijken of de deactivering van de noodfase voor de interne markt, tenzij er voldoende reden is om aan te nemen dat bouwproducten die onder de in lid 1 van dit artikel bedoelde normen of gemeenschappelijke specificaties vallen een risico vormen voor de gezondheid of veiligheid van mensen of er niet in slagen de aangegeven prestaties te halen.
7. Wanneer een lidstaat van oordeel is dat een in lid 1 bedoelde norm of gemeenschappelijke specificatie onjuist is wat betreft de methoden en criteria voor de beoordeling van de prestaties met betrekking tot essentiële kenmerken, stelt hij de Commissie daarvan in kennis door middel van een gedetailleerde toelichting. De Commissie beoordeelt die gedetailleerde toelichting en kan zo nodig de uitvoeringshandeling waarin de desbetreffende norm is opgenomen of waarbij de desbetreffende gemeenschappelijke specificatie is vastgesteld, wijzigen of intrekken.
```

### eu-construction-products-regulation-2024-3110 p-041fd1d1da491d4bfe3b55a1 (context by lk-891cfb40-5a92-49f9-ae0c-000000000003, lk-891cfb40-5a92-49f9-ae0c-000000000004)

```text
Artikel 88
Prioritering van markttoezichtactiviteiten en wederzijdse bijstand tussen autoriteiten
1. De lidstaten geven voorrang aan markttoezichtactiviteiten voor bouwproducten die zijn opgenomen in de in artikel 85, lid 1, van deze verordening bedoelde uitvoeringshandeling. De Commissie faciliteert de coördinatie van die prioriteringsinspanningen via het uit hoofde van artikel 29 van Verordening (EU) 2019/1020 ingestelde Unienetwerk voor productconformiteit.
2. De markttoezichtautoriteiten van de lidstaten zorgen ervoor dat alles in het werk wordt gesteld om bijstand te verlenen aan andere markttoezichtautoriteiten tijdens een noodfase voor de interne markt, onder meer door deskundigenteams in te zetten en uit te zenden om het personeel van markttoezichtautoriteiten die om bijstand verzoeken tijdelijk te versterken, of door logistieke steun te verlenen, zoals versterking van de testcapaciteit voor bouwproducten die in de in artikel 85, lid 1, bedoelde uitvoeringshandeling zijn opgenomen.
HOOFDSTUK XV
SLOTBEPALINGEN
```

### eu-construction-products-regulation-2024-3110 p-ca0b2b5c209728695bbf2364 (context by lk-db3482ba-b1a3-4f1b-a984-85c2dd4dd723)

```text
Artikel 75
Systeem van digitale productpaspoorten voor de bouw
1. De Commissie stelt overeenkomstig artikel 89 gedelegeerde handelingen vast om deze verordening aan te vullen, door een systeem van digitale productpaspoorten voor de bouw in te stellen overeenkomstig de voorwaarden van dit hoofdstuk.
2. Het systeem van digitale productpaspoorten voor de bouw:
a)
is compatibel en interoperabel met en gebaseerd op het digitale productpaspoort dat is ingesteld bij Verordening (EU) 2024/1781, waarbij de interoperabiliteit met bouwwerkinformatiemodellen (BIM’s) niet in het gedrang komt en tegelijkertijd rekening wordt gehouden met de specifieke kenmerken en eisen in verband met bouwproducten;
b)
beschikt over de functies die nodig zijn voor de uitvoering en het beheer van de in artikel 76 bedoelde digitale productpaspoorten;
c)
bepaalt welke actoren, met inbegrip van marktdeelnemers, klanten, de-installateurs, gebruikers en bevoegde nationale autoriteiten, toegang moeten hebben tot informatie in het digitale productpaspoort en tot welke informatie zij toegang moeten hebben, rekening houdend met de noodzaak om intellectuele-eigendomsrechten en gevoelige commerciële informatie te beschermen en de veiligheid van bouwwerken te waarborgen;
d)
bepaalt welke actoren, met inbegrip van fabrikanten, gemachtigden, importeurs, distributeurs, en dienstverleners op het gebied van digitale productpaspoorten, de informatie in het digitale productpaspoort mogen invoeren of bijwerken, zo nodig met inbegrip van het aanmaken van een nieuw digitaal productpaspoort, en welke informatie zij mogen invoeren of bijwerken;
e)
stelt gedetailleerde regelingen vast voor het bijwerken van de informatie in het digitale productpaspoort van een bestaand product;
f)
stelt procedures vast om de beschikbaarheid van digitale productpaspoorten te waarborgen na insolventie, liquidatie of beëindiging van de activiteiten in de Unie van de marktdeelnemer die het digitale productpaspoort heeft aangemaakt of, indien nodig, na afloop van de verplichtingen van fabrikanten om de beschikbaarheid ervan te waarborgen, met inbegrip van de instelling van een back-upsysteem door dienstverleners op het gebied van digitale productpaspoorten;
g)
stelt de eisen vast voor dienstverleners op het gebied van digitale productpaspoorten, waaronder zo nodig een certificeringsregeling om dergelijke eisen te verifiëren, die voor zover mogelijk gebaseerd moet zijn op ontwikkelingen in het kader van Verordening (EU) 2024/1781 met hetzelfde doel;
h)
stelt indien vereist gedetailleerdere of alternatieve regels en procedures met betrekking tot de levenscyclus van identificatiemiddelen, gegevensdragers, digitale kwalificaties en het register van digitale productpaspoorten vast ten opzichte van die welke vastgesteld zijn bij Verordening (EU) 2024/1781 met hetzelfde doel;
```

### eu-construction-products-regulation-2024-3110 p-418f9e14c191e83b8c4fbe7b (cited by lk-db3482ba-b1a3-4f1b-a984-85c2dd4dd723)

```text
i)
zorgt ervoor dat het systeem toegankelijk is gedurende een periode van 25 jaar nadat het laatste product dat overeenkomt met het producttype in de handel is gebracht, en dat de marktdeelnemer het digitale productpaspoort ten minste 10 jaar beschikbaar stelt, zonder, in het geval van een langere periode, onevenredige kosten en lasten voor de marktdeelnemers te creëren;
j)
houdt rekening met de noodzaak om de beschikbaarheid van informatie voor het hergebruik en de herproductie van producten te waarborgen.
```

### eu-construction-products-regulation-2024-3110 p-a45c6a694aaa9c18704fec33 (context by lk-db3482ba-b1a3-4f1b-a984-85c2dd4dd723)

```text
Artikel 76
Digitaal productpaspoort
1. De in het digitale productpaspoort opgenomen informatie is nauwkeurig, volledig en actueel.
2. Een digitaal productpaspoort voor een product in het kader van deze verordening:
a)
bevat de volgende informatie:
i)
de in artikel 15 bedoelde prestatie- en conformiteitsverklaring, met inbegrip van de in artikel 15, lid 6, bedoelde informatie die kan worden opgenomen via een verbinding met andere databanken van de Unie indien die beschikbaar is, en de overeenkomstig bijlage V samen daarmee verstrekte documentatie;
ii)
de algemene productinformatie, de gebruiksaanwijzing en de veiligheidsinformatie zoals bedoeld in artikel 22, lid 6;
iii)
de in artikel 22, lid 3, bedoelde technische documentatie, met inbegrip van de op grond van de artikelen 59 tot en met 61 vereiste specifieke delen;
iv)
de etikettering overeenkomstig artikel 22, lid 9;
v)
de overeenkomstig artikel 79, lid 1, afgegeven unieke identificatiemiddelen;
vi)
documentatie die vereist is uit hoofde van ander Unierecht dat op het product van toepassing is;
vii)
gegevensdragers van belangrijke onderdelen waarvoor een digitaal productpaspoort beschikbaar is;
```

### eu-construction-products-regulation-2024-3110 p-4676111a529899e1412e58ea (context by lk-f8a39f8e-9f2d-4836-b58a-0052140d573c)

```text
Artikel 60
Gebruik van vereenvoudigde procedures door micro-ondernemingen
1. Een micro-onderneming kan het typeonderzoek of de typeberekening voor een essentieel kenmerk in het kader van het in bijlage IX, punt 5, beschreven beoordelings- en verificatiesysteem 3 vervangen door een specifiek deel in de in artikel 22, lid 3, bedoelde technische documentatie waarin gegevens worden verstrekt die gelijkwaardig zijn aan de voor dat essentiële kenmerk vereiste beoordeling overeenkomstig de toepasselijke geharmoniseerde technische specificaties of het Europees beoordelingsdocument.
2. In plaats van de in bijlage IX beschreven beoordeling van de prestaties van het product beoordeelt en certificeert een aangemelde instantie of TBI of de in lid 1 van dit artikel bedoelde verplichtingen correct zijn nagekomen.
```

### eu-construction-products-regulation-2024-3110 p-72d6e65c487b00ab20cc3034 (cited by lk-f8a39f8e-9f2d-4836-b58a-0052140d573c)

```text
Artikel 61
Als maatwerk vervaardigde niet-seriematige producten
1. Als alternatief voor de vrijstelling in artikel 14, punt a), kan een fabrikant van een product dat voldoet aan de voorwaarden van artikel 14, punt a), de prestatiebeoordeling van het product vervangen door een specifiek deel in de in artikel 22, lid 3, bedoelde technische documentatie waaruit blijkt dat het product aan de toepasselijke eisen voldoet, waarbij de fabrikant gegevens verstrekt die gelijkwaardig zijn aan de gegevens die vereist zijn door deze verordening en de toepasselijke geharmoniseerde technische specificaties of het Europees beoordelingsdocument.
2. Indien het toepasselijke beoordelings- en verificatiesysteem een prestatiebeoordeling door een aangemelde instantie zoals bedoeld in bijlage IX omvat, beoordeelt en certificeert een aangemelde instantie of TBI, in plaats van de prestaties van het product te beoordelen zoals beschreven in bijlage IX, of de in lid 1 van dit artikel bedoelde verplichtingen correct zijn nagekomen.
```

### eu-construction-products-regulation-2024-3110 p-9c3f5c07c3631fd46730dc3a (context by lk-f8a39f8e-9f2d-4836-b58a-0052140d573c)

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

