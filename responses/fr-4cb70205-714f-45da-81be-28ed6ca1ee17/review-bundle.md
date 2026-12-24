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
  "seconds": 12.2,
  "detail": "run by the remote factory executor at 9da5bb62f9ca8654e83c671d2e3c5bf8f92c802e"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.1,
  "detail": "run by the remote factory executor at 9da5bb62f9ca8654e83c671d2e3c5bf8f92c802e"
 }
]
```

## lk-31ed54ca-9be3-4ba7-8c28-18054461fc01

- inputSha256: `88e701ab985c2233a6161f94293efd6b026bc66570a4c78c6092d549852ffc97`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-bd7c3ff4ff669ef829aa4e84 (context), eu-ai-act-regulation-2024-1689/p-44e2d2a9c1eaae77395a4073 (cited), eu-ai-act-regulation-2024-1689/p-85d199b9e2edcdf5c3417dc0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-31ed54ca-9be3-4ba7-8c28-18054461fc01","kind":"obligation","title":"AI Act new conformity assessment after substantial modification","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-44e2d2a9c1eaae77395a4073","quote":"AI-systemen met een hoog risico die reeds aan een conformiteitsbeoordelingsprocedure zijn onderworpen, ondergaan een nieuwe conformiteitsbeoordelingsprocedure telkens wanneer zij substantieel zijn gewijzigd, ongeacht of het gewijzigde systeem bedoeld is om verder te worden gedistribueerd of door de huidige gebruiksverantwoordelijke gebruikt blijft worden."}],"actor":{"text":"Actors responsible for conformity assessment of previously assessed high-risk AI systems.","evidenceIds":["e1"]},"action":{"text":"Perform a new conformity assessment whenever the system is substantially modified, including continued use by the current deployer.","evidenceIds":["e1"]},"conditions":[{"text":"Substantial modification; read with article 43(4) exception for predetermined learning changes.","evidenceIds":["e1"]}],"limitations":["Archived consolidated text of 27 July 2026; verify authentic acts, commencement dates, roles, system classification and linked provisions. No classification of Flie is inferred.","Research proposition reviewed by Fable against the saved texts, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-891cfb40-5a92-49f9-ae0c-000000000010

- inputSha256: `056f73e7c6fb92e560d1a5533478f82ca9a0457bd7d7956f97701a30257d81d7`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-4165880951fa00a7df63522f (context), eu-construction-products-regulation-2024-3110/p-5236589dc87ccf647c690b31 (cited), eu-construction-products-regulation-2024-3110/p-0feb32dcce5dee00c22c0c53 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-891cfb40-5a92-49f9-ae0c-000000000010","kind":"reference","title":"CPR Annex IV 2.4: safe-use information","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-5236589dc87ccf647c690b31","quote":"aanwijzingen inzake de door de gebruiker te nemen beschermingsmaatregelen, waaronder, indien passend, de persoonlijke-beschermingsuitrusting waarin moet worden voorzien;"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-5236589dc87ccf647c690b31","quote":"aanwijzingen voor een veilig gebruik van het product, met inbegrip van de beschermingsmaatregelen die bij het gebruik ervan moeten worden getroffen;"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-5236589dc87ccf647c690b31","quote":"informatie over wat er moet worden gedaan in geval van productgebreken of ongevallen tijdens het gebruik ervan."}],"actor":{"text":"Manufacturer preparing product information","evidenceIds":["e1","e2","e3"]},"action":{"text":"Include user protective measures, appropriate personal protective equipment where applicable, safe-use instructions and actions in case of product defects or accidents during use.","evidenceIds":["e1","e2","e3"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Annexes I, IV, V and VI are not Article 96 despite inherited navigation labels. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-a04364a2-b974-4cea-bb55-3d9d1128e961

- inputSha256: `4e2080fc2933166bf5d3917cbf23655a98d5f7d90dfb1609d58a5f585e315620`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-b7b42960d84f0e265c4c0031 (context), eu-construction-products-regulation-2024-3110/p-d280928a2a8c580ab0ff56da (cited), eu-construction-products-regulation-2024-3110/p-6c6e992fbe69df93d9286223 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a04364a2-b974-4cea-bb55-3d9d1128e961","kind":"definition","title":"CPR Article 3(1): construction product","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d280928a2a8c580ab0ff56da","quote":"“bouwproduct”: elk gevormd of vormloos fysiek item — met inbegrip van 3D-geprinte producten — dat of een kit die in de handel wordt gebracht, onder meer door levering op de bouwplaats, om blijvend te worden verwerkt in bouwwerken of delen daarvan, met uitzondering van items die eerst in een kit of ander bouwproduct moeten worden geïntegreerd voordat zij blijvend in bouwwerken worden verwerkt;"}],"actor":{"text":"Regulatory applicability assessor","evidenceIds":["e1"]},"action":{"text":"Identify construction products as formed or unformed physical items or kits placed on the market, including by supply to a construction site, for permanent incorporation in construction works. Include 3D-printed products.","evidenceIds":["e1"]},"exceptions":[{"text":"Items that first have to be integrated into a kit or other construction product before permanent incorporation are excluded from this definition; assess Article 2 separately.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-b9cbda1ceed651839f59458d4f602379. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-a67c4e92-c48a-49e1-8d72-b7c1a6e20005

- inputSha256: `8123b01bc148af98abf479debba76a324f7a0e7b2a4b3ff0d35f487551987018`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (context), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a67c4e92-c48a-49e1-8d72-b7c1a6e20005","kind":"obligation","title":"CRA integrity and corruption reporting","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Op basis van de in artikel 13, lid 2, bedoelde beoordeling van cyberbeveiligingsrisico’s en indien van toepassing, moeten producten met digitale elementen:"},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"de integriteit van opgeslagen, verzonden of anderszins verwerkte gegevens, persoonsgegevens of andere gegevens, commando’s, programma’s en configuraties beschermen tegen manipulatie of wijziging die niet door de gebruiker is toegestaan, en melding maken van beschadiging;"}],"actor":{"text":"Manufacturer of covered digital product","evidenceIds":["e1","e2"]},"action":{"text":"Protect stored, transmitted or otherwise processed data, commands, programs and configurations against unauthorised manipulation or modification and report corruption.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Based on Article 13(2) risk assessment and where applicable.","evidenceIds":["e1","e2"]}],"limitations":["Verify product scope, operator role, Article 71 application dates and transitional provisions. Annex I Part I point 2 requirements depend on Article 13(2) risk assessment and applicability.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771

- inputSha256: `979190829b899f20fce08a0bd31af96d10f0fabc767bd3b189f2559cc843a045`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-7525164ddf25a8189a7df9b1 (cited), eu-construction-products-regulation-305-2011/p-82682cb35a04b6fa866b93c5 (cited), eu-construction-products-regulation-305-2011/p-fcba70975d1bbe4067e5d859 (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (cited), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (context), eu-construction-products-regulation-305-2011/p-f75f403bf8766fdac31b6d2a (context), eu-32026d0284-nl-original/p-4caf5d6600b0e7fe0009b0bb (cited), eu-32026d0284-nl-original/p-7bab6a0adf3ffd3dd9588eeb (context), eu-32026d0284-nl-original/p-0bbd34437fd40b6eaf4159d9 (context), eu-32026d0284-nl-original/p-75c638d60c421fae3afddfe9 (cited), eu-32026d0284-nl-original/p-b48186828c2f845fabb0e62a (cited), eu-32026d0284-nl-original/p-d8c1b14ed5c0312d77b8fdb6 (cited), eu-32026d0284-nl-original/p-9ac1d4dbf47abcc1e3ac5dcf (cited), eu-construction-products-regulation-2024-3110/p-9e93fdff5ab50b23d24ec7d7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771","kind":"obligation","title":"Regulation 305/2011, Article 17(5): from the end of the coexistence period the harmonised standard is the only means of drawing up a declaration of performance for a product it covers","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-82682cb35a04b6fa866b93c5","quote":"Onverminderd de artikelen 36 tot en met 38, is vanaf de einddatum van de co-existentieperiode de geharmoniseerde norm de enige wijze voor het opstellen van een prestatieverklaring voor een bouwproduct dat onder deze norm valt."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen."},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken."},{"id":"e4","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-7525164ddf25a8189a7df9b1","quote":"Voor elke geharmoniseerde norm in de lijst wordt het volgende vermeld:"},{"id":"e5","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-82682cb35a04b6fa866b93c5","quote":"einddatum van de co-existentieperiode."},{"id":"e6","sourceId":"eu-32026d0284-nl-original","passageId":"p-4caf5d6600b0e7fe0009b0bb","quote":"9.2.2026"},{"id":"e7","sourceId":"eu-32026d0284-nl-original","passageId":"p-75c638d60c421fae3afddfe9","quote":"Bijlage I bij Uitvoeringsbesluit (EU) 2019/451 wordt gewijzigd overeenkomstig de bijlage bij dit besluit."},{"id":"e8","sourceId":"eu-32026d0284-nl-original","passageId":"p-b48186828c2f845fabb0e62a","quote":"Dit besluit treedt in werking op de dag van de bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e9","sourceId":"eu-32026d0284-nl-original","passageId":"p-d8c1b14ed5c0312d77b8fdb6","quote":"“13.\nEN 1-2:2025\nHuishoudelijke branders op vloeibare brandstof — Deel 2: Met olie gestookte ovens met verdampingsbranders en schoorsteenaansluiting\nEN 1:1998\nMet olie gestookte kachels met verdampingsbranders en schoorsteenaansluiting\nEN 1:1998/A1:2007\n9.2.2026\n9.2.2027"},{"id":"e10","sourceId":"eu-32026d0284-nl-original","passageId":"p-9ac1d4dbf47abcc1e3ac5dcf","quote":"17.\nEN 17235:2024\nVaste verankeringsvoorzieningen en veiligheidshaken\n9.2.2026\n9.8.2027”"},{"id":"e11","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b00b697c73e5c88ab1c28501","quote":"Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040."}],"actor":{"text":"Manufacturer drawing up a declaration of performance for a construction product covered by the harmonised standard","evidenceIds":["e1"]},"action":{"text":"Must use the harmonised standard: from the end date of its coexistence period it is the only means of drawing up a declaration of performance for a product covered by it.","evidenceIds":["e1"]},"conditions":[{"text":"The product is covered by the harmonised standard.","evidenceIds":["e1"]},{"text":"The product is covered by a harmonised standard whose reference is in the list published under Article 17(5) of Regulation (EU) No 305/2011 and that was in force on 8 January 2026, as long as that standard has not been withdrawn. The articles of Regulation 305/2011 that remain, including Article 17, no longer apply to products outside the legacy regime of Regulation (EU) 2024/3110, Article 95(3), (4) and (8).","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"The rule is without prejudice to Articles 36 to 38: use of appropriate technical documentation, simplified procedures for micro-enterprises and other simplified procedures. Their own conditions are not worked out here.","evidenceIds":["e1"]}],"timing":[{"text":"From the end date of the coexistence period, which the Commission publishes for each standard in the list in the Official Journal (Article 17(5)(c)).","evidenceIds":["e1","e4","e5"]},{"text":"Example of published dates: Implementing Decision (EU) 2026/284, in force on the day of its publication (9 February 2026), added EN 1-2:2025 with a coexistence period from 9 February 2026 to 9 February 2027 and EN 17235:2024 (permanent anchor devices and safety hooks) with a period from 9 February 2026 to 9 August 2027.","evidenceIds":["e6","e7","e8","e9","e10"]},{"text":"Article 17 is among the provisions of Regulation (EU) No 305/2011 that were kept when the rest was repealed from 8 January 2026; it is repealed from 8 January 2040 (Regulation (EU) 2024/3110, Article 94).","evidenceIds":["e11"]}],"limitations":["UNKNOWN: which products are still in the legacy regime. The Article 17(5) list is only partly archived: Implementing Decision (EU) 2019/451 as published (annex entries 1 to 6 and Annex II) and Implementing Decision (EU) 2026/284 (entries 13 to 17). The main list (OJ C 92 of 9 March 2018, p. 139) and entries 7 to 12 are not archived.","Implementing Decision (EU) 2026/284 added entries 13 to 17 to the Article 17(5) list with effect from 9 February 2026, after the date of 8 January 2026 in Article 95(3). The archived texts do not say how products covered only by those later entries fit the wording of Article 95(3) and (8): UNKNOWN.","For products governed by Regulation (EU) 2024/3110 that Regulation has its own rules, which are not covered here. When they start to apply to a product family depends on implementing acts (Article 95(9)); that was not established for any family.","The start and end dates differ per standard. They must be read in the Article 17(5) list; only the entries named above are archived. In the archived Dutch text of Decision 2019/451 several dates are unfilled placeholders (\"xx.yy.2019\").","During the coexistence period the harmonised standard may be used but is not yet the only means: see lk-86b9c0c1-beec-4bcb-b2bb-c456aef122e1.","Regulation 305/2011 was read in the archived Dutch consolidation dated 29 May 2026, which has no legal force of its own; the English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c86f2a19-e4b7-4a2d-9f31-c1b8d7a20001","evidenceIds":["e1"],"note":"Exclusive method from the end of the coexistence period, split from the composite record."}]}
```

## lk-f25df2d9-184d-4c60-99cc-33d4239b8a81

- inputSha256: `0d4415606296cdca1898d7f9de12e9fe94d107ae1a3edbf22b5bc0c59d70a524`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-7bcb613fb53ea509d4aa879b (context), eu-reach-regulation-1907-2006/p-f39ceeea96378d640f295354 (cited), eu-reach-regulation-1907-2006/p-3fedf88ea9421417e85d8bb9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f25df2d9-184d-4c60-99cc-33d4239b8a81","kind":"obligation","title":"REACH Annex II 10.6 — hazardous decomposition products","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f39ceeea96378d640f295354","quote":"Vermeld bekende en redelijkerwijs te verwachten gevaarlijke ontledingsproducten die bij gebruik, opslag, lozing en verhitting worden geproduceerd. Gevaarlijke verbrandingsproducten moeten worden opgenomen in rubriek 5 van het veiligheidsinformatieblad."}],"actor":{"text":"Supplier compiling a safety data sheet under REACH Annex II.","evidenceIds":["e1"]},"action":{"text":"State known and reasonably foreseeable hazardous decomposition products arising during use, storage, release and heating; include hazardous combustion products in section 5.","evidenceIds":["e1"]},"limitations":["Document-content requirement; does not establish a product-specific decomposition or fire hazard.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-ai-act-regulation-2024-1689 p-bd7c3ff4ff669ef829aa4e84 (context by lk-31ed54ca-9be3-4ba7-8c28-18054461fc01)

```text
Artikel 43
Conformiteitsbeoordeling
1.
Voor in punt 1 van bijlage III opgesomde AI-systemen met een hoog risico kiest de aanbieder, wanneer de aanbieder bij het aantonen van de overeenstemming met de in afdeling 2 beschreven voorschriften van een AI-systeem met een hoog risico geharmoniseerde normen als bedoeld in artikel 40 of in voorkomend geval gemeenschappelijke specificaties als bedoeld in artikel 41 heeft toegepast, een van de volgende conformiteitsbeoordelingsprocedures op basis van:
a)
de in bijlage VI bedoelde interne controle, of
b)
de beoordeling van het systeem voor kwaliteitsbeheer en de beoordeling van de technische documentatie, met betrokkenheid van een aangemelde instantie, als bedoeld in bijlage VII.
Bij het aantonen van de overeenstemming met de in afdeling 2 beschreven voorschriften van een AI-systeem met een hoog risico volgt de aanbieder de conformiteitsbeoordelingsprocedure van bijlage VII indien:
a)
er geen geharmoniseerde normen als bedoeld in artikel 40 bestaan en er geen gemeenschappelijke specificaties als bedoeld in artikel 41 voorhanden zijn;
b)
de aanbieder de geharmoniseerde norm niet of slechts gedeeltelijk heeft toegepast;
c)
de in punt a) bedoelde gemeenschappelijke specificaties bestaan, maar de aanbieder deze niet heeft toegepast;
d)
een of meer van de in punt a) bedoelde geharmoniseerde normen met beperkingen zijn bekendgemaakt, en alleen met betrekking tot het deel van de norm waarvoor de beperkingen gelden.
Ten behoeve van de in bijlage VII bedoelde conformiteitsbeoordelingsprocedure kan de aanbieder om het even welke aangemelde instantie kiezen. Wanneer het AI-systeem met een hoog risico echter is bedoeld om door rechtshandhavingsinstanties, immigratie- of asielautoriteiten of door instellingen, organen of instanties van de Unie in gebruik te worden gesteld, treedt de markttoezichtautoriteit als bedoeld in artikel 74, lid 8 of lid 9, naargelang van toepassing, als aangemelde instantie op.
2.
Voor AI-systemen met een hoog risico als bedoeld in de punten 2 tot en met 8 van bijlage III volgen aanbieders de in bijlage VI bedoelde conformiteitsbeoordelingsprocedure op basis van interne controle, waarvoor de betrokkenheid van een aangemelde instantie niet nodig is.
```

### eu-ai-act-regulation-2024-1689 p-44e2d2a9c1eaae77395a4073 (cited by lk-31ed54ca-9be3-4ba7-8c28-18054461fc01)

```text
▼M1
3.
Voor AI-systemen met een hoog risico die onder de in bijlage I, afdeling A, vermelde harmonisatiewetgeving van de Unie vallen, volgt de aanbieder van het systeem de relevante conformiteitsbeoordelingsprocedure zoals vereist volgens de relevante harmonisatiewetgeving van de Unie. De in afdeling 2 van dit hoofdstuk vastgestelde voorschriften zijn van toepassing op die AI-systemen met een hoog risico en maken deel uit van die beoordeling. Een beoordeling van het in artikel 17 bedoelde kwaliteitsbeheersysteem wordt eveneens uitgevoerd, en de punten 3, 4.3, 4.4 en 4.5, punt 4.6, vijfde alinea, en punt 5 van bijlage VII zijn van toepassing.
Ten behoeve van die conformiteitsbeoordeling hebben aangemelde instanties die uit hoofde van de in bijlage I, afdeling A, vermelde harmonisatiewetgeving van de Unie zijn aangemeld, de bevoegdheid om de conformiteit van de AI-systemen met een hoog risico te beoordelen aan de hand van de in afdeling 2 van dit hoofdstuk vastgestelde voorschriften, mits de overeenstemming van die aangemelde instanties met de in artikel 31, leden 4, 5, 10 en 11, vastgestelde voorschriften is beoordeeld in de context van de aanmeldingsprocedure volgens de relevante harmonisatiewetgeving van de Unie, hetgeen blijkt uit de beoordeling als onderdeel van de bestaande aanmelding. Onverminderd artikel 28 dienen dergelijke aangemelde instanties die uit hoofde van de in bijlage I, afdeling A, vermelde harmonisatiewetgeving van de Unie zijn aangemeld, uiterlijk op 28 januari 2028 overeenkomstig afdeling 4 van dit hoofdstuk een aanvraag om aanmelding in.
Wanneer de in bijlage I, afdeling A, vermelde harmonisatiewetgeving van de Unie de productfabrikant de mogelijkheid biedt zich te baseren op een conformiteitsbeoordeling waarbij geen derde partij betrokken is, mits die fabrikant geharmoniseerde normen heeft toegepast om de naleving van alle relevante voorschriften te waarborgen, kan die fabrikant alleen van die mogelijkheid gebruikmaken als hij ook geharmoniseerde normen of, in voorkomend geval, gemeenschappelijke specificaties als bedoeld in artikel 41 heeft toegepast voor alle in afdeling 2 van dit hoofdstuk vastgestelde voorschriften. De classificatie van een product als AI-systeem met een hoog risico overeenkomstig artikel 6, lid 1, heeft geen invloed op de keuze van de conformiteitsbeoordelingsprocedure die ter beschikking wordt gesteld aan fabrikanten van producten die vallen onder in bijlage I, afdeling A, vermelde harmonisatiewetgeving van de Unie, met inbegrip van, in voorkomend geval, de mogelijkheid om gebruik te maken van geharmoniseerde normen. De fabrikanten van dergelijke producten zijn niet verplicht te kiezen voor een conformiteitsbeoordelingsprocedure die een conformiteitsbeoordeling door derden omvat uitsluitend omdat het product een AI-systeem met een hoog risico als veiligheidscomponent bevat, als dit niet vereist is door de in bijlage I, afdeling A, vermelde harmonisatiewetgeving van de Unie.
Voor AI-systemen met een hoog risico die zowel onder de in bijlage I, afdeling A, vermelde harmonisatiewetgeving van de Unie vallen, als onder één van de in bijlage III genoemde categorieën, volgt de aanbieder van dat systeem de relevante conformiteitsbeoordelingsprocedure zoals vereist uit hoofde van de relevante in bijlage I, afdeling A, vermelde harmonisatiewetgeving van de Unie.
▼B
4.
AI-systemen met een hoog risico die reeds aan een conformiteitsbeoordelingsprocedure zijn onderworpen, ondergaan een nieuwe conformiteitsbeoordelingsprocedure telkens wanneer zij substantieel zijn gewijzigd, ongeacht of het gewijzigde systeem bedoeld is om verder te worden gedistribueerd of door de huidige gebruiksverantwoordelijke gebruikt blijft worden.
Voor AI-systemen met een hoog risico die doorgaan met leren na in de handel te zijn gebracht of in gebruik te zijn gesteld, vormen veranderingen van het AI-systeem met een hoog risico en de prestaties ervan die op het moment van de eerste conformiteitsbeoordeling vooraf door de aanbieder zijn bepaald en deel uitmaken van de informatie in de in punt 2, f), van bijlage IV bedoelde technische documentatie, geen substantiële wijziging.
5.
De Commissie is bevoegd overeenkomstig artikel 97 gedelegeerde handelingen vast te stellen om bijlagen VI en VII te wijzigen teneinde hen te actualiseren in het licht van technologische vooruitgang.
6.
De Commissie is bevoegd overeenkomstig artikel 97 gedelegeerde handelingen vast te stellen om de leden 1 en 2 te wijzigen, teneinde AI-systemen met een hoog risico als bedoeld in de punten 2 tot en met 8 van bijlage III te onderwerpen aan de conformiteitsbeoordelingsprocedure als bedoeld in bijlage VII of delen daarvan. De Commissie stelt zulke gedelegeerde handelingen vast rekening houdend met de doeltreffendheid van de conformiteitsbeoordelingsprocedure op basis van interne controle als bedoeld in bijlage VI bij het voorkomen of minimaliseren van de risico’s voor de gezondheid en veiligheid en de bescherming van grondrechten die zulke systemen inhouden alsook met de beschikbaarheid van voldoende capaciteit en personeel onder aangemelde instanties.
```

### eu-ai-act-regulation-2024-1689 p-85d199b9e2edcdf5c3417dc0 (context by lk-31ed54ca-9be3-4ba7-8c28-18054461fc01)

```text
Artikel 44
Certificaten
1.
Door aangemelde instanties overeenkomstig bijlage VII afgegeven certificaten worden opgesteld in een taal die de desbetreffende autoriteiten in de lidstaat waar de aangemelde instantie is gevestigd, gemakkelijk kunnen begrijpen.
2.
Certificaten zijn geldig gedurende de daarin aangegeven periode, die niet meer dan vijf jaar mag bedragen voor AI-systemen die onder bijlage I vallen, en niet meer dan vier jaar voor AI-systemen die onder bijlage III vallen. Op verzoek van de aanbieder kan de geldigheidsduur van een certificaat op grond van een herbeoordeling volgens de toepasselijke conformiteitsbeoordelingsprocedures worden verlengd met bijkomende perioden, die elk niet meer dan vijf jaar mogen bedragen voor AI-systemen die onder bijlage I vallen en niet meer dan vier jaar voor AI-systemen die onder bijlage III vallen. Aanvullingen op een certificaat blijven geldig zolang het certificaat dat zij aanvullen geldig blijft.
3.
Indien een aangemelde instantie vaststelt dat een AI-systeem niet meer aan de in afdeling 2 beschreven voorschriften voldoet, gaat zij, rekening houdend met het evenredigheidsbeginsel, over tot schorsing of intrekking van het afgegeven certificaat of legt zij beperkingen op, tenzij de aanbieder van het systeem, met het oog op de naleving van deze voorschriften, binnen een door de aangemelde instantie vastgestelde passende termijn adequate corrigerende actie onderneemt. De aangemelde instantie geeft de redenen voor haar besluit op.
Er wordt voorzien in een beroepsprocedure tegen besluiten van de aangemelde instanties, ook inzake afgegeven conformiteitscertificaten.
```

### eu-construction-products-regulation-2024-3110 p-4165880951fa00a7df63522f (context by lk-891cfb40-5a92-49f9-ae0c-000000000010)

```text
2.1.
Veiligheid tijdens het vervoer, de installatie, de de-installatie, het onderhoud, de ontmanteling en de sloop:
a)
de potentiële risico’s die het product en elk redelijkerwijs voorzienbaar verkeerd gebruik ervan met zich meebrengen;
b)
aanwijzingen voor de montage, installatie en aansluiting, inclusief tekeningen, diagrammen en, indien relevant, de wijze van bevestiging aan andere producten en delen van bouwwerken;
c)
aanwijzingen voor veilige bediening en veilig onderhoud, met inbegrip van de beschermingsmaatregelen die tijdens die handelingen moeten worden getroffen;
d)
indien nodig, aanwijzingen voor de opleiding van de installateurs of gebruikers;
e)
informatie over wat er moet worden gedaan in geval van productgebreken of ongevallen.
2.2.
Compatibiliteit en integratie in systemen of kits:
a)
de compatibiliteit met andere materialen of producten, ongeacht of die onder deze verordening vallen;
b)
de elektrische en elektromagnetische compatibiliteit;
c)
de compatibiliteit van de software;
```

### eu-construction-products-regulation-2024-3110 p-5236589dc87ccf647c690b31 (cited by lk-891cfb40-5a92-49f9-ae0c-000000000010)

```text
d)
de integratie in systemen of kits.
2.3.
Onderhoudsbehoeften met het oog op het behoud van de prestaties van het product gedurende de levensduur ervan:
a)
een beschrijving van de afstellings- en onderhoudswerkzaamheden die de gebruikers moeten verrichten, alsook de in acht te nemen preventieve onderhoudsmaatregelen;
b)
het type en de frequentie van de inspecties en onderhoudswerkzaamheden die om veiligheids- en duurzaamheidsredenen vereist zijn en, waar nodig, de onderdelen die aan slijtage onderhevig zijn en de criteria voor de vervanging ervan;
c)
informatie over wat er moet worden gedaan in geval van productgebreken of ongevallen.
2.4.
Veiligheid tijdens het gebruik:
a)
aanwijzingen inzake de door de gebruiker te nemen beschermingsmaatregelen, waaronder, indien passend, de persoonlijke-beschermingsuitrusting waarin moet worden voorzien;
b)
aanwijzingen voor een veilig gebruik van het product, met inbegrip van de beschermingsmaatregelen die bij het gebruik ervan moeten worden getroffen;
c)
informatie over wat er moet worden gedaan in geval van productgebreken of ongevallen tijdens het gebruik ervan.
2.5.
Opleiding en andere vereisten waaraan noodzakelijkerwijs moet worden voldaan voor een veilig gebruik.
```

### eu-construction-products-regulation-2024-3110 p-0feb32dcce5dee00c22c0c53 (context by lk-891cfb40-5a92-49f9-ae0c-000000000010)

```text
2.6.
Risicobeperkingsmogelijkheden die verder gaan dan de punten 2.1 tot en met 2.5.
2.7.
Aanbevelingen voor:
a)
de reparatie van een product;
b)
de de-installatie van een product;
c)
het hergebruik van een product;
d)
de herproductie van een product;
e)
de recycling van een product;
f)
het veilig storten van een product.
2.8.
Indien toepasselijk, informatie over de prestaties van het product, gemeten aan de hand van de “gevolgen voor de klimaatverandering — totaal”, zoals bedoeld in bijlage II, punt a), en “toxiciteit voor de mens, kanker”, zoals bedoeld in bijlage II, punt q).
3.
De over de in punt 2 genoemde elementen verstrekte informatie volstaat, zowel kwantitatief als kwalitatief, om ervoor te zorgen dat potentiële kopers met kennis van zaken beslissingen kunnen nemen alvorens tot aankoop over te gaan, en omvat onder meer informatie over de benodigde hoeveelheid, de installatie, het gebruik, het onderhoud, de demontage, het hergebruik en de recycling van het desbetreffende product. De informatie kan alle tekeningen, diagrammen, beschrijvingen en toelichtingen bevatten die nodig zijn om de informatie te begrijpen.
```

### eu-construction-products-regulation-2024-3110 p-b7b42960d84f0e265c4c0031 (context by lk-a04364a2-b974-4cea-bb55-3d9d1128e961)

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

### eu-construction-products-regulation-2024-3110 p-d280928a2a8c580ab0ff56da (cited by lk-a04364a2-b974-4cea-bb55-3d9d1128e961)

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

### eu-construction-products-regulation-2024-3110 p-6c6e992fbe69df93d9286223 (context by lk-a04364a2-b974-4cea-bb55-3d9d1128e961)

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

### eu-cyber-resilience-act-2024-2847 p-3ea3848bfd46c583fe14ae28 (context by lk-a67c4e92-c48a-49e1-8d72-b7c1a6e20005)

```text
Artikel 71
Inwerkingtreding en toepassing
1.
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
2.
Deze verordening is van toepassing met ingang van 11 december 2027.
```

### eu-cyber-resilience-act-2024-2847 p-90b34054b794b3e4673b4c87 (cited by lk-a67c4e92-c48a-49e1-8d72-b7c1a6e20005)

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

### eu-cyber-resilience-act-2024-2847 p-ce4a6f566c1dcc4e210af04e (context by lk-a67c4e92-c48a-49e1-8d72-b7c1a6e20005)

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

### eu-construction-products-regulation-305-2011 p-7525164ddf25a8189a7df9b1 (cited by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
Artikel 17
Geharmoniseerde normen
1.
Geharmoniseerde normen worden vastgesteld door de in bijlage I bij Richtlijn 98/34/EG genoemde Europese normalisatie-instellingen, op grond van verzoeken (hierna „mandaten” genoemd) die de Commissie overeenkomstig artikel 6 van die richtlijn afgeeft, na raadpleging van het permanent comité voor de bouw bedoeld in artikel 64 van deze verordening (hierna „permanent comité voor de bouw” genoemd).
2.
Indien belanghebbenden betrokken zijn bij de ontwikkeling van geharmoniseerde normen in overeenstemming met dit artikel, moeten de Europese normalisatie-instellingen ervoor zorgen dat de verschillende categorieën belanghebbenden in alle stadia op een eerlijke en evenwichtige manier vertegenwoordigd zijn.
3.
Geharmoniseerde normen voorzien in de methoden en criteria om de prestaties van bouwproducten met betrekking tot hun essentiële kenmerken te beoordelen.
Indien zulks in het desbetreffende mandaat is bepaald, wordt in een geharmoniseerde norm het beoogd gebruik vermeld van de producten die eronder vallen.
Geharmoniseerde normen voorzien in voorkomend geval in minder belastende methoden dan de tests om de prestaties van bouwproducten met betrekking tot hun essentiële kenmerken te beoordelen, zonder dat daarbij de nauwkeurigheid, betrouwbaarheid en bestendigheid van de testresultaten in het gedrang komen.
4.
De Europese normalisatie-instellingen leggen in geharmoniseerde normen de toepasselijke productiecontrole in de fabriek vast, rekening houdend met de specifieke omstandigheden van het fabricageproces van het betrokken bouwproduct.
De geharmoniseerde norm omvat de technische details die nodig zijn voor de toepassing van het systeem voor de beoordeling en verificatie van de prestatiebestendigheid.
5.
De Commissie beoordeelt de conformiteit van de door de Europese normalisatie-instellingen vastgestelde geharmoniseerde normen met de betrokken mandaten.
De Commissie maakt in het Publicatieblad van de Europese Unie de lijst bekend met de referentienummers van de geharmoniseerde normen die conform de betrokken mandaten zijn.
Voor elke geharmoniseerde norm in de lijst wordt het volgende vermeld:
a)
in voorkomend geval, referentienummers van achterhaalde geharmoniseerde technische specificaties;
b)
```

### eu-construction-products-regulation-305-2011 p-82682cb35a04b6fa866b93c5 (cited by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
begindatum van de co-existentieperiode;
c)
einddatum van de co-existentieperiode.
De Commissie maakt alle bijwerkingen van die lijst bekend.
Vanaf de begindatum van de co-existentieperiode kan een geharmoniseerde norm worden gebruikt voor het opstellen van een prestatieverklaring voor een bouwproduct dat onder deze norm valt. Nationale normalisatie-instellingen zijn verplicht de geharmoniseerde normen om te zetten overeenkomstig Richtlijn 98/34/EG.
Onverminderd de artikelen 36 tot en met 38, is vanaf de einddatum van de co-existentieperiode de geharmoniseerde norm de enige wijze voor het opstellen van een prestatieverklaring voor een bouwproduct dat onder deze norm valt.
Na afloop van de co-existentieperiode worden met elkaar strijdige nationale normen ingetrokken en beëindigen de lidstaten de geldigheid van alle met elkaar strijdige nationale bepalingen.
```

### eu-construction-products-regulation-305-2011 p-fcba70975d1bbe4067e5d859 (context by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
Artikel 18
Formeel bezwaar tegen geharmoniseerde normen
1.
Indien een lidstaat of de Commissie van mening is dat een geharmoniseerde norm niet geheel voldoet aan de in het desbetreffende mandaat beschreven eisen, legt de betrokken lidstaat of de Commissie, na raadpleging van het permanent comité voor de bouw, de aangelegenheid met vermelding van argumenten voor aan het bij artikel 5 van Richtlijn 98/34/EG ingestelde comité. Dat comité brengt na overleg met de betrokken Europese normalisatie-instellingen onverwijld advies uit.
2.
Op basis van het advies van het bij artikel 5 van Richtlijn 98/34/EG ingestelde comité beslist de Commissie of zij de referentienummers van de betrokken geharmoniseerde norm in het Publicatieblad van de Europese Unie bekendmaakt, niet bekendmaakt, met beperkingen bekendmaakt, handhaaft, met beperkingen handhaaft of intrekt.
3.
De Commissie brengt de betrokken Europese normalisatie-instelling op de hoogte van haar beslissing en verzoekt zo nodig om herziening van de geharmoniseerde norm in kwestie.
▼M6 —————
▼B
```

### eu-construction-products-regulation-2024-3110 p-b00b697c73e5c88ab1c28501 (cited by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
Artikel 94
Intrekking
Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040.
Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar deze verordening en worden gelezen volgens de in bijlage XI bij deze verordening opgenomen concordantietabel.
```

### eu-construction-products-regulation-2024-3110 p-a0e7fd422e46bd34110ee851 (cited by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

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

### eu-construction-products-regulation-2024-3110 p-d092721a41fab0b38bc03787 (context by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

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

### eu-construction-products-regulation-305-2011 p-f75f403bf8766fdac31b6d2a (context by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
Artikel 16
Identificatie van marktdeelnemers
Gedurende de in artikel 11, lid 2, bedoelde termijn delen marktdeelnemers markttoezichtautoriteiten op verzoek het volgende mee:
a)
welke marktdeelnemer hun een product heeft verstrekt;
b)
aan welke marktdeelnemer zij een product hebben verstrekt.
HOOFDSTUK IV
GEHARMONISEERDE TECHNISCHE SPECIFICATIES
```

### eu-32026d0284-nl-original p-4caf5d6600b0e7fe0009b0bb (cited by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
Publicatieblad
van de Europese Unie
NL
L-serie
2026/284
9.2.2026
UITVOERINGSBESLUIT (EU) 2026/284 VAN DE COMMISSIE
van 6 februari 2026
tot wijziging van Uitvoeringsbesluit (EU) 2019/451 inzake de geharmoniseerde normen voor bouwproducten die zijn opgesteld ter ondersteuning van Verordening (EU) nr. 305/2011 van het Europees Parlement en de Raad
(Voor de EER relevante tekst)
DE EUROPESE COMMISSIE,
Gezien het Verdrag betreffende de werking van de Europese Unie,
Gezien Verordening (EU) nr. 305/2011 van het Europees Parlement en de Raad van 9 maart 2011 tot vaststelling van geharmoniseerde voorwaarden voor het verhandelen van bouwproducten en tot intrekking van Richtlijn 89/106/EEG van de Raad (1), en met name artikel 17, lid 5,
Overwegende hetgeen volgt:
(1)
Overeenkomstig Verordening (EU) nr. 305/2011 moeten fabrikanten de methoden en criteria van de geharmoniseerde normen waarvan de referentienummers zijn bekendgemaakt in het Publicatieblad van de Europese Unie, gebruiken om de prestaties van de onder die normen vallende bouwproducten met betrekking tot hun essentiële kenmerken te beoordelen.
(2)
De Commissie heeft het Europees Comité voor Normalisatie (CEN) bij Uitvoeringsbesluit C(2021) 5359 van de Commissie (2), zoals gewijzigd bij Uitvoeringsbesluit C(2025) 455 van de Commissie (3), verzocht om geharmoniseerde normen ter ondersteuning van Verordening (EU) nr. 305/2011 met betrekking tot voorzieningen voor ruimteverwarming op te stellen en te herzien.
(3)
Op basis van het verzoek in Uitvoeringsbesluit C(2021) 5359, zoals gewijzigd bij Uitvoeringsbesluit C(2025) 455, heeft het CEN de volgende geharmoniseerde normen herzien: EN 1:1998/A1:2007 en EN 1:1998 — Met olie gestookte ovens met verdampingsbranders; EN 15250:2007 — Accumulerende toestellen gestookt met vaste brandstof — Eisen en beproevingsmethoden; en EN 15821:2010 — Met houtblokken gestookte saunakachels — Eisen en beproevingsmethoden. De referentienummers van die normen worden bekendgemaakt in de C-reeks van het Publicatieblad van de Europese Unie (4).
```

### eu-32026d0284-nl-original p-7bab6a0adf3ffd3dd9588eeb (context by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
(4)
De herziening van die normen heeft geleid tot de vaststelling van de herziene geharmoniseerde normen EN 1-2:2025 — Huishoudelijke branders op vloeibare brandstof — Deel 2: Met olie gestookte ovens met verdampingsbranders en schoorsteenaansluiting; EN 16510-2-5:2025 — Huishoudelijke verbrandingstoestellen voor vaste brandstoffen — Deel 2-5: Apparaten met langzame warmteafgifte; en EN 16510-2-10:2025 — Huishoudelijke verbrandingstoestellen voor vaste brandstoffen — Deel 2-10: Meervoudige saunakachels gestookt met natuurhoutblokken.
(5)
Op basis van het verzoek in Uitvoeringsbesluit C(2021) 5359, zoals gewijzigd bij Uitvoeringsbesluit C(2025) 455, heeft het CEN nieuwe geharmoniseerde norm EN 16510-2-7:2025 — Huishoudelijke verbrandingstoestellen voor vaste brandstoffen — Deel 2-7: Toestellen die gecombineerd met houtblokken en pellets worden gestookt, vastgesteld.
(6)
De Commissie is nagegaan of de drie herziene geharmoniseerde normen en de nieuwe door het CEN vastgestelde geharmoniseerde norm beantwoorden aan het in Uitvoeringsbesluit C(2021) 5359 geformuleerde verzoek en aan Verordening (EU) nr. 305/2011.
(7)
De drie herziene geharmoniseerde normen en de nieuwe door het CEN vastgestelde geharmoniseerde norm zijn in overeenstemming met Uitvoeringsbesluit C(2021) 5359, zoals gewijzigd bij Uitvoeringsbesluit C(2025) 455, en met Verordening (EU) nr. 305/2011. Daarom moeten de referentienummers van die normen worden bekendgemaakt in het Publicatieblad van de Europese Unie.
(8)
Aangezien Huishoudelijke verbrandingstoestellen voor vaste brandstoffen — Toestellen die gecombineerd met houtblokken en pellets worden gestookt onder het toepassingsgebied van twee normen vallen, EN 13240:2001 — Met vaste brandstof gestookte ruimteverwarmingen — Eisen en beproevingsmethoden (met inbegrip van de wijzigingen daarvan) en EN 14785:2006 — Huishoudelijke ruimteverwarmingstoestellen gestookt met geperst hout — Eisen en beproevingsmethoden, en aangezien zij overeenkomstig beide zijn voorzien van een CE-markering, moet worden verduidelijkt dat deze geharmoniseerde normen van toepassing blijven op deze producten tot het einde van de co-existentieperiode van EN 16510-2-7:2025 wat betreft de verplichtingen uit hoofde van Verordening (EU) nr. 305/2011.
(9)
Bij brief M/122 van 6 juli 1998 heeft de Commissie het Europees Comité voor Normalisatie (CEN) verzocht geharmoniseerde normen op te stellen ter ondersteuning van Richtlijn 89/106/EEG van de Raad (5) (“het mandaat”). Het mandaat maakt het mogelijk geharmoniseerde normen vast te stellen die op basis daarvan zijn opgesteld, met name voor permanente verankeringsvoorzieningen en veiligheidshaken.
(10)
Op basis van het mandaat heeft het CEN een nieuwe geharmoniseerde norm EN 17235:2024 voor vaste verankeringsvoorzieningen en veiligheidshaken opgesteld.
(11)
Bij Gedelegeerde Verordening (EU) 2025/695 van de Commissie (6) zijn de drempelniveaus en prestatieklassen voor permanente verankeringsvoorzieningen en veiligheidshaken vastgesteld die van toepassing zijn op producten die vallen onder EN 17235:2024 — Vaste verankeringsvoorzieningen en veiligheidshaken.
(12)
De Commissie heeft beoordeeld of EN 17235:2024 in overeenstemming is met het mandaat, Gedelegeerde Verordening (EU) 2025/695 en Verordening (EU) nr. 305/2011.
(13)
De door het CEN vastgestelde geharmoniseerde norm EN 17235:2024 is in overeenstemming met het mandaat, Gedelegeerde Verordening (EU) 2025/695 en Verordening (EU) nr. 305/2011. Daarom moet de referentie van die norm worden bekendgemaakt in het Publicatieblad van de Europese Unie.
```

### eu-32026d0284-nl-original p-0bbd34437fd40b6eaf4159d9 (context by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
(14)
Bijlage I bij Uitvoeringsbesluit (EU) 2019/451 van de Commissie (7) bevat de referentienummers van de ter ondersteuning van Verordening (EU) nr. 305/2011 opgestelde geharmoniseerde normen. Om ervoor te zorgen dat de referentienummers van die normen in één handeling worden vermeld, moeten de referentienummers van de geharmoniseerde normen EN 1-2:2025; EN 16510-2-10:2025; EN 16510-2-5:2025; EN 16510-2-7:2025 en EN 17235:2024 in die bijlage worden opgenomen.
(15)
Overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 moet voor elke geharmoniseerde norm die een andere geharmoniseerde norm vervangt een co-existentieperiode worden vermeld.
(16)
Uitvoeringsbesluit (EU) 2019/451 moet daarom dienovereenkomstig worden gewijzigd.
(17)
Om de fabrikanten in staat te stellen de herziene geharmoniseerde norm zo spoedig mogelijk toe te passen, moet dit besluit in werking treden op de dag van de bekendmaking ervan in het Publicatieblad van de Europese Unie,
HEEFT HET VOLGENDE BESLUIT VASTGESTELD:
```

### eu-32026d0284-nl-original p-75c638d60c421fae3afddfe9 (cited by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
Artikel 1
Bijlage I bij Uitvoeringsbesluit (EU) 2019/451 wordt gewijzigd overeenkomstig de bijlage bij dit besluit.
```

### eu-32026d0284-nl-original p-b48186828c2f845fabb0e62a (cited by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
Artikel 2
Dit besluit treedt in werking op de dag van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Gedaan te Brussel, 6 februari 2026.
Voor de Commissie
De voorzitter
Ursula VON DER LEYEN
(1) PB L 88 van 4.4.2011, blz. 5, ELI: http://data.europa.eu/eli/reg/2011/305/oj.
(2) Uitvoeringsbesluit C(2021) 5359 van de Commissie van 29 juli 2021 betreffende een normalisatieverzoek aan het Europees Comité voor Normalisatie met betrekking tot voorzieningen voor ruimteverwarming ter ondersteuning van Verordening (EU) nr. 305/2011 van het Europees Parlement en de Raad.
(3) Uitvoeringsbesluit C(2025) 455 van de Commissie van 28 januari 2025 tot wijziging van Uitvoeringsbesluit C(2021) 5359 wat betreft geharmoniseerde normen voor voorzieningen voor ruimteverwarming en de termijnen voor de vaststelling van die normen.
(4) Mededeling van de Commissie in het kader van de uitvoering van Verordening (EU) nr. 305/2011 van het Europees Parlement en de Raad tot vaststelling van geharmoniseerde voorwaarden voor het verhandelen van bouwproducten en tot intrekking van Richtlijn 89/106/EEG van de Raad (Bekendmaking van titels en referentienummers van geharmoniseerde normen in het kader van de harmonisatiewetgeving van de Unie) Verordening (EU) nr. 305/2011 heeft voorrang op alle daarmee strijdige bepalingen in de geharmoniseerde normen (PB C 92 van 9.3.2018, blz. 139).
(5) Richtlijn 89/106/EEG van de Raad van 21 december 1988 betreffende de onderlinge aanpassing van de wettelijke en bestuursrechtelijke bepalingen der lidstaten inzake voor de bouw bestemde producten (PB L 40 van 11.2.1989, blz. 12, ELI: http://data.europa.eu/eli/dir/1989/106/oj).
(6) Gedelegeerde Verordening (EU) 2025/695 van de Commissie van 9 april 2025 tot aanvulling van Verordening (EU) nr. 305/2011 van het Europees Parlement en de Raad door de vaststelling van drempelniveaus en prestatieklassen voor permanente verankeringsvoorzieningen en veiligheidshaken (PB L, 2025/695, 22.7.2025, ELI: http://data.europa.eu/eli/reg_del/2025/695/oj).
(7) Uitvoeringsbesluit (EU) 2019/451 van de Commissie van 19 maart 2019 inzake de geharmoniseerde normen voor bouwproducten die zijn opgesteld ter ondersteuning van Verordening (EU) nr. 305/2011 van het Europees Parlement en de Raad (PB L 77 van 20.3.2019, blz. 80, ELI: http://data.europa.eu/eli/dec_impl/2019/451/oj).
BIJLAGE
In bijlage I bij Uitvoeringsbesluit (EU) 2019/451 worden de volgende vermeldingen toegevoegd:
Nr.
Referentie van de norm
Referentie van de vervangen norm
Begindatum van de co-existentieperiode (dd.mm.jjjj.)
Einddatum van de co-existentieperiode (dd.mm.jjjj.)
```

### eu-32026d0284-nl-original p-d8c1b14ed5c0312d77b8fdb6 (cited by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
“13.
EN 1-2:2025
Huishoudelijke branders op vloeibare brandstof — Deel 2: Met olie gestookte ovens met verdampingsbranders en schoorsteenaansluiting
EN 1:1998
Met olie gestookte kachels met verdampingsbranders en schoorsteenaansluiting
EN 1:1998/A1:2007
9.2.2026
9.2.2027
14.
EN 16510-2-5:2025
Huishoudelijke verbrandingstoestellen voor vaste brandstoffen — Deel 2-5: Apparaten met langzame warmteafgifte
EN 15250:2007
Accumulerende toestellen gestookt met vaste brandstof — Eisen en beproevingsmethoden
9.2.2026
9.2.2027
15.
EN 16510-2-7:2025
Huishoudelijke verbrandingstoestellen voor vaste brandstoffen — Deel 2-7: Toestellen die gecombineerd met houtblokken en pellets worden gestookt
Tijdens de co-existentieperiode zijn EN 13240:2001 en EN 14785:2006 van toepassing op toestellen die gecombineerd met houtblokken en pellets worden gestookt.
9.2.2026
```

### eu-32026d0284-nl-original p-9ac1d4dbf47abcc1e3ac5dcf (cited by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
9.2.2027
16.
EN 16510-2-10:2025
Huishoudelijke verbrandingstoestellen voor vaste brandstoffen — Deel 2-10: Meervoudige saunakachels gestookt met natuurhoutblokken
EN 15821:2010
Met houtblokken gestookte saunakachels — Eisen en beproevingsmethoden
9.2.2026
9.2.2027
17.
EN 17235:2024
Vaste verankeringsvoorzieningen en veiligheidshaken
9.2.2026
9.8.2027”
ELI: http://data.europa.eu/eli/dec_impl/2026/284/oj
ISSN 1977-0758 (electronic edition)
```

### eu-construction-products-regulation-2024-3110 p-9e93fdff5ab50b23d24ec7d7 (context by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
Artikel 93
Evaluatie
Uiterlijk op 9 januari 2033, en vervolgens ten minste om de zes jaar, voert de Commissie een evaluatie uit van deze verordening en van de bijdrage ervan aan de werking van de interne markt en de verbetering van de ecologische duurzaamheid van producten en bouwwerken en de gebouwde omgeving. Bij die evaluatie wordt onder meer gekeken naar de samenhang tussen deze verordening en Verordening (EU) 2024/1781 en naar de potentiële ecologische en economische voordelen en het effect van uitgebreide producentenverantwoordelijkheid voor fabrikanten van bepaalde bouwproducten, alsook van de terugname van overtollige en onverkochte producten op het niveau van de Unie. De Commissie evalueert tevens het effect van de toepassing van deze verordening op de marktsituatie voor verschillende categorieën gebruikte producten. De Commissie gaat na of de door de lidstaten opgelegde sancties doeltreffend zijn en of zij leiden tot versnippering van de interne markt. Indien nodig stelt de Commissie voor hoe die sancties kunnen worden geharmoniseerd.
De Commissie legt een verslag over haar belangrijkste bevindingen voor aan het Europees Parlement, de Raad, het Europees Economisch en Sociaal Comité en het Comité van de Regio’s. De lidstaten verstrekken de Commissie de nodige gegevens voor de opstelling van dat verslag.
Indien nodig gaat het verslag vergezeld van een wetgevingsvoorstel tot wijziging van de desbetreffende bepalingen van deze verordening.
```

### eu-reach-regulation-1907-2006 p-7bcb613fb53ea509d4aa879b (context by lk-f25df2d9-184d-4c60-99cc-33d4239b8a81)

```text
j)
redoxpotentiaal;
k)
mogelijkheid tot radicaalvorming;
l)
fotokatalytische eigenschappen.
Vermeld andere fysische en chemische parameters indien dat relevant is voor het veilige gebruik van de stof of het mengsel.
10. RUBRIEK 10: Stabiliteit en reactiviteit
In deze rubriek van het veiligheidsinformatieblad moet de stabiliteit van de stof of het mengsel worden beschreven, alsook de mogelijkheid van gevaarlijke reacties die zich onder bepaalde gebruiksomstandigheden en ook bij het vrijkomen in het milieu kunnen voordoen; in voorkomend geval moet naar de gebruikte testmethoden worden verwezen. Wanneer wordt vermeld dat een specifieke eigenschap niet van toepassing is of er over een specifieke eigenschap geen informatie beschikbaar is, moeten de redenen daarvoor worden aangegeven.
10.1. Reactiviteit
10.1.1. Beschrijf de reactiviteitsgevaren van de stof of het mengsel. Verstrek specifieke testgegevens voor de stof of het hele mengsel wanneer die beschikbaar zijn. De informatie kan echter ook op algemene gegevens voor de categorie of soort stof of mengsel zijn gebaseerd wanneer dergelijke gegevens het verwachte gevaar van de stof of het mengsel correct weergeven.
10.1.2. Wanneer voor mengsels geen gegevens beschikbaar zijn, moeten gegevens over de stoffen in het mengsel worden verstrekt. Bij de vaststelling van incompatibele producten moet rekening worden gehouden met de stoffen, recipiënten en verontreinigingen waaraan de stof of het mengsel tijdens het vervoer, de opslag of het gebruik kan worden blootgesteld.
10.2. Chemische stabiliteit
Vermeld of de stof of het mengsel bij normale atmosferische omstandigheden en verwachte temperatuur en druk bij opslag en hantering stabiel of onstabiel is. Beschrijf stabilisatoren die worden of misschien moeten worden gebruikt om de stof of het mengsel chemisch stabiel te houden. Vermeld de mogelijke implicatie voor de veiligheid van een verandering in fysisch voorkomen van de stof of het mengsel. Geef voor ongevoelig gemaakte ontplofbare stoffen informatie over de houdbaarheid en instructies over de wijze waarop de desensibilisatie moet worden gecontroleerd, en vermeld dat het verwijderen van het ongevoeligheidsagens het product tot een ontplofbare stof maakt.
10.3. Mogelijke gevaarlijke reacties
Vermeld in voorkomend geval of de stof of het mengsel kan reageren of polymeriseren, waarbij overdruk of overtollige hitte vrijkomt of andere gevaarlijke omstandigheden worden gecreëerd. Beschrijf de omstandigheden waarin zich gevaarlijke reacties kunnen voordoen.
10.4. Te vermijden omstandigheden
Vermeld omstandigheden zoals temperatuur, druk, licht, schokken, ontladingen van statische elektriciteit, trillingen of andere vormen van fysische belasting die tot een gevaarlijke situatie kunnen leiden (“te vermijden omstandigheden”), in voorkomend geval met een korte beschrijving van de maatregelen die moeten worden genomen om de met dergelijke gevaren verbonden risico’s te beheren. Geef voor ongevoelig gemaakte ontplofbare stoffen informatie over de maatregelen die moeten worden genomen om de onbedoelde verwijdering van het ongevoeligheidsagens te voorkomen, en vermeld de te vermijden omstandigheden indien de stof of het mengsel onvoldoende ongevoelig is gemaakt.
10.5. Chemisch op elkaar inwerkende materialen
Vermeld groepen van stoffen of mengsels of specifieke stoffen, zoals water, lucht, zuren, basen of oxiderende stoffen, waarmee de stof of het mengsel kan reageren waardoor een gevaarlijke situatie ontstaat (zoals een ontploffing, het vrijkomen van giftige of ontvlambare materialen, of het vrijkomen van zeer grote hitte), in voorkomend geval met een korte beschrijving van de maatregelen die moeten worden genomen om de met dergelijke gevaren verbonden risico’s te beheren.
```

### eu-reach-regulation-1907-2006 p-f39ceeea96378d640f295354 (cited by lk-f25df2d9-184d-4c60-99cc-33d4239b8a81)

```text
10.6. Gevaarlijke ontledingsproducten
Vermeld bekende en redelijkerwijs te verwachten gevaarlijke ontledingsproducten die bij gebruik, opslag, lozing en verhitting worden geproduceerd. Gevaarlijke verbrandingsproducten moeten worden opgenomen in rubriek 5 van het veiligheidsinformatieblad.
11. RUBRIEK 11: Toxicologische informatie
Deze rubriek van het veiligheidsinformatieblad is hoofdzakelijk bedoeld voor gebruik door medici, professionals inzake veiligheid en gezondheid op het werk en toxicologen. Verstrek een beknopte maar volledige en begrijpelijke beschrijving van de verschillende toxicologische (gezondheids)effecten, alsook de beschikbare gegevens die voor de vaststelling van die effecten werden gebruikt, en in voorkomend geval eveneens informatie over toxicokinetiek, metabolisme en verspreiding. De informatie in deze rubriek moet overeenkomen met de informatie die is verstrekt in de/het eventueel vereiste registratie en/of chemischeveiligheidsrapport en met de indeling van de stof of het mengsel.
11.1. Informatie over gevarenklassen als omschreven in Verordening (EG) nr. 1272/2008
Verstrek informatie over de volgende relevante gevarenklassen:
a)
acute toxiciteit;
b)
huidcorrosie/-irritatie;
c)
ernstig oogletsel/oogirritatie;
d)
sensibilisatie van de luchtwegen/de huid;
e)
mutageniteit in geslachtscellen;
f)
carcinogeniteit;
g)
giftigheid voor de voortplanting;
```

### eu-reach-regulation-1907-2006 p-3fedf88ea9421417e85d8bb9 (context by lk-f25df2d9-184d-4c60-99cc-33d4239b8a81)

```text
h)
STOT bij eenmalige blootstelling;
i)
STOT bij herhaalde blootstelling;
j)
gevaar bij inademing.
Deze gevaren moeten op het veiligheidsinformatieblad altijd worden vermeld.
Voor registratieplichtige stoffen worden korte samenvattingen van de informatie die is afgeleid van de toepassing van de bijlagen VII tot en met XI opgenomen, en waar nodig eveneens een verwijzing naar de gebruikte testmethoden. Voor registratieplichtige stoffen omvat de informatie tevens het resultaat van de vergelijking van de beschikbare gegevens met de criteria in Verordening (EG) nr. 1272/2008 voor CMR, categorieën 1A en 1B, overeenkomstig punt 1.3.1 van bijlage I bij deze verordening.
11.1.1.
Voor elke gevarenklasse of onderverdeling daarvan moet informatie worden verstrekt. Wanneer wordt vermeld dat de stof of het mengsel niet is ingedeeld voor een specifieke gevarenklasse of onderverdeling daarvan, moet op het veiligheidsinformatieblad duidelijk worden vermeld of dat toe te schrijven is aan een gebrek aan gegevens, de technische onmogelijkheid om de gegevens te verkrijgen, geen afdoende gegevens of afdoende gegevens die niet volstaan voor indeling; in het laatste geval moet op het veiligheidsinformatieblad worden gespecificeerd: “gebaseerd op beschikbare gegevens; aan de indelingscriteria is niet voldaan.”.
11.1.2.
De gegevens die in dit punt worden vermeld moeten betrekking hebben op de stof of het mengsel zoals die in de handel worden gebracht. Voor een mengsel moeten de gegevens de toxicologische eigenschappen van het mengsel als geheel beschrijven, behalve wanneer artikel 6, lid 3, van Verordening (EG) nr. 1272/2008 van toepassing is. Indien beschikbaar moeten eveneens de relevante toxicologische eigenschappen van de gevaarlijke stoffen in een mengsel worden verstrekt, zoals de LD50, acute toxiciteitsschattingen of LC50.
11.1.3.
Wanneer er over de stof of het mengsel een groot aantal testgegevens bestaan, kan het nodig zijn de resultaten van de gebruikte kritische studies samen te vatten, bijvoorbeeld per blootstellingsroute.
11.1.4.
Wanneer niet is voldaan aan de indelingscriteria voor een specifieke gevarenklasse, moet informatie voor onderbouwing van die conclusie worden verstrekt.
11.1.5.
Informatie over waarschijnlijke blootstellingsrouten
Verstrek informatie over waarschijnlijke blootstellingsrouten en de effecten van de stof of het mengsel via elke mogelijke blootstellingsroute: inslikken, inademen of contact met de huid of de ogen. Indien de gezondheidseffecten niet bekend zijn, moet dat worden vermeld.
11.1.6.
```

