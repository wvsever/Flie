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
  "seconds": 12.4,
  "detail": "run by the remote factory executor at ecc749abe004ea6f27e926102a9ff53ab77c1fc2"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.1,
  "detail": "run by the remote factory executor at ecc749abe004ea6f27e926102a9ff53ab77c1fc2"
 }
]
```

## lk-01d3be0c-6e39-4b2d-b9a2-c4a9fb5a0339

- inputSha256: `8b8244955534e9222c77698cfc5d41e0b71d70e2515300b5eb4bb9c2966ef5b0`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-95fcd55aa066ad48c1b4f0ac (context), flemish-energy-decree-2009/p-cefa83e9874726dd1fde6a12 (cited), flemish-energy-decree-2009/p-9563a6571d695c349b440695 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-01d3be0c-6e39-4b2d-b9a2-c4a9fb5a0339","kind":"prohibition","title":"Household supply refusal restriction","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-cefa83e9874726dd1fde6a12","versionId":"1187889","versionStart":"2012-10-26","quote":"Behoudens in de gevallen bepaald door de Vlaamse Regering kan een leverancier niet weigeren een huishoudelijke afnemer te beleveren."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-cefa83e9874726dd1fde6a12","versionId":"1187889","versionStart":"2012-10-26","quote":"Dit artikel treedt in werking op een door de Vlaamse Regering vast te stellen datum."}],"actor":{"text":"Energy supplier","evidenceIds":["e1","e2"]},"action":{"text":"Must not refuse to supply household customer except in cases determined by Flemish Government.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Provision enters into force on a date set by Flemish Government.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Government-defined cases.","evidenceIds":["e1","e2"]}],"limitations":["Article 4.3.2/1. Effective date and exceptions must be verified before use.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-195f19b8-8faa-49cf-8bc0-44382a55d4f7

- inputSha256: `b2e5d9b09250dad95a509d7bb7d6e2df93cc515ff09fdccbbe918fc0aa71cf0a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-b3549412069ae78f9b9f39a3 (context), flemish-energy-decree-2009/p-896a21f5b03835281a259b8c (cited), flemish-energy-decree-2009/p-ed5eda655c713ea530ef5096 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-195f19b8-8faa-49cf-8bc0-44382a55d4f7","kind":"deadline","title":"Historical removal of autonomous current limiters","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-896a21f5b03835281a259b8c","versionId":"1312316","versionStart":"2017-03-30","quote":"De elektriciteitsdistributienetbeheerders zorgen ervoor dat tegen uiterlijk 1 juli 2017 de autonome stroombegrenzers die geplaatst staan bij toegangspunten die door commerciële leveranciers worden beleverd, worden weggenomen."}],"actor":{"text":"Electricity distribution network operators","evidenceIds":["e1"]},"action":{"text":"Remove autonomous current limiters installed at access points supplied by commercial suppliers.","evidenceIds":["e1"]},"timing":[{"text":"By 1 July 2017.","evidenceIds":["e1"]}],"limitations":["Article 15.3.5/9. Historical transition, not a new deadline.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-3565b1c6-40ce-4054-bf63-3d5a46741e75

- inputSha256: `0cf7652df5cc86bfdd069706f4b42809aa0f3e717855251033393c997f5672a5`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-95d4c23ffd5b0907046058fe (context), flemish-energy-decree-2009/p-294f421eeadaef2f1c814406 (cited), flemish-energy-decree-2009/p-1d66bafffb7190909ca0425c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3565b1c6-40ce-4054-bf63-3d5a46741e75","kind":"reference","title":"Household continuity of electricity and gas supply","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-294f421eeadaef2f1c814406","versionId":"1278019","versionStart":"2016-01-01","quote":"Behoudens de gevallen, vermeld in artikel 6.1.2, heeft iedere huishoudelijke afnemer recht op een ononderbroken toevoer van elektriciteit en aardgas."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-294f421eeadaef2f1c814406","versionId":"1278019","versionStart":"2016-01-01","quote":"De kosten voor de levering van elektriciteit en aardgas komen steeds ten laste van de huishoudelijke afnemer."}],"actor":{"text":"Household customer","evidenceIds":["e1","e2"]},"action":{"text":"Has right to uninterrupted supply of electricity and natural gas; bears costs of supply.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Cases under article 6.1.2.","evidenceIds":["e1","e2"]}],"limitations":["Article 6.1.1. Not a right to free energy; read with disconnection safeguards.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-4ea5f702-452a-4a0b-b15a-ff5723322e09

- inputSha256: `affddc5b5909c64d69aae51091745980a6a5cdfeca8c8dc89894a46d3210e31a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-f68f775fc1403a16980687f1 (context), flemish-energy-decree-2009/p-09acae613b1fe848935666e4 (cited), flemish-energy-decree-2009/p-a0a378f649789ea8c6e6b1e8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4ea5f702-452a-4a0b-b15a-ff5723322e09","kind":"deadline","title":"Historical initial 2018 levy remittance deadline","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-09acae613b1fe848935666e4","versionId":"1327752","versionStart":"2018-01-01","quote":"§ 2. In afwijking van artikel 14.2.2, dienen de eerste doorstortingen door de toegangshouders op de rekening van het Vlaamse Gewest van alle door hen conform artikel 14.2.2, § 1, voor het heffingsjaar 2018 reeds geïnde heffingen pas tegen uiterlijk 30 juli 2018 te geschieden."}],"actor":{"text":"Access holder","evidenceIds":["e1"]},"action":{"text":"Remit first collected 2018 levies to the account of the Flemish Region by the transitional deadline.","evidenceIds":["e1"]},"conditions":[{"text":"Levies already collected under article 14.2.2 §1 for levy year 2018.","evidenceIds":["e1"]}],"timing":[{"text":"By 30 July 2018.","evidenceIds":["e1"]}],"limitations":["Article 14.2.3 §2; historical transition only.","Archived wording only; verify authentic publication, operative dates, cross-references, calculation notation, units and implementing provisions. Evidence extraction preserves flattened text, not mathematical layout. Independent legal and technical review required; not an executable rule."]}
```

## lk-5f3be377-5d1e-4ac7-8b09-02491adcdbef

- inputSha256: `65c9f8695b6c21f2403a1c6c695a358306fd25fbc92aea89ad178b94e40c2a9f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-c90751201ba1784f477f062a (context), flemish-energy-decree-2009/p-1d7d8c58635f0bc99009c218 (cited), flemish-energy-decree-2009/p-49041fa4362dc9863743682a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5f3be377-5d1e-4ac7-8b09-02491adcdbef","kind":"financial","title":"Historical closed network levy treatment pending approval","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-1d7d8c58635f0bc99009c218","versionId":"1507475","versionStart":"2025-01-01","quote":"In afwijking van artikel 14.1.1 wordt het geheel van afnamepunten waarvoor bij de Vlaamse Nutsregulator op 1 januari 2018 al een aanvraag tot goedkeuring als een gesloten distributienet lopende is, behandeld conform artikel 14.1.1, § 2, tweede lid, op voorwaarde dat tegen uiterlijk 1 januari 2021 over deze aanvraag een gunstige beslissing valt."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-1d7d8c58635f0bc99009c218","versionId":"1507475","versionStart":"2025-01-01","quote":"In afwijking van artikel 14.1.1 wordt het geheel van afnamepunten waarvoor bij de daartoe bevoegde federale overheidsdienst op 1 januari 2018 al een aanvraag tot goedkeuring als een gesloten industrieel net, vermeld in artikel 2, 41°, van de federale Elektriciteitswet, lopende is, behandeld conform artikel 14.1.1, § 2, tweede lid, op voorwaarde dat tegen uiterlijk 1 januari 2021 over deze aanvraag een gunstige beslissing valt."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-1d7d8c58635f0bc99009c218","versionId":"1507475","versionStart":"2025-01-01","quote":"Indien de afnamepunten, vermeld in het eerste en tweede lid, op 1 januari 2021 echter geen deel uitmaken van een goedgekeurd gesloten distributienet of een goedgekeurd gesloten industrieel net, dan worden zij alsnog voor de periode vanaf 1 januari 2018 tot en met 31 december 2020 belast conform artikel 14.1.1, § 2, eerste lid, en dit aan het tarief, vermeld in artikel 14.1.2, die voor de desbetreffende maandelijkse periodes van toepassing was. In afwijking van artikel 14.2.2 zorgt de Vlaamse Belastingdienst in dat geval tegen uiterlijk 1 juli 2021 voor een bijkomende aanslag. De Vlaamse Regering kan nadere regels vastleggen voor de gegevensoverdracht van de toegangshouders en de netbeheerders aan de Vlaamse Belastingdienst voor de correcte toepassing van dit artikel."}],"actor":{"text":"Flemish Tax Service and covered consumption-point holders","evidenceIds":["e1","e2","e3"]},"action":{"text":"Apply special levy treatment for qualifying pending closed distribution or industrial network approval; if not part of approved network by specified date, assess historical period under ordinary treatment and applicable monthly tariffs.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Approval application pending on 1 January 2018; favourable decision by 1 January 2021 for special treatment.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Retrospective period 1 January 2018 through 31 December 2020; additional assessment by 1 July 2021.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 15.3.5/11. assigned blocks 1–3. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-798e173e-0188-424b-92cf-4baad670c0d3

- inputSha256: `803a89afe9cd790a372a56b9dea68f31e7abf3565b5f0d738c1285b04788f47f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-9276d9edee8b9a338815cd19 (context), flemish-energy-decree-2009/p-7d1964f3f18952dc3ff0159f (cited), flemish-energy-decree-2009/p-b0d8a27097b5c488699aacb5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-798e173e-0188-424b-92cf-4baad670c0d3","kind":"amendment","title":"Historical COVID-19 start-date validity suspension","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-7d1964f3f18952dc3ff0159f","versionId":"1398751","versionStart":"2020-05-29","quote":"Voor projecten die op 20 maart 2020 over een geldige startdatum beschikken en waarvan die startdatum in 2020 of 2021 vervalt, wordt de geldigheidsduur van de startdatum die van toepassing is op het project, geschorst voor de periode van 20 maart 2020 tot en met 17 juli 2020. De Vlaamse Regering kan de periode van die schorsing driemaal met een maand verlengen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-7d1964f3f18952dc3ff0159f","versionId":"1398751","versionStart":"2020-05-29","quote":"In afwijking van het eerste lid kan de Vlaamse Regering, op aanvraag van de projectontwikkelaar, voor projecten die op 20 maart 2020 over een geldige startdatum beschikken en waarvan die startdatum vanaf 1 januari 2022 vervalt, de geldigheidsduur van de startdatum die op het project van toepassing is, schorsen voor de periode van 20 maart 2020 tot en met 17 juli 2020, op voorwaarde dat de projectontwikkelaar kan aantonen dat het project niet binnen die geldigheidsduur kan worden verwezenlijkt wegens een overmachtsituatie die te wijten is aan COVID-19."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-7d1964f3f18952dc3ff0159f","versionId":"1398751","versionStart":"2020-05-29","quote":"Als de Vlaamse Regering beslist om de schorsing van de geldigheidsduur van de startdatum, overeenkomstig het eerste lid, tweede zin, te verlengen, dan wordt de schorsing, toegekend overeenkomstig het tweede lid, met dezelfde termijn verlengd."}],"actor":{"text":"Project developer and Flemish Government","evidenceIds":["e1","e2","e3"]},"action":{"text":"Apply stated historical validity suspension to qualifying projects; Government may grant suspension on application for later-expiring start dates when COVID-19 force majeure demonstrated.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Valid start date on 20 March 2020; expiry in 2020 or 2021 for first category; expiry from 1 January 2022 and demonstrated COVID-19 force majeure for discretionary category.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Suspension 20 March through 17 July 2020; Government may extend three times by one month; same extension applies to granted discretionary suspensions.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 15.3.5/22. Historical provision only; verify any actual extensions and project-specific decision.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-7a1206bc-1a44-46fc-9daa-a178c423c52a

- inputSha256: `7a5d6bc1ab972ec814d8ee72a851cc935425105b9783aada0012658459bcec2a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-d916cead1eab083d5dce658a (context), flemish-energy-decree-2009/p-2e55f9ff5c354597b7e657cc (cited), flemish-energy-decree-2009/p-1cdbd8cded5838463b086d65 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7a1206bc-1a44-46fc-9daa-a178c423c52a","kind":"reference","title":"Energy-house cooperation conditions for noncommercial lending","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-2e55f9ff5c354597b7e657cc","versionId":"1450012","versionStart":"2022-06-14","quote":"§ 2. De Vlaamse Regering bepaalt de minimale voorwaarden waaraan de energiehuizen, vermeld in § 1, eerste lid, 1°, dienen te voldoen. Tussen het Vlaamse Gewest en elke energiehuis wordt een samenwerkingsovereenkomst gesloten. De Vlaamse Regering kan een tegemoetkoming geven in de personeels- en werkingskosten van de energiehuizen."}],"actor":{"text":"Flemish Government and Flemish Region","evidenceIds":["e1"]},"action":{"text":"Set minimum conditions for energy houses in referenced lending channel, conclude cooperation agreement with each energy house and optionally contribute personnel and operating costs.","evidenceIds":["e1"]},"limitations":["Article 8.4.2 §2. Verify §1 and implementing rules; not a direct lending entitlement.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-7b53487b-bb67-4a2b-9a8b-4c82a3af4ef2

- inputSha256: `58a88f84310de03f561cc1a954c796c27a4f64ba1452a62724ec75e781ae2a54`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-1d65ecf8b3f572f488af298b (context), flemish-energy-decree-2009/p-19a95751910eb38ac8ff654e (cited), flemish-energy-decree-2009/p-5a52e8c4d6ad2b4ab8bb5a16 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7b53487b-bb67-4a2b-9a8b-4c82a3af4ef2","kind":"deadline","title":"Historical distribution network scale compliance transition","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-19a95751910eb38ac8ff654e","versionId":"1507480","versionStart":"2025-01-01","quote":"§1. In afwijking van artikel 4.1.1, eerste lid, hebben de distributienetbeheerders tot 1 september 2023 de tijd om te voldoen aan de voorwaarden, vermeld in artikel 4.1.1, eerste lid. De distributienetbeheerders bezorgen de Vlaamse Nutsregulator uiterlijk op 1 september 2023 het bewijs dat ze voldoen aan de voorwaarden, vermeld in artikel 4.1.1, eerste lid."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-19a95751910eb38ac8ff654e","versionId":"1507480","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid heeft een distributienetbeheerder tot 1 januari 2025 de tijd om te voldoen aan de voorwaarden, vermeld in artikel 4.1.1, eerste lid, op voorwaarde dat hij voor 1 september 2023 aan de Vlaamse Nutsregulator het bewijs bezorgt dat het bevoegde orgaan de onomkeerbare beslissing heeft genomen om alle nodige rechtshandelingen te stellen die resulteren in de naleving van die voor- waarden."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-19a95751910eb38ac8ff654e","versionId":"1507480","versionStart":"2025-01-01","quote":"De Vlaamse Nutsregulator doet conform de procedure die de Vlaamse Regering volgens artikel 4.1.4 heeft vastgesteld, waar dat nodig is, een nieuwe aanwijzing als distributienetbeheerder of wijzigt de bestaande aanwijzing als distributienetbeheerder."}],"actor":{"text":"Distribution network operators and Flemish Utilities Regulator","evidenceIds":["e1","e2","e3"]},"action":{"text":"Meet designation conditions and provide evidence; regulator makes new or amended designation where necessary.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Extended period conditional on proof before 1 September 2023 of irreversible competent-body decision to take necessary legal actions.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Ordinary compliance and proof by 1 September 2023; conditional extension to 1 January 2025.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 15.3.5/18. assigned blocks 1–3. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-8b996ccc-beec-4096-bd5a-190ece17136b

- inputSha256: `dc4b889f94ff063430f8ba699d4addaa21700082e985a30e78b6be01a522d8de`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-49041fa4362dc9863743682a (context), flemish-energy-decree-2009/p-1d65ecf8b3f572f488af298b (cited), flemish-energy-decree-2009/p-19a95751910eb38ac8ff654e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b996ccc-beec-4096-bd5a-190ece17136b","kind":"deadline","title":"Historical operating company governance transition","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-1d65ecf8b3f572f488af298b","versionId":"1507479","versionStart":"2025-01-01","versionEnd":"2999-12-31","quote":"De werkmaatschappij past tegen uiterlijk 1 april 2019 de statuten en de samenstelling van haar raad van bestuur aan de voorwaarden, vermeld in artikel 4.1.5/1, aan. Als de werkmaatschappij de statuten of de samenstelling van de raad van bestuur niet aanpast, dan kan de Vlaamse Nutsregulator de toestemming, vermeld in artikel 4.1.5, eerste lid, intrekken."}],"actor":{"text":"Operating company","evidenceIds":["e1"]},"action":{"text":"Adapt articles of association and board composition to referenced conditions; regulator may withdraw consent if not adapted.","evidenceIds":["e1"]},"timing":[{"text":"By 1 April 2019.","evidenceIds":["e1"]}],"limitations":["Article 15.3.5/17. assigned blocks 1–1. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-b072a4b7-6159-450d-9693-7d29d29119a4

- inputSha256: `93beec39694039146a52b52b87728d344d6ab9c5dd3928c4915317630fc3f8e9`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-d32ff53954b9b758119f4f10 (context), flemish-energy-decree-2009/p-132f4121102cbf2aa97c9bf7 (cited), flemish-energy-decree-2009/p-b589f9b92863daad79e3ee96 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b072a4b7-6159-450d-9693-7d29d29119a4","kind":"reference","title":"Energy-house cooperation conditions for cooperative lending","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-132f4121102cbf2aa97c9bf7","versionId":"1450011","versionStart":"2022-06-14","quote":"§ 2. De Vlaamse Regering bepaalt de minimale voorwaarden waaraan de energiehuizen, vermeld in § 1, eerste lid, 1°, dienen te voldoen. Tussen het Vlaamse Gewest en elke energiehuis wordt een samenwerkingsovereenkomst gesloten. De Vlaamse Regering kan een tegemoetkoming geven in de personeels- en werkingskosten van de energiehuizen."}],"actor":{"text":"Flemish Government and Flemish Region","evidenceIds":["e1"]},"action":{"text":"Set minimum conditions for energy houses in referenced lending channel, conclude cooperation agreement with each energy house and optionally contribute personnel and operating costs.","evidenceIds":["e1"]},"limitations":["Article 8.3.1/1 §2. Verify §1 and implementing rules; not a direct lending entitlement.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-95fcd55aa066ad48c1b4f0ac (context by lk-01d3be0c-6e39-4b2d-b9a2-c4a9fb5a0339)

```text
De Vlaamse Regering kan bij het bepalen van de EPB-eisen voor nieuwe gebouwen en bestaande gebouwen die ingrijpend worden gerenoveerd, vastleggen dat een minimumniveau van energie uit hernieuwbare energiebronnen moet worden gehaald.
```

### flemish-energy-decree-2009 p-cefa83e9874726dd1fde6a12 (cited by lk-01d3be0c-6e39-4b2d-b9a2-c4a9fb5a0339)

```text
Behoudens in de gevallen bepaald door de Vlaamse Regering kan een leverancier niet weigeren een huishoudelijke afnemer te beleveren.
Dit artikel treedt in werking op een door de Vlaamse Regering vast te stellen datum.
```

### flemish-energy-decree-2009 p-9563a6571d695c349b440695 (context by lk-01d3be0c-6e39-4b2d-b9a2-c4a9fb5a0339)

```text
De beheerder van het gesloten distributienet behandelt alle persoonlijke en commerciële gegevens die hij bij de uitoefening van zijn taken verwerft strikt vertrouwelijk.
De beheerder van het gesloten distributienet neemt de nodige maatregelen om de toegang tot die gegevens en de verwerking van die gegevens te beperken tot de leden van het orgaan dat belast is met zijn dagelijkse leiding en de personeelsleden die deze gegevens nodig hebben voor de uitoefening van hun taken.
```

### flemish-energy-decree-2009 p-b3549412069ae78f9b9f39a3 (context by lk-195f19b8-8faa-49cf-8bc0-44382a55d4f7)

```text
De inkomsten die voortvloeien uit de opbrengst van de administratieve geldboetes, vermeld in dit decreet, worden rechtstreeks toegewezen aan het Energiefonds, vermeld in artikel 3.2.1.
```

### flemish-energy-decree-2009 p-896a21f5b03835281a259b8c (cited by lk-195f19b8-8faa-49cf-8bc0-44382a55d4f7)

```text
De elektriciteitsdistributienetbeheerders zorgen ervoor dat tegen uiterlijk 1 juli 2017 de autonome stroombegrenzers die geplaatst staan bij toegangspunten die door commerciële leveranciers worden beleverd, worden weggenomen.
```

### flemish-energy-decree-2009 p-ed5eda655c713ea530ef5096 (context by lk-195f19b8-8faa-49cf-8bc0-44382a55d4f7)

```text
Elke aardgasdistributienetbeheerder is ertoe gehouden om elke afnemer die aardgas koopt voor eigen huishoudelijk gebruik en niet voor commerciële of professionele activiteiten overeenkomstig de regels van het toepasselijke technisch reglement aan te sluiten op het aardgasdistributienet als hij daartoe verzocht wordt, op voorwaarde dat :
a) de aanvrager bij nieuwbouw een geldige omgevingsvergunning voor stedenbouwkundige handelingen kan voorleggen;
b) een bestaande wooneenheid of een bestaand gebouw hoofdzakelijk vergund is of geacht wordt vergund te zijn.
```

### flemish-energy-decree-2009 p-95d4c23ffd5b0907046058fe (context by lk-3565b1c6-40ce-4054-bf63-3d5a46741e75)

```text
De netbeheerder of zijn werkmaatschappij brengen de evenwichtsverantwoordelijken onmiddellijk op de hoogte van de onderbreking of van de beperking van de afname en injectie van de productie-eenheden, aangesloten op hun net en de modaliteiten hiervan. De Vlaamse Regering kan nadere regels bepalen betreffende welke gegevens worden vrijgegeven en de wijze waarop deze worden vrijgegeven.
```

### flemish-energy-decree-2009 p-294f421eeadaef2f1c814406 (cited by lk-3565b1c6-40ce-4054-bf63-3d5a46741e75)

```text
Behoudens de gevallen, vermeld in artikel 6.1.2, heeft iedere huishoudelijke afnemer recht op een ononderbroken toevoer van elektriciteit en aardgas.
De kosten voor de levering van elektriciteit en aardgas komen steeds ten laste van de huishoudelijke afnemer.
```

### flemish-energy-decree-2009 p-1d66bafffb7190909ca0425c (context by lk-3565b1c6-40ce-4054-bf63-3d5a46741e75)

```text
§ 1. De tegemoetkomingen die ter uitvoering van deze titel worden toegekend aan natuurlijke personen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen, kunnen maximaal 100 % van de in aanmerking komende kosten bedragen.
```

### flemish-energy-decree-2009 p-f68f775fc1403a16980687f1 (context by lk-4ea5f702-452a-4a0b-b15a-ff5723322e09)

```text
§ 1. De Vlaamse Regering kan nadere regels bepalen betreffende de procedure en de modaliteiten voor de vordering van de heffing door de toegangshouder, de betaling van de geïnde bedragen aan het Energiefonds en de invordering. Ze bepaalt welke informatie aan de Vlaamse Belastingdienst moet worden meegedeeld en de inlichtingen die nodig zijn voor de controle en de invordering van de heffing.
```

### flemish-energy-decree-2009 p-09acae613b1fe848935666e4 (cited by lk-4ea5f702-452a-4a0b-b15a-ff5723322e09)

```text
§ 2. In afwijking van artikel 14.2.2, dienen de eerste doorstortingen door de toegangshouders op de rekening van het Vlaamse Gewest van alle door hen conform artikel 14.2.2, § 1, voor het heffingsjaar 2018 reeds geïnde heffingen pas tegen uiterlijk 30 juli 2018 te geschieden.
```

### flemish-energy-decree-2009 p-a0a378f649789ea8c6e6b1e8 (context by lk-4ea5f702-452a-4a0b-b15a-ff5723322e09)

```text
...
```

### flemish-energy-decree-2009 p-c90751201ba1784f477f062a (context by lk-5f3be377-5d1e-4ac7-8b09-02491adcdbef)

```text
Tegen de beslissingen die de Vlaamse Nutsregulator met toepassing van titel IV, hoofdstuk I, afdeling XII, heeft genomen, en die op de dag van de inwerkingtreding van dit artikel niet definitief waren, loopt een nieuwe beroepstermijn van 30 dagen vanaf diezelfde dag.
```

### flemish-energy-decree-2009 p-1d7d8c58635f0bc99009c218 (cited by lk-5f3be377-5d1e-4ac7-8b09-02491adcdbef)

```text
In afwijking van artikel 14.1.1 wordt het geheel van afnamepunten waarvoor bij de Vlaamse Nutsregulator op 1 januari 2018 al een aanvraag tot goedkeuring als een gesloten distributienet lopende is, behandeld conform artikel 14.1.1, § 2, tweede lid, op voorwaarde dat tegen uiterlijk 1 januari 2021 over deze aanvraag een gunstige beslissing valt.
In afwijking van artikel 14.1.1 wordt het geheel van afnamepunten waarvoor bij de daartoe bevoegde federale overheidsdienst op 1 januari 2018 al een aanvraag tot goedkeuring als een gesloten industrieel net, vermeld in artikel 2, 41°, van de federale Elektriciteitswet, lopende is, behandeld conform artikel 14.1.1, § 2, tweede lid, op voorwaarde dat tegen uiterlijk 1 januari 2021 over deze aanvraag een gunstige beslissing valt.
Indien de afnamepunten, vermeld in het eerste en tweede lid, op 1 januari 2021 echter geen deel uitmaken van een goedgekeurd gesloten distributienet of een goedgekeurd gesloten industrieel net, dan worden zij alsnog voor de periode vanaf 1 januari 2018 tot en met 31 december 2020 belast conform artikel 14.1.1, § 2, eerste lid, en dit aan het tarief, vermeld in artikel 14.1.2, die voor de desbetreffende maandelijkse periodes van toepassing was. In afwijking van artikel 14.2.2 zorgt de Vlaamse Belastingdienst in dat geval tegen uiterlijk 1 juli 2021 voor een bijkomende aanslag. De Vlaamse Regering kan nadere regels vastleggen voor de gegevensoverdracht van de toegangshouders en de netbeheerders aan de Vlaamse Belastingdienst voor de correcte toepassing van dit artikel.
```

### flemish-energy-decree-2009 p-49041fa4362dc9863743682a (context by lk-5f3be377-5d1e-4ac7-8b09-02491adcdbef, lk-8b996ccc-beec-4096-bd5a-190ece17136b)

```text
De leveranciers die actief zijn in het Vlaamse Gewest en die op de dag van inwerkingtreding van artikel 4.3.1, § 1, eerste lid, van dit decreet, zoals gewijzigd bij het decreet van 26 april 2019 tot wijziging van het Energiedecreet van 8 mei 2009, wat betreft de uitrol van digitale meters en tot wijziging van artikel 7.1.1, 7.1.2 en 7.1.5 van hetzelfde decreet, nog geen leveringsvergunning van de Vlaamse Nutsregulator zouden hebben, krijgen bij wijze van overgangsregeling zes maanden de tijd vanaf de dag van inwerkingtreding van voormeld artikel om een leveringsvergunning van de Vlaamse Nutsregulator te verkrijgen.
```

### flemish-energy-decree-2009 p-9276d9edee8b9a338815cd19 (context by lk-798e173e-0188-424b-92cf-4baad670c0d3)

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

### flemish-energy-decree-2009 p-7d1964f3f18952dc3ff0159f (cited by lk-798e173e-0188-424b-92cf-4baad670c0d3)

```text
Voor projecten die op 20 maart 2020 over een geldige startdatum beschikken en waarvan die startdatum in 2020 of 2021 vervalt, wordt de geldigheidsduur van de startdatum die van toepassing is op het project, geschorst voor de periode van 20 maart 2020 tot en met 17 juli 2020. De Vlaamse Regering kan de periode van die schorsing driemaal met een maand verlengen.
In afwijking van het eerste lid kan de Vlaamse Regering, op aanvraag van de projectontwikkelaar, voor projecten die op 20 maart 2020 over een geldige startdatum beschikken en waarvan die startdatum vanaf 1 januari 2022 vervalt, de geldigheidsduur van de startdatum die op het project van toepassing is, schorsen voor de periode van 20 maart 2020 tot en met 17 juli 2020, op voorwaarde dat de projectontwikkelaar kan aantonen dat het project niet binnen die geldigheidsduur kan worden verwezenlijkt wegens een overmachtsituatie die te wijten is aan COVID-19.
Als de Vlaamse Regering beslist om de schorsing van de geldigheidsduur van de startdatum, overeenkomstig het eerste lid, tweede zin, te verlengen, dan wordt de schorsing, toegekend overeenkomstig het tweede lid, met dezelfde termijn verlengd.
```

### flemish-energy-decree-2009 p-b0d8a27097b5c488699aacb5 (context by lk-798e173e-0188-424b-92cf-4baad670c0d3)

```text
§ 1. Als de verwarming, de koeling of de warmwatervoorziening van een gebouw geleverd wordt door een warmte- of koudenet of door een centrale bron die verschillende gebouwen bedient, wordt een warmtemeter of een warmwatermeter geïnstalleerd bij de warmtewisselaar of het leveringspunt. De Vlaamse Regering kan de voorwaarden en de nadere regels bepalen voor de verwarming, de koeling of de warmwatervoorziening van een gebouw door een warmte- of koudenet of door een centrale bron die verschillende gebouwen bedient.
```

### flemish-energy-decree-2009 p-d916cead1eab083d5dce658a (context by lk-7a1206bc-1a44-46fc-9daa-a178c423c52a)

```text
§ 1. De Vlaamse Regering kan leningen verstrekken ter ondersteuning van investeringen in het kader van de bevordering van het rationeel energieverbruik of de woningkwaliteit, door:
1° via energiehuizen leningen aan niet-commerciële instellingen te verstrekken voor de financiering van investeringen in gebouwen;
2° het rechtstreeks verstrekken van deze leningen aan niet-commerciële instellingen.
De Vlaamse Regering kan de modaliteiten voor de leningen bepalen evenals de procedure voor aanvraag en toekenning.
De Vlaamse Regering kan voorwaarden koppelen aan het verkrijgen van een lening, zoals de opmaak van een energieprestatiecertificaat, het behalen van een minimaal energieprestatieniveau of het voldoen aan de elementaire veiligheids-, gezondheids- en woonkwaliteitsvereisten, vastgesteld met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021.
De Vlaamse Regering kan bij het verstrekken van de leningen, vermeld in het eerste lid, gebruikmaken van de diensten van het PMV/z-Leningen.
```

### flemish-energy-decree-2009 p-2e55f9ff5c354597b7e657cc (cited by lk-7a1206bc-1a44-46fc-9daa-a178c423c52a)

```text
§ 2. De Vlaamse Regering bepaalt de minimale voorwaarden waaraan de energiehuizen, vermeld in § 1, eerste lid, 1°, dienen te voldoen. Tussen het Vlaamse Gewest en elke energiehuis wordt een samenwerkingsovereenkomst gesloten. De Vlaamse Regering kan een tegemoetkoming geven in de personeels- en werkingskosten van de energiehuizen.
```

### flemish-energy-decree-2009 p-1cdbd8cded5838463b086d65 (context by lk-7a1206bc-1a44-46fc-9daa-a178c423c52a)

```text
§ 3. ...
```

### flemish-energy-decree-2009 p-1d65ecf8b3f572f488af298b (cited by lk-7b53487b-bb67-4a2b-9a8b-4c82a3af4ef2, lk-8b996ccc-beec-4096-bd5a-190ece17136b)

```text
De werkmaatschappij past tegen uiterlijk 1 april 2019 de statuten en de samenstelling van haar raad van bestuur aan de voorwaarden, vermeld in artikel 4.1.5/1, aan. Als de werkmaatschappij de statuten of de samenstelling van de raad van bestuur niet aanpast, dan kan de Vlaamse Nutsregulator de toestemming, vermeld in artikel 4.1.5, eerste lid, intrekken.
```

### flemish-energy-decree-2009 p-19a95751910eb38ac8ff654e (cited by lk-7b53487b-bb67-4a2b-9a8b-4c82a3af4ef2, lk-8b996ccc-beec-4096-bd5a-190ece17136b)

```text
§1. In afwijking van artikel 4.1.1, eerste lid, hebben de distributienetbeheerders tot 1 september 2023 de tijd om te voldoen aan de voorwaarden, vermeld in artikel 4.1.1, eerste lid. De distributienetbeheerders bezorgen de Vlaamse Nutsregulator uiterlijk op 1 september 2023 het bewijs dat ze voldoen aan de voorwaarden, vermeld in artikel 4.1.1, eerste lid.
In afwijking van het eerste lid heeft een distributienetbeheerder tot 1 januari 2025 de tijd om te voldoen aan de voorwaarden, vermeld in artikel 4.1.1, eerste lid, op voorwaarde dat hij voor 1 september 2023 aan de Vlaamse Nutsregulator het bewijs bezorgt dat het bevoegde orgaan de onomkeerbare beslissing heeft genomen om alle nodige rechtshandelingen te stellen die resulteren in de naleving van die voor- waarden.
De Vlaamse Nutsregulator doet conform de procedure die de Vlaamse Regering volgens artikel 4.1.4 heeft vastgesteld, waar dat nodig is, een nieuwe aanwijzing als distributienetbeheerder of wijzigt de bestaande aanwijzing als distributienetbeheerder.
```

### flemish-energy-decree-2009 p-5a52e8c4d6ad2b4ab8bb5a16 (context by lk-7b53487b-bb67-4a2b-9a8b-4c82a3af4ef2)

```text
§2. In afwijking van artikel 4.1.1, eerste lid, hebben de distributienetbeheerders tot wier werkingsgebied gemeenten behoren die worden samengevoegd tot een nieuwe gemeente als bedoeld in deel 2, titel 8, van het decreet van 22 december 2017 over het lokaal bestuur maar die voorafgaand aan de samenvoeging tot verschillende distributienetbeheerders behoorden tot 1 januari van het tweede jaar volgende op de inwerkingtreding van die samenvoeging de tijd om opnieuw te voldoen aan de voorwaarden, vermeld in artikel 4.1.1, eerste lid, waarbij onderling gebieden kunnen worden uitgewisseld.
De Vlaamse Nutsregulator doet conform de procedure die de Vlaamse Regering volgens artikel 4.1.4 heeft vastgesteld, waar dat nodig is, een nieuwe aanwijzing als distributienetbeheerder of wijzigt de bestaande aanwijzing als distributienetbeheerder.
```

### flemish-energy-decree-2009 p-d32ff53954b9b758119f4f10 (context by lk-b072a4b7-6159-450d-9693-7d29d29119a4)

```text
§ 1. De Vlaamse Regering kan leningen verstrekken ter ondersteuning van investeringen in het kader van de bevordering van het rationeel energieverbruik of de woningkwaliteit, door:
1° via energiehuizen leningen aan coöperatieve vennootschappen te verstrekken voor de financiering van investeringen in gebouwen;
2° het rechtstreeks verstrekken van deze leningen aan coöperatieve vennootschappen.
De Vlaamse Regering kan de modaliteiten voor de leningen bepalen evenals de procedure voor aanvraag en toekenning.
De Vlaamse Regering kan voorwaarden koppelen aan het verkrijgen van een lening, zoals de opmaak van een energieprestatiecertificaat , het behalen van een minimaal energieprestatieniveau of het voldoen aan de elementaire veiligheids-, gezondheids- en woonkwaliteitsvereisten, vastgesteld met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021.
De Vlaamse Regering kan bij het verstrekken van de leningen, vermeld in het eerste lid, gebruikmaken van de diensten van het PMV/z-Leningen.
```

### flemish-energy-decree-2009 p-132f4121102cbf2aa97c9bf7 (cited by lk-b072a4b7-6159-450d-9693-7d29d29119a4)

```text
§ 2. De Vlaamse Regering bepaalt de minimale voorwaarden waaraan de energiehuizen, vermeld in § 1, eerste lid, 1°, dienen te voldoen. Tussen het Vlaamse Gewest en elke energiehuis wordt een samenwerkingsovereenkomst gesloten. De Vlaamse Regering kan een tegemoetkoming geven in de personeels- en werkingskosten van de energiehuizen.
```

### flemish-energy-decree-2009 p-b589f9b92863daad79e3ee96 (context by lk-b072a4b7-6159-450d-9693-7d29d29119a4)

```text
§ 3. ...
```

