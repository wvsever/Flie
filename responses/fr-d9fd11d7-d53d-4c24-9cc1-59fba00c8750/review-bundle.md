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
  "seconds": 16.3,
  "detail": "run by the remote factory executor at fe98a7a59185957c1c91d9f5f4ea840cf70a317a"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.5,
  "detail": "run by the remote factory executor at fe98a7a59185957c1c91d9f5f4ea840cf70a317a"
 }
]
```

## lk-22340a39-f583-4649-94a1-649b9e6f085e

- inputSha256: `b336e29368ade4798e480c8625eb5fe90c71d7403d3024e716d8db9d4c4146a8`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-22340a39-f583-4649-94a1-649b9e6f085e","kind":"obligation","title":"CLP Article 4(1): classification before market placement","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"Fabrikanten, importeurs en downstreamgebruikers delen stoffen en mengsels in overeenkomstig titel II alvorens zij ze in de handel brengen."}],"actor":{"text":"Manufacturers, importers and downstream users.","evidenceIds":["e1"]},"action":{"text":"Classify substances and mixtures under Title II.","evidenceIds":["e1"]},"conditions":[{"text":"Placing substances or mixtures on market.","evidenceIds":["e1"]}],"timing":[{"text":"Before market placement.","evidenceIds":["e1"]}],"limitations":["Distinguish supplier from construction firm merely using purchased products.","Archived consolidated wording only; effective period, authentic publication, amendments, exceptions and company applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-3864d79a-ea03-4a8f-8fd3-c3f12ae7701e

- inputSha256: `43d5576dc352da4bd4d5512832926f8c564b65645cdda65287c5a8f1c2c5b895`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-d0f41771cba642cd320a7318 (context), eu-clp-regulation-1272-2008/p-42af2978fd14645258f6be37 (cited), eu-clp-regulation-1272-2008/p-8e8b133d626665d0406ae3b0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3864d79a-ea03-4a8f-8fd3-c3f12ae7701e","kind":"definition","title":"CLP Article 2(18): placing on the market","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-42af2978fd14645258f6be37","quote":"„in de handel brengen”: het aan een derde leveren of beschikbaar stellen, ongeacht of dit tegen betaling dan wel om niet geschiedt. Invoer wordt beschouwd als in de handel brengen;"}],"actor":{"text":"Person assessing a supply or import transaction.","evidenceIds":["e1"]},"action":{"text":"Treat supply or making available to a third party, paid or free, and import as placing on the market for CLP purposes.","evidenceIds":["e1"]},"limitations":["Verify product scope and facts; internal use is not itself third-party supply.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-395543f0-7531-4e06-809b-1ba081b26f72

- inputSha256: `3f930aa21c4dc023337a2bb493d1c23214a5076e74c672d4204af791255f3e8b`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-01b63d64d35d06bd826c7a10 (context), eu-clp-regulation-1272-2008/p-70db84ea2d270ae6b5a8764b (cited), eu-clp-regulation-1272-2008/p-93d9ad5b93252d10a0390712 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-395543f0-7531-4e06-809b-1ba081b26f72","kind":"obligation","title":"CLP Article 18(1): consistent product identification with SDS","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-70db84ea2d270ae6b5a8764b","quote":"Voor de identificatie van de stof of het mengsel wordt dezelfde term gebruikt als in het veiligheidsinformatieblad dat wordt opgesteld overeenkomstig artikel 31 van Verordening (EG) nr. 1907/2006 (hierna „veiligheidsinformatieblad” genoemd), onverminderd artikel 17, lid 2, van deze verordening."}],"actor":{"text":"Suppliers responsible for label identification.","evidenceIds":["e1"]},"action":{"text":"Use same substance or mixture identification term as REACH Article 31 SDS.","evidenceIds":["e1"]},"conditions":[{"text":"Article 17(2) remains unaffected.","evidenceIds":["e1"]}],"limitations":["Verify when SDS is required and detailed identifier criteria.","Archived consolidated wording only; effective period, authentic publication, amendments, exceptions and company applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-5b6d6712-6af2-45f1-bc82-7f6d80b28f98

- inputSha256: `14ff1cb7c1bea638a90a30f57544582f31327c03d49a25320ed17e7f5fc33411`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-769d9662a5b2c3624a051268 (context), eu-clp-regulation-1272-2008/p-cd0ed5b48853f9812d028a62 (cited), eu-clp-regulation-1272-2008/p-d1a2936f6e929413b25e034a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5b6d6712-6af2-45f1-bc82-7f6d80b28f98","kind":"exception","title":"CLP Article 1(3): waste scope exclusion","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cd0ed5b48853f9812d028a62","quote":"Afvalstoffen als omschreven in Richtlijn 2006/12/EG van het Europees Parlement en de Raad van 5 april 2006 betreffende afvalstoffen"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cd0ed5b48853f9812d028a62","quote":"zijn geen stof, mengsel of voorwerp in de zin van artikel 2 van deze verordening."}],"actor":{"text":"Persons assessing CLP scope for waste.","evidenceIds":["e1","e2"]},"action":{"text":"Do not treat waste within the referenced definition as a substance, mixture or article under CLP Article 2.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Material qualifies as waste under applicable waste legislation.","evidenceIds":["e1","e2"]}],"limitations":["Verify current waste directive cross-reference and end-of-waste status; no exemption from waste classification, transport or worker safety requirements.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-5c83a5c2-1632-4c0a-a59a-3bd14e637470

- inputSha256: `e82e9b9f1857503501d4c92b49a96f9b337624a0caf84d9e7f3827b200b4edbf`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-d0f41771cba642cd320a7318 (context), eu-clp-regulation-1272-2008/p-42af2978fd14645258f6be37 (cited), eu-clp-regulation-1272-2008/p-8e8b133d626665d0406ae3b0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5c83a5c2-1632-4c0a-a59a-3bd14e637470","kind":"definition","title":"CLP Article 2(19): downstream user","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-42af2978fd14645258f6be37","quote":"„downstreamgebruiker”: elke in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon, met uitzondering van de fabrikant en de importeur, die een stof als zodanig, of in een mengsel, gebruikt bij zijn industriële activiteiten of beroepsactiviteiten. Distributeurs en consumenten zijn geen downstreamgebruikers."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-42af2978fd14645258f6be37","quote":"Wederimporteurs die vrijgesteld zijn krachtens artikel 2, lid 7, onder c), van Verordening (EG) nr. 1907/2006, worden als downstreamgebruikers beschouwd;"}],"actor":{"text":"Natural or legal person assessing CLP supply-chain role.","evidenceIds":["e1","e2"]},"action":{"text":"Identify professional or industrial substance users established in the Community as downstream users under the specified definition.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Use as substance or in a mixture during industrial or professional activity.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Manufacturers, importers, distributors and consumers excluded; specified exempt reimporters included.","evidenceIds":["e1","e2"]}],"limitations":["A construction business may hold different roles for different transactions; no inference that all supplier obligations apply.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-7f8a8135-131a-4739-b846-f0480c9e29b8

- inputSha256: `816172bd698f47944a6cdc596dbdeeaf42cb7cebdc2cf02a28cce601b4a3f360`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7f8a8135-131a-4739-b846-f0480c9e29b8","kind":"exception","title":"CLP Article 4(6): unchanged composition and upstream classification","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"Bij het vervullen van hun verantwoordelijkheden als bedoeld in de leden 1 en 4, kunnen downstreamgebruikers de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald, mits zij de samenstelling van de stof of het mengsel niet wijzigen."}],"actor":{"text":"Downstream users fulfilling Article 4(1) and (4).","evidenceIds":["e1"]},"action":{"text":"May rely on classification determined under Title II by a supply-chain actor.","evidenceIds":["e1"]},"conditions":[{"text":"Composition not changed.","evidenceIds":["e1"]}],"limitations":["Not an exemption from all CLP duties.","Archived consolidated wording only; effective period, authentic publication, amendments, exceptions and company applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-8c640d01-7b2c-4c8f-a5e3-bde730bb2c00

- inputSha256: `e8472ba2499ff35768e15504f87fa3b1838bf6a4bd174b9b66a61618548f87c1`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8c640d01-7b2c-4c8f-a5e3-bde730bb2c00","kind":"reference","title":"CLP consolidated source: authenticity limitation","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"Onderstaande tekst dient louter ter informatie en is juridisch niet bindend."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek."}],"actor":{"text":"Legal researchers relying on consolidated CLP text.","evidenceIds":["e1","e2"]},"action":{"text":"Use the consolidated text for navigation and verify the authentic Official Journal acts before legal approval.","evidenceIds":["e1","e2"]},"limitations":["Editorial source notice, not an operative statutory duty. No compliance rule.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-8c640d02-7b2c-4c8f-a5e3-bde730bb2c01

- inputSha256: `094a9500dea16db00b5c871af1f4b02cfb977f0e0d67e7a1d91bfbfb4fb753ec`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-d1a2936f6e929413b25e034a (context), eu-clp-regulation-1272-2008/p-d0f41771cba642cd320a7318 (cited), eu-clp-regulation-1272-2008/p-42af2978fd14645258f6be37 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8c640d02-7b2c-4c8f-a5e3-bde730bb2c01","kind":"definition","title":"CLP Article 2(1)–(2): hazard class and category","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d0f41771cba642cd320a7318","quote":"„gevarenklasse”: de aard van het fysische, gezondheids- of milieugevaar;"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d0f41771cba642cd320a7318","quote":"„gevarencategorie”: onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse aan de hand van criteria;"}],"actor":{"text":"Person recording CLP classifications.","evidenceIds":["e1","e2"]},"action":{"text":"Distinguish the nature of the hazard (class) from severity subdivisions within that class (category).","evidenceIds":["e1","e2"]},"limitations":["Preserve actual supplier classification; do not infer category from generic hazard descriptions.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-8c640d07-7b2c-4c8f-a5e3-bde730bb2c06

- inputSha256: `600c843bfe28f8f44a4c3a4711dadc7279a45180b8160911f40d5e4152ee26dc`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-5a02a2746f02d8be13946bee (context), eu-clp-regulation-1272-2008/p-5f11788dd8c44567c7244e4c (cited), eu-clp-regulation-1272-2008/p-b8e05df32417f01ad28538b3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8c640d07-7b2c-4c8f-a5e3-bde730bb2c06","kind":"obligation","title":"CLP Article 25(8): bespoke paint constituent concentration on label","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-5f11788dd8c44567c7244e4c","quote":"In een geval als bedoeld in de eerste alinea wordt, wanneer de concentratie van een mengsel met een unieke formule-identificatie in de naar wens bereide verf meer dan 5 % bedraagt, de concentratie van dat mengsel ook opgenomen in de aanvullende informatie op het etiket van de naar wens bereide verf, naast de unieke formule-identificatie ervan, overeenkomstig bijlage VIII, deel B, punt 3.4."}],"actor":{"text":"Supplier of bespoke paint within Article 25(8).","evidenceIds":["e1"]},"action":{"text":"Include the qualifying mixture concentration next to its UFI in supplementary label information.","evidenceIds":["e1"]},"conditions":[{"text":"First subparagraph of Article 25(8) applies; mixture with UFI exceeds 5% concentration in bespoke paint.","evidenceIds":["e1"]}],"limitations":["Read preceding subparagraph, Annex VIII and effective dates. Not a general labelling duty for painters using finished paint.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-8c640d08-7b2c-4c8f-a5e3-bde730bb2c07

- inputSha256: `42f16f522a95737dc46e839252b7e8fe674ac3c1c59606ff819e4905efa2e128`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-b8e05df32417f01ad28538b3 (context), eu-clp-regulation-1272-2008/p-245c0898b0b47fbb345ce186 (cited), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8c640d08-7b2c-4c8f-a5e3-bde730bb2c07","kind":"obligation","title":"CLP Article 27: hazard statement precedence","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-245c0898b0b47fbb345ce186","quote":"Indien een stof of mengsel in verscheidene gevarenklassen of in verscheidene onderverdelingen van een gevarenklasse is ingedeeld, worden op het etiket alle uit de indeling voortvloeiende gevarenaanduidingen aangebracht, tenzij dat onmiskenbaar leidt tot dubbele of overbodige aanduidingen."}],"actor":{"text":"Supplier responsible for labelling.","evidenceIds":["e1"]},"action":{"text":"Include all hazard statements resulting from classification across multiple classes or subdivisions.","evidenceIds":["e1"]},"exceptions":[{"text":"Clearly duplicate or redundant statements.","evidenceIds":["e1"]}],"limitations":["Use authoritative supplier label and applicable precedence rules.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-clp-regulation-1272-2008 p-61cd2a31e9b52b3136954791 (context by lk-22340a39-f583-4649-94a1-649b9e6f085e, lk-7f8a8135-131a-4739-b846-f0480c9e29b8)

```text
Artikel 3
Gevaarlijke stoffen en mengsels en specificatie van de gevarenklassen
Een stof of mengsel waarvoor de criteria voor fysische gevaren, gezondheidsgevaren of milieugevaren van de delen 2 tot en met 5 van bijlage I vervuld zijn, is gevaarlijk en wordt ingedeeld in de toepasselijke gevarenklassen van die bijlage.
Indien in bijlage I de gevarenklassen onderverdeeld zijn op grond van de blootstellingsroute of de aard van de effecten, wordt de stof of het mengsel volgens die onderverdeling ingedeeld.
```

### eu-clp-regulation-1272-2008 p-d96e06a8aeaa6bdf07a449d1 (cited by lk-22340a39-f583-4649-94a1-649b9e6f085e, lk-7f8a8135-131a-4739-b846-f0480c9e29b8)

```text
Artikel 4
Algemene indelings-, etiketterings- en verpakkingsverplichtingen
1. Fabrikanten, importeurs en downstreamgebruikers delen stoffen en mengsels in overeenkomstig titel II alvorens zij ze in de handel brengen.
2. Onverminderd de in lid 1 bedoelde verplichtingen, delen fabrikanten, producenten van voorwerpen en importeurs stoffen die niet op de markt verkrijgbaar zijn in overeenkomstig titel II:
a) indien een stof op grond van artikel 6, artikel 7, lid 1 of lid 5, artikel 17 of artikel 18 van Verordening (EG) nr. 1907/2006 moet worden geregistreerd;
b) indien een stof op grond van artikel 7, lid 2, of artikel 9 van Verordening (EG) nr. 1907/2006 moet worden aangemeld.
▼M37
3. Indien voor een stof een geharmoniseerde indeling en etikettering overeenkomstig titel V geldt op grond van een vermelding in deel 3 van bijlage VI wordt de stof overeenkomstig die vermelding ingedeeld en wordt de indeling van de stof overeenkomstig titel II voor de onder die vermelding vallende gevarenklassen, onderverdelingen, of vormen of fysische toestanden niet bepaald.
De geharmoniseerde indeling van die stof is van toepassing op alle vormen of fysische toestanden ervan, tenzij een vermelding in deel 3 van bijlage VI bepaalt dat een geharmoniseerde indeling van toepassing is op een specifieke vorm of fysische toestand van die stof.
Wanneer de stof echter ook binnen een of meer gevarenklassen of onderverdelingen daarvan valt of zich in een vorm of fysische toestand bevindt die niet onder een vermelding in bijlage VI, deel 3, valt, wordt voor die gevarenklassen, onderverdelingen en vormen of fysische toestanden de indeling van die stof bepaald overeenkomstig titel II.
▼B
4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen.
5. Bij het vervullen van hun verantwoordelijkheden als bedoeld in lid 4, kunnen distributeurs de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald.
6. Bij het vervullen van hun verantwoordelijkheden als bedoeld in de leden 1 en 4, kunnen downstreamgebruikers de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald, mits zij de samenstelling van de stof of het mengsel niet wijzigen.
7. Een mengsel als bedoeld in bijlage II, deel 2, dat een stof bevat die als gevaarlijk is ingedeeld, mag niet in de handel worden gebracht, tenzij het overeenkomstig titel III is geëtiketteerd.
8. Voor de toepassing van deze verordening worden de in bijlage I, punt 2.1, bedoelde voorwerpen ingedeeld, geëtiketteerd en verpakt overeenkomstig de voorschriften voor stoffen en mengsels, voordat zij in de handel worden gebracht.
9. Leveranciers in een toeleveringsketen werken samen om aan de indelings-, etiketterings- en verpakkingsverplichtingen van deze verordening te voldoen.
10. Stoffen en mengsels worden uitsluitend in de handel gebracht indien zij voldoen aan deze verordening.
▼M37
11. Een stof of mengsel wordt alleen in de handel gebracht als een in de Unie gevestigde leverancier die op het etiket wordt vermeld, tijdens een industriële of beroepsactiviteit voldoet aan de voorschriften van deze verordening met betrekking tot de desbetreffende stoffen of het desbetreffende mengsel.
```

### eu-clp-regulation-1272-2008 p-6cae4502e68066d33c1d5a58 (context by lk-22340a39-f583-4649-94a1-649b9e6f085e, lk-7f8a8135-131a-4739-b846-f0480c9e29b8)

```text
▼B
TITEL II
GEVARENINDELING
HOOFDSTUK 1
Inventarisatie en bestudering van informatie
```

### eu-clp-regulation-1272-2008 p-d0f41771cba642cd320a7318 (cited by lk-3864d79a-ea03-4a8f-8fd3-c3f12ae7701e, lk-5c83a5c2-1632-4c0a-a59a-3bd14e637470, lk-8c640d02-7b2c-4c8f-a5e3-bde730bb2c01)

```text
Artikel 2
Definities
Voor de toepassing van deze verordening gelden de volgende definities:
1. „gevarenklasse”: de aard van het fysische, gezondheids- of milieugevaar;
2. „gevarencategorie”: onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse aan de hand van criteria;
3. „gevarenpictogram”: grafische voorstelling bestaande uit een symbool en andere grafische elementen zoals een kader, een achtergrondpatroon of -kleur, bedoeld om specifieke informatie over het betrokken gevaar te verstrekken;
4. „signaalwoord”: woord ter aanduiding van de relatieve ernst van het gevaar, teneinde de lezer voor een mogelijk gevaar te waarschuwen; de volgende twee niveaus worden onderscheiden:
a) „gevaar”: signaalwoord ter aanduiding van de ernstigere gevarencategorieën;
b) „waarschuwing”: signaalwoord ter aanduiding van de minder ernstige gevarencategorieën;
5. „gevarenaanduiding”: een woordcombinatie die geldt voor een gevarenklasse en -categorie, die de aard van de gevaren van een gevaarlijke stof of een gevaarlijk mengsel omschrijft en, in voorkomend geval, de ernst van het gevaar;
6. „veiligheidsaanbeveling”: een woordcombinatie die omschrijft welke de aanbevolen maatregelen zijn om de schadelijke gevolgen van blootstelling aan een gevaarlijke stof of een gevaarlijk mengsel bij gebruik of verwijdering daarvan zo klein mogelijk te maken of te voorkomen;
7. „stof”: een chemisch element en de verbindingen ervan, zoals zij voorkomen in natuurlijke toestand of bij de vervaardiging ontstaan, met inbegrip van alle additieven die nodig zijn voor het behoud van de stabiliteit ervan en alle onzuiverheden ten gevolge van het toegepaste procedé, doch met uitzondering van elk oplosmiddel dat kan worden afgescheiden zonder aantasting van de stabiliteit van de stof of wijziging van de samenstelling ervan;
8. „mengsel”: een mengsel of oplossing bestaande uit twee of meer stoffen;
9. „voorwerp”: een object waaraan tijdens de productie een speciale vorm, oppervlak of patroon wordt gegeven waardoor zijn functie in hogere mate wordt bepaald dan door zijn chemische samenstelling;
10. „producent van een voorwerp”: elke natuurlijke of rechtspersoon die een voorwerp in de Gemeenschap produceert of assembleert;
11. „polymeer”: een stof die bestaat uit moleculen welke worden gekenmerkt door een opeenvolging van een of meer soorten monomeereenheden. Die moleculen moeten over een reeks molecuulgewichten verdeeld zijn, waarbij de verschillen in molecuulgewicht in de eerste plaats het gevolg zijn van verschillen in het aantal monomeereenheden. Een polymeer bevat het volgende:
a) een gewichtsmeerderheid van moleculen die bestaan uit ten minste drie monomeereenheden die op covalente wijze aan ten minste een andere monomeereenheid of andere reactieve stof zijn gebonden;
b) minder dan een gewichtsmeerderheid aan moleculen van hetzelfde molecuulgewicht.
In deze definitie betekent „monomeereenheid” de gereageerde vorm van een monomeer in een polymeer;
12. „monomeer”: een stof die covalente bindingen kan vormen door herhaalde koppeling van soortgelijke of ongelijke moleculen onder de voorwaarden van de voor dat proces gebruikte polymerisatiereactie;
```

### eu-clp-regulation-1272-2008 p-42af2978fd14645258f6be37 (cited by lk-3864d79a-ea03-4a8f-8fd3-c3f12ae7701e, lk-5c83a5c2-1632-4c0a-a59a-3bd14e637470, lk-8c640d02-7b2c-4c8f-a5e3-bde730bb2c01)

```text
13. „registrant”: de fabrikant, of importeur van een stof, dan wel de producent of importeur van een voorwerp, die een registratie voor een stof indient overeenkomstig Verordening (EG) nr. 1907/2006;
14. „vervaardiging”: productie of extractie van stoffen in natuurlijke toestand;
15. „fabrikant”: een in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon die in de Gemeenschap een stof vervaardigt;
16. „invoer”: het binnen het douanegebied van de Gemeenschap brengen;
17. „importeur”: een in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon die voor de invoer verantwoordelijk is;
18. „in de handel brengen”: het aan een derde leveren of beschikbaar stellen, ongeacht of dit tegen betaling dan wel om niet geschiedt. Invoer wordt beschouwd als in de handel brengen;
19. „downstreamgebruiker”: elke in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon, met uitzondering van de fabrikant en de importeur, die een stof als zodanig, of in een mengsel, gebruikt bij zijn industriële activiteiten of beroepsactiviteiten. Distributeurs en consumenten zijn geen downstreamgebruikers. Wederimporteurs die vrijgesteld zijn krachtens artikel 2, lid 7, onder c), van Verordening (EG) nr. 1907/2006, worden als downstreamgebruikers beschouwd;
20. „distributeur”: elke in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon, met inbegrip van detailhandelaren, die een stof, als zodanig of in een mengsel, uitsluitend bewaart en in de handel brengt ten behoeve van derden;
21. „tussenproduct”: een stof die vervaardigd wordt voor en verbruikt wordt in of gebruikt wordt voor een chemische reactie, om omgezet te worden in een andere stof (hierna „synthese” genoemd);
22. „niet-geïsoleerd tussenproduct”: een tussenproduct dat tijdens de synthese niet opzettelijk wordt verwijderd (behalve voor bemonstering) uit de apparatuur waarin de synthese plaatsvindt. Deze apparatuur omvat het reactievat, de bijbehorende apparatuur en alle apparatuur waar de stof of stoffen tijdens een continue stroming of een batchprocedé doorheen gaan alsook het buizenstelsel voor de overbrenging van het ene vat naar het andere ten behoeve van de volgende reactiestap, maar omvat niet de tanks of andere vaten waarin de stof of stoffen na de vervaardiging worden bewaard;
23. „Agentschap”: het Europees Agentschap voor chemische stoffen, opgericht bij Verordening (EG) nr. 1907/2006;
24. „bevoegde instantie”: de instantie, instanties of organen die de lidstaten hebben aangewezen om de uit deze verordening voortvloeiende verplichtingen uit te voeren;
25. „gebruik”: elke vorm van verwerking, formulering, consumptie, opslag, bewaring, behandeling, overbrenging in containers, overbrenging van de ene container naar de andere, vermenging, vervaardiging van een voorwerp of elke andere toepassing;
26. „leverancier”: een fabrikant, importeur, downstreamgebruiker of distributeur die een stof als zodanig, of in een mengsel, of een mengsel in de handel brengt;
27. „metaallegering”: een macroscopisch homogeen metaal dat bestaat uit twee of meer chemische elementen die dusdanig met elkaar zijn verbonden dat zij niet vlot via mechanische middelen kunnen worden gescheiden. Voor de toepassing van deze verordening worden metaallegeringen als mengsels beschouwd;
28. „UN RTDG”: aanbevelingen van de Verenigde Naties over het vervoer van gevaarlijke goederen;
29. „informatieverstrekker”: de fabrikant of importeur, dan wel de groep fabrikanten of importeurs die informatie verstrekt aan het Agentschap;
30. „wetenschappelijk onderzoek en wetenschappelijke ontwikkeling”: wetenschappelijke proefneming, analyse of chemisch onderzoek in gecontroleerde omstandigheden;
31. „ondergrens”: grenswaarde voor ingedeelde verontreinigingen, additieven of afzonderlijke bestanddelen van een stof of een mengsel, boven welke zij mede bepalen of de stof, respectievelijk het mengsel moet worden ingedeeld;
32. „concentratiegrens”: drempel voor verontreinigingen, additieven of afzonderlijke bestanddelen van een stof of een mengsel, die doorslaggevend kan zijn voor de indeling van de stof, respectievelijk het mengsel;
```

### eu-clp-regulation-1272-2008 p-8e8b133d626665d0406ae3b0 (context by lk-3864d79a-ea03-4a8f-8fd3-c3f12ae7701e, lk-5c83a5c2-1632-4c0a-a59a-3bd14e637470)

```text
33. „onderverdeling”: onderscheid binnen gevarenklassen op basis van de blootstellingsroute of de aard van de effecten;
34. „M-factor”: een vermenigvuldigingsfactor. Deze is van toepassing op de concentratie van een stof die ingedeeld is als gevaarlijk voor het aquatisch milieu, acuut categorie 1 of chronisch categorie 1, en die gebruikt wordt om middels de sommatiemethode de indeling te bepalen van een mengsel waarin de stof aanwezig is;
35. „pakket”: het volledige verpakkingsproduct, bestaande uit de verpakking en de inhoud;
36. „verpakking”: een of meer houders en andere onderdelen of materialen die nodig zijn om de inhoud te bevatten en andere veiligheidsfuncties te vervullen;
37. „tussenverpakking”: verpakkingsmiddel tussen de binnenverpakkingen of de voorwerpen en de buitenverpakking;
▼M37
38. “acutetoxiciteitsschattingen”: numerieke waarden die worden gebruikt om stoffen en mengsels in te delen in een van de vier acutetoxiciteitscategorieën op basis van de orale of dermale blootstellingsroute of blootstellingsroute via inademing;
39. “gegevensdrager”: een streepjescode die, een tweedimensionaal symbool dat of een ander medium voor het automatisch identificeren en lezen van gegevens dat met een apparaat kan worden gelezen;
40. “navulling”: handeling waarbij een consument of een professionele gebruiker een verpakking vult met een gevaarlijke stof die of een gevaarlijk mengsel dat door een leverancier wordt aangeboden in het kader van een handelsactiviteit, al dan niet tegen betaling;
41. “navulpunt”: een plaats waar een leverancier gevaarlijke stoffen of mengsels aanbiedt die consumenten of professionele gebruikers door middel van navulling kunnen kopen, ofwel handmatig ofwel door middel van automatische of semi-automatische apparatuur.
▼B
```

### eu-clp-regulation-1272-2008 p-01b63d64d35d06bd826c7a10 (context by lk-395543f0-7531-4e06-809b-1ba081b26f72)

```text
Artikel 17
Algemene voorschriften
1. Als gevaarlijk ingedeelde stoffen en mengsels die zijn verpakt, worden van een etiket voorzien dat de volgende elementen bevat:
a) de naam, het adres en het telefoonnummer van de leverancier(s);
b) de nominale hoeveelheid van de stof of het mengsel in de aan het publiek aangeboden verpakking, tenzij die hoeveelheid elders op de verpakking wordt vermeld;
c) productidentificaties zoals vermeld in artikel 18;
d) indien toepasselijk, gevarenpictogrammen overeenkomstig artikel 19;
e) indien toepasselijk, signaalwoorden overeenkomstig artikel 20;
f) indien toepasselijk, gevarenaanduidingen overeenkomstig artikel 21;
g) indien toepasselijk, de toepasselijke veiligheidsaanbevelingen overeenkomstig artikel 22;
h) indien toepasselijk, een rubriek voor aanvullende informatie overeenkomstig artikel 25.
2. Het etiket wordt gesteld in de officiële taal of talen van de lidstaat (lidstaten) waar de stof of het mengsel in de handel wordt gebracht, tenzij door de betrokken lidstaat (lidstaten) anders wordt bepaald.
Leveranciers mogen op het etiket meer talen gebruiken dan door de lidstaten wordt vereist, mits in alle gebruikte talen dezelfde gegevens worden vermeld.
```

### eu-clp-regulation-1272-2008 p-70db84ea2d270ae6b5a8764b (cited by lk-395543f0-7531-4e06-809b-1ba081b26f72)

```text
Artikel 18
Productidentificaties
1. Het etiket bevat gegevens aan de hand waarvan de stof of het mengsel kan worden geïdentificeerd (hierna „productidentificaties” genoemd).
Voor de identificatie van de stof of het mengsel wordt dezelfde term gebruikt als in het veiligheidsinformatieblad dat wordt opgesteld overeenkomstig artikel 31 van Verordening (EG) nr. 1907/2006 (hierna „veiligheidsinformatieblad” genoemd), onverminderd artikel 17, lid 2, van deze verordening.
2. De productidentificatie van een stof bestaat ten minste uit het volgende:
a) indien de stof in bijlage VI, deel 3, is opgenomen, een naam en een identificatienummer zoals aldaar vermeld;
b) indien de stof niet in bijlage VI, deel 3, is opgenomen, maar wel in de inventaris van indelingen en etiketteringen, een naam en een identificatienummer zoals aldaar vermeld;
c) indien de stof noch in bijlage VI, deel 3, noch in de inventaris van indelingen en etiketteringen is opgenomen, het door de CAS toegekende nummer, hierna „CAS-nummer” genoemd, en de naam volgens de nomenclatuur van de IUPAC, hierna „IUPAC-nomenclatuur” genoemd, of het CAS-nummer en een andere internationale chemische naam of namen; of
d) indien er geen CAS-nummer beschikbaar is, de naam volgens de IUPAC-nomenclatuur of een andere internationale chemische naam of namen.
Indien de naam volgens de IUPAC-nomenclatuur meer dan 100 tekens lang is, mag een van de andere namen worden gebruikt (gangbare naam, handelsnaam, afkorting) als bedoeld in sectie 2.1.2 van bijlage VI van Verordening (EG) nr. 1907/2006, mits in de kennisgeving overeenkomstig artikel 40 de naam volgens de IUPAC-nomenclatuur en de gebruikte andere naam worden vermeld.
3. De productidentificatie van een mengsel bestaat uit:
a) de handelsnaam of de benaming van het mengsel, en
b) de identiteit van alle stoffen in het mengsel die bijdragen tot de indeling van het mengsel wat betreft acute toxiciteit, huidcorrosie of ernstig oogletsel, mutageniteit in geslachtscellen, kankerverwekkendheid, voortplantingstoxiciteit, sensibilisatie van de luchtwegen of de huid, specifieke doelorgaantoxiciteit (STOT) of aspiratiegevaar.
Indien op grond van het bepaalde onder b) een groot aantal chemische namen zou moeten worden vermeld, kan met vier chemische namen worden volstaan, tenzij meer dan vier namen nodig zijn om de aard en de ernst van de gevaren aan te geven.
Vermeld worden de chemische namen van de stoffen die in eerste instantie aanleiding geven tot de belangrijkste gezondheidsgevaren waarop de indeling en de gekozen bijbehorende gevarenaanduidingen gebaseerd zijn.
```

### eu-clp-regulation-1272-2008 p-93d9ad5b93252d10a0390712 (context by lk-395543f0-7531-4e06-809b-1ba081b26f72)

```text
Artikel 19
Gevarenpictogrammen
1. Het etiket bevat de van toepassing zijnde gevarenpictogrammen, bedoeld om specifieke informatie over het desbetreffende gevaar te verstrekken.
2. Onverminderd artikel 33, voldoen de gevarenpictogrammen aan de voorschriften van bijlage I, punt 1.2.1, en bijlage V.
3. Het gevarenpictogram voor elke specifieke indeling is aangegeven in de tabellen met de etiketteringselementen voor elke gevarenklasse in bijlage I.
```

### eu-clp-regulation-1272-2008 p-769d9662a5b2c3624a051268 (context by lk-5b6d6712-6af2-45f1-bc82-7f6d80b28f98)

```text
►C16 | Rectificatie, PB L 90529, 25.6.2025, blz. 1 (2024/2865)
►C17 | Rectificatie, PB L 90734, 22.9.2025, blz. 1 (2024/1972024/197)
▼B
▼C8
VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 16 december 2008
betreffende de indeling, etikettering en verpakking van stoffen en mengsels, tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006
▼B
(Voor de EER relevante tekst)
TITEL I
ALGEMENE ASPECTEN
```

### eu-clp-regulation-1272-2008 p-cd0ed5b48853f9812d028a62 (cited by lk-5b6d6712-6af2-45f1-bc82-7f6d80b28f98)

```text
Artikel 1
Doel en toepassingsgebied
1. Deze verordening heeft ten doel een hoog niveau van bescherming van de gezondheid van de mens en het milieu alsmede het vrije verkeer van stoffen, mengsels en voorwerpen als bedoeld in artikel 4, lid 8, te waarborgen door:
a) de criteria voor de indeling van stoffen en mengsels en de voorschriften voor de etikettering en verpakking van gevaarlijke stoffen en mengsels te harmoniseren;
b) te voorzien in de verplichting voor:
i) fabrikanten, importeurs en downstreamgebruikers om in de handel gebrachte stoffen en mengsels in te delen;
ii) leveranciers om in de handel gebrachte verpakte stoffen en mengsels te etiketteren en te verpakken;
iii) fabrikanten, producenten van voorwerpen en importeurs om de niet in de handel verkrijgbare stoffen die onder de registratie- of aanmeldingsplicht van Verordening (EG) nr. 1907/2006 vallen, in te delen;
c) te voorzien in de verplichtingen voor fabrikanten en importeurs van stoffen om de indelingen en etiketteringselementen die niet als onderdeel van de registratie overeenkomstig Verordening (EG) nr. 1907/2006 bij het Agentschap zijn ingediend aan het Agentschap te melden;
d) in bijlage VI, deel 3, een lijst van stoffen met op Gemeenschapsniveau geharmoniseerde indelingen en etiketteringselementen op te stellen;
e) een inventaris van indelingen en etiketteringen van stoffen op te stellen, die bestaat uit alle meldingen, indieningen en geharmoniseerde indelingen en etiketteringselementen als bedoeld onder c) en d).
2. Deze verordening is niet van toepassing op:
a) radioactieve stoffen en mengsels die binnen het toepassingsgebied van Richtlijn 96/29/Euratom van de Raad van 13 mei 1996 tot vaststelling van de basisnormen voor de bescherming van de gezondheid der bevolking en der werkers tegen de aan ioniserende straling verbonden gevaren ( 1 ) vallen;
b) stoffen en mengsels die onder douanetoezicht vallen, voor zover zij niet worden bewerkt of verwerkt, en die in tijdelijke opslag zijn, zich in een vrije zone of een vrij entrepot bevinden met het oog op wederuitvoer, of in transito zijn;
c) niet-geïsoleerde tussenproducten;
d) stoffen en mengsels voor wetenschappelijk onderzoek en wetenschappelijke ontwikkeling die niet in de handel verkrijgbaar zijn, voor zover zij onder gecontroleerde omstandigheden worden gebruikt overeenkomstig de communautaire wetgeving inzake de arbeidsplaats en het milieu.
3. Afvalstoffen als omschreven in Richtlijn 2006/12/EG van het Europees Parlement en de Raad van 5 april 2006 betreffende afvalstoffen ( 2 ) zijn geen stof, mengsel of voorwerp in de zin van artikel 2 van deze verordening.
4. De lidstaten kunnen in specifieke gevallen bepaalde stoffen of mengsels van de toepassing van deze verordening vrijstellen wanneer zulks noodzakelijk is in het belang van defensie.
5. Deze verordening is niet van toepassing op de volgende voor de eindgebruiker bestemde stoffen en preparaten in afgewerkte vorm:
a) geneesmiddelen zoals gedefinieerd in Richtlijn 2001/83/EG;
```

### eu-clp-regulation-1272-2008 p-d1a2936f6e929413b25e034a (context by lk-5b6d6712-6af2-45f1-bc82-7f6d80b28f98, lk-8c640d02-7b2c-4c8f-a5e3-bde730bb2c01)

```text
b) geneesmiddelen voor diergeneeskundig gebruik zoals gedefinieerd in Richtlijn 2001/82/EG;
c) cosmetische producten zoals gedefinieerd in Richtlijn 76/768/EEG;
d) medische hulpmiddelen zoals gedefinieerd in de Richtlijnen 90/385/EEG en 93/42/EEG, die invasief zijn of in direct contact komen met het lichaam, en in Richtlijn 98/79/EG;
e) levensmiddelen of diervoeders zoals gedefinieerd in Verordening (EG) nr. 178/2002, mede bij gebruik:
i) als levensmiddelenadditief in waren die binnen het toepassingsgebied van Richtlijn 89/107/EEG vallen;
ii) als aroma in levensmiddelen dat binnen het toepassingsgebied van Richtlijn 88/388/EG en Beschikking 1999/217/EG valt;
iii) als toevoegingsmiddel voor diervoeding dat binnen het toepassingsgebied van Verordening (EG) nr. 1831/2003 valt;
iv) in diervoeding die binnen het toepassingsgebied van Richtlijn 82/471/EEG valt.
6. Behalve waar artikel 33 van toepassing is, geldt deze verordening niet voor het vervoer van gevaarlijke goederen door de lucht, over zee, over de weg, per spoor of over de binnenwateren.
```

### eu-clp-regulation-1272-2008 p-f6d19ee175f54fe6a7e9e417 (cited by lk-8c640d01-7b2c-4c8f-a5e3-bde730bb2c00)

```text
<?xml version="1.0" encoding="UTF-8"?><!DOCTYPE html PUBLIC "-//W3C//DTD XHTML//EN" "xhtml-strict.dtd">
02008R1272 — NL — 01.07.2026 — 031.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B | ►C8 VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels, tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006 ◄ (Voor de EER relevante tekst) (PB L 353 van 31.12.2008, blz. 1)
Gewijzigd bij:
| | Publicatieblad
nr. | blz. | datum
►M1 | VERORDENING (EG) Nr. 790/2009 VAN DE COMMISSIE van 10 augustus 2009 | L 235 | 1 | 5.9.2009
►M2 | VERORDENING (EU) nr. 286/2011 van de Commissie van 10 maart 2011 | L 83 | 1 | 30.3.2011
M3 | VERORDENING (EU) Nr. 618/2012 VAN DE COMMISSIE van 10 juli 2012 | L 179 | 3 | 11.7.2012
►M4 | VERORDENING (EU) Nr. 487/2013 VAN DE COMMISSIE van 8 mei 2013 | L 149 | 1 | 1.6.2013
►M5 | VERORDENING (EU) Nr. 517/2013 VAN DE RAAD van 13 mei 2013 | L 158 | 1 | 10.6.2013
M6 | VERORDENING (EU) Nr. 758/2013 VAN DE COMMISSIE van 7 augustus 2013 | L 216 | 1 | 10.8.2013
M7 | VERORDENING (EU) Nr. 944/2013 VAN DE COMMISSIE van 2 oktober 2013 | L 261 | 5 | 3.10.2013
►M8 | VERORDENING (EU) Nr. 605/2014 VAN DE COMMISSIE van 5 juni 2014 | L 167 | 36 | 6.6.2014
M9 | Gewijzigd bij: VERORDENING (EU) 2015/491 VAN DE COMMISSIE van 23 maart 2015 | L 78 | 12 | 24.3.2015
►M10 | VERORDENING (EU) Nr. 1297/2014 VAN DE COMMISSIE van 5 december 2014 | L 350 | 1 | 6.12.2014
►M11 | VERORDENING (EU) 2015/1221 VAN DE COMMISSIE van 24 juli 2015 | L 197 | 10 | 25.7.2015
►M12 | VERORDENING (EU) 2016/918 VAN DE COMMISSIE van 19 mei 2016 | L 156 | 1 | 14.6.2016
►M13 | VERORDENING (EU) 2016/1179 VAN DE COMMISSIE van 19 juli 2016 | L 195 | 11 | 20.7.2016
```

### eu-clp-regulation-1272-2008 p-405a94abb1020db31e984abe (context by lk-8c640d01-7b2c-4c8f-a5e3-bde730bb2c00)

```text
M14 | VERORDENING (EU) 2017/542 VAN DE COMMISSIE van 22 maart 2017 | L 78 | 1 | 23.3.2017
►M15 | VERORDENING (EU) 2017/776 VAN DE COMMISSIE van 4 mei 2017 | L 116 | 1 | 5.5.2017
►M16 | VERORDENING (EU) 2018/669 VAN DE COMMISSIE van 16 april 2018 | L 115 | 1 | 4.5.2018
M17 | Bericht betreffende de indeling van pek, koolteer, hoge temperatuur als Aquatic Acute 1 en Aquatic Chronic 1 overeenkomstig Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad 2018/C 239/03 | C 239 | 3 | 9.7.2018
►M18 | VERORDENING (EU) 2018/1480 VAN DE COMMISSIE van 4 oktober 2018 | L 251 | 1 | 5.10.2018
►M19 | VERORDENING (EU) 2019/521 VAN DE COMMISSIE van 27 maart 2019 | L 86 | 1 | 28.3.2019
►M20 | VERORDENING (EU) 2019/1243 VAN HET EUROPEES PARLEMENT EN DE RAAD van 20 juni 2019 | L 198 | 241 | 25.7.2019
►M21 | GEDELEGEERDE VERORDENING (EU) 2020/11 VAN DE COMMISSIE van 29 oktober 2019 | L 6 | 8 | 10.1.2020
►M22 | GEDELEGEERDE VERORDENING (EU) 2020/217 van de Commissie van 4 oktober 2019 | L 44 | 1 | 18.2.2020
►M23 | GEDELEGEERDE VERORDENING (EU) 2020/1182 VAN DE COMMISSIE van 19 mei 2020 | L 261 | 2 | 11.8.2020
M24 | GEDELEGEERDE VERORDENING (EU) 2020/1413 VAN DE COMMISSIE van 29 juni 2020 | L 326 | 1 | 8.10.2020
►M25 | GEDELEGEERDE VERORDENING (EU) 2020/1676 VAN DE COMMISSIE van 31 augustus 2020 | L 379 | 1 | 13.11.2020
►M26 | GEDELEGEERDE VERORDENING (EU) 2020/1677 VAN DE COMMISSIE van 31 augustus 2020 | L 379 | 3 | 13.11.2020
►M27 | GEDELEGEERDE VERORDENING (EU) 2021/643 VAN DE COMMISSIE van 3 februari 2021 | L 133 | 5 | 20.4.2021
M28 | GEDELEGEERDE VERORDENING (EU) 2021/797 VAN DE COMMISSIE van 8 maart 2021 | L 176 | 1 | 19.5.2021
►M29 | GEDELEGEERDE VERORDENING (EU) 2021/849 VAN DE COMMISSIE van 11 maart 2021 | L 188 | 27 | 28.5.2021
M30 | GEDELEGEERDE VERORDENING (EU) 2021/1962 VAN DE COMMISSIE van 12 augustus 2021 | L 400 | 16 | 12.11.2021
►M31 | GEDELEGEERDE VERORDENING (EU) 2022/692 VAN DE COMMISSIE van 16 februari 2022 | L 129 | 1 | 3.5.2022
►M32 | GEDELEGEERDE VERORDENING (EU) 2023/707 VAN DE COMMISSIE van 19 december 2022 | L 93 | 7 | 31.3.2023
►M33 | GEDELEGEERDE VERORDENING (EU) 2023/1434 VAN DE COMMISSIE van 25 april 2023 | L 176 | 3 | 11.7.2023
```

### eu-clp-regulation-1272-2008 p-5a02a2746f02d8be13946bee (context by lk-8c640d07-7b2c-4c8f-a5e3-bde730bb2c06)

```text
Artikel 25
Aanvullende informatie op het etiket
1. Indien als gevaarlijk ingedeelde stoffen of mengsels de in bijlage II, punten 1.1 en 1.2, bedoelde fysische of gezondheidseigenschappen hebben, wordt een vermelding opgenomen in de rubriek voor aanvullende informatie op het etiket.
De te gebruiken vermeldingen zijn opgenomen in bijlage II, punten 1.1 en 1.2, en bijlage III, deel 2.
Indien een stof is opgenomen in bijlage VI, deel 3, worden de daarin voor die stof opgenomen aanvullende gevarenaanduidingen opgenomen in de rubriek voor aanvullende informatie op het etiket.
2. Indien als gevaarlijk ingedeelde stoffen of mengsels binnen de werkingssfeer van Richtlijn 91/414/EEG vallen, wordt een vermelding opgenomen in de rubriek voor aanvullende informatie op het etiket.
De vermelding wordt geformuleerd overeenkomstig bijlage II, deel 4, en bijlage III, deel 3, bij deze verordening.
▼M37
3. De leverancier kan in de rubriek voor aanvullende informatie op het etiket andere aanvullende informatie dan bedoeld in de leden 1, 2, en 6 tot en met 9, opnemen, mits die informatie het niet moeilijker maakt de in artikel 17, lid 1, punten a) tot en met g), genoemde etiketteringselementen te onderscheiden en die informatie nadere bijzonderheden verstrekt en niet in tegenspraak is met of twijfel zaait over de geldigheid van de met die etiketteringselementen verstrekte informatie.
▼B
4. Vermeldingen zoals „niet toxisch”, „onschadelijk”, „niet vervuilend”, „milieuvriendelijk” of andere vermeldingen die aangeven dat een stof of mengsel niet gevaarlijk is dan wel andere aanduidingen of aanbevelingen die niet stroken met de indeling van die stof of dat mengsel, mogen niet op het etiket of de verpakking van stoffen en mengsels worden aangebracht.
▼M2 —————
▼B
6. ►M37 De speciale etiketteringsvoorschriften van deel 2 van bijlage II zijn van toepassing op mengsels die stoffen als bedoeld in deel 2 van die bijlage bevatten. ◄
De aanduidingen worden geformuleerd overeenkomstig bijlage III, deel 3, en worden in de rubriek voor aanvullende informatie van het etiket geplaatst.
Op het etiket wordt voorts de in artikel 18 bedoelde productidentificatie vermeld, alsmede de naam, het adres en het telefoonnummer van de leverancier van het mengsel.
▼M21
7. Wanneer de indiener krachtens bijlage VIII een unieke formule-identificatie (Unique Formula Identifier) creëert, moet deze overeenkomstig deel A, punt 5, van die bijlage in de aanvullende informatie op het etiket worden vermeld.
▼M25
8. In het geval van een naar wens bereide verf waarvoor geen indiening overeenkomstig bijlage VIII heeft plaatsgevonden en geen overeenkomstige unieke formule-identificatie is aangemaakt, worden de unieke formule-identificaties van alle in een concentratie van meer dan 0,1 % in de naar wens bereide verf voorkomende mengsels die krachtens artikel 45 moeten worden gemeld, opgenomen in de aanvullende informatie op het etiket van de naar wens bereide verf, bij elkaar en in afnemende volgorde van de concentratie van de mengsels in de naar wens bereide verf, overeenkomstig de bepalingen van bijlage VIII, deel A, punt 5.
```

### eu-clp-regulation-1272-2008 p-5f11788dd8c44567c7244e4c (cited by lk-8c640d07-7b2c-4c8f-a5e3-bde730bb2c06)

```text
In een geval als bedoeld in de eerste alinea wordt, wanneer de concentratie van een mengsel met een unieke formule-identificatie in de naar wens bereide verf meer dan 5 % bedraagt, de concentratie van dat mengsel ook opgenomen in de aanvullende informatie op het etiket van de naar wens bereide verf, naast de unieke formule-identificatie ervan, overeenkomstig bijlage VIII, deel B, punt 3.4.
Voor de toepassing van dit lid wordt onder “naar wens bereide verf” verstaan: een verf die op de plaats van verkoop in beperkte hoeveelheden voor een individuele consument of een professionele gebruiker naar wens wordt geformuleerd door middel van tinten of kleurmenging.
▼M37
9. Etiketteringselementen die voortvloeien uit voorschriften van andere handelingen van de Unie, worden geplaatst in de rubriek voor aanvullende informatie op het etiket.
▼B
```

### eu-clp-regulation-1272-2008 p-b8e05df32417f01ad28538b3 (context by lk-8c640d07-7b2c-4c8f-a5e3-bde730bb2c06, lk-8c640d08-7b2c-4c8f-a5e3-bde730bb2c07)

```text
Artikel 26
Voorrangsbeginselen voor gevarenpictogrammen
1. Indien de indeling van een stof of mengsel aanleiding zou geven tot meer dan één gevarenpictogram op het etiket, gelden de volgende voorrangsregels teneinde het aantal vereiste gevarenpictogrammen te beperken:
a) indien het gevarenpictogram „GHS01” van toepassing is, is het gebruik van de gevarenpictogrammen „GHS02” en „GHS03” facultatief, uitgezonderd in gevallen waarin meer dan een van deze gevarenpictogrammen verplicht is;
b) indien het gevarenpictogram „GHS06” van toepassing is, wordt het gevarenpictogram „GHS07” niet gebruikt;
c) indien het gevarenpictogram „GHS05” van toepassing is, wordt het gevarenpictogram „GHS07” niet gebruikt voor huid- of oogirritatie;
d) indien het gevarenpictogram „GHS08” van toepassing is voor inhallatieallergeen, wordt het gevarenpictogram „GHS07” niet gebruikt voor huidallergeen of huid- en oogirritatie;
▼M2
e) Indien het gevarenpictogram „GHS02” of „GHS06” van toepassing is, is het gebruik van het gevarenpictogram „GHS04” facultatief.
▼B
2. Indien de indeling van een stof of mengsel aanleiding zou geven tot meer dan één gevarenpictogram voor dezelfde gevarenklasse, wordt op het etiket voor elke betrokken gevarenklasse het gevarenpictogram voor de ernstigste gevarencategorie aangebracht.
Voor stoffen van bijlage VI, deel 3, die tevens ingedeeld zijn overeenkomstig titel II, wordt op het etiket voor elke betrokken gevarenklasse het pictogram voor de ernstigste gevarencategorie aangebracht.
```

### eu-clp-regulation-1272-2008 p-245c0898b0b47fbb345ce186 (cited by lk-8c640d08-7b2c-4c8f-a5e3-bde730bb2c07)

```text
Artikel 27
Voorrangsbeginselen voor gevarenaanduidingen
Indien een stof of mengsel in verscheidene gevarenklassen of in verscheidene onderverdelingen van een gevarenklasse is ingedeeld, worden op het etiket alle uit de indeling voortvloeiende gevarenaanduidingen aangebracht, tenzij dat onmiskenbaar leidt tot dubbele of overbodige aanduidingen.
```

### eu-clp-regulation-1272-2008 p-d146310f1f6688d219cf0aa9 (context by lk-8c640d08-7b2c-4c8f-a5e3-bde730bb2c07)

```text
Artikel 28
Voorrangsbeginselen voor veiligheidsaanbevelingen
1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld.
2. Indien de stof of het mengsel aan het publiek wordt aangeboden, wordt één veiligheidsaanbeveling betreffende de verwijdering van die stof of dat mengsel alsook betreffende de verwijdering van de verpakking, op het etiket vermeld, tenzij dit niet vereist is uit hoofde van artikel 22 van deze verordening.
In alle andere gevallen zijn veiligheidsaanbevelingen betreffende verwijdering niet vereist als duidelijk is dat de verwijdering van de stof of het mengsel of de verpakking geen gevaar voor de gezondheid van de mens of voor het milieu oplevert.
3. Op het etiket worden niet meer dan zes veiligheidsaanbevelingen vermeld, tenzij dat nodig is om de aard en de ernst van de gevaren aan te geven.
```

