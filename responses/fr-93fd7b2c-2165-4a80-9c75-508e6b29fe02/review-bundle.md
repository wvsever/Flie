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
  "seconds": 10.9,
  "detail": "run by the remote factory executor at 067f3f23d36323452820746a1f7c5063b7d03034"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.6,
  "detail": "run by the remote factory executor at 067f3f23d36323452820746a1f7c5063b7d03034"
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

## lk-1227c62a-c6a1-4ad5-8109-e0618546e327

- inputSha256: `ccf01f87870766553cd6db8f835f40b4146575cfbccfaa3fe82997a1a56fb88b`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-8f59e1d969695e84931599d6 (context), flemish-energy-decree-2009/p-821cde95edd32b050da68657 (cited), flemish-energy-decree-2009/p-f0e8b18df85f5b378bf72b36 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1227c62a-c6a1-4ad5-8109-e0618546e327","kind":"financial","title":"Purchase of injected electricity from small decentralised installations","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-821cde95edd32b050da68657","versionId":"1421904","versionStart":"2021-03-24","quote":"Voor decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA die geïnstalleerd worden vanaf 1 januari 2021 moet de elektrische productie die geïnjecteerd wordt op het distributienet worden opgekocht."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-821cde95edd32b050da68657","versionId":"1421904","versionStart":"2021-03-24","quote":"Voor decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA die voor 1 januari 2021 werden geïnstalleerd en waarvoor een digitale meter is geplaatst, moet de elektrische productie die geïnjecteerd wordt op het distributienet, worden opgekocht."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-821cde95edd32b050da68657","versionId":"1421904","versionStart":"2021-03-24","quote":"De Vlaamse Regering bepaalt de nadere modaliteiten, en wie tegen welke minimumvergoeding moet opkopen."}],"actor":{"text":"Purchaser to be specified by the Flemish Government","evidenceIds":["e1","e2","e3"]},"action":{"text":"Purchase electricity produced by the covered decentralised installations and injected into the distribution network.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Maximum AC capacity 10 kVA; installed from 1 January 2021, or installed before that date with a digital meter.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"Maximum AC capacity 10 kVA.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 15.3.5/13. Verify delegated purchasing party, minimum compensation, modalities and operative version; do not infer a guaranteed current tariff.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-195f19b8-8faa-49cf-8bc0-44382a55d4f7

- inputSha256: `b2e5d9b09250dad95a509d7bb7d6e2df93cc515ff09fdccbbe918fc0aa71cf0a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-b3549412069ae78f9b9f39a3 (context), flemish-energy-decree-2009/p-896a21f5b03835281a259b8c (cited), flemish-energy-decree-2009/p-ed5eda655c713ea530ef5096 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-195f19b8-8faa-49cf-8bc0-44382a55d4f7","kind":"deadline","title":"Historical removal of autonomous current limiters","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-896a21f5b03835281a259b8c","versionId":"1312316","versionStart":"2017-03-30","quote":"De elektriciteitsdistributienetbeheerders zorgen ervoor dat tegen uiterlijk 1 juli 2017 de autonome stroombegrenzers die geplaatst staan bij toegangspunten die door commerciële leveranciers worden beleverd, worden weggenomen."}],"actor":{"text":"Electricity distribution network operators","evidenceIds":["e1"]},"action":{"text":"Remove autonomous current limiters installed at access points supplied by commercial suppliers.","evidenceIds":["e1"]},"timing":[{"text":"By 1 July 2017.","evidenceIds":["e1"]}],"limitations":["Article 15.3.5/9. Historical transition, not a new deadline.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-1f24c4e7-c06c-4c1a-aa1c-f20b20238f63

- inputSha256: `521d6a46f3cbaf81b6c9143e45bb0e7f334f9cac6592648a9681f778d2d7a093`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-4b3641c70424770fe35bb2d6 (context), flemish-energy-decree-2009/p-f19bbe04f3a608980dd66e0b (cited), flemish-energy-decree-2009/p-087d19dd62d67cb0224086aa (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1f24c4e7-c06c-4c1a-aa1c-f20b20238f63","kind":"obligation","title":"Public-domain authorisation for electricity and gas infrastructure","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-f19bbe04f3a608980dd66e0b","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"§ 1. De netbeheerder heeft het recht het openbaar domein en de gemeentewegen te gebruiken voor de aanleg en het onderhoud van aardgasleidingen en elektrische lijnen boven of onder het openbaar domein, de gemeentewegen, en de bijbehorende uitrustingen, als hij over een voorafgaandelijke domeintoelating van de domeinbeheerder beschikt. Daarbij gelden de voorwaarden die de domeinbeheerder nuttig acht bij de verlening van de domeintoelating."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-f19bbe04f3a608980dd66e0b","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"In afwijking van het eerste lid en onverminderd de bepalingen van artikel 4.1.28 hebben de netbeheerders, waarvan de gemeenten enerzijds geheel of gedeeltelijk en anderzijds rechtstreeks of onrechtstreeks aandeelhouder zijn, het recht om op het openbaar domein en de gemeentewegen die beheerd worden door een van hun deelnemende gemeenten, distributienetten aan te leggen, te onderhouden en uit te baten."}],"actor":{"text":"Network operator","evidenceIds":["e1","e2"]},"action":{"text":"Obtain prior public-domain authorisation from the domain manager for use of public domain and municipal roads for laying and maintaining the relevant infrastructure; comply with its conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Electricity lines, gas pipes and associated equipment over or under the public domain or municipal roads.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Specified municipally owned network operators have the stated right on participating municipalities' public domain and roads, without prejudice to article 4.1.28.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Before use, where authorisation required.","evidenceIds":["e1","e2"]}],"limitations":["Article 4.1.27 §1. Verify municipal ownership and article 4.1.28. Not a substitute for traffic, excavation or other permits.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-3565b1c6-40ce-4054-bf63-3d5a46741e75

- inputSha256: `0cf7652df5cc86bfdd069706f4b42809aa0f3e717855251033393c997f5672a5`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-95d4c23ffd5b0907046058fe (context), flemish-energy-decree-2009/p-294f421eeadaef2f1c814406 (cited), flemish-energy-decree-2009/p-1d66bafffb7190909ca0425c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3565b1c6-40ce-4054-bf63-3d5a46741e75","kind":"reference","title":"Household continuity of electricity and gas supply","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-294f421eeadaef2f1c814406","versionId":"1278019","versionStart":"2016-01-01","quote":"Behoudens de gevallen, vermeld in artikel 6.1.2, heeft iedere huishoudelijke afnemer recht op een ononderbroken toevoer van elektriciteit en aardgas."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-294f421eeadaef2f1c814406","versionId":"1278019","versionStart":"2016-01-01","quote":"De kosten voor de levering van elektriciteit en aardgas komen steeds ten laste van de huishoudelijke afnemer."}],"actor":{"text":"Household customer","evidenceIds":["e1","e2"]},"action":{"text":"Has right to uninterrupted supply of electricity and natural gas; bears costs of supply.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Cases under article 6.1.2.","evidenceIds":["e1","e2"]}],"limitations":["Article 6.1.1. Not a right to free energy; read with disconnection safeguards.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-798e173e-0188-424b-92cf-4baad670c0d3

- inputSha256: `803a89afe9cd790a372a56b9dea68f31e7abf3565b5f0d738c1285b04788f47f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-9276d9edee8b9a338815cd19 (context), flemish-energy-decree-2009/p-7d1964f3f18952dc3ff0159f (cited), flemish-energy-decree-2009/p-b0d8a27097b5c488699aacb5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-798e173e-0188-424b-92cf-4baad670c0d3","kind":"amendment","title":"Historical COVID-19 start-date validity suspension","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-7d1964f3f18952dc3ff0159f","versionId":"1398751","versionStart":"2020-05-29","quote":"Voor projecten die op 20 maart 2020 over een geldige startdatum beschikken en waarvan die startdatum in 2020 of 2021 vervalt, wordt de geldigheidsduur van de startdatum die van toepassing is op het project, geschorst voor de periode van 20 maart 2020 tot en met 17 juli 2020. De Vlaamse Regering kan de periode van die schorsing driemaal met een maand verlengen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-7d1964f3f18952dc3ff0159f","versionId":"1398751","versionStart":"2020-05-29","quote":"In afwijking van het eerste lid kan de Vlaamse Regering, op aanvraag van de projectontwikkelaar, voor projecten die op 20 maart 2020 over een geldige startdatum beschikken en waarvan die startdatum vanaf 1 januari 2022 vervalt, de geldigheidsduur van de startdatum die op het project van toepassing is, schorsen voor de periode van 20 maart 2020 tot en met 17 juli 2020, op voorwaarde dat de projectontwikkelaar kan aantonen dat het project niet binnen die geldigheidsduur kan worden verwezenlijkt wegens een overmachtsituatie die te wijten is aan COVID-19."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-7d1964f3f18952dc3ff0159f","versionId":"1398751","versionStart":"2020-05-29","quote":"Als de Vlaamse Regering beslist om de schorsing van de geldigheidsduur van de startdatum, overeenkomstig het eerste lid, tweede zin, te verlengen, dan wordt de schorsing, toegekend overeenkomstig het tweede lid, met dezelfde termijn verlengd."}],"actor":{"text":"Project developer and Flemish Government","evidenceIds":["e1","e2","e3"]},"action":{"text":"Apply stated historical validity suspension to qualifying projects; Government may grant suspension on application for later-expiring start dates when COVID-19 force majeure demonstrated.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Valid start date on 20 March 2020; expiry in 2020 or 2021 for first category; expiry from 1 January 2022 and demonstrated COVID-19 force majeure for discretionary category.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Suspension 20 March through 17 July 2020; Government may extend three times by one month; same extension applies to granted discretionary suspensions.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 15.3.5/22. Historical provision only; verify any actual extensions and project-specific decision.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-8b996ccc-beec-4096-bd5a-190ece17136b

- inputSha256: `dc4b889f94ff063430f8ba699d4addaa21700082e985a30e78b6be01a522d8de`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-49041fa4362dc9863743682a (context), flemish-energy-decree-2009/p-1d65ecf8b3f572f488af298b (cited), flemish-energy-decree-2009/p-19a95751910eb38ac8ff654e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b996ccc-beec-4096-bd5a-190ece17136b","kind":"deadline","title":"Historical operating company governance transition","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-1d65ecf8b3f572f488af298b","versionId":"1507479","versionStart":"2025-01-01","versionEnd":"2999-12-31","quote":"De werkmaatschappij past tegen uiterlijk 1 april 2019 de statuten en de samenstelling van haar raad van bestuur aan de voorwaarden, vermeld in artikel 4.1.5/1, aan. Als de werkmaatschappij de statuten of de samenstelling van de raad van bestuur niet aanpast, dan kan de Vlaamse Nutsregulator de toestemming, vermeld in artikel 4.1.5, eerste lid, intrekken."}],"actor":{"text":"Operating company","evidenceIds":["e1"]},"action":{"text":"Adapt articles of association and board composition to referenced conditions; regulator may withdraw consent if not adapted.","evidenceIds":["e1"]},"timing":[{"text":"By 1 April 2019.","evidenceIds":["e1"]}],"limitations":["Article 15.3.5/17. assigned blocks 1–1. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-8f7ddfb6-31aa-40df-a60d-a242bc637ced

- inputSha256: `829ba1ba8f3383d9d31ac1426346946ac0c8e0756e883af2c896122d1d1cd60f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-412ae09cd5ae54db29c39db6 (context), flemish-energy-decree-2009/p-b4b4a5a5c2a77d4106ee84d3 (cited), flemish-energy-decree-2009/p-541d67f0222226c1f4e6169f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8f7ddfb6-31aa-40df-a60d-a242bc637ced","kind":"reference","title":"Recognition conditions for external guarantees of origin","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-b4b4a5a5c2a77d4106ee84d3","versionId":"1195441","versionStart":"2012-07-30","quote":"De Vlaamse Regering bepaalt onder welke voorwaarden garanties van oorsprong die toegekend zijn door de daarvoor bevoegde instantie van de federale overheid, de andere gewesten of andere landen, kunnen worden ingeleverd, zoals vermeld in artikel 7.1/1.2. Die voorwaarden moeten objectief, transparant en niet-discriminerend zijn."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"Set objective, transparent and nondiscriminatory conditions for surrender of guarantees of origin awarded by competent authorities of federal government, other regions or countries.","evidenceIds":["e1"]},"limitations":["Article 7.1/1.3. Verify article 7.1/1.2 and implementing conditions.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-901b0680-f62e-4e98-9479-5e774852118a

- inputSha256: `46bf99acde64f86a92de91be02a144ac607fd3e300349b6ce530d582ad49aadb`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-da126d8471f0f7e8063cfe64 (context), flemish-energy-decree-2009/p-5b2ff0d85e8ac90a0e800199 (cited), flemish-energy-decree-2009/p-ee5115caeb3a2707e85d85f3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-901b0680-f62e-4e98-9479-5e774852118a","kind":"obligation","title":"Market-oriented procurement of non-frequency ancillary services","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-5b2ff0d85e8ac90a0e800199","versionId":"1507335","versionStart":"2025-01-01","quote":"§ 2. Bij het verrichten van de taken, vermeld in paragraaf 1, kopen de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit de niet-frequentiegerelateerde ondersteunende diensten aan die nodig zijn voor hun net, volgens transparante, niet-discriminerende en marktgerichte procedures, tenzij de Vlaamse Nutsregulator van oordeel is dat de marktgebaseerde verlening van niet-frequentiegerelateerde ondersteunende diensten economisch niet efficiënt is en een afwijking heeft toegestaan. De Vlaamse Nutsregulator werkt de nadere regels in verband met die afwijking uit in het technisch reglement distributie elektriciteit en het technisch reglement plaatselijk vervoer van elektriciteit."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-5b2ff0d85e8ac90a0e800199","versionId":"1507335","versionStart":"2025-01-01","quote":"De verplichting om niet-frequentiegerelateerde ondersteunende diensten in te kopen, is niet van toepassing op volledig geïntegreerde netwerkcomponenten. De Vlaamse Nutsregulator bepaalt in de technische reglementen waarvoor die vrijstelling niet geldt."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-5b2ff0d85e8ac90a0e800199","versionId":"1507335","versionStart":"2025-01-01","quote":"Bij de aankoop van de diensten, vermeld in het eerste lid, wordt de effectieve deelname gewaarborgd van alle marktdeelnemers, waaronder marktdeelnemers die energie uit hernieuwbare bronnen aanbieden, marktdeelnemers die aan vraagrespons en flexibiliteit doen, exploitanten van elektriciteitsopslagfaciliteiten, dienstverleners van flexibiliteit en marktdeelnemers die aan aggregatie doen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-5b2ff0d85e8ac90a0e800199","versionId":"1507335","versionStart":"2025-01-01","quote":"De elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit behandelen de dienstverleners van flexibiliteit en marktdeelnemers die aan aggregatie van vraagrespons doen, met inachtneming van hun technische mogelijkheden, niet-discriminerend ten opzichte van producenten bij het verrichten van de taken, vermeld in paragraaf 1."}],"actor":{"text":"Electricity distribution and local electricity transport network operators","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Procure needed non-frequency ancillary services through transparent nondiscriminatory market-oriented procedures and ensure effective participation of specified market participants; treat flexibility and demand-response aggregators nondiscriminatorily relative to producers considering technical abilities.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"Regulator-approved economic inefficiency derogation; fully integrated network components exempt unless technical regulations specify otherwise.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 4.1.17/6. assigned blocks 3–6. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-99643c6c-84ef-41f0-81d1-e73e2e1571fc

- inputSha256: `76572c3ae1ed064520649e587cc455a7c9e1712b3b887b859780c0e90bb83034`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-e0270784cce543d79d90ca1d (context), flemish-energy-decree-2009/p-374ffb88b2e95241f1d431c2 (cited), flemish-energy-decree-2009/p-c8c2f0873eb562fe4022f1b9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-99643c6c-84ef-41f0-81d1-e73e2e1571fc","kind":"reference","title":"Non-reserved technical flexibility in unforeseen operational conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-374ffb88b2e95241f1d431c2","versionId":"1540836","versionStart":"2026-03-21","quote":"§ 2. In geval van onvoorziene uitzonderlijke netuitbatingsomstandigheden en als alle commerciële middelen uitgeput zijn, tenzij de aankoop ervan economisch niet efficiënt is, kan de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet de modulatie van productie-installaties en elektriciteitsopslagfaciliteiten verplichten. Deze situatie wordt niet-gereserveerde technische flexibiliteit genoemd."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-374ffb88b2e95241f1d431c2","versionId":"1540836","versionStart":"2026-03-21","quote":"De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, op welke productie-installaties en elektriciteitsopslagfaciliteiten het eerste lid van toepassing is."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-374ffb88b2e95241f1d431c2","versionId":"1540836","versionStart":"2026-03-21","quote":"De nadere regels over de onvoorziene uitzonderlijke netuitbatingsomstandigheden en de economische efficiëntie en de uitputting van de commerciële middelen, vermeld in het eerste lid, worden opgenomen in het technisch reglement distributie elektriciteit en het technisch reglement plaatselijk vervoer van elektriciteit."}],"actor":{"text":"Electricity distribution or local electricity transport network operator","evidenceIds":["e1","e2","e3"]},"action":{"text":"May require modulation of designated production or electricity storage installations during unforeseen exceptional operating conditions.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Commercial means exhausted unless purchase economically inefficient; Government-designated installation categories.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 4.1.17/5.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-9ca97270-1a78-4711-9ae3-41151a142601

- inputSha256: `b6ad42a31343ef3c754960c610611a52f5b3c6816572d27e3867001aed6a9bf1`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-015ba4ef1d176127ac39f763 (context), flemish-energy-decree-2009/p-5aa63f91c8be656eba039dbe (cited), flemish-energy-decree-2009/p-fbcebeb72d3b93d14c0af064 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9ca97270-1a78-4711-9ae3-41151a142601","kind":"reference","title":"One-time retrospective prosumer tariff adjustment","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-5aa63f91c8be656eba039dbe","versionId":"1507483","versionStart":"2025-01-01","quote":"In afwijking van artikel 4.1.30, § 4, kan de Vlaamse Nutsregulator eenmalig de tariefmethodologie en de elektriciteitsdistributietarieven met terugwerkende kracht aanpassen om te verhinderen dat aan prosumenten tweemaal elektriciteits- distributienettarieven worden aangerekend voor hetzelfde gebruik van het elektriciteitsdistributienet, zoals is ontstaan als gevolg van arrest nr. 5/2021 van 14 januari 2021 van het Grondwettelijk Hof."}],"actor":{"text":"Flemish Utilities Regulator","evidenceIds":["e1"]},"action":{"text":"May adjust tariff methodology and electricity distribution tariffs once retrospectively to prevent duplicate charging of prosumers for same network usage arising from specified Constitutional Court judgment.","evidenceIds":["e1"]},"limitations":["Article 15.3.5/23. assigned blocks 1–1. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-bbaade29-50db-4c2b-94d3-672a1ff52624

- inputSha256: `796b6bee72b6463e6e6939e21175b3cd2f4790e23c21a096acc4de0f7bc42d04`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-08bcfbd3f1830073f55abce8 (context), flemish-energy-decree-2009/p-9276d9edee8b9a338815cd19 (cited), flemish-energy-decree-2009/p-7d1964f3f18952dc3ff0159f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bbaade29-50db-4c2b-94d3-672a1ff52624","kind":"exception","title":"Limited GDPR rights restriction in energy supervision investigations","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-9276d9edee8b9a338815cd19","versionId":"1384596","versionStart":"2019-09-12","quote":"Met toepassing van artikel 23, lid 1, e) en h), van de verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) kunnen de personeelsleden die bevoegd zijn om toezicht uit te oefenen, vermeld in artikel 13.1.1, § 1 en de toezichthouders, vermeld in artikel 13.1.2, § 2, eerste lid, artikel 13.1.3, eerste lid, artikel 13.1.4, § 1, eerste lid, artikel 13.1.5, § 1, eerste lid, artikel 13.1.6, eerste lid en artikel 13.1.7, eerste lid, beslissen de verplichtingen en de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening, niet toe te passen bij de verwerkingen van persoonsgegevens in het kader van een onderzoek dat betrekking heeft op een welbepaalde natuurlijke persoon, als voldaan is aan de voorwaarden, vermeld in het tweede tot en met het tiende lid."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-9276d9edee8b9a338815cd19","versionId":"1384596","versionStart":"2019-09-12","quote":"De afwijkingsmogelijkheid, vermeld in het eerste lid, geldt alleen gedurende de periode waarin de betrokkene het voorwerp uitmaakt van een controle, een onderzoek of de voorbereidende werkzaamheden die daarmee verband houden, in het kader van de decretale en reglementaire opdrachten van de personeelsleden die bevoegd zijn om toezicht uit te oefenen, vermeld in artikel 13.1.1, § 1 en de toezichthouders, vermeld in artikel 13.1.2, § 2, eerste lid, artikel 13.1.3, eerste lid, artikel 13.1.4, § 1, eerste lid, artikel 13.1.5, § 1, eerste lid, artikel 13.1.6, eerste lid en artikel 13.1.7, eerst lid, op voorwaarde dat het voor het goede verloop van het onderzoek noodzakelijk is of kan zijn dat de verplichtingen en de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening, niet worden toegepast."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-9276d9edee8b9a338815cd19","versionId":"1384596","versionStart":"2019-09-12","quote":"De duur van de voorbereidende werkzaamheden mag in voorkomend geval niet meer bedragen dan een jaar vanaf de ontvangst van een verzoek tot uitoefening van een van de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-9276d9edee8b9a338815cd19","versionId":"1384596","versionStart":"2019-09-12","quote":"De persoonsgegevens, vermeld in het eerste lid, worden niet langer bewaard dan nodig is voor de doeleinden waarvoor ze worden verwerkt."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-9276d9edee8b9a338815cd19","versionId":"1384596","versionStart":"2019-09-12","quote":"De afwijkingsmogelijkheid, vermeld in het eerste lid, heeft geen betrekking op de gegevens die losstaan van het voorwerp van het onderzoek dat of van de controle die de weigering of beperking van de rechten, vermeld in het eerste lid, rechtvaardigt."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-9276d9edee8b9a338815cd19","versionId":"1384596","versionStart":"2019-09-12","quote":"Nadat het onderzoek afgesloten is, worden de rechten, vermeld in artikel 13 tot en met 22 van de voormelde verordening, in voorkomend geval, conform artikel 12 van de voormelde verordening opnieuw toegepast."}],"actor":{"text":"Specified competent supervisory staff","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"May decide not to apply GDPR articles 12–22 for personal-data processing relating to investigation of a specific person only when necessary or potentially necessary for proper investigation and within statutory safeguards; restore applicable rights after investigation.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"During control, investigation or related preparatory work within statutory supervisory duties; only relevant data.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"exceptions":[{"text":"No restriction of data unrelated to subject of investigation or control; retain personal data no longer than necessary.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"timing":[{"text":"Preparatory work may not exceed one year from receipt of rights request.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Article 13.1.1/1. Public supervisory power under GDPR article 23; not a private-company exemption. Read notification and complaint safeguards separately.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-d099e934-e4b1-4ad0-9bb4-24a4bf31fcf5

- inputSha256: `64b4c07dc3d478abcc07cd8a7abd5529e10c366a8986d04ff73bd2da0782a912`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-9db00e05cf8d7cf30f223c69 (context), flemish-energy-decree-2009/p-35218e4af3ce3dedd082daad (cited), flemish-energy-decree-2009/p-0bdfd8764df95ba7b277d968 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d099e934-e4b1-4ad0-9bb4-24a4bf31fcf5","kind":"obligation","title":"Grant portal confidentiality and security safeguards","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-35218e4af3ce3dedd082daad","versionId":"1504095","versionStart":"2024-05-27","quote":"De vastgestelde handicap van de persoon namens wie de premie wordt aangevraagd, of zijn inwonende gezinsleden wordt opgevraagd en verwerkt conform artikel 9, lid 2, g), van de algemene verordening gegevensbescherming. De gegevens met betrekking tot een handicap worden opgevraagd en verwerkt om te bepalen of de aanvrager of de persoon namens wie de premie wordt aangevraagd in aanmerking komt voor een specifieke premieverhoging. Enkel het statuut van de persoon kan worden opgevraagd en verwerkt."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-35218e4af3ce3dedd082daad","versionId":"1504095","versionStart":"2024-05-27","quote":"Voor de unieke identificatie van de betrokkene kan het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opgevraagd en verwerkt worden in het kader van de automatische verwerking van de gegevens, vermeld in het eerste lid."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-35218e4af3ce3dedd082daad","versionId":"1504095","versionStart":"2024-05-27","quote":"De Vlaamse Dienstenintegrator en de Kruispuntbank van de Sociale Zekerheid staan mee in voor de organisatie en coördinatie van de gegevensstromen. Alleen de personeelsleden van de dienst die de Vlaamse Regering conform paragraaf 2, eerste lid, aanwijst, van de distributienetbeheerder of van de werkmaatschappij die belast zijn met de beoordeling van de aanvragen van een tegemoetkoming, kunnen de gegevens, vermeld in het eerste lid, opvragen en verwerken. De dienst die de Vlaamse Regering conform paragraaf 2 aanwijst, de distributienetbeheerder of de werkmaatschappij houdt een lijst van die personeelsleden ter beschikking en zorgt ervoor dat de aangewezen personen door een wettelijke of statutaire verplichting, of door een evenwaardige contractuele bepaling ertoe gehouden zijn het vertrouwelijke karakter van de betrokken gegevens in acht te nemen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-35218e4af3ce3dedd082daad","versionId":"1504095","versionStart":"2024-05-27","quote":"Bij de verwerking van de persoonsgegevens van de betrokkenen worden passende technische en organisatorische maatregelen gehandhaafd zodat de verwerking voldoet aan de vereisten van de algemene verordening gegevensbescherming en de bescherming van de rechten van de betrokkenen wordt gewaarborgd. Daarbij worden de passende technische en organisatorische maatregelen genomen om een overeenkomstig het risico afgestemd beveiligingsniveau te waarborgen conform artikel 32 van de algemene verordening gegevensbescherming."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-35218e4af3ce3dedd082daad","versionId":"1504095","versionStart":"2024-05-27","quote":"Voor de verwerkingen van persoonsgegevens in het kader van het gebruik en het beheer van het unieke loket worden de gepaste technische en organisatorische maatregelen tegen onbevoegde of onrechtmatige verwerking genomen en wordt op regelmatige basis de geschiktheid van die veiligheidsmaatregelen geëvalueerd en waar nodig aangepast."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-35218e4af3ce3dedd082daad","versionId":"1504095","versionStart":"2024-05-27","quote":"Voor de verwerkingen van persoonsgegevens in het kader van het gebruik en het beheer van het unieke loket is de dienst die de Vlaamse Regering, conform paragraaf 2, eerste lid, aanwijst, de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, voor de taken die conform paragraaf 2, eerste lid, aan die dienst worden toegekend."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-35218e4af3ce3dedd082daad","versionId":"1504095","versionStart":"2024-05-27","quote":"Voor de verwerkingen van persoonsgegevens in het kader van het gebruik en het beheer van het unieke loket is de distributienetbeheerder of zijn werkmaatschappij de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, voor de taken die aan de distributienetbeheerder of zijn werkmaatschappij conform paragraaf 2, tweede lid, worden toegekend."}],"actor":{"text":"Designated service, distribution network operator or operating company","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Restrict data requests and processing to authorised assessment personnel; keep personnel list, ensure confidentiality obligations, maintain risk-appropriate security measures and periodically evaluate and adapt safeguards; controller roles follow assigned tasks.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Personal data processing for single grant portal.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"exceptions":[{"text":"For disability information, only status may be requested and processed for specific premium increase assessment.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"timing":[{"text":"Regular security evaluation.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"limitations":["Article 12.6.1 §3. Verify statutory scope, GDPR requirements and delegated assignments; not a private-party access entitlement.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-e9e06266-e622-4a52-b96e-993ac94811d4

- inputSha256: `3bdd6eee7759d5dbf49195580c92f432d1f128a6db9205c1c1659e57106b643d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-88fec79c126d4067b2ab0698 (context), flemish-energy-decree-2009/p-94fc74ad615e1ffd5babb4de (cited), flemish-energy-decree-2009/p-ce2a8618d10b490e1e705739 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e9e06266-e622-4a52-b96e-993ac94811d4","kind":"deadline","title":"Periodic storage consultation and phase-out","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-94fc74ad615e1ffd5babb4de","versionId":"1507315","versionStart":"2025-01-01","quote":"§ 2. De Vlaamse Nutsregulator houdt regelmatig en minstens elke vijf jaar een openbare raadpleging over de bestaande elektriciteitsopslagfaciliteiten van de netbeheerder om de potentiële beschikbaarheid en belangstelling om in dergelijke faciliteiten te investeren, te evalueren. Als uit die openbare raadpleging blijkt dat derde partijen in staat zijn dergelijke installaties op een kosteneffectieve manier te bezitten, te ontwikkelen, te exploiteren of te beheren, ziet de Vlaamse Nutsregulator erop toe dat die activiteiten van de netbeheerders in dit verband binnen achttien maanden worden uitgefaseerd."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-94fc74ad615e1ffd5babb4de","versionId":"1507315","versionStart":"2025-01-01","quote":"De Vlaamse Nutsregulator kan toestaan dat de netbeheerders een redelijke vergoeding ontvangen zodat ze de restwaarde van hun investering in die elektriciteitsopslagfaciliteiten kunnen terugverdienen."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-94fc74ad615e1ffd5babb4de","versionId":"1507315","versionStart":"2025-01-01","quote":"Het eerste en het tweede lid zijn niet van toepassing op volledig geïntegreerde netwerkcomponenten of gedurende de gebruikelijke afschrijvingsperiode van nieuwe elektriciteitsopslagfaciliteiten als het over batterijen gaat waarbij een definitieve investeringsbeslissing vóór 4 juli 2019 is genomen, op voorwaarde dat dergelijke batterijopslagfaciliteiten aan al de volgende voorwaarden voldoen:"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-94fc74ad615e1ffd5babb4de","versionId":"1507315","versionStart":"2025-01-01","quote":"1° de batterijopslagfaciliteiten zijn uiterlijk twee jaar na de voormelde investeringsbeslissing met het netwerk verbonden;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-94fc74ad615e1ffd5babb4de","versionId":"1507315","versionStart":"2025-01-01","quote":"2° de batterijopslagfaciliteiten zijn volledig in het distributiesysteem geïntegreerd;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-94fc74ad615e1ffd5babb4de","versionId":"1507315","versionStart":"2025-01-01","quote":"3° de batterijopslagfaciliteiten worden uitsluitend gebruikt om de veiligheid van het netwerk reactief onmiddellijk te herstellen in geval van noodgevallen, als een dergelijke herstelmaatregel onmiddellijk van kracht wordt en wordt beëindigd zodra reguliere redispatching in staat is het probleem op te lossen;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-94fc74ad615e1ffd5babb4de","versionId":"1507315","versionStart":"2025-01-01","quote":"4° de batterijopslagfaciliteiten worden niet gebruikt om elektriciteit te kopen of te verkopen op de elektriciteitsmarkt of de markt voor lokale congestie, met inbegrip van balanceringsmarkten."}],"actor":{"text":"Flemish Utilities Regulator and network operator","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Conduct public consultation on existing network operator storage facilities; where third parties can provide facilities cost-effectively, regulator ensures phase-out of operator activities within stated period.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"exceptions":[{"text":"Fully integrated network components and qualifying batteries with definitive investment decision before 4 July 2019 during normal depreciation period excluded, subject to listed cumulative conditions; reasonable residual-value compensation may be permitted.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"timing":[{"text":"Consult regularly and at least every five years; phase out within 18 months where condition met.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"limitations":["Article 4.1.8/1/1 §2. Verify all battery transition criteria and regulatory decisions.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-f41ed761-a236-4da5-8acb-6e9ccdd69c52

- inputSha256: `f5a401a9e13497f636ac3c96ec57626957ddf580136b67be1fb98f71f6167fd7`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-dcdfad86575b93c9e208b628 (context), flemish-energy-decree-2009/p-3a4205b9c286a75fcfcc540a (cited), flemish-energy-decree-2009/p-c90751201ba1784f477f062a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f41ed761-a236-4da5-8acb-6e9ccdd69c52","kind":"deadline","title":"Historical 2015 free electricity correction claim","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3a4205b9c286a75fcfcc540a","versionId":"1507471","versionStart":"2025-01-01","versionEnd":"2999-12-31","quote":"Afnemers waarvan de gratis hoeveelheid elektriciteit nog niet werd toegekend voor het leveringsjaar 2015 en de afnemers waarvan de gratis hoeveelheid elektriciteit niet correct is toegekend op hun afrekeningsfactuur hebben nog steeds recht op de toekenning van de gratis hoeveelheid elektriciteit. Dit recht houdt op te bestaan indien de afnemer niet binnen een termijn van twee jaar na de afrekeningsfactuur waarop de gratis hoeveelheid elektriciteit normaal gezien moest toegekend worden, aan zijn leverancier kenbaar heeft gemaakt dat de toegekende gratis hoeveelheid elektriciteit op deze afrekeningsfactuur niet correct of niet toegekend is. In afwijking van artikel 6.1.1, tweede lid, zijn de kosten voor de levering van deze gratis elektriciteit ten laste van alle afnemers."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-3a4205b9c286a75fcfcc540a","versionId":"1507471","versionStart":"2025-01-01","versionEnd":"2999-12-31","quote":"De Vlaamse Nutsregulator ziet toe op de correcte naleving van deze overgangsbepaling."}],"actor":{"text":"Eligible customer and energy supplier","evidenceIds":["e1","e2"]},"action":{"text":"Correct missing or incorrect 2015 free electricity allocation if customer notified supplier within stated period; regulator supervises transition.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Missing or incorrect free electricity allocation for supply year 2015.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Right lapses without timely notification; costs borne by all customers.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Within two years after settlement invoice on which allocation should have appeared.","evidenceIds":["e1","e2"]}],"limitations":["Article 15.3.5/8. assigned blocks 1–2. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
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

### flemish-energy-decree-2009 p-8f59e1d969695e84931599d6 (context by lk-1227c62a-c6a1-4ad5-8109-e0618546e327)

```text
§ 2. In afwijking van artikel 11.1.6/1, § 1, tweede lid, beschikken verslaggevers over een termijn tot en met 30 juni 2017 om de mandaten, functies of activiteiten die tot de onverenigbaarheid, vermeld in artikel 11.1.6/1, § 1, tweede lid, aanleiding geven neer te leggen, en om desgevallend hun statuten aan te passen. Als de verslaggever nalaat de onverenigbare mandaten of functies neer te leggen, dan kan het VEKA de erkenning intrekken.
```

### flemish-energy-decree-2009 p-821cde95edd32b050da68657 (cited by lk-1227c62a-c6a1-4ad5-8109-e0618546e327)

```text
Voor decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA die geïnstalleerd worden vanaf 1 januari 2021 moet de elektrische productie die geïnjecteerd wordt op het distributienet worden opgekocht.
Voor decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA die voor 1 januari 2021 werden geïnstalleerd en waarvoor een digitale meter is geplaatst, moet de elektrische productie die geïnjecteerd wordt op het distributienet, worden opgekocht.
De Vlaamse Regering bepaalt de nadere modaliteiten, en wie tegen welke minimumvergoeding moet opkopen.
```

### flemish-energy-decree-2009 p-f0e8b18df85f5b378bf72b36 (context by lk-1227c62a-c6a1-4ad5-8109-e0618546e327)

```text
§ 1. De Vlaamse Regering kan een steunprogramma opstellen ter ondersteuning van de energetische renovatie van niet-energiezuinige woningen of wooneenheden met tegemoetkomingen ten voordele van nieuwe eigenaars van die woningen of wooneenheden.
Deze tegemoetkoming kan de vorm aannemen van een rentesubsidie.
De Vlaamse Regering kan de procedure voor aanvraag en toekenning bepalen.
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

### flemish-energy-decree-2009 p-4b3641c70424770fe35bb2d6 (context by lk-1f24c4e7-c06c-4c1a-aa1c-f20b20238f63)

```text
Met uitzondering van de uitoefening van de rechten, vermeld in artikel 4.1.23, § 3/1, kan de uitoefening door de netbeheerder van de rechten, vermeld in artikel 4.1.23, de eigenaar, pachter, domeinbeheerder of de houder van een zakelijk recht op het bewuste onroerend goed niet hinderen in zijn recht van omheinen, afbreken, verbouwen, herstellen of bouwen.
Als de eigenaar, pachter, domeinbeheerder of houder van een zakelijk recht een dergelijk recht, als vermeld in het eerste lid, wil uitoefenen, dan moet de netbeheerder de ondergrondse lijnen of leidingen, de bovengrondse lijnen en de steunen die geplaatst zijn op de onbebouwde grond, wegnemen, verplaatsen of aanpassen, voor zover deze de uitvoering van de rechten, vermeld in het eerste lid, hinderen. De eigenaar, pachter, domeinbeheerder of de houder van een zakelijk recht op het bewuste onroerend goed bezorgt de betrokken netbeheerder dat verzoek minstens zes maanden voor de geplande start van de werken.
De kosten voor het wegnemen, verplaatsen of aanpassen zijn ten laste van de betrokken netbeheerder.
De betrokken netbeheerder kan die kosten terugvorderen van respectievelijk de eigenaar, pachter, domeinbeheerder of van de houder van een zakelijk recht als die nog niet gestart is met de werken binnen een termijn van drie jaar na het verzoek tot wegneming, verplaatsing of aanpassing.
```

### flemish-energy-decree-2009 p-f19bbe04f3a608980dd66e0b (cited by lk-1f24c4e7-c06c-4c1a-aa1c-f20b20238f63)

```text
§ 1. De netbeheerder heeft het recht het openbaar domein en de gemeentewegen te gebruiken voor de aanleg en het onderhoud van aardgasleidingen en elektrische lijnen boven of onder het openbaar domein, de gemeentewegen, en de bijbehorende uitrustingen, als hij over een voorafgaandelijke domeintoelating van de domeinbeheerder beschikt. Daarbij gelden de voorwaarden die de domeinbeheerder nuttig acht bij de verlening van de domeintoelating.
In afwijking van het eerste lid en onverminderd de bepalingen van artikel 4.1.28 hebben de netbeheerders, waarvan de gemeenten enerzijds geheel of gedeeltelijk en anderzijds rechtstreeks of onrechtstreeks aandeelhouder zijn, het recht om op het openbaar domein en de gemeentewegen die beheerd worden door een van hun deelnemende gemeenten, distributienetten aan te leggen, te onderhouden en uit te baten.
```

### flemish-energy-decree-2009 p-087d19dd62d67cb0224086aa (context by lk-1f24c4e7-c06c-4c1a-aa1c-f20b20238f63)

```text
§ 2. In afwijking van de procedure, vermeld in paragraaf 1, wordt, als voor de geplande werkzaamheden, vermeld in paragraaf 1, zowel een domeintoelating als een omgevingsvergunning voor stedenbouwkundige handelingen nodig is, de aanvraag tot het verkrijgen van een domeintoelating samengevoegd met de aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen. Beide aanvragen worden samen ingediend bij het vergunningverlenende bestuursorgaan.
Het vergunningverlenende bestuursorgaan verzoekt binnen tien dagen na de ontvangst van de aanvraag elke domeinbeheerder van de gemeentewegen of elke domeinbeheerder op het openbaar domein van wie het geplande traject loopt of de werkzaamheden gepland zijn om een domeintoelating, als vermeld in paragraaf 1, te verlenen of af te wijzen. De door het verzoek gevatte domeinbeheerders brengen hun beslissing ter kennis van het vergunningverlenende bestuursorgaan, rekening houdend met volgende regelingen :
1° indien de vergunningsaanvraag onderworpen is aan een openbaar onderzoek, voorzien in het decreet van 25 april 2014 betreffende de omgevingsvergunning, wordt de beslissing ter kennis gebracht aan het vergunningverlenende bestuursorgaan binnen een termijn van dertig dagen, die ingaat de dag na deze waarop het openbaar onderzoek werd afgesloten;
2° in alle andere gevallen, wordt de beslissing ter kennis gebracht binnen een termijn van dertig dagen, ingaand de dag na deze van de ontvangst van het verzoek. Deze termijn kan door de domeinbeheerder eenmalig gemotiveerd worden verlengd met vijftien dagen.
Als de domeinbeheerder binnen de termijn, vermeld in het tweede lid, geen beslissing neemt, wordt de aanvraag tot het verkrijgen van de domeintoelating geacht te zijn toegestaan.
De beslissingen over het al dan niet verlenen van de domeintoelatingen en de omgevingsvergunning worden door het vergunningverlenende bestuursorgaan ter kennis gebracht van de aanvrager met een aangetekende brief of enige andere vorm van beveiligde zending, vermeld in artikel 2, 2°, van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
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

### flemish-energy-decree-2009 p-9276d9edee8b9a338815cd19 (cited by lk-798e173e-0188-424b-92cf-4baad670c0d3, lk-bbaade29-50db-4c2b-94d3-672a1ff52624)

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

### flemish-energy-decree-2009 p-7d1964f3f18952dc3ff0159f (cited by lk-798e173e-0188-424b-92cf-4baad670c0d3, lk-bbaade29-50db-4c2b-94d3-672a1ff52624)

```text
Voor projecten die op 20 maart 2020 over een geldige startdatum beschikken en waarvan die startdatum in 2020 of 2021 vervalt, wordt de geldigheidsduur van de startdatum die van toepassing is op het project, geschorst voor de periode van 20 maart 2020 tot en met 17 juli 2020. De Vlaamse Regering kan de periode van die schorsing driemaal met een maand verlengen.
In afwijking van het eerste lid kan de Vlaamse Regering, op aanvraag van de projectontwikkelaar, voor projecten die op 20 maart 2020 over een geldige startdatum beschikken en waarvan die startdatum vanaf 1 januari 2022 vervalt, de geldigheidsduur van de startdatum die op het project van toepassing is, schorsen voor de periode van 20 maart 2020 tot en met 17 juli 2020, op voorwaarde dat de projectontwikkelaar kan aantonen dat het project niet binnen die geldigheidsduur kan worden verwezenlijkt wegens een overmachtsituatie die te wijten is aan COVID-19.
Als de Vlaamse Regering beslist om de schorsing van de geldigheidsduur van de startdatum, overeenkomstig het eerste lid, tweede zin, te verlengen, dan wordt de schorsing, toegekend overeenkomstig het tweede lid, met dezelfde termijn verlengd.
```

### flemish-energy-decree-2009 p-b0d8a27097b5c488699aacb5 (context by lk-798e173e-0188-424b-92cf-4baad670c0d3)

```text
§ 1. Als de verwarming, de koeling of de warmwatervoorziening van een gebouw geleverd wordt door een warmte- of koudenet of door een centrale bron die verschillende gebouwen bedient, wordt een warmtemeter of een warmwatermeter geïnstalleerd bij de warmtewisselaar of het leveringspunt. De Vlaamse Regering kan de voorwaarden en de nadere regels bepalen voor de verwarming, de koeling of de warmwatervoorziening van een gebouw door een warmte- of koudenet of door een centrale bron die verschillende gebouwen bedient.
```

### flemish-energy-decree-2009 p-49041fa4362dc9863743682a (context by lk-8b996ccc-beec-4096-bd5a-190ece17136b)

```text
De leveranciers die actief zijn in het Vlaamse Gewest en die op de dag van inwerkingtreding van artikel 4.3.1, § 1, eerste lid, van dit decreet, zoals gewijzigd bij het decreet van 26 april 2019 tot wijziging van het Energiedecreet van 8 mei 2009, wat betreft de uitrol van digitale meters en tot wijziging van artikel 7.1.1, 7.1.2 en 7.1.5 van hetzelfde decreet, nog geen leveringsvergunning van de Vlaamse Nutsregulator zouden hebben, krijgen bij wijze van overgangsregeling zes maanden de tijd vanaf de dag van inwerkingtreding van voormeld artikel om een leveringsvergunning van de Vlaamse Nutsregulator te verkrijgen.
```

### flemish-energy-decree-2009 p-1d65ecf8b3f572f488af298b (cited by lk-8b996ccc-beec-4096-bd5a-190ece17136b)

```text
De werkmaatschappij past tegen uiterlijk 1 april 2019 de statuten en de samenstelling van haar raad van bestuur aan de voorwaarden, vermeld in artikel 4.1.5/1, aan. Als de werkmaatschappij de statuten of de samenstelling van de raad van bestuur niet aanpast, dan kan de Vlaamse Nutsregulator de toestemming, vermeld in artikel 4.1.5, eerste lid, intrekken.
```

### flemish-energy-decree-2009 p-19a95751910eb38ac8ff654e (context by lk-8b996ccc-beec-4096-bd5a-190ece17136b)

```text
§1. In afwijking van artikel 4.1.1, eerste lid, hebben de distributienetbeheerders tot 1 september 2023 de tijd om te voldoen aan de voorwaarden, vermeld in artikel 4.1.1, eerste lid. De distributienetbeheerders bezorgen de Vlaamse Nutsregulator uiterlijk op 1 september 2023 het bewijs dat ze voldoen aan de voorwaarden, vermeld in artikel 4.1.1, eerste lid.
In afwijking van het eerste lid heeft een distributienetbeheerder tot 1 januari 2025 de tijd om te voldoen aan de voorwaarden, vermeld in artikel 4.1.1, eerste lid, op voorwaarde dat hij voor 1 september 2023 aan de Vlaamse Nutsregulator het bewijs bezorgt dat het bevoegde orgaan de onomkeerbare beslissing heeft genomen om alle nodige rechtshandelingen te stellen die resulteren in de naleving van die voor- waarden.
De Vlaamse Nutsregulator doet conform de procedure die de Vlaamse Regering volgens artikel 4.1.4 heeft vastgesteld, waar dat nodig is, een nieuwe aanwijzing als distributienetbeheerder of wijzigt de bestaande aanwijzing als distributienetbeheerder.
```

### flemish-energy-decree-2009 p-412ae09cd5ae54db29c39db6 (context by lk-8f7ddfb6-31aa-40df-a60d-a242bc637ced)

```text
[noot: Dit artikel werd vernietigd bij arrest Grondwettelijk Hof nr. 154/2013 van 13 november 2013]
Elke leverancier mag maximaal de door hem daadwerkelijk gemaakte kosten om te voldoen aan de verplichting, vermeld in artikel 7.1.10 en 7.1.11, doorrekenen aan de eindgebruiker.
Als een leverancier die kosten expliciet vermeldt op de factuur, mag het vermelde bedrag niet hoger zijn dan het bedrag dat de VREG voor die leverancier gepubliceerd heeft in het rapport, vermeld in artikel 3.1.3, eerste lid, 4°, d).
```

### flemish-energy-decree-2009 p-b4b4a5a5c2a77d4106ee84d3 (cited by lk-8f7ddfb6-31aa-40df-a60d-a242bc637ced)

```text
De Vlaamse Regering bepaalt onder welke voorwaarden garanties van oorsprong die toegekend zijn door de daarvoor bevoegde instantie van de federale overheid, de andere gewesten of andere landen, kunnen worden ingeleverd, zoals vermeld in artikel 7.1/1.2. Die voorwaarden moeten objectief, transparant en niet-discriminerend zijn.
```

### flemish-energy-decree-2009 p-541d67f0222226c1f4e6169f (context by lk-8f7ddfb6-31aa-40df-a60d-a242bc637ced)

```text
Groenestroomcertificaten en warmte-krachtcertificaten, afgeleverd voor 1 januari 2013, worden op 1 januari 2013 opgesplitst in de centrale databank in enerzijds respectievelijk een groenestroomcertificaat of warmte-krachtcertificaat en anderzijds een garantie van oorsprong. De vermeldingen die op deze certificaten vermeld staan op 1 januari 2013, blijven daarbij behouden.
```

### flemish-energy-decree-2009 p-da126d8471f0f7e8063cfe64 (context by lk-901b0680-f62e-4e98-9479-5e774852118a)

```text
§ 1. De elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit zijn verantwoordelijk voor de aankoop van producten en diensten, namelijk voor de aankoop van energie voor het dekken van netverliezen en niet-frequentiegerelateerde ondersteunende diensten, die nodig zijn voor een efficiënt, betrouwbaar en veilig beheer van het elektriciteitsdistributienet en plaatselijk vervoernet van elektriciteit, en stellen daarvoor de transparante, objectieve en niet-discriminerende regels op, in een transparant en participatief overleg met de transmissienetbeheerder en alle relevante marktdeelnemers. Die regels worden, na het voormelde overleg, ter goedkeuring voorgelegd aan de Vlaamse Nutsregulator.
De Vlaamse Nutsregulator stelt de voorwaarden, met inbegrip van de regels en voor de elektriciteitsdistributienetbeheerders ook de vergoedingen, voor het verstrekken van producten en diensten als vermeld in het eerste lid, aan elektriciteitsdistributie-netbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit vast op een niet-discriminerende en kostenreflectieve wijze. Voor de hoogte van de vergoeding gebeurt dat jaarlijks. Die voorwaarden worden bekendgemaakt op de website van de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit.
```

### flemish-energy-decree-2009 p-5b2ff0d85e8ac90a0e800199 (cited by lk-901b0680-f62e-4e98-9479-5e774852118a)

```text
§ 2. Bij het verrichten van de taken, vermeld in paragraaf 1, kopen de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit de niet-frequentiegerelateerde ondersteunende diensten aan die nodig zijn voor hun net, volgens transparante, niet-discriminerende en marktgerichte procedures, tenzij de Vlaamse Nutsregulator van oordeel is dat de marktgebaseerde verlening van niet-frequentiegerelateerde ondersteunende diensten economisch niet efficiënt is en een afwijking heeft toegestaan. De Vlaamse Nutsregulator werkt de nadere regels in verband met die afwijking uit in het technisch reglement distributie elektriciteit en het technisch reglement plaatselijk vervoer van elektriciteit.
De verplichting om niet-frequentiegerelateerde ondersteunende diensten in te kopen, is niet van toepassing op volledig geïntegreerde netwerkcomponenten. De Vlaamse Nutsregulator bepaalt in de technische reglementen waarvoor die vrijstelling niet geldt.
Bij de aankoop van de diensten, vermeld in het eerste lid, wordt de effectieve deelname gewaarborgd van alle marktdeelnemers, waaronder marktdeelnemers die energie uit hernieuwbare bronnen aanbieden, marktdeelnemers die aan vraagrespons en flexibiliteit doen, exploitanten van elektriciteitsopslagfaciliteiten, dienstverleners van flexibiliteit en marktdeelnemers die aan aggregatie doen.
De elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit behandelen de dienstverleners van flexibiliteit en marktdeelnemers die aan aggregatie van vraagrespons doen, met inachtneming van hun technische mogelijkheden, niet-discriminerend ten opzichte van producenten bij het verrichten van de taken, vermeld in paragraaf 1.
```

### flemish-energy-decree-2009 p-ee5115caeb3a2707e85d85f3 (context by lk-901b0680-f62e-4e98-9479-5e774852118a)

```text
De elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit stellen jaarlijks een rapport op over het vermogen, de opslagcapaciteit en het type van de elektriciteitsopslagfaciliteiten die aan het elektriciteitsdistributienet en aan het plaatselijk vervoernet van elektriciteit gekoppeld worden.
Het rapport wordt bekendgemaakt op de website van de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit en ter informatie aan de Vlaamse Nutsregulator en de minister bezorgd.
De Vlaamse Regering bepaalt de timing voor de publicatie en het indienen van het rapport.
```

### flemish-energy-decree-2009 p-e0270784cce543d79d90ca1d (context by lk-99643c6c-84ef-41f0-81d1-e73e2e1571fc)

```text
§ 1. In afwijking van artikel 4.1.17/4 kan de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit onder buitengewone omstandigheden de netgebruikers en de gebruikers die aangesloten zijn op het plaatselijk vervoernet van elektriciteit verplichten om deel te nemen aan flexibiliteit. Deze situatie wordt gereserveerde technische flexibiliteit genoemd.
De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, op welke categorieën van netgebruikers en gebruikers die aangesloten zijn op het plaatselijk vervoernet van elektriciteit, het eerste lid van toepassing is.
Onder buitengewone omstandigheden als vermeld in het eerste lid, worden omstandigheden verstaan die geen onvoorziene uitzonderlijke netuitbatingsomstandigheden als vermeld in paragraaf 2 zijn en waarbij een redelijke en kosteneffectieve netinvestering niet mogelijk is in combinatie met een van de volgende situaties:
1° de aankoop van flexibiliteit is economisch niet efficiënt;
2° de aankoop van flexibiliteit leidt tot ernstige marktverstoringen;
3° de aankoop van flexibiliteit leidt tot meer lokale congestie binnen het dekkingsgebied van de netbeheerder.
De toepassing van gereserveerde technische flexibiliteit door de distributienetbeheerder en de beheerder van het plaatselijk vervoernet van elektriciteit moet blijken uit de toepassing van de transparante, niet-discriminerende en eenduidige methodologie en de regels over buitengewone omstandigheden, vermeld in het eerste lid. Die regels worden opgenomen in het technisch reglement distributie elektriciteit en het technisch reglement plaatselijk vervoer van elektriciteit.
De elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit informeert de netgebruikers en de gebruikers die aangesloten zijn op het plaatselijk vervoernet van elektriciteit als gereserveerde technische flexibiliteit wordt toegepast tijdig over de mogelijke impact op hun toegang tot het net. De Vlaamse Nutsregulator vermeldt in het technisch reglement distributie elektriciteit en het technisch reglement plaatselijk vervoer van elektriciteit de procedure om de betrokkenen te informeren.
```

### flemish-energy-decree-2009 p-374ffb88b2e95241f1d431c2 (cited by lk-99643c6c-84ef-41f0-81d1-e73e2e1571fc)

```text
§ 2. In geval van onvoorziene uitzonderlijke netuitbatingsomstandigheden en als alle commerciële middelen uitgeput zijn, tenzij de aankoop ervan economisch niet efficiënt is, kan de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet de modulatie van productie-installaties en elektriciteitsopslagfaciliteiten verplichten. Deze situatie wordt niet-gereserveerde technische flexibiliteit genoemd.
De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, op welke productie-installaties en elektriciteitsopslagfaciliteiten het eerste lid van toepassing is.
De nadere regels over de onvoorziene uitzonderlijke netuitbatingsomstandigheden en de economische efficiëntie en de uitputting van de commerciële middelen, vermeld in het eerste lid, worden opgenomen in het technisch reglement distributie elektriciteit en het technisch reglement plaatselijk vervoer van elektriciteit.
```

### flemish-energy-decree-2009 p-c8c2f0873eb562fe4022f1b9 (context by lk-99643c6c-84ef-41f0-81d1-e73e2e1571fc)

```text
§ 3. In geval van gereserveerde technische flexibiliteit ontvangen de netgebruiker en de gebruiker die op het plaatselijk vervoernet van elektriciteit aangesloten zijn, ten behoeve van de netbeheerder een kostenreflectieve en transparante compensatie. Deze compensatie kan enkel negatief zijn wanneer de onbalansimpact van de modulatie wordt geneutraliseerd in de perimeter van de balanceringsverantwoordelijke.
De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, de berekeningswijzen voor de compensatie, vermeld in het eerste lid.
In geval van niet-gereserveerde technische flexibiliteit kunnen de netgebruiker en de gebruiker die aangesloten zijn op het plaatselijk vervoernet van elektriciteit, ten behoeve van de elektriciteitsdistributienetbeheerders of de beheerder van het plaatselijk vervoernet van elektriciteit een kostenreflectieve en transparante compensatie ontvangen.
De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, de situaties waarin een compensatie wordt verleend en de berekeningswijzen voor de compensatie, vermeld in het derde lid.
```

### flemish-energy-decree-2009 p-015ba4ef1d176127ac39f763 (context by lk-9ca97270-1a78-4711-9ae3-41151a142601)

```text
De Vlaamse Nutsregulator kan bepalen dat een elektriciteitsproductie-eenheid in gespecifieerde omstandigheden als een bestaande productie-eenheid, dan wel als een nieuwe productie-installatie wordt beschouwd in het kader van de Netcode betreffende eisen voor de aansluiting van elektriciteitsproducenten op het net, als bedoeld in verordening 2016/631/EU.
De Vlaamse Nutsregulator kan bepalen dat een distributiesysteem of een verbruikseenheid in gespecifieerde omstandigheden als bestaand, dan wel als nieuw wordt beschouwd in het kader van de Netcode voor aansluiting van verbruikers, als bedoeld in verordening 2016/1388/EU.
```

### flemish-energy-decree-2009 p-5aa63f91c8be656eba039dbe (cited by lk-9ca97270-1a78-4711-9ae3-41151a142601)

```text
In afwijking van artikel 4.1.30, § 4, kan de Vlaamse Nutsregulator eenmalig de tariefmethodologie en de elektriciteitsdistributietarieven met terugwerkende kracht aanpassen om te verhinderen dat aan prosumenten tweemaal elektriciteits- distributienettarieven worden aangerekend voor hetzelfde gebruik van het elektriciteitsdistributienet, zoals is ontstaan als gevolg van arrest nr. 5/2021 van 14 januari 2021 van het Grondwettelijk Hof.
```

### flemish-energy-decree-2009 p-fbcebeb72d3b93d14c0af064 (context by lk-9ca97270-1a78-4711-9ae3-41151a142601)

```text
De Vlaamse Regering wordt gemachtigd statistieken aan te kopen van landen of andere gefedereerde entiteiten met een overschot ten opzichte van hun hernieuwbare-energiedoelstelling in uitvoering van de Europese richtlijn ter bevordering van de energieproductie uit hernieuwbare energiebronnen.
De Vlaamse Regering wordt gemachtigd statistieken te verkopen aan landen of andere gefedereerde entiteiten met een tekort ten opzichte van hun hernieuwbare- energiedoelstelling in uitvoering van de Europese richtlijn ter bevordering van de energieproductie uit hernieuwbare energiebronnen.
Die richtlijn voorziet dat de lidstaten met een tekort dit mogen compenseren door de aankoop van statistieken van landen met een overschot ten opzichte van hun hernieuwbare-energiedoelstelling.
```

### flemish-energy-decree-2009 p-08bcfbd3f1830073f55abce8 (context by lk-bbaade29-50db-4c2b-94d3-672a1ff52624)

```text
Artikel 4.1.8, § 2, is niet van toepassing op de productie van thermische energie in projecten die op datum 1 januari 2018 al in aanbouw of operationeel zijn, of waarvoor op die datum de nodige vergunningen werden verkregen.
```

### flemish-energy-decree-2009 p-9db00e05cf8d7cf30f223c69 (context by lk-d099e934-e4b1-4ad0-9bb4-24a4bf31fcf5)

```text
§ 3. In het kader van het unieke loket, vermeld in paragraaf 1, kunnen de volgende persoonsgegevens of categorieën van persoonsgegevens opgevraagd en verwerkt worden:
1° de volgende gegevens over de premieaanvrager of de persoon namens wie de premie wordt aangevraagd:
a) het huidige adres en de vorige adressen en de contactgegevens;
b) de gezinssamenstelling, de personen ten laste en de personen die samenwonen met de persoon namens wie de premie wordt aangevraagd;
c) de handicap van de persoon namens wie de premie wordt aangevraagd, of van de personen die samenwonen met de persoon namens wie de premie wordt aangevraagd;
d) de burgerlijke staat;
2° de volgende gegevens over het inkomen van de persoon namens wie de premie wordt aangevraagd, of het inkomen van de personen met wie de persoon samenwoont namens wie de premie wordt aangevraagd, voor de premies waar een inkomensgrens van toepassing is:
a) het gezamenlijk belastbaar inkomen;
b) het afzonderlijk belastbaar inkomen;
c) het leefloon;
d) de inkomensvervangende tegemoetkoming aan personen met een handicap;
e) de beroepsinkomsten die van belasting vrijgesteld zijn, uit het buitenland of verworven bij een Europese of internationale instelling;
3° de zakelijke rechten waarvan de persoon namens wie de premie wordt aangevraagd, houder is;
4° de volgende gegevens over het gebouw of de energieopwekkingsinstallatie waarvoor een premie wordt aangevraagd:
a) de aard;
b) de ligging;
c) de ouderdom;
d) de eigendom of zakelijke rechten die erop zijn gevestigd;
e) de EAN-code van het toegangspunt;
f) het energieprestatiecertificaat;
```

### flemish-energy-decree-2009 p-35218e4af3ce3dedd082daad (cited by lk-d099e934-e4b1-4ad0-9bb4-24a4bf31fcf5)

```text
5° de gegevens over de uitgevoerde werken waarvoor een premie wordt aangevraagd, met inbegrip van facturen;
6° alle andere gegevens dan de gegevens, vermeld in punt 1° tot en met 5°, die verband houden met de premievoorwaarden die de Vlaamse Regering krachtens dit decreet of krachtens de Vlaamse Codex Wonen van 2021 vaststelt en die noodzakelijk zijn om de premie toe te kennen.
Om na te gaan of de persoon namens wie de premie wordt aangevraagd, recht heeft op de premie, doet de dienst die de Vlaamse Regering conform paragraaf 2, eerste lid, aanwijst, de distributienetbeheerder of de werkmaatschappij conform artikel 6, lid 1, c), en artikel 9, lid 2, g), van de algemene verordening gegevensbescherming, een beroep op de bevoegde diensten van de Federale Overheidsdienst Financiën, op het Rijksregister, op de Kruispuntbank van de Sociale Zekerheid, op de lokale besturen en op het toegangsregister om digitaal toegang te krijgen tot de noodzakelijke gegevens conform de regelgeving over de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens die van toepassing is bij de mededeling van persoonsgegevens, zoals ze, in voorkomend geval, op federaal of Vlaams niveau verder is of wordt gespecificeerd.
De vastgestelde handicap van de persoon namens wie de premie wordt aangevraagd, of zijn inwonende gezinsleden wordt opgevraagd en verwerkt conform artikel 9, lid 2, g), van de algemene verordening gegevensbescherming. De gegevens met betrekking tot een handicap worden opgevraagd en verwerkt om te bepalen of de aanvrager of de persoon namens wie de premie wordt aangevraagd in aanmerking komt voor een specifieke premieverhoging. Enkel het statuut van de persoon kan worden opgevraagd en verwerkt.
Voor de unieke identificatie van de betrokkene kan het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opgevraagd en verwerkt worden in het kader van de automatische verwerking van de gegevens, vermeld in het eerste lid.
De Vlaamse Dienstenintegrator en de Kruispuntbank van de Sociale Zekerheid staan mee in voor de organisatie en coördinatie van de gegevensstromen. Alleen de personeelsleden van de dienst die de Vlaamse Regering conform paragraaf 2, eerste lid, aanwijst, van de distributienetbeheerder of van de werkmaatschappij die belast zijn met de beoordeling van de aanvragen van een tegemoetkoming, kunnen de gegevens, vermeld in het eerste lid, opvragen en verwerken. De dienst die de Vlaamse Regering conform paragraaf 2 aanwijst, de distributienetbeheerder of de werkmaatschappij houdt een lijst van die personeelsleden ter beschikking en zorgt ervoor dat de aangewezen personen door een wettelijke of statutaire verplichting, of door een evenwaardige contractuele bepaling ertoe gehouden zijn het vertrouwelijke karakter van de betrokken gegevens in acht te nemen.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden passende technische en organisatorische maatregelen gehandhaafd zodat de verwerking voldoet aan de vereisten van de algemene verordening gegevensbescherming en de bescherming van de rechten van de betrokkenen wordt gewaarborgd. Daarbij worden de passende technische en organisatorische maatregelen genomen om een overeenkomstig het risico afgestemd beveiligingsniveau te waarborgen conform artikel 32 van de algemene verordening gegevensbescherming.
Voor de verwerkingen van persoonsgegevens in het kader van het gebruik en het beheer van het unieke loket worden de gepaste technische en organisatorische maatregelen tegen onbevoegde of onrechtmatige verwerking genomen en wordt op regelmatige basis de geschiktheid van die veiligheidsmaatregelen geëvalueerd en waar nodig aangepast.
Voor de verwerkingen van persoonsgegevens in het kader van het gebruik en het beheer van het unieke loket is de dienst die de Vlaamse Regering, conform paragraaf 2, eerste lid, aanwijst, de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, voor de taken die conform paragraaf 2, eerste lid, aan die dienst worden toegekend.
Voor de verwerkingen van persoonsgegevens in het kader van het gebruik en het beheer van het unieke loket is de distributienetbeheerder of zijn werkmaatschappij de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, voor de taken die aan de distributienetbeheerder of zijn werkmaatschappij conform paragraaf 2, tweede lid, worden toegekend.
```

### flemish-energy-decree-2009 p-0bdfd8764df95ba7b277d968 (context by lk-d099e934-e4b1-4ad0-9bb4-24a4bf31fcf5)

```text
§ 4. De verwerkte gegevens over de premieaanvragen worden bij het unieke loket tot vijftien jaar na de beslissing tot weigering of tot uitbetaling van de premie bewaard.
In afwijking van het eerste lid worden de gegevens bij de premies die maar één keer kunnen worden verkregen, of waarbij er meer dan vijftien jaar moet zijn verstreken tussen verschillende premieaanvragen, bewaard voor de tijd die noodzakelijk is om die subsidieregels te kunnen handhaven of toepassen.
```

### flemish-energy-decree-2009 p-88fec79c126d4067b2ab0698 (context by lk-e9e06266-e622-4a52-b96e-993ac94811d4)

```text
§ 1. Een netbeheerder en zijn werkmaatschappij mogen geen elektriciteitsopslagfaciliteiten bezitten, ontwikkelen, beheren of exploiteren.
In afwijking van het eerste lid mogen de netbeheerders elektriciteitsopslagfaciliteiten bezitten, ontwikkelen, beheren of exploiteren als het gaat om volledig geïntegreerde netwerkcomponenten en de Vlaamse Nutsregulator zijn goedkeuring heeft verleend of als aan elk van de volgende voorwaarden is voldaan:
1° andere partijen, na een open, transparante en niet-discriminerende aanbestedingsprocedure, die de Vlaamse Nutsregulator toetst en goedkeurt, hebben geen recht verworven om dergelijke faciliteiten te bezitten, te ontwikkelen, te beheren of te exploiteren, of kunnen die diensten niet tegen redelijke kosten en binnen een redelijke termijn aanbieden;
2° dergelijke faciliteiten zijn nodig voor de netbeheerders om hun verplichtingen na te leven in het kader van een efficiënt, betrouwbaar en veilig beheer van het distributiesysteem, vermeld in titel IV van dit decreet. De faciliteiten worden niet gebruikt om elektriciteit op de elektriciteitsmarkten of op de markten voor lokaal congestiebeheer te kopen of te verkopen;
3° de Vlaamse Nutsregulator heeft de noodzaak van een dergelijke afwijking beoordeeld, heeft de aanbestedingsprocedure, waaronder de voorwaarden van die aanbestedingsprocedure, geëvalueerd en heeft zijn goedkeuring verleend.
De Vlaamse Nutsregulator kan regels of inkoopbepalingen opstellen voor de aanbestedingsprocedure om de billijkheid van de procedure te garanderen.
```

### flemish-energy-decree-2009 p-94fc74ad615e1ffd5babb4de (cited by lk-e9e06266-e622-4a52-b96e-993ac94811d4)

```text
§ 2. De Vlaamse Nutsregulator houdt regelmatig en minstens elke vijf jaar een openbare raadpleging over de bestaande elektriciteitsopslagfaciliteiten van de netbeheerder om de potentiële beschikbaarheid en belangstelling om in dergelijke faciliteiten te investeren, te evalueren. Als uit die openbare raadpleging blijkt dat derde partijen in staat zijn dergelijke installaties op een kosteneffectieve manier te bezitten, te ontwikkelen, te exploiteren of te beheren, ziet de Vlaamse Nutsregulator erop toe dat die activiteiten van de netbeheerders in dit verband binnen achttien maanden worden uitgefaseerd.
De Vlaamse Nutsregulator kan toestaan dat de netbeheerders een redelijke vergoeding ontvangen zodat ze de restwaarde van hun investering in die elektriciteitsopslagfaciliteiten kunnen terugverdienen.
Het eerste en het tweede lid zijn niet van toepassing op volledig geïntegreerde netwerkcomponenten of gedurende de gebruikelijke afschrijvingsperiode van nieuwe elektriciteitsopslagfaciliteiten als het over batterijen gaat waarbij een definitieve investeringsbeslissing vóór 4 juli 2019 is genomen, op voorwaarde dat dergelijke batterijopslagfaciliteiten aan al de volgende voorwaarden voldoen:
1° de batterijopslagfaciliteiten zijn uiterlijk twee jaar na de voormelde investeringsbeslissing met het netwerk verbonden;
2° de batterijopslagfaciliteiten zijn volledig in het distributiesysteem geïntegreerd;
3° de batterijopslagfaciliteiten worden uitsluitend gebruikt om de veiligheid van het netwerk reactief onmiddellijk te herstellen in geval van noodgevallen, als een dergelijke herstelmaatregel onmiddellijk van kracht wordt en wordt beëindigd zodra reguliere redispatching in staat is het probleem op te lossen;
4° de batterijopslagfaciliteiten worden niet gebruikt om elektriciteit te kopen of te verkopen op de elektriciteitsmarkt of de markt voor lokale congestie, met inbegrip van balanceringsmarkten.
```

### flemish-energy-decree-2009 p-ce2a8618d10b490e1e705739 (context by lk-e9e06266-e622-4a52-b96e-993ac94811d4)

```text
§ 3. Paragraaf 1 is niet van toepassing op elektriciteitsopslagfaciliteiten die gebruikt worden in het kader van het energiebeheer van de eigen gebouwen.
```

### flemish-energy-decree-2009 p-dcdfad86575b93c9e208b628 (context by lk-f41ed761-a236-4da5-8acb-6e9ccdd69c52)

```text
Elke beheerder van een elektriciteitslijn, aardgasleiding of net voor distributie van elektriciteit of aardgas dat niet wordt uitgebaat door een door de Vlaamse Nutsregulator aangewezen distributienetbeheerder en dat geen op 1 juli 2011 bestaande directe lijn of directe leiding is, moet zich conformeren aan de bepalingen van dit decreet door, naargelang het geval :
1° het voldoen aan de bepalingen van artikelen 4.7.2 en 4.7.3, als het net een toegelaten privédistributienet betreft, als vermeld in artikel 4.7.1, § 2;
2° de overdracht van het beheer van het distributienet aan de distributienetbeheerder, als het net een niet-toegelaten privédistributienet betreft, binnen redelijke termijn zodra een achterliggende netgebruiker of een leverancier op vraag van en voor rekening van een achterliggende afnemer, zijn rechten wil uitoefenen;
3° het melden als gesloten distributienet overeenkomstig artikel 15.3.5/1 en het voldoen aan de bepalingen van artikelen 4.6.2 tot en met 4.6.9, waarbij de artikelen 4.6.3, 8° tot en met 12°, 4.6.8 en 4.6.9 slechts van toepassing zijn binnen redelijke termijn zodra een achterliggende netgebruiker of een leverancier op vraag van en voor rekening van een achterliggende afnemer zijn rechten wil uitoefenen.
```

### flemish-energy-decree-2009 p-3a4205b9c286a75fcfcc540a (cited by lk-f41ed761-a236-4da5-8acb-6e9ccdd69c52)

```text
Afnemers waarvan de gratis hoeveelheid elektriciteit nog niet werd toegekend voor het leveringsjaar 2015 en de afnemers waarvan de gratis hoeveelheid elektriciteit niet correct is toegekend op hun afrekeningsfactuur hebben nog steeds recht op de toekenning van de gratis hoeveelheid elektriciteit. Dit recht houdt op te bestaan indien de afnemer niet binnen een termijn van twee jaar na de afrekeningsfactuur waarop de gratis hoeveelheid elektriciteit normaal gezien moest toegekend worden, aan zijn leverancier kenbaar heeft gemaakt dat de toegekende gratis hoeveelheid elektriciteit op deze afrekeningsfactuur niet correct of niet toegekend is. In afwijking van artikel 6.1.1, tweede lid, zijn de kosten voor de levering van deze gratis elektriciteit ten laste van alle afnemers.
De Vlaamse Nutsregulator ziet toe op de correcte naleving van deze overgangsbepaling.
```

### flemish-energy-decree-2009 p-c90751201ba1784f477f062a (context by lk-f41ed761-a236-4da5-8acb-6e9ccdd69c52)

```text
Tegen de beslissingen die de Vlaamse Nutsregulator met toepassing van titel IV, hoofdstuk I, afdeling XII, heeft genomen, en die op de dag van de inwerkingtreding van dit artikel niet definitief waren, loopt een nieuwe beroepstermijn van 30 dagen vanaf diezelfde dag.
```

