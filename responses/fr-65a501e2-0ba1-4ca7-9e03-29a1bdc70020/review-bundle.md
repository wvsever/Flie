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
  "seconds": 12.8,
  "detail": "run by the remote factory executor at 188db5b8b1583c4389ee0ed095fa7843f45e8a08"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.1,
  "detail": "run by the remote factory executor at 188db5b8b1583c4389ee0ed095fa7843f45e8a08"
 }
]
```

## lk-711af41a-cd20-4364-8ed6-3cceeb0a228a

- inputSha256: `55e706568bc42c1b509d405b62f03a241e8983e5b03200bfd298d9a7a8f840ed`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-872114254dfcfc4bfda1cec6 (context), eu-construction-products-regulation-2024-3110/p-de20915c469f0b4fdbbae754 (cited), eu-construction-products-regulation-2024-3110/p-922a10133861cde4cf198c57 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-711af41a-cd20-4364-8ed6-3cceeb0a228a","kind":"deadline","title":"CPR Article 34(2): EAD validity for technical assessment","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-de20915c469f0b4fdbbae754","quote":"2. Na de bekendmaking overeenkomstig lid 1 van dit artikel kan een Europees beoordelingsdocument overeenkomstig artikel 37 gedurende een periode van tien jaar als basis voor een Europese technische beoordeling worden gebruikt, tenzij het referentienummer van het Europees beoordelingsdocument uit het Publicatieblad van de Europese Unie is geschrapt of dat Europees beoordelingsdocument op grond van artikel 31, lid 6, niet langer wordt gebruikt. De organisatie van TBI’s kan in het laatste jaar van die periode besluiten het Europees beoordelingsdocument ter verlenging voor te leggen. In dat geval beoordeelt de Commissie het Europees beoordelingsdocument opnieuw overeenkomstig lid 1 van dit artikel."}],"actor":{"text":"Technical assessment body","evidenceIds":["e1"]},"action":{"text":"Use a published EAD as the basis for European technical assessment during its applicable period.","evidenceIds":["e1"]},"exceptions":[{"text":"Unless the reference has been withdrawn or the EAD is no longer used under Article 31(6).","evidenceIds":["e1"]}],"timing":[{"text":"Ten years following publication; the organisation of TABs can submit it for extension in the final year.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-90cb0737-23e4-4e76-9ae9-82bccafcc840

- inputSha256: `2941acd45694ba3670846067e44a32be295939971929fc891c9a15137e0f850a`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-442acc760bf4c59d6560bf4d (context), eu-construction-products-regulation-2024-3110/p-b902eb635713bab7f7e5b562 (cited), eu-construction-products-regulation-2024-3110/p-5afb8d1f2ddd39c471dbe48f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-90cb0737-23e4-4e76-9ae9-82bccafcc840","kind":"definition","title":"CPR Article 31(2): when product is outside harmonised coverage","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b902eb635713bab7f7e5b562","quote":"2. Een product wordt niet geacht onder de in lid 1 bedoelde geharmoniseerde normen of uitvoeringshandelingen te vallen indien:"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b902eb635713bab7f7e5b562","quote":"het aangegeven gebruik van het product buiten het toepassingsgebied van het in de geharmoniseerde norm of de uitvoeringshandeling vastgestelde beoogde gebruik valt;"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b902eb635713bab7f7e5b562","quote":"de gebruikte materialen niet identiek zijn aan de materialen die overeenkomstig de geharmoniseerde norm of de uitvoeringshandeling moeten worden gebruikt, of"},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b902eb635713bab7f7e5b562","quote":"de in de geharmoniseerde norm of uitvoeringshandeling beschreven beoordelingsmethode niet geschikt is voor dat product."}],"actor":{"text":"Manufacturer or technical assessment body","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Assess whether a product is considered outside the specified harmonised standard or implementing act for the EAD route.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Declared use outside intended-use scope, non-identical materials, or unsuitable assessment method.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b89e8da3-c7f3-4f78-9ac8-000000000007

- inputSha256: `aef2d36e65778e36741095e91bbfa71af667b5221fcd8a77a4978f85d9a0e1c5`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-5afb8d1f2ddd39c471dbe48f (context), eu-construction-products-regulation-2024-3110/p-9302b8161d4f61fc358fbccf (cited), eu-construction-products-regulation-2024-3110/p-872114254dfcfc4bfda1cec6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b89e8da3-c7f3-4f78-9ac8-000000000007","kind":"obligation","title":"CPR Article 32(1–2): European assessment document procedure","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-9302b8161d4f61fc358fbccf","quote":"1. Bij de ontwikkeling en vaststelling van Europese beoordelingsdocumenten volgen individuele TBI’s en de organisatie van TBI’s de procedure van bijlage VI."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-9302b8161d4f61fc358fbccf","quote":"transparant zijn ten aanzien van de lidstaten, de betrokken fabrikant en andere fabrikanten of belanghebbenden die om informatie verzoeken;"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-9302b8161d4f61fc358fbccf","quote":"vertrouwelijke informatie alleen aan de Commissie vrijgeven wanneer dat nodig is om te beoordelen of een Europees beoordelingsdocument voldoet aan de wettelijke bepalingen en om het handelsgeheim en de vertrouwelijkheid te beschermen;"},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-9302b8161d4f61fc358fbccf","quote":"passende verplichte termijnen opgeven teneinde onnodige vertragingen te voorkomen;"},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-9302b8161d4f61fc358fbccf","quote":"een adequate deelname van de lidstaten en de Commissie mogelijk maken;"},{"id":"e6","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-9302b8161d4f61fc358fbccf","quote":"voor de fabrikant kosteneffectief zijn, en"},{"id":"e7","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-9302b8161d4f61fc358fbccf","quote":"voldoende collegialiteit en coördinatie tussen de voor het betrokken product aangemelde TBI’s waarborgen."}],"actor":{"text":"Technical assessment bodies and their organisation","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Follow Annex VI for development and adoption of European assessment documents, with transparency, controlled disclosure of confidential information, mandatory deadlines, participation of Member States and Commission, cost-effectiveness and coordination.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b89e8da3-c7f3-4f78-9ac8-000000000008

- inputSha256: `5fd1222e9f2a868407cda7c6d611c2d60092fc425e66c5cdcf69f0cba2cf4076`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-5afb8d1f2ddd39c471dbe48f (context), eu-construction-products-regulation-2024-3110/p-9302b8161d4f61fc358fbccf (cited), eu-construction-products-regulation-2024-3110/p-872114254dfcfc4bfda1cec6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b89e8da3-c7f3-4f78-9ac8-000000000008","kind":"obligation","title":"CPR Article 32(3): assessment document development costs","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-9302b8161d4f61fc358fbccf","quote":"3. De TBI’s dragen samen met de organisatie van TBI’s de volledige kosten voor de ontwikkeling en vaststelling van Europese beoordelingsdocumenten, tenzij de Commissie het initiatief tot de ontwikkeling neemt."}],"actor":{"text":"Technical assessment bodies and their organisation","evidenceIds":["e1"]},"action":{"text":"Bear the full costs of developing and adopting European assessment documents.","evidenceIds":["e1"]},"exceptions":[{"text":"Unless the Commission initiates development.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b89e8da3-c7f3-4f78-9ac8-000000000009

- inputSha256: `6b50a86440aa15fc0c29a58834f6d753099f154afad1dd7b1f8206ad1d4b8413`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-5afb8d1f2ddd39c471dbe48f (context), eu-construction-products-regulation-2024-3110/p-9302b8161d4f61fc358fbccf (cited), eu-construction-products-regulation-2024-3110/p-872114254dfcfc4bfda1cec6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b89e8da3-c7f3-4f78-9ac8-000000000009","kind":"obligation","title":"CPR Article 32(4): avoid unnecessary assessment document proliferation","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-9302b8161d4f61fc358fbccf","quote":"4. De TBI’s en de organisatie van TBI’s vermijden een wildgroei van Europese beoordelingsdocumenten wanneer er geen technische rechtvaardiging is om een onderscheid te maken tussen producten. Zij geven met name de voorkeur aan de uitbreiding van het toepassingsgebied van een bestaand Europees beoordelingsdocument boven het creëren van nieuwe Europese beoordelingsdocumenten."}],"actor":{"text":"Technical assessment bodies and their organisation","evidenceIds":["e1"]},"action":{"text":"Avoid proliferation of European assessment documents where no technical justification exists for distinguishing products; prefer extending an existing document over creating a new one.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b89e8da3-c7f3-4f78-9ac8-000000000010

- inputSha256: `7088fdc1af3d16a71dc932e4d00eee28a09e225944b1887e50e44974cba64141`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-de20915c469f0b4fdbbae754 (context), eu-construction-products-regulation-2024-3110/p-922a10133861cde4cf198c57 (cited), eu-construction-products-regulation-2024-3110/p-7fb312e582b481c0a5eb78db (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b89e8da3-c7f3-4f78-9ac8-000000000010","kind":"reference","title":"CPR Article 35(1): European assessment document content","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-922a10133861cde4cf198c57","quote":"een beschrijving van het bestreken product of de bestreken productcategorie en het beoogde gebruik ervan, en"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-922a10133861cde4cf198c57","quote":"de lijst met essentiële kenmerken die relevant zijn voor het beoogde gebruik van het product of de productcategorie zoals overeengekomen tussen de fabrikant en de organisatie van TBI’s, alsook vooraf bepaalde essentiële milieukenmerken zoals vermeld in bijlage II en de methoden en criteria voor de beoordeling van de prestaties van het product of de productcategorie die verband houden met de in de lijst vermelde essentiële kenmerken."}],"actor":{"text":"Technical assessment bodies developing European assessment documents","evidenceIds":["e1","e2"]},"action":{"text":"Include product or category description, intended use, relevant essential characteristics agreed with the manufacturer, predetermined essential environmental characteristics and associated performance assessment methods and criteria.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b89e8da3-c7f3-4f78-9ac8-000000000011

- inputSha256: `582be5666387156970142df2e82f6c18dfc5e861394809d5fde54fe34536055f`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-de20915c469f0b4fdbbae754 (context), eu-construction-products-regulation-2024-3110/p-922a10133861cde4cf198c57 (cited), eu-construction-products-regulation-2024-3110/p-7fb312e582b481c0a5eb78db (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b89e8da3-c7f3-4f78-9ac8-000000000011","kind":"reference","title":"CPR Article 35(2): implementation guidance and interoperability","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-922a10133861cde4cf198c57","quote":"de technische details die nodig zijn voor de implementatie van de beoordelings- en verificatiesystemen die overeenkomstig de uit hoofde van artikel 10, lid 2, vastgestelde gedelegeerde handelingen moeten worden toegepast;"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-922a10133861cde4cf198c57","quote":"de richtsnoeren, met inbegrip van de technische details die nodig zijn voor het opstellen van algemene productinformatie, gebruiksaanwijzingen en veiligheidsinformatie zoals bedoeld in bijlage IV;"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-922a10133861cde4cf198c57","quote":"de richtsnoeren om te zorgen voor interoperabiliteit tussen de voor mensen en machines leesbare formaten voor de prestatie- en conformiteitsverklaring overeenkomstig lid 16, lid 2, punt b)."}],"actor":{"text":"Technical assessment bodies developing European assessment documents","evidenceIds":["e1","e2","e3"]},"action":{"text":"Include technical details for assessment and verification systems, Annex IV product, use and safety information guidance, and guidance for interoperability between human- and machine-readable performance and conformity declaration formats.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Check the authentic cross-reference as the archived wording reads 'lid 16, lid 2, punt b)'.","evidenceIds":["e1","e2","e3"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b89e8da3-c7f3-4f78-9ac8-000000000012

- inputSha256: `8a1fac15d9078e2ef9fc9d823618ebfb587a66a8c6def42ec0a762f73338b6a9`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-de20915c469f0b4fdbbae754 (context), eu-construction-products-regulation-2024-3110/p-922a10133861cde4cf198c57 (cited), eu-construction-products-regulation-2024-3110/p-7fb312e582b481c0a5eb78db (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b89e8da3-c7f3-4f78-9ac8-000000000012","kind":"obligation","title":"CPR Article 35(3): reuse existing essential characteristics","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-922a10133861cde4cf198c57","quote":"3. Wanneer de prestaties van het product op passende wijze kunnen worden beoordeeld onder verwijzing naar de essentiële kenmerken ervan, met inbegrip van beoordelingsmethoden en -criteria die daarvoor reeds in andere geharmoniseerde technische specificaties of andere Europese beoordelingsdocumenten zijn vastgesteld, worden die bestaande essentiële kenmerken en hun methoden en criteria opgenomen als onderdelen van het Europese beoordelingsdocument, tenzij het technisch noodzakelijk is om van die regel af te wijken."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-922a10133861cde4cf198c57","quote":"Indien toepasselijk zijn die beginselen ook van toepassing op overeenkomstig artikel 5, lid 5, vastgestelde drempelniveaus en prestatieklassen."}],"actor":{"text":"Technical assessment bodies developing European assessment documents","evidenceIds":["e1","e2"]},"action":{"text":"Reuse existing essential characteristics and assessment methods and criteria from harmonised technical specifications or other European assessment documents where they appropriately assess the product; apply the principle to threshold levels and performance classes where applicable.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Unless technical necessity requires deviation.","evidenceIds":["e1","e2"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-be836df1-42b0-4b0d-99d1-1b4ba5dab422

- inputSha256: `6c561ad24783a55eed9ee1c261149adeb9943a5679e97e7814d4dd439908bd06`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-922a10133861cde4cf198c57 (context), eu-construction-products-regulation-2024-3110/p-7fb312e582b481c0a5eb78db (cited), eu-construction-products-regulation-2024-3110/p-9456f76bc505830a91f668b2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-be836df1-42b0-4b0d-99d1-1b4ba5dab422","kind":"obligation","title":"CPR Article 36: formal objections to European assessment documents","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7fb312e582b481c0a5eb78db","quote":"1. Een lidstaat stelt de Commissie in kennis van al het volgende:"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7fb312e582b481c0a5eb78db","quote":"wanneer de lidstaat van mening is dat een Europees beoordelingsdocument niet geheel in overeenstemming is met de toepasselijke wettelijke voorschriften of niet voldoet aan de eisen waaraan moet worden voldaan in verband met de essentiële kenmerken die moeten worden bestreken met het oog op de fundamentele eisen voor bouwwerken zoals neergelegd in bijlage I en de vooraf bepaalde essentiële milieukenmerken zoals vermeld in bijlage II;"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7fb312e582b481c0a5eb78db","quote":"wanneer hij van mening is dat een Europees beoordelingsdocument aanleiding geeft tot grote bezorgdheid voor de gezondheid en veiligheid van personen, de bescherming van het milieu of de consumentenbescherming;"},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7fb312e582b481c0a5eb78db","quote":"wanneer hij van mening is dat een Europees beoordelingsdocument niet voldoet aan de vereisten van artikel 31, lid 1."},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7fb312e582b481c0a5eb78db","quote":"De betrokken lidstaat motiveert zijn standpunten. De Commissie raadpleegt de andere lidstaten over de door de betrokken lidstaat aan de orde gestelde kwesties."}],"actor":{"text":"Member State","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Notify the Commission of the specified objections to European assessment documents and give reasons.","evidenceIds":["e1","e2","e3","e4","e5"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-construction-products-regulation-2024-3110 p-872114254dfcfc4bfda1cec6 (context by lk-711af41a-cd20-4364-8ed6-3cceeb0a228a, lk-b89e8da3-c7f3-4f78-9ac8-000000000007, lk-b89e8da3-c7f3-4f78-9ac8-000000000008, lk-b89e8da3-c7f3-4f78-9ac8-000000000009)

```text
Artikel 33
Verplichtingen van de TBI bij ontvangst van een verzoek tot Europese technische beoordeling
1. Wanneer de TBI een verzoek om een Europese technische beoordeling van een fabrikant, een groep fabrikanten of een vereniging van fabrikanten ontvangt, voldoet zij aan de volgende vereisten:
a)
indien het product onder een geharmoniseerde technische specificatie valt of wanneer er geen Europees beoordelingsdocument kan worden opgesteld overeenkomstig artikel 31, deelt de TBI de aanvrager mee dat er geen Europese technische beoordeling kan worden verstrekt;
b)
indien het product volledig onder een Europees beoordelingsdocument valt waarvan het referentienummer in het Publicatieblad van de Europese Unie is bekendgemaakt, deelt de TBI de aanvrager mee dat het Europees beoordelingsdocument waarnaar wordt verwezen, als basis voor de te verstrekken Europese technische beoordeling zal worden gebruikt;
c)
wanneer het product in aanmerking komt voor een Europees beoordelingsdocument zoals bedoeld in artikel 31 en een dergelijk document nog niet in ontwikkeling is, deelt de TBI de aanvrager mee dat de procedures van bijlage VI zullen worden ingeleid.
In de in de eerste alinea, punt c), van dit artikel bedoelde gevallen, maar wanneer een geharmoniseerde norm voor hetzelfde product naar verwachting zal worden geleverd binnen een termijn die langer is dan één jaar zoals vastgesteld in een normalisatieverzoek zoals bedoeld in artikel 5, lid 2, stelt de TBI de aanvrager in kennis van de mogelijkheid dat een Europees beoordelingsdocument niet langer wordt gebruikt op grond van artikel 31, lid 6.
2. In de in lid 1, eerste alinea, punten b) en c), van dit artikel bedoelde gevallen stelt de TBI de organisatie van TBI’s en de Commissie in kennis van de inhoud van het verzoek en van het referentienummer van de gedelegeerde handeling waarmee het in artikel 10, lid 2, bedoelde beoordelings- en verificatiesysteem is vastgesteld, dat de TBI voor dat product wil toepassen, of van het ontbreken van een dergelijke gedelegeerde handeling.
3. Indien de Commissie van oordeel is dat er geen passende gedelegeerde handeling tot vaststelling van het beoordelings- en verificatiesysteem voor het product bestaat, kan zij een dergelijke gedelegeerde handeling vaststellen overeenkomstig artikel 10, lid 2.
```

### eu-construction-products-regulation-2024-3110 p-de20915c469f0b4fdbbae754 (cited by lk-711af41a-cd20-4364-8ed6-3cceeb0a228a, lk-b89e8da3-c7f3-4f78-9ac8-000000000010, lk-b89e8da3-c7f3-4f78-9ac8-000000000011, lk-b89e8da3-c7f3-4f78-9ac8-000000000012)

```text
Artikel 34
Bekendmaking van referentienummers
1. De Commissie beoordeelt overeenkomstig punt 9 van bijlage VI of Europese beoordelingsdocumenten aan geharmoniseerde technische specificaties, aan deze verordening en aan ander Unierecht voldoen. Wanneer een Europees beoordelingsdocument in overeenstemming is met de toepasselijke wettelijke voorschriften, maakt de Commissie onverwijld een referentienummer van dat document bekend in het Publicatieblad van de Europese Unie. Wanneer een referentienummer naar een Europees beoordelingsdocument niet in het Publicatieblad van de Europese Unie kan worden bekendgemaakt, kan de Commissie een dergelijk referentienummer met beperkingen bekendmaken.
2. Na de bekendmaking overeenkomstig lid 1 van dit artikel kan een Europees beoordelingsdocument overeenkomstig artikel 37 gedurende een periode van tien jaar als basis voor een Europese technische beoordeling worden gebruikt, tenzij het referentienummer van het Europees beoordelingsdocument uit het Publicatieblad van de Europese Unie is geschrapt of dat Europees beoordelingsdocument op grond van artikel 31, lid 6, niet langer wordt gebruikt. De organisatie van TBI’s kan in het laatste jaar van die periode besluiten het Europees beoordelingsdocument ter verlenging voor te leggen. In dat geval beoordeelt de Commissie het Europees beoordelingsdocument opnieuw overeenkomstig lid 1 van dit artikel.
```

### eu-construction-products-regulation-2024-3110 p-922a10133861cde4cf198c57 (cited by lk-711af41a-cd20-4364-8ed6-3cceeb0a228a, lk-b89e8da3-c7f3-4f78-9ac8-000000000010, lk-b89e8da3-c7f3-4f78-9ac8-000000000011, lk-b89e8da3-c7f3-4f78-9ac8-000000000012, lk-be836df1-42b0-4b0d-99d1-1b4ba5dab422)

```text
Artikel 35
Inhoud van het Europees beoordelingsdocument
1. Een Europees beoordelingsdocument bevat de volgende elementen:
a)
een beschrijving van het bestreken product of de bestreken productcategorie en het beoogde gebruik ervan, en
b)
de lijst met essentiële kenmerken die relevant zijn voor het beoogde gebruik van het product of de productcategorie zoals overeengekomen tussen de fabrikant en de organisatie van TBI’s, alsook vooraf bepaalde essentiële milieukenmerken zoals vermeld in bijlage II en de methoden en criteria voor de beoordeling van de prestaties van het product of de productcategorie die verband houden met de in de lijst vermelde essentiële kenmerken.
2. Het Europees beoordelingsdocument bevat:
a)
de technische details die nodig zijn voor de implementatie van de beoordelings- en verificatiesystemen die overeenkomstig de uit hoofde van artikel 10, lid 2, vastgestelde gedelegeerde handelingen moeten worden toegepast;
b)
de richtsnoeren, met inbegrip van de technische details die nodig zijn voor het opstellen van algemene productinformatie, gebruiksaanwijzingen en veiligheidsinformatie zoals bedoeld in bijlage IV;
c)
de richtsnoeren om te zorgen voor interoperabiliteit tussen de voor mensen en machines leesbare formaten voor de prestatie- en conformiteitsverklaring overeenkomstig lid 16, lid 2, punt b).
3. Wanneer de prestaties van het product op passende wijze kunnen worden beoordeeld onder verwijzing naar de essentiële kenmerken ervan, met inbegrip van beoordelingsmethoden en -criteria die daarvoor reeds in andere geharmoniseerde technische specificaties of andere Europese beoordelingsdocumenten zijn vastgesteld, worden die bestaande essentiële kenmerken en hun methoden en criteria opgenomen als onderdelen van het Europese beoordelingsdocument, tenzij het technisch noodzakelijk is om van die regel af te wijken.
Indien toepasselijk zijn die beginselen ook van toepassing op overeenkomstig artikel 5, lid 5, vastgestelde drempelniveaus en prestatieklassen.
```

### eu-construction-products-regulation-2024-3110 p-442acc760bf4c59d6560bf4d (context by lk-90cb0737-23e4-4e76-9ae9-82bccafcc840)

```text
Artikel 30
Uitvoeringshandelingen betreffende de verplichtingen en rechten van marktdeelnemers
Wanneer dat noodzakelijk is om een geharmoniseerde toepassing van deze verordening te waarborgen en alleen voor zover nodig om te voorkomen dat uiteenlopende praktijken de interne markt voor marktdeelnemers fragmenteren, kan de Commissie uitvoeringshandelingen vaststellen met nadere bepalingen over de wijze waarop marktdeelnemers de in dit hoofdstuk vastgestelde verplichtingen moeten nakomen en de in dit hoofdstuk vastgestelde rechten moeten uitoefenen.
Die uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 90, lid 3, bedoelde onderzoeksprocedure.
HOOFDSTUK IV
EUROPESE BEOORDELINGSDOCUMENTEN
```

### eu-construction-products-regulation-2024-3110 p-b902eb635713bab7f7e5b562 (cited by lk-90cb0737-23e4-4e76-9ae9-82bccafcc840)

```text
Artikel 31
Europese beoordelingsdocumenten
1. De methoden en criteria voor de beoordeling van de prestaties van producten, met inbegrip van gebruikte producten, met betrekking tot hun essentiële kenmerken kunnen worden vastgesteld in Europese beoordelingsdocumenten, mits de producten niet vallen onder:
a)
een geharmoniseerde norm die verplicht is gesteld bij een uitvoeringshandeling zoals bedoeld in artikel 5, lid 8;
b)
een uitvoeringshandeling zoals bedoeld in artikel 6, lid 1, of
c)
een geharmoniseerde norm die overeenkomstig een normalisatieverzoek zoals bedoeld in artikel 5, lid 2, binnen een termijn van minder dan één jaar moet worden geleverd.
2. Een product wordt niet geacht onder de in lid 1 bedoelde geharmoniseerde normen of uitvoeringshandelingen te vallen indien:
a)
het aangegeven gebruik van het product buiten het toepassingsgebied van het in de geharmoniseerde norm of de uitvoeringshandeling vastgestelde beoogde gebruik valt;
b)
de gebruikte materialen niet identiek zijn aan de materialen die overeenkomstig de geharmoniseerde norm of de uitvoeringshandeling moeten worden gebruikt, of
c)
de in de geharmoniseerde norm of uitvoeringshandeling beschreven beoordelingsmethode niet geschikt is voor dat product.
3. Na een verzoek om een Europese technische beoordeling door een fabrikant, een groep fabrikanten of een organisatie van fabrikanten, of op initiatief van de Commissie, kan de organisatie van TBI’s in overleg met de Commissie een Europees beoordelingsdocument opstellen en vaststellen.
De fundamentele eisen voor bouwwerken in bijlage I en de lijst van vooraf bepaalde essentiële milieukenmerken in bijlage II vormen de basis voor de opstelling van Europese beoordelingsdocumenten. Bij de ontwikkeling en vaststelling van een Europees beoordelingsdocument worden de beginselen en de procedure van artikel 32 gevolgd.
4. Er worden geen Europese beoordelingsdocumenten opgesteld met betrekking tot een essentieel kenmerk van, of een beoordelingsmethode voor, een product wanneer er voor dat specifieke product een ander Europees beoordelingsdocument bestaat dat hetzelfde essentiële kenmerk of dezelfde beoordelingsmethode bestrijkt en waarvan het referentienummer hetzij reeds in het Publicatieblad van de Europese Unie is bekendgemaakt, hetzij overeenkomstig artikel 34, lid 1, ter beoordeling aan de Commissie is voorgelegd.
5. De organisatie van TBI’s en de Commissie kunnen verzoeken tot ontwikkeling van een Europees beoordelingsdocument samenvoegen of afwijzen overeenkomstig punt 5 van bijlage VI.
```

### eu-construction-products-regulation-2024-3110 p-5afb8d1f2ddd39c471dbe48f (context by lk-90cb0737-23e4-4e76-9ae9-82bccafcc840, lk-b89e8da3-c7f3-4f78-9ac8-000000000007, lk-b89e8da3-c7f3-4f78-9ac8-000000000008, lk-b89e8da3-c7f3-4f78-9ac8-000000000009)

```text
6. Vanaf de datum van verplichte toepassing van een overeenkomstig artikel 5, lid 8, of artikel 6, lid 1, vastgestelde geharmoniseerde technische specificatie van toepassing wordt voor hetzelfde product en hetzelfde beoogde gebruik als een Europees beoordelingsdocument, wordt het Europees beoordelingsdocument niet langer gebruikt voor de toepassing van deze verordening. In dat geval schrapt de Commissie het referentienummer van het Europees beoordelingsdocument uit het Publicatieblad van de Europese Unie.
7. Europese beoordelingsdocumenten vormen de basis voor de in artikel 37 bedoelde Europese technische beoordelingen.
```

### eu-construction-products-regulation-2024-3110 p-9302b8161d4f61fc358fbccf (cited by lk-b89e8da3-c7f3-4f78-9ac8-000000000007, lk-b89e8da3-c7f3-4f78-9ac8-000000000008, lk-b89e8da3-c7f3-4f78-9ac8-000000000009)

```text
Artikel 32
Beginselen en procedure voor de ontwikkeling en vaststelling van Europese beoordelingsdocumenten
1. Bij de ontwikkeling en vaststelling van Europese beoordelingsdocumenten volgen individuele TBI’s en de organisatie van TBI’s de procedure van bijlage VI.
2. Bij de ontwikkeling en vaststelling van Europese beoordelingsdocumenten moeten individuele TBI’s en de organisatie van TBI’s:
a)
transparant zijn ten aanzien van de lidstaten, de betrokken fabrikant en andere fabrikanten of belanghebbenden die om informatie verzoeken;
b)
vertrouwelijke informatie alleen aan de Commissie vrijgeven wanneer dat nodig is om te beoordelen of een Europees beoordelingsdocument voldoet aan de wettelijke bepalingen en om het handelsgeheim en de vertrouwelijkheid te beschermen;
c)
passende verplichte termijnen opgeven teneinde onnodige vertragingen te voorkomen;
d)
een adequate deelname van de lidstaten en de Commissie mogelijk maken;
e)
voor de fabrikant kosteneffectief zijn, en
f)
voldoende collegialiteit en coördinatie tussen de voor het betrokken product aangemelde TBI’s waarborgen.
Bij het afwegen van de in de punten a) en b), van de eerste alinea vastgestelde vereisten is het ten minste mogelijk de naam van het product bekend te maken in de fase van goedkeuring en mededeling van het werkprogramma, zoals uiteengezet in punt 3 van bijlage VI, en de gedetailleerde inhoud van het in punt 8 van bijlage VI opgenomen ontwerp van Europees beoordelingsdocument bekend te maken.
3. De TBI’s dragen samen met de organisatie van TBI’s de volledige kosten voor de ontwikkeling en vaststelling van Europese beoordelingsdocumenten, tenzij de Commissie het initiatief tot de ontwikkeling neemt.
4. De TBI’s en de organisatie van TBI’s vermijden een wildgroei van Europese beoordelingsdocumenten wanneer er geen technische rechtvaardiging is om een onderscheid te maken tussen producten. Zij geven met name de voorkeur aan de uitbreiding van het toepassingsgebied van een bestaand Europees beoordelingsdocument boven het creëren van nieuwe Europese beoordelingsdocumenten.
5. De Commissie is bevoegd om, na overleg met de organisatie van TBI’s, overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen om bijlage VI te wijzigen teneinde aanvullende procedureregels voor de ontwikkeling en vaststelling van Europese beoordelingsdocumenten toe te voegen wanneer dat nodig is om de goede werking van het systeem van Europese beoordelingsdocumenten te waarborgen.
```

### eu-construction-products-regulation-2024-3110 p-7fb312e582b481c0a5eb78db (cited by lk-b89e8da3-c7f3-4f78-9ac8-000000000010, lk-b89e8da3-c7f3-4f78-9ac8-000000000011, lk-b89e8da3-c7f3-4f78-9ac8-000000000012, lk-be836df1-42b0-4b0d-99d1-1b4ba5dab422)

```text
Artikel 36
Formele bezwaren tegen Europese beoordelingsdocumenten
1. Een lidstaat stelt de Commissie in kennis van al het volgende:
a)
wanneer de lidstaat van mening is dat een Europees beoordelingsdocument niet geheel in overeenstemming is met de toepasselijke wettelijke voorschriften of niet voldoet aan de eisen waaraan moet worden voldaan in verband met de essentiële kenmerken die moeten worden bestreken met het oog op de fundamentele eisen voor bouwwerken zoals neergelegd in bijlage I en de vooraf bepaalde essentiële milieukenmerken zoals vermeld in bijlage II;
b)
wanneer hij van mening is dat een Europees beoordelingsdocument aanleiding geeft tot grote bezorgdheid voor de gezondheid en veiligheid van personen, de bescherming van het milieu of de consumentenbescherming;
c)
wanneer hij van mening is dat een Europees beoordelingsdocument niet voldoet aan de vereisten van artikel 31, lid 1.
De betrokken lidstaat motiveert zijn standpunten. De Commissie raadpleegt de andere lidstaten over de door de betrokken lidstaat aan de orde gestelde kwesties.
2. Op basis van de standpunten van alle lidstaten besluit de Commissie of zij de referentienummers van de betrokken Europese beoordelingsdocumenten in het Publicatieblad van de Europese Unie bekendmaakt, niet bekendmaakt, met beperkingen bekendmaakt, handhaaft, met beperkingen handhaaft of intrekt.
3. De Commissie brengt de lidstaten en de organisatie van TBI’s op de hoogte van het in lid 2 bedoelde besluit en verzoekt zo nodig om herziening van het betrokken Europese beoordelingsdocument.
```

### eu-construction-products-regulation-2024-3110 p-9456f76bc505830a91f668b2 (context by lk-be836df1-42b0-4b0d-99d1-1b4ba5dab422)

```text
Artikel 37
Europese technische beoordeling
1. Een Europese technische beoordeling wordt afgegeven door een TBI, nadat een fabrikant daarom heeft verzocht op basis van een Europees beoordelingsdocument, waarvan het referentienummer overeenkomstig artikel 34 in het Publicatieblad van de Europese Unie is bekendgemaakt.
Mits een Europees beoordelingsdocument beschikbaar is waarvan het referentienummer overeenkomstig artikel 34 in het Publicatieblad van de Europese Unie is bekendgemaakt, kan een Europese technische beoordeling zelfs worden afgegeven wanneer er een normalisatieverzoek is ingediend. Een dergelijke afgifte is mogelijk totdat het Europees beoordelingsdocument op grond van artikel 31, lid 6, niet langer wordt gebruikt.
2. Wanneer om een Europese technische beoordeling is verzocht, is de procedure van bijlage VI van toepassing.
3. De Europese technische beoordeling omvat de in niveaus of klassen of door middel van een beschrijving aan te geven prestatie van die essentiële kenmerken waarover de fabrikant en de TBI die het verzoek om een Europese technische beoordeling heeft ontvangen, het voor het aangegeven gebruik eens zijn, en de technische details die nodig zijn voor de uitvoering van het beoordelings- en verificatiesysteem.
De Europese technische beoordeling omvat ook de beoordeling van de prestaties voor de in artikel 15, lid 3, vermelde vooraf bepaalde essentiële milieukenmerken.
4. De Commissie kan uitvoeringshandelingen vaststellen om het formaat van de Europese technische beoordeling vast te stellen.
Die uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 90, lid 3, bedoelde onderzoeksprocedure.
5. Europese technische beoordelingen die zijn afgegeven op basis van een Europees beoordelingsdocument blijven geldig gedurende hetzij vijf jaar na afloop van de in artikel 34, lid 2, bedoelde periode, hetzij vijf jaar nadat het referentienummer van het Europees beoordelingsdocument uit het Publicatieblad van de Europese Unie is geschrapt.
Wanneer het betreffende Europese beoordelingsdocument voor een product op grond van artikel 31, lid 6, niet langer wordt gebruikt, mag dat product niet langer in de handel worden gebracht op basis van een Europese technische beoordeling.
6. Producten die onder een Europees beoordelingsdocument vallen waarvoor een Europese technische beoordeling is afgegeven, kunnen van een CE-markering worden voorzien en aldus dezelfde status krijgen als producten met CE-markering op basis van geharmoniseerde technische specificaties, mits de fabrikant voldoet aan de verplichtingen uit hoofde van deze verordening. Wanneer die verplichtingen betrekking hebben op geharmoniseerde technische specificaties, verwijst de fabrikant in plaats daarvan naar het Europese beoordelingsdocument of, indien de geharmoniseerde technische specificaties ook relevant zijn, daarenboven naar het Europese beoordelingsdocument.
HOOFDSTUK V
TECHNISCHEBEOORDELINGSINSTANTIES
```

