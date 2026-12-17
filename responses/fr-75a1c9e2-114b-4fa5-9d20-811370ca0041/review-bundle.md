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
  "seconds": 13.1,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.2,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 }
]
```

## lk-079d3cba-d1b0-4cb7-b777-42a42cdbf58f

- inputSha256: `3b33db4035b5b43c84287671b3dfdae61302ce03e88cdc401494da78514f00f2`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-079d3cba-d1b0-4cb7-b777-42a42cdbf58f","kind":"obligation","title":"Manufacturer series production conformity procedures","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"De fabrikanten zorgen ervoor dat zij beschikken over procedures om de conformiteit van machines of verwante producten die in serie worden geproduceerd met deze verordening te blijven waarborgen. Er wordt terdege rekening gehouden met veranderingen in het productieproces, het ontwerp of de kenmerken van de machine of het verwante product en veranderingen in de geharmoniseerde normen, in andere technische specificaties of in de gemeenschappelijke specificaties als bedoeld in artikel 20, die als referentie dienen om een machine of verwant product conform te verklaren."}],"actor":{"text":"Manufacturer of series-produced machinery or related products","evidenceIds":["e1"]},"action":{"text":"Maintain procedures to ensure continuing conformity of series-produced products, taking account of changes to production, design, characteristics and referenced standards or specifications.","evidenceIds":["e1"]},"conditions":[{"text":"Series production.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-262465c1-8c19-48a6-8d76-937aeb304e99

- inputSha256: `8470f419f0642979f9b003a5dbf650d525956a8051690b2b9578d25e9bc2764e`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-5f2c07b3f8c1c4072b499566 (context), eu-machinery-regulation-2023-1230/p-86de3e906779fc68a31e6e2a (cited), eu-machinery-regulation-2023-1230/p-c15c353d745fdc07e27fd082 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-262465c1-8c19-48a6-8d76-937aeb304e99","kind":"exception","title":"Exhibition of non-conforming products","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-86de3e906779fc68a31e6e2a","quote":"De lidstaten beletten niet dat een product dat binnen het toepassingsgebied van deze verordening valt en niet met deze verordening in overeenstemming is, op jaarbeurzen of tentoonstellingen, dan wel bij demonstraties en soortgelijke evenementen, wordt tentoongesteld, mits duidelijk zichtbaar is aangegeven dat dat product niet met deze verordening in overeenstemming is en niet op de markt wordt aangeboden voordat het met deze verordening in overeenstemming is gebracht."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-86de3e906779fc68a31e6e2a","quote":"Bij demonstraties worden alle nodige maatregelen getroffen om de bescherming van personen te waarborgen."}],"actor":{"text":"Member State and exhibitor of non-conforming in-scope product","evidenceIds":["e1","e2"]},"action":{"text":"Permit exhibition or demonstration with clearly visible indication of non-conformity and that the product will not be made available until compliant; ensure persons are protected during demonstrations.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Clearly visible notice states non-conformity and that product will not be made available before being brought into conformity; demonstration requires all necessary protective measures for persons.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-770c9cbe-784f-4572-9cdf-0eb09d6e8d36

- inputSha256: `7ff932b9481dd3e04c899c962dc78e8451cbced7259f32adfe3b54ff37ecc0ee`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-24c709e37d5afc75239b913d (context), eu-machinery-regulation-2023-1230/p-edb65e5d714e93ece1711b83 (cited), eu-machinery-regulation-2023-1230/p-e9733704d0f33a86c6bef379 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-770c9cbe-784f-4572-9cdf-0eb09d6e8d36","kind":"deadline","title":"Regulation: type-examination renewal application window","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-edb65e5d714e93ece1711b83","quote":"In het in punt c) bedoelde geval mag de evaluatie slechts tot een vernieuwing van het certificaat van EU-typeonderzoek leiden als de fabrikant de aanvraag ten vroegste twaalf en ten laatste zes maanden vóór de vervaldatum van het certificaat van EU-typeonderzoek indient. Indien de fabrikant de bovengenoemde termijnen niet respecteert, kan de herziening alleen leiden tot een goedkeuring in de vorm van een aanvulling op het oorspronkelijke certificaat van EU-typeonderzoek en is de vervaldatum van het certificaat die van het oorspronkelijke certificaat."}],"actor":{"text":"Manufacturer seeking renewal in the case specified in Annex VII point 7.4(c) or corresponding archived paragraph.","evidenceIds":["e1"]},"action":{"text":"Submit within the stated 12-to-6-month window before expiry for renewal in the case referred to in point c; outside that window the review can only lead to a supplement with original expiry date.","evidenceIds":["e1"]},"conditions":[{"text":"Case referred to in point c; verify the precise renewal procedure and exceptions.","evidenceIds":["e1"]}],"timing":[{"text":"Earliest twelve and latest six months before expiry.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-81315092-dbb1-430a-9f4b-39db3fc62549

- inputSha256: `2c9152ae2e48341db8fae87a3f39d0c9857a849a5e8d3cf24656dfac716aee5d`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-4d07a6a8c47cda6892dbfd0c (context), eu-machinery-regulation-2023-1230/p-4ffba8288747a46191b454be (cited), eu-machinery-regulation-2023-1230/p-78b9bf25a4c06b41cb4b4a78 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-81315092-dbb1-430a-9f4b-39db3fc62549","kind":"exception","title":"Temporary laboratory research machinery exclusion","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-4ffba8288747a46191b454be","quote":"machines of verwante producten die specifiek zijn ontworpen en gebouwd voor onderzoeksdoeleinden voor tijdelijk gebruik in laboratoria;"}],"actor":{"text":"Operator assessing product scope","evidenceIds":["e1"]},"action":{"text":"Exclude machinery specifically designed and built for research purposes for temporary laboratory use.","evidenceIds":["e1"]},"conditions":[{"text":"Machinery specifically designed and built for research purposes for temporary laboratory use.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-83857e1d-373e-4369-b047-8065c90604f2

- inputSha256: `099bb3551dcbcf2e1465aec4e6c123aa9494928078888cd8515b4743790a34f3`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-5784f793e5a2863ad21b4ec6 (context), eu-machinery-regulation-2023-1230/p-2fea25b6d33a34e80a7239de (cited), eu-machinery-regulation-2023-1230/p-399e6c6ef5accefd2a2a9def (context)

```json
{"schemaVersion":"1.1.0","id":"lk-83857e1d-373e-4369-b047-8065c90604f2","kind":"exception","title":"Regulation: module H authorised representative mandate","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-2fea25b6d33a34e80a7239de","quote":"De in punten 3.1, 3.5, 5 en 6 vervatte verplichtingen van de fabrikant kunnen namens en onder de verantwoordelijkheid van de fabrikant worden vervuld door de gemachtigde van de fabrikant, op voorwaarde dat zij in het mandaat gespecificeerd zijn."}],"actor":{"text":"Authorised representative of manufacturer using full quality assurance","evidenceIds":["e1"]},"action":{"text":"May perform obligations in points 3.1, 3.5, 5 and 6 on behalf and responsibility of manufacturer when specified in mandate.","evidenceIds":["e1"]},"conditions":[{"text":"Obligations in points 3.1, 3.5, 5 and 6 are specified in the mandate; representative acts on behalf and responsibility of manufacturer.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-ab1ea1b4-bdf7-438c-99a9-344db4655f00

- inputSha256: `8dc992ecf35ba75fda4f682231ed0f2b246ecb71e75ec8c9633ab8fcd6cfacb7`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-817127f1b6d13ffc79ccd89e (cited), eu-machinery-regulation-2023-1230/p-e0d0a91bb6a3937aacdbac87 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ab1ea1b4-bdf7-438c-99a9-344db4655f00","kind":"obligation","title":"Partly completed machinery technical documentation","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-817127f1b6d13ffc79ccd89e","quote":"Alvorens niet voltooide machines in de handel te brengen, stellen fabrikanten de in bijlage IV, deel B, beschreven technische documentatie op."}],"actor":{"text":"Manufacturer of partly completed machinery","evidenceIds":["e1"]},"action":{"text":"Prepare Annex IV B technical documentation before placing partly completed machinery on the market.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-af52b6b0-05eb-455a-b266-bcf7e8d75349

- inputSha256: `d08a63b1ecf1822947e3d899a98fc938ae14b7046dbeeecac170d383078edb74`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-ecb8fc99edac259e8dd3db0b (context), eu-machinery-regulation-2023-1230/p-2a4158c9e4b2e399c7e1c241 (cited), eu-machinery-regulation-2023-1230/p-5dea659b491805e54a9bd5e6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-af52b6b0-05eb-455a-b266-bcf7e8d75349","kind":"obligation","title":"Cleaning instructions for food cosmetics and pharmaceutical machinery","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-2a4158c9e4b2e399c7e1c241","quote":"In de gebruiksaanwijzing voor machines en verwante producten voor de verwerking van levensmiddelen en machines en verwante producten voor de verwerking van cosmetica en farmaceutische producten moeten de aanbevolen producten en methoden worden vermeld voor het reinigen, desinfecteren en afspoelen ervan; niet alleen van de delen die gemakkelijk te bereiken zijn, maar ook van de delen die onbereikbaar zijn of beter niet kunnen worden bereikt."}],"actor":{"text":"Manufacturer of machinery or related products processing food, cosmetics or pharmaceuticals","evidenceIds":["e1"]},"action":{"text":"Specify recommended cleaning, disinfecting and rinsing products and methods for both easily accessible and inaccessible or better-not-accessed parts.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-b2ce90ab-29a1-4d0b-a758-2ab4dd512c17

- inputSha256: `1c8dbcbe4f67bf2eb2cdf54f8973a8efefaf8c834321fe9364855d49c05cf307`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-41aa8aaa83180edc79199de0 (context), eu-machinery-regulation-2023-1230/p-071c4f0f1431045f864da891 (cited), eu-machinery-regulation-2023-1230/p-e0997c81a3bb7aaf14b72f41 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b2ce90ab-29a1-4d0b-a758-2ab4dd512c17","kind":"obligation","title":"Pesticide application machinery wear-part checks","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-071c4f0f1431045f864da891","quote":"de frequentie van de controles van en de criteria en methode voor de vervanging van onderdelen die aan slijtage onderhevig zijn, zoals spuitdoppen, zeven en filters, en de correcte werking van de machine of het verwante product kunnen beïnvloeden;"}],"actor":{"text":"Manufacturer preparing pesticide machinery instructions","evidenceIds":["e1"]},"action":{"text":"Specify check frequency, replacement criteria and method for wearing parts affecting correct operation, including nozzles, sieves and filters.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-c693a637-67b1-42b9-bced-a057becde17f

- inputSha256: `de1801dd37f81c1ada96c2544c6282b110f8df08117c7677cb2a0ea6a1014345`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-7f2386768b3b0e08a11cdd0e (context), eu-machinery-regulation-2023-1230/p-df437e3373b26629916c80a3 (cited), eu-machinery-regulation-2023-1230/p-f021441384513a461704186c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c693a637-67b1-42b9-bced-a057becde17f","kind":"exception","title":"Continued crisis conformity presumption after emergency measures end","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-df437e3373b26629916c80a3","quote":"In afwijking van artikel 25 bis, lid 3, eerste alinea, worden de in de handel gebrachte of in bedrijf gestelde machines en verwante producten die in overeenstemming zijn met de in lid 1 van dit artikel bedoelde normen of gemeenschappelijke specificaties geacht in overeenstemming te zijn met de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III na het verstrijken of intrekken van een op grond van lid 3 van dit artikel vastgestelde uitvoeringshandeling en na het verstrijken of deactiveren van de noodfase voor de interne markt, tenzij er voldoende redenen zijn om aan te nemen dat de onder die normen of gemeenschappelijke specificaties vallende machines en verwante producten een risico vormen voor de gezondheid of veiligheid van personen."}],"actor":{"text":"Economic operator relying on the crisis standards or common specifications referred to in the provision","evidenceIds":["e1"]},"action":{"text":"Retain the presumption for products placed on the market or put into service meeting those standards or specifications after the specified act and emergency phase end, unless sufficient reasons indicate health or safety risk.","evidenceIds":["e1"]},"conditions":[{"text":"Product placed on market or put into service and compliant with the standards or common specifications referred to in paragraph 1.","evidenceIds":["e1"]}],"exceptions":[{"text":"Sufficient reasons exist to believe the covered products pose a risk to human health or safety.","evidenceIds":["e1"]}],"timing":[{"text":"After expiry or repeal of the implementing act under paragraph 3 and expiry or deactivation of the internal market emergency phase.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-c7d11f65-d04b-4a9b-8dcc-e66a991d7c88

- inputSha256: `789b00870382046dddf104d28c75eb77033c3093073c80840787299702f4994a`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-5e908a5bf994d29495c320cb (context), eu-machinery-regulation-2023-1230/p-41aa8aaa83180edc79199de0 (cited), eu-machinery-regulation-2023-1230/p-071c4f0f1431045f864da891 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c7d11f65-d04b-4a9b-8dcc-e66a991d7c88","kind":"obligation","title":"Prevent pesticide leakage with application function switched off","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-41aa8aaa83180edc79199de0","quote":"De machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat verlies van gewasbeschermingsmiddelen wordt voorkomen wanneer de aanbrengfunctie wordt uitgeschakeld."}],"actor":{"text":"Manufacturer of machinery applying plant protection products","evidenceIds":["e1"]},"action":{"text":"Design and build to prevent loss of plant protection products when application function is switched off.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-f5ef1a3e-01b7-4e31-b954-1d396f24cb8a

- inputSha256: `8ce2e0ad41fd3d90ff1b4ef0e9e4325a53952aa1fe0488812e79a59a4cf2b62d`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-817127f1b6d13ffc79ccd89e (cited), eu-machinery-regulation-2023-1230/p-e0d0a91bb6a3937aacdbac87 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f5ef1a3e-01b7-4e31-b954-1d396f24cb8a","kind":"deadline","title":"Partly completed machinery retention of technical documents and incorporation declaration","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-817127f1b6d13ffc79ccd89e","quote":"De fabrikanten houden de technische documentatie en de EU-inbouwverklaring gedurende ten minste tien jaar nadat de niet voltooide machine in de handel is gebracht ter beschikking van de markttoezichtautoriteiten."}],"actor":{"text":"Manufacturer of partly completed machinery","evidenceIds":["e1"]},"action":{"text":"Keep technical documentation and EU incorporation declaration available to market surveillance authorities for at least ten years after placing on the market.","evidenceIds":["e1"]},"timing":[{"text":"At least ten years after placing on market.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-fd6d5f31-10ae-4eb6-8f50-2b9d1c17d14d

- inputSha256: `699f51453e1e81dbb36e6d3e69107e57190760ff4294dc6be7e4c804a6eecf7c`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-91dba436a5616cd5f65c47c2 (context), eu-machinery-regulation-2023-1230/p-c8c78c7ee9d8b415cbd688c8 (cited), eu-machinery-regulation-2023-1230/p-ac5bb33abc8335856d434bae (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fd6d5f31-10ae-4eb6-8f50-2b9d1c17d14d","kind":"obligation","title":"Union-wide corrective measures","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-c8c78c7ee9d8b415cbd688c8","quote":"De marktdeelnemer zorgt ervoor dat in de hele Unie alle passende corrigerende maatregelen worden toegepast op alle betrokken binnen het toepassingsgebied van deze verordening vallende producten die deze marktdeelnemer op de markt heeft aangeboden."}],"actor":{"text":"Economic operator whose products require corrective measures","evidenceIds":["e1"]},"action":{"text":"Ensure all appropriate corrective measures apply throughout the Union to all affected in-scope products it made available.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-regulation-2023-1230 p-68775b255ea1d217be81a82a (context by lk-079d3cba-d1b0-4cb7-b777-42a42cdbf58f)

```text
Artikel 9
Specifieke harmonisatiewetgeving van de Unie
Indien voor bepaalde producten die binnen het toepassingsgebied van deze verordening vallen, de risico’s die met de essentiële gezondheids- en veiligheidseisen van bijlage III worden aangepakt volledig of gedeeltelijk vallen onder harmonisatiewetgeving van de Unie die specifieker is dan deze verordening, is deze verordening niet van toepassing op dat product voor zover dergelijke risico’s onder die specifieke Uniewetgeving vallen.
HOOFDSTUK II
VERPLICHTINGEN VAN MARKTDEELNEMERS
```

### eu-machinery-regulation-2023-1230 p-a4104fadc3a499dfbb656716 (cited by lk-079d3cba-d1b0-4cb7-b777-42a42cdbf58f)

```text
Artikel 10
Verplichtingen van fabrikanten van machines en verwante producten
1.
Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd.
2.
Voordat zij een machine of verwant product in de handel brengen of in bedrijf stellen, stellen fabrikanten de in bijlage IV, deel A, beschreven technische documentatie op en voeren zij de in artikel 25 bedoelde relevante conformiteitsbeoordelingsprocedure uit of laten deze uitvoeren.
Wanneer door middel van die conformiteitsbeoordelingsprocedure is aangetoond dat de machine of het verwante product voldoet aan de essentiële gezondheids- en veiligheidseisen van bijlage III, stellen de fabrikanten overeenkomstig artikel 21 de EU-conformiteitsverklaring op en brengen zij overeenkomstig artikel 24 de CE-markering aan.
3.
De fabrikanten houden de technische documentatie en de EU-conformiteitsverklaring gedurende ten minste tien jaar nadat de machine of het verwante product in de handel is gebracht of in bedrijf is gesteld ter beschikking van de markttoezichtautoriteiten. In voorkomend geval wordt de in de technische documentatie opgenomen broncode of programmeerlogica op een met redenen omkleed verzoek ter beschikking gesteld van de bevoegde nationale autoriteiten, mits zij die broncode of programmeerlogica nodig hebben om de overeenstemming met de relevante gezondheids- en veiligheidseisen van bijlage III te controleren.
4.
De fabrikanten zorgen ervoor dat zij beschikken over procedures om de conformiteit van machines of verwante producten die in serie worden geproduceerd met deze verordening te blijven waarborgen. Er wordt terdege rekening gehouden met veranderingen in het productieproces, het ontwerp of de kenmerken van de machine of het verwante product en veranderingen in de geharmoniseerde normen, in andere technische specificaties of in de gemeenschappelijke specificaties als bedoeld in artikel 20, die als referentie dienen om een machine of verwant product conform te verklaren.
Indien dit rekening houdend met de risico’s van machines of verwante producten passend wordt geacht, voeren fabrikanten ter bescherming van de gezondheid en veiligheid van de gebruikers steekproeven uit op machines of verwante producten die op de markt worden aangeboden en onderzoeken zij de resultaten hiervan. Zo nodig houden fabrikanten een register bij van klachten, niet-conforme machines of verwante producten en teruggeroepen machines of verwante producten en houden zij de distributeurs op de hoogte van de controle hiervan.
5.
De fabrikanten zorgen ervoor dat op de machines of verwante producten die zij in de handel brengen of in bedrijf stellen, minstens een aanduiding van de machine of het model van het verwante product, de serie of het type, het bouwjaar, dat wil zeggen het jaar waarin het productieproces werd afgerond, en elk bestaand partij- of serienummer, dan wel ander bestaand identificatiemiddel, is aangebracht, of wanneer dit door de omvang of aard van de machine of het verwante product niet mogelijk is, dat de vereiste informatie op de verpakking of in een bij de machine of het verwante product gevoegd document is vermeld.
6.
De fabrikanten vermelden hun naam, geregistreerde handelsnaam of geregistreerd handelsmerk en hun postadres en website, e-mailadres of andere digitale contactgegevens waarop zij bereikbaar zijn op de machine of het verwante product, of wanneer dit niet mogelijk is, op de verpakking of in een bij de machine of het verwante product gevoegd document. Het adres vermeldt één plaats waar contact kan worden opgenomen met de fabrikant. De contactgegevens worden gesteld in een taal die de gebruikers en markttoezichtautoriteiten gemakkelijk kunnen begrijpen.
7.
De fabrikanten zien erop toe dat machines of verwante producten vergezeld gaan van de gebruiksaanwijzing en informatie die zijn vermeld in bijlage III. De gebruiksaanwijzing mag worden verstrekt in digitaal formaat. De gebruiksaanwijzing en informatie geven een duidelijke beschrijving van het productmodel waarop zij betrekking hebben.
Wanneer de gebruiksaanwijzing wordt verstrekt in digitaal formaat, doet de fabrikant het volgende:
a)
```

### eu-machinery-regulation-2023-1230 p-ba72fc77938e68cf91a9bcc3 (context by lk-079d3cba-d1b0-4cb7-b777-42a42cdbf58f, lk-ab1ea1b4-bdf7-438c-99a9-344db4655f00, lk-f5ef1a3e-01b7-4e31-b954-1d396f24cb8a)

```text
op de machine of het verwante product of, wanneer dit niet mogelijk is, op de verpakking ervan of in een begeleidend document aangeven hoe de digitale gebruiksaanwijzing kan worden geraadpleegd;
b)
de gebruiksaanwijzing ter beschikking stellen in een formaat dat de gebruiker in staat stelt de gebruiksaanwijzing af te drukken, te downloaden en op een elektronisch apparaat op te slaan zodat hij of zij deze te allen tijde kan raadplegen, met name bij een storing van de machine of het verwante product; dit vereiste geldt ook wanneer de gebruiksaanwijzing is geïntegreerd in de software van de machine of het verwante product;
c)
de gebruiksaanwijzing online toegankelijk maken gedurende de verwachte levensduur van de machine of het verwante product en gedurende ten minste tien jaar nadat de machine of het verwante product in de handel is gebracht.
Indien de gebruiker hier bij de aankoop om vraagt, verstrekt de fabrikant de gebruiksaanwijzing echter binnen een maand kosteloos op papier.
In het geval van machines of verwante producten die bestemd zijn voor niet-professionele gebruikers of die onder redelijkerwijs voorzienbare omstandigheden door niet-professionele gebruikers kunnen worden gebruikt, ook al zijn zij niet voor hen bestemd, verstrekt de fabrikant op papier de veiligheidsinformatie die essentieel is om de machine of het verwante product in bedrijf te stellen en op een veilige manier te gebruiken.
De gebruiksaanwijzing, de veiligheidsinformatie en de in bijlage III vervatte informatie worden opgesteld in een voor gebruikers gemakkelijk te begrijpen taal, zoals bepaald door de betrokken lidstaat, en zijn duidelijk, begrijpelijk en leesbaar.
8.
De fabrikanten zorgen ervoor dat de machine of het verwante product vergezeld gaat van de in bijlage V, deel A, beschreven EU-conformiteitsverklaring of zij vermelden, als alternatief, het internetadres waarop of de machineleesbare code waarmee die EU-conformiteitsverklaring kan worden geraadpleegd in de gebruiksaanwijzing en de informatie als bepaald in bijlage III.
De digitale EU-conformiteitsverklaring wordt online toegankelijk gemaakt gedurende de verwachte levensduur van de machine of het verwante product en in elk geval gedurende ten minste tien jaar nadat de machine of het verwante product in de handel is gebracht of in bedrijf is gesteld.
9.
Fabrikanten die van mening zijn of redenen hebben om aan te nemen dat een door hen in de handel gebrachte of in bedrijf gestelde machine of een door hen in de handel gebracht of in bedrijf gesteld verwant product niet in overeenstemming is met deze verordening, nemen onmiddellijk de nodige corrigerende maatregelen om die machine of dat verwante product in overeenstemming te brengen, uit de handel te nemen of terug te roepen, zoals van toepassing. Indien de machine of het verwante product een risico oplevert voor de gezondheid of veiligheid van personen en indien passend huisdieren of eigendommen, alsook in voorkomend geval voor het milieu, brengen de fabrikanten bovendien onmiddellijk de bevoegde nationale autoriteiten van de lidstaten waar zij de machine of het verwante product op de markt hebben aangeboden of in bedrijf hebben gesteld hiervan op de hoogte, waarbij zij in het bijzonder de niet-conformiteit en alle getroffen corrigerende maatregelen in detail beschrijven.
10.
Indien een bevoegde nationale autoriteit daar een met redenen omkleed verzoek toe doet, verstrekken de fabrikanten haar op papier of in digitale vorm alle informatie en documentatie die nodig is om de overeenstemming van de machine of het verwante product met deze verordening aan te tonen, in een taal die die autoriteit gemakkelijk kan begrijpen. Op verzoek van die autoriteit verlenen zij medewerking aan alle maatregelen die worden genomen om de risico’s van de machine die of het verwante product dat zij in de handel hebben gebracht of in bedrijf hebben gesteld, weg te nemen.
```

### eu-machinery-regulation-2023-1230 p-5f2c07b3f8c1c4072b499566 (context by lk-262465c1-8c19-48a6-8d76-937aeb304e99)

```text
▼B
```

### eu-machinery-regulation-2023-1230 p-86de3e906779fc68a31e6e2a (cited by lk-262465c1-8c19-48a6-8d76-937aeb304e99)

```text
Artikel 4
Vrij verkeer
1.
Het is de lidstaten niet toegestaan het op de markt aanbieden van producten die binnen het toepassingsgebied van deze verordening vallen, of het in bedrijf stellen van machines of verwante producten die voldoen aan deze verordening, te belemmeren om redenen die verband houden met aspecten die door deze verordening worden geregeld.
2.
De lidstaten beletten niet dat een product dat binnen het toepassingsgebied van deze verordening valt en niet met deze verordening in overeenstemming is, op jaarbeurzen of tentoonstellingen, dan wel bij demonstraties en soortgelijke evenementen, wordt tentoongesteld, mits duidelijk zichtbaar is aangegeven dat dat product niet met deze verordening in overeenstemming is en niet op de markt wordt aangeboden voordat het met deze verordening in overeenstemming is gebracht.
Bij demonstraties worden alle nodige maatregelen getroffen om de bescherming van personen te waarborgen.
```

### eu-machinery-regulation-2023-1230 p-c15c353d745fdc07e27fd082 (context by lk-262465c1-8c19-48a6-8d76-937aeb304e99)

```text
Artikel 5
Bescherming van personen tijdens de installatie of het gebruik van machines of verwante producten
De lidstaten kunnen eisen vaststellen om de bescherming van personen, onder wie werknemers, te waarborgen bij de installatie of het gebruik van machines of verwante producten, mits machines of verwante producten op grond van dergelijke voorschriften niet kunnen worden gewijzigd op een manier die niet in overeenstemming is met deze verordening.
```

### eu-machinery-regulation-2023-1230 p-24c709e37d5afc75239b913d (context by lk-770c9cbe-784f-4572-9cdf-0eb09d6e8d36)

```text
Evaluatieverslag
De aangemelde instantie moet een evaluatieverslag opstellen over de overeenkomstig punt 4 verrichte activiteiten en de resultaten daarvan. Onverminderd haar verplichtingen jegens de aanmeldende autoriteiten, mag de aangemelde instantie de inhoud van dat verslag uitsluitend met instemming van de fabrikant geheel of gedeeltelijk openbaar maken.
6.
Certificaat van EU-typeonderzoek
6.1. Indien het type voldoet aan de toepasselijke essentiële gezondheids- en veiligheidseisen, moet de aangemelde instantie de fabrikant een certificaat van EU-typeonderzoek verstrekken.
De geldigheidsduur van een nieuw certificaat en, in voorkomend geval, van een verlengd certificaat, mag niet meer dan vijf jaar bedragen.
6.2. In het certificaat van EU-typeonderzoek moeten ten minste de volgende gegevens worden opgenomen:
a)
naam, adres en identificatienummer van de aangemelde instantie;
b)
naam en adres van de fabrikant en, indien de aanvraag door de gemachtigde van de fabrikant wordt ingediend, naam en adres van de gemachtigde;
c)
identificatie van de machine of het verwante product waarop het certificaat betrekking heeft (typenummer);
d)
een verklaring dat het type machine of verwant product voldoet aan de toepasselijke essentiële gezondheids- en veiligheidseisen;
e)
als de geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties volledig of gedeeltelijk zijn toegepast, de referenties van die normen of gemeenschappelijke specificaties of delen daarvan;
f)
als andere technische specificaties zijn toegepast, de referenties van die technische specificaties;
g)
```

### eu-machinery-regulation-2023-1230 p-edb65e5d714e93ece1711b83 (cited by lk-770c9cbe-784f-4572-9cdf-0eb09d6e8d36)

```text
de datum van afgifte, de vervaldatum en, in voorkomend geval, de datum (data) van verlenging;
h)
alle voorwaarden die aan de afgifte van het certificaat verbonden zijn.
6.3. Het certificaat van EU-typeonderzoek kan vergezeld gaan van een of meer bijlagen.
6.4. Wanneer het type niet aan de toepasselijke essentiële gezondheids- en veiligheidseisen voldoet, weigert de aangemelde instantie een certificaat van EU-typeonderzoek te verstrekken en brengt zij de aanvrager hiervan op de hoogte met vermelding van de precieze redenen voor de weigering.
7.
Evaluatie van het certificaat van EU-typeonderzoek
7.1. De aangemelde instantie moet zich op de hoogte houden van elke verandering in de algemeen erkende stand van de techniek; indien het goedgekeurde type vanwege deze veranderingen mogelijk niet langer aan de toepasselijke essentiële gezondheids- en veiligheidseisen voldoet, moet zij beoordelen of nader onderzoek nodig is. Als dit het geval is, brengt de aangemelde instantie de fabrikant daarvan op de hoogte.
7.2. De fabrikant moet de aangemelde instantie die de technische documentatie betreffende het certificaat van EU-typeonderzoek bewaart, op de hoogte brengen van elke wijziging van het goedgekeurde type en van elke wijziging van de technische documentatie die van invloed kunnen zijn op de conformiteit van de machine of het verwante product met de toepasselijke essentiële gezondheids- en veiligheidseisen of de voorwaarden voor de geldigheid van dat certificaat. Dergelijke wijzigingen vereisen een aanvullende goedkeuring in de vorm van een aanvulling op het oorspronkelijke certificaat van EU-typeonderzoek.
7.3. De fabrikant moet ervoor zorgen dat de machine of het verwante product blijft voldoen aan de toepasselijke essentiële gezondheids- en veiligheidseisen in het licht van de stand van de techniek.
7.4. De fabrikant moet de aangemelde instantie verzoeken om het certificaat van EU-typeonderzoek te herzien:
a)
in geval van een wijziging van het goedgekeurde type als bedoeld in punt 7.2;
b)
in geval van een wijziging in de stand van de techniek als bedoeld in punt 7.3;
c)
uiterlijk vóór de datum waarop het certificaat verstrijkt.
In het in punt c) bedoelde geval mag de evaluatie slechts tot een vernieuwing van het certificaat van EU-typeonderzoek leiden als de fabrikant de aanvraag ten vroegste twaalf en ten laatste zes maanden vóór de vervaldatum van het certificaat van EU-typeonderzoek indient. Indien de fabrikant de bovengenoemde termijnen niet respecteert, kan de herziening alleen leiden tot een goedkeuring in de vorm van een aanvulling op het oorspronkelijke certificaat van EU-typeonderzoek en is de vervaldatum van het certificaat die van het oorspronkelijke certificaat.
7.5. De aangemelde instantie moet het type machine of verwant product onderzoeken en, indien dat nodig is in het licht van de aangebrachte wijzigingen, de relevante tests verrichten om te verifiëren dat het goedgekeurde type aan de toepasselijke essentiële gezondheids- en veiligheidseisen blijft voldoen. Als de aangemelde instantie zich ervan heeft vergewist dat het goedgekeurde type aan de toepasselijke essentiële gezondheids- en veiligheidseisen blijft voldoen, verlengt zij het certificaat van EU-typeonderzoek of geeft zij een aanvulling af op het oorspronkelijke certificaat van EU-typeonderzoek. De aangemelde instantie moet ervoor zorgen dat de evaluatieprocedure vóór de vervaldatum van het certificaat van EU-typeonderzoek afgerond is.
7.6. Indien de voorwaarden van punt 7.4, punten a) en b), niet vervuld zijn, moet een vereenvoudigde evaluatieprocedure worden toegepast. De fabrikant moet de aangemelde instantie het volgende verstrekken:
```

### eu-machinery-regulation-2023-1230 p-e9733704d0f33a86c6bef379 (context by lk-770c9cbe-784f-4572-9cdf-0eb09d6e8d36)

```text
a)
zijn of haar naam en adres en de gegevens ter identificatie van het betrokken certificaat van EU-typeonderzoek;
b)
de bevestiging dat er geen wijzigingen zijn aangebracht aan het goedgekeurde type bedoeld in punt 7.2, met inbegrip van materialen, onderdelen en subassemblages, noch aan de relevante geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties of andere toegepaste technische specificaties;
c)
de bevestiging dat er geen verandering is geweest in de stand van de techniek bedoeld in punt 7.3; en
d)
indien nog niet verstrekt, kopieën van de huidige producttekeningen en -foto’s, de productmarkering en informatie.
Als de aangemelde instantie heeft bevestigd dat er geen wijziging is aangebracht aan het goedgekeurde type bedoeld in punt 7.2, en dat zich geen verandering heeft voorgedaan in de stand van de techniek bedoeld in punt 7.3, moet de vereenvoudigde evaluatieprocedure worden toegepast en worden de onderzoeken en tests bedoeld in punt 7.5 niet uitgevoerd. In dat geval moet de aangemelde instantie het certificaat van EU-typeonderzoek verlengen.
De kosten die aan de verlenging verbonden zijn, moeten in verhouding staan tot de administratieve lasten die de vereenvoudigde procedure met zich meebrengt.
Indien de aangemelde instantie oordeelt dat zich een verandering in de stand van de techniek bedoeld in punt 7.3 heeft voorgedaan, moet de procedure van punt 7.5 van toepassing zijn.
7.7. Indien de aangemelde instantie naar aanleiding van de evaluatie tot de conclusie komt dat het certificaat van EU-typeonderzoek niet langer geldig is, moet de instantie het certificaat intrekken en moet de fabrikant het in de handel brengen van de machine of het verwante product in kwestie stoppen.
8.
Elke aangemelde instantie moet de autoriteit die haar heeft aangemeld, op de hoogte brengen van de door haar afgegeven of ingetrokken certificaten van EU-typeonderzoek en/of aanvullingen daarop, en moet de autoriteit die haar heeft aangemeld, op gezette tijden of op verzoek een lijst verstrekken van geweigerde, geschorste of anderszins beperkte certificaten en/of aanvullingen daarop.
Elke aangemelde instantie moet de andere aangemelde instanties op de hoogte brengen van de door haar geweigerde, ingetrokken, geschorste of anderszins beperkte certificaten van EU-typeonderzoek en/of aanvullingen daarop alsmede, op verzoek, van de door haar verstrekte certificaten van EU-typeonderzoek en/of aanvullingen daarop.
De Commissie, de lidstaten en de andere aangemelde instanties kunnen op verzoek een kopie van de certificaten van EU-typeonderzoek en aanvullingen daarop ontvangen. De Commissie en de lidstaten kunnen op verzoek een kopie van de technische documentatie en de resultaten van het door de aangemelde instantie verrichte onderzoek ontvangen.
De aangemelde instantie moet een kopie van het certificaat van EU-typeonderzoek, de bijlagen en aanvullingen, alsook het technisch dossier, met inbegrip van de door de fabrikant overgelegde documentatie, bewaren voor een periode van vijf jaar na het einde van de geldigheidsduur van dat certificaat.
9.
De fabrikant houdt tot ten minste tien jaar na het in de handel brengen of in bedrijf stellen van de machine of het verwante product een kopie van het certificaat van EU-typeonderzoek, de bijlagen en aanvullingen, samen met de technische documentatie, ter beschikking van de nationale autoriteiten.
10.
```

### eu-machinery-regulation-2023-1230 p-4d07a6a8c47cda6892dbfd0c (context by lk-81315092-dbb1-430a-9f4b-39db3fc62549)

```text
b)
specifiek voor kermissen of amusementsparken bestemd materieel;
c)
machines en verwante producten die speciaal zijn ontworpen voor gebruik binnen of die gebruikt worden in een kerninstallatie en waarvan de overeenstemming met deze verordening de nucleaire veiligheid van die installatie kan ondermijnen;
d)
wapens, met inbegrip van vuurwapens;
e)
middelen voor vervoer door de lucht, over het water en via het spoor, met uitzondering van machines die op die vervoermiddelen zijn gemonteerd;
f)
luchtvaartproducten, -onderdelen en -apparatuur die binnen het toepassingsgebied van Verordening (EU) 2018/1139 van het Europees Parlement en de Raad ( 1 ) en de definitie van machines in het kader van deze verordening vallen, voor zover Verordening (EU) 2018/1139 betrekking heeft op de relevante essentiële gezondheids- en veiligheidseisen van deze verordening;
g)
motorvoertuigen en aanhangwagens daarvan, alsook systemen, onderdelen en technische eenheden, en voertuigdelen en uitrustingsstukken die voor dergelijke voertuigen zijn ontworpen en gebouwd, die binnen het toepassingsgebied vallen van Verordening (EU) 2018/858, met uitzondering van machines die op die voertuigen zijn gemonteerd;
h)
twee- of driewielige voertuigen en vierwielers, alsook systemen, onderdelen, technische eenheden, voertuigdelen en uitrustingsstukken die voor dergelijke voertuigen zijn ontworpen en gebouwd, die binnen het toepassingsgebied van Verordening (EU) nr. 168/2013 vallen, met uitzondering van machines die op die voertuigen zijn gemonteerd;
i)
landbouw- en bosbouwtrekkers, alsook systemen, onderdelen, technische eenheden, voertuigdelen en uitrustingsstukken die voor dergelijke trekkers zijn ontworpen en gebouwd, die binnen het toepassingsgebied van Verordening (EU) nr. 167/2013 vallen, met uitzondering van machines die op die trekkers zijn gemonteerd;
j)
motorvoertuigen die uitsluitend bestemd zijn voor wedstrijden;
k)
zeeschepen en mobiele offshore-eenheden, alsmede machines die aan boord van dergelijke schepen of eenheden zijn geïnstalleerd;
```

### eu-machinery-regulation-2023-1230 p-4ffba8288747a46191b454be (cited by lk-81315092-dbb1-430a-9f4b-39db3fc62549)

```text
l)
machines of verwante producten die specifiek zijn ontworpen en gebouwd voor militaire of politiedoeleinden;
m)
machines of verwante producten die specifiek zijn ontworpen en gebouwd voor onderzoeksdoeleinden voor tijdelijk gebruik in laboratoria;
n)
mijnliften;
o)
machines of verwante producten voor het verplaatsen van kunstenaars tijdens een optreden;
p)
de volgende elektrische en elektronische producten, voor zover zij binnen het toepassingsgebied van Richtlijn 2014/35/EU of Richtlijn 2014/53/EU vallen:
i)
huishoudelijke apparaten die voor huishoudelijk gebruik zijn bestemd en geen elektronisch bedienbare meubels zijn;
ii)
audio- en videoapparatuur;
iii)
apparatuur die wordt gebruikt in de informatietechnologie;
iv)
gewone kantoormachines, met uitzondering van additieve drukmachines voor het maken van driedimensionale producten;
v)
schakelmaterieel en besturingsapparatuur voor laagspanning;
```

### eu-machinery-regulation-2023-1230 p-78b9bf25a4c06b41cb4b4a78 (context by lk-81315092-dbb1-430a-9f4b-39db3fc62549)

```text
vi)
elektromotoren;
q)
de volgende elektrische hoogspanningsproducten:
i)
schakelmaterieel en besturingsapparatuur;
ii)
transformators.
```

### eu-machinery-regulation-2023-1230 p-5784f793e5a2863ad21b4ec6 (context by lk-83857e1d-373e-4369-b047-8065c90604f2)

```text
3.5. De fabrikant moet de aangemelde instantie die het kwaliteitssysteem heeft goedgekeurd op de hoogte brengen van elke voorgenomen wijziging van het kwaliteitssysteem.
De aangemelde instantie moet de voorgestelde wijzigingen beoordelen en beslissen of het gewijzigde kwaliteitssysteem blijft voldoen aan de in punt 3.2 bedoelde eisen dan wel of een nieuwe beoordeling noodzakelijk is.
Zij moet de fabrikant van haar besluit in kennis stellen. De kennisgeving moet de conclusies van het onderzoek en het met redenen omklede evaluatiebesluit bevatten.
4.
Toezicht onder de verantwoordelijkheid van de aangemelde instantie
4.1. Het toezicht heeft tot doel ervoor te zorgen dat de fabrikant naar behoren voldoet aan de verplichtingen die voortvloeien uit het goedgekeurde kwaliteitssysteem.
4.2. De fabrikant moet de aangemelde instantie voor beoordelingsdoeleinden toegang verlenen tot de ontwerp-, fabricage-, inspectie-, test- en opslagruimten en haar alle nodige informatie verstrekken, met name:
a)
de documentatie over het kwaliteitssysteem;
b)
de kwaliteitsdossiers als bedoeld in het deel van het kwaliteitssysteem dat betrekking heeft op het ontwerp, zoals resultaten van analyses, berekeningen, tests enz.;
c)
de kwaliteitsdossiers als bedoeld in het deel van het kwaliteitssysteem dat betrekking heeft op de vervaardiging, zoals inspectieverslagen, test- en kalibratiegegevens, rapporten betreffende de kwalificaties van het betrokken personeel enz.
4.3. De aangemelde instantie moet periodieke audits verrichten om te controleren of de fabrikant het kwaliteitssysteem onderhoudt en toepast, en de fabrikant een auditverslag verstrekken.
4.4. De aangemelde instantie kan bovendien onaangekondigde bezoeken aan de fabrikant brengen. Bij die bezoeken kan de aangemelde instantie zo nodig producttests verrichten of laten verrichten om te controleren of het kwaliteitssysteem goed functioneert. Zij moet de fabrikant een verslag van het bezoek en, indien tests zijn verricht, een testverslag verstrekken.
5.
CE-markering en EU-conformiteitsverklaring
5.1. De fabrikant moet overeenkomstig deze verordening de vereiste CE-markering en, onder verantwoordelijkheid van de in punt 3.1 bedoelde aangemelde instantie, het identificatienummer van die instantie aanbrengen op elk afzonderlijk product dat aan de toepasselijke eisen van deze verordening voldoet.
5.2. De fabrikant moet voor elk model van machine of verwant product een schriftelijke EU-conformiteitsverklaring opstellen en deze verklaring tot tien jaar na het in de handel brengen of in bedrijf stellen van de machine of het verwante product ter beschikking van de nationale autoriteiten houden. In de EU-conformiteitsverklaring moet worden aangegeven op welk model van machine of verwant product de verklaring betrekking heeft.
Een kopie van de EU-conformiteitsverklaring moet aan de bevoegde autoriteiten worden verstrekt indien zij daarom verzoeken.
```

### eu-machinery-regulation-2023-1230 p-2fea25b6d33a34e80a7239de (cited by lk-83857e1d-373e-4369-b047-8065c90604f2)

```text
6.
De fabrikant moet gedurende ten minste tien jaar nadat de machine of het verwante product in de handel is gebracht of in bedrijf is gesteld de volgende gegevens ter beschikking van de nationale autoriteiten houden:
a)
de in punt 3.1, b), bedoelde technische documentatie;
b)
de in punt 3.1, c), bedoelde documentatie over het kwaliteitssysteem;
c)
de informatie over de in punt 3.5 bedoelde wijzigingen zoals deze zijn goedgekeurd;
d)
de in de punten 3.5, 4.3 en 4.4 bedoelde beslissingen en verslagen van de aangemelde instantie.
7.
Elke aangemelde instantie moet de autoriteit die haar heeft aangemeld op de hoogte brengen van de besluiten betreffende verleende of ingetrokken goedkeuringen voor kwaliteitssystemen en deze autoriteit op gezette tijden of op verzoek een lijst van geweigerde, geschorste of anderszins beperkte besluiten tot goedkeuring van kwaliteitssystemen verstrekken.
Elke aangemelde instantie moet de andere aangemelde instanties op de hoogte brengen van de door haar geweigerde, geschorste of ingetrokken besluiten tot goedkeuring van kwaliteitssystemen alsmede, op verzoek, van de door haar verleende besluiten tot goedkeuring van kwaliteitssystemen.
8.
Gemachtigde
De in punten 3.1, 3.5, 5 en 6 vervatte verplichtingen van de fabrikant kunnen namens en onder de verantwoordelijkheid van de fabrikant worden vervuld door de gemachtigde van de fabrikant, op voorwaarde dat zij in het mandaat gespecificeerd zijn.
BIJLAGE X
CONFORMITEIT OP BASIS VAN EENHEIDSKEURING
(Module G)
1.
```

### eu-machinery-regulation-2023-1230 p-399e6c6ef5accefd2a2a9def (context by lk-83857e1d-373e-4369-b047-8065c90604f2)

```text
Met “conformiteit op basis van eenheidskeuring” wordt de conformiteitsbeoordelingsprocedure bedoeld waarbij de fabrikant de verplichtingen in de punten 2, 3 en 5 nakomt en op geheel eigen verantwoording garandeert en verklaart dat de machine of het verwante product waarop punt 4 van toepassing is, voldoet aan de in bijlage III vermelde essentiële gezondheids- en veiligheidseisen.
2.
Technische documentatie
De fabrikant moet de technische documentatie samenstellen en deze ter beschikking stellen van de in punt 4 bedoelde aangemelde instantie. Aan de hand van deze documentatie moet kunnen worden beoordeeld of de machine of het verwante product voldoet aan de relevante essentiële gezondheids- en veiligheidseisen in bijlage III, en de documentatie moet een adequate risicoanalyse en -beoordeling omvatten. De technische documentatie moet de toepasselijke essentiële gezondheids- en veiligheidseisen vermelden en – voor zover relevant voor de beoordeling – het ontwerp, het vervaardigen en de werking van de machine of het verwante product bestrijken.
De technische documentatie moet, indien van toepassing, ten minste de volgende elementen bevatten:
a)
naam en adres van de fabrikant en, indien de aanvraag door de gemachtigde van de fabrikant wordt ingediend, naam en adres van de gemachtigde;
b)
de technische documentatie voor de te vervaardigen machine-eenheid of verwante producteenheid.
Bovendien moet de technische documentatie, indien van toepassing, ten minste het volgende bevatten:
i)
de in bijlage IV, deel A, punten a) tot en met g), genoemde elementen;
ii)
de documentatie over het kwaliteitssysteem; en
iii)
een schriftelijke verklaring dat er geen gelijkluidende aanvraag bij een andere aangemelde instantie is ingediend.
2.1 De fabrikant moet tot ten minste tien jaar na het in de handel brengen van de machine of het verwante product de technische documentatie ter beschikking houden van de desbetreffende nationale autoriteiten.
3.
Fabricage
De fabrikant moet alle nodige maatregelen nemen om ervoor te zorgen dat het fabricageproces en de monitoring daarvan waarborgt dat de vervaardigde machine of het verwante product voldoet aan de toepasselijke essentiële gezondheids- en veiligheidseisen in bijlage III bij deze verordening.
```

### eu-machinery-regulation-2023-1230 p-817127f1b6d13ffc79ccd89e (cited by lk-ab1ea1b4-bdf7-438c-99a9-344db4655f00, lk-f5ef1a3e-01b7-4e31-b954-1d396f24cb8a)

```text
Artikel 11
Verplichtingen van fabrikanten van niet voltooide machines
1.
Wanneer fabrikanten een niet voltooide machine in de handel brengen, waarborgen zij dat deze overeenkomstig de relevante essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd.
2.
Alvorens niet voltooide machines in de handel te brengen, stellen fabrikanten de in bijlage IV, deel B, beschreven technische documentatie op.
Wanneer in de in bijlage IV, deel B, beschreven technische documentatie is aangetoond dat een niet voltooide machine voldoet aan de relevante essentiële veiligheids- en gezondheidseisen van bijlage III, stellen fabrikanten de EU-inbouwverklaring op overeenkomstig artikel 22.
3.
De fabrikanten houden de technische documentatie en de EU-inbouwverklaring gedurende ten minste tien jaar nadat de niet voltooide machine in de handel is gebracht ter beschikking van de markttoezichtautoriteiten. In voorkomend geval wordt de in de technische documentatie opgenomen broncode of programmeerlogica op een met redenen omkleed verzoek ter beschikking gesteld van de bevoegde nationale autoriteiten, mits zij die broncode of programmeerlogica nodig hebben om de overeenstemming met de relevante essentiële gezondheids- en veiligheidseisen van bijlage III te controleren.
4.
Fabrikanten zorgen ervoor dat zij beschikken over procedures om de conformiteit van een in serie geproduceerde niet voltooide machine met deze verordening te blijven waarborgen. Er wordt terdege rekening gehouden met veranderingen in het productieproces, het ontwerp of de kenmerken van de niet voltooide machine en veranderingen in de geharmoniseerde normen, in andere technische specificaties of in de gemeenschappelijke specificaties als bedoeld in artikel 20, die als referentie dienen om de conformiteit van een niet voltooide machine te verklaren of te verifiëren.
5.
De fabrikanten zorgen ervoor dat op de niet voltooide machines die zij in de handel brengen, minstens een aanduiding van de niet voltooide machine, het bouwjaar, dat wil zeggen het jaar waarin het productieproces werd afgerond, het model en de serie of het type en elk bestaand partij- of serienummer, dan wel een ander bestaand identificatiemiddel, is aangebracht, of wanneer dit door de omvang of aard van de niet voltooide machine niet mogelijk is, dat de vereiste informatie op de verpakking of in een bij de niet voltooide machine gevoegd document is vermeld.
6.
De fabrikanten vermelden hun naam, geregistreerde handelsnaam of geregistreerd handelsmerk en hun postadres en website, e-mailadres of andere digitale contactgegevens waarop zij bereikbaar zijn op de niet voltooide machine, of wanneer dit niet mogelijk is, op de verpakking of in een bij de niet voltooide machine gevoegd document. Het adres vermeldt één plaats waar contact kan worden opgenomen met de fabrikant. De contactgegevens worden gesteld in een taal die de persoon die de niet voltooide machine in een machine inbouwt, en de markttoezichtautoriteiten gemakkelijk kunnen begrijpen.
7.
Fabrikanten zorgen ervoor dat de niet voltooide machine vergezeld gaat van de montagehandleiding in bijlage XI.
De montagehandleiding mag door de fabrikant worden verstrekt in digitaal formaat.
Wanneer de montagehandleiding wordt verstrekt in digitaal formaat, doet de fabrikant het volgende:
a)
```

### eu-machinery-regulation-2023-1230 p-e0d0a91bb6a3937aacdbac87 (context by lk-ab1ea1b4-bdf7-438c-99a9-344db4655f00, lk-f5ef1a3e-01b7-4e31-b954-1d396f24cb8a)

```text
op de niet voltooide machine of, wanneer dit niet mogelijk is, op de verpakking ervan of in een begeleidend document aangeven hoe de digitale montagehandleiding kan worden geraadpleegd;
b)
de gebruiksaanwijzing ter beschikking stellen in een formaat dat de persoon die de niet voltooide machine in een machine inbouwt, in staat stelt de montagehandleiding af te drukken, te downloaden en op een elektronisch apparaat op te slaan zodat hij of zij deze te allen tijde kan raadplegen, met name bij een storing van de niet voltooide machine; dit vereiste geldt ook wanneer de montagehandleiding is geïntegreerd in de software van de niet voltooide machine;
c)
de montagehandleiding online toegankelijk maken gedurende ten minste tien jaar nadat de niet voltooide machine in de handel is gebracht.
Indien de persoon die de niet voltooide machine in een machine inbouwt hierom verzoekt op het ogenblik van aankoop, verstrekt de fabrikant de montagehandleiding echter binnen een maand kosteloos op papier.
De montagehandleiding wordt opgesteld in een voor de persoon die de niet voltooide machine in een machine inbouwt, gemakkelijk te begrijpen taal, zoals bepaald door de betrokken lidstaat, en is duidelijk, begrijpelijk en leesbaar.
8.
De fabrikanten zorgen ervoor dat de niet voltooide machine vergezeld gaat van de in bijlage V, deel B, beschreven EU-inbouwverklaring of, als alternatief, vermelden zij het internetadres waarop of de machineleesbare code waarmee die EU-inbouwverklaring kan worden geraadpleegd in de montagehandleiding als bepaald in bijlage XI.
Digitale EU-inbouwverklaringen worden online toegankelijk gemaakt gedurende ten minste tien jaar nadat de niet voltooide machine in de handel is gebracht.
9.
Fabrikanten die van mening zijn of redenen hebben om aan te nemen dat een door hen in de handel gebrachte niet voltooide machine niet in overeenstemming is met deze verordening, nemen onmiddellijk de nodige corrigerende maatregelen om die niet voltooide machine in overeenstemming te brengen, uit de handel te nemen of terug te roepen, zoals van toepassing. Indien de niet voltooide machine een risico oplevert in verband met de relevante essentiële gezondheids- en veiligheidseisen, brengen de fabrikanten bovendien onmiddellijk de bevoegde nationale autoriteiten van de lidstaten waar zij de niet voltooide machine op de markt hebben aangeboden hiervan op de hoogte, waarbij zij in het bijzonder de niet-conformiteit en alle genomen corrigerende maatregelen in detail beschrijven.
10.
Indien een bevoegde nationale autoriteit daar een met redenen omkleed verzoek toe doet, verstrekken de fabrikanten haar op papier of in digitale vorm alle informatie en documentatie die nodig is om de overeenstemming van de niet voltooide machine met deze verordening aan te tonen, in een taal die die autoriteit gemakkelijk kan begrijpen. Op verzoek van die autoriteit verlenen zij medewerking aan alle maatregelen die worden genomen om de risico’s in verband met de relevante essentiële gezondheids- en veiligheidseisen van de niet voltooide machines die zij in de handel hebben gebracht, weg te nemen.
```

### eu-machinery-regulation-2023-1230 p-ecb8fc99edac259e8dd3db0b (context by lk-af52b6b0-05eb-455a-b266-bcf7e8d75349)

```text
ii)
het gehalte aan gevaarlijke materialen of stoffen in de omgeving van de machine of het verwante product die afkomstig zijn van de machine of het verwante product of van materialen of stoffen die met de machine of het verwante product worden gebruikt;
iii)
de doeltreffendheid van de afvang- of filtratievoorzieningen en de voorwaarden waaraan moet worden voldaan om de doeltreffendheid daarvan in de loop van de tijd te handhaven.
De in de eerste alinea genoemde waarden moeten voor de betreffende machine of het betreffende verwante product daadwerkelijk worden gemeten, dan wel worden vastgesteld op basis van metingen die zijn verricht bij een technisch vergelijkbare machine die of een technisch vergelijkbaar verwant product dat naar de stand van de techniek is vervaardigd.
1.7.5. Verkoopdocumentatie
Verkoopdocumentatie waarin machines of verwante producten worden beschreven, mag niet in tegenspraak zijn met de gebruiksaanwijzing inzake gezondheids- en veiligheidsaspecten. Verkoopdocumentatie waarin de prestatiekenmerken van machines of verwante producten worden beschreven, moet dezelfde gegevens over emissies bevatten als de gebruiksaanwijzing.
2. AANVULLENDE ESSENTIËLE GEZONDHEIDS- EN VEILIGHEIDSEISEN VOOR BEPAALDE CATEGORIEËN MACHINES EN VERWANTE PRODUCTEN
Machines en verwante producten voor de verwerking van levensmiddelen, machines en verwante producten voor de verwerking van cosmetica of farmaceutische producten, draagbare machines en verwante producten die met de hand worden vastgehouden of met de hand worden geleid, draagbare bevestigingswerktuigen en andere slagwerktuigen en verwante producten, alsook machines en verwante producten voor de bewerking van hout en materiaal met gelijkaardige fysieke kenmerken en machines en verwante producten voor het aanbrengen van gewasbeschermingsmiddelen moeten aan alle in dit hoofdstuk opgenomen essentiële gezondheids- en veiligheidseisen voldoen (zie algemene beginselen, punt 4).
2.1. Machines en verwante producten voor de verwerking van levensmiddelen en machines en verwante producten voor de verwerking van cosmetica en farmaceutische producten
2.1.1. Algemeen
Machines en verwante producten voor de verwerking van levensmiddelen en machines en verwante producten voor de verwerking van cosmetica en farmaceutische producten moeten zodanig zijn ontworpen en gebouwd dat risico’s op infectie, ziekte en besmetting worden voorkomen.
Hierbij moet aan de volgende eisen worden voldaan:
a)
materialen die met levensmiddelen, voor menselijke consumptie bestemd water, cosmetica of farmaceutische producten in aanraking komen of bedoeld zijn om daarmee in aanraking te komen, moeten voldoen aan de voorwaarden die in de desbetreffende rechtshandelingen van de Unie zijn neergelegd; de gebruikte machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat deze materialen voor elk gebruik gereinigd kunnen worden; indien dit niet mogelijk is, moeten wegwerponderdelen worden gebruikt;
b)
alle oppervlakken, met uitzondering van de oppervlakken van wegwerponderdelen, die met levensmiddelen, voor menselijke consumptie bestemd water, cosmetica of farmaceutische producten in aanraking komen, moeten:
i)
glad zijn en mogen geen ribbels of spleten bevatten waarin zich organisch materiaal kan ophopen; dit geldt ook voor de verbindingen tussen twee oppervlakken;
ii)
```

### eu-machinery-regulation-2023-1230 p-2a4158c9e4b2e399c7e1c241 (cited by lk-af52b6b0-05eb-455a-b266-bcf7e8d75349)

```text
zodanig zijn ontworpen en gebouwd dat uitstekende delen, randen en uitsparingen voor montage tot een minimum zijn beperkt;
iii)
gemakkelijk gereinigd en gedesinfecteerd kunnen worden, indien nodig na verwijdering van gemakkelijk te demonteren onderdelen; inwendige oppervlakken moeten gebogen zijn en een straal hebben die groot genoeg is om grondige reiniging mogelijk te maken;
c)
uit levensmiddelen, cosmetica of farmaceutische producten en uit reinigings-, ontsmettings- en spoelmiddelen afkomstige vloeistoffen, gassen en aerosolen moeten volledig uit de machines of verwante producten kunnen worden afgevoerd (indien mogelijk door middel van een “reinigingsstand”);
d)
de machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat infiltratie van stoffen, binnendringing door levende wezens, met name door insecten, en ophoping van organisch materiaal in delen die niet gereinigd kunnen worden, wordt voorkomen;
e)
de machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat hulpmiddelen, met inbegrip van de gebruikte smeermiddelen, die een gevaar vormen voor de gezondheid, niet met levensmiddelen of voor menselijke consumptie bestemd water, cosmetica of farmaceutische producten in aanraking kunnen komen; waar nodig moeten de machines en verwante producten zodanig zijn ontworpen en gebouwd dat kan worden nagegaan of voortdurend aan deze eis wordt voldaan.
2.1.2. Gebruiksaanwijzing
In de gebruiksaanwijzing voor machines en verwante producten voor de verwerking van levensmiddelen en machines en verwante producten voor de verwerking van cosmetica en farmaceutische producten moeten de aanbevolen producten en methoden worden vermeld voor het reinigen, desinfecteren en afspoelen ervan; niet alleen van de delen die gemakkelijk te bereiken zijn, maar ook van de delen die onbereikbaar zijn of beter niet kunnen worden bereikt.
2.2. Draagbare machines en verwante producten die met de hand worden vastgehouden of met de hand worden geleid
2.2.1. Algemeen
Draagbare machines en verwante producten die met de hand worden vastgehouden of met de hand worden geleid:
a)
moeten afhankelijk van het type machine of verwant product een steunvlak hebben dat groot genoeg is en genoeg zodanig aangebrachte handvatten en steunen van gepast formaat hebben dat de stabiliteit van de machine of het verwante product in de beoogde bedrijfsomstandigheden verzekerd is;
b)
moeten, tenzij dit technisch onmogelijk is of indien er sprake is van een onafhankelijk bedieningsorgaan en de handvatten niet volkomen veilig kunnen worden losgelaten, voorzien zijn van handmatige bedieningsorganen voor het in werking stellen en stopzetten van de machine of het verwante product, die zodanig zijn aangebracht dat zij door de bediener bediend kunnen worden zonder dat de handvatten hoeven te worden losgelaten;
c)
mogen geen risico met zich meebrengen op het onopzettelijk in werking stellen of in werking blijven van de machine of het verwante product nadat de handvatten door de bediener zijn losgelaten; indien deze eis technisch onhaalbaar is, moeten gelijkwaardige voorzieningen worden getroffen;
```

### eu-machinery-regulation-2023-1230 p-5dea659b491805e54a9bd5e6 (context by lk-af52b6b0-05eb-455a-b266-bcf7e8d75349)

```text
d)
moeten, waar nodig, zicht bieden op de gevarenzone en de werking van de apparatuur en het materiaal dat daarmee wordt bewerkt;
e)
moeten beschikken over een voorziening of een aangesloten uitlaatsysteem met een extractieaansluiting of een gelijkwaardig systeem voor het afvangen of beperken van emissies van gevaarlijke stoffen; deze eis is niet van toepassing indien daardoor een nieuw gevaar tot stand komt noch indien de voornaamste functie van de machine of het verwante product het aanbrengen van gevaarlijke stoffen is, en is evenmin van toepassing op emissies uit inwendige verbrandingsmotoren;
f)
moeten zodanig worden ontworpen en gebouwd dat de handvatten van de draagbare machine of het verwante draagbare product het in werking stellen en stopzetten van de machine of het verwante product eenvoudig maken.
2.2.1.1. Gebruiksaanwijzing
De gebruiksaanwijzing moet de volgende informatie bevatten over de trillingen, uitgedrukt als versnelling (m/s2), die worden overgebracht door draagbare machines of verwante producten die met de hand worden vastgehouden of met de hand worden geleid:
a)
de totale waarde van de trillingen waaraan het hand-armstelsel wordt blootgesteld als gevolg van continue trillingen;
b)
de gemiddelde waarde van de piekamplitude van de versnelling ten gevolge van herhaalde schoktrillingen waaraan het hand-armstelsel wordt blootgesteld;
c)
de onzekerheid van beide metingen.
De in de eerste alinea genoemde waarden moeten voor de betreffende machine of het betreffende verwante product daadwerkelijk worden gemeten, dan wel worden vastgesteld op basis van metingen die zijn verricht bij een technisch vergelijkbare machine die of een technisch vergelijkbaar verwant product dat naar de stand van de techniek is vervaardigd.
Wanneer de geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties niet kunnen worden toegepast, moeten de trillingen worden gemeten met de voor de betreffende machine of het betreffende verwante product meest geschikte meetcode.
De bedrijfsomstandigheden van de machine tijdens de metingen en de voor de metingen gebruikte methoden, of de referentie van de toegepaste geharmoniseerde norm moeten worden gespecificeerd.
2.2.2. Draagbare bevestigings- en andere slagwerktuigen of verwante producten
2.2.2.1. Algemeen
Draagbare bevestigings- en andere slagwerktuigen of verwante producten moeten zodanig zijn ontworpen en gebouwd dat:
```

### eu-machinery-regulation-2023-1230 p-41aa8aaa83180edc79199de0 (cited by lk-b2ce90ab-29a1-4d0b-a758-2ab4dd512c17, lk-c7d11f65-d04b-4a9b-8dcc-e66a991d7c88)

```text
Het aanbrengen van gewasbeschermingsmiddelen moet vanaf de bedienersposten op eenvoudige en nauwkeurige manier kunnen worden gecontroleerd en gemonitord en onmiddellijk kunnen worden stopgezet.
2.4.4.
Vullen en legen
De machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat zij gemakkelijk en nauwkeurig met de benodigde hoeveelheid gewasbeschermingsmiddelen kunnen worden gevuld en tevens gemakkelijk en volledig kunnen worden geleegd, waarbij morsen van gewasbeschermingsmiddelen en verontreiniging van de waterbron tijdens deze handelingen worden voorkomen.
2.4.5.
Aanbrengen van gewasbeschermingsmiddelen
2.4.5.1. Dosering
De machines en verwante producten moeten zijn uitgerust met een voorziening waarmee de dosering gemakkelijk, nauwkeurig en op betrouwbare wijze kan worden afgestemd.
2.4.5.2. Verspreiding, afzetting en drift van gewasbeschermingsmiddelen
De machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat gewasbeschermingsmiddelen over de doelgebieden worden verspreid, verliezen op andere gebieden tot een minimum worden beperkt en drift van gewasbeschermingsmiddelen in het milieu wordt voorkomen. In voorkomend geval moet worden gezorgd voor een gelijkmatige verspreiding en homogene afzetting.
2.4.5.3. Tests
Om te verifiëren of de relevante onderdelen van de machines en verwante producten aan de eisen van de punten 2.4.5.1 en 2.4.5.2 voldoen, moet de fabrikant voor elk type machine en verwant product in kwestie passende tests verrichten of laten verrichten.
2.4.5.4. Verliezen bij stilstand
De machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat verlies van gewasbeschermingsmiddelen wordt voorkomen wanneer de aanbrengfunctie wordt uitgeschakeld.
2.4.6.
Onderhoud
2.4.6.1. Reiniging
De machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat zij gemakkelijk en grondig kunnen worden gereinigd zonder dat het milieu daarbij wordt verontreinigd.
2.4.6.2. Onderhoudsbeurten
De machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat versleten onderdelen gemakkelijk kunnen worden vervangen zonder dat het milieu daarbij wordt verontreinigd.
```

### eu-machinery-regulation-2023-1230 p-071c4f0f1431045f864da891 (cited by lk-b2ce90ab-29a1-4d0b-a758-2ab4dd512c17, lk-c7d11f65-d04b-4a9b-8dcc-e66a991d7c88)

```text
2.4.7.
Inspecties
De nodige meetinstrumenten moeten gemakkelijk op de machines en verwante producten kunnen worden aangesloten om de correcte werking van de machines en verwante producten te controleren.
2.4.8.
Markering van spuitdoppen, zeven en filters
Spuitdoppen, zeven en filters moeten gemarkeerd worden zodat duidelijk is om welk type en om welke maat het gaat.
2.4.9.
Aanduiding van het gebruikte gewasbeschermingsmiddel
In voorkomend geval moeten de machines en verwante producten een specifieke plaats hebben waar de bediener de naam kan aanbrengen van het gewasbeschermingsmiddel dat op het betreffende moment in gebruik is.
2.4.10.
Gebruiksaanwijzing
De gebruiksaanwijzing moet de volgende informatie bevatten:
a)
de voorzorgsmaatregelen die bij het mengen, laden, aanbrengen, legen en reinigen, alsook bij onderhoudsbeurten en vervoer moeten worden genomen om verontreiniging van het milieu te voorkomen;
b)
gedetailleerde gebruiksomstandigheden voor de verschillende beoogde gebruiksomgevingen, met inbegrip van de daarmee gepaard gaande voorbereiding en de vereiste afstelling om ervoor te zorgen dat het gewasbeschermingsmiddel wordt afgezet op de doelgebieden, dat verliezen op andere gebieden tot een minimum worden beperkt en dat drift van pesticiden in het milieu wordt voorkomen, en, in voorkomend geval, om te zorgen voor de gelijkmatige verspreiding en homogene afzetting van het gewasbeschermingsmiddel;
c)
de verschillende typen en maten van spuitdoppen, zeven en filters die met de machine of het verwante product kunnen worden gebruikt;
d)
de frequentie van de controles van en de criteria en methode voor de vervanging van onderdelen die aan slijtage onderhevig zijn, zoals spuitdoppen, zeven en filters, en de correcte werking van de machine of het verwante product kunnen beïnvloeden;
```

### eu-machinery-regulation-2023-1230 p-e0997c81a3bb7aaf14b72f41 (context by lk-b2ce90ab-29a1-4d0b-a758-2ab4dd512c17)

```text
e)
de specificatie van de kalibratie, het dagelijks onderhoud, de voorbereiding voor de winter en andere controles die nodig zijn om de correcte werking van de machine of het verwante product te garanderen;
f)
de typen gewasbeschermingsmiddelen die kunnen leiden tot een incorrecte werking van de machine of het verwante product;
g)
de boodschap dat de bediener te allen tijde op de in punt 2.4.9 bedoelde specifieke plaats de naam moet aanbrengen van het gewasbeschermingsmiddel dat op het betreffende moment in gebruik is;
h)
de aansluiting en het gebruik van speciale apparatuur of toebehoren, en de noodzakelijke voorzorgsmaatregelen die getroffen moeten worden;
i)
de boodschap dat de machine of het verwante product onderworpen kan zijn aan nationale eisen betreffende regelmatige inspectie door bevoegde instanties, zoals is vastgelegd in Richtlijn 2009/128/EG van het Europees Parlement en de Raad ( 5 );
j)
de onderdelen van de machine of het verwante product die geïnspecteerd moeten worden om de correcte werking van de machine of het verwante product te waarborgen;
k)
instructies voor de aansluiting van de nodige meetinstrumenten.
3. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN OM DE RISICO’S IN VERBAND MET DE MOBILITEIT VAN MACHINES OF VERWANTE PRODUCTEN TE VERHELPEN
Machines en verwante producten waaraan risico’s in verband met de mobiliteit verbonden zijn, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
3.1. Algemeen
3.1.1.
Voor de toepassing van dit punt wordt verstaan onder:
a)
```

### eu-machinery-regulation-2023-1230 p-7f2386768b3b0e08a11cdd0e (context by lk-c693a637-67b1-42b9-bced-a057becde17f)

```text
een einddatum van de geldigheid van de vergunning, die niet later mag vallen dan de laatste dag van de periode waarvoor de noodfase voor de interne markt is geactiveerd overeenkomstig artikel 18 van Verordening (EU) 2024/2747;
d)
eventuele specifieke eisen met betrekking tot de noodzaak om een permanente conformiteitsbeoordeling van de machines en de verwante producten in kwestie te waarborgen;
e)
maatregelen die moeten worden genomen na het verstrijken of deactiveren van de noodfase voor de interne markt met betrekking tot de machines of verwante producten in kwestie die in de handel zijn gebracht of in bedrijf zijn gesteld.
7.
In afwijking van de artikelen 4, 23 en 24 worden machines of verwante producten waarvoor overeenkomstig lid 1 van dit artikel een vergunning is verleend, niet voorzien van de CE-markering en is artikel 4 daarop niet van toepassing.
8.
De markttoezichtautoriteiten van een lidstaat waar een vergunning op grond van de leden 1, 2 en 4 van dit artikel geldig is, hebben het recht om op nationaal niveau met betrekking tot dergelijke machines en verwante producten alle corrigerende en beperkende maatregelen te nemen waarin uit hoofde van Verordening (EU) 2019/1020 en deze verordening is voorzien. Zij stellen de Commissie en de markttoezichtautoriteiten van alle andere lidstaten onmiddellijk van die maatregelen in kennis.
9.
Het gebruik van de in de leden 1 tot en met 4 van dit artikel beschreven vergunningsprocedure laat de toepassing van de relevante conformiteitsbeoordelingsprocedures van artikel 25 op het grondgebied van de betrokken lidstaat onverlet.
```

### eu-machinery-regulation-2023-1230 p-df437e3373b26629916c80a3 (cited by lk-c693a637-67b1-42b9-bced-a057becde17f)

```text
Artikel 25 quinquies
Vermoeden van conformiteit op grond van normen en gemeenschappelijke specificaties
1.
Wanneer machines of verwante producten als crisisrelevante goederen zijn aangemerkt, is de Commissie in de volgende gevallen bevoegd om uitvoeringshandelingen vast te stellen waarin passende normen worden opgenomen of gemeenschappelijke specificaties worden bepaald voor dergelijke machines of verwante producten teneinde de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III bij deze verordening te bestrijken:
a)
wanneer er geen referentie van geharmoniseerde normen overeenkomstig Verordening (EU) nr. 1025/2012 is bekendgemaakt in het Publicatieblad van de Europese Unie voor de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III bij deze verordening, en een dergelijke referentie naar verwachting niet binnen een redelijke termijn zal worden bekendgemaakt, of
b)
wanneer ernstige verstoringen van de werking van de interne markt, die hebben geleid tot de activering van de noodfase voor de interne markt overeenkomstig artikel 18 van Verordening (EU) 2024/2747, de fabrikanten aanzienlijk beperken in hun mogelijkheden om gebruik te maken van de geharmoniseerde normen die de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III bij deze verordening bestrijken en waarvan de referenties reeds zijn bekendgemaakt in het Publicatieblad van de Europese Unie overeenkomstig Verordening (EU) nr. 1025/2012.
2.
In de in lid 1 bedoelde uitvoeringshandelingen wordt de meest geschikte alternatieve technische oplossing vastgelegd voor het vestigen van een vermoeden van conformiteit overeenkomstig lid 5. Daartoe kunnen referenties van Europese normen of referenties van relevante toepasselijke nationale of internationale normen in die uitvoeringshandelingen worden bekendgemaakt of, indien er geen Europese norm of relevante toepasselijke nationale of internationale norm bestaat, kunnen in die uitvoeringshandelingen gemeenschappelijke specificaties worden vastgesteld.
3.
De in lid 1 van dit artikel bedoelde uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 48, lid 3, bedoelde onderzoeksprocedure en zijn van toepassing tot de laatste dag van de periode waarin de noodfase voor de interne markt geactiveerd is, tenzij die uitvoeringshandelingen worden gewijzigd of ingetrokken overeenkomstig lid 7 van dit artikel.
4.
Alvorens de in lid 1 van dit artikel bedoelde ontwerpuitvoeringshandeling op te stellen, stelt de Commissie het in artikel 22 van Verordening (EU) nr. 1025/2012 bedoelde comité ervan in kennis dat zij van oordeel is dat aan de voorwaarden van lid 1 van dit artikel is voldaan. Bij het opstellen van die ontwerpuitvoeringshandeling neemt de Commissie de standpunten van relevante instanties of deskundigengroepen die zijn opgezet uit hoofde van deze verordening in aanmerking en raadpleegt zij alle belanghebbenden naar behoren.
5.
Onverminderd artikel 20 worden machines en verwante producten die in overeenstemming zijn met de in lid 1 van dit artikel bedoelde normen of gemeenschappelijke specificaties of delen daarvan, geacht in overeenstemming te zijn met de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III die door die normen, gemeenschappelijke specificaties of delen daarvan worden bestreken. Vanaf de dag na het verstrijken of deactiveren van de noodfase voor de interne markt kunnen fabrikanten niet langer uitgaan van het vermoeden van conformiteit waarin de normen of de gemeenschappelijke specificaties als bedoeld in de in lid 1 van dit artikel bedoelde uitvoeringshandelingen voorzien.
6.
In afwijking van artikel 25 bis, lid 3, eerste alinea, worden de in de handel gebrachte of in bedrijf gestelde machines en verwante producten die in overeenstemming zijn met de in lid 1 van dit artikel bedoelde normen of gemeenschappelijke specificaties geacht in overeenstemming te zijn met de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III na het verstrijken of intrekken van een op grond van lid 3 van dit artikel vastgestelde uitvoeringshandeling en na het verstrijken of deactiveren van de noodfase voor de interne markt, tenzij er voldoende redenen zijn om aan te nemen dat de onder die normen of gemeenschappelijke specificaties vallende machines en verwante producten een risico vormen voor de gezondheid of veiligheid van personen.
7.
Wanneer een lidstaat van oordeel is dat een in lid 1 bedoelde norm of gemeenschappelijke specificatie niet volledig voldoet aan de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III, stelt hij de Commissie daarvan in kennis door middel van een gedetailleerde toelichting. De Commissie beoordeelt die gedetailleerde toelichting en kan zo nodig de uitvoeringshandeling waarin de desbetreffende norm is opgenomen of waarbij de desbetreffende gemeenschappelijke specificatie is vastgesteld, wijzigen of intrekken.
```

### eu-machinery-regulation-2023-1230 p-f021441384513a461704186c (context by lk-c693a637-67b1-42b9-bced-a057becde17f)

```text
Artikel 25 sexies
Prioritering van markttoezichtactiviteiten en wederzijdse bijstand tussen autoriteiten
1.
De lidstaten geven voorrang aan markttoezichtactiviteiten voor machines en verwante producten die zijn opgenomen in de in artikel 25 bis, lid 1, van deze verordening bedoelde uitvoeringshandeling. De Commissie faciliteert de coördinatie van die prioriteringsinspanningen via het uit hoofde van artikel 29 van Verordening (EU) 2019/1020 ingestelde Unienetwerk voor productconformiteit.
2.
De markttoezichtautoriteiten van de lidstaten zorgen ervoor dat alles in het werk wordt gesteld om bijstand te verlenen aan andere markttoezichtautoriteiten tijdens een noodsituatie op de interne markt, onder meer door deskundigenteams in te zetten en uit te zenden om het personeel van markttoezichtautoriteiten die om bijstand verzoeken tijdelijk te versterken, of door logistieke steun te verlenen, zoals versterking van de testcapaciteit voor machines en de verwante producten die in de uitvoeringshandeling van artikel 25 bis, lid 1, zijn opgenomen.
▼B
HOOFDSTUK V
AANMELDING VAN CONFORMITEITSBEOORDELINGSINSTANTIES
```

### eu-machinery-regulation-2023-1230 p-5e908a5bf994d29495c320cb (context by lk-c7d11f65-d04b-4a9b-8dcc-e66a991d7c88)

```text
Machines en verwante producten voor de bewerking van hout en materialen met gelijkaardige fysieke kenmerken moeten aan de volgende eisen voldoen:
a)
de machines en verwante producten moeten zodanig zijn ontworpen, gebouwd of uitgerust dat het te bewerken stuk veilig kan worden geplaatst en geleid; indien het stuk met de hand op een werkbank wordt gehouden, moet de werkbank tijdens de bewerking voldoende stabiliteit bieden en mag zij de verplaatsing van het stuk niet belemmeren;
b)
indien een grote kans bestaat dat de machines of verwante producten worden gebruikt in omstandigheden waarbij stukken in hun geheel of gedeeltelijk kunnen worden uitgeworpen, moeten de machines en verwante producten zodanig zijn ontworpen, gebouwd of uitgerust dat uitwerping wordt voorkomen of, indien dit niet mogelijk is, dat uitgeworpen materiaal geen gevaar vormt voor de bediener en/of andere blootgestelde personen;
c)
de machines en verwante producten moeten zijn uitgerust met een automatische rem die het werktuig binnen voldoende korte tijd tot stilstand brengt wanneer het risico bestaat dat het werktuig wordt aangeraakt terwijl het vertraagt;
d)
wanneer het werktuig deel uitmaakt van een niet geheel automatische machine of een niet geheel automatisch verwant product, moet deze machine of dit verwante product zodanig zijn ontworpen en gebouwd dat het risico op letsel door een ongeval wordt voorkomen of verlaagd.
2.4. Machines en verwante producten voor het aanbrengen van gewasbeschermingsmiddelen
2.4.1.
Voor de toepassing van punt 2.4. wordt verstaan onder:
“machines en verwante producten voor het aanbrengen van gewasbeschermingsmiddelen”: machines of verwante producten die specifiek bedoeld zijn voor het aanbrengen van gewasbeschermingsmiddelen in de zin van artikel 2, lid 1, van Verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad ( 4 ).
2.4.2.
Algemeen
De fabrikant van machines en verwante producten voor het aanbrengen van gewasbeschermingsmiddelen of de gemachtigde van deze fabrikant zorgt ervoor dat een beoordeling wordt uitgevoerd van het risico op onopzettelijke blootstelling van het milieu aan gewasbeschermingsmiddelen, in overeenstemming met de in punt 1 van de algemene beginselen bedoelde risicobeoordelings- en risicobeperkingsprocedure.
Bij het ontwerp en de bouw van machines en verwante producten voor het aanbrengen van gewasbeschermingsmiddelen moet rekening worden gehouden met de resultaten van de in de eerste alinea bedoelde risicobeoordeling, zodat de machines en verwante producten kunnen worden bediend, afgesteld en onderhouden zonder dat het milieu daarbij onopzettelijk aan gewasbeschermingsmiddelen wordt blootgesteld.
Lekkage moeten te allen tijde worden voorkomen.
2.4.3.
Controle en monitoring
```

### eu-machinery-regulation-2023-1230 p-91dba436a5616cd5f65c47c2 (context by lk-fd6d5f31-10ae-4eb6-8f50-2b9d1c17d14d)

```text
Artikel 42
Coördinatie van aangemelde instanties
De Commissie zorgt voor de totstandbrenging en goede werking van passende coördinatie en samenwerking tussen uit hoofde van deze verordening aangemelde instanties in de vorm van een sectorale groep van aangemelde instanties.
Aangemelde instanties nemen rechtstreeks of via aangestelde vertegenwoordigers aan de werkzaamheden van die groep deel.
HOOFDSTUK VI
MARKTTOEZICHT IN DE UNIE EN DE VRIJWARINGSPROCEDURES VAN DE UNIE
```

### eu-machinery-regulation-2023-1230 p-c8c78c7ee9d8b415cbd688c8 (cited by lk-fd6d5f31-10ae-4eb6-8f50-2b9d1c17d14d)

```text
Artikel 43
Procedure op nationaal niveau voor binnen het toepassingsgebied van deze verordening vallende producten die een risico opleveren
1.
Als de markttoezichtautoriteiten van een lidstaat voldoende redenen hebben om aan te nemen dat een binnen het toepassingsgebied van deze verordening vallend product een risico oplevert voor de gezondheid of veiligheid van personen en indien passend huisdieren of eigendommen, alsook in voorkomend geval voor het milieu, voeren zij een evaluatie van het product uit met betrekking tot alle relevante eisen van deze verordening. De desbetreffende marktdeelnemers werken hiertoe op elke vereiste wijze samen met de markttoezichtautoriteiten.
Indien de markttoezichtautoriteiten bij de in de eerste alinea bedoelde evaluatie vaststellen dat het binnen het toepassingsgebied van deze verordening vallende product niet aan de eisen van deze verordening voldoet, verlangen zij onverwijld van de betrokken marktdeelnemer dat die passende en evenredige corrigerende maatregelen treft, als bedoeld in artikel 16, lid 3, van Verordening (EU) 2019/1020, om een einde te maken aan de niet-conformiteit of om de gevaren weg te nemen, of, indien dat niet mogelijk is, om het door de markttoezichtautoriteiten aangegeven risico tot een minimum te beperken binnen een redelijke termijn die evenredig is met de aard van het in de eerste alinea bedoelde risico.
De markttoezichtautoriteiten stellen de desbetreffende aangemelde instantie hiervan op de hoogte.
2.
Indien de markttoezichtautoriteiten van oordeel zijn dat de niet-conformiteit niet tot hun nationale grondgebied beperkt is, brengen zij de Commissie en de andere lidstaten op de hoogte van de resultaten van de evaluatie en van de maatregelen die zij van de marktdeelnemer hebben vereist.
3.
De marktdeelnemer zorgt ervoor dat in de hele Unie alle passende corrigerende maatregelen worden toegepast op alle betrokken binnen het toepassingsgebied van deze verordening vallende producten die deze marktdeelnemer op de markt heeft aangeboden.
4.
Wanneer de desbetreffende marktdeelnemer niet binnen de vastgestelde termijn de in lid 1, tweede alinea, bedoelde corrigerende maatregelen treft, of wanneer de niet-conformiteit als bedoeld in lid 1, tweede alinea, of het risico als bedoeld in lid 1, eerste alinea, blijft bestaan, zorgen de markttoezichtautoriteiten ervoor dat het betrokken product uit de handel wordt genomen of wordt teruggeroepen, of dat het op de markt aanbieden ervan wordt verboden of beperkt. In dergelijke gevallen zorgen de markttoezichtautoriteiten ervoor dat het publiek, de Commissie en de andere lidstaten daarvan onverwijld op de hoogte worden gebracht.
5.
De in lid 4 bedoelde informatie omvat alle bekende bijzonderheden, met name de gegevens die nodig zijn om het niet-conforme binnen het toepassingsgebied van deze verordening vallende product te identificeren en om de oorsprong van dat product, de aard van de beweerde niet-conformiteit en van het risico, en de aard en de duur van de nationale maatregelen vast te stellen, evenals de argumenten die worden aangevoerd door de desbetreffende marktdeelnemer. De markttoezichtautoriteiten vermelden met name of de niet-conformiteit een van de volgende oorzaken heeft:
a)
het product voldoet niet aan de essentiële gezondheids- en veiligheidseisen van bijlage III;
b)
onvolkomenheden in de in artikel 20, lid 1, bedoelde geharmoniseerde normen;
c)
een leemte in de in artikel 20, lid 6, bedoelde gemeenschappelijke specificaties.
```

### eu-machinery-regulation-2023-1230 p-ac5bb33abc8335856d434bae (context by lk-fd6d5f31-10ae-4eb6-8f50-2b9d1c17d14d)

```text
6.
Andere lidstaten dan de lidstaat die de procedure krachtens dit artikel in gang heeft gezet, brengen de Commissie en de andere lidstaten onverwijld op de hoogte van door hen genomen maatregelen en van aanvullende informatie over de niet-conformiteit van het betrokken binnen het toepassingsgebied van deze verordening vallende product waarover zij beschikken, en van hun bezwaren indien zij het niet eens zijn met de genomen nationale maatregel.
7.
Indien binnen drie maanden na de ontvangst van de in lid 4 bedoelde informatie geen bezwaar tegen een voorlopige maatregel van een lidstaat is ingebracht door een lidstaat of de Commissie, wordt die maatregel geacht gerechtvaardigd te zijn.
8.
De lidstaten zorgen ervoor dat onmiddellijk passende beperkende maatregelen worden getroffen ten aanzien van het betrokken product dat binnen het toepassingsgebied van deze verordening valt, bijvoorbeeld de onverwijlde intrekking van dat product.
```

