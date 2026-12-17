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
  "seconds": 10.4,
  "detail": "run by the remote factory executor at 4d27d9adcc6d791d4302cfae87693606235461ed"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.1,
  "detail": "run by the remote factory executor at 4d27d9adcc6d791d4302cfae87693606235461ed"
 }
]
```

## lk-0513a29d-97ed-4dda-acbd-f8cf84db48a0

- inputSha256: `84c940b8fd3abdb68a37b55bfed232b0f689890f159de5fa1293c41f801df746`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-070686edd77c030f5e4166b6 (context), eu-clp-regulation-1272-2008/p-f43a0c95a98b8c43f1f48643 (cited), eu-clp-regulation-1272-2008/p-467cbe8548484ce17b1e3791 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0513a29d-97ed-4dda-acbd-f8cf84db48a0","kind":"prohibition","title":"CLP Article 48(3): misleading advertising","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f43a0c95a98b8c43f1f48643","quote":"Reclame voor een als gevaarlijk ingedeelde stof of ingedeeld mengsel bevat geen aanduidingen die niet op het etiket of de verpakking van die stof of dat mengsel zullen worden vermeld overeenkomstig artikel 25, lid 4."}],"actor":{"text":"Advertisers of hazardous substances or classified mixtures.","evidenceIds":["e1"]},"action":{"text":"Do not include the indications barred on product label or packaging by Article 25(4).","evidenceIds":["e1"]},"conditions":[{"text":"Advertising concerns a hazardous classified substance or mixture.","evidenceIds":["e1"]}],"limitations":["Verify Article 48 application date and full advertising provisions; distinguish advertising from internal chemical inventory.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-2146c591-86a3-4f4d-bb7e-b8a22603cf15

- inputSha256: `ae1483ccf4bd51cda5d7946028cace4d3c17c2cb535024c90ba86625ba1b9a61`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-07d7406a6b0c7cd1a8f21cc5 (context), eu-clp-regulation-1272-2008/p-2fcf2474fc30d3ef177f06b1 (cited), eu-clp-regulation-1272-2008/p-d224a5b69edafa126119f40c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2146c591-86a3-4f4d-bb7e-b8a22603cf15","kind":"obligation","title":"CLP Article 6(1): collect available mixture information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-2fcf2474fc30d3ef177f06b1","quote":"De fabrikanten, importeurs en downstreamgebruikers van een mengsel inventariseren de relevante beschikbare informatie over het mengsel zelf of over de stoffen die het bevat, om te bepalen of aan het mengsel een materieel, gezondheids- of milieugevaar verbonden is zoals omschreven in bijlage I"}],"actor":{"text":"Manufacturers, importers and downstream users of a mixture.","evidenceIds":["e1"]},"action":{"text":"Collect relevant available information on mixture or constituents to determine Annex I hazards.","evidenceIds":["e1"]},"limitations":["Read Article 6(2)–(5) and Annex I for evidence requirements and specific hazard classes. No independent classification by Flie.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-6657f59b-51fc-4a61-9854-35db33bf0875

- inputSha256: `7d768f6ba49a4c7f4e1d97bea4eb8416008fac06bf5ad711b35d2edb9865f867`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-2fcf2474fc30d3ef177f06b1 (context), eu-clp-regulation-1272-2008/p-d224a5b69edafa126119f40c (cited), eu-clp-regulation-1272-2008/p-754e66c1c353f928935e12d4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6657f59b-51fc-4a61-9854-35db33bf0875","kind":"prohibition","title":"CLP Article 7(3): human testing prohibited","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d224a5b69edafa126119f40c","quote":"Voor de toepassing van deze verordening zijn proeven op mensen verboden. Uit andere bronnen, bijvoorbeeld klinische studies, verkregen gegevens kunnen evenwel voor de toepassing van deze verordening worden gebruikt."}],"actor":{"text":"Persons undertaking testing for CLP purposes.","evidenceIds":["e1"]},"action":{"text":"Do not conduct human experiments for CLP classification.","evidenceIds":["e1"]},"exceptions":[{"text":"Data obtained from other sources, such as clinical studies, may be used.","evidenceIds":["e1"]}],"limitations":["Distinguish experiments from use of existing evidence; not a general rule for medical research outside CLP.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-8c640d03-7b2c-4c8f-a5e3-bde730bb2c02

- inputSha256: `d148cf7698b86ca32acd523e246df6992bc376f5e88f7c7d61239fe5da6bc1e3`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-8d7e7ae79206f953812df3d0 (context), eu-clp-regulation-1272-2008/p-07d7406a6b0c7cd1a8f21cc5 (cited), eu-clp-regulation-1272-2008/p-2fcf2474fc30d3ef177f06b1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8c640d03-7b2c-4c8f-a5e3-bde730bb2c02","kind":"exception","title":"CLP Article 5(6): non-chemically modified botanical extracts","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-07d7406a6b0c7cd1a8f21cc5","quote":"De leden 4 en 5 zijn niet van toepassing op uit planten of delen van planten geëxtraheerde stoffen die meer dan één bestanddeel bevatten en die niet chemisch gewijzigd zijn zoals gedefinieerd in artikel 3, punt 40, van Verordening (EG) nr. 1907/2006."}],"actor":{"text":"Manufacturer, importer or downstream user assessing Article 5.","evidenceIds":["e1"]},"action":{"text":"Exclude qualifying non-chemically modified multi-constituent plant extracts from Article 5(4) and (5).","evidenceIds":["e1"]},"conditions":[{"text":"Extracted from plants or parts of plants; multiple constituents; not chemically modified under referenced REACH definition.","evidenceIds":["e1"]}],"limitations":["Not a blanket CLP exemption; read Article 5(7) definition and remaining classification duties.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-8c640d04-7b2c-4c8f-a5e3-bde730bb2c03

- inputSha256: `a0b7c0eece086eef810c7fdee6e43302574f4e1e8992175d4c843968b48c23c1`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-d224a5b69edafa126119f40c (context), eu-clp-regulation-1272-2008/p-754e66c1c353f928935e12d4 (cited), eu-clp-regulation-1272-2008/p-ad9b094dd66f4a6fe9656048 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8c640d04-7b2c-4c8f-a5e3-bde730bb2c03","kind":"obligation","title":"CLP Article 8(5): quality assurance for new physical hazard tests","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-754e66c1c353f928935e12d4","quote":"Uiterlijk vanaf 1 januari 2014 worden nieuwe proeven voor fysische gevaren die voor de toepassing van deze verordening worden verricht, uitgevoerd volgens een toepasselijk erkend kwaliteitsborgingsysteem of door laboratoria die aan een toepasselijke erkende norm voldoen."}],"actor":{"text":"Persons commissioning or performing new physical hazard tests for CLP.","evidenceIds":["e1"]},"action":{"text":"Use an applicable recognised quality assurance system or laboratory meeting an applicable recognised standard.","evidenceIds":["e1"]},"conditions":[{"text":"New physical hazard testing for CLP.","evidenceIds":["e1"]}],"timing":[{"text":"From 1 January 2014.","evidenceIds":["e1"]}],"limitations":["Specialist testing provision; do not derive chemical classifications in Flie.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-8c640d13-7b2c-4c8f-a5e3-bde730bb2c12

- inputSha256: `6c405ac32ae71d1eb6e7f8e0701fcda49c56047c4331ff949d09e7a17a2d55bb`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-5c33b4a6c70e0113f4c5c2e1 (context), eu-clp-regulation-1272-2008/p-14f259dea82b94150ee4ac28 (cited), eu-clp-regulation-1272-2008/p-4aa47b291e5468f0418786d1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8c640d13-7b2c-4c8f-a5e3-bde730bb2c12","kind":"obligation","title":"CLP Article 42(1)–(2): ECHA classification inventory","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-14f259dea82b94150ee4ac28","quote":"Het Agentschap stelt een inventaris van indelingen en etiketteringen in de vorm van een databank op en houdt deze bij."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-14f259dea82b94150ee4ac28","quote":"Bij ontvangst van aangepaste informatie overeenkomstig artikel 40, lid 2, of artikel 41 werkt het Agentschap de inventaris bij."}],"actor":{"text":"ECHA.","evidenceIds":["e1","e2"]},"action":{"text":"Maintain the classification and labelling database and update it on receipt of specified revised information.","evidenceIds":["e1","e2"]},"limitations":["Inventory entries may differ; do not substitute non-harmonised inventory data for a supplier classification.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-8c640d14-7b2c-4c8f-a5e3-bde730bb2c13

- inputSha256: `2b5ffb1f32c810c37bfabdfee16a114de737986373665af0a3fd8a04db720df0`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-6338c26e0a93396385dff55d (context), eu-clp-regulation-1272-2008/p-1114eb80c708a781ac40ae18 (cited), eu-clp-regulation-1272-2008/p-62660646f15f6b6f60ffef7f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8c640d14-7b2c-4c8f-a5e3-bde730bb2c13","kind":"exception","title":"CLP Article 52(1): safeguard measures despite formal compliance","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-1114eb80c708a781ac40ae18","quote":"Wanneer een lidstaat gegronde redenen heeft om aan te nemen dat een stof of mengsel, hoewel ten aanzien daarvan aan de voorschriften van deze verordening wordt voldaan, niettemin een ernstig risico voor de gezondheid van de mens of voor het milieu vormt wegens de indeling, etikettering of verpakking ervan, kan die lidstaat passende voorlopige maatregelen nemen."}],"actor":{"text":"Member State.","evidenceIds":["e1"]},"action":{"text":"May adopt appropriate provisional measures in the stated circumstances.","evidenceIds":["e1"]},"conditions":[{"text":"Reasoned grounds for serious health or environmental risk due to classification, labelling or packaging despite CLP compliance.","evidenceIds":["e1"]}],"limitations":["Authority power; verify actual adopted measures and scope rather than infer a ban.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-8c640d15-7b2c-4c8f-a5e3-bde730bb2c14

- inputSha256: `ea8c179900e108914988414b6c6baa4bb2d12e50d07d72c3ca553b5057ddd1e7`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-1114eb80c708a781ac40ae18 (context), eu-clp-regulation-1272-2008/p-62660646f15f6b6f60ffef7f (cited), eu-clp-regulation-1272-2008/p-697d41d78b35dd2bd4e7e01d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8c640d15-7b2c-4c8f-a5e3-bde730bb2c14","kind":"reference","title":"CLP Article 53(1 bis): delegated updates to digital-only elements","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-62660646f15f6b6f60ffef7f","quote":"De Commissie is overeenkomstig artikel 53 bis bevoegd om gedelegeerde handelingen vast te stellen tot wijziging van punt 1.6 van bijlage I om de etiketteringselementen die uitsluitend op een digitaal etiket aangebracht mogen worden, op te nemen, mits het volgens het GHS niet verplicht is dergelijke etiketteringselementen op het fysieke label te vermelden."}],"actor":{"text":"European Commission.","evidenceIds":["e1"]},"action":{"text":"May amend Annex I point 1.6 under delegated powers, subject to the GHS physical label condition.","evidenceIds":["e1"]},"limitations":["Monitor actual adopted and applicable delegated acts; power alone does not expand the list.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-8c640d16-7b2c-4c8f-a5e3-bde730bb2c15

- inputSha256: `5a484583e0e21c7f06236138058722854452e369085abdc33163b236c0c3c598`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-62660646f15f6b6f60ffef7f (context), eu-clp-regulation-1272-2008/p-697d41d78b35dd2bd4e7e01d (cited), eu-clp-regulation-1272-2008/p-60704d39b28d66604878d010 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8c640d16-7b2c-4c8f-a5e3-bde730bb2c15","kind":"obligation","title":"CLP Article 53 bis(5): delegated act notification","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-697d41d78b35dd2bd4e7e01d","quote":"Zodra de Commissie een gedelegeerde handeling heeft vastgesteld, doet zij daarvan gelijktijdig kennisgeving aan het Europees Parlement en de Raad."}],"actor":{"text":"European Commission.","evidenceIds":["e1"]},"action":{"text":"Notify Parliament and Council simultaneously after adoption of a delegated act.","evidenceIds":["e1"]},"limitations":["Institutional procedure only; check paragraph 6 for entry into force.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-8c640d17-7b2c-4c8f-a5e3-bde730bb2c16

- inputSha256: `7b0d8839f30395103fe9c32db2be6e5c9ccac06b43ea55884f2f5991af2f6ab7`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-60704d39b28d66604878d010 (context), eu-clp-regulation-1272-2008/p-f01d0bc336557be37a09f500 (cited), eu-clp-regulation-1272-2008/p-629d11ce944792f727979186 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8c640d17-7b2c-4c8f-a5e3-bde730bb2c16","kind":"obligation","title":"CLP Article 53 quater: separate delegated acts","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f01d0bc336557be37a09f500","quote":"De Commissie stelt met betrekking tot elke haar krachtens deze verordening gedelegeerde bevoegdheid een afzonderlijke gedelegeerde handeling vast, met uitzondering van de op grond van artikel 37, lid 5, en artikel 53, lid 1, gedelegeerde bevoegdheden tot wijziging van bijlage VI, waarbij de delen 1 en 2 van die bijlage samen met deel 3 van die bijlage met één handeling kunnen worden gewijzigd."}],"actor":{"text":"European Commission.","evidenceIds":["e1"]},"action":{"text":"Adopt separate acts for each delegated power.","evidenceIds":["e1"]},"exceptions":[{"text":"Specified Annex VI powers allow Parts 1 and 2 to be amended with Part 3 in one act.","evidenceIds":["e1"]}],"limitations":["Institutional procedure; track actual instruments and affected annex versions.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-93d91742-6a36-499a-8be8-12d09a0a9fee

- inputSha256: `d8c47a4a7a9d796db1b76a5bb903c40587237d44b39abb8b9d74ff73aa757278`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-cee1b2c2d9fe09880a8882ad (context), eu-clp-regulation-1272-2008/p-070686edd77c030f5e4166b6 (cited), eu-clp-regulation-1272-2008/p-f43a0c95a98b8c43f1f48643 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-93d91742-6a36-499a-8be8-12d09a0a9fee","kind":"obligation","title":"CLP Article 47: national sanctions","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-070686edd77c030f5e4166b6","quote":"De lidstaten stellen sancties voor bij niet-naleving van deze verordening en treffen alle nodige maatregelen om ervoor te zorgen dat de bepalingen van deze verordening worden toegepast. De sancties moeten doeltreffend, evenredig en afschrikkend zijn."}],"actor":{"text":"Member States.","evidenceIds":["e1"]},"action":{"text":"Provide for effective, proportionate and dissuasive sanctions and measures ensuring application of CLP.","evidenceIds":["e1"]},"conditions":[{"text":"Non-compliance with CLP.","evidenceIds":["e1"]}],"limitations":["Determine Belgian implementing sanctions and competent authorities separately; no fine amount inferred.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-9dd5d82c-665a-4dda-8f4e-7dc5a87eef20

- inputSha256: `8faaa4a5dc3dff9687010cf10583fa84059ce848ee846739fb48db38656f7714`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-99796f89d9645b00f7d54345 (context), eu-clp-regulation-1272-2008/p-cee1b2c2d9fe09880a8882ad (cited), eu-clp-regulation-1272-2008/p-070686edd77c030f5e4166b6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9dd5d82c-665a-4dda-8f4e-7dc5a87eef20","kind":"obligation","title":"CLP Article 46(1): official market surveillance","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cee1b2c2d9fe09880a8882ad","quote":"De lidstaten nemen alle nodige maatregelen, met inbegrip van het onderhouden van een systeem van officiële controles, om te waarborgen dat stoffen en mengsels niet in de handel worden gebracht tenzij zij overeenkomstig deze verordening ingedeeld, geëtiketteerd, aangemeld en verpakt zijn."}],"actor":{"text":"Member States.","evidenceIds":["e1"]},"action":{"text":"Take measures including an official controls system to prevent market placement unless CLP classification, labelling, notification and packaging requirements are met.","evidenceIds":["e1"]},"limitations":["Public authority obligation; not a new inspection duty for construction firms.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-a25f1701-2c90-48a5-b773-9ca730bb2c00

- inputSha256: `eefa0613545d3f8365866aea88a16c9d11e59be88b265639998eb47e0991561d`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-629d11ce944792f727979186 (context), eu-clp-regulation-1272-2008/p-8330f25225d6739af46d0eea (cited), eu-clp-regulation-1272-2008/p-5457510f14e543213f60909c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a25f1701-2c90-48a5-b773-9ca730bb2c00","kind":"deadline","title":"CLP Article 54 bis(2): review of child-resistant closures and tactile warnings","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-8330f25225d6739af46d0eea","quote":"Uiterlijk op 11 december 2029 dient de Commissie bij het Europees Parlement, de Raad en het Europees Economisch en Sociaal Comité een evaluatieverslag in waarin wordt beoordeeld of de vereisten in de punten 3.1 en 3.2 van bijlage II inzake kinderveilige sluitingen en tastbare gevarenaanduidingen moeten worden uitgebreid tot andere gevarenklassen."}],"actor":{"text":"European Commission.","evidenceIds":["e1"]},"action":{"text":"Evaluate whether child-resistant closure and tactile warning requirements should extend to other hazard classes and submit report.","evidenceIds":["e1"]},"timing":[{"text":"By 11 December 2029.","evidenceIds":["e1"]}],"limitations":["Institutional review, not an automatic extension of current packaging duties.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-a25f1702-2c90-48a5-b773-9ca730bb2c01

- inputSha256: `5030dbb91eb84da159a2087bbf0573d7d0fcb0b72626d20f13b53ea44399fbca`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-8330f25225d6739af46d0eea (context), eu-clp-regulation-1272-2008/p-5457510f14e543213f60909c (cited), eu-clp-regulation-1272-2008/p-1cd1b79f31a302e70d33f118 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a25f1702-2c90-48a5-b773-9ca730bb2c01","kind":"reference","title":"CLP Article 55: historical replacement of Directive 67/548/EEC classification references","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-5457510f14e543213f60909c","quote":"Richtlijn 67/548/EEG wordt als volgt gewijzigd:"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-5457510f14e543213f60909c","quote":"Indien voor een bepaalde stof een vermelding met de geharmoniseerde indeling en etikettering in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008"}],"actor":{"text":"Legal researcher interpreting legacy substance classification documents.","evidenceIds":["e1","e2"]},"action":{"text":"Recognise the historical amendment linking harmonised classification to CLP Annex VI Part 3.","evidenceIds":["e1","e2"]},"limitations":["Historical amendment of repealed directive; consult operative CLP Article 4 and Annex VI, not the old directive for current duties.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-a25f1703-2c90-48a5-b773-9ca730bb2c02

- inputSha256: `72405cea8e67d7373ff9a76c81f3809d8f831f2f10df0ac1c8c88dfe08053a2c`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-5457510f14e543213f60909c (context), eu-clp-regulation-1272-2008/p-1cd1b79f31a302e70d33f118 (cited), eu-clp-regulation-1272-2008/p-240677737fa5680546e191dd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a25f1703-2c90-48a5-b773-9ca730bb2c02","kind":"reference","title":"CLP Article 55(10): historical substance labelling transition","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-1cd1b79f31a302e70d33f118","quote":"De artikelen 22 tot en met 25 zijn vanaf 1 december 2010 niet van toepassing voor stoffen."}],"actor":{"text":"Legal researcher interpreting historical Directive 67/548/EEC requirements.","evidenceIds":["e1"]},"action":{"text":"Record the historical end of applicability of that directive's Articles 22–25 for substances.","evidenceIds":["e1"]},"timing":[{"text":"From 1 December 2010.","evidenceIds":["e1"]}],"limitations":["Historical amending provision; the article numbers refer to the old directive, not CLP.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-a25f1704-2c90-48a5-b773-9ca730bb2c03

- inputSha256: `4a6986258583c5f7cdbdd71ca84fb9443557248ed4c0bbc910412c0d4b2f8fdc`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-d34d6cf7c793b133024bfe5b (context), eu-clp-regulation-1272-2008/p-819b30785f3a1a5b4a6ef9ef (cited), eu-clp-regulation-1272-2008/p-d0654686ded04695f919c3bc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a25f1704-2c90-48a5-b773-9ca730bb2c03","kind":"reference","title":"CLP Article 57(10): historical REACH Annex XVII Note A amendment","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-819b30785f3a1a5b4a6ef9ef","quote":"Onverminderd artikel 17, lid 2, van Verordening (EG) nr. 1272/2008, moet op het etiket als naam van de stof een van de benamingen in deel 3 van bijlage VI bij die verordening worden vermeld."}],"actor":{"text":"Legal researcher tracing substance naming requirements.","evidenceIds":["e1"]},"action":{"text":"Trace the historical amendment of REACH Annex XVII appendices to CLP Annex VI names.","evidenceIds":["e1"]},"limitations":["Verify current REACH Annex XVII and CLP Article 18 and Annex VI; not a current standalone rule.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-a25f1705-2c90-48a5-b773-9ca730bb2c04

- inputSha256: `c22ce2482d4f56031cb5c22078c34553c7208d283829c4a2249648c019b0b63e`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-819b30785f3a1a5b4a6ef9ef (context), eu-clp-regulation-1272-2008/p-d0654686ded04695f919c3bc (cited), eu-clp-regulation-1272-2008/p-f6a7cada3320226532858cb3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a25f1705-2c90-48a5-b773-9ca730bb2c04","kind":"reference","title":"CLP Article 57(10): historical REACH restriction appendices terminology","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d0654686ded04695f919c3bc","quote":"Punt 28 — Kankerverwekkende stoffen: categorie 1A (tabel 3.1)/categorie 1 (tabel 3.2)"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d0654686ded04695f919c3bc","quote":"Punt 29 — Mutagene stoffen: categorie 1A (tabel 3.1)/categorie 1 (tabel 3.2)"}],"actor":{"text":"Legal researcher interpreting legacy REACH restriction appendices.","evidenceIds":["e1","e2"]},"action":{"text":"Recognise historical parallel CLP and legacy category references in the amended appendices.","evidenceIds":["e1","e2"]},"limitations":["Historical table references may be obsolete. Use current REACH Annex XVII and harmonised classifications for decisions.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-a25f1706-2c90-48a5-b773-9ca730bb2c05

- inputSha256: `1ad1027cbdc49e6545536b8507755d437b2ee834a80523dc23bc0968c2a827d9`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-f6a7cada3320226532858cb3 (context), eu-clp-regulation-1272-2008/p-7d4bb60f106fa2493facdbb0 (cited), eu-clp-regulation-1272-2008/p-cac0acf8927b933acbf310ff (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a25f1706-2c90-48a5-b773-9ca730bb2c05","kind":"reference","title":"CLP Article 58(2): historical REACH SDS amendment","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-7d4bb60f106fa2493facdbb0","quote":"Het veiligheidsinformatieblad hoeft niet te worden verstrekt voor aan het publiek aangeboden of verkochte stoffen die gevaarlijk zijn overeenkomstig Verordening (EG) nr. 1272/2008"}],"actor":{"text":"Legal researcher tracing REACH Article 31.","evidenceIds":["e1"]},"action":{"text":"Identify the historical amendment of the public-sale SDS provision effective in 2010.","evidenceIds":["e1"]},"limitations":["Incomplete historical quotation deliberately used for lineage only; read full exception and current REACH Article 31. No current SDS exemption inferred.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-a25f1707-2c90-48a5-b773-9ca730bb2c06

- inputSha256: `273db21736581bac891f4bc3b98d2bc195a086cdb7e3eedfd261587d1d5db409`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-7d4bb60f106fa2493facdbb0 (context), eu-clp-regulation-1272-2008/p-cac0acf8927b933acbf310ff (cited), eu-clp-regulation-1272-2008/p-17d380bf5ff4b080f4001510 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a25f1707-2c90-48a5-b773-9ca730bb2c06","kind":"reference","title":"CLP Article 58(4): REACH SVHC classification cross-references","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cac0acf8927b933acbf310ff","quote":"stoffen die voldoen aan de criteria voor indeling in de gevarenklasse kankerverwekkendheid van categorie 1A of 1B overeenkomstig afdeling 3.6, van bijlage I bij Verordening (EG) nr. 1272/2008;"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cac0acf8927b933acbf310ff","quote":"stoffen die voldoen aan de criteria voor indeling in de gevarenklasse mutageniteit in geslachtscellen van categorie 1A of 1B overeenkomstig afdeling 3.5, van bijlage I bij Verordening (EG) nr. 1272/2008;"}],"actor":{"text":"Legal researcher tracing REACH Article 57 criteria.","evidenceIds":["e1","e2"]},"action":{"text":"Record the historic incorporation of CLP carcinogenicity and germ-cell mutagenicity category references into REACH Article 57.","evidenceIds":["e1","e2"]},"limitations":["Verify current REACH Article 57 and actual candidate-list status; do not infer listing automatically.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-a25f1708-2c90-48a5-b773-9ca730bb2c07

- inputSha256: `79fbbdac9cc0c887c285c9203dc0f1b91187d979f4be7ce6292e4e78f14a0f31`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-17d380bf5ff4b080f4001510 (context), eu-clp-regulation-1272-2008/p-af85fbf5cd35ef00768025fa (cited), eu-clp-regulation-1272-2008/p-3cd9bb09d59659049b69704d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a25f1708-2c90-48a5-b773-9ca730bb2c07","kind":"reference","title":"CLP Article 58(11): historical REACH registration classification documentation","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-af85fbf5cd35ef00768025fa","quote":"Voorts moeten voor elke vermelding de redenen worden vermeld waarom geen indeling voor een gevarenklasse of onderverdeling daarvan wordt gegeven (bijvoorbeeld als gegevens ontbreken, niet overtuigend zijn, of wel overtuigend zijn maar onvoldoende zijn om een indeling op te baseren)."}],"actor":{"text":"Legal researcher tracing REACH registration information requirements.","evidenceIds":["e1"]},"action":{"text":"Record the historical amendment requiring reasons for absent hazard classifications in registration information.","evidenceIds":["e1"]},"limitations":["Verify current REACH Annex VI and ECHA guidance; not a blanket construction end-user duty.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-bc5cccf1-13df-4b26-9522-05d24aa62d1e

- inputSha256: `a4f9f9f7ab041f2c060b83393fc88d83598e1fb8478bc0e2a3267a1066c8b6e6`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-5980326c8dc01ab368e96161 (context), eu-clp-regulation-1272-2008/p-cc5a4867d6917a053ceb2a27 (cited), eu-clp-regulation-1272-2008/p-6338c26e0a93396385dff55d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bc5cccf1-13df-4b26-9522-05d24aa62d1e","kind":"obligation","title":"CLP Article 50(2)(a): ECHA guidance to industry","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cc5a4867d6917a053ceb2a27","quote":"Het secretariaat van het Agentschap dient:"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cc5a4867d6917a053ceb2a27","quote":"waar nodig actuele technische en wetenschappelijke richtsnoeren en hulpmiddelen aan de industrie te verstrekken over de wijze waarop aan de in deze verordening vastgestelde verplichtingen moet worden voldaan;"}],"actor":{"text":"ECHA secretariat.","evidenceIds":["e1","e2"]},"action":{"text":"Provide current technical and scientific guidance and tools to industry where necessary for CLP compliance.","evidenceIds":["e1","e2"]},"limitations":["Guidance is not itself legislation; verify current official resources and binding provisions.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-dc4f3e7d-b6f8-4423-9e0a-4b9ccb3f5222

- inputSha256: `ea8f705ddc6e4a15a39c6ba0701d3214debe3914425d109b2d38ad9bd5b1bdd9`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-a15d17bdfc218ab0bb62b663 (context), eu-clp-regulation-1272-2008/p-99796f89d9645b00f7d54345 (cited), eu-clp-regulation-1272-2008/p-cee1b2c2d9fe09880a8882ad (context)

```json
{"schemaVersion":"1.1.0","id":"lk-dc4f3e7d-b6f8-4423-9e0a-4b9ccb3f5222","kind":"obligation","title":"CLP Article 45(2): confidentiality of emergency information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-99796f89d9645b00f7d54345","quote":"De aangewezen organen bieden alle nodige waarborgen inzake de vertrouwelijke behandeling van de ontvangen informatie."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-99796f89d9645b00f7d54345","quote":"De informatie mag niet voor andere doeleinden worden gebruikt."}],"actor":{"text":"Designated bodies receiving Article 45 emergency-response information.","evidenceIds":["e1","e2"]},"action":{"text":"Provide safeguards for confidential treatment and restrict use to purposes in Article 45(2).","evidenceIds":["e1","e2"]},"limitations":["Read permitted purposes in full Article 45(2)(a) and (b); not authorisation for Flie to receive confidential formulation data.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-f24a24d5-ea1f-48dc-8fa4-b8d7725058de

- inputSha256: `0a3829893dcfc6ecc544c54ca702f0958bbe8c516da27ec3d054e107875184ae`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f24a24d5-ea1f-48dc-8fa4-b8d7725058de","kind":"deadline","title":"CLP Article 62: historical application dates","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015."}],"actor":{"text":"Persons subject to CLP Titles II, III and IV.","evidenceIds":["e1"]},"action":{"text":"Distinguish historical application dates for substances and mixtures.","evidenceIds":["e1"]},"timing":[{"text":"1 December 2010 for substances; 1 June 2015 for mixtures.","evidenceIds":["e1"]}],"limitations":["Historical base dates only; do not substitute for amended provisions and transitional periods in Article 61.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-clp-regulation-1272-2008 p-070686edd77c030f5e4166b6 (cited by lk-0513a29d-97ed-4dda-acbd-f8cf84db48a0, lk-93d91742-6a36-499a-8be8-12d09a0a9fee, lk-9dd5d82c-665a-4dda-8f4e-7dc5a87eef20)

```text
Artikel 47
Sancties bij niet naleving
De lidstaten stellen sancties voor bij niet-naleving van deze verordening en treffen alle nodige maatregelen om ervoor te zorgen dat de bepalingen van deze verordening worden toegepast. De sancties moeten doeltreffend, evenredig en afschrikkend zijn. De lidstaten stellen de Commissie uiterlijk op 20 juli 2010 op de hoogte van de sanctiebepalingen en stellen haar onverwijld op de hoogte van eventuele latere wijzigingen.
TITEL VII
GEMEENSCHAPPELIJKE EN SLOTBEPALINGEN
▼M37
```

### eu-clp-regulation-1272-2008 p-f43a0c95a98b8c43f1f48643 (cited by lk-0513a29d-97ed-4dda-acbd-f8cf84db48a0, lk-93d91742-6a36-499a-8be8-12d09a0a9fee)

```text
Artikel 48
Reclame
1. In elke reclame voor een als gevaarlijk ingedeelde stof worden in voorkomend geval de in bijlage II opgenomen gevarenpictogrammen, signaalwoorden, gevarenaanduidingen en aanvullende EUH-zinnen vermeld. In reclame voor een dergelijke stof die bestemd is voor verkoop aan het grote publiek wordt bovendien het volgende vermeld: “Neem altijd de informatie op het etiket van het product in acht.”.
2. In elke reclame voor een mengsel dat als gevaarlijk is ingedeeld of onder artikel 25, lid 6, valt, worden de in bijlage II opgenomen gevarenpictogrammen, signaalwoorden, gevarenaanduidingen en aanvullende EUH-zinnen vermeld. In reclame voor een dergelijk mengsel dat bestemd is voor verkoop aan het grote publiek wordt bovendien het volgende vermeld: “Neem altijd de informatie op het etiket van het product in acht.”.
3. Reclame voor een als gevaarlijk ingedeelde stof of ingedeeld mengsel bevat geen aanduidingen die niet op het etiket of de verpakking van die stof of dat mengsel zullen worden vermeld overeenkomstig artikel 25, lid 4.
4. In afwijking van de leden 1 en 2 mogen de gevarenpictogrammen en signaalwoorden worden weggelaten wanneer de reclame niet-visueel is.
▼M37
```

### eu-clp-regulation-1272-2008 p-467cbe8548484ce17b1e3791 (context by lk-0513a29d-97ed-4dda-acbd-f8cf84db48a0)

```text
Artikel 48 bis
Verkoop op afstand
Wanneer stoffen of mengsels via verkoop op afstand in de handel worden gebracht, vermeldt de aanbieding duidelijk en zichtbaar de in artikel 17 bedoelde etiketteringselementen.
▼B
```

### eu-clp-regulation-1272-2008 p-07d7406a6b0c7cd1a8f21cc5 (cited by lk-2146c591-86a3-4f4d-bb7e-b8a22603cf15, lk-8c640d03-7b2c-4c8f-a5e3-bde730bb2c02)

```text
Relevante beschikbare informatie over de stof met meer dan één bestanddeel zelf waaruit blijkt dat de in punt a) bedoelde eigenschappen niet aanwezig zijn of minder ernstig zijn, prevaleert niet boven de relevante beschikbare informatie over de bestanddelen in de stof.
5. Voor de evaluatie van een stof met meer dan één bestanddeel op grond van hoofdstuk 2 van deze titel ten aanzien van de eigenschappen “biologische afbreekbaarheid, persistentie, mobiliteit en bioaccumulatie” binnen de gevarenklassen “gevaarlijk voor het aquatisch milieu”, “persistente, bioaccumulerende en toxische of zeer persistente, zeer bioaccumulerende eigenschappen”, “persistente, mobiele en toxische of zeer persistente, zeer mobiele eigenschappen” die zijn bedoeld in de punten 4.1.2.8, 4.1.2.9, 4.3.2.3.1, 4.3.2.3.2, 4.4.2.3.1 en 4.4.2.3.2 van bijlage I, gebruikt de fabrikant, importeur en downstreamgebruiker de in lid 1 bedoelde relevante beschikbare informatie voor elk van de bekende bestanddelen van de stof.
Relevante beschikbare informatie over de stof met meer dan één bestanddeel zelf wordt in aanmerking genomen wanneer aan een van de volgende voorwaarden is voldaan:
a) uit de informatie blijken eigenschappen aanwezig te zijn van persistentie, mobiliteit en bioaccumulatie, of een gebrek aan afbreekbaarheid.
b) de informatie ondersteunt de conclusies op basis van de relevante beschikbare informatie over de bestanddelen van de stof.
Relevante beschikbare informatie over de stof met meer dan één bestanddeel zelf waaruit blijkt dat de in punt a) bedoelde eigenschappen niet aanwezig zijn of minder ernstig zijn, prevaleert niet boven de relevante beschikbare informatie over de bestanddelen in de stof.
6. De leden 4 en 5 zijn niet van toepassing op uit planten of delen van planten geëxtraheerde stoffen die meer dan één bestanddeel bevatten en die niet chemisch gewijzigd zijn zoals gedefinieerd in artikel 3, punt 40, van Verordening (EG) nr. 1907/2006.
7. Voor de toepassing van lid 6 verwijst “planten” naar levende of dode organismen van de rijken Planten en Schimmels (Plantae en Fungi) en omvat algen, korstmossen en gist.
8. Voor bepaalde stoffen die meer dan één bestanddeel bevatten en die niet onder lid 6 vallen, kan de Commissie, wanneer zij bewijs ontvangt dat de voorschriften van lid 4 of lid 5 mogelijk niet geschikt zijn voor bepaalde stoffen die meer dan één bestanddeel bevatten, het Agentschap verzoeken de beschikbare gegevens te beoordelen.
De Commissie is bevoegd overeenkomstig artikel 53 bis gedelegeerde handelingen vast te stellen om bijlage I te wijzigen door een nieuwe afdeling op te nemen en in die afdeling de afwijkingen van lid 4 of 5 op te nemen en te wijzigen met betrekking tot de indeling van stoffen die meer dan één bestanddeel bevatten. Bij het opstellen van die gedelegeerde handelingen houdt de Commissie rekening met wetenschappelijk bewijs, voortschrijdende kennis en, indien beschikbaar, het advies van het Agentschap om stoffen die meer dan één bestanddeel bevatten, op passende wijze in te delen, mits een hoog niveau van bescherming van de menselijke gezondheid en het milieu wordt gewaarborgd.
▼B
```

### eu-clp-regulation-1272-2008 p-2fcf2474fc30d3ef177f06b1 (cited by lk-2146c591-86a3-4f4d-bb7e-b8a22603cf15, lk-6657f59b-51fc-4a61-9854-35db33bf0875, lk-8c640d03-7b2c-4c8f-a5e3-bde730bb2c02)

```text
Artikel 6
Inventarisatie en bestudering van de over mengsels beschikbare informatie
1. De fabrikanten, importeurs en downstreamgebruikers van een mengsel inventariseren de relevante beschikbare informatie over het mengsel zelf of over de stoffen die het bevat, om te bepalen of aan het mengsel een materieel, gezondheids- of milieugevaar verbonden is zoals omschreven in bijlage I, en met name de volgende informatie:
a) volgens de in artikel 8, lid 3, genoemde methoden gegenereerde gegevens over het mengsel zelf of de stoffen die het bevat;
b) epidemiologische gegevens en ervaringen over de effecten op de mens van het mengsel zelf of van de stoffen die het bevat, bijvoorbeeld gegevens over beroepsmatige blootstelling en uit ongevallendatabases;
c) andere overeenkomstig punt 1 van bijlage XI bij Verordening (EG) nr. 1907/2006 gegenereerde informatie over het mengsel zelf of de stoffen die het bevat;
▼M37
c bis)
gegevens die zijn verkregen met nieuwe benaderingsmethoden;
▼B
d) andere uit internationaal erkende chemische programma's verkregen informatie over het mengsel zelf of over de stoffen die het bevat.
De informatie heeft betrekking hebben op de vorm of de fysische toestand waarin de stof in de handel wordt gebracht en, voor zover van toepassing, waarin de stof naar redelijke verwachting zal worden gebruikt.
2. Indien de in lid 1 bedoelde informatie over het mengsel zelf beschikbaar is en de fabrikant, importeur of downstreamgebruiker zich ervan heeft vergewist dat die informatie adequaat en betrouwbaar en, indien toepasselijk, wetenschappelijk geldig is, gebruikt de fabrikant, importeur of downstreamgebruiker die informatie voor de evaluatie overeenkomstig hoofdstuk 2 van deze titel, behoudens de leden 3 en 4.
▼M37
3. Voor de evaluatie van mengsels op grond van hoofdstuk 2 van deze titel ten aanzien van de gevarenklassen “mutageniteit in geslachtscellen”, “kankerverwekkendheid”, “voortplantingstoxiciteit”, “hormoonontregelende werking met gevolgen voor de menselijke gezondheid” en “hormoonontregelende werking met gevolgen voor het milieu” die zijn bedoeld in de punten 3.5.3.1, 3.6.3.1, 3.7.3.1, 3.11.3.1 en 4.2.3.1 van bijlage I, gebruikt de fabrikant, importeur en downstreamgebruiker alleen de in lid 1 bedoelde relevante beschikbare informatie voor de stoffen in het mengsel en niet voor het mengsel zelf.
Indien de beschikbare testgegevens over het mengsel zelf duiden op in geslachtscellen mutagene, kankerverwekkende of voor de voortplanting giftige eigenschappen, dan wel hormoonontregelende werking met gevolgen voor de menselijke gezondheid of het milieu die niet uit de in de eerste alinea bedoelde relevante beschikbare informatie van de afzonderlijke stoffen naar voren zijn gekomen, worden ook die gegevens in aanmerking genomen bij de evaluatie van het in de eerste alinea bedoelde mengsel.
4. Voor de evaluatie van mengsels op grond van hoofdstuk 2 van deze titel ten aanzien van de eigenschappen “biologische afbreekbaarheid, persistentie, mobiliteit en bioaccumulatie” binnen de gevarenklassen “gevaarlijk voor het aquatisch milieu”, “persistente, bioaccumulerende en toxische of zeer persistente, zeer bioaccumulerende eigenschappen”, en “persistente, mobiele en toxische, zeer persistente en zeer mobiele eigenschappen” die zijn bedoeld in de punten 4.1.2.8, 4.1.2.9, 4.3.2.3.1, 4.3.2.3.2, 4.4.2.3.1 en 4.4.2.3.2 van bijlage I, gebruikt de fabrikant, importeur en downstreamgebruiker alleen de in lid 1 bedoelde relevante beschikbare informatie voor de stoffen in het mengsel en niet voor het mengsel zelf.
▼B
5. Indien voor het mengsel zelf geen of ontoereikende testgegevens als bedoeld in lid 1 beschikbaar zijn, gebruikt de fabrikant, importeur of downstreamgebruiker andere beschikbare informatie over de afzonderlijke stoffen en soortgelijke geteste mengsels die ook relevant geacht kunnen worden om na te gaan of het mengsel gevaarlijk is, mits de fabrikant, importeur of downstreamgebruiker zich ervan heeft vergewist dat de informatie adequaat en betrouwbaar is met het oog op de evaluatie overeenkomstig artikel 9, lid 4.
```

### eu-clp-regulation-1272-2008 p-d224a5b69edafa126119f40c (cited by lk-2146c591-86a3-4f4d-bb7e-b8a22603cf15, lk-6657f59b-51fc-4a61-9854-35db33bf0875, lk-8c640d04-7b2c-4c8f-a5e3-bde730bb2c03)

```text
Artikel 7
Proeven op dieren en mensen
1. Wanneer voor de toepassing van deze verordening nieuwe proeven worden gedaan, mogen alleen proeven op dieren in de zin van Richtlijn 86/609/EEG worden uitgevoerd als daar geen alternatieven voor zijn die voldoende betrouwbare en kwalitatieve gegevens opleveren.
2. Voor de toepassing van deze verordening zijn proeven op niet-menselijke primaten verboden.
3. Voor de toepassing van deze verordening zijn proeven op mensen verboden. Uit andere bronnen, bijvoorbeeld klinische studies, verkregen gegevens kunnen evenwel voor de toepassing van deze verordening worden gebruikt.
```

### eu-clp-regulation-1272-2008 p-754e66c1c353f928935e12d4 (cited by lk-6657f59b-51fc-4a61-9854-35db33bf0875, lk-8c640d04-7b2c-4c8f-a5e3-bde730bb2c03)

```text
Artikel 8
Genereren van nieuwe informatie over stoffen en mengsels
1. Om na te gaan of aan een stof of mengsel een gezondheids- of milieugevaar zoals omschreven in bijlage I van deze verordening verbonden is, kan de fabrikant, importeur of downstreamgebruiker nieuwe proeven uitvoeren, mits hij eerst alle andere manieren om informatie te genereren, waaronder het toepassen van de regels van punt 1 van bijlage XI bij Verordening (EG) nr. 1907/2006, heeft onderzocht.
2. Om na te gaan of aan een stof of mengsel een of meer van de in bijlage I, deel 2, bedoelde fysische gevaren verbonden zijn, voert de fabrikant, importeur of downstreamgebruiker de in dat deel voorgeschreven proeven uit, tenzij er al adequate en betrouwbare gegevens beschikbaar zijn.
3. De in lid 1 bedoelde proeven worden uitgevoerd volgens een van de volgende methoden:
a) de in artikel 13, lid 3, van Verordening (EG) nr. 1907/2006 bedoelde testmethoden;
of
b) deugdelijke wetenschappelijke beginselen die internationaal zijn erkend, of methoden die volgens internationale procedures zijn gevalideerd.
4. Ingeval de fabrikant, importeur of downstreamgebruiker nieuwe ecotoxicologische of toxicologische proeven en analysen uitvoert, worden die uitgevoerd met inachtneming van artikel 13, lid 4, van Verordening (EG) nr. 1907/2006.
5. Uiterlijk vanaf 1 januari 2014 worden nieuwe proeven voor fysische gevaren die voor de toepassing van deze verordening worden verricht, uitgevoerd volgens een toepasselijk erkend kwaliteitsborgingsysteem of door laboratoria die aan een toepasselijke erkende norm voldoen.
6. Proeven die met het oog op de toepassing van deze verordening worden verricht, worden uitgevoerd op de stof of het mengsel in de vorm(en) of de fysische toestand(en) waarin de stof of het mengsel in de handel wordt gebracht en waarin het naar redelijke verwachting wordt gebruikt.
HOOFDSTUK 2
Evaluatie van de informatie over de gevaren en bepaling van de indeling
```

### eu-clp-regulation-1272-2008 p-8d7e7ae79206f953812df3d0 (context by lk-8c640d03-7b2c-4c8f-a5e3-bde730bb2c02)

```text
Artikel 5
Inventarisatie en bestudering van de over stoffen beschikbare informatie
1. Fabrikanten, importeurs en downstreamgebruikers van een stof inventariseren de relevante beschikbare informatie om te bepalen of aan de stof een materieel, gezondheids- of milieugevaar verbonden is zoals omschreven in bijlage I, en met name de volgende informatie:
a) volgens de in artikel 8, lid 3, genoemde methoden gegenereerde gegevens;
b) epidemiologische gegevens en ervaringen over de effecten op de mens, bijvoorbeeld gegevens over beroepsmatige blootstelling en uit ongevallendatabases;
c) andere overeenkomstig punt 1 van bijlage XI bij Verordening (EG) nr. 1907/2006 gegenereerde informatie;
▼M37
c bis)
gegevens die zijn verkregen met nieuwe benaderingsmethoden;
▼B
d) nieuwe wetenschappelijke informatie;
e) andere uit internationaal erkende chemische programma's verkregen informatie.
De informatie heeft betrekking op de vorm of de fysische toestand waarin de stof in de handel wordt gebracht en waarin de stof naar redelijke verwachting zal worden gebruikt.
2. Fabrikanten, importeurs en downstreamgebruikers bestuderen de in lid 1 bedoelde informatie om na te gaan of die adequaat, betrouwbaar en wetenschappelijk geldig is met het oog op de evaluatie overeenkomstig hoofdstuk 2 van deze titel.
▼M37
3. Een stof die meer dan één bestanddeel bevat in de vorm van een afzonderlijk bestanddeel, geïdentificeerde verontreiniging of additief waarvoor de in lid 1 bedoelde relevante informatie beschikbaar is, wordt geëvalueerd, waarbij gebruik wordt gemaakt van de beschikbare informatie over die bekende bestanddelen en over de stof zelf.
4. Voor de evaluatie van een stof met meer dan één bestanddeel op grond van hoofdstuk 2 ten aanzien van de gevarenklassen “mutageniteit in geslachtscellen”, “kankerverwekkendheid”, “voortplantingstoxiciteit”, “hormoonontregelende werking met gevolgen voor de menselijke gezondheid” en “hormoonontregelende werking met gevolgen voor het milieu” die zijn bedoeld in de punten 3.5, 3.6, 3.7, 3.11 en 4.2 van bijlage I, gebruikt de fabrikant, importeur en downstreamgebruiker de in lid 1 bedoelde relevante beschikbare informatie voor elk van de bekende bestanddelen.
Relevante beschikbare informatie over een stof met meer dan één bestanddeel zelf wordt in aanmerking genomen wanneer aan een van de volgende voorwaarden is voldaan:
a) uit de informatie blijkt de aanwezigheid van voor de geslachtscellen mutagene, kankerverwekkende, of voor de voortplanting giftige eigenschappen, dan wel hormoonontregelende werking met gevolgen voor de menselijke gezondheid of het milieu;
b) de informatie ondersteunt de conclusies op basis van de relevante beschikbare informatie over de bestanddelen van de stof.
```

### eu-clp-regulation-1272-2008 p-ad9b094dd66f4a6fe9656048 (context by lk-8c640d04-7b2c-4c8f-a5e3-bde730bb2c03)

```text
Artikel 9
Evaluatie van de informatie over de gevaren van stoffen en mengsels
1. Fabrikanten, importeurs en downstreamgebruikers van een stof of mengsel evalueren de overeenkomstig hoofdstuk 1 van deze titel geïnventariseerde informatie aan de hand van de indelingscriteria voor elke gevarenklasse of onderverdeling daarvan in bijlage I, delen 2 tot en met 5, om de aan de stof of het mengsel verbonden gevaren te identificeren.
2. Bij de evaluatie van over een stof of mengsel beschikbare testgegevens die zijn verkregen met andere dan de in artikel 8, lid 3, bedoelde testmethoden, vergelijken fabrikanten, importeurs en downstreamgebruikers de gebruikte testmethoden met de in dat artikel aangegeven methoden om na te gaan of de gebruikte methoden van invloed zijn op de in lid 1 van dit artikel bedoelde evaluatie.
▼M37
3. Indien de in lid 1 bedoelde criteria niet rechtstreeks op de beschikbare geïnventariseerde informatie kunnen worden toegepast, maken fabrikanten, importeurs en downstreamgebruikers een evaluatie door bepaling van de bewijskracht op basis van een beoordeling door deskundigen overeenkomstig punt 1.1.1 van bijlage I bij deze verordening, waarbij zij alle beschikbare informatie in aanmerking nemen die van invloed is op de bepaling van de gevaren van de stof of het mengsel, en overeenkomstig punt 1.2 van bijlage XI bij Verordening (EG) nr. 1907/2006.
4. Bij de evaluatie van informatie over de gevaren van mengsels maken fabrikanten, importeurs en downstreamgebruikers, indien voor het mengsel zelf geen of ontoereikende testgegevens beschikbaar zijn, gebruik van de in punt 1.1.3 van bijlage I en in elk punt van de delen 3 en 4 van die bijlage bedoelde extrapolatieprincipes.
Indien meer dan één soortgelijk mengsel beschikbaar is wanneer zij gebruikmaken van de extrapolatieprincipes, passen fabrikanten, importeurs en downstreamgebruikers een bepaling van de bewijskracht op basis van een beoordeling door deskundigen toe overeenkomstig punt 1.1.1 van bijlage I bij deze verordening, waarbij zij alle beschikbare informatie in aanmerking nemen die van invloed is op de bepaling van de gevaren van het mengsel, en overeenkomstig punt 1.2 van bijlage XI bij Verordening (EG) nr. 1907/2006 voor de selectie van de geschiktste soortgelijke mengsels overeenkomstig artikel 6, lid 5, van deze verordening voor hun besluit inzake indeling.
Bij de evaluatie van de informatie over de gevaren van mengsels evalueren fabrikanten, importeurs en downstreamgebruikers, indien toepassing van de extrapolatieprincipes overeenkomstig de eerste en de tweede alinea met die informatie niet mogelijk is, de informatie met behulp van de andere methode(n) zoals beschreven in de delen 3 en 4 van bijlage I.
▼B
5. Bij het beoordelen van de beschikbare informatie voor indeling, bezien de fabrikanten, importeurs en downstreamgebruikers de vorm(en) of de fysische toestand(en) waarin de stof of het mengsel in de handel wordt gebracht en die naar redelijke verwachting wordt gebruikt.
▼M37
```

### eu-clp-regulation-1272-2008 p-5c33b4a6c70e0113f4c5c2e1 (context by lk-8c640d13-7b2c-4c8f-a5e3-bde730bb2c12)

```text
Artikel 41
Overeengekomen vermeldingen
Wanneer de kennisgeving krachtens artikel 40, lid 1, leidt tot verschillende vermeldingen in de in artikel 42 bedoelde inventaris voor dezelfde stof, stellen de informatieverstrekkers en registranten alles in het werk om een overeengekomen vermelding in de inventaris tot stand te brengen. De informatieverstrekkers stellen het Agentschap hiervan op de hoogte.
```

### eu-clp-regulation-1272-2008 p-14f259dea82b94150ee4ac28 (cited by lk-8c640d13-7b2c-4c8f-a5e3-bde730bb2c12)

```text
Artikel 42
Inventaris van indelingen en etiketteringen
1. Het Agentschap stelt een inventaris van indelingen en etiketteringen in de vorm van een databank op en houdt deze bij.
De overeenkomstig artikel 40, lid 1, verstrekte informatie wordt in de inventaris opgenomen, samen met de informatie die is ingediend in het kader van de registratie overeenkomstig Verordening (EG) nr. 1907/2006.
▼M37
Het Agentschap maakt de volgende informatie gratis online openbaar:
a) de informatie als bedoeld in artikel 40, lid 1, punt a);
b) de identiteit van de importeur of fabrikant die de informatie namens de andere leden van de groep indient, in het geval van groepskennisgevingen;
c) informatie in de inventaris zoals bedoeld in artikel 119, lid 1, van Verordening (EG) nr. 1907/2006;
d) de datum van de laatste actualisering van de indeling en etikettering.
Informatie als bedoeld in artikel 40, lid 1, punt a), wordt openbaar gemaakt, tenzij een informatieverstrekker naar behoren motiveert waarom die bekendmaking zijn commerciële belangen of de commerciële belangen van een andere betrokken partij kan schaden.
Het Agentschap verstrekt informatie over legitieme gronden voor het indienen van verzoeken om vertrouwelijke behandeling.
Het Agentschap neemt maatregelen om niet-gerechtvaardigde verzoeken om vertrouwelijke behandeling op te sporen, met inbegrip van automatische screenings en steekproefsgewijze handmatige controles.
▼B
2. Bij ontvangst van aangepaste informatie overeenkomstig artikel 40, lid 2, of artikel 41 werkt het Agentschap de inventaris bij.
3. Naast de in lid 1 bedoelde informatie legt het Agentschap, indien van toepassing, voor elke vermelding de volgende informatie vast:
a) of voor de vermelding een geharmoniseerde indeling en etikettering op Gemeenschapsniveau bestaat, door opname in bijlage VI, deel 3;
b) of het een gezamenlijke vermelding van registranten van dezelfde stof betreft, als bedoeld in artikel 11, lid 1, van Verordening (EG) nr. 1907/2006;
c) of het een overeengekomen vermelding van twee of meer informatieverstrekkers of registranten als bedoeld in artikel 41 betreft;
d) of de vermelding verschilt van een andere vermelding die al voor dezelfde stof in de inventaris is opgenomen.
```

### eu-clp-regulation-1272-2008 p-4aa47b291e5468f0418786d1 (context by lk-8c640d13-7b2c-4c8f-a5e3-bde730bb2c12)

```text
De onder a) bedoelde informatie wordt bijgewerkt indien een besluit overeenkomstig artikel 37, lid 5, wordt genomen.
▼M37
3 bis.
Indien het Agentschap van mening is dat een vermelding onvolledig, onjuist of verouderd is, verzoekt het de informatieverstrekker de correcte vermelding mede te delen.
▼B
TITEL VI
BEVOEGDE INSTANTIES EN HANDHAVING
```

### eu-clp-regulation-1272-2008 p-6338c26e0a93396385dff55d (context by lk-8c640d14-7b2c-4c8f-a5e3-bde730bb2c13, lk-bc5cccf1-13df-4b26-9522-05d24aa62d1e)

```text
Artikel 51
Vrij verkeer van goederen
De lidstaten mogen het in de handel brengen van stoffen en mengsels die in overeenstemming zijn met deze verordening, en in voorkomend geval met communautaire besluiten die ter uitvoering van deze verordening zijn vastgesteld, niet verbieden, beperken of belemmeren om redenen die verband houden met de indeling, etikettering of verpakking van stoffen en mengsels.
```

### eu-clp-regulation-1272-2008 p-1114eb80c708a781ac40ae18 (cited by lk-8c640d14-7b2c-4c8f-a5e3-bde730bb2c13, lk-8c640d15-7b2c-4c8f-a5e3-bde730bb2c14)

```text
Artikel 52
Vrijwaringsclausule
1. Wanneer een lidstaat gegronde redenen heeft om aan te nemen dat een stof of mengsel, hoewel ten aanzien daarvan aan de voorschriften van deze verordening wordt voldaan, niettemin een ernstig risico voor de gezondheid van de mens of voor het milieu vormt wegens de indeling, etikettering of verpakking ervan, kan die lidstaat passende voorlopige maatregelen nemen. De lidstaat stelt de Commissie, het Agentschap en de overige lidstaten daarvan onverwijld op de hoogte, met vermelding van de redenen voor zijn besluit.
▼M37
2. Binnen zestig dagen na ontvangst van de informatie van de lidstaat stelt de Commissie volgens de in artikel 54, lid 2, bedoelde onderzoeksprocedure uitvoeringshandelingen vast waarbij zij de voorlopige maatregel voor een in het besluit bepaalde termijn goedkeurt dan wel de lidstaat verzoekt de voorlopige maatregel in te trekken.
▼B
3. Indien een in lid 2 bedoelde voorlopige maatregel in verband met indeling of etikettering van een stof wordt goedgekeurd, dient de bevoegde instantie van de betrokken lidstaat volgens de in artikel 37 bedoelde procedure binnen drie maanden na het besluit van de Commissie bij het Agentschap een voorstel voor een geharmoniseerde indeling en etikettering in.
```

### eu-clp-regulation-1272-2008 p-62660646f15f6b6f60ffef7f (cited by lk-8c640d14-7b2c-4c8f-a5e3-bde730bb2c13, lk-8c640d15-7b2c-4c8f-a5e3-bde730bb2c14, lk-8c640d16-7b2c-4c8f-a5e3-bde730bb2c15)

```text
Artikel 53
Aanpassing aan technische en wetenschappelijke vooruitgang
▼M20
1. De Commissie is bevoegd om overeenkomstig artikel 53 bis gedelegeerde handelingen vast te stellen tot wijziging van artikel 6, lid 5, artikel 11, lid 3, de artikelen 12 en 14, artikel 18, lid 3, punt b), artikel 23, de artikelen 25 tot en met 29, artikel 35, lid 2, tweede en derde alinea, en de bijlagen I tot en met VIII teneinde deze aan de technische en wetenschappelijke vooruitgang aan te passen, waarbij zij terdege rekening houdt met de verdere ontwikkelingen betreffende het GHS, met name VN-wijzigingen met betrekking tot het gebruik van informatie over soortgelijke mengsels, en waarbij zij de ontwikkelingen in het kader van internationaal erkende chemische programma’s en de gegevens uit ongevallendatabases in acht neemt.
Indien zulks om dwingende redenen van urgentie vereist is, is de in artikel 53 ter neergelegde procedure van toepassing op overeenkomstig dit lid vastgestelde gedelegeerde handelingen.
▼M37
1 bis.
De Commissie is overeenkomstig artikel 53 bis bevoegd om gedelegeerde handelingen vast te stellen tot wijziging van punt 1.6 van bijlage I om de etiketteringselementen die uitsluitend op een digitaal etiket aangebracht mogen worden, op te nemen, mits het volgens het GHS niet verplicht is dergelijke etiketteringselementen op het fysieke label te vermelden. Bij de vaststelling van deze gedelegeerde handelingen houdt de Commissie rekening met de mate van digitale geletterdheid van alle bevolkingsgroepen in de Unie, maatschappelijke behoeften en de behoefte om een hoge mate van bescherming van de menselijke gezondheid en het milieu te bereiken.
1 ter.
Met het oog op de aanpassing aan technologische veranderingen en toekomstige ontwikkelingen op het gebied van digitalisering, is de Commissie overeenkomstig artikel 53 bis bevoegd om gedelegeerde handelingen vast te stellen om deze verordening aan te vullen door de voorschriften voor de in artikelen 34 bis en 34 ter bedoelde digitale etikettering nader te bepalen. Deze nadere bepaling heeft met name betrekking op de IT-oplossingen waarvan gebruikgemaakt mag worden en de alternatieve middelen om de informatie te verstrekken. Wanneer de Commissie dergelijke gedelegeerde handelingen vaststelt:
a) zorgt zij voor samenhang met andere relevante handelingen van de Unie;
b) bevordert zij innovatie;
c) zorgt zij voor technologische neutraliteit door geen beperkingen of eisen op te leggen betreffende de keuze van technologie of apparatuur, binnen de grenzen van de compatibiliteit en het vermijden van interferentie;
d) houdt zij rekening met de mate van digitale geletterdheid van alle bevolkingsgroepen in de Unie, alsook met de beschikbaarheid van de nodige draadloze en andere technologische infrastructuur waarmee onbeperkte toegang tot informatie over chemische stoffen kan worden verkregen;
e) zorgt zij ervoor dat de digitalisering de bescherming van de menselijke gezondheid en het milieu niet in gevaar brengt.
▼M37
2. De Commissie, handelend namens de Unie en de lidstaten, werkt samen, op een wijze die aansluit bij haar rol in de relevante fora van de Verenigde Naties, met het oog op de bevordering van de harmonisatie van de criteria voor de indeling en etikettering van hormoonontregelaars met gevolgen voor de menselijke gezondheid, hormoonontregelaars met gevolgen voor het milieu, persistente, bioaccumulerende en toxische, zeer persistente en zeer bioaccumulerende, persistente, mobiele en toxische en zeer persistente en zeer mobiele stoffen, alsook de aanpassing van de criteria voor alternatieve benaderingen, met name testmethoden zonder dierproeven, en de beoordeling van de behoefte aan nieuwe criteria voor immunotoxische en neurotoxische stoffen.
▼M37
3. De Commissie evalueert regelmatig de ontwikkeling van alternatieve benaderingen, zoals de alternatieve methoden als bedoeld in artikel 13, lid 1, van Verordening (EG) nr. 1907/2006 voor de indeling van stoffen en mengsels, met name testmethoden zonder dierproeven, en stelt gedelegeerde handelingen vast overeenkomstig artikel 53 bis om bijlage I bij deze verordening te actualiseren teneinde die technische vooruitgang, voor zover relevant, weer te geven. Bij voorkeur binnen 18 maanden vanaf de datum waarop de criteria voor niet met dierproeven verkregen gegevens zijn opgenomen in de geharmoniseerde criteria voor de indeling en etikettering op VN-niveau stelt de Commissie overeenkomstig artikel 53 bis een gedelegeerde handeling vast om bijlage I bij deze verordening bij te werken met het oog op de aanpassing van de criteria.
▼M20
```

### eu-clp-regulation-1272-2008 p-697d41d78b35dd2bd4e7e01d (cited by lk-8c640d15-7b2c-4c8f-a5e3-bde730bb2c14, lk-8c640d16-7b2c-4c8f-a5e3-bde730bb2c15)

```text
Artikel 53 bis
Uitoefening van de bevoegdheidsdelegatie
1. De bevoegdheid om gedelegeerde handelingen vast te stellen, wordt aan de Commissie toegekend onder de in dit artikel neergelegde voorwaarden.
▼M37
2. De in artikel 5, lid 8, artikel 37, leden 5 en 7, artikel 45, lid 4, en artikel 53, leden 1, 1 bis, 1 ter, en 3, bedoelde bevoegdheid om gedelegeerde handelingen vast te stellen, wordt aan de Commissie toegekend voor een periode van vijf jaar met ingang van 10 december 2024. De Commissie stelt uiterlijk negen maanden voor het einde van de termijn van vijf jaar een verslag op over de bevoegdheidsdelegatie. De bevoegdheidsdelegatie wordt stilzwijgend met termijnen van dezelfde duur verlengd, tenzij het Europees Parlement of de Raad zich uiterlijk drie maanden voor het einde van elke termijn tegen deze verlenging verzet.
3. Het Europees Parlement of de Raad kan de in artikel 5, lid 8, artikel 37, leden 5 en 7, artikel 45, lid 4, en artikel 53, leden 1, 1 bis, 1 ter, en 3, bedoelde bevoegdheidsdelegatie te allen tijde intrekken. Het besluit tot intrekking beëindigt de delegatie van de in dat besluit genoemde bevoegdheid. Het wordt van kracht op de dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie of op een daarin genoemde latere datum. Het laat de geldigheid van de reeds van kracht zijnde gedelegeerde handelingen onverlet.
▼M20
4. Vóór de vaststelling van een gedelegeerde handeling raadpleegt de Commissie de door elke lidstaat aangewezen deskundigen overeenkomstig de beginselen die zijn neergelegd in het Interinstitutioneel Akkoord van 13 april 2016 over beter wetgeven ( 5 ).
5. Zodra de Commissie een gedelegeerde handeling heeft vastgesteld, doet zij daarvan gelijktijdig kennisgeving aan het Europees Parlement en de Raad.
▼M37
6. Een op grond van artikel 5, lid 8, artikel 37, leden 5 en 7, artikel 45, lid 4, of artikel 53, lid 1, 1 bis, 1 ter of 3, vastgestelde gedelegeerde handeling treedt alleen in werking indien het Europees Parlement noch de Raad daartegen binnen een termijn van twee maanden na de kennisgeving van de handeling aan het Europees Parlement en de Raad bezwaar heeft gemaakt, of indien het Europees Parlement en de Raad voor het verstrijken van die termijn de Commissie hebben medegedeeld dat zij daartegen geen bezwaar zullen maken. Die termijn wordt op initiatief van het Europees Parlement of de Raad met twee maanden verlengd.
▼M20
```

### eu-clp-regulation-1272-2008 p-60704d39b28d66604878d010 (context by lk-8c640d16-7b2c-4c8f-a5e3-bde730bb2c15, lk-8c640d17-7b2c-4c8f-a5e3-bde730bb2c16)

```text
Artikel 53 ter
Spoedprocedure
1. Een overeenkomstig dit artikel vastgestelde gedelegeerde handeling treedt onverwijld in werking en is van toepassing zolang geen bezwaar wordt gemaakt overeenkomstig lid 2. In de kennisgeving van de gedelegeerde handeling aan het Europees Parlement en de Raad wordt vermeld om welke redenen wordt gebruikgemaakt van de spoedprocedure.
2. Het Europees Parlement of de Raad kan overeenkomstig de in artikel 53 bis, lid 6, bedoelde procedure bezwaar maken tegen een gedelegeerde handeling. In dat geval trekt de Commissie de handeling onmiddellijk in na de kennisgeving van het besluit waarbij het Europees Parlement of de Raad bezwaar maakt.
▼M37
```

### eu-clp-regulation-1272-2008 p-f01d0bc336557be37a09f500 (cited by lk-8c640d17-7b2c-4c8f-a5e3-bde730bb2c16)

```text
Artikel 53 quater
Afzonderlijke gedelegeerde handelingen voor verschillende gedelegeerde bevoegdheden
De Commissie stelt met betrekking tot elke haar krachtens deze verordening gedelegeerde bevoegdheid een afzonderlijke gedelegeerde handeling vast, met uitzondering van de op grond van artikel 37, lid 5, en artikel 53, lid 1, gedelegeerde bevoegdheden tot wijziging van bijlage VI, waarbij de delen 1 en 2 van die bijlage samen met deel 3 van die bijlage met één handeling kunnen worden gewijzigd.
▼B
```

### eu-clp-regulation-1272-2008 p-629d11ce944792f727979186 (context by lk-8c640d17-7b2c-4c8f-a5e3-bde730bb2c16, lk-a25f1701-2c90-48a5-b773-9ca730bb2c00)

```text
Artikel 54
Comitéprocedure
▼M37
1. De Commissie wordt bijgestaan door het bij artikel 133 van Verordening (EG) nr. 1907/2006 ingestelde comité. Dat comité is een comité in de zin van Verordening (EU) nr. 182/2011 van het Europees Parlement en de Raad ( 6 ).
2. Wanneer naar dit lid wordt verwezen, is artikel 5 van Verordening (EU) nr. 182/2011 van toepassing.
▼M20 —————
▼M37
```

### eu-clp-regulation-1272-2008 p-cee1b2c2d9fe09880a8882ad (cited by lk-93d91742-6a36-499a-8be8-12d09a0a9fee, lk-9dd5d82c-665a-4dda-8f4e-7dc5a87eef20, lk-dc4f3e7d-b6f8-4423-9e0a-4b9ccb3f5222)

```text
Artikel 46
Handhaving en rapportage
1. De lidstaten nemen alle nodige maatregelen, met inbegrip van het onderhouden van een systeem van officiële controles, om te waarborgen dat stoffen en mengsels niet in de handel worden gebracht tenzij zij overeenkomstig deze verordening ingedeeld, geëtiketteerd, aangemeld en verpakt zijn.
▼M37
1 bis.
Voor de toepassing van lid 1 geven de in artikel 43 van deze verordening bedoelde handhavingsautoriteiten follow-up aan klachten of meldingen in verband met niet-naleving van deze verordening en gaan zij na of de in artikel 3, punt 16, van Verordening (EU) 2019/1020 bedoelde corrigerende maatregelen zijn genomen.
▼B
2. De lidstaten dienen elke vijf jaar vóór 1 juli bij het Agentschap een verslag in over de resultaten van de officiële controles en de andere genomen handhavingsmaatregelen. Het eerste verslag wordt uiterlijk op 20 januari 2012 ingediend. Het Agentschap stelt deze verslagen beschikbaar aan de Commissie, die ze in aanmerking neemt bij het verslag dat zij overeenkomstig artikel 117 van Verordening (EG) nr. 1907/2006 opstelt.
3. Het in artikel 76, lid 1, onder f), van Verordening (EG) nr. 1907/2006 bedoelde forum voert de in artikel 77, lid 4, onder a) tot en met g), van Verordening (EG) nr. 1907/2006 vermelde taken uit betreffende de handhaving van de onderhavige verordening.
```

### eu-clp-regulation-1272-2008 p-99796f89d9645b00f7d54345 (cited by lk-9dd5d82c-665a-4dda-8f4e-7dc5a87eef20, lk-dc4f3e7d-b6f8-4423-9e0a-4b9ccb3f5222)

```text
Artikel 45
Aanwijzing van organen die verantwoordelijk zijn voor het ontvangen van informatie in verband met de gezondheid, met het oog op respons in noodgevallen
▼M37
1. De lidstaten wijzen een of meer organen aan die verantwoordelijk zijn voor het ontvangen van de relevante geharmoniseerde informatie in verband met de gezondheid, met het oog op respons in noodgevallen en preventieve maatregelen overeenkomstig bijlage VIII.
▼B
2. De aangewezen organen bieden alle nodige waarborgen inzake de vertrouwelijke behandeling van de ontvangen informatie. Deze informatie mag alleen worden gebruikt:
a) om te reageren op medische verzoeken met het oog op zowel preventieve als curatieve maatregelen, met name bij spoedgevallen;
en tevens
▼M37
b) op verzoek van de lidstaat, de Commissie of het Agentschap om door middel van statistische analyse te bepalen waar de risicobeheersmaatregelen vatbaar zijn voor verbetering.
▼B
De informatie mag niet voor andere doeleinden worden gebruikt.
3. De aangewezen organen beschikken over alle informatie die zij van de voor het in de handel brengen verantwoordelijke importeurs en downstreamgebruikers nodig hebben om hun taken uit te voeren.
▼M20
4. De Commissie is bevoegd om, na overleg met relevante belanghebbenden, zoals de European Association of Poison Centres and Clinical Toxicologists (Europese vereniging van antigifcentra en klinisch toxicologen — EAPCCT), overeenkomstig artikel 53 bis gedelegeerde handelingen vast te stellen tot wijziging van bijlage VIII met het oog op de verdere harmonisatie van de informatie in verband met respons in noodgevallen en preventieve maatregelen op gezondheidsgebied.
▼B
```

### eu-clp-regulation-1272-2008 p-8330f25225d6739af46d0eea (cited by lk-a25f1701-2c90-48a5-b773-9ca730bb2c00, lk-a25f1702-2c90-48a5-b773-9ca730bb2c01)

```text
Artikel 54 bis
Verslaglegging en evaluatie
1. Uiterlijk op 11 december 2029 dient de Commissie bij het Europees Parlement en bij de Raad een wetenschappelijk verslag in over het onderzoek van de informatie over uit planten geëxtraheerde stoffen met meer dan één bestanddeel. In voorkomend geval kan het verslag vergezeld gaan van een wetgevingsvoorstel.
2. Uiterlijk op 11 december 2029 dient de Commissie bij het Europees Parlement, de Raad en het Europees Economisch en Sociaal Comité een evaluatieverslag in waarin wordt beoordeeld of de vereisten in de punten 3.1 en 3.2 van bijlage II inzake kinderveilige sluitingen en tastbare gevarenaanduidingen moeten worden uitgebreid tot andere gevarenklassen. Indien gerechtvaardigd door de resultaten van het verslag, handelt de Commissie in overeenstemming met artikel 53, lid 1.
▼B
```

### eu-clp-regulation-1272-2008 p-5457510f14e543213f60909c (cited by lk-a25f1701-2c90-48a5-b773-9ca730bb2c00, lk-a25f1702-2c90-48a5-b773-9ca730bb2c01, lk-a25f1703-2c90-48a5-b773-9ca730bb2c02)

```text
Artikel 55
Wijziging van Richtlijn 67/548/EEG
Richtlijn 67/548/EEG wordt als volgt gewijzigd:
1) Artikel 1, lid 2, tweede alinea, wordt geschrapt.
2) Artikel 4 wordt als volgt gewijzigd:
a) lid 3 wordt vervangen door:
„3.
Indien voor een bepaalde stof een vermelding met de geharmoniseerde indeling en etikettering in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels ( *1 ) is opgenomen, wordt die stof overeenkomstig die vermelding ingedeeld en zijn de leden 1 en 2 niet van toepassing op de door die vermelding bestreken gevaarscategorieën.
b) lid 4 wordt geschrapt.
3) Artikel 5 wordt als volgt gewijzigd:
a) lid 1, tweede alinea, wordt geschrapt;
b) lid 2 wordt vervangen door:
„2.
De in lid 1, eerste alinea, bedoelde maatregelen zijn van toepassing totdat de stof in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 is opgenomen voor de door die vermelding bestreken gevaarscategorieën of totdat volgens de procedure van artikel 37 van Verordening (EG) nr. 1272/2008 besloten is de stof niet op te nemen.”.
4) Artikel 6 wordt vervangen door:
Άρθρο 6
Υποχρέωση διεξαγωγής ερευνών
„De fabrikanten, distributeurs en importeurs van stoffen die wel in Einecs maar niet in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 zijn opgenomen, stellen een onderzoek in teneinde kennis te nemen van de bestaande relevante en toegankelijke gegevens betreffende de eigenschappen van die stoffen. Aan de hand van die gegevens moeten zij gevaarlijke stoffen verpakken en voorlopig kenmerken overeenkomstig de artikelen 22 tot en met 25 van deze richtlijn en de criteria van bijlage VI van deze richtlijn.”.
5) In artikel 22 worden de leden 3 en 4 geschrapt.
6) Artikel 23, lid 2, wordt als volgt gewijzigd:
```

### eu-clp-regulation-1272-2008 p-1cd1b79f31a302e70d33f118 (cited by lk-a25f1702-2c90-48a5-b773-9ca730bb2c01, lk-a25f1703-2c90-48a5-b773-9ca730bb2c02)

```text
a) onder a) worden de woorden „bijlage I” vervangen door „deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008”;
b) onder c) worden de woorden „bijlage I” vervangen door „deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008”;
c) onder d) worden de woorden „bijlage I” vervangen door „deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008”;
d) onder e) worden de woorden „bijlage I” vervangen door „deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008”;
e) onder f) worden de woorden „bijlage I” vervangen door „deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008”.
7) Artikel 24, lid 4, tweede alinea, wordt geschrapt.
8) Artikel 28 wordt geschrapt.
9) In artikel 31 worden de leden 2 en 3 geschrapt.
10) Het volgende artikel wordt ingevoegd na artikel 32:
„Artikel 32 bis
Overgangsbepalingen betreffende etikettering en verpakking van stoffen
De artikelen 22 tot en met 25 zijn vanaf 1 december 2010 niet van toepassing voor stoffen.”.
11) Bijlage I wordt geschrapt.
```

### eu-clp-regulation-1272-2008 p-240677737fa5680546e191dd (context by lk-a25f1703-2c90-48a5-b773-9ca730bb2c02)

```text
Artikel 56
Wijziging van Richtlijn 1999/45/EG
Richtlijn 1999/45/EG wordt als volgt gewijzigd:
1) In artikel 3, lid 2, eerste streepje, worden de woorden „bijlage I van Richtlijn 67/548/EEG” vervangen door „deel 3 van bijlage VI van Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels ( *2 ).
2) De woorden „bijlage I van Richtlijn 67/548/EEG” worden vervangen door „deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008” in:
a) artikel 3, lid 3;
b) artikel 10, lid 2, punten 2.3.1, 2.3.2, 2.3.3 en 2.4, eerste streepje;
c) bijlage II, punten a) en b) en de laatste alinea van de inleiding;
d) bijlage II, deel A,
— punt 1.1.1, onder a) en b),
— punt 1.2, onder a) en b),
— punt 2.1.1, onder a) en b),
— punt 2.2, onder a) en b),
— punt 2.3, onder a) en b),
— punt 3.1.1, onder a) en b),
— punt 3.3, onder a) en b),
— punt 3.4, onder a) en b),
— punt 4.1.1, onder a) en b),
— punt 4.2.1, onder a) en b),
— punt 5.1.1, onder a) en b),
```

### eu-clp-regulation-1272-2008 p-d34d6cf7c793b133024bfe5b (context by lk-a25f1704-2c90-48a5-b773-9ca730bb2c03)

```text
i) het eerste streepje wordt geschrapt;
ii) het tweede streepje wordt vervangen door:
— „—
de vaststelling van stoffen als CMR-, PBT-, zPzB- of even zorgwekkende stoffen overeenkomstig artikel 59;”;
b) in deel II wordt punt 1 geschrapt.
9) De tabel in bijlage XVII wordt als volgt gewijzigd:
a) de kolom „Benaming van de stof of de groepen van stoffen of van het preparaat” wordt als volgt gewijzigd:
i) vermeldingen 28, 29 en 30 worden vervangen door:
„28. Stoffen die in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 als kankerverwekkende stof van categorie 1A of 1B (tabel 3.1) zijn ingedeeld of als kankerverwekkende stof van categorie 1 of 2 (tabel 3.2), en die als volgt zijn vermeld:
— kankerverwekkende stof van categorie 1A (tabel 3.1)/kankerverwekkende stof categorie 1 (tabel 3.2): vermeld in aanhangsel 1;
— kankerverwekkende stof van categorie 1B (tabel 3.1)/kankerverwekkende stof categorie 2 (tabel 3.2): vermeld in aanhangsel 2.
29. Stoffen die in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 als in geslachtscellen mutagene stof van categorie 1A of 1B (tabel 3.1) zijn ingedeeld of mutagene stof van categorie 1 of 2 (tabel 3.2), en die als volgt zijn vermeld:
— mutagene stof van categorie 1A (tabel 3.1)/mutagene stof categorie 1 (tabel 3.2): vermeld in aanhangsel 3,
— mutagene stof van categorie 1B (tabel 3.1)/mutagene stof categorie 1 (tabel 3.2): vermeld in aanhangsel 4.
30. Stoffen die in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 als voor de voortplanting giftige stof van categorie 1A of 1B (tabel 3.1) of voor de voortplanting giftige stof van categorie 1 of 2 (tabel 3.2) zijn ingedeeld en die als volgt zijn vermeld:
— voor de voortplanting giftige stof van categorie 1A, schadelijke gevolgen voor de seksuele functie, de vruchtbaarheid of de ontwikkeling (tabel 3.1) of voor de voortplanting giftige stof van categorie 1 met R60 (Kan de vruchtbaarheid schaden), of R61 (Kan het ongeboren kind schaden) (tabel 3.2), vermeld in aanhangsel 5;
— voor de voortplanting giftige stof van categorie 1B, schadelijke gevolgen voor de seksuele functie, de vruchtbaarheid of de ontwikkeling (tabel 3.1) of voor de voortplanting giftige stof van categorie 1 met R60 (Kan de vruchtbaarheid schaden), of R61 (Kan het ongeboren kind schaden) (tabel 3.2), vermeld in aanhangsel 6.”;
b) in de kolom „Beperkingsvoorwaarden”, in punt 28,wordt het eerste streepje van punt 1 vervangen door:
— „—
hetzij de in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008, of”.
```

### eu-clp-regulation-1272-2008 p-819b30785f3a1a5b4a6ef9ef (cited by lk-a25f1704-2c90-48a5-b773-9ca730bb2c03, lk-a25f1705-2c90-48a5-b773-9ca730bb2c04)

```text
10) De aanhangsels 1 tot en met 6 bij bijlage XVII worden als volgt gewijzigd:
a) het voorwoord wordt als volgt gewijzigd:
i) onder het kopje „Naam van de stof” worden de woorden „bijlage I van Richtlijn 67/548/EEG” vervangen door „deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008”;
ii) onder het kopje „Catalogusnummer” worden de woorden „bijlage I van Richtlijn 67/548/EEG” vervangen door „deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008”;
iii) onder het kopje „Nota’s” worden de woorden „het voorwoord van bijlage I van Richtlijn 67/548/EEG” vervangen door „deel 1 van bijlage VI bij Verordening (EG) nr. 1272/2008”;
iv) nota A wordt vervangen door:
„Nota A
Onverminderd artikel 17, lid 2, van Verordening (EG) nr. 1272/2008, moet op het etiket als naam van de stof een van de benamingen in deel 3 van bijlage VI bij die verordening worden vermeld.
In dat deel wordt soms een algemene benaming gebruikt, zoals „…verbindingen” of „…zouten”. In dat geval moet de leverancier die een dergelijke stof in de handel brengt, op het etiket de juiste naam vermelden, met inachtneming van punt 1.1.1.4, van bijlage VI bij Verordening (EG) nr. 1272/2008.
Indien een stof in deel 3, van bijlage VI bij Verordening (EG) nr. 1272/2008 is opgenomen, worden, overeenkomstig die verordening, de etiketteringselementen voor elke specifieke indeling die onder de vermelding in dat deel valt, op het etiket gebruikt, samen met de toepasselijke etiketteringselementen voor andere indelingen die niet onder die vermelding vallen en andere toepasselijke etiketteringselementen overeenkomstig artikel 17 van die verordening.
Voor stoffen die onder één bepaalde groep stoffen van bijlage VI, deel 3, van Verordening (EG) nr. 1272/2008 vallen, worden de etiketteringselementen voor elke specifieke indeling die onder de vermelding in dat deel valt, op het etiket gebruikt, samen met de toepasselijke etiketteringselementen voor andere indelingen die niet onder die vermelding vallen en andere toepasselijke etiketteringselementen overeenkomstig artikel 17 van die verordening.
Voor stoffen die onder meer dan één groep stoffen van bijlage VI, deel 3, bij Verordening (EG) nr. 1272/2008 vallen, worden de etiketteringselementen voor elke specifieke indeling die onder de beide vermeldingen in dat deel valt, op het etiket gebruikt, samen met de toepasselijke etiketteringselementen voor andere indelingen die niet onder die vermelding vallen en andere toepasselijke etiketteringselementen overeenkomstig artikel 17 van die verordening. Wanneer er in die twee vermeldingen voor dezelfde gevarenklasse of onderverdeling daarvan twee verschillende indelingen worden gegeven, wordt de ernstigste indeling gebruikt.”;
v) nota D wordt vervangen door:
„Nota D
Sommige stoffen die spontaan kunnen polymeriseren of ontleden, worden doorgaans in een gestabiliseerde vorm in de handel gebracht. In deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 zijn die stoffen in gestabiliseerde vorm opgenomen.
Dergelijke stoffen worden echter soms in een niet-gestabiliseerde vorm in de handel gebracht. In dat geval moet de leverancier die een dergelijke stof in de handel brengt, op het etiket de naam van de stof met daaraan toegevoegd de vermelding „niet-gestabiliseerd” aanbrengen.”;
vi) nota E wordt geschrapt;
vii) nota H wordt vervangen door:
„Nota H
De voor deze stof vermelde indeling en etikettering heeft alleen betrekking op het gevaar of de gevaren zoals aangegeven door de vermelde gevarenaanduiding(en) in combinatie met de vermelde gevarenindeling. Voor alle andere gevarenklassen, onderverdelingen daarvan en categorieën dienen leveranciers van deze stof zich te houden aan de eisen van artikel 4 van Verordening (EG) nr. 1272/2008.
```

### eu-clp-regulation-1272-2008 p-d0654686ded04695f919c3bc (cited by lk-a25f1704-2c90-48a5-b773-9ca730bb2c03, lk-a25f1705-2c90-48a5-b773-9ca730bb2c04)

```text
Voor het uiteindelijke etiket moeten de voorschriften van punt 1.2 van bijlage I bij Verordening (EG) nr. 1272/2008 worden gevolgd.”;
viii) nota K wordt vervangen door:
„Nota K
De stof hoeft niet als kankerverwekkend of mutageen te worden ingedeeld als kan worden aangetoond dat zij minder dan 0,1 % (g/g) buta-1,3-dieen (Einecs-nr. 203-450-8) bevat. Als de stof niet als kankerverwekkend of mutageen wordt ingedeeld, gelden hiervoor minimaal de voorzorgsmaatregelen (102-)210-403. Deze nota is alleen van toepassing op bepaalde complexe aardoliederivaten in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008.”;
ix) nota S wordt vervangen door:
„Nota S
Voor deze stof is mogelijk geen etiket overeenkomstig artikel 17 van Verordening (EG) nr. 1272/2008 vereist (zie punt 1.3, bijlage I bij die verordening).”;
b) in aanhangsel 1 wordt de titel vervangen door:
„Punt 28 — Kankerverwekkende stoffen: categorie 1A (tabel 3.1)/categorie 1 (tabel 3.2)”;
c) aanhangsel 2 wordt als volgt gewijzigd:
i) de titel wordt vervangen door „Punt 28 — Kankerverwekkende stoffen: categorie 1B (tabel 3.1)/categorie 2 (tabel 3.2)”;
ii) in de indexnummers 024-017-00-8, 611-024-001, 611-029-00-9, 611-030-00-4 en 650-017-00-8 worden de woorden „Bijlage I van Richtlijn 67/548/EEG” vervangen door „Bijlage VI bij Verordening (EG) nr. 1272/2008”;
d) in aanhangsel 3 wordt de titel vervangen door:
„Punt 29 — Mutagene stoffen: categorie 1A (tabel 3.1)/categorie 1 (tabel 3.2)”;
e) in aanhangsel 4 wordt de titel vervangen door:
„Punt 29 — Mutagene stoffen: categorie 1B (tabel 3.1)/categorie 2 (tabel 3.2)”;
f) in aanhangsel 5 wordt de titel vervangen door:
„Punt 30 — Voor de voorplanting giftige stoffen: categorie 1A (tabel 3.1)/categorie 2 (tabel 3.2)”;
g) in aanhangsel 6 wordt de titel vervangen door:
„Punt 30 — Voor de voorplanting giftige stoffen: categorie 1B (tabel 3.1)/categorie 2 (tabel 3.2)”.
```

### eu-clp-regulation-1272-2008 p-f6a7cada3320226532858cb3 (context by lk-a25f1705-2c90-48a5-b773-9ca730bb2c04, lk-a25f1706-2c90-48a5-b773-9ca730bb2c05)

```text
11) De woorden „preparaat” en „preparaten” in de zin van artikel 3, lid 2, van Verordening (EG) nr. 1907/2006 worden overal in de tekst vervangen door „mengsel”, respectievelijk „mengsels”.
```

### eu-clp-regulation-1272-2008 p-7d4bb60f106fa2493facdbb0 (cited by lk-a25f1706-2c90-48a5-b773-9ca730bb2c05, lk-a25f1707-2c90-48a5-b773-9ca730bb2c06)

```text
Artikel 58
Wijziging van Verordening (EG) Nr. 1907/2006 vanaf 1 december 2010
Verordening (EG) nr. 1907/2006 zal met ingang van 1 december 2010 als volgt gewijzigd worden:
1) In artikel 14, lid 4, wordt de inleidende zin van vervangen door:
„4.
Indien de registrant als gevolg van de uitvoering van de stappen a) tot en met d) van lid 3 de conclusie trekt dat de stof voldoet aan de criteria voor indeling in een of meer van de volgende gevarenklassen of categorieën van bijlage I bij Verordening (EG) nr. 1272/2008:
a) de gevarenklassen 2.1 tot en met 2.4, 2.6 en 2.7, 2.8 typen A en B, 2.9, 2.10, 2.12, 2.13 categorieën 1 en 2, 2.14 categorieën 1 en 2, en 2.15 typen A tot en met F;
b) de gevarenklassen 3.1 tot en met 3.6, 3.7 schadelijke effecten op de seksuele functie en de vruchtbaarheid of de ontwikkeling, 3.8 andere effecten dan een narcotische werking, 3.9 en 3.10;
c) gevarenklasse 4.1;
d) gevarenklasse 5.1,
of na beoordeling als een PBT of zPzB wordt beschouwd, moet de veiligheidsbeoordeling tevens de volgende aanvullende stappen omvatten:”.
2) Artikel 31 wordt als volgt gewijzigd:
a) lid 1, onder a), wordt vervangen door:
„a)
indien een stof voldoet aan de criteria voor indeling als gevaarlijk overeenkomstig Verordening (EG) nr. 1272/2008 of een mengsel voldoet aan de criteria voor indeling als gevaarlijk overeenkomstig Richtlijn 1999/45/EG; of”;
b) lid 4 wordt vervangen door:
„4.
Het veiligheidsinformatieblad hoeft niet te worden verstrekt voor aan het publiek aangeboden of verkochte stoffen die gevaarlijk zijn overeenkomstig Verordening (EG) nr. 1272/2008 dan wel mengsels die gevaarlijk zijn overeenkomstig Richtlijn 1999/45/EG en die vergezeld gaan van voldoende informatie om gebruikers in staat te stellen de nodige maatregelen op het gebied van de bescherming van de gezondheid van de mens, de veiligheid en het milieu te nemen, tenzij een downstreamgebruiker of distributeur daarom vraagt.”.
3) Artikel 40, lid 1, wordt vervangen door:
„1.
```

### eu-clp-regulation-1272-2008 p-cac0acf8927b933acbf310ff (cited by lk-a25f1706-2c90-48a5-b773-9ca730bb2c05, lk-a25f1707-2c90-48a5-b773-9ca730bb2c06)

```text
Het Agentschap onderzoekt elk testvoorstel uiteengezet in een registratie of een rapport van een downstreamgebruiker ten behoeve van de verstrekking van de in de bijlagen IX en X vermelde informatie voor een stof. Prioriteit wordt gegeven aan de registratie van stoffen die PBT-, zPzB-, sensibiliserende en/of kankerverwekkende, mutagene en voor de voortplanting giftige (CMR) eigenschappen hebben of kunnen hebben, en van stoffen in hoeveelheden van meer dan 100 ton per jaar met gebruik dat resulteert in wijdverspreide en diffuse blootstelling, mits zij voldoen aan de criteria voor indeling in een of meer van de volgende gevarenklassen of categorieën van bijlage I bij Verordening (EG) nr. 1272/2008:
a) de gevarenklassen 2.1 tot en met 2.4, 2.6 en 2.7, 2.8 typen A en B, 2.9, 2.10, 2.12, 2.13 categorieën 1 en 2, 2.14 categorieën 1 en 2, en 2.15 typen A tot en met F;
b) de gevarenklassen 3.1 tot en met 3.6, 3.7 schadelijke effecten op de seksuele functie en de vruchtbaarheid of de ontwikkeling, 3.8 andere effecten dan een narcotische werking, 3.9 en 3.10;
c) gevarenklasse 4.1;
d) gevarenklasse 5.1.”.
4) Artikel 57, onder a), b) en c), worden vervangen door:
„a)
stoffen die voldoen aan de criteria voor indeling in de gevarenklasse kankerverwekkendheid van categorie 1A of 1B overeenkomstig afdeling 3.6, van bijlage I bij Verordening (EG) nr. 1272/2008;
b) stoffen die voldoen aan de criteria voor indeling in de gevarenklasse mutageniteit in geslachtscellen van categorie 1A of 1B overeenkomstig afdeling 3.5, van bijlage I bij Verordening (EG) nr. 1272/2008;
c) stoffen die voldoen aan de criteria voor indeling in de gevarenklasse voortplantingstoxiciteit categorie 1A of 1B, schadelijke effecten voor de seksuele functie, de vruchtbaarheid of de ontwikkeling, overeenkomstig afdeling 3.7, van bijlage I bij Verordening (EG) nr. 1272/2008;”.
5) In artikel 65 worden de woorden „Richtlijn 67/548/EEG” vervangen door „Richtlijn 67/548/EEG en Verordening (EG) nr. 1272/2008”.
6) Artikel 68, lid 2, wordt vervangen door:
„2.
Voor een stof als zodanig, in een mengsel of in een voorwerp, die aan de criteria voor indeling in de gevarenklassen kankerverwekkendheid, mutageniteit in geslachtscellen of giftig voor de voortplanting, categorie 1A of 1B, voldoet en die door consumenten zou kunnen worden gebruikt, en waarvoor de Commissie beperkingen op het gebruik door consumenten voorstelt, wordt bijlage XVII volgens de in artikel 133, lid 4, bedoelde procedure gewijzigd. De artikelen 69 tot en met 73 zijn niet van toepassing.”.
7) Artikel 119 wordt als volgt gewijzigd:
a) lid 1, onder a), wordt vervangen door:
„a)
onverminderd lid 2, onder f) en g), van onderhavig artikel, de naam in de IUPAC-nomenclatuur van stoffen die voldoen aan de criteria voor indeling in een of meer van de volgende gevarenklassen of categorieën van bijlage I bij Verordening (EG) nr. 1272/2008:
— de gevarenklassen 2.1 tot en met 2.4, 2.6 en 2.7, 2.8 typen A en B, 2.9, 2.10, 2.12, 2.13 categorieën 1 en 2, 2.14 categorieën 1 en 2, en 2.15 typen A tot en met F;
— de gevarenklassen 3.1 tot en met 3.6, 3.7 schadelijke effecten op de seksuele functie en de vruchtbaarheid of de ontwikkeling, 3.8 andere effecten dan een narcotische werking, 3.9 en 3.10;
```

### eu-clp-regulation-1272-2008 p-17d380bf5ff4b080f4001510 (context by lk-a25f1707-2c90-48a5-b773-9ca730bb2c06, lk-a25f1708-2c90-48a5-b773-9ca730bb2c07)

```text
— gevarenklasse 4.1;
— gevarenklasse 5.1.”;
b) lid 2 wordt als volgt gewijzigd:
i) punt f) wordt vervangen door:
„f)
onverminderd artikel 24 van Verordening (EG) nr. 1272/2008, de naam in de IUPAC-nomenclatuur van niet-geïntegreerde stoffen als bedoeld in lid 1 bis van dit artikel voor een periode van ten hoogste zes jaar;”;
ii) in punt g) wordt de inleidende zin vervangen door:
„g)
onverminderd artikel 24 van Verordening (EG) nr. 1272/2008, de naam volgens de IUPAC-nomenclatuur van stoffen als bedoeld in lid 1, onder a), van dit artikel die slechts op een van de volgende manieren worden gebruikt:”.
8) Artikel 138, lid 1, eerste alinea, tweede zin, wordt vervangen door:
„Voor stoffen die overeenkomstig Verordening (EG) nr. 1272/2008 aan de criteria voor indeling in de gevarenklassen kankerverwekkendheid, mutageniteit in geslachtscellen of voortplantingstoxiciteit, categorie 1A of 1B, voldoen, wordt de evaluatie echter uiterlijk op 1 juni 2014 uitgevoerd.”.
9) Bijlage III wordt als volgt gewijzigd:
a) punt a) wordt vervangen door:
„a)
stoffen waarvan is voorspeld (bijvoorbeeld door de toepassing van (Q)SAR’s of op grond van andere gegevens) dat zij waarschijnlijk voldoen aan de criteria voor indeling in categorie 1A of 1B van de gevarenklassen kankerverwekkendheid, mutageniteit in geslachtscellen of voortplantingstoxiciteit, dan wel aan de criteria in bijlage XIII.”;
b) punt b), onder ii), wordt vervangen door:
„ii)
stoffen waarvan is voorspeld (bijvoorbeeld door de toepassing van (Q)SAR’s of op grond van andere gegevens) dat zij waarschijnlijk voldoen aan de criteria voor indeling in de gevarenklassen voor gezondheids- of milieugevaren of onderverdelingen daarvan overeenkomstig Verordening (EG) nr. 1272/2008.”.
10) In bijlage V, punt 8, worden de woorden „Richtlijn 67/548/EEG” vervangen door „Verordening (EG) nr. 1272/2008”.
11) In bijlage VI worden de afdelingen 4.1, 4.2 en 4.3 vervangen door:
```

### eu-clp-regulation-1272-2008 p-af85fbf5cd35ef00768025fa (cited by lk-a25f1708-2c90-48a5-b773-9ca730bb2c07)

```text
„4.1 De gevarenindeling van de stof(fen) als gevolg van de toepassing van de titels I en II van Verordening (EG) nr. 1272/2008 voor alle gevarenklassen en gevarencategorieën van die verordening.
Voorts moeten voor elke vermelding de redenen worden vermeld waarom geen indeling voor een gevarenklasse of onderverdeling daarvan wordt gegeven (bijvoorbeeld als gegevens ontbreken, niet overtuigend zijn, of wel overtuigend zijn maar onvoldoende zijn om een indeling op te baseren).
4.2 De gevarenetiketten van de stof(fen) als gevolg van de toepassing van titel III van Verordening (EG) nr. 1272/2008.
4.3 In voorkomend geval, specifieke concentratiegrenswaarden als gevolg van de toepassing van artikel 10 van Verordening (EG) nr. 1272/2008 en de artikelen 4 tot en met 7 van Richtlijn 1999/45/EG.”.
12) Bijlage VIII wordt als volgt gewijzigd:
a) in kolom 2 wordt punt 8.4.2, tweede streepje, vervangen door:
— „—
indien van de stof bekend is dat zij kankerverwekkend, categorie 1A of 1B, dan wel mutageen in geslachtscellen, categorie 1A, 1B of 2, is.”;
b) in kolom 2 wordt punt 8.7.1, tweede en derde alinea, vervangen door:
„Indien van de betrokken stof bekend is dat zij een schadelijk effect op de vruchtbaarheid heeft en zij voldoet aan de criteria om te worden ingedeeld als giftig voor de voortplanting, categorie 1A of 1B: kan de vruchtbaarheid schaden (H360F), en de beschikbare gegevens toereikend zijn om een degelijk onderbouwde risicobeoordeling te ondersteunen, is geen verder onderzoek naar de vruchtbaarheid nodig. Onderzoek naar de ontwikkelingstoxiciteit dient evenwel te worden overwogen.
Indien van de betrokken stof bekend is dat zij ontwikkelingstoxiciteit teweegbrengt en zij voldoet aan de criteria om te worden ingedeeld als giftig voor de voortplanting, categorie 1A of 1B: kan het ongeboren kind schaden (H360F), en de beschikbare gegevens toereikend zijn om een degelijk onderbouwde risicobeoordeling te ondersteunen, is geen verder onderzoek naar de ontwikkelingstoxiciteit nodig. Onderzoek naar de gevolgen voor de vruchtbaarheid dient evenwel te worden overwogen.”.
13) In bijlage IX, kolom 2, punt 8.7, derde streepje, worden de tweede en de derde alinea vervangen door:
„Indien van de betrokken stof bekend is dat zij een schadelijk effect op de vruchtbaarheid heeft en zij voldoet aan de criteria om te worden ingedeeld als giftig voor de voortplanting, categorie 1A of 1B: kan de vruchtbaarheid schaden (H360F), en de beschikbare gegevens toereikend zijn om een degelijk onderbouwde risicobeoordeling te ondersteunen, is geen verder onderzoek naar de vruchtbaarheid nodig. Onderzoek naar de ontwikkelingstoxiciteit dient evenwel te worden overwogen.
Indien van de betrokken stof bekend is dat zij ontwikkelingstoxiciteit teweegbrengt en zij voldoet aan de criteria om te worden ingedeeld als giftig voor de voortplanting, categorie 1A of 1B: kan het ongeboren kind schaden (H360F), en de beschikbare gegevens toereikend zijn om een degelijk onderbouwde risicobeoordeling te ondersteunen, is geen verder onderzoek naar de ontwikkelingstoxiciteit nodig. Onderzoek naar de gevolgen voor de vruchtbaarheid dient evenwel te worden overwogen.”.
14) Bijlage X wordt als volgt gewijzigd:
a) in kolom 2, punt 8.7, derde streepje, worden de tweede en derde alinea vervangen door:
„Indien van de betrokken stof bekend is dat zij een schadelijk effect op de vruchtbaarheid heeft en zij voldoet aan de criteria om te worden ingedeeld als giftig voor de voortplanting, categorie 1A of 1B: kan de vruchtbaarheid schaden (H360F), en de beschikbare gegevens toereikend zijn om een degelijk onderbouwde risicobeoordeling te ondersteunen, is geen verder onderzoek naar de vruchtbaarheid nodig. Onderzoek naar de ontwikkelingstoxiciteit dient evenwel te worden overwogen.
Indien van de betrokken stof bekend is dat zij ontwikkelingstoxiciteit teweegbrengt en zij voldoet aan de criteria om te worden ingedeeld als giftig voor de voortplanting, categorie 1A of 1B: kan het ongeboren kind schaden (H360F), en de beschikbare gegevens toereikend zijn om een degelijk onderbouwde risicobeoordeling te ondersteunen, is geen verder onderzoek naar de ontwikkelingstoxiciteit nodig. Onderzoek naar de gevolgen voor de vruchtbaarheid dient evenwel te worden overwogen.”;
b) in kolom 2, punt 8.9.1, eerste alinea, wordt het tweede streepje vervangen door:
— „—
```

### eu-clp-regulation-1272-2008 p-3cd9bb09d59659049b69704d (context by lk-a25f1708-2c90-48a5-b773-9ca730bb2c07)

```text
indien de stof als in geslachtscellen mutagene stof van categorie 2 wordt ingedeeld of er op grond van het onderzoek of de onderzoeken bij herhaalde toediening aanwijzingen zijn dat de stof hyperplasie en/of preneoplastisch letsel kan induceren.”;
c) in kolom 2 wordt de tweede alinea van punt 8.9.1 vervangen door:
„Indien de stof als in geslachtscellen mutagene stof van categorie 1A of 1B wordt ingedeeld, geldt als standaard het vermoeden dat een genotoxisch mechanisme voor kankerverwekkendheid waarschijnlijk is. In dat geval zal een test naar kankerverwekkendheid normaliter niet vereist zijn.”.
15) In bijlage XIII, punt 1.3, worden het tweede en derde streepje, vervangen door:
— „—
de stof als kankerverwekkend (categorie 1A of 1B), mutageen in geslachtscellen (categorie 1A of 1B), of giftig voor de voortplanting (categorie 1A, 1B of 2) is ingedeeld, of
—
— er andere aanwijzingen voor chronische toxiciteit zijn, zoals aangegeven door de indelingen STOT (herhaalde blootstelling), categorie 1 (oraal, dermaal, inademing van gassen/dampen, inademing van stofdeeltjes/nevel/rook) of categorie 2 (oraal, dermaal, inademing van gassen/dampen, inademing van stofdeeltjes/nevel/rook) volgens Verordening (EG) nr. 1272/2008.”.
16) In de tabel van bijlage XVII, „Benaming van de stof of van de groepen van stoffen of van het preparaat” wordt als volgt gewijzigd:
a) vermelding 3 wordt vervangen door:
„3. Vloeibare stoffen of mengsels die overeenkomstig Richtlijn 1999/45/EG als gevaarlijk worden beschouwd of waarvoor de criteria van een of meer van de volgende gevarenklassen of categorieën van bijlage I bij Verordening (EG) nr. 1272/2008 vervuld zijn:
a) de gevarenklassen 2.1 tot en met 2.4, 2.6 en 2.7, 2.8 typen A en B, 2.9, 2.10, 2.12, 2.13 categorieën 1 en 2, 2.14 categorieën 1 en 2, en 2.15 typen A tot en met F;
b) de gevarenklassen 3.1 tot en met 3.6, 3.7 schadelijke effecten op de seksuele functie en de vruchtbaarheid of de ontwikkeling, 3.8 andere effecten dan een narcotische werking, 3.9 en 3.10;
c) gevarenklasse 4.1;
d) gevarenklasse 5.1.”;
b) vermelding 40 wordt vervangen door:
„40. Stoffen die zijn ingedeeld als ontvlambare gassen van categorie 1 of 2, ontvlambare vloeistoffen van categorie 1, 2 of 3, ontvlambare vaste stoffen van categorie 1 of 2, stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen van categorie 1, 2 of 3, pyrofore vloeistoffen van categorie 1 of pyrofore vaste stoffen van categorie 1, ongeacht of zij in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 zijn opgenomen.”.
```

### eu-clp-regulation-1272-2008 p-5980326c8dc01ab368e96161 (context by lk-bc5cccf1-13df-4b26-9522-05d24aa62d1e)

```text
Artikel 49
Verplichting om informatie te bewaren en verzoeken om informatie
1. De leverancier is gehouden alle informatie die hij uit hoofde van deze verordening voor de indeling en etikettering heeft gebruikt, te verzamelen en te bewaren gedurende ten minste tien jaar nadat de stof of het mengsel voor het laatst door de betrokken leverancier is geleverd.
De leverancier bewaart die informatie samen met de krachtens artikel 36 van Verordening (EG) nr. 1907/2006 vereiste informatie.
2. Indien een leverancier zijn activiteiten beëindigt, of zijn activiteiten geheel of gedeeltelijk overdraagt aan een derde, is degene die verantwoordelijk is voor de liquidatie van de onderneming van de leverancier of die de verantwoordelijkheid op zich neemt om de stof of het mengsel in kwestie in de handel te brengen, gehouden aan de verplichting van lid 1, in plaats van de leverancier.
3. De bevoegde instantie of de handhavingsautoriteiten van een lidstaat waarin een leverancier is gevestigd of het Agentschap kunnen de leverancier verzoeken hen de informatie als bedoeld in lid 1, eerste alinea, over te leggen.
Wanneer die informatie echter bij het Agentschap beschikbaar is uit hoofde van een registratie overeenkomstig Verordening (EG) nr. 1907/2006 of een kennisgeving overeenkomstig artikel 40 van deze verordening, gebruikt het Agentschap die informatie en wendt de instantie zich tot het Agentschap.
```

### eu-clp-regulation-1272-2008 p-cc5a4867d6917a053ceb2a27 (cited by lk-bc5cccf1-13df-4b26-9522-05d24aa62d1e)

```text
Artikel 50
Taken van het Agentschap
1. Het Agentschap verstrekt de lidstaten en de instellingen van de Gemeenschap zo goed mogelijk wetenschappelijk en technisch advies over vraagstukken in verband met chemische stoffen die binnen de bevoegdheid van het Agentschap vallen en overeenkomstig deze verordening aan het Agentschap worden voorgelegd.
2. Het secretariaat van het Agentschap dient:
▼M37
a) waar nodig actuele technische en wetenschappelijke richtsnoeren en hulpmiddelen aan de industrie te verstrekken over de wijze waarop aan de in deze verordening vastgestelde verplichtingen moet worden voldaan;
b) actuele technische en wetenschappelijke richtsnoeren en hulpmiddelen aan de bevoegde instanties te verstrekken over de toepassing en uitvoering van deze verordening en ondersteuning te verlenen aan de krachtens artikel 44 opgerichte helpdesks.
▼M37
3. Indien het Agentschap optreedt als aangewezen orgaan overeenkomstig artikel 45, lid 1 bis, voorziet het in de nodige hulpmiddelen om het desbetreffende aangewezen orgaan of de desbetreffende aangewezen organen van de aanwijzende lidstaat toegang tot de in artikel 45, lid 1, bedoelde informatie te verschaffen, zodat de aangewezen organen hun taken op het gebied van respons in noodgevallen en preventieve maatregelen kunnen vervullen.
4. Aan het Agentschap worden voldoende middelen verstrekt om het in staat te stellen zijn werkzaamheden te verrichten.
▼B
```

### eu-clp-regulation-1272-2008 p-a15d17bdfc218ab0bb62b663 (context by lk-dc4f3e7d-b6f8-4423-9e0a-4b9ccb3f5222)

```text
Artikel 44
Helpdesk
De lidstaten richten een nationale helpdesk op om fabrikanten, importeurs, distributeurs of downstreamgebruikers en andere belangstellende partijen advies te verstrekken over hun respectieve verantwoordelijkheden en verplichtingen uit hoofde van deze verordening.
```

### eu-clp-regulation-1272-2008 p-a9868fb69f7516fdea69d605 (context by lk-f24a24d5-ea1f-48dc-8fa4-b8d7725058de)

```text
Artikel 61
Overgangsbepalingen
1. Tot 1 december 2010 worden stoffen ingedeeld, geëtiketteerd en verpakt overeenkomstig Richtlijn 67/548/EEG.
Tot 1 juni 2015 worden mengsels ingedeeld, geëtiketteerd en verpakt overeenkomstig Richtlijn 1999/45/EG.
2. In afwijking van artikel 62, tweede alinea, van deze verordening en in aanvulling op de voorschriften van lid 1 van dit artikel, mogen stoffen en mengsels respectievelijk vóór 1 december 2010 en 1 juni 2015 overeenkomstig deze verordening worden ingedeeld, geëtiketteerd en verpakt. In dat geval zijn de etiketterings- en verpakkingsbepalingen van de Richtlijnen 67/548/EEG en 1999/45/EG niet van toepassing.
3. Van 1 december 2010 tot en met 1 juni 2015 worden stoffen zowel overeenkomstig Richtlijn 67/548/EEG als overeenkomstig deze verordening ingedeeld. Zij worden overeenkomstig deze verordening geëtiketteerd en verpakt.
4. In afwijking van artikel 62, tweede alinea, van deze verordening, behoeven stoffen die overeenkomstig Richtlijn 67/548/EEG zijn ingedeeld, verpakt en geëtiketteerd en reeds vóór 1 december 2010 op de markt zijn gebracht, tot 1 december 2012 niet overeenkomstig deze verordening opnieuw te worden geëtiketteerd of verpakt.
In afwijking van artikel 62, tweede alinea, van deze verordening hoeven mengsels die overeenkomstig Richtlijn 1999/45/EG zijn ingedeeld, verpakt en geëtiketteerd en reeds vóór 1 juni 2015 op de markt zijn gebracht, tot 1 juni 2017 niet overeenkomstig deze verordening opnieuw te worden geëtiketteerd of verpakt.
5. Indien een stof of mengsel vóór 1 december 2010 respectievelijk 1 juni 2015 al overeenkomstig Richtlijn 67/548/EEG of Richtlijn 1999/45/EG is ingedeeld, kunnen fabrikanten, importeurs en downstreamgebruikers de indeling van de stof of het mengsel wijzigen met behulp van de omzettingstabel in bijlage VII.
6. De lidstaten kunnen tot 1 december 2011 bestaande en striktere indelings- en etiketteringsstelsels voor in bijlage VI, deel 3, van deze verordening vermelde stoffen handhaven, mits van die indelingen en etiketteringselementen overeenkomstig de vrijwaringsclausule van Richtlijn 67/548/EEG vóór 20 januari 2009 aan de Commissie kennis is gegeven en de lidstaat vóór 1 juni 2009 bij het Agentschap overeenkomstig artikel 37, lid 1, van deze verordening een voorstel voor harmonisering van de betrokken indeling en etikettering indient.
Als voorwaarde geldt dat de Commissie, overeenkomstig de vrijwaringclausule van Richtlijn 67/548/EEG, vóór 20 januari 2009 over het voorstel voor indeling en etikettering nog geen besluit heeft genomen.
Indien het in de eerste alinea bedoelde voorstel voor geharmoniseerde indeling en etikettering niet, dan wel in een gewijzigde vorm, overeenkomstig artikel 37, lid 5, is vermeld in deel 3 van bijlage VI, geldt de in de eerste alinea genoemde vrijstelling niet meer.
▼M37
7. Voor stoffen en mengsels die zijn ingedeeld, geëtiketteerd en verpakt overeenkomstig artikel 5, artikel 6, leden 3 en 4, artikel 9, leden 3 en 4, artikel 10, artikel 25, lid 3, artikel 29, en punt 1.5.1.2 van bijlage I, punt 1.5.2.4.1 van bijlage I, zoals van toepassing op9 december 2024, en die in de handel zijn gebracht vóór 1 juli 2026 is niet vereist dat zij worden ingedeeld, geëtiketteerd en verpakt overeenkomstig deze verordening zoals gewijzigd door Verordening (EU) 2024/2865 van het Europees Parlement en de Raad ( 7 ) tot 1 juli 2028.
8. Voor stoffen en mengsels die zijn ingedeeld, geëtiketteerd en verpakt overeenkomstig artikel 18, lid 3, artikel 31, lid 3, en punt 1.2.1 van bijlage I zoals van toepassing op 9 december 2024 en die vóór 1 januari 2027 in de handel zijn gebracht, is niet vereist dat zij worden ingedeeld, geëtiketteerd en verpakt overeenkomstig deze verordening zoals gewijzigd door Verordening (EU) 2024/2865 (7) uiterlijk op 1 januari 2029.
▼B
```

### eu-clp-regulation-1272-2008 p-999d4913b9797b9ff332b9ae (cited by lk-f24a24d5-ea1f-48dc-8fa4-b8d7725058de)

```text
Artikel 62
Inwerkingtreding
Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie.
De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
VOORSCHRIFTEN VOOR DE INDELING EN ETIKETTERING VAN GEVAARLIJKE STOFFEN EN MENGSELS
Deze bijlage bevat de criteria voor de indeling in gevarenklassen en in onderverdelingen daarvan, alsmede nadere bepalingen voor de toepassing van die criteria.
1. DEEL 1: ALGEMENE BEGINSELEN VOOR DE INDELING EN ETIKETTERING
1.0. Definities
Gas: een stof die
i) bij 50 oC een dampspanning heeft van meer dan 300 kPa (absoluut); of
ii) bij 20 oC volledig gasvormig is bij een standaarddruk van 101,3 kPa;
Vloeistof: een stof die of een mengsel dat
i) bij 50 oC een dampspanning heeft van maximaal 300 kPa (3 bar);
ii) bij 20 oC en een standaarddruk van 101,3 kPa niet volledig gasvormig is;
iii) en een smeltpunt of beginsmeltpunt heeft van 20 oC of minder bij een standaarddruk van 101,3 kPa;
Vaste stof: een stof die of een mengsel dat niet beantwoordt aan de definities van vloeistof of gas.
1.1. Indeling van stoffen en mengsels
1.1.0. Samenwerking om aan de voorschriften van deze verordening te voldoen
```

### eu-clp-regulation-1272-2008 p-16b522b7b7ce0d12b6b758a8 (context by lk-f24a24d5-ea1f-48dc-8fa4-b8d7725058de; excerpt; retrieve the complete passage with source.passages)

```text
Leveranciers in een toeleveringsketen werken samen om aan de indelings-, etiketterings- en verpakkingsvoorschriften vastgelegd in deze verordening te voldoen.
Leveranciers in een bedrijfstak mogen samenwerken om de overgangsregelingen bedoeld in artikel 61 voor in de handel gebrachte stoffen en mengsels te beheren.
Leveranciers in een bedrijfstak mogen door middel van de vorming van een netwerk of via andere middelen samenwerken om gegevens en deskundigheid te delen bij de indeling van stoffen en mengsels overeenkomstig Titel II van deze verordening. In dit geval leggen leveranciers in een bedrijfstak de basis waarop indelingsbeslissingen worden genomen volledig vast in documenten en stellen zij de documentatie, samen met de gegevens en informatie waarop de indelingen zijn gebaseerd, ter beschikking van de bevoegde autoriteiten en, op verzoek, aan de handhavingsautoriteiten. Wanneer leveranciers in een bedrijfstak aldus samenwerken, blijft iedere leverancier evenwel volledig verantwoordelijk voor de indeling, etikettering en verpakking van de stoffen en mengsels die hij in de handel brengt, en voor de naleving van alle andere voorschriften van deze verordening.
Het netwerk kan ook worden gebruikt om informatie en beste praktijken uit te wisselen met het oog op vereenvoudiging van de nakoming van de kennisgevingsverplichtingen.
1.1.1. Rol en gebruik van de mening van deskundigen en bepaling van de bewijskracht
1.1.1.1. Indien de criteria niet rechtstreeks op de beschikbare geïnventariseerde informatie kunnen worden toegepast, of indien uitsluitend de in artikel 6, lid 5, bedoelde informatie beschikbaar is, wordt overeenkomstig respectievelijk artikel 9, lid 3, of artikel 9, lid 4, de bewijskracht bepaald met behulp van de mening van deskundigen.
1.1.1.2. Voor de indeling van mengsels kan de mening van deskundigen op een aantal gebieden worden gebruikt, zodat bestaande informatie voor zoveel mogelijk mengsels ter bescherming van de gezondheid van de mens en het milieu kan worden gebruikt. Deskundig advies kan ook nodig zijn bij het interpreteren van gegevens voor de gevarenindeling van stoffen, vooral wanneer er beoordeling van de bewijskracht nodig is.
▼M37
1.1.1.3. Het bepalen van de bewijskracht houdt in dat alle beschikbare relevante informatie over het gevaar naast elkaar wordt gelegd, bijvoorbeeld de resultaten van relevante in-vitrotests, relevante gegevens over dieren, ervaringen bij mensen, zoals beroepsgegevens en gegevens uit ongevallendatabanken, epidemiologische en klinische studies, en goed gedocumenteerde casusverslagen en waarnemingen. Voor stoffen wordt ook de informatie afkomstig uit de categoriebenadering (groepering, “read-across”) en (Q)SAR-resultaten in aanmerking genomen. Aan de kwaliteit en de consistentie van de gegevens wordt een passend gewicht toegekend. Er wordt rekening gehouden met relevante informatie over stoffen die verwant zijn aan de stof die wordt ingedeeld, waar passend. Informatie over stoffen of mengsels die verwant zijn met het mengsel dat wordt ingedeeld, wordt overeenkomstig artikel 9, lid 4, in aanmerking genomen. Ook wordt rekening gehouden met de in onderzoeksresultaten vervatte informatie inzake de werkingsplaats en het werkingsmechanisme of de werkingswijze. In de bepaling van de bewijskracht moeten tegelijkertijd de positieve en de negatieve resultaten worden betrokken.
▼B
1.1.1.4. Voor de indeling van gezondheidsgevaren (Deel 3) geldt dat gevaarlijke gevolgen die zijn vastgesteld in passende dierproeven of bij de ervaring met mensen en die consistent zijn met de indelingscriteria normaliter indeling rechtvaardigen. Wanneer er gegevens over zowel mensen als dieren beschikbaar zijn en deze elkaar tegenspreken, worden de kwaliteit en de betrouwbaarheid van de gegevens uit beide bronnen geëvalueerd om een besluit over de indeling te nemen. Over het algemeen hebben adequate, betrouwbare en representatieve gegevens over mensen (waaronder epidemiologische studies, wetenschappelijk gefundeerde casestudies als omschreven in deze bijlage of statistisch onderbouwde ervaring) voorrang op andere gegevens. Het is echter mogelijk dat aan correct opgezette en uitgevoerde epidemiologische studies onvoldoende proefpersonen deelnemen om relatief zeldzame, maar niettemin significante effecten te kunnen opsporen teneinde mogelijk verstorende factoren te beoordelen. Positieve resultaten van correct uitgevoerde dierproeven worden dan ook niet noodzakelijkerwijs ontkracht door een gebrek aan positieve ervaring bij mensen, maar vereisen een beoordeling van de degelijkheid, kwaliteit en het statistische onderscheidingsvermogen van zowel de gegevens over mensen als die over dieren.
1.1.1.5. Bij de indeling van gezondheidsgevaren (Deel 3) zijn de blootstellingsroute, mechanistische informatie en stofwisselingsonderzoeken van belang voor de bepaling van de relevantie van een effect bij mensen. Wanneer dergelijke informatie twijfel doet rijzen omtrent de relevantie bij mensen en de degelijkheid en kwaliteit van die gegevens is bevestigd, kan een lagere indeling gerechtvaardigd zijn. Wanneer er wetenschappelijke bewijzen zijn dat het werkingsmechanisme of de werkingswijze niet relevant is voor mensen, wordt de stof of het mengsel niet ingedeeld.
1.1.2. Specifieke concentratiegrenzen, vermenigvuldigingsfactoren M en algemene ondergrenzen
1.1.2.1. Specifieke concentratiegrenzen of vermenigvuldigingsfactoren worden toegepast overeenkomstig artikel 10.
1.1.2.2. Ondergrenzen
1.1.2.2.1. Ondergrenzen geven aan wanneer met de aanwezigheid van een stof rekening moet worden gehouden met het oog op indeling van een stof die of een mengsel dat de betreffende gevaarlijke stof bevat, als geïdentificeerde verontreiniging, additief of afzonderlijk bestanddeel (zie artikel 11).
1.1.2.2.2. De in artikel 11 bedoelde ondergrenzen zijn als volgt:
a) Voor de gezondheids- en milieugevaren in de delen 3, 4 en 5 van deze bijlage:
i) voor stoffen waarvoor een specifieke concentratiegrens is bepaa
[... 872 more characters]
```

