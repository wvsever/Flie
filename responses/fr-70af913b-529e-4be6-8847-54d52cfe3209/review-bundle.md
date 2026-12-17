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
  "seconds": 8.6,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.2,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 }
]
```

## lk-0298d649-a71e-45c1-8863-64e02d4ba91d

- inputSha256: `ecc4e7b340f86039aa2afa1f4d3bb83c4347c2a6033ad540090d42d4d362f8e9`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-90c05795edde4d1b9e2b0a17 (context), eu-construction-products-regulation-2024-3110/p-0cf4c9287c9d670db91a0564 (cited), eu-construction-products-regulation-2024-3110/p-2e369488b6cd69e9a8ecdfb8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0298d649-a71e-45c1-8863-64e02d4ba91d","kind":"exception","title":"CPR Article 83(6): disproportionate procurement cost","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-0cf4c9287c9d670db91a0564","quote":"Aanbestedende diensten en aanbestedende instanties mogen ervan uitgaan dat geraamde verschillen in de waarde van de opdracht van meer dan 10 %, op basis van objectieve en transparante gegevens, onevenredig zijn."}],"actor":{"text":"Contracting authority or entity","evidenceIds":["e1"]},"action":{"text":"May regard estimated differences in contract value above the specified threshold as disproportionate on objective and transparent evidence.","evidenceIds":["e1"]},"conditions":[{"text":"This concerns the Article 83(6) derogation; it is not an automatic contractor entitlement.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-052ed20e-bbd8-4914-8e98-ddd1be83315a

- inputSha256: `37fdac88d05bbf8db8bc8f648751559f4dc2781188f56c5cad0b40e908e0aed9`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-ad1a4287a700fd2664f73198 (context), eu-construction-products-regulation-2024-3110/p-1e4b2a9fa920e1cc462ede42 (cited), eu-construction-products-regulation-2024-3110/p-837bd4e773f8dbb4470ac5e7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-052ed20e-bbd8-4914-8e98-ddd1be83315a","kind":"prohibition","title":"CPR Article 78: secondary use of stored passport data","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-1e4b2a9fa920e1cc462ede42","quote":"indien de in het digitale productpaspoort opgenomen gegevens worden bewaard door geautoriseerde deelnemers of dienstverleners op het gebied van digitale productpaspoorten, mogen zij die gegevens niet — hetzij in hun geheel, hetzij in delen — verkopen, hergebruiken of verwerken voor andere doeleinden dan hetgeen noodzakelijk is voor het verlenen van de desbetreffende bewaar- of verwerkingsdiensten, tenzij daarover expliciet overeenstemming is bereikt met de marktdeelnemer die het product in de handel brengt;"}],"actor":{"text":"Authorised passport data custodian or service provider","evidenceIds":["e1"]},"action":{"text":"Do not sell, reuse or process stored passport data for purposes beyond the necessary storage or processing services.","evidenceIds":["e1"]},"exceptions":[{"text":"Unless expressly agreed with the economic operator placing the product on the market.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-0ab8ff96-ab94-479f-8ea8-a976d7290379

- inputSha256: `7aefab439811adf247dfb6a2f1bfc72ef8707e12a7d642d76192f672d51f122d`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-1167034017daba6ff7f9da2e (context), eu-construction-products-regulation-2024-3110/p-382b163229d5d7197d89d29b (cited), eu-construction-products-regulation-2024-3110/p-9e93fdff5ab50b23d24ec7d7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0ab8ff96-ab94-479f-8ea8-a976d7290379","kind":"deadline","title":"CPR Article 92: national penalties notification","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-382b163229d5d7197d89d29b","quote":"De lidstaten stellen voorschriften vast ten aanzien van de sancties die van toepassing zijn op gevallen van non-conformiteit met deze verordening en nemen alle nodige maatregelen om ervoor te zorgen dat die voorschriften worden uitgevoerd. De sancties moeten doeltreffend, evenredig en afschrikkend zijn. De lidstaten stellen de Commissie uiterlijk op 8 december 2026 in kennis van die voorschriften en maatregelen en stellen haar vervolgens onverwijld in kennis van alle latere wijzigingen daarvan."}],"actor":{"text":"Member State","evidenceIds":["e1"]},"action":{"text":"Establish and implement effective, proportionate and dissuasive sanctions and notify the Commission of the provisions and measures.","evidenceIds":["e1"]},"timing":[{"text":"Text specifies notification by 8 December 2026; Article 96 states Article 92 applies from 8 January 2027. Resolve this apparent timing tension independently.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-14df8a52-caa6-4f69-a9c2-51f99cba8551

- inputSha256: `55198bad3f9cb7595186632087e005effd0543c103884e323f8fe195bda664c7`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-c0b60c8766affffa7d414710 (context), eu-construction-products-regulation-2024-3110/p-2deb3fad41a65b84e9afce89 (cited), eu-construction-products-regulation-2024-3110/p-6630a9b35fe1e5162cbbf4ed (context)

```json
{"schemaVersion":"1.1.0","id":"lk-14df8a52-caa6-4f69-a9c2-51f99cba8551","kind":"threshold","title":"CPR Article 82: sustainability incentive targeting","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-2deb3fad41a65b84e9afce89","quote":"Wanneer de lidstaten stimulansen bieden voor een productcategorie waarvoor de prestaties worden uitgedrukt als een prestatieklasse bedoeld in artikel 5, lid 5, of als een klasse die is opgenomen in de in artikel 22, lid 9, bedoelde etikettering op het gebied van ecologische duurzaamheid, zijn die stimulansen gericht op de hoogste twee prestatieklassen."}],"actor":{"text":"Member State","evidenceIds":["e1"]},"action":{"text":"Target incentives at the two highest performance classes for product categories covered by the specified performance or sustainability classifications.","evidenceIds":["e1"]},"conditions":[{"text":"Only where a Member State offers incentives and the specified classification exists; no individual subsidy entitlement is established.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-2d9761db-0315-4816-b758-f5cb9a3e8795

- inputSha256: `d139491fed7a4821b1308f84f33418290738b8bde9d0920643843db981b9c137`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-837bd4e773f8dbb4470ac5e7 (context), eu-construction-products-regulation-2024-3110/p-c8c016a8fac3f521300573ce (cited), eu-construction-products-regulation-2024-3110/p-05f3ee3865f2d1a4a0361aba (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2d9761db-0315-4816-b758-f5cb9a3e8795","kind":"reference","title":"CPR Article 79: identifier and registry rules","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-c8c016a8fac3f521300573ce","quote":"1. Artikel 12 van Verordening (EU) 2024/1781 is van toepassing op de uitvoering van deze verordening wat betreft de unieke identificatiemiddelen en gegevensdragers, tenzij in de in artikel 75, lid 1, van deze verordening bedoelde gedelegeerde handeling gedetailleerdere of alternatieve regels zijn vastgelegd met betrekking tot die unieke identificatiemiddelen en gegevensdragers, zoals bedoeld in artikel 75, lid 2, punt h), van deze verordening."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-c8c016a8fac3f521300573ce","quote":"2. Artikel 13 van Verordening (EU) 2024/1781 is van toepassing op de uitvoering van deze verordening wat betreft het register van digitale productpaspoorten, tenzij in de in artikel 75, lid 1, van deze verordening bedoelde gedelegeerde handeling gedetailleerdere of alternatieve regels zijn vastgelegd met betrekking tot dat register, zoals bedoeld in artikel 75, lid 2, punt h), van deze verordening."},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-c8c016a8fac3f521300573ce","quote":"3. Artikel 14 van Verordening (EU) 2024/1781 is van toepassing op deze verordening wat betreft het webportaal voor informatie in het digitale productpaspoort."}],"actor":{"text":"Construction digital product passport system participants","evidenceIds":["e1","e2","e3"]},"action":{"text":"Check ESPR Articles 12 and 13 for identifiers, data carriers and the registry, and Article 14 for the portal.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"The Article 75(1) delegated act may establish more detailed or alternative identifier, carrier or registry rules.","evidenceIds":["e1","e2","e3"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-891cfb40-5a92-49f9-ae0c-000000000001

- inputSha256: `4f3886e5e432dae81399a34e9ab525c9e8ea30fcdb620d184d1c8e552ce97922`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-2deb3fad41a65b84e9afce89 (context), eu-construction-products-regulation-2024-3110/p-6630a9b35fe1e5162cbbf4ed (cited), eu-construction-products-regulation-2024-3110/p-90c05795edde4d1b9e2b0a17 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-891cfb40-5a92-49f9-ae0c-000000000001","kind":"obligation","title":"CPR Article 83(1): green procurement delegated requirements","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-6630a9b35fe1e5162cbbf4ed","quote":"1. De Commissie stelt overeenkomstig artikel 89 gedelegeerde handelingen vast ter aanvulling van deze verordening door de verplichte minimumeisen inzake ecologische duurzaamheid voor bouwproducten te specificeren."}],"actor":{"text":"Commission","evidenceIds":["e1"]},"action":{"text":"Specify mandatory minimum environmental sustainability requirements for construction products by delegated acts.","evidenceIds":["e1"]},"conditions":[{"text":"Do not assume a particular product-family minimum exists without the applicable delegated act.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Annexes I, IV, V and VI are not Article 96 despite inherited navigation labels. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-891cfb40-5a92-49f9-ae0c-000000000002

- inputSha256: `e1f1fd64cc8306057ea68d885bcdfb3acd294611d186ea652d39b3604f393ae5`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-2deb3fad41a65b84e9afce89 (context), eu-construction-products-regulation-2024-3110/p-6630a9b35fe1e5162cbbf4ed (cited), eu-construction-products-regulation-2024-3110/p-90c05795edde4d1b9e2b0a17 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-891cfb40-5a92-49f9-ae0c-000000000002","kind":"definition","title":"CPR Article 83(4): procurement requirement forms","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-6630a9b35fe1e5162cbbf4ed","quote":"4. Verplichte minimumeisen inzake ecologische duurzaamheid die zijn vastgelegd in de in lid 1 bedoelde gedelegeerde handelingen voor overheidsopdrachten die worden geplaatst door aanbestedende diensten of door aanbestedende instanties, kunnen, al naargelang van de betrokken productfamilie of -categorie, de vorm aannemen van:"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-6630a9b35fe1e5162cbbf4ed","quote":"“technische specificaties” in de zin van artikel 42 van Richtlijn 2014/24/EU en van artikel 60 van Richtlijn 2014/25/EU;"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-6630a9b35fe1e5162cbbf4ed","quote":"“selectiecriteria” in de zin van artikel 58 van Richtlijn 2014/24/EU en van artikel 80 van Richtlijn 2014/25/EU;"},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-6630a9b35fe1e5162cbbf4ed","quote":"“voorwaarden waaronder de opdracht wordt uitgevoerd” in de zin van artikel 70 van Richtlijn 2014/24/EU en van artikel 87 van Richtlijn 2014/25/EU;"},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-6630a9b35fe1e5162cbbf4ed","quote":"“gunningscriteria” in de zin van artikel 67 van Richtlijn 2014/24/EU en van artikel 82 van Richtlijn 2014/25/EU."}],"actor":{"text":"Contracting authority or entity","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Identify the permitted forms of product-family or category environmental minimum requirements: technical specifications, selection criteria, contract performance conditions or award criteria.","evidenceIds":["e1","e2","e3","e4","e5"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Annexes I, IV, V and VI are not Article 96 despite inherited navigation labels. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-891cfb40-5a92-49f9-ae0c-000000000005

- inputSha256: `13e3d05f476eca2d6884ce2175929aa48979819b6056cd06f1b5d18bf7eb632d`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-041fd1d1da491d4bfe3b55a1 (context), eu-construction-products-regulation-2024-3110/p-fd7ce4e77ef1cbfa298f16e3 (cited), eu-construction-products-regulation-2024-3110/p-b51110300108b88e191cda95 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-891cfb40-5a92-49f9-ae0c-000000000005","kind":"deadline","title":"CPR Article 89(2): delegated powers renewal","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-fd7ce4e77ef1cbfa298f16e3","quote":"2. De in artikel 4, lid 7, artikel 5, leden 5, 6 en 10, artikel 7, leden 1 en 8, artikel 9, leden 3 en 4, artikel 10, leden 2 en 4, artikel 12, artikel 15, lid 5, artikel 22, leden 8 en 9, artikel 32, lid 5, artikel 75, lid 1, artikel 80, lid 2, en artikel 83, lid 1, bedoelde bevoegdheid om gedelegeerde handelingen vast te stellen, wordt aan de Commissie toegekend voor een termijn van vijf jaar met ingang van 7 januari 2025. De Commissie stelt uiterlijk negen maanden voor het einde van de termijn van vijf jaar een verslag op over de bevoegdheidsdelegatie. De bevoegdheidsdelegatie wordt stilzwijgend met termijnen van dezelfde duur verlengd, tenzij het Europees Parlement of de Raad zich uiterlijk drie maanden voor het einde van elke termijn tegen die verlenging verzet."}],"actor":{"text":"Commission","evidenceIds":["e1"]},"action":{"text":"Track the listed delegations of power and their tacit renewal unless opposed by Parliament or Council.","evidenceIds":["e1"]},"timing":[{"text":"Five years from 7 January 2025; report at least nine months before expiry; opposition at least three months before expiry.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Annexes I, IV, V and VI are not Article 96 despite inherited navigation labels. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-891cfb40-5a92-49f9-ae0c-000000000006

- inputSha256: `236f93ae68f714b31fee48256551ba40a6c0cb79e53aa7b5ce8690be276286cf`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-041fd1d1da491d4bfe3b55a1 (context), eu-construction-products-regulation-2024-3110/p-fd7ce4e77ef1cbfa298f16e3 (cited), eu-construction-products-regulation-2024-3110/p-b51110300108b88e191cda95 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-891cfb40-5a92-49f9-ae0c-000000000006","kind":"deadline","title":"CPR Article 89(6): delegated act objection period","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-fd7ce4e77ef1cbfa298f16e3","quote":"6. Een op grond van artikel 4, lid 7, artikel 5, lid 5, 6 of 10, artikel 7, lid 1 of 8, artikel 9, lid 3 of 4, artikel 10, lid 2 of 4, artikel 12, artikel 15, lid 5, artikel 22, lid 8 of 9, artikel 32, lid 5, artikel 75, lid 1, artikel 80, lid 2, of artikel 83, lid 1, vastgestelde gedelegeerde handeling treedt alleen in werking indien het Europees Parlement noch de Raad daartegen binnen een termijn van twee maanden na de kennisgeving van de handeling aan het Europees Parlement en de Raad bezwaar heeft gemaakt, of indien zowel het Europees Parlement als de Raad voor het verstrijken van die termijn de Commissie hebben medegedeeld dat zij daartegen geen bezwaar zullen maken. Die termijn wordt op initiatief van het Europees Parlement of de Raad met twee maanden verlengd."}],"actor":{"text":"Commission; European Parliament and Council","evidenceIds":["e1"]},"action":{"text":"A delegated act under the listed provisions enters into force only when the objection conditions are fulfilled.","evidenceIds":["e1"]},"timing":[{"text":"Two months from notification, extendable by two months on Parliament or Council initiative; earlier entry possible where both institutions notify that they will not object.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Annexes I, IV, V and VI are not Article 96 despite inherited navigation labels. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-8b617e5a-8d15-47ab-a983-d8c44e6b6240

- inputSha256: `2cdf863b06282f622ebcfc2e903d38a748ea9bcbbb48d127bbedc30ce3e5602e`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-ad1a4287a700fd2664f73198 (context), eu-construction-products-regulation-2024-3110/p-1e4b2a9fa920e1cc462ede42 (cited), eu-construction-products-regulation-2024-3110/p-837bd4e773f8dbb4470ac5e7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b617e5a-8d15-47ab-a983-d8c44e6b6240","kind":"obligation","title":"CPR Article 78: product passport interoperability and access","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-1e4b2a9fa920e1cc462ede42","quote":"digitale productpaspoorten zijn volledig interoperabel met andere digitale productpaspoorten wat betreft de technische, semantische en organisatorische aspecten van end-to-end-communicatie en gegevensoverdracht;"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-1e4b2a9fa920e1cc462ede42","quote":"een ontvanger van het digitale productpaspoort heeft gemakkelijk en kosteloos toegang tot het paspoort op basis van zijn respectieve rechten op toegang tot het systeem van digitale productpaspoorten voor de bouw;"}],"actor":{"text":"Construction digital product passport system participants","evidenceIds":["e1","e2"]},"action":{"text":"Ensure interoperability and easy, free access according to the recipient's access rights.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b907ce5f-45bc-4e31-b8ce-000000000001

- inputSha256: `f4552fc6aa572079846fba8bafdee3ec3d3225bcb9ad13c19a455cf74efcca4f`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-bc441e80c5dbf376a7740c0f (context), eu-construction-products-regulation-2024-3110/p-9574f1b9f2b42ba3f8ed1708 (cited), eu-construction-products-regulation-2024-3110/p-cede7faa200c053241179e32 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b907ce5f-45bc-4e31-b8ce-000000000001","kind":"reference","title":"CPR recital context: Digital information flows","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-9574f1b9f2b42ba3f8ed1708","quote":"Er moeten goed functionerende informatiestromen tot stand worden gebracht, onder meer via elektronische middelen en in een machineleesbare vorm, om ervoor te zorgen dat in de hele toeleveringsketen coherente en transparante informatie over de prestaties van bouwproducten beschikbaar is. Dat zal naar verwachting de transparantie vergroten en de efficiëntie wat betreft de informatieoverdracht verbeteren. Door te zorgen voor digitale toegang tot uitgebreide informatie over bouwproducten kan worden bijgedragen tot de digitalisering van de bouwsector in zijn geheel, en kan het kader geschikt worden gemaakt voor het digitale tijdperk. Bovendien zou het verschaffen van toegang tot betrouwbare en duurzame informatie ook betekenen dat de marktdeelnemers en andere actoren niet bijdragen tot elkaars non-conformiteit met vereisten."}],"actor":{"text":"Legal researcher interpreting the CPR","evidenceIds":["e1"]},"action":{"text":"The recital explains the policy objective of coherent, transparent product performance information throughout the supply chain, including machine-readable electronic information. Use as interpretive context for declaration and digital information provisions.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-b9cbda1ceed651839f59458d4f602379. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Non-operative recital: interpretive context only; not a legal obligation, eligibility decision, deadline or executable rule. Resolve the operative article and relevant acts separately."]}
```

## lk-b907ce5f-45bc-4e31-b8ce-000000000005

- inputSha256: `5d5d91cf81268a011d64ab49b654eb736cd0a9bad6a00ebfbee2ed2ffb812b26`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-9189c470acefab4afefffb76 (context), eu-construction-products-regulation-2024-3110/p-1bd73d66b27d1fc37de6dd35 (cited), eu-construction-products-regulation-2024-3110/p-fb6bbd7503c443c8121135e2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b907ce5f-45bc-4e31-b8ce-000000000005","kind":"reference","title":"CPR recital context: Claims based on harmonised assessment methods","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-1bd73d66b27d1fc37de6dd35","quote":"Om misleidende claims te voorkomen, moeten claims van fabrikanten van bouwproducten gebaseerd zijn op een beoordelingsmethode die in geharmoniseerde technische specificaties is opgenomen, indien beschikbaar."}],"actor":{"text":"Legal researcher interpreting the CPR","evidenceIds":["e1"]},"action":{"text":"The recital explains the policy of basing manufacturer claims on available harmonised assessment methods to avoid misleading claims. Consult the operative claims provisions.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-b9cbda1ceed651839f59458d4f602379. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Non-operative recital: interpretive context only; not a legal obligation, eligibility decision, deadline or executable rule. Resolve the operative article and relevant acts separately."]}
```

## lk-b907ce5f-45bc-4e31-b8ce-000000000007

- inputSha256: `7187be1877e4eb807ac192ebb1198240114a9c2ce2a7ba0915329e76b221fdea`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-fb6bbd7503c443c8121135e2 (context), eu-construction-products-regulation-2024-3110/p-df839eb5890fd360c40cd595 (cited), eu-construction-products-regulation-2024-3110/p-c196e7691bcd729ba4a23cd5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b907ce5f-45bc-4e31-b8ce-000000000007","kind":"reference","title":"CPR recital context: European assessment documents distinct from harmonised technical specifications","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-df839eb5890fd360c40cd595","quote":"Aangezien Europese beoordelingsdocumenten geen handelingen van algemene strekking zijn, maar de eerste stap van een tweestaps administratieve procedure die tot de CE-markering leidt, mogen die documenten niet als geharmoniseerde technische specificaties worden aangemerkt. De basisbeginselen voor de opstelling van geharmoniseerde normen, zoals transparantie voor concurrenten, kunnen en moeten echter ook van toepassing zijn op Europese beoordelingsdocumenten. Bovendien moet in het beoordelings- en verificatieproces naar Europese beoordelingsdocumenten op dezelfde wijze worden verwezen als naar geharmoniseerde normen. Om de concurrenten transparantie te bieden, moeten Europese beoordelingsdocumenten publiek toegankelijk worden gemaakt en moeten de referentienummers van alle Europese beoordelingsdocumenten in het Publicatieblad van de Europese Unie worden bekendgemaakt."}],"actor":{"text":"Legal researcher interpreting the CPR","evidenceIds":["e1"]},"action":{"text":"The recital distinguishes European assessment documents from harmonised technical specifications and describes their role in the two-stage administrative procedure toward CE marking. Consult Articles 31–37 for operative requirements.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-b9cbda1ceed651839f59458d4f602379. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Non-operative recital: interpretive context only; not a legal obligation, eligibility decision, deadline or executable rule. Resolve the operative article and relevant acts separately."]}
```

## lk-b907ce5f-45bc-4e31-b8ce-000000000008

- inputSha256: `5d92d761d2a6762df7a3ee0f5d7649b37e63816a0a8325fecc31dce3c4554451`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-df839eb5890fd360c40cd595 (context), eu-construction-products-regulation-2024-3110/p-c196e7691bcd729ba4a23cd5 (cited), eu-construction-products-regulation-2024-3110/p-c66b788885c8758d210e6b63 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b907ce5f-45bc-4e31-b8ce-000000000008","kind":"reference","title":"CPR recital context: Cross-border notified body questions","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-c196e7691bcd729ba4a23cd5","quote":"De autoriteiten van lidstaten kunnen vragen hebben die slechts door een bepaalde aangemelde instantie kunnen worden beantwoord. Aangemelde instanties moeten dus ook antwoorden op vragen die de autoriteiten uit andere lidstaten kunnen stellen."}],"actor":{"text":"Legal researcher interpreting the CPR","evidenceIds":["e1"]},"action":{"text":"The recital explains why notified bodies should respond to questions from authorities of other Member States. Consult Article 56 for conditions and deadlines.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-b9cbda1ceed651839f59458d4f602379. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Non-operative recital: interpretive context only; not a legal obligation, eligibility decision, deadline or executable rule. Resolve the operative article and relevant acts separately."]}
```

## lk-b907ce5f-45bc-4e31-b8ce-000000000009

- inputSha256: `826ac1d7e8b187eee1621ecbcdd7980acdf5adc24aefc06dec9133a995d5e6d3`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-c196e7691bcd729ba4a23cd5 (context), eu-construction-products-regulation-2024-3110/p-c66b788885c8758d210e6b63 (cited), eu-construction-products-regulation-2024-3110/p-fd76018dce66de853ca6dcf5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b907ce5f-45bc-4e31-b8ce-000000000009","kind":"reference","title":"CPR recital context: Digital product passport rationale","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-c66b788885c8758d210e6b63","quote":"De digitalisering en beschikbaarheid van productinformatie vergroot de transparantie ten behoeve van de veiligheid van de producten en de bescherming van het milieu en de gezondheid van personen, en vermindert daarnaast de administratieve lasten en kosten voor de marktdeelnemers. Daarom moet aan de Commissie de bevoegdheid worden gedelegeerd om overeenkomstig artikel 290 VWEU handelingen vast te stellen zodat zij een systeem voor een digitaal productpaspoort voor de bouw kan opzetten dat zo veel mogelijk is aangepast aan het digitaal productpaspoort uit hoofde van Verordening (EU) 2024/1781."}],"actor":{"text":"Legal researcher interpreting the CPR","evidenceIds":["e1"]},"action":{"text":"The recital explains the transparency, safety, environmental protection and administrative efficiency rationale for the digital product passport and intended alignment with Regulation 2024/1781. Consult Articles 75–80 and applicable delegated acts.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-b9cbda1ceed651839f59458d4f602379. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Non-operative recital: interpretive context only; not a legal obligation, eligibility decision, deadline or executable rule. Resolve the operative article and relevant acts separately."]}
```

## lk-b907ce5f-45bc-4e31-b8ce-000000000010

- inputSha256: `40d8a6dcde60059adb87a0f5add156ec32efa6fb25b83a350ac675c7d25b21fd`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-c66b788885c8758d210e6b63 (context), eu-construction-products-regulation-2024-3110/p-fd76018dce66de853ca6dcf5 (cited), eu-construction-products-regulation-2024-3110/p-debbcf01fb15645f3f0a356c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b907ce5f-45bc-4e31-b8ce-000000000010","kind":"reference","title":"CPR recital context: Common data dictionary","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-fd76018dce66de853ca6dcf5","quote":"Om de machineleesbaarheid te verbeteren is het noodzakelijk een gemeenschappelijke data dictionary vast te stellen, op basis van Europese normen, een instrument voor het beheer en de bekendmaking van de gegevensstructuur en de betekenisvolle definities en beschrijvingen daarvan voor alle relevante bouwproducten. Voor elke productfamilie of -categorie moet de data dictionary alle essentiële kenmerken en andere eigenschappen bevatten die in de geharmoniseerde technische specificaties zijn vastgesteld, alsook andere informatie die op grond van deze verordening vereist is. Een op het niveau van de Unie geharmoniseerde data dictionary maakt de classificatie en het gebruik mogelijk van gestructureerde definities, zowel door de bevoegde nationale autoriteiten als bij de verdere digitalisering van de bouwsector, met name in bouwwerkinformatiemodellen, bouwlogboeken, digitale paspoorten en registers."}],"actor":{"text":"Legal researcher interpreting the CPR","evidenceIds":["e1"]},"action":{"text":"The recital explains the rationale for a common data dictionary with structured definitions of product-family characteristics and other properties, supporting BIM and other digital uses. Consult the operative digital information provisions.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-b9cbda1ceed651839f59458d4f602379. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Non-operative recital: interpretive context only; not a legal obligation, eligibility decision, deadline or executable rule. Resolve the operative article and relevant acts separately."]}
```

## lk-b91359db-e4e0-4bfc-a3c1-8c950be28c66

- inputSha256: `c70a38b9b95b0ae92b5e4aa3c54e42c0e878a72ba1d03ecd75b841e0285681b4`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-bd4cefa6b53c654b8ba8282e (context), eu-construction-products-regulation-2024-3110/p-c0b60c8766affffa7d414710 (cited), eu-construction-products-regulation-2024-3110/p-2deb3fad41a65b84e9afce89 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b91359db-e4e0-4bfc-a3c1-8c950be28c66","kind":"prohibition","title":"CPR Article 81(4): personal data in third-country exchanges","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-c0b60c8766affffa7d414710","quote":"4. Elke informatie-uitwisseling uit hoofde van dit artikel vindt, voor zover die betrekking heeft op persoonsgegevens, plaats in overeenstemming met de Unieregels inzake gegevensbescherming. Indien de Commissie ten aanzien van het betrokken derde land of de betrokken internationale organisatie geen adequaatheidsbesluit op grond van artikel 45 van Verordening (EU) 2016/679 heeft vastgesteld, worden persoonsgegevens uitgesloten van de informatie-uitwisseling. Wanneer een adequaatheidsbesluit voor het derde land of de internationale organisatie is vastgesteld, kan de informatie-uitwisseling met dat derde land of die internationale organisatie persoonsgegevens bevatten die binnen het toepassingsgebied van het adequaatheidsbesluit vallen, maar alleen voor zover die uitwisseling noodzakelijk is met het oog op de bescherming van de gezondheid en de veiligheid van personen of de bescherming van het milieu."}],"actor":{"text":"Authorities exchanging information under Article 81","evidenceIds":["e1"]},"action":{"text":"Exclude personal data in exchanges under Article 81 where the Commission has not adopted an adequacy decision.","evidenceIds":["e1"]},"conditions":[{"text":"With an adequacy decision, personal data must fall within its scope and be necessary for health, safety or environmental protection.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-e8b545f1-da6f-4f5c-b9e6-415530a3e9f2

- inputSha256: `aa72d1a4dadaf53f3c5163541e05d4d0f2c2e08d96c4f81943cd26c046d4e318`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-a4a091009af5f4b7f4bc862f (context), eu-construction-products-regulation-2024-3110/p-ca0b2b5c209728695bbf2364 (cited), eu-construction-products-regulation-2024-3110/p-418f9e14c191e83b8c4fbe7b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e8b545f1-da6f-4f5c-b9e6-415530a3e9f2","kind":"obligation","title":"CPR Article 75: digital product passport system","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-ca0b2b5c209728695bbf2364","quote":"De Commissie stelt overeenkomstig artikel 89 gedelegeerde handelingen vast om deze verordening aan te vullen, door een systeem van digitale productpaspoorten voor de bouw in te stellen overeenkomstig de voorwaarden van dit hoofdstuk."}],"actor":{"text":"European Commission","evidenceIds":["e1"]},"action":{"text":"Adopt delegated acts establishing construction digital product passport system under Chapter X.","evidenceIds":["e1"]},"conditions":[{"text":"Article 89 delegated-act process.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.","Verify Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates before applying requirements. A contractor is not automatically an economic operator subject to every manufacturer duty. No verified product-specific effective period or executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-construction-products-regulation-2024-3110 p-90c05795edde4d1b9e2b0a17 (context by lk-0298d649-a71e-45c1-8863-64e02d4ba91d, lk-891cfb40-5a92-49f9-ae0c-000000000001, lk-891cfb40-5a92-49f9-ae0c-000000000002)

```text
a)
de waarde en omvang van overheidsopdrachten die zijn gegund voor de betrokken productfamilie of -categorie;
b)
de milieuvoordelen die voortvloeien uit het gebruik van producten in de hoogste twee prestatieklassen;
c)
de noodzaak om te zorgen voor voldoende vraag naar ecologisch duurzamere producten;
d)
de economische haalbaarheid voor aanbestedende diensten of aanbestedende instanties om ecologisch duurzamere producten te kopen, zonder dat dat buitensporige kosten met zich meebrengt, en de beschikbaarheid van die producten op de markt;
e)
de marktsituatie op het niveau van de Unie van de desbetreffende productfamilie of -categorie;
f)
de gevolgen van de eisen voor de mededinging;
g)
de impact op en de behoeften van kleine en middelgrote ondernemingen;
h)
de regelgevingsbehoeften en de verschillende klimaatomstandigheden van de lidstaten.
De eerste effectbeoordeling wordt uiterlijk op 31 december 2026 door de Commissie gestart.
6. Aanbestedende diensten en aanbestedende instanties kunnen bij wijze van uitzondering besluiten lid 2 van dit artikel niet toe te passen wanneer na voorafgaande marktconsultatie overeenkomstig artikel 40 van Richtlijn 2014/24/EU en artikel 58 van Richtlijn 2014/25/EU is vastgesteld dat:
a)
het vereiste bouwproduct alleen kan worden geleverd door een specifieke marktdeelnemer en er geen redelijk alternatief of substituut bestaat;
```

### eu-construction-products-regulation-2024-3110 p-0cf4c9287c9d670db91a0564 (cited by lk-0298d649-a71e-45c1-8863-64e02d4ba91d)

```text
b)
er geen geschikte inschrijvingen of verzoeken tot deelname zijn ingediend in antwoord op een eerdere openbare aanbestedingsprocedure, of
c)
de toepassing van lid 1 of de verwerking van het vereiste bouwproduct in bouwwerken die aanbestedende dienst of aanbestedende instantie ertoe zou verplichten onevenredige kosten te maken, of zou leiden tot onverenigbaarheid of technische moeilijkheden.
Aanbestedende diensten en aanbestedende instanties mogen ervan uitgaan dat geraamde verschillen in de waarde van de opdracht van meer dan 10 %, op basis van objectieve en transparante gegevens, onevenredig zijn.
Wanneer aanbestedende diensten en aanbestedende instanties gebruikmaken van de afwijking in dit lid, kan de aanbestedingsprocedure niet als ecologisch duurzaam worden beschouwd met betrekking tot de bouwproducten waarop de uitzonderingen zijn toegepast.
De lidstaten brengen om de drie jaar verslag uit aan de Commissie over het gebruik van dit lid, overeenkomstig artikel 83 van Richtlijn 2014/24/EU.
Dit lid doet geen afbreuk aan de mogelijkheid om abnormaal lage inschrijvingen uit te sluiten uit hoofde van artikel 69 van Richtlijn 2014/24/EU en artikel 84 van Richtlijn 2014/25/EU.
7. De EU-milieukeur en andere nationale of regionale EN ISO 14024 type I-milieukeurregelingen die officieel zijn erkend overeenkomstig artikel 11 van Verordening (EG) nr. 66/2010 van het Europees Parlement en de Raad (34), mogen worden gebruikt om aan te tonen dat aan de minimumeisen inzake ecologische duurzaamheid is voldaan indien die milieukeur voldoet aan de eisen van artikel 19 van deze verordening.
HOOFDSTUK XIII
REGELGEVINGSSTATUS VAN PRODUCTEN
```

### eu-construction-products-regulation-2024-3110 p-2e369488b6cd69e9a8ecdfb8 (context by lk-0298d649-a71e-45c1-8863-64e02d4ba91d)

```text
Artikel 84
Regelgevingsstatus van producten
Op een naar behoren gemotiveerd verzoek van een lidstaat of op eigen initiatief kan de Commissie uitvoeringshandelingen vaststellen om te bepalen of een specifiek item of een specifieke categorie items een product is in de zin van deze verordening.
Die uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 90, lid 3, bedoelde onderzoeksprocedure.
HOOFDSTUK XIV
NOODPROCEDURES
```

### eu-construction-products-regulation-2024-3110 p-ad1a4287a700fd2664f73198 (context by lk-052ed20e-bbd8-4914-8e98-ddd1be83315a, lk-8b617e5a-8d15-47ab-a983-d8c44e6b6240)

```text
3. De fabrikant die het product in de handel brengt, verstrekt actoren die het product online of via andere middelen van verkoop op afstand in de handel brengen een digitale kopie van de gegevensdrager en het productidentificatiemiddel, zodat zij die ter beschikking van klanten kunnen stellen indien die geen fysieke toegang hebben tot het product. De marktdeelnemer verstrekt die digitale kopie of een link naar een webpagina kosteloos en binnen vijf werkdagen na ontvangst van het verzoek.
```

### eu-construction-products-regulation-2024-3110 p-1e4b2a9fa920e1cc462ede42 (cited by lk-052ed20e-bbd8-4914-8e98-ddd1be83315a, lk-8b617e5a-8d15-47ab-a983-d8c44e6b6240)

```text
Artikel 78
Technisch ontwerp en werking van het digitale productpaspoort
Het technisch ontwerp en de werking van het digitale productpaspoort voldoen aan de volgende essentiële vereisten:
a)
digitale productpaspoorten zijn volledig interoperabel met andere digitale productpaspoorten wat betreft de technische, semantische en organisatorische aspecten van end-to-end-communicatie en gegevensoverdracht;
b)
een ontvanger van het digitale productpaspoort heeft gemakkelijk en kosteloos toegang tot het paspoort op basis van zijn respectieve rechten op toegang tot het systeem van digitale productpaspoorten voor de bouw;
c)
de in het digitale productpaspoort opgenomen gegevens worden opgeslagen zoals gespecificeerd in het in artikel 75 bedoelde systeem van digitale productpaspoorten voor de bouw;
d)
indien de in het digitale productpaspoort opgenomen gegevens worden bewaard door geautoriseerde deelnemers of dienstverleners op het gebied van digitale productpaspoorten, mogen zij die gegevens niet — hetzij in hun geheel, hetzij in delen — verkopen, hergebruiken of verwerken voor andere doeleinden dan hetgeen noodzakelijk is voor het verlenen van de desbetreffende bewaar- of verwerkingsdiensten, tenzij daarover expliciet overeenstemming is bereikt met de marktdeelnemer die het product in de handel brengt;
e)
het digitale productpaspoort blijft beschikbaar gedurende de in artikel 76, lid 2, punt h), gespecificeerde periode, ook na een insolventie, liquidatie of beëindiging van de activiteiten in de Unie van de marktdeelnemer die het digitale productpaspoort heeft aangemaakt, en voldoet aan de overeenkomstig artikel 75, lid 2, punt f), vastgestelde voorwaarden met betrekking tot de verplichting om een back-upsysteem op te zetten;
f)
het recht op toegang en het recht om de informatie in het digitale productpaspoort op te nemen, te wijzigen of bij te werken zijn beperkt tot de toegangsrechten die gespecificeerd zijn in het systeem van digitale productpaspoorten voor de bouw;
g)
de bescherming van gegevens die bedrijfsgeheimen in de zin van artikel 2, lid 1, van Richtlijn (EU) 2016/943 van het Europees Parlement en de Raad (31) of intellectuele-eigendomsrechten vormen, wordt gewaarborgd;
h)
de authenticatie, betrouwbaarheid en integriteit van de gegevens worden gewaarborgd;
i)
```

### eu-construction-products-regulation-2024-3110 p-837bd4e773f8dbb4470ac5e7 (context by lk-052ed20e-bbd8-4914-8e98-ddd1be83315a, lk-2d9761db-0315-4816-b758-f5cb9a3e8795, lk-8b617e5a-8d15-47ab-a983-d8c44e6b6240)

```text
digitale productpaspoorten worden ontworpen en gebruikt om een hoog niveau van beveiliging en privacy te waarborgen en fraude te voorkomen.
```

### eu-construction-products-regulation-2024-3110 p-1167034017daba6ff7f9da2e (context by lk-0ab8ff96-ab94-479f-8ea8-a976d7290379)

```text
Artikel 91
Elektronische aanvragen, besluiten, documentatie en informatie
1. Alle aanvragen van of bij aangemelde instanties of TBI’s en besluiten van die instanties die overeenkomstig deze verordening worden genomen, kunnen op papier of in een algemeen gebruikt elektronisch formaat worden ingediend, mits de handtekening voldoet aan de eisen van Verordening (EU) nr. 910/2014 en de ondertekenaar is belast met de taak van het vertegenwoordigen van de instantie of de marktdeelnemer, in overeenstemming met respectievelijk het recht van de lidstaten of het Unierecht.
2. Tenzij anders is vermeld, kan langs elektronische weg worden voldaan aan alle informatieverplichtingen uit hoofde van deze verordening. Indien de informatie langs elektronische weg wordt verstrekt, wordt die verstrekt in een algemeen leesbaar elektronisch formaat dat de ontvanger in staat stelt de informatie te downloaden en af te drukken.
Indien de verplichting overeenkomstig artikel 22, lid 7, wordt vastgesteld, komen marktdeelnemers de informatieverplichtingen met betrekking tot de in artikel 76, lid 2, bedoelde documenten na door het digitale productpaspoort te verstrekken.
De prestatie- en conformiteitsverklaring, alsook de algemene productinformatie, de gebruiksaanwijzingen en de veiligheidsinformatie worden kosteloos op papier verstrekt indien de eindgebruiker daarom op het moment van aankoop verzoekt.
```

### eu-construction-products-regulation-2024-3110 p-382b163229d5d7197d89d29b (cited by lk-0ab8ff96-ab94-479f-8ea8-a976d7290379)

```text
Artikel 92
Sancties
De lidstaten stellen voorschriften vast ten aanzien van de sancties die van toepassing zijn op gevallen van non-conformiteit met deze verordening en nemen alle nodige maatregelen om ervoor te zorgen dat die voorschriften worden uitgevoerd. De sancties moeten doeltreffend, evenredig en afschrikkend zijn. De lidstaten stellen de Commissie uiterlijk op 8 december 2026 in kennis van die voorschriften en maatregelen en stellen haar vervolgens onverwijld in kennis van alle latere wijzigingen daarvan.
```

### eu-construction-products-regulation-2024-3110 p-9e93fdff5ab50b23d24ec7d7 (context by lk-0ab8ff96-ab94-479f-8ea8-a976d7290379)

```text
Artikel 93
Evaluatie
Uiterlijk op 9 januari 2033, en vervolgens ten minste om de zes jaar, voert de Commissie een evaluatie uit van deze verordening en van de bijdrage ervan aan de werking van de interne markt en de verbetering van de ecologische duurzaamheid van producten en bouwwerken en de gebouwde omgeving. Bij die evaluatie wordt onder meer gekeken naar de samenhang tussen deze verordening en Verordening (EU) 2024/1781 en naar de potentiële ecologische en economische voordelen en het effect van uitgebreide producentenverantwoordelijkheid voor fabrikanten van bepaalde bouwproducten, alsook van de terugname van overtollige en onverkochte producten op het niveau van de Unie. De Commissie evalueert tevens het effect van de toepassing van deze verordening op de marktsituatie voor verschillende categorieën gebruikte producten. De Commissie gaat na of de door de lidstaten opgelegde sancties doeltreffend zijn en of zij leiden tot versnippering van de interne markt. Indien nodig stelt de Commissie voor hoe die sancties kunnen worden geharmoniseerd.
De Commissie legt een verslag over haar belangrijkste bevindingen voor aan het Europees Parlement, de Raad, het Europees Economisch en Sociaal Comité en het Comité van de Regio’s. De lidstaten verstrekken de Commissie de nodige gegevens voor de opstelling van dat verslag.
Indien nodig gaat het verslag vergezeld van een wetgevingsvoorstel tot wijziging van de desbetreffende bepalingen van deze verordening.
```

### eu-construction-products-regulation-2024-3110 p-c0b60c8766affffa7d414710 (cited by lk-14df8a52-caa6-4f69-a9c2-51f99cba8551, lk-b91359db-e4e0-4bfc-a3c1-8c950be28c66)

```text
2. De informatie-uitwisseling zoals bedoeld in lid 1 kan gebeuren in de vorm van:
a)
een niet-systematische uitwisseling in naar behoren gerechtvaardigde en specifieke gevallen, of
b)
een systematische uitwisseling op basis van een administratieve regeling waarin het type informatie dat moet worden uitgewisseld en de voorwaarden voor de uitwisseling zijn vastgesteld.
De Commissie informeert de lidstaten regelmatig over de samenwerkingsactiviteiten die zij op grond van de eerste alinea met derde landen of internationale organisaties verricht.
3. De Commissie kan uitvoeringshandelingen vaststellen om autoriteiten van geselecteerde derde landen die deze verordening op vrijwillige basis toepassen of die beschikken over regelgevingssystemen voor bouwproducten die vergelijkbaar zijn met deze verordening, toegang te verlenen tot of het recht toe te kennen om ten volle deel te nemen aan een of meer van de volgende onderdelen:
a)
het overeenkomstig artikel 71, lid 1, vastgestelde informatie- en communicatiesysteem;
b)
het overeenkomstig artikel 75 opgezette systeem van digitale productpaspoorten voor de bouw;
c)
de overeenkomstig artikel 73, lid 2, georganiseerde opleidingsevenementen.
Toegang tot de in de eerste alinea bedoelde systemen en evenementen wordt verleend op voorwaarde dat het betrokken derde land zich ertoe verbindt op te treden tegen marktdeelnemers die vanaf zijn grondgebied inbreuk maken op deze verordening, en de vertrouwelijkheid te waarborgen.
Volledige deelname aan de in de artikelen 71 en 75 bedoelde systemen kan alleen worden toegekend indien overeenkomsten tussen de Europese Unie en derde landen daarin voorzien. Een dergelijke deelname kan aan derde landen worden aangeboden, mits de wetgeving van het derde land in overeenstemming is met deze verordening en de bevoegde nationale autoriteiten van het derde land certificaten erkennen die zijn afgegeven door aangemelde instanties of Europese technische beoordelingen overeenkomstig deze verordening. Voor een dergelijke deelname gelden dezelfde verplichtingen als die welke van toepassing zijn op de lidstaten uit hoofde van deze verordening, met inbegrip van de verplichting tot kennisgeving en tot follow-up.
De in de eerste alinea van dit lid bedoelde uitvoeringshandelingen worden volgens de in artikel 90, lid 2, bedoelde raadplegingsprocedure vastgesteld.
4. Elke informatie-uitwisseling uit hoofde van dit artikel vindt, voor zover die betrekking heeft op persoonsgegevens, plaats in overeenstemming met de Unieregels inzake gegevensbescherming. Indien de Commissie ten aanzien van het betrokken derde land of de betrokken internationale organisatie geen adequaatheidsbesluit op grond van artikel 45 van Verordening (EU) 2016/679 heeft vastgesteld, worden persoonsgegevens uitgesloten van de informatie-uitwisseling. Wanneer een adequaatheidsbesluit voor het derde land of de internationale organisatie is vastgesteld, kan de informatie-uitwisseling met dat derde land of die internationale organisatie persoonsgegevens bevatten die binnen het toepassingsgebied van het adequaatheidsbesluit vallen, maar alleen voor zover die uitwisseling noodzakelijk is met het oog op de bescherming van de gezondheid en de veiligheid van personen of de bescherming van het milieu.
HOOFDSTUK XII
STIMULANSEN EN OVERHEIDSOPDRACHTEN
```

### eu-construction-products-regulation-2024-3110 p-2deb3fad41a65b84e9afce89 (cited by lk-14df8a52-caa6-4f69-a9c2-51f99cba8551, lk-891cfb40-5a92-49f9-ae0c-000000000001, lk-891cfb40-5a92-49f9-ae0c-000000000002, lk-b91359db-e4e0-4bfc-a3c1-8c950be28c66)

```text
Artikel 82
Stimulansen van de lidstaten voor bouwproducten
Wanneer de lidstaten stimulansen bieden voor een productcategorie waarvoor de prestaties worden uitgedrukt als een prestatieklasse bedoeld in artikel 5, lid 5, of als een klasse die is opgenomen in de in artikel 22, lid 9, bedoelde etikettering op het gebied van ecologische duurzaamheid, zijn die stimulansen gericht op de hoogste twee prestatieklassen.
Wanneer prestatieklassen met betrekking tot meer dan één duurzaamheidsparameter worden gedefinieerd, wordt aangegeven met betrekking tot welke parameter dit artikel moet worden uitgevoerd.
Daarbij houdt de Commissie rekening met de volgende criteria:
a)
het aantal producten in elke prestatieklasse, en
b)
de noodzaak om te zorgen voor de betaalbaarheid van de producten die aan die vereisten voldoen, om aanzienlijke negatieve gevolgen voor de consumenten te voorkomen.
```

### eu-construction-products-regulation-2024-3110 p-6630a9b35fe1e5162cbbf4ed (cited by lk-14df8a52-caa6-4f69-a9c2-51f99cba8551, lk-891cfb40-5a92-49f9-ae0c-000000000001, lk-891cfb40-5a92-49f9-ae0c-000000000002)

```text
Artikel 83
Groene overheidsopdrachten
1. De Commissie stelt overeenkomstig artikel 89 gedelegeerde handelingen vast ter aanvulling van deze verordening door de verplichte minimumeisen inzake ecologische duurzaamheid voor bouwproducten te specificeren.
2. Voor aanbestedingsprocedures die binnen het toepassingsgebied van de Richtlijnen 2014/24/EU (32) of 2014/25/EU (33) van het Europees Parlement en de Raad vallen en waarbij voor opdrachten minimale prestaties inzake ecologische duurzaamheid voor bouwproducten vereist zijn wat betreft hun essentiële kenmerken die onder geharmoniseerde technische specificaties vallen, passen aanbestedende diensten en aanbestedende instanties de verplichte minimumeisen inzake ecologische duurzaamheid toe die zijn vastgelegd in de in lid 1 bedoelde gedelegeerde handelingen.
Dat belet aanbestedende diensten en aanbestedende instanties niet het volgende vast te stellen:
a)
ambitieuzere eisen inzake ecologische duurzaamheid met betrekking tot de in de eerste alinea bedoelde essentiële kenmerken, of
b)
aanvullende eisen inzake ecologische duurzaamheid in verband met andere essentiële kenmerken dan die welke in de eerste alinea zijn bedoeld.
3. De lidstaten en de Commissie verlenen technische bijstand en advies aan de aanbestedende diensten en aanbestedende instanties die belast zijn met overheidsopdrachten over de wijze waarop moet worden voldaan aan de verplichte minimumeisen inzake ecologische duurzaamheid die zijn vastgelegd in de in lid 1 bedoelde gedelegeerde handelingen.
4. Verplichte minimumeisen inzake ecologische duurzaamheid die zijn vastgelegd in de in lid 1 bedoelde gedelegeerde handelingen voor overheidsopdrachten die worden geplaatst door aanbestedende diensten of door aanbestedende instanties, kunnen, al naargelang van de betrokken productfamilie of -categorie, de vorm aannemen van:
a)
“technische specificaties” in de zin van artikel 42 van Richtlijn 2014/24/EU en van artikel 60 van Richtlijn 2014/25/EU;
b)
“selectiecriteria” in de zin van artikel 58 van Richtlijn 2014/24/EU en van artikel 80 van Richtlijn 2014/25/EU;
c)
“voorwaarden waaronder de opdracht wordt uitgevoerd” in de zin van artikel 70 van Richtlijn 2014/24/EU en van artikel 87 van Richtlijn 2014/25/EU;
d)
“gunningscriteria” in de zin van artikel 67 van Richtlijn 2014/24/EU en van artikel 82 van Richtlijn 2014/25/EU.
5. Bij het vaststellen van verplichte minimumeisen inzake ecologische duurzaamheid op grond van lid 1 voor overheidsopdrachten raadpleegt de Commissie, overeenkomstig de punten 13 en 28 van het Interinstitutioneel Akkoord van 13 april 2016 over beter wetgeven, de door elke lidstaat aangewezen deskundigen en betrokken belanghebbenden, verricht zij een effectbeoordeling en houdt zij ten minste rekening met de volgende criteria:
```

### eu-construction-products-regulation-2024-3110 p-c8c016a8fac3f521300573ce (cited by lk-2d9761db-0315-4816-b758-f5cb9a3e8795)

```text
Artikel 79
Unieke identificatiemiddelen en register van digitale productpaspoorten
1. Artikel 12 van Verordening (EU) 2024/1781 is van toepassing op de uitvoering van deze verordening wat betreft de unieke identificatiemiddelen en gegevensdragers, tenzij in de in artikel 75, lid 1, van deze verordening bedoelde gedelegeerde handeling gedetailleerdere of alternatieve regels zijn vastgelegd met betrekking tot die unieke identificatiemiddelen en gegevensdragers, zoals bedoeld in artikel 75, lid 2, punt h), van deze verordening.
2. Artikel 13 van Verordening (EU) 2024/1781 is van toepassing op de uitvoering van deze verordening wat betreft het register van digitale productpaspoorten, tenzij in de in artikel 75, lid 1, van deze verordening bedoelde gedelegeerde handeling gedetailleerdere of alternatieve regels zijn vastgelegd met betrekking tot dat register, zoals bedoeld in artikel 75, lid 2, punt h), van deze verordening.
3. Artikel 14 van Verordening (EU) 2024/1781 is van toepassing op deze verordening wat betreft het webportaal voor informatie in het digitale productpaspoort.
```

### eu-construction-products-regulation-2024-3110 p-05f3ee3865f2d1a4a0361aba (context by lk-2d9761db-0315-4816-b758-f5cb9a3e8795)

```text
Artikel 80
Verplicht gebruik en technische aanpassing
1. Zes maanden na de datum van inwerkingtreding van de in artikel 75, lid 1, bedoelde gedelegeerde handeling is het systeem volledig operationeel en voldoet het aan de beoogde doelstellingen, met inbegrip van de in artikel 76 bepaalde functionaliteiten. Achttien maanden na de datum van inwerkingtreding van de in artikel 75, lid 1, bedoelde gedelegeerde handeling zijn de op grond van artikel 22, lid 7, vastgestelde verplichtingen van toepassing. Het systeem mag in de overgangsperiode op vrijwillige basis door fabrikanten worden gebruikt.
2. De Commissie is bevoegd gedelegeerde handelingen vast te stellen overeenkomstig artikel 89 om deze verordening te wijzigen teneinde:
a)
de in artikel 75, lid 2, bedoelde functionaliteiten nader te specificeren, toe te voegen en te verwijderen, om die aan te passen aan de technische vooruitgang of aan het eenmaligheidsbeginsel met betrekking tot informatievereisten in ander Unierecht;
b)
```

### eu-construction-products-regulation-2024-3110 p-041fd1d1da491d4bfe3b55a1 (context by lk-891cfb40-5a92-49f9-ae0c-000000000005, lk-891cfb40-5a92-49f9-ae0c-000000000006)

```text
Artikel 88
Prioritering van markttoezichtactiviteiten en wederzijdse bijstand tussen autoriteiten
1. De lidstaten geven voorrang aan markttoezichtactiviteiten voor bouwproducten die zijn opgenomen in de in artikel 85, lid 1, van deze verordening bedoelde uitvoeringshandeling. De Commissie faciliteert de coördinatie van die prioriteringsinspanningen via het uit hoofde van artikel 29 van Verordening (EU) 2019/1020 ingestelde Unienetwerk voor productconformiteit.
2. De markttoezichtautoriteiten van de lidstaten zorgen ervoor dat alles in het werk wordt gesteld om bijstand te verlenen aan andere markttoezichtautoriteiten tijdens een noodfase voor de interne markt, onder meer door deskundigenteams in te zetten en uit te zenden om het personeel van markttoezichtautoriteiten die om bijstand verzoeken tijdelijk te versterken, of door logistieke steun te verlenen, zoals versterking van de testcapaciteit voor bouwproducten die in de in artikel 85, lid 1, bedoelde uitvoeringshandeling zijn opgenomen.
HOOFDSTUK XV
SLOTBEPALINGEN
```

### eu-construction-products-regulation-2024-3110 p-fd7ce4e77ef1cbfa298f16e3 (cited by lk-891cfb40-5a92-49f9-ae0c-000000000005, lk-891cfb40-5a92-49f9-ae0c-000000000006)

```text
Artikel 89
Gedelegeerde handelingen
1. De bevoegdheid om gedelegeerde handelingen vast te stellen, wordt aan de Commissie toegekend onder de in dit artikel neergelegde voorwaarden.
2. De in artikel 4, lid 7, artikel 5, leden 5, 6 en 10, artikel 7, leden 1 en 8, artikel 9, leden 3 en 4, artikel 10, leden 2 en 4, artikel 12, artikel 15, lid 5, artikel 22, leden 8 en 9, artikel 32, lid 5, artikel 75, lid 1, artikel 80, lid 2, en artikel 83, lid 1, bedoelde bevoegdheid om gedelegeerde handelingen vast te stellen, wordt aan de Commissie toegekend voor een termijn van vijf jaar met ingang van 7 januari 2025. De Commissie stelt uiterlijk negen maanden voor het einde van de termijn van vijf jaar een verslag op over de bevoegdheidsdelegatie. De bevoegdheidsdelegatie wordt stilzwijgend met termijnen van dezelfde duur verlengd, tenzij het Europees Parlement of de Raad zich uiterlijk drie maanden voor het einde van elke termijn tegen die verlenging verzet.
3. Het Europees Parlement of de Raad kan de in artikel 4, lid 7, artikel 5, leden 5, 6 en 10, artikel 7, leden 1 en 8, artikel 9, leden 3 en 4, artikel 10, leden 2 en 4, artikel 12, artikel 15, lid 5, artikel 22, leden 8 en 9, artikel 32, lid 5, artikel 75, lid 1, artikel 80, lid 2, en artikel 83, lid 1, bedoelde bevoegdheidsdelegatie te allen tijde intrekken. Het besluit tot intrekking beëindigt de delegatie van de in dat besluit genoemde bevoegdheid. Het wordt van kracht op de dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie of op een daarin genoemde latere datum. Het laat de geldigheid van de reeds van kracht zijnde gedelegeerde handelingen onverlet.
4. Vóór de vaststelling van een gedelegeerde handeling raadpleegt de Commissie de door elke lidstaat aangewezen deskundigen overeenkomstig de beginselen die zijn neergelegd in het Interinstitutioneel Akkoord van 13 april 2016 over beter wetgeven.
5. Zodra de Commissie een gedelegeerde handeling heeft vastgesteld, doet zij daarvan gelijktijdig kennisgeving aan het Europees Parlement en de Raad.
6. Een op grond van artikel 4, lid 7, artikel 5, lid 5, 6 of 10, artikel 7, lid 1 of 8, artikel 9, lid 3 of 4, artikel 10, lid 2 of 4, artikel 12, artikel 15, lid 5, artikel 22, lid 8 of 9, artikel 32, lid 5, artikel 75, lid 1, artikel 80, lid 2, of artikel 83, lid 1, vastgestelde gedelegeerde handeling treedt alleen in werking indien het Europees Parlement noch de Raad daartegen binnen een termijn van twee maanden na de kennisgeving van de handeling aan het Europees Parlement en de Raad bezwaar heeft gemaakt, of indien zowel het Europees Parlement als de Raad voor het verstrijken van die termijn de Commissie hebben medegedeeld dat zij daartegen geen bezwaar zullen maken. Die termijn wordt op initiatief van het Europees Parlement of de Raad met twee maanden verlengd.
```

### eu-construction-products-regulation-2024-3110 p-b51110300108b88e191cda95 (context by lk-891cfb40-5a92-49f9-ae0c-000000000005, lk-891cfb40-5a92-49f9-ae0c-000000000006)

```text
Artikel 90
Comitéprocedure
1. De Commissie wordt bijgestaan door het comité voor bouwproducten. Dat comité is een comité in de zin van Verordening (EU) nr. 182/2011.
2. Wanneer naar dit lid wordt verwezen, is artikel 4 van Verordening (EU) nr. 182/2011 van toepassing.
3. Wanneer naar dit lid wordt verwezen, is artikel 5 van Verordening (EU) nr. 182/2011 van toepassing.
4. Wanneer naar dit lid wordt verwezen, is artikel 8 van Verordening (EU) nr. 182/2011, in samenhang met artikel 5 daarvan, van toepassing.
```

### eu-construction-products-regulation-2024-3110 p-bc441e80c5dbf376a7740c0f (context by lk-b907ce5f-45bc-4e31-b8ce-000000000001)

```text
Publicatieblad
van de Europese Unie
NL
L-serie
2024/3110
18.12.2024
VERORDENING (EU) 2024/3110 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 27 november 2024
tot vaststelling van geharmoniseerde regels voor het verhandelen van bouwproducten en tot intrekking van Verordening (EU) nr. 305/2011
(Voor de EER relevante tekst)
HET EUROPEES PARLEMENT EN DE RAAD VAN DE EUROPESE UNIE,
Gezien het Verdrag betreffende de werking van de Europese Unie, en met name artikel 114,
Gezien het voorstel van de Europese Commissie,
Na toezending van het ontwerp van wetgevingshandeling aan de nationale parlementen,
Gezien het advies van het Europees Economisch en Sociaal Comité (1),
Handelend volgens de gewone wetgevingsprocedure (2),
Overwegende hetgeen volgt:
(1)
Verordening (EU) nr. 305/2011 van het Europees Parlement en de Raad (3) werd vastgesteld in het kader van de interne markt, teneinde de voorwaarden voor het in de handel brengen van bouwproducten te harmoniseren en belemmeringen voor de handel in bouwproducten tussen de lidstaten weg te nemen.
(2)
```

### eu-construction-products-regulation-2024-3110 p-9574f1b9f2b42ba3f8ed1708 (cited by lk-b907ce5f-45bc-4e31-b8ce-000000000001; excerpt; retrieve the complete passage with source.passages)

```text
[... 41 characters before]
011 moet de fabrikant om een bouwproduct dat onder een geharmoniseerde technische specificatie valt in de handel te kunnen brengen, een prestatieverklaring voor een dergelijk product opstellen. De fabrikant neemt de verantwoordelijkheid voor de conformiteit van het product met de aangegeven prestaties en toepasselijke vereisten op zich. Fabrikanten zijn voor bepaalde producten vrijgesteld van die verplichting.
(3)
De ervaring met de uitvoering van Verordening (EU) nr. 305/2011, de door de Commissie in 2019 uitgevoerde evaluatie en het verslag over de Europese Organisatie voor technische goedkeuringen hebben aangetoond dat het kader voor bouwproducten op verschillende punten ondermaats presteert, onder meer wat betreft de ontwikkeling van normen en het markttoezicht. Bovendien is uit de feedback die in de loop van de evaluatie is ontvangen, gebleken dat de overlappingen moeten worden beperkt, en tegenstrijdigheden en herhaalde vereisten, ook met betrekking tot andere Uniewetgeving, moeten worden verwijderd, om meer juridische duidelijkheid te verschaffen en de administratieve lasten voor de marktdeelnemers te beperken. Het is daarom noodzakelijk de wettelijke verplichtingen van de marktdeelnemers te actualiseren en in overeenstemming te brengen met de verplichtingen uit hoofde van andere Uniewetgeving, en tevens nieuwe bepalingen toe te voegen, onder meer met betrekking tot het markttoezicht, om de rechtszekerheid te vergroten en uiteenlopende interpretaties te vermijden.
(4)
Er moeten goed functionerende informatiestromen tot stand worden gebracht, onder meer via elektronische middelen en in een machineleesbare vorm, om ervoor te zorgen dat in de hele toeleveringsketen coherente en transparante informatie over de prestaties van bouwproducten beschikbaar is. Dat zal naar verwachting de transparantie vergroten en de efficiëntie wat betreft de informatieoverdracht verbeteren. Door te zorgen voor digitale toegang tot uitgebreide informatie over bouwproducten kan worden bijgedragen tot de digitalisering van de bouwsector in zijn geheel, en kan het kader geschikt worden gemaakt voor het digitale tijdperk. Bovendien zou het verschaffen van toegang tot betrouwbare en duurzame informatie ook betekenen dat de marktdeelnemers en andere actoren niet bijdragen tot elkaars non-conformiteit met vereisten.
(5)
In de resolutie van het Europees Parlement van 10 maart 2021 over de uitvoering van Verordening (EU) nr. 305/2011 tot vaststelling van geharmoniseerde voorwaarden voor het verhandelen van bouwproducten (de bouwproductenverordening) (4) toonde het Europees Parlement zich ingenomen met de doelstelling van de Commissie om de bouwsector duurzamer te maken door de duurzaamheidsprestaties van bouwproducten aan te pakken in het kader van de herziening van Verordening (EU) nr. 305/2011, zoals was aangekondigd in de mededeling van de Commissie van 11 maart 2020 getiteld “Een nieuw actieplan voor een circulaire economie. Voor een schoner en concurrerender Europa”. In de conclusies van de Raad van 28 november 2019 over de circulaire economie in de bouwsector werd er bij de Commissie op aangedrongen bij de herziening van Verordening (EU) nr. 305/2011 de circulariteit van bouwproducten te bevorderen. In de mededeling van de Commissie van 10 maart 2020 getiteld “Een nieuwe industriestrategie voor Europa” werd benadrukt dat de duurzaamheid van bouwproducten moet worden aangepakt en werd erop gewezen dat een duurzamere gebouwde omgeving essentieel is voor de transitie van Europa naar klimaatneutraliteit. In de mededeling van de Commissie van 5 mei 2021 getiteld “Actualisering van de nieuwe industriestrategie van 2020: een sterkere eengemaakte markt tot stand brengen voor het herstel van Europa” werd de bouw aangemerkt als een van de prioritaire ecosystemen die worden geconfronteerd met 
[... 4568 characters after]
```

### eu-construction-products-regulation-2024-3110 p-cede7faa200c053241179e32 (context by lk-b907ce5f-45bc-4e31-b8ce-000000000001; excerpt; retrieve the complete passage with source.passages)

```text
De conformiteit van bouwproducten met de Uniewetgeving hangt vaak af van de conformiteit van de belangrijke onderdelen ervan met die Uniewetgeving. Omdat belangrijke onderdelen vaak in verschillende bouwproducten worden geïntegreerd, zou de veiligheid en de bescherming van het milieu, met inbegrip van het klimaat, echter beter kunnen worden bereikt wanneer de belangrijke onderdelen stroomopwaarts zouden worden beoordeeld, dat wil zeggen wanneer de prestaties en de conformiteit vooraf zouden worden beoordeeld en onafhankelijk van de beoordeling van het uiteindelijke bouwproduct waarin zij worden geïntegreerd. Evenzo zou het markttoezicht efficiënter worden wanneer non-conforme belangrijke onderdelen zouden kunnen worden geïdentificeerd en aangepakt. Daarom moeten er verplichte voorschriften worden vastgesteld die op belangrijke onderdelen van bouwproducten van toepassing zijn. Dezelfde aanpak moet worden gevolgd voor onderdelen of materialen die bestemd zijn om te worden gebruikt in bouwproducten die baat zouden hebben bij de vrijwillige toepassing van de verordening.
(13)
Items, zoals bouwproducten, hun belangrijke onderdelen of hun andere onderdelen of materialen, kunnen als zodanig of als een reeks afzonderlijke componenten die bestemd zijn om samen te worden gebruikt in de handel worden gebracht, en moeten worden onderworpen aan specifieke geharmoniseerde technische specificaties. Om de toepassing van deze verordening te vereenvoudigen, moeten de items en componenten die onder het toepassingsgebied van de verordening vallen duidelijk worden geïdentificeerd. Een dergelijke identificatie mag echter niet de mogelijkheid uitsluiten dat de componenten als bouwproducten in de handel worden gebracht wanneer die componenten afzonderlijk, als belangrijke onderdelen of anderszins in de handel worden gebracht.
(14)
Met behoud van een breed toepassingsgebied voor de mogelijke toepassing van deze verordening, moet de toepassing ervan op bepaalde producten die reeds bij andere rechtshandelingen van de Unie zijn geharmoniseerd, worden uitgesloten om overlapping van regelgeving te voorkomen. Om diezelfde reden is het ook belangrijk een onderscheid te maken tussen aspecten van dezelfde producten die onder deze verordening vallen en aspecten die onder andere sectorale wetgeving vallen. Dat zou bijvoorbeeld het geval zijn voor verlichtingsproducten en elektrische en elektronische producten, die onder de Richtlijnen 2014/35/EU (5), 2014/30/EU (6), 2014/53/EU (7) en 2001/95/EG (8) van het Europees Parlement en de Raad vallen. Het brede toepassingsgebied van deze verordening mag echter niet worden uitgelegd als een intentie om alle producten te harmoniseren die in de handel kunnen worden gebracht om in bouwwerken te worden verwerkt. Producten die niet geschikt zijn voor harmonisatie, bijvoorbeeld vanwege hun verband met cultureel erfgoed, hun gebruik van specifiek materiaal dat alleen op bepaalde plaatsen kan worden verkregen of vanwege heterogene omstandigheden tussen lidstaten, mogen niet onder de harmoniserende werking van deze verordening vallen. Dat kan worden bereikt door de actieve keuze om voor die producten geen geharmoniseerde technische specificaties te laten gelden.
(15)
Gebruikte producten die onder deze verordening vallen en uit derde landen worden ingevoerd, moeten, bij gebrek aan specifieke regels voor gebruikte producten, aan dezelfde regels worden onderworpen als nieuwe bouwproducten.
(16)
Bouwproducten die in de ultraperifere gebieden van de Unie in de handel worden gebracht, worden vaak vanuit buurlanden ingevoerd en zijn daarom niet onderworpen aan de vereisten van het Unierecht. Het zou onevenredig duur zijn om die bouwproducten aan dergelijke vereisten te onderwerpen. Tegelijkertijd circuleren de in de ultraperifere gebieden vervaardigde bouwproducten nauwelijks in andere lidstaten. Daarom moeten lidstaten de mogelijkheid hebben om bouwproducten die in de ultraperifere gebieden van de Unie in de handel worden gebracht van die vereisten vrij te stellen.
(17)
Om een sterke koppeling tussen normen en de regelgevingsbehoeften van de lidstaten te waarborgen, moet een deskundigengroep de Commissie ondersteunen bij de voorbereiding van normalisatieverzoeken en andere geharmoniseerde technische specificaties. De werkzaamheden van de deskundigengroep moeten aansluiten op een werkplan dat is opgesteld op basis van input van de lidstaten, in aanvulling op de algemene prioriteiten van de Unie, zoals de doelstellingen van de EU op het gebied van klimaat en circulaire economie. Bij de vaststelling van de prioriteiten van het werkplan moet de Commissie bijzondere aandacht besteden aan de vervanging van de uit hoofde van Verordening (EU) nr. 305/2011 vastgestelde geharmoniseerde technische specificaties. De Commissie moet de lidstaten en het Europees Parlement jaarlijks informeren over de voortgang van de uitvoering van het werkplan, met onder meer informatie over de uitgebrachte normalisatieverzoeken, het aantal door de Europese normalisatieorganisaties voorgestelde normen, de gemiddelde tijd die de Commissie nodig had voor de beoordeling van normen, en de verhouding tussen normen die door de Commissie zijn aanvaard en normen die door de Commissie zijn verworpen.
(18)
Overeenkomstig het evenredigheidsbeginsel is het voor de verwezenlijking van de basisdoelstelling van harmonisatie van de interne markt voor bouwproducten noodzakelijk en passend om tegemoet te komen aan de regelgevingsbehoeften van de lidstaten door alleen de essentiële kenmerken te definiëren die nodig zijn om de productprestaties te beoordelen. De definitie van die essentiële kenmerken en de daarop toepasselijke beoordelingsmethoden moeten voorzien in een minder belastende aanpak die voldoende betrouwbaar is en zij moeten overlappingen en inconsistenties voorkomen. Deze verordening gaat overeenkomstig artikel 5, lid 4, van het Verdrag betreffende de Europese Unie (VEU) niet verder dan nodig is om die doelstelling te verwezenlijken.
[... 3042 more characters]
```

### eu-construction-products-regulation-2024-3110 p-9189c470acefab4afefffb76 (context by lk-b907ce5f-45bc-4e31-b8ce-000000000005; excerpt; retrieve the complete passage with source.passages)

```text
Gezien het feit dat deze verordening is ontwikkeld in overeenstemming met het kader van Verordening (EU) 2024/1781 van het Europees Parlement en de Raad (12), met dien verstande dat de bepalingen zijn aangepast aan de sectorspecifieke kenmerken van bouwproducten, zal dat, een beperkt aantal uitzonderingen daargelaten, de rechtshandeling zijn die wordt gebruikt voor de harmonisatie van alle relevante aspecten van bouwproducten, waaronder duurzaamheidsaspecten, ook al komen die eventueel ook via Verordening (EU) 2024/1781 aan bod. Indien in het kader van Verordening (EU) 2024/1781 horizontaal een beleidsbehoefte wordt vastgesteld, moet de Commissie met betrekking tot bouwproducten in de eerste plaats deze verordening gebruiken om aan die behoefte tegemoet te komen. Alleen in uitzonderlijke gevallen waarin de voorschriften uit hoofde van deze verordening ontoereikend zijn en niet binnen een redelijke termijn kunnen worden gewijzigd of aangevuld, moet het mogelijk zijn Verordening (EU) 2024/1781 op complementaire wijze toe te passen op bouwproducten, mits wordt aangetoond dat de administratieve kosten die dat met zich meebrengt, onder meer als gevolg van het feit dat marktdeelnemers mogelijk aan twee conformiteitsbeoordelingsprocedures moeten voldoen, redelijk zijn. Bij wijze van uitzondering geldt dat in het geval van in werkplannen inzake ecologisch ontwerp opgenomen energiegerelateerde producten die ook bouwproducten zijn, en voor intermediaire producten in de zin van Verordening (EU) 2024/1781, met uitzondering van cement, bij de vaststelling van duurzaamheidsvereisten prioriteit zal worden gegeven aan die verordening. Dat zal bijvoorbeeld het geval zijn voor verwarmingstoestellen, ketels, warmtepompen, water- en ruimteverwarmingstoestellen, ventilatoren, koel- en ventilatiesystemen en fotovoltaïsche producten, met uitzondering van in gebouwen geïntegreerde fotovoltaïsche panelen. Deze verordening zou waar nodig op complementaire wijze van toepassing zijn, voornamelijk met betrekking tot veiligheidsaspecten, waarbij ook rekening wordt gehouden met andere Uniewetgeving inzake producten zoals gastoestellen, laagspanning en machines. In geval van strijdigheid met Verordening (EU) 2024/1781 moeten de relevante bepalingen van deze verordening prevaleren. Voor andere producten kan, om onnodige lasten voor marktdeelnemers te vermijden, de noodzaak ontstaan om te bepalen onder welke voorwaarden door nakoming van verplichtingen uit hoofde van ander Unierecht ook aan bepaalde verplichtingen uit hoofde van deze verordening wordt voldaan. Aan de Commissie moet derhalve de bevoegdheid worden gedelegeerd om overeenkomstig artikel 290 VWEU handelingen vast te stellen om dergelijke voorwaarden vast te stellen.
(33)
Om een stimulans voor naleving te creëren, moet de fabrikant van bouwproducten aansprakelijk zijn voor onjuiste prestatie- en conformiteitsverklaringen.
(34)
Het toegenomen hergebruik van bouwproducten maakt deel uit van een verschuiving naar een meer circulaire economie en een verkleining van de ecologische en koolstofvoetafdruk van de bouw. De tweedehandsmarkt voor bouwproducten is momenteel niet erg ontwikkeld en de vereisten voor bouwproducten die al eens gebruikt zijn, lopen sterk uiteen in de lidstaten. Om die reden moeten gebruikte bouwproducten, met inbegrip van andere gebruikte items die onder deze verordening vallen, het voorwerp uitmaken van harmonisatie op lange termijn door de mogelijkheid te creëren om in het kader van deze verordening specifieke geharmoniseerde technische specificaties te ontwikkelen. Dergelijke geharmoniseerde technische specificaties moeten van toepassing zijn op gebruikte producten en zolang het gebruikte product geen afval is of niet langer afval is. De vaststelling van specifieke geharmoniseerde technische specificaties voor gebruikte producten mag geen afbreuk doen aan het toepassingsgebied en de definitie van afvalstoffen uit hoofde van Richtlijn 2008/98/EG van het Europees Parlement en de Raad (13). Producten die rechtstreeks in een bouwwerk worden hergebruikt, mogen echter niet worden beschouwd als producten die opnieuw in de handel zijn gebracht, en derhalve zijn geen van de maatregelen uit hoofde van deze verordening op die producten van toepassing.
(35)
Om duidelijkheid te verschaffen over de reikwijdte van de geharmoniseerde zone, is het belangrijk dat alle geharmoniseerde technische specificaties expliciet uitsluitsel geven over de vraag of zij al dan niet van toepassing zijn op gebruikte producten. Wanneer gebruikte producten buiten het toepassingsgebied van een geharmoniseerde technische specificatie worden gelaten, mag dat marktdeelnemers echter niet beletten ervoor te kiezen deze verordening toe te passen alsof het gebruikte product nieuw was.
(36)
Volgens de definitie van gebruikte producten moeten geharmoniseerde technische specificaties die expliciet betrekking hebben op gebruikte producten, ook van toepassing zijn op gebruikte producten die een transformatieproces hebben ondergaan dat verder gaat dan controleren, reinigen of repareren van teruggewonnen producten en dat volgens de geharmoniseerde technische specificatie wordt aangemerkt als niet-essentieel voor de prestaties van het product. Bij de berekening van het milieueffect gedurende de levenscyclus van geherproduceerde producten hoeft, ongeacht de geharmoniseerde technische specificatie, geen rekening te worden gehouden met gebeurtenissen van vóór de laatste de-installatie van het product. Geherproduceerde producten moeten ook profiteren van vereisten of stimulansen die een hoog gehalte aan gerecycled materiaal bevorderen.
(37)
Om de toegang tot gemakkelijk beschikbare en uitgebreide informatie over bouwproducten te verbeteren en zo bij te dragen tot de veiligheid, functionaliteit en duurzaamheid ervan, moet ervoor worden gezorgd dat de prestatie- en conformiteitsverklaring alle informatie bevat die gebruikers en autoriteiten nodig hebben. Gezien het nut ervan voor de gebruikers, moe
[... 3904 more characters]
```

### eu-construction-products-regulation-2024-3110 p-1bd73d66b27d1fc37de6dd35 (cited by lk-b907ce5f-45bc-4e31-b8ce-000000000005; excerpt; retrieve the complete passage with source.passages)

```text
[... 1481 characters before]
gestaan op producten die onder geharmoniseerde technische specificaties vallen en die aangeeft dat het product in kwestie is beoordeeld op basis van de essentiële kenmerken die onder de geharmoniseerde technische specificaties vallen en aan de toepasselijke productvereisten voldoet. De markt voor bouwproducten kent een wildgroei aan markeringen die vaak tot verwarring en wantrouwen bij marktdeelnemers leiden, maar die ook de consument misleiden. Het gebruik van aanvullende markeringen heeft een negatief effect op de bewijskracht van de CE-markering wanneer dat gebeurt op basis van beoordelingsmethoden die verschillen van die welke in de relevante geharmoniseerde technische specificaties zijn gedefinieerd. Bovendien kunnen kleine en middelgrote ondernemingen niet altijd profiteren van dergelijke markeringen, waardoor de gelijkheid tussen marktspelers wordt verstoord en de toegang tot de markt mogelijk wordt belemmerd. Die aanvullende markeringen mogen daarom niet in combinatie met de CE-markering op de producten worden aangebracht. Dat verbod belet echter niet dat producten met andere markeringen op de interne markt worden gebracht, mits die markeringen de consument niet misleiden en geen verwarring met de CE-markering veroorzaken. Bovendien mogen de markeringen de zichtbaarheid, de leesbaarheid of de betekenis van de CE-markering niet aantasten. Als zodanig mogen die markeringen geen informatie, tekst of claims met betrekking tot de prestaties van het product weergeven.
(45)
Om misleidende claims te voorkomen, moeten claims van fabrikanten van bouwproducten gebaseerd zijn op een beoordelingsmethode die in geharmoniseerde technische specificaties is opgenomen, indien beschikbaar.
(46)
Door de fabrikant opgestelde technische documentatie over bouwproducten vergemakkelijkt de toetsing van die producten door de bevoegde nationale autoriteiten en aangemelde instanties aan de vereisten van de Unie. Voor een betere toegang tot uitgebreide informatie moet die technische documentatie de nodige informatie omvatten ter validering van de berekening waarmee de beoordeling van de ecologische duurzaamheid van het bouwproduct wordt onderbouwd.
(47)
Om transparantie voor gebruikers van bouwproducten te creëren en oneigenlijk gebruik van die producten te voorkomen, moeten bouwproducten en het beoogde gebruik ervan nauwkeurig door de fabrikant worden geïdentificeerd. Om dezelfde reden moet de fabrikant duidelijk maken of de bouwproducten bestemd zijn voor professioneel gebruik. Om ervoor te zorgen dat bouwproducten op herkomst kunnen worden getraceerd, moeten de fabrikanten een fabrikantspecifieke unieke identificatiecode van het producttype aangeven op het product of, wanneer dat niet mogelijk is, bijvoorbeeld vanwege de grootte of het oppervlak van het product, op een aangebracht etiket, op de verpakking of, wanneer ook dat niet mogelijk is, in een bij het product gevoegd document.
(48)
Om ervoor te zorgen dat aan de voorschriften van deze verordening wordt voldaan, moeten fabrikanten actief informatie zoeken, opslaan en evalueren en passende maatregelen nemen wanneer non-conformiteit of onderprestatie is bevestigd of wanneer er een risico bestaat.
(49)
Om de doelst
[... 2622 characters after]
```

### eu-construction-products-regulation-2024-3110 p-fb6bbd7503c443c8121135e2 (context by lk-b907ce5f-45bc-4e31-b8ce-000000000005, lk-b907ce5f-45bc-4e31-b8ce-000000000007; excerpt; retrieve the complete passage with source.passages)

```text
Algemene productinformatie, gebruiksaanwijzingen en veiligheidsinformatie zijn een essentieel hulpmiddel om informatie te verstrekken die volstaat om goed geïnformeerde beslissingen te kunnen nemen over de aankoop, de installatie, het gebruik, het onderhoud, de demontage, het hergebruik en de recycling van het product, aan een brede groep die die informatie eventueel nodig heeft. Daarom moet in deze verordening worden gespecificeerd welke elementen in de algemene productinformatie, gebruiksaanwijzingen en veiligheidsinformatie moeten worden opgenomen, en moet het mogelijk zijn om in geharmoniseerde prestatienormen richtsnoeren op te nemen over de gangbare wijze waarop die elementen ten aanzien van een bepaald product kunnen worden opgenomen. Dergelijke richtsnoeren mogen de verantwoordelijkheid van de fabrikant om informatie te verstrekken zoals bepaald in de verordening, echter niet uitbreiden of beperken. De Commissie moet de bevoegdheid krijgen om gedelegeerde handelingen vast te stellen om te zorgen voor een adequate en homogene uitvoering van de verplichting om de algemene productinformatie, gebruiksaanwijzingen en veiligheidsinformatie te verstrekken voor specifieke productfamilies of -categorieën wanneer dat niet door middel van geharmoniseerde prestatienormen kan worden gedaan.
(53)
Sommige bouwproducten worden afval, hoewel ze nooit zijn gebruikt. Om die verspilling van hulpbronnen te voorkomen, mag de verordening niet beletten dat lidstaten fabrikanten kunnen verplichten te aanvaarden dat producten die na levering op een bouwplaats of aan de gebruiker niet zijn gebruikt en zich in een toestand bevinden die gelijkwaardig is aan die waarin zij in de handel zijn gebracht, rechtstreeks of via hun importeurs en distributeurs worden teruggenomen en gerestitueerd.
(54)
Om geïnformeerde keuzes te kunnen maken, moeten gebruikers van bouwproducten voldoende worden geïnformeerd over de milieuprestaties van producten, de conformiteit ervan met de milieuvereisten en de mate waarin de fabrikant in dat verband aan zijn milieuverplichtingen voldoet. Daarom is de Commissie bevoegd gedelegeerde handelingen vast te stellen om specifieke etiketteringsvereisten vast te stellen.
(55)
De gemachtigden zijn vaak de enige bereikbare personen in het geval van ingevoerde producten, terwijl fabrikanten hun vaak zeer beperkte taken toevertrouwen en niet alle benodigde informatie verstrekken om de fabrikanten effectief te kunnen vertegenwoordigen. Daarom moeten de rol en verantwoordelijkheden van gemachtigden worden versterkt en duidelijk in deze verordening worden omschreven, onder meer wat betreft de taken die in het mandaat van de fabrikant moeten worden opgenomen. Het opstellen van technische documentatie mag niet tot het mandaat van de gemachtigde behoren. Het moet fabrikanten echter zijn toegestaan om voor dat doel een afzonderlijk contract met hun gemachtigde te sluiten, dat buiten het bestek van het mandaat valt.
(56)
Er moet altijd een fabrikant zijn wanneer de verordening verplichtingen vaststelt met betrekking tot het in de handel brengen van een product. Indien er geen fabrikant in de zin van deze verordening is, moet de distributeur of importeur als fabrikant optreden en de bijbehorende verantwoordelijkheden op zich nemen.
(57)
Een marktdeelnemer die een product zodanig wijzigt of opslaat dat de prestaties of veiligheid ervan in het gedrang kunnen komen, moet worden onderworpen aan de verplichtingen van de fabrikanten om te waarborgen dat de prestaties of veiligheid van het product nog steeds dezelfde zijn. Die verplichting mag echter niet worden opgelegd aan een marktdeelnemer die producten herverpakt, omdat anders de secundaire handel en het vrije verkeer van producten zouden worden belemmerd en herverpakking in beginsel geen afbreuk doet aan de prestaties of veiligheid van het bouwproduct. Met het oog op het behoud van de prestaties en de veiligheid van de producten moet de marktdeelnemer die de herverpakking uitvoert echter verantwoordelijk zijn voor de correcte uitvoering van die handelingen om ervoor te zorgen dat het product niet wordt beschadigd en de gebruikers nog steeds correct worden geïnformeerd in de taal die is vastgesteld door de lidstaat waar de producten worden aangeboden.
(58)
In verband met milieueffecten moet de berekening van de ecologische duurzaamheid van een bouwproduct ook betrekking hebben op de verpakkingen die worden gebruikt of naar alle waarschijnlijkheid zullen worden gebruikt. De verpakking van een product kan ook van vitaal belang zijn om de prestaties van het product door de distributieketen tot aan de gebruiker te behouden. Hoewel de verpakking op zich niet is opgenomen in andere beoordelingen van de prestaties van een product, moeten alle marktdeelnemers, in het kader van hun verplichting om de nodige maatregelen te nemen om ervoor te zorgen dat producten doorlopend aan deze verordening voldoen, verantwoordelijk worden gehouden voor het gebruik van verpakkingen die geschikt zijn om de prestaties en de conformiteit met de productvereisten in stand te houden. De verpakking op zich kan een risico vormen voor gebruikers, en de verplichting om informatie te verstrekken over de risico’s in verband met het gebruik van het product moet daarmee rekening houden.
(59)
Om de naleving door fabrikanten van de verplichtingen uit hoofde van deze verordening te verbeteren, bij te dragen aan de aanpak van de vastgestelde tekortkomingen en het markttoezicht te verbeteren, moeten fulfilmentdienstverleners, onlinemarktplaatsen en andere marktactoren er actief toe bijdragen dat alleen conforme producten de gebruikers bereiken.
(60)
Om te voorkomen dat de verplichtingen uit hoofde van deze verordening worden omzeild wanneer het een productietechnologie betreft waarbij verschillende actoren betrokken zijn die bijdragen aan het ontwerp en de vervaardiging van een bouwproduct, moet de rol van de fabrikant duidelijk omschreven worden waarbij de natuurlijke of rechtspersoon die het bouw
[... 1649 more characters]
```

### eu-construction-products-regulation-2024-3110 p-df839eb5890fd360c40cd595 (cited by lk-b907ce5f-45bc-4e31-b8ce-000000000007, lk-b907ce5f-45bc-4e31-b8ce-000000000008; excerpt; retrieve the complete passage with source.passages)

```text
[... 2931 characters before]
66)
De Commissie moet Europese normalisatieorganisaties ondersteunen bij de ontwikkeling van richtsnoeren die duidelijke en stabiele regels vastleggen voor het hele normalisatieproces, met inbegrip van de rollen, verantwoordelijkheden, bevoegdheden en algemene procedurele termijnen voor alle betrokken belanghebbenden, evenals de te gebruiken templates. De Commissie moet ook ondersteuning bieden bij de waarborging van de afstemming van normen op, en de overeenstemming van normen met, wettelijke vereisten en zij moet deelnemen aan de informele en formele gesprekken van Europese normalisatieorganisaties die de gevraagde Europese normalisatieproducten ontwikkelen, met name inzake kwesties die verband houden met de conformiteit van de normalisatieproducten met deze verordening en met ander Unierecht. Bij die activiteiten moet worden gebruikgemaakt van het horizontale werk dat is verricht in het kader van de uitvoering van Verordening (EU) nr. 1025/2012.
(67)
Wanneer de Commissie door middel van gedelegeerde handelingen haar goedkeuring hecht aan voorstellen van Europese normalisatieorganisaties met betrekking tot vrijwillige of verplichte drempelniveaus en prestatieklassen met betrekking tot de essentiële kenmerken en de essentiële kenmerken die altijd door de fabrikanten moeten worden aangeven, moeten die gedelegeerde handelingen vergezeld gaan van een effectbeoordeling indien vereist overeenkomstig het Interinstitutioneel Akkoord van 13 april 2016 over beter wetgeven (17).
(68)
Aangezien Europese beoordelingsdocumenten geen handelingen van algemene strekking zijn, maar de eerste stap van een tweestaps administratieve procedure die tot de CE-markering leidt, mogen die documenten niet als geharmoniseerde technische specificaties worden aangemerkt. De basisbeginselen voor de opstelling van geharmoniseerde normen, zoals transparantie voor concurrenten, kunnen en moeten echter ook van toepassing zijn op Europese beoordelingsdocumenten. Bovendien moet in het beoordelings- en verificatieproces naar Europese beoordelingsdocumenten op dezelfde wijze worden verwezen als naar geharmoniseerde normen. Om de concurrenten transparantie te bieden, moeten Europese beoordelingsdocumenten publiek toegankelijk worden gemaakt en moeten de referentienummers van alle Europese beoordelingsdocumenten in het Publicatieblad van de Europese Unie worden bekendgemaakt.
(69)
Momenteel dreigt het toenemende aantal moeilijk van elkaar te onderscheiden Europese beoordelingsdocumenten, die vaak weinig toegevoegde waarde hebben in vergelijking met andere of bestaande geharmoniseerde normen, de bekendmaking ervan te vertragen. Om dat risico op een kosteneffectieve wijze aan te pakken, moeten bepaalde beginselen voor de ontwikkeling en vaststelling van Europese beoordelingsdocumenten worden vastgesteld of concreter worden gemaakt. Bovendien moet de controle door de Commissie worden aangescherpt.
(70)
Wanneer de organisatie van technischebeoordelingsinstanties (TBI’s) de ontwikkeling van een Europees beoordelingsdocument nuttig acht, zelfs wanneer een fabrikant daar niet om gevraagd heeft, moet de organisatie van TBI’s de kwestie onder de aandacht brengen van de Commissie, die moet beslissen over een verzoek tot ontwikkeling van het Europees beoordelingsdocument, rekening houdend met de door de organisatie van TBI’s verstrekte motivering en de marktbehoeften.
(71)
De vereisten die van toepassing zijn op aanwijzende autoriteiten van TBI’s mogen niet achterblijven bij de vereisten die op aanmeldende autoriteiten van toepassing zijn, gezien de overeenkomsten van hun respectieve rollen. Om dezelfde reden moeten TBI’s dezelfde mate van onafhankelijkheid en controle over de besluitvorming hebben als aangemelde instanties.
(72)
```

### eu-construction-products-regulation-2024-3110 p-c196e7691bcd729ba4a23cd5 (cited by lk-b907ce5f-45bc-4e31-b8ce-000000000007, lk-b907ce5f-45bc-4e31-b8ce-000000000008, lk-b907ce5f-45bc-4e31-b8ce-000000000009)

```text
Om op een noemenswaardig percentage van op onvolledige of foutieve beoordelingen gebaseerde aanmeldingen te kunnen reageren, met name wanneer juridische instanties zonder eigen interne technische vakbekwaamheid werden aangemeld, is het noodzakelijk de vereisten voor aangemelde instanties nauwkeuriger te maken, met name wat betreft hun onafhankelijkheid, de delegatie aan andere juridische entiteiten en het eigen vermogen om te presteren; voldoende toereikend gekwalificeerd personeel bij aangemelde instanties te vereisen en de toereikendheid van het personeel te controleren, waarvoor een kwalificatiematrix een efficiënt instrument kan zijn; te waarborgen en te verifiëren dat de aangemelde instantie daadwerkelijk controle heeft over het personeel, de toewijzing van externe deskundigen, procedures, criteria en besluitvorming, en niet over een onderaannemer, dochteronderneming of een ander bedrijf dat tot dezelfde familie van ondernemingen behoort, en de documentatie die instanties moeten verstrekken wanneer zij een aanvraag tot aanwijzing als aangemelde instantie indienen, uit te breiden om de aanmeldende autoriteiten een stevigere en verhoudingsgewijs redelijkere basis voor hun beslissingen te bieden.
(73)
Met het oog op de correcte uitvoering van deze verordening moet ervoor worden gezorgd dat de accreditatie-instanties zich op deze verordening baseren en niet op afwijkende normen. Het is ook belangrijk ervoor te zorgen dat de accreditatie-instanties de bekwaamheid van de aanvragende instantie beoordelen en niet die van een groep ondernemingen, aangezien het de aanvragende instantie zelf is die de controle moet hebben over de toekomstige certificering.
(74)
Om een gelijk speelveld te bereiken en rechtsonzekerheid te voorkomen, moeten de verplichtingen van aangemelde instanties duidelijker worden omschreven en expliciet worden gemaakt, zowel voor hun beoordelings- en verificatieactiviteiten als voor de aanverwante aspecten.
(75)
Om te nauwe banden tussen het personeel van de aangemelde instanties en de fabrikanten te voorkomen, moeten de aangemelde instanties de mogelijkheid hebben het personeel dat met de uitvoering van de verschillende conformiteitsbeoordelingstaken belast is te laten rouleren.
(76)
De autoriteiten van lidstaten kunnen vragen hebben die slechts door een bepaalde aangemelde instantie kunnen worden beantwoord. Aangemelde instanties moeten dus ook antwoorden op vragen die de autoriteiten uit andere lidstaten kunnen stellen.
(77)
Om autoriteiten in staat te stellen gevallen van non-conformiteit door aangemelde instanties, fabrikanten en producten gemakkelijker te herkennen en een gelijk speelveld te waarborgen, moeten aangemelde instanties de bevoegdheid krijgen en, wanneer de non-conformiteit duidelijk kan worden aangetoond, zelfs verplicht worden om proactief informatie over gevallen van non-conformiteit aan de relevante bevoegde nationale autoriteiten of aanmeldende autoriteiten door te geven. Aangemelde instanties mogen de informatieverplichting echter niet overschrijden door onderzoek te doen naar andere marktdeelnemers dan hun eigen klanten of vakgenoten.
(78)
Met het oog op de totstandbrenging van een gelijk speelveld voor aangemelde instanties en fabrikanten, moet de coördinatie tussen de aangemelde instanties worden verbeterd. Aangezien slechts de helft van de huidige aangemelde instanties op eigen initiatief deelneemt aan de activiteiten van de reeds bestaande coördinatiegroep van aangemelde instanties moet deelname daaraan, hetzij rechtstreeks hetzij via aangewezen vertegenwoordigers, derhalve verplicht worden gesteld.
(79)
De pogingen om in Verordening (EU) nr. 305/2011 vereenvoudigde procedures voor kleine en middelgrote ondernemingen vast te stellen en zo de lasten en kosten voor kleine en middelgrote ondernemingen en micro-ondernemingen te verminderen, zijn niet volledig doeltreffend gebleken en zijn vaak verkeerd begrepen of niet gebruikt vanwege het gebrek aan bewustzijn daarover of het gebrek aan duidelijkheid over de toepassing ervan. Om de vastgestelde tekortkomingen aan te pakken en tegelijkertijd voort te bouwen op de eerder vastgestelde regels, is het noodzakelijk de toepassing ervan te verduidelijken en te vergemakkelijken en zo de doelstelling om kleine en middelgrote ondernemingen te ondersteunen, te verwezenlijken en tegelijkertijd de prestaties, veiligheid en ecologische duurzaamheid van bouwproducten te waarborgen.
(80)
De in artikel 36, lid 1, punt b), van Verordening (EU) nr. 305/2011 bedoelde erkenning van testresultaten die door een andere fabrikant zijn verkregen, moet worden veralgemeend om de lasten voor de marktdeelnemers en met name de fabrikanten in het algemeen te verminderen. Een dergelijk erkenningsmechanisme is met name nodig om meerdere beoordelingen van de ecologische duurzaamheid van grondstoffen, halffabricaten en eindproducten te voorkomen.
(81)
Om de rechtszekerheid in geval van veiligheids- of prestatieproblemen te waarborgen, mag een dergelijke erkenning alleen worden toegestaan indien de beoordeelde en geverifieerde marktdeelnemers overeenkomen onderling en met de betreffende aangemelde instanties samen te werken, ook waar het gaat om de noodzakelijke uitwisseling van gegevens.
(82)
```

### eu-construction-products-regulation-2024-3110 p-c66b788885c8758d210e6b63 (cited by lk-b907ce5f-45bc-4e31-b8ce-000000000008, lk-b907ce5f-45bc-4e31-b8ce-000000000009, lk-b907ce5f-45bc-4e31-b8ce-000000000010; excerpt; retrieve the complete passage with source.passages)

```text
[... 5124 characters before]
tiemechanisme worden ingesteld om voor een consistente toepassing van de vastgestelde verplichtingen en vereisten te zorgen en het algemene systeem te versterken, mede rekening houdend met het feit dat er nieuwe interpretatievragen kunnen rijzen met betrekking tot de veiligheid en duurzaamheid van producten en bouwwerken. Aangezien uiteenlopende besluiten een ongelijk speelveld creëren, bijdragen tot een complexer rechtskader, belemmeringen voor het vrije verkeer binnen de interne markt opwerpen en voor extra administratieve lasten en kosten voor de marktdeelnemers zorgen, moeten dergelijke uiteenlopende besluiten door dat coördinatiemechanisme worden voorkomen.
(90)
Daarom moet er in het bijzonder een informatie- en communicatiesysteem worden opgezet om vragen in verband met interpretatie te verzamelen, passende gemeenschappelijke oplossingen te vinden en de uitwisseling van informatie in dat verband te verbeteren. Om de uitwisseling van informatie te vergemakkelijken, moet een dergelijk systeem steunen op nationale systemen. Die nationale systemen moeten ook gevallen van ongelijke toepassing van deze verordening identificeren, om ervoor te zorgen dat de uiteenlopende praktijken geen gangbare en blijvende praktijk worden. Het informatie- en communicatiesysteem moet ook dienen om kwesties aan te pakken in verband met de opkomst van nieuwe producten of bedrijfsmodellen, onvoorziene situaties en situaties waarin ook andere bepalingen van het Unierecht van toepassing zijn.
(91)
De digitalisering en beschikbaarheid van productinformatie vergroot de transparantie ten behoeve van de veiligheid van de producten en de bescherming van het milieu en de gezondheid van personen, en vermindert daarnaast de administratieve lasten en kosten voor de marktdeelnemers. Daarom moet aan de Commissie de bevoegdheid worden gedelegeerd om overeenkomstig artikel 290 VWEU handelingen vast te stellen zodat zij een systeem voor een digitaal productpaspoort voor de bouw kan opzetten dat zo veel mogelijk is aangepast aan het digitaal productpaspoort uit hoofde van Verordening (EU) 2024/1781.
(92)
```

### eu-construction-products-regulation-2024-3110 p-fd76018dce66de853ca6dcf5 (cited by lk-b907ce5f-45bc-4e31-b8ce-000000000009, lk-b907ce5f-45bc-4e31-b8ce-000000000010; excerpt; retrieve the complete passage with source.passages)

```text
Om de machineleesbaarheid te verbeteren is het noodzakelijk een gemeenschappelijke data dictionary vast te stellen, op basis van Europese normen, een instrument voor het beheer en de bekendmaking van de gegevensstructuur en de betekenisvolle definities en beschrijvingen daarvan voor alle relevante bouwproducten. Voor elke productfamilie of -categorie moet de data dictionary alle essentiële kenmerken en andere eigenschappen bevatten die in de geharmoniseerde technische specificaties zijn vastgesteld, alsook andere informatie die op grond van deze verordening vereist is. Een op het niveau van de Unie geharmoniseerde data dictionary maakt de classificatie en het gebruik mogelijk van gestructureerde definities, zowel door de bevoegde nationale autoriteiten als bij de verdere digitalisering van de bouwsector, met name in bouwwerkinformatiemodellen, bouwlogboeken, digitale paspoorten en registers.
(93)
Om hun competentieniveau te verbeteren, hun besluitvorming te harmoniseren en een gelijk speelveld voor de marktdeelnemers te creëren, moeten opleidingen voor markttoezichtautoriteiten, productcontactpunten voor de bouw, aanwijzende autoriteiten, aanmeldende autoriteiten en vertegenwoordigers van aangemelde instanties en TBI’s worden georganiseerd. Dezelfde doelstellingen moeten ook worden nagestreefd door uitwisseling van personeel tussen de markttoezichtautoriteiten, aanmeldende autoriteiten en aangemelde instanties van twee of meer lidstaten.
(94)
Lidstaten beschikken niet altijd over de technische vakbekwaamheid om cumulatief voor alle productsectoren aan alle verplichtingen te voldoen die overeenkomstig de Uniewetgeving op hen rusten. Zij krijgen daarom informele steun van andere lidstaten. Aangezien dergelijke steun in sommige gevallen onvermijdelijk is, moeten in deze verordening de basisregels voor dergelijke steun worden vastgesteld, namelijk ter verduidelijking van de verantwoordelijkheden.
(95)
De bouwproductensector wordt langzaam maar zeker internationaler. Daarom doen zich situaties voor waarin non-conformiteit door buiten de Unie gevestigde marktdeelnemers moeten worden tegengegaan. Daarom moet in deze verordening in een aantal bepalingen inzake internationale samenwerking worden voorzien.
(96)
Een bepaald aantal derde landen past de productwetgeving van de Unie toe of erkent ten minste de overeenkomstig die wetgeving afgegeven certificaten, hetzij op bas
[... 8832 characters after]
```

### eu-construction-products-regulation-2024-3110 p-debbcf01fb15645f3f0a356c (context by lk-b907ce5f-45bc-4e31-b8ce-000000000010)

```text
Om eenvormige voorwaarden voor de uitvoering van deze verordening te waarborgen, moeten uitvoeringsbevoegdheden aan de Commissie worden toegekend. Die bevoegdheden moeten worden uitgeoefend overeenkomstig Verordening (EU) nr. 182/2011 van het Europees Parlement en de Raad (19).
(103)
De Commissie moet onmiddellijk toepasselijke uitvoeringshandelingen vaststellen, indien dat in naar behoren gemotiveerde gevallen in verband met de gezondheid en veiligheid van personen of de bescherming van het milieu om dwingende redenen van urgentie vereist is.
(104)
Verordening (EU) 2019/1020 stelt regels vast voor een horizontaal kader voor markttoezicht en controle van producten die in de Unie in de handel komen. Om ervoor te zorgen dat onder deze verordening vallende producten die onder het vrije verkeer van goederen binnen de Unie vallen, voldoen aan vereisten die een hoog niveau van bescherming van algemene belangen bieden, zoals de bescherming van de gezondheid en veiligheid van personen en de bescherming van het milieu, moet die verordening ook van toepassing zijn op producten die onder deze verordening vallen, voor zover er in deze verordening geen specifieke bepalingen met dezelfde doelstelling, dezelfde aard of hetzelfde effect aanwezig zijn.
(105)
Om de uitvoering van deze verordening efficiënter te maken en de lasten voor de marktdeelnemers te verminderen, moet het mogelijk zijn aanvragen en besluiten op papier of in een algemeen gebruikt elektronisch formaat in te dienen respectievelijk uit te vaardigen. Omwille van de rechtszekerheid mogen aanvragen en besluiten alleen geldig zijn indien de elektronische handtekening voldoet aan de vereisten van Verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad (20) en wanneer de ondertekenende persoon bevoegd is om de instantie of marktdeelnemer te vertegenwoordigen, overeenkomstig respectievelijk het recht van de lidstaten of het Unierecht.
(106)
Om de lasten voor de marktdeelnemers verder te verlichten, moet het mogelijk zijn documentatie in een algemeen gebruikt elektronisch formaat te verstrekken en standaard op elektronische wijze aan informatievereisten te voldoen.
(107)
Om voor een hoge mate van naleving van deze verordening te zorgen, moeten de lidstaten regels vaststellen inzake de sancties die op gevallen van non-conformiteit van toepassing zijn en ervoor zorgen dat die regels worden gehandhaafd. De vastgestelde sancties moeten doeltreffend, evenredig en afschrikkend zijn.
(108)
Omwille van de rechtszekerheid moet worden gespecificeerd of en hoelang de aanwijzing van productcontactpunten voor de bouw, TBI’s of aangemelde instanties alsook geharmoniseerde normen, Europese beoordelingsdocumenten, Europese technische beoordelingen en certificaten van aangemelde instanties of uit hoofde van Verordening (EU) nr. 305/2011 vastgestelde of afgegeven testverslagen de rechtsgevolgen uit hoofde van deze verordening behouden. De respectieve overgangsperioden moeten lang genoeg zijn om knelpunten met betrekking tot de aanwijzing van aangemelde instanties en TBI’s, alsook de vaststelling of afgifte van Europese beoordelingsdocumenten, Europese technische beoordelingen en certificaten of testverslagen van aangemelde instanties te voorkomen.
(109)
Omwille van de rechtszekerheid moet worden verduidelijkt hoelang producten die in de handel zijn gebracht op basis van Europese technische beoordelingen die zijn verstrekt overeenkomstig Europese beoordelingsdocumenten uit hoofde van Verordening (EU) nr. 305/2011, op de markt mogen worden aangeboden.
(110)
Zowel de essentiële kenmerken van bouwproducten als de beoordelingsmethoden ervan kunnen alleen worden bepaald aan de hand van geharmoniseerde technische specificaties die voor de verschillende productfamilies en -categorieën moeten worden ontwikkeld of aan de hand van Europese beoordelingsdocumenten. Bijgevolg mogen de voor de marktdeelnemers geldende vereisten en verplichtingen met betrekking tot een bepaalde productfamilie of -categorie pas verplicht van toepassing zijn vanaf twaalf maanden na de inwerkingtreding van de geharmoniseerde technische specificatie voor de desbetreffende productfamilie of -categorie, tenzij een latere toepassingsdatum is gespecificeerd in de bekendmaking in het Publicatieblad van de Europese Unie.
(111)
Om een soepele invoering van toekomstige geharmoniseerde technische specificaties te vergemakkelijken en om rekening te houden met de tijd die nodig is voor het opstellen van de prestatie- en conformiteitsverklaring, moet het marktdeelnemers worden toegestaan te kiezen voor de vrijwillige toepassing van deze verordening vanaf de inwerkingtreding van die geharmoniseerde technische specificaties.
(112)
```

### eu-construction-products-regulation-2024-3110 p-bd4cefa6b53c654b8ba8282e (context by lk-b91359db-e4e0-4bfc-a3c1-8c950be28c66)

```text
Artikel 81
Internationale samenwerking
1. Met het oog op de bescherming van de gezondheid en de veiligheid van personen of de bescherming van het milieu kan de Commissie binnen het toepassingsgebied van deze verordening samenwerken met autoriteiten van derde landen of internationale organisaties. Die samenwerking kan onder meer het volgende inhouden:
a)
de uitwisseling van informatie over handhavingsactiviteiten en -maatregelen in verband met de veiligheid en de bescherming van het milieu, met inbegrip van markttoezicht;
b)
de uitwisseling van gegevens van marktdeelnemers;
c)
de uitwisseling van informatie over beoordelingsmethoden en producttests;
d)
de uitwisseling van informatie over terugroepacties voor producten, verzoeken om corrigerende maatregelen en andere vergelijkbare acties;
e)
samenwerking met betrekking tot wetenschappelijke, technische en regelgevingskwesties, met het oog op het verbeteren van de productveiligheid of de bescherming van het milieu en consumenten;
f)
de uitwisseling van informatie over nieuwe kwesties die van groot belang zijn op het gebied van milieu, gezondheid en veiligheid;
g)
de uitwisseling van informatie over met normalisatie verband houdende activiteiten;
h)
de uitwisseling van ambtenaren.
Bij de uitwisseling van informatie op grond van dit lid worden de vertrouwelijkheidsregels en het toepasselijke Unierecht in acht genomen.
```

### eu-construction-products-regulation-2024-3110 p-a4a091009af5f4b7f4bc862f (context by lk-e8b545f1-da6f-4f5c-b9e6-415530a3e9f2)

```text
De betrokken lidstaten zijn gezamenlijk verantwoordelijk voor de overeenkomstig dit lid genomen maatregelen.
HOOFDSTUK X
DIGITAAL PRODUCTPASPOORT
```

### eu-construction-products-regulation-2024-3110 p-ca0b2b5c209728695bbf2364 (cited by lk-e8b545f1-da6f-4f5c-b9e6-415530a3e9f2)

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

### eu-construction-products-regulation-2024-3110 p-418f9e14c191e83b8c4fbe7b (context by lk-e8b545f1-da6f-4f5c-b9e6-415530a3e9f2)

```text
i)
zorgt ervoor dat het systeem toegankelijk is gedurende een periode van 25 jaar nadat het laatste product dat overeenkomt met het producttype in de handel is gebracht, en dat de marktdeelnemer het digitale productpaspoort ten minste 10 jaar beschikbaar stelt, zonder, in het geval van een langere periode, onevenredige kosten en lasten voor de marktdeelnemers te creëren;
j)
houdt rekening met de noodzaak om de beschikbaarheid van informatie voor het hergebruik en de herproductie van producten te waarborgen.
```

