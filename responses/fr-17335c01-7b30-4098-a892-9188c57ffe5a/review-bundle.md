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
  "seconds": 10.9,
  "detail": "run by the remote factory executor at 66d99d7c8e5ac9277415bebe8be21f564031ab0b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.6,
  "detail": "run by the remote factory executor at 66d99d7c8e5ac9277415bebe8be21f564031ab0b"
 }
]
```

## lk-7e4c2b01-a37b-4ce2-9d81-b6c21f3a0003

- inputSha256: `a9f1e2b9e9db69e2b848f9ec53cc50e32de4edd00296ba48514fde4300881458`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-fc423f2178b9677ffdab8c7d (context), eu-construction-products-regulation-305-2011/p-0d619f982065a3bb9535f9dd (cited), eu-construction-products-regulation-305-2011/p-fe1406cbad7490704ea03d0c (context), eu-construction-products-regulation-305-2011/p-ec8a77e04073ce27ced9c91a (context), eu-construction-products-regulation-305-2011/p-3fae0e2843764e1bc65203aa (cited), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (cited), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (context), eu-construction-products-regulation-2024-3110/p-9e93fdff5ab50b23d24ec7d7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7e4c2b01-a37b-4ce2-9d81-b6c21f3a0003","kind":"prohibition","title":"Regulation 305/2011, Article 38 quater(5): from the day after the internal market emergency phase ends, no declaration of performance may be drawn up any more on the basis of the crisis standards or common specifications","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-0d619f982065a3bb9535f9dd","quote":"Vanaf de dag na het verstrijken of deactiveren van de noodfase voor de interne markt is het niet langer mogelijk om prestatieverklaringen op basis van de normen of gemeenschappelijke specificaties als bedoeld in de in lid 1 van dit artikel bedoelde uitvoeringshandeling, op te stellen."},{"id":"e2","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-3fae0e2843764e1bc65203aa","quote":"De artikelen 38 ter tot en met 38 quinquies van deze verordening zijn alleen van toepassing indien de Commissie op grond van artikel 28 van Verordening (EU) 2024/2747 een uitvoeringshandeling met betrekking tot onder deze verordening vallende bouwproducten heeft vastgesteld."},{"id":"e3","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-3fae0e2843764e1bc65203aa","quote":"De artikelen 38 ter tot en met 38 quinquies van deze verordening zijn alleen van toepassing op bouwproducten die op grond van artikel 18, lid 4, van Verordening (EU) 2024/2747 als crisisrelevante goederen zijn aangemerkt."},{"id":"e4","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-3fae0e2843764e1bc65203aa","quote":"De artikelen 38 ter tot en met 38 quinquies van deze verordening zijn alleen van toepassing tijdens de noodfase voor de interne markt die overeenkomstig artikel 18 van Verordening (EU) 2024/2747 is geactiveerd."},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen."},{"id":"e6","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken."},{"id":"e7","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Europese beoordelingsdocumenten waarvan de referentienummers uiterlijk op 8 januari 2026 in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, blijven geldig tot 9 januari 2031, tenzij ze om andere redenen zijn vervallen."},{"id":"e8","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-0d619f982065a3bb9535f9dd","quote":"In afwijking van artikel 38 bis, lid 3, blijven de prestatieverklaringen voor bouwproducten die in overeenstemming met de in lid 1 van dit artikel bedoelde normen of gemeenschappelijke specificaties in de handel zijn gebracht, geldig na het verstrijken of de intrekking van een op grond van lid 3 van dit artikel vastgestelde uitvoeringshandeling en na het verstrijken of deactiveren van de noodsituatie op de interne markt, tenzij er voldoende redenen zijn om aan te nemen dat bouwproducten die onder die normen of gemeenschappelijke specificaties vallen een risico voor de gezondheid of veiligheid van mensen vormen of de aangegeven prestaties niet leveren."},{"id":"e9","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b00b697c73e5c88ab1c28501","quote":"Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040."}],"actor":{"text":"Manufacturer of a construction product covered by standards or common specifications in a Commission implementing act under Article 38 quater(1)","evidenceIds":["e1"]},"action":{"text":"May no longer draw up declarations of performance on the basis of the standards or common specifications in the implementing act under Article 38 quater(1), once the internal market emergency phase has expired or been deactivated.","evidenceIds":["e1"]},"conditions":[{"text":"The Commission has adopted an implementing act on the basis of Article 28 of Regulation (EU) 2024/2747 for construction products covered by Regulation 305/2011 (Article 38 bis(1)).","evidenceIds":["e2"]},{"text":"The product has been designated as a crisis-relevant good under Article 18(4) of Regulation (EU) 2024/2747 (Article 38 bis(2)).","evidenceIds":["e3"]},{"text":"An internal market emergency phase was activated under Article 18 of Regulation (EU) 2024/2747; Articles 38 ter to 38 quinquies apply only during that phase (Article 38 bis(3)).","evidenceIds":["e4"]},{"text":"The product is covered by a harmonised standard whose reference is in the list published under Article 17(5) of Regulation (EU) No 305/2011 and that was in force on 8 January 2026, as long as that standard has not been withdrawn; OR by a European assessment document whose reference was in the Article 22 list by 8 January 2026 and that is still valid. The articles of Regulation 305/2011 that remain, including Articles 36 to 40, apply only to those products (Regulation (EU) 2024/3110, Article 95(3), (4) and (8)).","evidenceIds":["e5","e6","e7"]}],"exceptions":[{"text":"Declarations for products already placed on the market in accordance with those standards or common specifications stay valid after the phase ends, unless there is sufficient reason to believe that products covered by them present a risk to the health or safety of persons or do not deliver the declared performance (Article 38 quater(6)).","evidenceIds":["e8"]}],"timing":[{"text":"From the day after the internal market emergency phase expires or is deactivated.","evidenceIds":["e1"]},{"text":"Article 38 quater is among the provisions of Regulation (EU) No 305/2011 that were kept when the rest was repealed from 8 January 2026; it is repealed from 8 January 2040 (Regulation (EU) 2024/3110, Article 94).","evidenceIds":["e9"]},{"text":"A European assessment document that keeps a product in the legacy regime remains valid until 9 January 2031, unless it lapses earlier for another reason (Article 95(4)).","evidenceIds":["e7"]}],"limitations":["UNKNOWN: which products are still in the legacy regime. The Article 17(5) list is only partly archived: Implementing Decision (EU) 2019/451 as published (annex entries 1 to 6 and Annex II) and Implementing Decision (EU) 2026/284 (entries 13 to 17). The main list (OJ C 92 of 9 March 2018, p. 139) and entries 7 to 12 are not archived. The Article 22 list of European assessment documents is not archived either.","Implementing Decision (EU) 2026/284 added entries 13 to 17 to the Article 17(5) list with effect from 9 February 2026, after the date of 8 January 2026 in Article 95(3). The archived texts do not say how products covered only by those later entries fit the wording of Article 95(3) and (8): UNKNOWN.","For products governed by Regulation (EU) 2024/3110 that Regulation has its own rules, which are not covered here (Article 87 for the emergency phase). When they start to apply to a product family depends on implementing acts (Article 95(9)); that was not established for any family.","No implementing act under Article 38 quater(1) and no activation of an emergency phase was found in the archive; whether one exists is UNKNOWN. Regulation (EU) 2024/2747 is not archived.","Article 38 quater(1)(a) also provides for products for which no harmonised standard has been published. How that fits the limit of Article 95(8) to products covered by legacy standards or assessment documents is not explained in the archived texts.","Regulation 305/2011 was read in the archived Dutch consolidation dated 29 May 2026, which has no legal force of its own; the English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-86b9c0c1-beec-4bcb-b2bb-c456aef122e1

- inputSha256: `96afe18e3141bd581381b135d99955688bb75f9a4d569939f3f17b4b7cacd676`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-7525164ddf25a8189a7df9b1 (cited), eu-construction-products-regulation-305-2011/p-82682cb35a04b6fa866b93c5 (cited), eu-construction-products-regulation-305-2011/p-fcba70975d1bbe4067e5d859 (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (cited), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (context), eu-construction-products-regulation-305-2011/p-f75f403bf8766fdac31b6d2a (context), eu-32026d0284-nl-original/p-4caf5d6600b0e7fe0009b0bb (cited), eu-32026d0284-nl-original/p-7bab6a0adf3ffd3dd9588eeb (context), eu-32026d0284-nl-original/p-0bbd34437fd40b6eaf4159d9 (context), eu-32026d0284-nl-original/p-75c638d60c421fae3afddfe9 (cited), eu-32026d0284-nl-original/p-b48186828c2f845fabb0e62a (cited), eu-32026d0284-nl-original/p-d8c1b14ed5c0312d77b8fdb6 (cited), eu-32026d0284-nl-original/p-9ac1d4dbf47abcc1e3ac5dcf (cited), eu-construction-products-regulation-2024-3110/p-9e93fdff5ab50b23d24ec7d7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-86b9c0c1-beec-4bcb-b2bb-c456aef122e1","kind":"reference","title":"Regulation 305/2011, Article 17(5): from the start of the coexistence period a manufacturer may use the harmonised standard to draw up a declaration of performance","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-82682cb35a04b6fa866b93c5","quote":"Vanaf de begindatum van de co-existentieperiode kan een geharmoniseerde norm worden gebruikt voor het opstellen van een prestatieverklaring voor een bouwproduct dat onder deze norm valt."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen."},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken."},{"id":"e4","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-7525164ddf25a8189a7df9b1","quote":"Voor elke geharmoniseerde norm in de lijst wordt het volgende vermeld:"},{"id":"e5","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-82682cb35a04b6fa866b93c5","quote":"begindatum van de co-existentieperiode;"},{"id":"e6","sourceId":"eu-32026d0284-nl-original","passageId":"p-4caf5d6600b0e7fe0009b0bb","quote":"9.2.2026"},{"id":"e7","sourceId":"eu-32026d0284-nl-original","passageId":"p-75c638d60c421fae3afddfe9","quote":"Bijlage I bij Uitvoeringsbesluit (EU) 2019/451 wordt gewijzigd overeenkomstig de bijlage bij dit besluit."},{"id":"e8","sourceId":"eu-32026d0284-nl-original","passageId":"p-b48186828c2f845fabb0e62a","quote":"Dit besluit treedt in werking op de dag van de bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e9","sourceId":"eu-32026d0284-nl-original","passageId":"p-d8c1b14ed5c0312d77b8fdb6","quote":"“13.\nEN 1-2:2025\nHuishoudelijke branders op vloeibare brandstof — Deel 2: Met olie gestookte ovens met verdampingsbranders en schoorsteenaansluiting\nEN 1:1998\nMet olie gestookte kachels met verdampingsbranders en schoorsteenaansluiting\nEN 1:1998/A1:2007\n9.2.2026\n9.2.2027"},{"id":"e10","sourceId":"eu-32026d0284-nl-original","passageId":"p-9ac1d4dbf47abcc1e3ac5dcf","quote":"17.\nEN 17235:2024\nVaste verankeringsvoorzieningen en veiligheidshaken\n9.2.2026\n9.8.2027”"},{"id":"e11","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b00b697c73e5c88ab1c28501","quote":"Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040."}],"actor":{"text":"Manufacturer drawing up a declaration of performance for a construction product covered by the harmonised standard","evidenceIds":["e1"]},"action":{"text":"May use the harmonised standard to draw up a declaration of performance from the start date of its coexistence period. The text gives a possibility at this stage, not a duty.","evidenceIds":["e1"]},"conditions":[{"text":"The product is covered by the harmonised standard.","evidenceIds":["e1"]},{"text":"The product is covered by a harmonised standard whose reference is in the list published under Article 17(5) of Regulation (EU) No 305/2011 and that was in force on 8 January 2026, as long as that standard has not been withdrawn. The articles of Regulation 305/2011 that remain, including Article 17, no longer apply to products outside the legacy regime of Regulation (EU) 2024/3110, Article 95(3), (4) and (8).","evidenceIds":["e2","e3"]}],"timing":[{"text":"From the start date of the coexistence period, which the Commission publishes for each standard in the list in the Official Journal (Article 17(5)(b)).","evidenceIds":["e1","e4","e5"]},{"text":"Example of published dates: Implementing Decision (EU) 2026/284, in force on the day of its publication (9 February 2026), added EN 1-2:2025 with a coexistence period from 9 February 2026 to 9 February 2027 and EN 17235:2024 (permanent anchor devices and safety hooks) with a period from 9 February 2026 to 9 August 2027.","evidenceIds":["e6","e7","e8","e9","e10"]},{"text":"Article 17 is among the provisions of Regulation (EU) No 305/2011 that were kept when the rest was repealed from 8 January 2026; it is repealed from 8 January 2040 (Regulation (EU) 2024/3110, Article 94).","evidenceIds":["e11"]}],"limitations":["UNKNOWN: which products are still in the legacy regime. The Article 17(5) list is only partly archived: Implementing Decision (EU) 2019/451 as published (annex entries 1 to 6 and Annex II) and Implementing Decision (EU) 2026/284 (entries 13 to 17). The main list (OJ C 92 of 9 March 2018, p. 139) and entries 7 to 12 are not archived.","Implementing Decision (EU) 2026/284 added entries 13 to 17 to the Article 17(5) list with effect from 9 February 2026, after the date of 8 January 2026 in Article 95(3). The archived texts do not say how products covered only by those later entries fit the wording of Article 95(3) and (8): UNKNOWN.","For products governed by Regulation (EU) 2024/3110 that Regulation has its own rules, which are not covered here. When they start to apply to a product family depends on implementing acts (Article 95(9)); that was not established for any family.","The start and end dates differ per standard. They must be read in the Article 17(5) list; only the entries named above are archived. In the archived Dutch text of Decision 2019/451 several dates are unfilled placeholders (\"xx.yy.2019\").","From the end date of the coexistence period a different, stricter rule applies: see lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771.","Regulation 305/2011 was read in the archived Dutch consolidation dated 29 May 2026, which has no legal force of its own; the English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c86f2a19-e4b7-4a2d-9f31-c1b8d7a20001","evidenceIds":["e1"],"note":"Permission from the start of the coexistence period, split from the composite record."}]}
```

## lk-a4e1b302-e25a-4b13-8c40-8df9b31c0000

- inputSha256: `34b60046f3936d3e6d9bbfb401aa32e69582cd594336419e66f98326da96de60`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-d4fef4314664ab4e5830bc4b (context), eu-construction-products-regulation-305-2011/p-dcb68ae8096fae7c27cef5cb (cited), eu-construction-products-regulation-305-2011/p-621816e026078526076cc968 (context), eu-construction-products-regulation-305-2011/p-1ad1fd343adb27cf46189bfa (context), eu-construction-products-regulation-305-2011/p-87432543e1424e29c42dd832 (cited), eu-construction-products-regulation-305-2011/p-f75f403bf8766fdac31b6d2a (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (cited), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (context), eu-construction-products-regulation-2024-3110/p-9e93fdff5ab50b23d24ec7d7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a4e1b302-e25a-4b13-8c40-8df9b31c0000","kind":"obligation","title":"Regulation 305/2011, Article 11(2): the manufacturer must keep the technical documentation and the declaration of performance for ten years after the product was placed on the market (legacy products only)","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-dcb68ae8096fae7c27cef5cb","quote":"Fabrikanten bewaren de technische documentatie en de prestatieverklaring tot 10 jaar nadat het bouwproduct in de handel is gebracht."},{"id":"e2","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-dcb68ae8096fae7c27cef5cb","quote":"De Commissie kan bij gedelegeerde handelingen overeenkomstig artikel 60, waar passend, voor elke familie van bouwproducten deze periode wijzigen"},{"id":"e3","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-87432543e1424e29c42dd832","quote":"Een importeur of distributeur wordt beschouwd als fabrikant voor de toepassing van deze verordening en is onderworpen aan de verplichtingen van de fabrikant overeenkomstig artikel 11, wanneer hij een product onder zijn naam of merknaam in de handel brengt of een al in de handel gebracht bouwproduct zodanig wijzigt dat de conformiteit met de prestatieverklaring in het gedrang kan komen."},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen."},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken."},{"id":"e6","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Europese beoordelingsdocumenten waarvan de referentienummers uiterlijk op 8 januari 2026 in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, blijven geldig tot 9 januari 2031, tenzij ze om andere redenen zijn vervallen."},{"id":"e7","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-dcb68ae8096fae7c27cef5cb","quote":"De Commissie kan bij gedelegeerde handelingen overeenkomstig artikel 60, waar passend, voor elke familie van bouwproducten deze periode wijzigen op grond van de verwachte levensduur of het aandeel van het bouwproduct in de bouwwerken."},{"id":"e8","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b00b697c73e5c88ab1c28501","quote":"Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040."}],"actor":{"text":"Manufacturer. An importer or distributor counts as manufacturer and has the duties of Article 11 where it places a product on the market under its own name or trade mark, or modifies a product already placed on the market in such a way that conformity with the declaration of performance may be affected (Article 15).","evidenceIds":["e1","e3"]},"action":{"text":"Must keep the technical documentation and the declaration of performance until ten years after the construction product was placed on the market.","evidenceIds":["e1"]},"conditions":[{"text":"The product is covered by a harmonised standard whose reference is in the list published under Article 17(5) of Regulation (EU) No 305/2011 and that was in force on 8 January 2026, as long as that standard has not been withdrawn; OR by a European assessment document whose reference was in the Article 22 list by 8 January 2026 and that is still valid. The articles of Regulation 305/2011 that remain, including Article 11, apply only to those products (Regulation (EU) 2024/3110, Article 95(3), (4) and (8)).","evidenceIds":["e4","e5","e6"]}],"exceptions":[{"text":"A different period applies only where a Commission delegated act under Article 60 has changed it for the product family, on the basis of the expected life of the product or the part it plays in the construction works.","evidenceIds":["e2","e7"]}],"timing":[{"text":"Until ten years after the construction product was placed on the market.","evidenceIds":["e1"]},{"text":"Article 11 is among the provisions of Regulation (EU) No 305/2011 that were kept when the rest was repealed from 8 January 2026; it is repealed from 8 January 2040 (Regulation (EU) 2024/3110, Article 94).","evidenceIds":["e8"]},{"text":"A European assessment document that keeps a product in the legacy regime remains valid until 9 January 2031, unless it lapses earlier for another reason (Article 95(4)).","evidenceIds":["e6"]}],"limitations":["UNKNOWN: which products are still in the legacy regime. The Article 17(5) list is only partly archived: Implementing Decision (EU) 2019/451 as published (annex entries 1 to 6 and Annex II) and Implementing Decision (EU) 2026/284 (entries 13 to 17). The main list (OJ C 92 of 9 March 2018, p. 139) and entries 7 to 12 are not archived. The Article 22 list of European assessment documents is not archived either.","Implementing Decision (EU) 2026/284 added entries 13 to 17 to the Article 17(5) list with effect from 9 February 2026, after the date of 8 January 2026 in Article 95(3). The archived texts do not say how products covered only by those later entries fit the wording of Article 95(3) and (8): UNKNOWN.","For products governed by Regulation (EU) 2024/3110 that Regulation has its own rules, which are not covered here. When they start to apply to a product family depends on implementing acts (Article 95(9)); that was not established for any family.","No delegated act that changes the retention period was found in the archive; whether one exists is UNKNOWN.","The archived texts do not say what happens after 8 January 2040 to retention periods that are still running then.","Regulation 305/2011 was read in the archived Dutch consolidation dated 29 May 2026, which has no legal force of its own; the English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-a9c4b8e3-c48a-49e1-8d72-b7c1a6e20008

- inputSha256: `ed2c4b89e96e44de55cf1a52df5c53e3485900e0c14fec890d2adf174ddf287c`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-94c50eb987d20c318053d11b (context), eu-construction-products-regulation-305-2011/p-60e46085affd611f54d758d4 (cited), eu-construction-products-regulation-305-2011/p-7af5ab6bd41d10bc9f74ef15 (context), eu-construction-products-regulation-305-2011/p-c3910e0e3fb94c43ea34a5e4 (context), eu-construction-products-regulation-305-2011/p-a39c7382efb235c5d9cb52a5 (cited), eu-construction-products-regulation-305-2011/p-207cc40094fed988e22b6f34 (context), eu-construction-products-regulation-305-2011/p-87108e84f0fba0e0bceb9d31 (context), eu-construction-products-regulation-305-2011/p-2457267a355bf37f9d3170d7 (cited), eu-construction-products-regulation-305-2011/p-bbdf6f0e1d06c809a7d446a6 (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (cited), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (context), eu-construction-products-regulation-2024-3110/p-9e93fdff5ab50b23d24ec7d7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a9c4b8e3-c48a-49e1-8d72-b7c1a6e20008","kind":"prohibition","title":"Regulation 305/2011, Annex III, instructions for point 7: the declaration of performance must state performance clearly and explicitly, not only by a formula for the recipient to apply or by simple references to reference documents (legacy products only)","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-60e46085affd611f54d758d4","quote":"De prestatie moet op duidelijke en expliciete wijze worden aangegeven."},{"id":"e2","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-60e46085affd611f54d758d4","quote":"Daarom mag de prestatie in de prestatieverklaring niet worden beschreven door uitsluitend een berekeningsformule op te nemen die door de ontvangers dient te worden toegepast."},{"id":"e3","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-a39c7382efb235c5d9cb52a5","quote":"Indien een bouwproduct onder een geharmoniseerde norm valt of in overeenstemming is met een daarvoor verstrekte Europese technische beoordeling, stelt de fabrikant een prestatieverklaring op wanneer een dergelijk product in de handel wordt gebracht."},{"id":"e4","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-60e46085affd611f54d758d4","quote":"Voorts moeten de in de referentiedocumenten aangegeven prestatieniveaus of -klassen in de eigenlijke prestatieverklaring worden weergegeven; deze mogen in de prestatieverklaring bijgevolg niet uitsluitend worden weergegeven door simpele verwijzingen naar die documenten."},{"id":"e5","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-2457267a355bf37f9d3170d7","quote":"De prestatieverklaring wordt opgesteld volgens het model in bijlage III."},{"id":"e6","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen."},{"id":"e7","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken."},{"id":"e8","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Europese beoordelingsdocumenten waarvan de referentienummers uiterlijk op 8 januari 2026 in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, blijven geldig tot 9 januari 2031, tenzij ze om andere redenen zijn vervallen."},{"id":"e9","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-60e46085affd611f54d758d4","quote":"De prestatie, met name wat het structureel gedrag van een bouwproduct betreft, mag echter worden uitgedrukt door te verwijzen naar de respectieve productdocumenten of de berekeningen voor het structureel ontwerp."},{"id":"e10","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-60e46085affd611f54d758d4","quote":"In dit geval moeten de desbetreffende documenten bij de prestatieverklaring worden gevoegd."},{"id":"e11","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b00b697c73e5c88ab1c28501","quote":"Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040."}],"actor":{"text":"Manufacturer drawing up a declaration of performance","evidenceIds":["e1","e2","e3"]},"action":{"text":"Must state the performance clearly and explicitly in the declaration of performance. Must not describe performance only by a calculation formula that recipients have to apply. Performance levels or classes given in the reference documents must be shown in the declaration itself and must not be shown only by simple references to those documents.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"The declaration of performance is drawn up according to the model in Annex III (Article 6(4)); this rule is part of the instructions to that model.","evidenceIds":["e5"]},{"text":"The product is covered by a harmonised standard whose reference is in the list published under Article 17(5) of Regulation (EU) No 305/2011 and that was in force on 8 January 2026, as long as that standard has not been withdrawn; OR by a European assessment document whose reference was in the Article 22 list by 8 January 2026 and that is still valid. The articles of Regulation 305/2011 that remain, including Article 6, which prescribes the Annex III model, apply only to those products (Regulation (EU) 2024/3110, Article 95(3), (4) and (8)).","evidenceIds":["e6","e7","e8"]}],"exceptions":[{"text":"Performance, in particular structural behaviour, may be expressed by reference to the respective product documents or the structural design calculations. The documents concerned must then be attached to the declaration of performance.","evidenceIds":["e9","e10"]}],"timing":[{"text":"Annex III is among the provisions of Regulation (EU) No 305/2011 that were kept when the rest was repealed from 8 January 2026; repeal follows from 8 January 2040 (Regulation (EU) 2024/3110, Article 94).","evidenceIds":["e11"]},{"text":"A European assessment document that keeps a product in the legacy regime remains valid until 9 January 2031, unless it lapses earlier for another reason (Article 95(4)).","evidenceIds":["e8"]}],"limitations":["UNKNOWN: which products are still in the legacy regime. The Article 17(5) list is only partly archived: Implementing Decision (EU) 2019/451 as published (annex entries 1 to 6 and Annex II) and Implementing Decision (EU) 2026/284 (entries 13 to 17). The main list (OJ C 92 of 9 March 2018, p. 139) and entries 7 to 12 are not archived. The Article 22 list of European assessment documents is not archived either.","Implementing Decision (EU) 2026/284 added entries 13 to 17 to the Article 17(5) list with effect from 9 February 2026, after the date of 8 January 2026 in Article 95(3). The archived texts do not say how products covered only by those later entries fit the wording of Article 95(3) and (8): UNKNOWN.","For products governed by Regulation (EU) 2024/3110 that Regulation has its own rules, which are not covered here (its declaration of performance and conformity is a different document). When they start to apply to a product family depends on implementing acts (Article 95(9)); that was not established for any family.","The permission to refer to product documents or structural design calculations has its own record (lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009).","Both prohibitions concern stating performance \"only\" in that way; the text does not forbid adding a formula or a reference to an explicit statement of performance.","Article 95(8) of Regulation 2024/3110 lists articles, not annexes; that Annex III is limited to legacy products follows from its use through Article 6(4).","Regulation 305/2011 was read in the archived Dutch consolidation dated 29 May 2026, which has no legal force of its own; the English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003

- inputSha256: `2a8af80c2f040d13e6054d2cf835b40242c535c0d7ac87d1ffe76d180f4a4bff`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-70201ad3917d77b3225f5446 (context), eu-cyber-resilience-act-2024-2847/p-f35a479a4a1a4154b9473965 (cited), eu-cyber-resilience-act-2024-2847/p-18602c49d135914bb55807d3 (context), eu-cyber-resilience-act-2024-2847/p-6750d9992e113273747a6a66 (context), eu-cyber-resilience-act-2024-2847/p-b6516009617b218514f78b9a (cited), eu-cyber-resilience-act-2024-2847/p-5c2c7843493d81204bde08b6 (cited), eu-cyber-resilience-act-2024-2847/p-25fc9ee2be5eec6d93d7b4b7 (context), eu-cyber-resilience-act-2024-2847/p-5fa4fd6b0aa9b82ac95b1ef5 (cited), eu-cyber-resilience-act-2024-2847/p-cae60e611a5cfc2f0bb48843 (context), eu-cyber-resilience-act-2024-2847/p-aee8b647a6157ac6d41e562c (context), eu-cyber-resilience-act-2024-2847/p-dcd18c1a05c3cdc7011bbb5b (cited), eu-cyber-resilience-act-2024-2847/p-06e14e157108e240e7387bd8 (cited), eu-cyber-resilience-act-2024-2847/p-d5b0479adce21af9418bb085 (context), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context), eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context), eu-cyber-resilience-act-2024-2847/p-527f15ce20b8758644038fb2 (context), eu-cyber-resilience-act-2024-2847/p-ba1646247e866b97c7381d0d (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003","kind":"obligation","title":"CRA Article 30: from 11 December 2027 the manufacturer must affix the CE marking for software on the EU declaration of conformity or on the website accompanying the software before placing it on the market","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-f35a479a4a1a4154b9473965","quote":"Voor producten met digitale elementen in de vorm van software wordt de CE-markering aangebracht hetzij op de in artikel 28 bedoelde EU-conformiteitsverklaring, hetzij op de website die bij het softwareproduct hoort."},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-f35a479a4a1a4154b9473965","quote":"In het laatste geval is het relevante gedeelte van de website eenvoudig en rechtstreeks toegankelijk voor consumenten."},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-f35a479a4a1a4154b9473965","quote":"De CE-markering wordt aangebracht voordat het product met digitale elementen in de handel wordt gebracht."},{"id":"e4","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b6516009617b218514f78b9a","quote":"“fabrikant”: een natuurlijke of rechtspersoon die producten met digitale elementen ontwikkelt of vervaardigt of die producten met digitale elementen laat ontwerpen, ontwikkelen of vervaardigen, en die onder zijn naam of merk tegen betaling, met een verdienmodel of gratis in de handel brengt;"},{"id":"e5","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-5fa4fd6b0aa9b82ac95b1ef5","quote":"Wanneer met die conformiteitsbeoordelingsprocedure is aangetoond dat het product met digitale elementen voldoet aan de essentiële cyberbeveiligingsvereisten van deel I van bijlage I en dat de door de fabrikant ingestelde processen voldoen aan de essentiële cyberbeveiligingsvereisten van deel II van bijlage I, stellen de fabrikanten de EU-conformiteitsverklaring op overeenkomstig artikel 28 en brengen zij de CE-markering aan overeenkomstig artikel 30."},{"id":"e6","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-dcd18c1a05c3cdc7011bbb5b","quote":"Deze verordening is van toepassing op op de markt aangeboden producten met digitale elementen waarvan het beoogde doel of het redelijkerwijs voorzienbaar gebruik een directe of indirecte logische of fysieke gegevensverbinding met een apparaat of netwerk omvat."},{"id":"e7","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-5c2c7843493d81204bde08b6","quote":"“in de handel brengen”: een product met digitale elementen voor het eerst in de Unie op de markt aanbieden;"},{"id":"e8","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-5c2c7843493d81204bde08b6","quote":"“op de markt aanbieden”: het in het kader van een handelsactiviteit, al dan niet tegen betaling, verstrekken van een product met digitale elementen met het oog op distributie of gebruik op de markt van de Unie;"},{"id":"e9","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-f35a479a4a1a4154b9473965","quote":"De CE-markering wordt gevolgd door het identificatienummer van de aangemelde instantie, indien die instantie betrokken is bij de in artikel 32 bedoelde conformiteitsbeoordelingsprocedure op basis van volledige kwaliteitsborging (op basis van module H)."},{"id":"e10","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-f35a479a4a1a4154b9473965","quote":"Het identificatienummer van de aangemelde instantie wordt aangebracht door die instantie zelf dan wel overeenkomstig haar instructies door de fabrikant of de gemachtigde vertegenwoordiger van de fabrikant."},{"id":"e11","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-dcd18c1a05c3cdc7011bbb5b","quote":"Deze verordening is niet van toepassing op producten met digitale elementen waarop de volgende rechtshandelingen van de Unie van toepassing zijn:\na)\nVerordening (EU) 2017/745;\nb)\nVerordening (EU) 2017/746;\nc)\nVerordening (EU) 2019/2144."},{"id":"e12","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-dcd18c1a05c3cdc7011bbb5b","quote":"Deze verordening is niet van toepassing op producten met digitale elementen die zijn gecertificeerd overeenkomstig Verordening (EU) 2018/1139."},{"id":"e13","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-dcd18c1a05c3cdc7011bbb5b","quote":"Deze verordening is niet van toepassing op uitrusting die binnen het toepassingsgebied van Richtlijn 2014/90/EU van het Europees Parlement en de Raad ( 1 ) valt."},{"id":"e14","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-06e14e157108e240e7387bd8","quote":"Deze verordening is niet van toepassing op reserveonderdelen die op de markt worden aangeboden ter vervanging van identieke componenten in producten door digitale elementen en die zijn vervaardigd volgens dezelfde specificaties als de componenten die zij beogen te vervangen."},{"id":"e15","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-06e14e157108e240e7387bd8","quote":"Deze verordening is niet van toepassing op producten met digitale elementen die uitsluitend voor doeleinden van nationale veiligheid of voor defensiedoeleinden zijn ontwikkeld of gewijzigd, noch op producten die specifiek zijn ontworpen voor de verwerking van gerubriceerde informatie."},{"id":"e16","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-06e14e157108e240e7387bd8","quote":"De Commissie is bevoegd om overeenkomstig artikel 61 gedelegeerde handelingen vast te stellen om deze verordening aan te vullen door nader te bepalen of een dergelijke beperking of uitsluiting noodzakelijk is, welke producten en regels daarbij betrokken zijn en, voor zover relevant, wat het toepassingsgebied van de beperking is."},{"id":"e17","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e18","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."},{"id":"e19","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"Voor producten met digitale elementen die vóór 11 december 2027 in de handel zijn gebracht, gelden de vereisten van deze verordening alleen indien die producten vanaf die datum ingrijpend worden gewijzigd."},{"id":"e20","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"In afwijking van lid 2 van dit artikel zijn de in artikel 14 vastgestelde verplichtingen van toepassing op alle producten met digitale elementen die binnen het toepassingsgebied van deze verordening vallen en die vóór 11 december 2027 in de handel zijn gebracht."}],"actor":{"text":"Manufacturer: whoever develops or manufactures products with digital elements, or has them designed, developed or manufactured, and markets them under its own name or trademark, whether for payment, with monetisation or free of charge (Article 3(13)).","evidenceIds":["e4","e5"]},"action":{"text":"Must affix the CE marking for a product with digital elements in the form of software either on the EU declaration of conformity referred to in Article 28 or on the website accompanying the software product. If the website is used, the relevant section must be easily and directly accessible to consumers.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"The software is a product with digital elements that is made available on the market and whose intended purpose or reasonably foreseeable use includes a direct or indirect logical or physical data connection to a device or network (Article 2(1)).","evidenceIds":["e6"]},{"text":"The software is placed on the market: first made available on the Union market, that is supplied for distribution or use in the course of a commercial activity, whether or not in return for payment.","evidenceIds":["e7","e8"]},{"text":"The conformity assessment procedure has demonstrated that the product and the processes of the manufacturer meet the essential cybersecurity requirements of Annex I, Parts I and II (Article 13(12)).","evidenceIds":["e5"]},{"text":"If a notified body is involved in the conformity assessment procedure based on full quality assurance (module H), its identification number must follow the CE marking. That number is affixed by the body itself or, under its instructions, by the manufacturer or its authorised representative (Article 30(4)).","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"The Regulation does not apply to products with digital elements to which Regulation (EU) 2017/745, 2017/746 or 2019/2144 applies, products certified under Regulation (EU) 2018/1139, equipment within the scope of Directive 2014/90/EU, certain identical spare parts, products developed or modified exclusively for national security or defence purposes, and products specifically designed to process classified information (Article 2(2), (3), (4), (6) and (7)).","evidenceIds":["e11","e12","e13","e14","e15"]},{"text":"For products covered by other Union rules on the same risks, the Commission may specify by delegated act that application of the Regulation is limited or excluded (Article 2(5)).","evidenceIds":["e16"]}],"timing":[{"text":"Before the product is placed on the market.","evidenceIds":["e3"]},{"text":"The Regulation applies from 11 December 2027 (Article 71(2)). Article 30 is not among the provisions that apply earlier (Article 14 from 11 September 2026; Chapter IV from 11 June 2026).","evidenceIds":["e17","e18"]},{"text":"Products placed on the market before 11 December 2027 are covered only if they are substantially modified from that date (Article 69(2)). The derogation in Article 69(3) concerns only the Article 14 obligations.","evidenceIds":["e19","e20"]}],"limitations":["Whether a given software product is covered, or who is its manufacturer, is not decided here; that includes Flie.","Article 29 makes the CE marking subject to the general principles in Article 30 of Regulation (EC) No 765/2008. That Regulation is not archived and was not read.","No delegated act under Article 2(5) and no implementing act under Article 30(6) was found in the archive; whether one exists is UNKNOWN.","Read in the archived Dutch consolidated text, which is for information only; the authentic Official Journal text, corrigenda, delegated and implementing acts and later amendments are not archived. The English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-c5d12a90-a39d-4c72-9b56-8e21d4f9a000

- inputSha256: `a53c259028dd58da283248b020df8741a1df1ba7b0aad17ec820f342aac764e4`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-2457267a355bf37f9d3170d7 (context), eu-construction-products-regulation-305-2011/p-bbdf6f0e1d06c809a7d446a6 (cited), eu-construction-products-regulation-305-2011/p-1977f3824c7beae5273a959d (context), eu-construction-products-regulation-305-2011/p-24447f15d815cb6ccb71dcc8 (context), eu-construction-products-regulation-305-2011/p-6da735cd94bc537ff30d551c (cited), eu-construction-products-regulation-305-2011/p-d963b48e798833029cd0b3b7 (context), eu-construction-products-regulation-305-2011/p-1ad1fd343adb27cf46189bfa (cited), eu-construction-products-regulation-305-2011/p-87432543e1424e29c42dd832 (context), eu-construction-products-regulation-305-2011/p-c3910e0e3fb94c43ea34a5e4 (context), eu-construction-products-regulation-305-2011/p-a39c7382efb235c5d9cb52a5 (cited), eu-construction-products-regulation-305-2011/p-207cc40094fed988e22b6f34 (cited), eu-construction-products-regulation-305-2011/p-87108e84f0fba0e0bceb9d31 (context), eu-construction-products-regulation-305-2011/p-660343a3d5673f67601c8d5e (context), eu-construction-products-regulation-305-2011/p-8e1686134e6ec20da0b19ef3 (cited), eu-construction-products-regulation-305-2011/p-fe63ab735fc3d03de8f81ddd (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (cited), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (context), eu-construction-products-regulation-2024-3110/p-9e93fdff5ab50b23d24ec7d7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c5d12a90-a39d-4c72-9b56-8e21d4f9a000","kind":"obligation","title":"Regulation 305/2011, Article 7: a copy of the declaration of performance must be supplied, on paper or electronically, for each product made available on the market, and on paper if the recipient asks for it (legacy products only)","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-bbdf6f0e1d06c809a7d446a6","quote":"Van elk product dat op de markt wordt aangeboden, wordt op papier of in elektronische vorm een exemplaar van de prestatieverklaring verstrekt."},{"id":"e2","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-bbdf6f0e1d06c809a7d446a6","quote":"Indien echter een partij van hetzelfde product aan een enkele gebruiker wordt geleverd, mag deze vergezeld gaan van één enkel exemplaar van de prestatieverklaring op papier of in elektronische vorm."},{"id":"e3","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-bbdf6f0e1d06c809a7d446a6","quote":"Indien de ontvanger dat wenst, wordt een exemplaar van de prestatieverklaring op papier verstrekt."},{"id":"e4","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-6da735cd94bc537ff30d551c","quote":"Zij zorgen ervoor dat de fabrikant de in artikel 11, lid 1, tweede alinea, bedoelde technische documentatie heeft opgesteld, dat de prestatieverklaring conform de artikelen 4 en 6 is, dat op het product indien vereist de CE-markering is aangebracht en dat het product vergezeld gaat van de vereiste documenten, en dat de fabrikant voldoet aan de voorschriften van artikel 11, leden 4 en 5."},{"id":"e5","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-1ad1fd343adb27cf46189bfa","quote":"Alvorens een bouwproduct op de markt aan te bieden, zorgen distributeurs ervoor dat op het product, waar vereist, de CE-markering is aangebracht en dat het vergezeld gaat van de krachtens deze verordening vereiste documenten"},{"id":"e6","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-a39c7382efb235c5d9cb52a5","quote":"Indien een bouwproduct onder een geharmoniseerde norm valt of in overeenstemming is met een daarvoor verstrekte Europese technische beoordeling, stelt de fabrikant een prestatieverklaring op wanneer een dergelijk product in de handel wordt gebracht."},{"id":"e7","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-207cc40094fed988e22b6f34","quote":"kan een fabrikant in afwijking van artikel 4, lid 1, bij het in de handel brengen van een onder een geharmoniseerde norm vallend bouwproduct afzien van de opstelling van een prestatieverklaring wanneer:"},{"id":"e8","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-8e1686134e6ec20da0b19ef3","quote":"„het op de markt aanbieden” : het in het kader van een handelsactiviteit, al dan niet tegen betaling, verstrekken van een bouwproduct met het oog op distributie of gebruik op de uniale markt;"},{"id":"e9","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-bbdf6f0e1d06c809a7d446a6","quote":"De prestatieverklaring wordt verstrekt in de taal of talen die de lidstaat waar het product op de markt wordt aangeboden, voorschrijft."},{"id":"e10","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen."},{"id":"e11","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken."},{"id":"e12","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Europese beoordelingsdocumenten waarvan de referentienummers uiterlijk op 8 januari 2026 in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, blijven geldig tot 9 januari 2031, tenzij ze om andere redenen zijn vervallen."},{"id":"e13","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-bbdf6f0e1d06c809a7d446a6","quote":"In afwijking van de leden 1 en 2 mag het exemplaar van de prestatieverklaring onder de door de Commissie bij gedelegeerde handelingen overeenkomstig artikel 60 vast te stellen voorwaarden op een website ter beschikking worden gesteld. Deze voorwaarden garanderen onder meer dat de prestatieverklaring ten minste voor de in artikel 11, lid 2, bedoelde periode beschikbaar blijft."},{"id":"e14","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b00b697c73e5c88ab1c28501","quote":"Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040."}],"actor":{"text":"Economic operator that makes the construction product available on the market. Article 7(1) is written in the passive and names no actor; this is derived from the duties of importers (Article 13(2)) and distributors (Article 14(2)) to ensure that the required documents accompany the product.","evidenceIds":["e1","e4","e5"]},"action":{"text":"Must supply a copy of the declaration of performance, on paper or in electronic form, for each product that is made available on the market. Must supply a paper copy if the recipient wishes it.","evidenceIds":["e1","e3"]},"conditions":[{"text":"A declaration of performance has to exist: the manufacturer must draw it up when placing on the market a product that is covered by a harmonised standard or conforms to a European technical assessment issued for it (Article 4(1)), unless it lawfully relied on a derogation in Article 5.","evidenceIds":["e6","e7"]},{"text":"The product is made available on the market: supplied for distribution or use on the Union market in the course of a commercial activity, whether or not in return for payment (Article 2(16)).","evidenceIds":["e8"]},{"text":"The declaration must be supplied in the language or languages required by the Member State where the product is made available (Article 7(4)).","evidenceIds":["e9"]},{"text":"The product is covered by a harmonised standard whose reference is in the list published under Article 17(5) of Regulation (EU) No 305/2011 and that was in force on 8 January 2026, as long as that standard has not been withdrawn; OR by a European assessment document whose reference was in the Article 22 list by 8 January 2026 and that is still valid. The articles of Regulation 305/2011 that remain, including Article 7, apply only to those products (Regulation (EU) 2024/3110, Article 95(3), (4) and (8)).","evidenceIds":["e10","e11","e12"]}],"exceptions":[{"text":"Where a batch of the same product is supplied to a single user, it may be accompanied by one single copy of the declaration of performance, on paper or in electronic form.","evidenceIds":["e2"]},{"text":"By derogation from Article 7(1) and (2), the copy may be made available on a website, under conditions that the Commission sets by delegated act. Those conditions must ensure, among other things, that the declaration remains available for at least the period in Article 11(2) (Article 7(3)).","evidenceIds":["e13"]}],"timing":[{"text":"Article 7 is among the provisions of Regulation (EU) No 305/2011 that were kept when the rest was repealed from 8 January 2026; repeal follows from 8 January 2040 (Regulation (EU) 2024/3110, Article 94).","evidenceIds":["e14"]},{"text":"A European assessment document that keeps a product in the legacy regime remains valid until 9 January 2031, unless it lapses earlier for another reason (Article 95(4)).","evidenceIds":["e12"]}],"limitations":["UNKNOWN: which products are still in the legacy regime. The Article 17(5) list is only partly archived: Implementing Decision (EU) 2019/451 as published (annex entries 1 to 6 and Annex II) and Implementing Decision (EU) 2026/284 (entries 13 to 17). The main list (OJ C 92 of 9 March 2018, p. 139) and entries 7 to 12 are not archived. The Article 22 list of European assessment documents is not archived either.","Implementing Decision (EU) 2026/284 added entries 13 to 17 to the Article 17(5) list with effect from 9 February 2026, after the date of 8 January 2026 in Article 95(3). The archived texts do not say how products covered only by those later entries fit the wording of Article 95(3) and (8): UNKNOWN.","For products governed by Regulation (EU) 2024/3110 that Regulation has its own rules, which are not covered here (Article 16 on supplying the declaration of performance and conformity). When they start to apply to a product family depends on implementing acts (Article 95(9)); that was not established for any family.","UNKNOWN: the conditions for the website route. No delegated act under Article 7(3) was found in the archive, so whether a given website meets the conditions cannot be determined here.","UNKNOWN: which language or languages Belgium requires for the declaration of performance under Article 7(4). No such provision was found in the archive.","Regulation 305/2011 was read in the archived Dutch consolidation dated 29 May 2026, which has no legal force of its own; the English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-c8d1b3e4-a72c-4bd9-8e61-dc39a7b20009

- inputSha256: `f057a4bd40cd70b23a8af360c5f762fed749daaea234087016826d9762eff29f`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-91b6952c001441ff45b093f6 (context), eu-construction-products-regulation-305-2011/p-6e90ffcb715feae6d942a0e0 (cited), eu-construction-products-regulation-305-2011/p-94c50eb987d20c318053d11b (cited), eu-construction-products-regulation-305-2011/p-87108e84f0fba0e0bceb9d31 (context), eu-construction-products-regulation-305-2011/p-2457267a355bf37f9d3170d7 (cited), eu-construction-products-regulation-305-2011/p-bbdf6f0e1d06c809a7d446a6 (context), eu-construction-products-regulation-305-2011/p-60e46085affd611f54d758d4 (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (cited), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (context), eu-construction-products-regulation-2024-3110/p-9e93fdff5ab50b23d24ec7d7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c8d1b3e4-a72c-4bd9-8e61-dc39a7b20009","kind":"exception","title":"Regulation 305/2011, Annex III section 2: the manufacturer may depart from the layout of the model declaration of performance if the Article 6 information stays clear, complete and coherent (legacy products only)","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-6e90ffcb715feae6d942a0e0","quote":"Op voorwaarde dat de verplichte informatie op grond van artikel 6 van Verordening (EU) nr. 305/2011 bij het opstellen van een prestatieverklaring op duidelijke, volledige en coherente wijze wordt verstrekt, is het mogelijk om:"},{"id":"e2","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-6e90ffcb715feae6d942a0e0","quote":"een andere opmaak dan in het model aan te houden;"},{"id":"e3","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-6e90ffcb715feae6d942a0e0","quote":"punten in het model samen te voegen en deze gebundeld te presenteren;"},{"id":"e4","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-6e90ffcb715feae6d942a0e0","quote":"de punten in het model in een andere volgorde te presenteren of gebruik te maken van één of meer tabellen;"},{"id":"e5","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-6e90ffcb715feae6d942a0e0","quote":"punten die niet relevant zijn voor het product waar een prestatieverklaring voor wordt opgesteld, weg te laten."},{"id":"e6","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-6e90ffcb715feae6d942a0e0","quote":"de punten ongenummerd in te dienen."},{"id":"e7","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-2457267a355bf37f9d3170d7","quote":"De prestatieverklaring wordt opgesteld volgens het model in bijlage III."},{"id":"e8","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-6e90ffcb715feae6d942a0e0","quote":"Bij het opstellen van een prestatieverklaring moet de fabrikant:\n1.\nde teksten en koppen uit het model overnemen die niet tussen vierkante haken staan;\n2.\nde lege tekstvakken en vierkante haken vervangen door de benodigde informatie."},{"id":"e9","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-94c50eb987d20c318053d11b","quote":"Als een fabrikant één enkele prestatieverklaring voor verschillende producttypen wil indienen, moeten minimaal de volgende onderdelen voor iedere productvariant apart en duidelijk worden vermeld: het nummer van de prestatieverklaring, de identificatiecode onder punt 1 en de aangegeven prestatie(s) onder punt 7."},{"id":"e10","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen."},{"id":"e11","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken."},{"id":"e12","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Europese beoordelingsdocumenten waarvan de referentienummers uiterlijk op 8 januari 2026 in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, blijven geldig tot 9 januari 2031, tenzij ze om andere redenen zijn vervallen."},{"id":"e13","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b00b697c73e5c88ab1c28501","quote":"Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040."}],"actor":{"text":"Manufacturer","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"May, when drawing up a declaration of performance, use a layout other than the model, combine points of the model, present the points in a different order or in one or more tables, leave out points that are not relevant for the product, or leave the points unnumbered.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"The information required by Article 6 of Regulation 305/2011 is given in a clear, complete and coherent way.","evidenceIds":["e1"]},{"text":"The model in Annex III remains the basis (Article 6(4)). The general instructions still require the manufacturer to copy the texts and headings of the model that are not in square brackets and to replace the empty text fields and square brackets with the necessary information.","evidenceIds":["e7","e8"]},{"text":"Where one declaration covers several product types, at least these items must be stated separately and clearly for each product variant: the number of the declaration, the identification code under point 1 and the declared performance under point 7.","evidenceIds":["e9"]},{"text":"The product is covered by a harmonised standard whose reference is in the list published under Article 17(5) of Regulation (EU) No 305/2011 and that was in force on 8 January 2026, as long as that standard has not been withdrawn; OR by a European assessment document whose reference was in the Article 22 list by 8 January 2026 and that is still valid. The articles of Regulation 305/2011 that remain, including Article 6, which prescribes the Annex III model, apply only to those products (Regulation (EU) 2024/3110, Article 95(3), (4) and (8)).","evidenceIds":["e10","e11","e12"]}],"timing":[{"text":"Annex III is among the provisions of Regulation (EU) No 305/2011 that were kept when the rest was repealed from 8 January 2026; it is repealed from 8 January 2040 (Regulation (EU) 2024/3110, Article 94).","evidenceIds":["e13"]},{"text":"A European assessment document that keeps a product in the legacy regime remains valid until 9 January 2031, unless it lapses earlier for another reason (Article 95(4)).","evidenceIds":["e12"]}],"limitations":["UNKNOWN: which products are still in the legacy regime. The Article 17(5) list is only partly archived: Implementing Decision (EU) 2019/451 as published (annex entries 1 to 6 and Annex II) and Implementing Decision (EU) 2026/284 (entries 13 to 17). The main list (OJ C 92 of 9 March 2018, p. 139) and entries 7 to 12 are not archived. The Article 22 list of European assessment documents is not archived either.","Implementing Decision (EU) 2026/284 added entries 13 to 17 to the Article 17(5) list with effect from 9 February 2026, after the date of 8 January 2026 in Article 95(3). The archived texts do not say how products covered only by those later entries fit the wording of Article 95(3) and (8): UNKNOWN.","For products governed by Regulation (EU) 2024/3110 that Regulation has its own rules, which are not covered here (its declaration of performance and conformity is a different document). When they start to apply to a product family depends on implementing acts (Article 95(9)); that was not established for any family.","The duty for one declaration that covers several variants has its own record (lk-f2a6c9d1-a72c-4bd9-8e61-dc39a7b2000a).","Article 95(8) of Regulation 2024/3110 lists articles, not annexes; that Annex III is limited to legacy products follows from its use through Article 6(4).","Regulation 305/2011 was read in the archived Dutch consolidation dated 29 May 2026, which has no legal force of its own; the English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002

- inputSha256: `389a11400109feb72bb10c2f3dee861cd0482f623190f372e75481deeb192880`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-d4fef4314664ab4e5830bc4b (context), eu-construction-products-regulation-305-2011/p-dcb68ae8096fae7c27cef5cb (cited), eu-construction-products-regulation-305-2011/p-621816e026078526076cc968 (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (cited), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (context), economic-law-code-2013/p-a2558c21d2d67dfdad41813b (context), economic-law-code-2013/p-6a477824d9305f5fd7385fb1 (cited), economic-law-code-2013/p-5e11316f9233b32701abb0de (context), economic-law-code-2013/p-19a2c80065603be6ebfb10e5 (context), economic-law-code-2013/p-a30738163014614f6839f9d0 (cited), economic-law-code-2013/p-badc45cbcb7b8c73777959cb (context), eu-construction-products-regulation-305-2011/p-24447f15d815cb6ccb71dcc8 (context), eu-construction-products-regulation-305-2011/p-6da735cd94bc537ff30d551c (cited), eu-construction-products-regulation-305-2011/p-d963b48e798833029cd0b3b7 (context), eu-construction-products-regulation-305-2011/p-1ad1fd343adb27cf46189bfa (cited), eu-construction-products-regulation-305-2011/p-87432543e1424e29c42dd832 (context), eu-construction-products-regulation-2024-3110/p-9e93fdff5ab50b23d24ec7d7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002","kind":"obligation","title":"Regulation 305/2011, Article 11(6): the manufacturer must ensure that a product it makes available is accompanied by instructions and safety information in the language determined by the Member State (legacy products only)","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-dcb68ae8096fae7c27cef5cb","quote":"Fabrikanten zien erop toe dat wanneer zij een bouwproduct op de markt aanbieden, het product vergezeld gaat van instructies en informatie aangaande de veiligheid, in een taal, zoals bepaald door de betrokken lidstaat, die de gebruikers gemakkelijk kunnen begrijpen."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen."},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken."},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Europese beoordelingsdocumenten waarvan de referentienummers uiterlijk op 8 januari 2026 in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, blijven geldig tot 9 januari 2031, tenzij ze om andere redenen zijn vervallen."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-6a477824d9305f5fd7385fb1","quote":"Voor de producten bestemd voor consumenten zijn de etikettering en de informatie die dwingend voorgeschreven zijn bij dit boek en bij zijn uitvoeringsbesluiten, de gebruiksaanwijzingen en de garantiebewijzen minstens gesteld in een voor de gemiddelde consument begrijpelijke taal, gelet op het taalgebied waar de producten of diensten op de markt worden gebracht. Ten aanzien van de andere producten geldt dezelfde verplichting behalve indien de besluiten die ter uitvoering van de artikelen IX.4 en IX.5 genomen worden, in afwijkende voorwaarden voorzien."},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-a30738163014614f6839f9d0","quote":"Ten aanzien van producten en diensten waarvoor specifieke reglementering inzake veiligheid geldt, is dit boek alleen van toepassing voor de risico's die niet gereglementeerd worden in die specifieke reglementering."},{"id":"e7","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-6da735cd94bc537ff30d551c","quote":"Importeurs zien erop toe dat wanneer zij een bouwproduct op de markt aanbieden, het product vergezeld gaat van instructies en informatie aangaande de veiligheid, in een taal bepaald door de betrokken lidstaat, die de gebruikers gemakkelijk kunnen begrijpen."},{"id":"e8","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-1ad1fd343adb27cf46189bfa","quote":"Alvorens een bouwproduct op de markt aan te bieden, zorgen distributeurs ervoor dat op het product, waar vereist, de CE-markering is aangebracht en dat het vergezeld gaat van de krachtens deze verordening vereiste documenten en van instructies en veiligheidsinformatie in een taal bepaald door de betrokken lidstaat, die gebruikers gemakkelijk kunnen begrijpen,"},{"id":"e9","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b00b697c73e5c88ab1c28501","quote":"Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040."}],"actor":{"text":"Manufacturer","evidenceIds":["e1"]},"action":{"text":"Must ensure, when making a construction product available on the market, that the product is accompanied by instructions and safety information in a language determined by the Member State concerned that users can easily understand.","evidenceIds":["e1"]},"conditions":[{"text":"The product is covered by a harmonised standard whose reference is in the list published under Article 17(5) of Regulation (EU) No 305/2011 and that was in force on 8 January 2026, as long as that standard has not been withdrawn; OR by a European assessment document whose reference was in the Article 22 list by 8 January 2026 and that is still valid. The articles of Regulation 305/2011 that remain, including Articles 11, 13 and 14, apply only to those products (Regulation (EU) 2024/3110, Article 95(3), (4) and (8)).","evidenceIds":["e2","e3","e4"]},{"text":"Belgium: Article IX.9 of the Code of Economic Law requires instructions for use of products intended for consumers to be at least in a language that the average consumer understands, given the language area where the products are placed on the market. The same applies to other products unless decrees under Articles IX.4 and IX.5 provide otherwise. Where specific safety rules exist for a product, Book IX applies only to risks that those rules do not regulate (Article IX.1).","evidenceIds":["e5","e6"]},{"text":"Importers have a parallel duty when they make a construction product available (Article 13(4)), and distributors must check before making it available that these instructions and safety information accompany it (Article 14(2)). Those duties are not worked out here.","evidenceIds":["e7","e8"]}],"timing":[{"text":"Article 11 is among the provisions of Regulation (EU) No 305/2011 that were kept when the rest was repealed from 8 January 2026; it is repealed from 8 January 2040 (Regulation (EU) 2024/3110, Article 94).","evidenceIds":["e9"]},{"text":"A European assessment document that keeps a product in the legacy regime remains valid until 9 January 2031, unless it lapses earlier for another reason (Article 95(4)).","evidenceIds":["e4"]}],"limitations":["UNKNOWN: which products are still in the legacy regime. The Article 17(5) list is only partly archived: Implementing Decision (EU) 2019/451 as published (annex entries 1 to 6 and Annex II) and Implementing Decision (EU) 2026/284 (entries 13 to 17). The main list (OJ C 92 of 9 March 2018, p. 139) and entries 7 to 12 are not archived. The Article 22 list of European assessment documents is not archived either.","Implementing Decision (EU) 2026/284 added entries 13 to 17 to the Article 17(5) list with effect from 9 February 2026, after the date of 8 January 2026 in Article 95(3). The archived texts do not say how products covered only by those later entries fit the wording of Article 95(3) and (8): UNKNOWN.","For products governed by Regulation (EU) 2024/3110 that Regulation has its own rules, which are not covered here. When they start to apply to a product family depends on implementing acts (Article 95(9)); that was not established for any family.","UNKNOWN: whether Article IX.9 of the Belgian Code of Economic Law is the determination of the language that Article 11(6) refers to, or whether another Belgian rule makes it. The archived text of Article IX.9 does not mention Regulation 305/2011.","Regulation 305/2011 was read in the archived Dutch consolidation dated 29 May 2026, which has no legal force of its own; the English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009

- inputSha256: `8bdb846b94f3cf4aa94c2748ab51a4bcdcb9e790c8e1e8059720fd9d797fb687`
- dependencyDigests: `{"lk-a9c4b8e3-c48a-49e1-8d72-b7c1a6e20008": "ed2c4b89e96e44de55cf1a52df5c53e3485900e0c14fec890d2adf174ddf287c"}`
- passages: eu-construction-products-regulation-305-2011/p-94c50eb987d20c318053d11b (context), eu-construction-products-regulation-305-2011/p-60e46085affd611f54d758d4 (cited), eu-construction-products-regulation-305-2011/p-7af5ab6bd41d10bc9f74ef15 (context), eu-construction-products-regulation-305-2011/p-c3910e0e3fb94c43ea34a5e4 (context), eu-construction-products-regulation-305-2011/p-a39c7382efb235c5d9cb52a5 (cited), eu-construction-products-regulation-305-2011/p-207cc40094fed988e22b6f34 (context), eu-construction-products-regulation-305-2011/p-87108e84f0fba0e0bceb9d31 (context), eu-construction-products-regulation-305-2011/p-2457267a355bf37f9d3170d7 (cited), eu-construction-products-regulation-305-2011/p-bbdf6f0e1d06c809a7d446a6 (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (cited), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (context), eu-construction-products-regulation-2024-3110/p-9e93fdff5ab50b23d24ec7d7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009","kind":"exception","title":"Regulation 305/2011, Annex III, instructions for point 7: performance, in particular structural behaviour, may be expressed by reference to product documents or structural design calculations if these are attached to the declaration of performance (legacy products only)","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-60e46085affd611f54d758d4","quote":"De prestatie, met name wat het structureel gedrag van een bouwproduct betreft, mag echter worden uitgedrukt door te verwijzen naar de respectieve productdocumenten of de berekeningen voor het structureel ontwerp."},{"id":"e2","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-60e46085affd611f54d758d4","quote":"In dit geval moeten de desbetreffende documenten bij de prestatieverklaring worden gevoegd."},{"id":"e3","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-a39c7382efb235c5d9cb52a5","quote":"Indien een bouwproduct onder een geharmoniseerde norm valt of in overeenstemming is met een daarvoor verstrekte Europese technische beoordeling, stelt de fabrikant een prestatieverklaring op wanneer een dergelijk product in de handel wordt gebracht."},{"id":"e4","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-60e46085affd611f54d758d4","quote":"De prestatie moet op duidelijke en expliciete wijze worden aangegeven. Daarom mag de prestatie in de prestatieverklaring niet worden beschreven door uitsluitend een berekeningsformule op te nemen die door de ontvangers dient te worden toegepast."},{"id":"e5","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-60e46085affd611f54d758d4","quote":"Voorts moeten de in de referentiedocumenten aangegeven prestatieniveaus of -klassen in de eigenlijke prestatieverklaring worden weergegeven; deze mogen in de prestatieverklaring bijgevolg niet uitsluitend worden weergegeven door simpele verwijzingen naar die documenten."},{"id":"e6","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-2457267a355bf37f9d3170d7","quote":"De prestatieverklaring wordt opgesteld volgens het model in bijlage III."},{"id":"e7","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen."},{"id":"e8","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken."},{"id":"e9","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Europese beoordelingsdocumenten waarvan de referentienummers uiterlijk op 8 januari 2026 in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, blijven geldig tot 9 januari 2031, tenzij ze om andere redenen zijn vervallen."},{"id":"e10","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b00b697c73e5c88ab1c28501","quote":"Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040."}],"actor":{"text":"Manufacturer drawing up a declaration of performance","evidenceIds":["e1","e2","e3"]},"action":{"text":"May express the performance of the product, in particular its structural behaviour, by referring to the respective product documents or the structural design calculations. Must then attach the documents concerned to the declaration of performance.","evidenceIds":["e1","e2"]},"conditions":[{"text":"This is an exception (\"echter\") to the preceding instructions: performance must be stated clearly and explicitly, not only by a calculation formula for the recipient to apply, and not only by simple references to reference documents.","evidenceIds":["e1","e4","e5"]},{"text":"The declaration of performance is drawn up according to the model in Annex III (Article 6(4)); this rule is part of the instructions to that model.","evidenceIds":["e6"]},{"text":"The product is covered by a harmonised standard whose reference is in the list published under Article 17(5) of Regulation (EU) No 305/2011 and that was in force on 8 January 2026, as long as that standard has not been withdrawn; OR by a European assessment document whose reference was in the Article 22 list by 8 January 2026 and that is still valid. The articles of Regulation 305/2011 that remain, including Article 6, which prescribes the Annex III model, apply only to those products (Regulation (EU) 2024/3110, Article 95(3), (4) and (8)).","evidenceIds":["e7","e8","e9"]}],"timing":[{"text":"Annex III is among the provisions of Regulation (EU) No 305/2011 that were kept when the rest was repealed from 8 January 2026; repeal follows from 8 January 2040 (Regulation (EU) 2024/3110, Article 94).","evidenceIds":["e10"]},{"text":"A European assessment document that keeps a product in the legacy regime remains valid until 9 January 2031, unless it lapses earlier for another reason (Article 95(4)).","evidenceIds":["e9"]}],"limitations":["UNKNOWN: which products are still in the legacy regime. The Article 17(5) list is only partly archived: Implementing Decision (EU) 2019/451 as published (annex entries 1 to 6 and Annex II) and Implementing Decision (EU) 2026/284 (entries 13 to 17). The main list (OJ C 92 of 9 March 2018, p. 139) and entries 7 to 12 are not archived. The Article 22 list of European assessment documents is not archived either.","Implementing Decision (EU) 2026/284 added entries 13 to 17 to the Article 17(5) list with effect from 9 February 2026, after the date of 8 January 2026 in Article 95(3). The archived texts do not say how products covered only by those later entries fit the wording of Article 95(3) and (8): UNKNOWN.","For products governed by Regulation (EU) 2024/3110 that Regulation has its own rules, which are not covered here (its declaration of performance and conformity is a different document). When they start to apply to a product family depends on implementing acts (Article 95(9)); that was not established for any family.","The permission and the duty to attach are kept in one record because the text allows the reference only together with the attached documents.","The archived text does not define \"product documents\" and gives structural behaviour as the main example (\"met name\"), not as the only case.","Article 95(8) of Regulation 2024/3110 lists articles, not annexes; that Annex III is limited to legacy products follows from its use through Article 6(4).","Regulation 305/2011 was read in the archived Dutch consolidation dated 29 May 2026, which has no legal force of its own; the English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-a9c4b8e3-c48a-49e1-8d72-b7c1a6e20008","evidenceIds":["e1"],"note":"The instructions for point 7 allow this way of expressing performance as an exception to the rule that performance must be stated explicitly in the declaration itself."}]}
```

## lk-f6a20c91-c48a-49e1-8d72-b7c1a6e20007

- inputSha256: `a9304292ca749157453f067ce6a4c255f1e0da8c56b3a64673a832532b281f45`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-94c50eb987d20c318053d11b (context), eu-construction-products-regulation-305-2011/p-60e46085affd611f54d758d4 (cited), eu-construction-products-regulation-305-2011/p-7af5ab6bd41d10bc9f74ef15 (context), eu-construction-products-regulation-305-2011/p-c3910e0e3fb94c43ea34a5e4 (context), eu-construction-products-regulation-305-2011/p-a39c7382efb235c5d9cb52a5 (cited), eu-construction-products-regulation-305-2011/p-207cc40094fed988e22b6f34 (context), eu-construction-products-regulation-305-2011/p-87108e84f0fba0e0bceb9d31 (cited), eu-construction-products-regulation-305-2011/p-2457267a355bf37f9d3170d7 (cited), eu-construction-products-regulation-305-2011/p-bbdf6f0e1d06c809a7d446a6 (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (cited), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (context), eu-construction-products-regulation-2024-3110/p-9e93fdff5ab50b23d24ec7d7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f6a20c91-c48a-49e1-8d72-b7c1a6e20007","kind":"obligation","title":"Regulation 305/2011, Article 6(3) and Annex III point 7: the declaration of performance must list the essential characteristics for the intended use with the declared performance, and \"NPD\" where none is declared, but not for every characteristic (legacy products only)","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-60e46085affd611f54d758d4","quote":"de lijst van essentiële kenmerken die voor het/de onder punt 2 aangegeven beoogde gebruik(en) in de geharmoniseerde technische specificatie zijn bepaald, en"},{"id":"e2","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-60e46085affd611f54d758d4","quote":"de aangegeven prestatie voor elk essentieel kenmerk vermeld in niveaus, klassen of in een beschrijving met betrekking tot deze kenmerken."},{"id":"e3","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-60e46085affd611f54d758d4","quote":"Voor kenmerken waar geen prestatie voor is aangegeven, moeten de letters „NPD” (No Performance Determined — geen prestatie bepaald) worden vermeld."},{"id":"e4","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-a39c7382efb235c5d9cb52a5","quote":"Indien een bouwproduct onder een geharmoniseerde norm valt of in overeenstemming is met een daarvoor verstrekte Europese technische beoordeling, stelt de fabrikant een prestatieverklaring op wanneer een dergelijk product in de handel wordt gebracht."},{"id":"e5","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-87108e84f0fba0e0bceb9d31","quote":"de lijst van essentiële kenmerken die voor het aangegeven beoogde gebruik in de geharmoniseerde technische specificatie zijn bepaald;"},{"id":"e6","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-2457267a355bf37f9d3170d7","quote":"de in de lijst vermelde essentiële kenmerken waarvoor geen prestaties zijn aangegeven, de letters „NPD” (No Performance Determined — geen prestatie bepaald);"},{"id":"e7","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-2457267a355bf37f9d3170d7","quote":"de prestaties van minstens één essentieel kenmerk van het bouwproduct dat relevant is voor het(de) aangegeven beoogde gebruik(en);"},{"id":"e8","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-2457267a355bf37f9d3170d7","quote":"de prestaties van die essentiële kenmerken van het bouwproduct die verband houden met het beoogde gebruik of de beoogde gebruiksvormen, met inoverwegingneming van de bepalingen met betrekking tot het beoogde gebruik of de beoogde gebruiksvormen waar de fabrikant voornemens is het product op de markt aan te bieden;"},{"id":"e9","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-2457267a355bf37f9d3170d7","quote":"indien voor dat product een Europese technische beoordeling is verstrekt, de prestaties van het bouwproduct in niveaus of klassen, of in een beschrijving, met betrekking tot alle essentiële kenmerken die in de betrokken Europese technische beoordeling zijn aangegeven."},{"id":"e10","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-2457267a355bf37f9d3170d7","quote":"De prestatieverklaring wordt opgesteld volgens het model in bijlage III."},{"id":"e11","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen."},{"id":"e12","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken."},{"id":"e13","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Europese beoordelingsdocumenten waarvan de referentienummers uiterlijk op 8 januari 2026 in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, blijven geldig tot 9 januari 2031, tenzij ze om andere redenen zijn vervallen."},{"id":"e14","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b00b697c73e5c88ab1c28501","quote":"Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040."}],"actor":{"text":"Manufacturer drawing up a declaration of performance","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Must list in the declaration of performance the essential characteristics that the harmonised technical specification lays down for the declared intended use, and give the declared performance for each by level, class or description. Must state the letters \"NPD\" (No Performance Determined) for listed characteristics for which no performance is declared.","evidenceIds":["e1","e2","e3","e5","e6"]},"conditions":[{"text":"NPD cannot be used for every characteristic: the declaration must contain the performance of at least one essential characteristic of the product that is relevant for the declared intended use (Article 6(3)(c)).","evidenceIds":["e7"]},{"text":"The declaration must contain the performance of those essential characteristics that are related to the intended use, taking into consideration the provisions on that intended use where the manufacturer intends to make the product available on the market (Article 6(3)(e)).","evidenceIds":["e8"]},{"text":"Where a European technical assessment has been issued for the product, the declaration must contain the performance, by level, class or description, for all essential characteristics contained in that assessment (Article 6(3)(g)).","evidenceIds":["e9"]},{"text":"The declaration of performance is drawn up according to the model in Annex III (Article 6(4)); this rule is part of the instructions to that model.","evidenceIds":["e10"]},{"text":"The product is covered by a harmonised standard whose reference is in the list published under Article 17(5) of Regulation (EU) No 305/2011 and that was in force on 8 January 2026, as long as that standard has not been withdrawn; OR by a European assessment document whose reference was in the Article 22 list by 8 January 2026 and that is still valid. The articles of Regulation 305/2011 that remain, including Article 6, which prescribes the Annex III model, apply only to those products (Regulation (EU) 2024/3110, Article 95(3), (4) and (8)).","evidenceIds":["e11","e12","e13"]}],"timing":[{"text":"Annex III is among the provisions of Regulation (EU) No 305/2011 that were kept when the rest was repealed from 8 January 2026; repeal follows from 8 January 2040 (Regulation (EU) 2024/3110, Article 94).","evidenceIds":["e14"]},{"text":"A European assessment document that keeps a product in the legacy regime remains valid until 9 January 2031, unless it lapses earlier for another reason (Article 95(4)).","evidenceIds":["e13"]}],"limitations":["UNKNOWN: which products are still in the legacy regime. The Article 17(5) list is only partly archived: Implementing Decision (EU) 2019/451 as published (annex entries 1 to 6 and Annex II) and Implementing Decision (EU) 2026/284 (entries 13 to 17). The main list (OJ C 92 of 9 March 2018, p. 139) and entries 7 to 12 are not archived. The Article 22 list of European assessment documents is not archived either.","Implementing Decision (EU) 2026/284 added entries 13 to 17 to the Article 17(5) list with effect from 9 February 2026, after the date of 8 January 2026 in Article 95(3). The archived texts do not say how products covered only by those later entries fit the wording of Article 95(3) and (8): UNKNOWN.","For products governed by Regulation (EU) 2024/3110 that Regulation has its own rules, which are not covered here (its declaration of performance and conformity is a different document). When they start to apply to a product family depends on implementing acts (Article 95(9)); that was not established for any family.","Belgian or regional provisions that require the performance of a characteristic to be declared for a given intended use were not identified. Whether NPD is allowed for a given characteristic of a given product is therefore UNKNOWN here.","The other content that Article 6(2) and (3) requires in the declaration is not covered here.","Article 95(8) of Regulation 2024/3110 lists articles, not annexes; that Annex III is limited to legacy products follows from its use through Article 6(4).","Regulation 305/2011 was read in the archived Dutch consolidation dated 29 May 2026, which has no legal force of its own; the English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-construction-products-regulation-305-2011 p-fc423f2178b9677ffdab8c7d (context by lk-7e4c2b01-a37b-4ce2-9d81-b6c21f3a0003)

```text
Artikel 38 ter
Prioritering van de beoordeling en verificatie van de prestatiebestendigheid van als crisisrelevante goederen aangemerkte bouwproducten
1.
Dit artikel is van toepassing op bouwproducten die zijn opgenomen in de in artikel 38 bis, lid 1, bedoelde uitvoeringshandeling en die onderworpen zijn aan taken van derden van aangemelde instanties in verband met de beoordeling en verificatie van de prestatiebestendigheid overeenkomstig artikel 28, lid 1.
2.
De aangemelde instanties stellen alles in het werk om verzoeken om taken van derden in verband met de beoordeling en verificatie van de prestatiebestendigheid van in lid 1 bedoelde bouwproducten met voorrang te behandelen, ongeacht of die verzoeken voor of na de activering van de noodprocedures op grond van artikel 38 bis zijn ingediend.
3.
De prioritering van verzoeken om taken van derden in verband met de beoordeling en verificatie van de prestatiebestendigheid van bouwproducten op grond van lid 2 leidt niet tot onevenredige extra kosten voor de fabrikanten die die verzoeken hebben ingediend.
4.
De aangemelde instanties leveren redelijke inspanningen om hun respectieve beoordelings- en verificatiecapaciteiten te vergroten met betrekking tot in lid 1 bedoelde bouwproducten in verband waarmee de aanmelding bij hen is gebeurd.
```

### eu-construction-products-regulation-305-2011 p-0d619f982065a3bb9535f9dd (cited by lk-7e4c2b01-a37b-4ce2-9d81-b6c21f3a0003)

```text
Artikel 38 quater
Beoordeling van de prestaties en prestatieverklaring op basis van normen en gemeenschappelijke specificaties
1.
Wanneer bouwproducten als crisisrelevante goederen zijn aangemerkt, is de Commissie in de volgende gevallen bevoegd om uitvoeringshandelingen vast te stellen waarin passende normen worden opgenomen of gemeenschappelijke specificaties worden bepaald teneinde de methoden en criteria voor de beoordeling van de prestaties van die producten met betrekking tot hun essentiële kenmerken te bestrijken:
a)
wanneer er in het Publicatieblad van de Europese Unie geen referentie overeenkomstig Verordening (EU) nr. 1025/2012 van het Europees Parlement en de Raad ( 3 ) is bekendgemaakt van geharmoniseerde normen die voorzien in de relevante methoden en criteria voor de beoordeling van de prestaties van die producten met betrekking tot hun essentiële kenmerken, en een dergelijke referentie naar verwachting niet binnen een redelijke termijn zal worden bekendgemaakt, of
b)
wanneer ernstige verstoringen van de werking van de interne markt, die hebben geleid tot het activeren van de noodfase voor de interne markt overeenkomstig artikel 18 van Verordening (EU) 2024/2747, de fabrikanten aanzienlijk beperken in hun mogelijkheden om gebruik te maken van de geharmoniseerde normen die in de relevante methoden en criteria voorzien voor de beoordeling van de prestatie van die producten met betrekking tot hun essentiële kenmerken, en waarvan de referenties reeds overeenkomstig Verordening (EU) nr. 1025/2012 in het Publicatieblad van de Europese Unie zijn bekendgemaakt.
2.
In de in lid 1 bedoelde uitvoeringshandelingen wordt de meest geschikte alternatieve technische oplossing vastgesteld voor het verstrekken van prestatiebeoordelingen en prestatieverklaringen overeenkomstig lid 5. Daartoe kunnen referenties van Europese normen of referenties van relevante toepasselijke nationale of internationale normen in die uitvoeringshandelingen worden bekendgemaakt of, indien er geen Europese norm of relevante toepasselijke nationale of internationale norm bestaat, kunnen in die uitvoeringshandelingen gemeenschappelijke specificaties worden vastgesteld.
3.
De in lid 1 van dit artikel bedoelde uitvoeringshandelingen worden vastgesteld volgens de in artikel 64, lid 2 bis, bedoelde onderzoeksprocedure en zijn van toepassing tot de laatste dag van de periode waarin de noodfase voor de interne markt geactiveerd is, tenzij die uitvoeringshandelingen worden gewijzigd of ingetrokken overeenkomstig lid 7 van dit artikel.
4.
Alvorens de in lid 1 van dit artikel bedoelde ontwerpuitvoeringshandeling op te stellen, stelt de Commissie het in artikel 22 van Verordening (EU) nr. 1025/2012 bedoelde comité ervan in kennis dat zij van oordeel is dat aan de voorwaarden van lid 1 van dit artikel is voldaan. Bij het opstellen van die ontwerpuitvoeringshandeling neemt de Commissie de standpunten van relevante instanties of deskundigengroepen die zijn opgezet uit hoofde van deze verordening in aanmerking en raadpleegt zij alle belanghebbenden naar behoren.
5.
Onverminderd de artikelen 4 en 6 kunnen de methoden en criteria die zijn voorzien in de in lid 1 van dit artikel bedoelde normen of gemeenschappelijke specificaties geheel of gedeeltelijk worden gebruikt voor het beoordelen en aangeven van de prestaties van de onder die normen of gemeenschappelijke specificaties vallende bouwproducten met betrekking tot hun essentiële kenmerken. Vanaf de dag na het verstrijken of deactiveren van de noodfase voor de interne markt is het niet langer mogelijk om prestatieverklaringen op basis van de normen of gemeenschappelijke specificaties als bedoeld in de in lid 1 van dit artikel bedoelde uitvoeringshandeling, op te stellen.
6.
In afwijking van artikel 38 bis, lid 3, blijven de prestatieverklaringen voor bouwproducten die in overeenstemming met de in lid 1 van dit artikel bedoelde normen of gemeenschappelijke specificaties in de handel zijn gebracht, geldig na het verstrijken of de intrekking van een op grond van lid 3 van dit artikel vastgestelde uitvoeringshandeling en na het verstrijken of deactiveren van de noodsituatie op de interne markt, tenzij er voldoende redenen zijn om aan te nemen dat bouwproducten die onder die normen of gemeenschappelijke specificaties vallen een risico voor de gezondheid of veiligheid van mensen vormen of de aangegeven prestaties niet leveren.
7.
Wanneer een lidstaat van oordeel is dat een in lid 1 bedoelde norm of gemeenschappelijke specificatie onjuist is wat de methoden en criteria voor de beoordeling van de prestaties met betrekking tot essentiële kenmerken betreft, stelt hij de Commissie daarvan in kennis door middel van een gedetailleerde toelichting. De Commissie beoordeelt die gedetailleerde toelichting en kan zo nodig de uitvoeringshandeling waarin de desbetreffende norm is opgenomen of waarbij de desbetreffende gemeenschappelijke specificatie is vastgesteld, wijzigen of intrekken.
```

### eu-construction-products-regulation-305-2011 p-fe1406cbad7490704ea03d0c (context by lk-7e4c2b01-a37b-4ce2-9d81-b6c21f3a0003)

```text
Artikel 38 quinquies
Prioritering van markttoezichtactiviteiten en wederzijdse bijstand tussen autoriteiten
1.
De lidstaten geven voorrang aan markttoezichtactiviteiten voor bouwproducten die zijn opgenomen in de in artikel 38 bis, lid 1, van deze verordening bedoelde uitvoeringshandeling. De Commissie faciliteert de coördinatie van die prioriteringsinspanningen via het uit hoofde van artikel 29 van Verordening (EU) 2019/1020 van het Europees Parlement en de Raad ( 4 ) ingestelde Unienetwerk voor productconformiteit.
2.
De markttoezichtautoriteiten van de lidstaten zorgen ervoor dat alles in het werk wordt gesteld om bijstand te verlenen aan andere markttoezichtautoriteiten tijdens een noodsituatie op de interne markt, onder meer door deskundigenteams in te zetten en uit te zenden om het personeel van markttoezichtautoriteiten die om bijstand verzoeken tijdelijk te versterken, of door logistieke steun te verlenen, zoals versterking van de testcapaciteit voor bouwproducten die in de uitvoeringshandeling van artikel 38 bis, lid 1, zijn opgenomen.
▼B
HOOFDSTUK VII
AANMELDENDE AUTORITEITENEN AANGEMELDE INSTANTIES
```

### eu-construction-products-regulation-305-2011 p-ec8a77e04073ce27ced9c91a (context by lk-7e4c2b01-a37b-4ce2-9d81-b6c21f3a0003)

```text
Artikel 38
Andere vereenvoudigde procedures
1.
In verband met bouwproducten die onder een geharmoniseerde norm vallen en die afzonderlijk of als maatwerk worden vervaardigd in een niet-seriematig productieproces in antwoord op een specifieke bestelling en in één enkel geïdentificeerd bouwwerk worden geïnstalleerd, kan de fabrikant de in bijlage V bedoelde prestatiebeoordeling van het toepasselijke systeem vervangen door specifieke technische documentatie waaruit blijkt dat het product aan de toepasselijke voorschriften voldoet en dat de gebruikte procedures gelijkwaardig zijn aan de procedures waarin de geharmoniseerde normen voorzien.
2.
Als het in lid 1 bedoelde bouwproduct behoort tot een familie van bouwproducten waarvoor het toepasselijke systeem voor de beoordeling en verificatie van de prestatiebestendigheid systeem 1 + of 1 van bijlage V is, wordt de specifieke technische documentatie geverifieerd door een aangemelde productcertificatie-instantie als bedoeld in bijlage V.
▼M5
HOOFDSTUK VI bis
NOODPROCEDURES
```

### eu-construction-products-regulation-305-2011 p-3fae0e2843764e1bc65203aa (cited by lk-7e4c2b01-a37b-4ce2-9d81-b6c21f3a0003)

```text
Artikel 38 bis
Toepassing van noodprocedures
1.
De artikelen 38 ter tot en met 38 quinquies van deze verordening zijn alleen van toepassing indien de Commissie op grond van artikel 28 van Verordening (EU) 2024/2747 een uitvoeringshandeling met betrekking tot onder deze verordening vallende bouwproducten heeft vastgesteld.
2.
De artikelen 38 ter tot en met 38 quinquies van deze verordening zijn alleen van toepassing op bouwproducten die op grond van artikel 18, lid 4, van Verordening (EU) 2024/2747 als crisisrelevante goederen zijn aangemerkt.
3.
De artikelen 38 ter tot en met 38 quinquies van deze verordening zijn alleen van toepassing tijdens de noodfase voor de interne markt die overeenkomstig artikel 18 van Verordening (EU) 2024/2747 is geactiveerd.
4.
De Commissie kan uitvoeringshandelingen vaststellen met betrekking tot de te nemen corrigerende of beperkende maatregelen, de te volgen procedures en de specifieke etiketterings- en traceerbaarheidsvoorschriften ten aanzien van bouwproducten die overeenkomstig artikel 38 ter en artikel 38 quater in de handel zijn gebracht. Die uitvoeringshandelingen worden volgens de in artikel 64, lid 2 bis, bedoelde onderzoeksprocedure vastgesteld.
```

### eu-construction-products-regulation-2024-3110 p-b00b697c73e5c88ab1c28501 (cited by lk-7e4c2b01-a37b-4ce2-9d81-b6c21f3a0003, lk-86b9c0c1-beec-4bcb-b2bb-c456aef122e1, lk-a4e1b302-e25a-4b13-8c40-8df9b31c0000, lk-a9c4b8e3-c48a-49e1-8d72-b7c1a6e20008, lk-c5d12a90-a39d-4c72-9b56-8e21d4f9a000, lk-c8d1b3e4-a72c-4bd9-8e61-dc39a7b20009, lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002, lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009, lk-f6a20c91-c48a-49e1-8d72-b7c1a6e20007)

```text
Artikel 94
Intrekking
Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040.
Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar deze verordening en worden gelezen volgens de in bijlage XI bij deze verordening opgenomen concordantietabel.
```

### eu-construction-products-regulation-2024-3110 p-a0e7fd422e46bd34110ee851 (cited by lk-7e4c2b01-a37b-4ce2-9d81-b6c21f3a0003, lk-86b9c0c1-beec-4bcb-b2bb-c456aef122e1, lk-a4e1b302-e25a-4b13-8c40-8df9b31c0000, lk-a9c4b8e3-c48a-49e1-8d72-b7c1a6e20008, lk-c5d12a90-a39d-4c72-9b56-8e21d4f9a000, lk-c8d1b3e4-a72c-4bd9-8e61-dc39a7b20009, lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002, lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009, lk-f6a20c91-c48a-49e1-8d72-b7c1a6e20007)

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

### eu-construction-products-regulation-2024-3110 p-d092721a41fab0b38bc03787 (context by lk-7e4c2b01-a37b-4ce2-9d81-b6c21f3a0003, lk-86b9c0c1-beec-4bcb-b2bb-c456aef122e1, lk-a4e1b302-e25a-4b13-8c40-8df9b31c0000, lk-a9c4b8e3-c48a-49e1-8d72-b7c1a6e20008, lk-c5d12a90-a39d-4c72-9b56-8e21d4f9a000, lk-c8d1b3e4-a72c-4bd9-8e61-dc39a7b20009, lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002, lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009, lk-f6a20c91-c48a-49e1-8d72-b7c1a6e20007)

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

### eu-construction-products-regulation-2024-3110 p-9e93fdff5ab50b23d24ec7d7 (context by lk-7e4c2b01-a37b-4ce2-9d81-b6c21f3a0003, lk-86b9c0c1-beec-4bcb-b2bb-c456aef122e1, lk-a4e1b302-e25a-4b13-8c40-8df9b31c0000, lk-a9c4b8e3-c48a-49e1-8d72-b7c1a6e20008, lk-c5d12a90-a39d-4c72-9b56-8e21d4f9a000, lk-c8d1b3e4-a72c-4bd9-8e61-dc39a7b20009, lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002, lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009, lk-f6a20c91-c48a-49e1-8d72-b7c1a6e20007)

```text
Artikel 93
Evaluatie
Uiterlijk op 9 januari 2033, en vervolgens ten minste om de zes jaar, voert de Commissie een evaluatie uit van deze verordening en van de bijdrage ervan aan de werking van de interne markt en de verbetering van de ecologische duurzaamheid van producten en bouwwerken en de gebouwde omgeving. Bij die evaluatie wordt onder meer gekeken naar de samenhang tussen deze verordening en Verordening (EU) 2024/1781 en naar de potentiële ecologische en economische voordelen en het effect van uitgebreide producentenverantwoordelijkheid voor fabrikanten van bepaalde bouwproducten, alsook van de terugname van overtollige en onverkochte producten op het niveau van de Unie. De Commissie evalueert tevens het effect van de toepassing van deze verordening op de marktsituatie voor verschillende categorieën gebruikte producten. De Commissie gaat na of de door de lidstaten opgelegde sancties doeltreffend zijn en of zij leiden tot versnippering van de interne markt. Indien nodig stelt de Commissie voor hoe die sancties kunnen worden geharmoniseerd.
De Commissie legt een verslag over haar belangrijkste bevindingen voor aan het Europees Parlement, de Raad, het Europees Economisch en Sociaal Comité en het Comité van de Regio’s. De lidstaten verstrekken de Commissie de nodige gegevens voor de opstelling van dat verslag.
Indien nodig gaat het verslag vergezeld van een wetgevingsvoorstel tot wijziging van de desbetreffende bepalingen van deze verordening.
```

### eu-construction-products-regulation-305-2011 p-7525164ddf25a8189a7df9b1 (cited by lk-86b9c0c1-beec-4bcb-b2bb-c456aef122e1)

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

### eu-construction-products-regulation-305-2011 p-82682cb35a04b6fa866b93c5 (cited by lk-86b9c0c1-beec-4bcb-b2bb-c456aef122e1)

```text
begindatum van de co-existentieperiode;
c)
einddatum van de co-existentieperiode.
De Commissie maakt alle bijwerkingen van die lijst bekend.
Vanaf de begindatum van de co-existentieperiode kan een geharmoniseerde norm worden gebruikt voor het opstellen van een prestatieverklaring voor een bouwproduct dat onder deze norm valt. Nationale normalisatie-instellingen zijn verplicht de geharmoniseerde normen om te zetten overeenkomstig Richtlijn 98/34/EG.
Onverminderd de artikelen 36 tot en met 38, is vanaf de einddatum van de co-existentieperiode de geharmoniseerde norm de enige wijze voor het opstellen van een prestatieverklaring voor een bouwproduct dat onder deze norm valt.
Na afloop van de co-existentieperiode worden met elkaar strijdige nationale normen ingetrokken en beëindigen de lidstaten de geldigheid van alle met elkaar strijdige nationale bepalingen.
```

### eu-construction-products-regulation-305-2011 p-fcba70975d1bbe4067e5d859 (context by lk-86b9c0c1-beec-4bcb-b2bb-c456aef122e1)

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

### eu-construction-products-regulation-305-2011 p-f75f403bf8766fdac31b6d2a (context by lk-86b9c0c1-beec-4bcb-b2bb-c456aef122e1, lk-a4e1b302-e25a-4b13-8c40-8df9b31c0000)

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

### eu-32026d0284-nl-original p-4caf5d6600b0e7fe0009b0bb (cited by lk-86b9c0c1-beec-4bcb-b2bb-c456aef122e1)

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

### eu-32026d0284-nl-original p-7bab6a0adf3ffd3dd9588eeb (context by lk-86b9c0c1-beec-4bcb-b2bb-c456aef122e1)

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

### eu-32026d0284-nl-original p-0bbd34437fd40b6eaf4159d9 (context by lk-86b9c0c1-beec-4bcb-b2bb-c456aef122e1)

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

### eu-32026d0284-nl-original p-75c638d60c421fae3afddfe9 (cited by lk-86b9c0c1-beec-4bcb-b2bb-c456aef122e1)

```text
Artikel 1
Bijlage I bij Uitvoeringsbesluit (EU) 2019/451 wordt gewijzigd overeenkomstig de bijlage bij dit besluit.
```

### eu-32026d0284-nl-original p-b48186828c2f845fabb0e62a (cited by lk-86b9c0c1-beec-4bcb-b2bb-c456aef122e1)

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

### eu-32026d0284-nl-original p-d8c1b14ed5c0312d77b8fdb6 (cited by lk-86b9c0c1-beec-4bcb-b2bb-c456aef122e1)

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

### eu-32026d0284-nl-original p-9ac1d4dbf47abcc1e3ac5dcf (cited by lk-86b9c0c1-beec-4bcb-b2bb-c456aef122e1)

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

### eu-construction-products-regulation-305-2011 p-d4fef4314664ab4e5830bc4b (context by lk-a4e1b302-e25a-4b13-8c40-8df9b31c0000, lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002)

```text
Artikel 9
Voorschriften en voorwaarden voor het aanbrengen van de CE-markering
1.
De CE-markering wordt zichtbaar, leesbaar en onuitwisbaar op het bouwproduct of op een etiket daarvan aangebracht. Indien dit door de aard van het product niet mogelijk of niet gerechtvaardigd is, wordt de CE-markering aangebracht op de verpakking of in de begeleidende documenten.
2.
De CE-markering wordt gevolgd door de laatste twee cijfers van het jaar waarin zij het eerst werd aangebracht, de naam en het geregistreerde adres van de fabrikant of het identificatiemerk aan de hand waarvan de naam en het adres van de fabrikant zich gemakkelijk en eenduidig laten identificeren, de unieke identificatiecode van het producttype, het referentienummer van de prestatieverklaring, de daarin in niveau of klasse aangegeven prestatie, de verwijzing naar de toegepaste geharmoniseerde technische specificatie, het identificatienummer van de aangemelde instantie, indien van toepassing, en het beoogde gebruik dat is vastgesteld in de toepasselijke geharmoniseerde technische specificatie.
3.
De CE-markering wordt aangebracht voordat het bouwproduct in de handel wordt gebracht. Zij kan worden gevolgd door een pictogram of een ander teken dat in het bijzonder naar een bijzonder risico of gebruik verwijst.
▼M6 —————
▼B
HOOFDSTUK III
VERPLICHTINGEN VAN MARKTDEELNEMERS
```

### eu-construction-products-regulation-305-2011 p-dcb68ae8096fae7c27cef5cb (cited by lk-a4e1b302-e25a-4b13-8c40-8df9b31c0000, lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002)

```text
Artikel 11
Verplichtingen van fabrikanten
1.
Fabrikanten stellen de prestatieverklaring op overeenkomstig de artikelen 4 en 6 en brengen de CE-markering aan overeenkomstig de artikelen 8 en 9.
Fabrikanten stellen, als basis voor de prestatieverklaring, technische documentatie op waarin alle toepasselijke elementen met betrekking tot het vereiste beoordelingssysteem en verificatie van de prestatiebestendigheid worden omschreven.
2.
Fabrikanten bewaren de technische documentatie en de prestatieverklaring tot 10 jaar nadat het bouwproduct in de handel is gebracht.
De Commissie kan bij gedelegeerde handelingen overeenkomstig artikel 60, waar passend, voor elke familie van bouwproducten deze periode wijzigen op grond van de verwachte levensduur of het aandeel van het bouwproduct in de bouwwerken.
3.
Fabrikanten zorgen ervoor dat er procedures worden ingesteld om voor serieproductie de aangegeven prestaties te handhaven. Met veranderingen in het producttype en in de geharmoniseerde technische specificaties wordt op passende wijze rekening gehouden.
Indien dit voor de nauwkeurigheid, betrouwbaarheid en bestendigheid van de aangegeven prestaties van een bouwproduct passend wordt geacht, voeren fabrikanten steekproeven uit op in de handel gebrachte of op de markt aangeboden bouwproducten, onderzoeken zij klachten, non-conforme producten en teruggeroepen producten en houden daarvan zo nodig een register bij, en houden zij de distributeurs op de hoogte van dat toezicht.
4.
Fabrikanten zorgen ervoor dat op hun bouwproducten een type-, partij- of serienummer, dan wel een ander identificatiemiddel wordt aangebracht of, wanneer dit door de omvang of aard van het product niet mogelijk is, dat de vereiste informatie op de verpakking of in een bij het bouwproduct gevoegd document wordt vermeld.
5.
Fabrikanten vermelden hun naam, geregistreerde handelsnaam of geregistreerd handelsmerk en hun contactadres op het bouwproduct of, wanneer dit niet mogelijk is, op de verpakking of in een bij het bouwproduct gevoegd document. Het adres moet één enkele plaats aangeven waarop met de fabrikant contact kan worden gezocht.
6.
Fabrikanten zien erop toe dat wanneer zij een bouwproduct op de markt aanbieden, het product vergezeld gaat van instructies en informatie aangaande de veiligheid, in een taal, zoals bepaald door de betrokken lidstaat, die de gebruikers gemakkelijk kunnen begrijpen.
7.
Fabrikanten die van mening zijn of redenen hebben om aan te nemen dat een door hen in de handel gebracht bouwproduct niet in overeenstemming is met de prestatieverklaring of niet aan andere toepasselijke voorschriften van deze verordening voldoet, nemen onmiddellijk de nodige corrigerende maatregelen om het product conform te maken of zo nodig uit de handel te nemen of terug te roepen. Bovendien brengen fabrikanten, indien het product een risico vertoont, de bevoegde nationale autoriteiten van de lidstaten waar zij het bouwproduct op de markt hebben aangeboden hiervan onmiddellijk op de hoogte, waarbij zij in het bijzonder de non-conformiteit en alle genomen corrigerende maatregelen uitvoerig beschrijven.
8.
```

### eu-construction-products-regulation-305-2011 p-621816e026078526076cc968 (context by lk-a4e1b302-e25a-4b13-8c40-8df9b31c0000, lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002)

```text
Fabrikanten verstrekken op een met redenen omkleed verzoek van een bevoegde nationale autoriteit aan deze autoriteit alle benodigde informatie en documentatie om aan te tonen dat het bouwproduct conform de prestatieverklaring is en aan andere toepasselijke voorschriften van deze verordening voldoet, in een taal die die autoriteit gemakkelijk kan begrijpen. Op verzoek van deze autoriteit verlenen zij medewerking aan alle genomen maatregelen ter uitschakeling van de risico’s van de door hen in de handel gebrachte bouwproducten.
```

### eu-construction-products-regulation-305-2011 p-1ad1fd343adb27cf46189bfa (cited by lk-a4e1b302-e25a-4b13-8c40-8df9b31c0000, lk-c5d12a90-a39d-4c72-9b56-8e21d4f9a000, lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002)

```text
Artikel 14
Verplichtingen van distributeurs
1.
Distributeurs die een bouwproduct op de markt aanbieden, betrachten de nodige zorgvuldigheid in verband met de voorschriften van deze verordening.
2.
Alvorens een bouwproduct op de markt aan te bieden, zorgen distributeurs ervoor dat op het product, waar vereist, de CE-markering is aangebracht en dat het vergezeld gaat van de krachtens deze verordening vereiste documenten en van instructies en veiligheidsinformatie in een taal bepaald door de betrokken lidstaat, die gebruikers gemakkelijk kunnen begrijpen, en dat de fabrikant en de importeur voldoen aan de voorschriften van artikel 11, leden 4 en 5, respectievelijk artikel 13, lid 3.
Indien een distributeur van mening is of redenen heeft om aan te nemen dat een bouwproduct niet in overeenstemming is met de prestatieverklaring of niet aan andere toepasselijke voorschriften van deze verordening voldoet, biedt de distributeur het product niet op de markt aan zolang het niet conform de bijgevoegde prestatieverklaring is en aan de andere toepasselijke voorschriften van deze verordening voldoet of zolang de prestatieverklaring niet is gecorrigeerd. ►C2 Bovendien, brengt de distributeur, indien het product een risico vertoont, de fabrikant of de importeur, en de markttoezichtautoriteiten hiervan op de hoogte. ◄
3.
Gedurende de periode dat een bouwproduct onder zijn verantwoordelijkheid valt, zorgt een distributeur ervoor dat de opslag- en vervoersomstandigheden de conformiteit met de prestatieverklaring en de naleving van andere voorschriften van deze verordening niet in het gedrang brengen.
4.
Distributeurs die van mening zijn of redenen hebben om aan te nemen dat een door hen op de markt aangeboden bouwproduct niet in overeenstemming is met de prestatieverklaring of niet aan andere toepasselijke voorschriften van deze verordening voldoet, zorgen ervoor dat de nodige corrigerende maatregelen worden genomen om het product conform te maken of zo nodig uit de handel te nemen of terug te roepen. Bovendien brengen distributeurs, indien het product een risico vertoont, de bevoegde nationale autoriteiten van de lidstaten waar zij het product op de markt hebben aangeboden hiervan onmiddellijk op de hoogte, waarbij zij in het bijzonder de non-conformiteit en alle genomen corrigerende maatregelen uitvoerig omschrijven.
5.
Distributeurs verstrekken op een met redenen omkleed verzoek van een bevoegde nationale autoriteit aan deze autoriteit alle benodigde informatie en documentatie om aan te tonen dat het product in overeenstemming is met de prestatieverklaring en aan andere toepasselijke voorschriften van deze verordening voldoet, in een taal die die autoriteit gemakkelijk kan begrijpen. Op verzoek van deze autoriteit verlenen zij medewerking aan de uitvoering van alle maatregelen ter uitschakeling van de risico’s van de door hen op de markt aangeboden bouwproducten.
```

### eu-construction-products-regulation-305-2011 p-87432543e1424e29c42dd832 (cited by lk-a4e1b302-e25a-4b13-8c40-8df9b31c0000, lk-c5d12a90-a39d-4c72-9b56-8e21d4f9a000, lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002)

```text
Artikel 15
Gevallen waarin de verplichtingen van fabrikanten van toepassing zijn op importeurs en distributeurs
Een importeur of distributeur wordt beschouwd als fabrikant voor de toepassing van deze verordening en is onderworpen aan de verplichtingen van de fabrikant overeenkomstig artikel 11, wanneer hij een product onder zijn naam of merknaam in de handel brengt of een al in de handel gebracht bouwproduct zodanig wijzigt dat de conformiteit met de prestatieverklaring in het gedrang kan komen.
```

### eu-construction-products-regulation-305-2011 p-94c50eb987d20c318053d11b (cited by lk-a9c4b8e3-c48a-49e1-8d72-b7c1a6e20008, lk-c8d1b3e4-a72c-4bd9-8e61-dc39a7b20009, lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009, lk-f6a20c91-c48a-49e1-8d72-b7c1a6e20007)

```text
Als een fabrikant één enkele prestatieverklaring voor verschillende producttypen wil indienen, moeten minimaal de volgende onderdelen voor iedere productvariant apart en duidelijk worden vermeld: het nummer van de prestatieverklaring, de identificatiecode onder punt 1 en de aangegeven prestatie(s) onder punt 7.
3. INSTRUCTIES VOOR HET INVULLEN VAN HET FORMULIER
Punt in het model
Instructie
Nummer van de prestatieverklaring
Dit betreft het referentienummer van de prestatieverklaring als bedoeld in artikel 9, lid 2, van Verordening (EU) nr. 305/2011.
De fabrikant kan dit nummer zelf bepalen.
Dit mag hetzelfde nummer zijn als de unieke identificatiecode van het producttype vermeld onder punt 1 in het model.
Punt 1
Vermeld de unieke identificatiecode van het producttype waarnaar wordt verwezen in artikel 6, lid 2, onder a), van Verordening (EU) nr. 305/2011.
In artikel 9, lid 2, van Verordening (EU) nr. 305/2011 wordt de unieke identificatiecode die door de fabrikant is vastgesteld en die volgt op de CE-markering, gekoppeld aan het producttype en daarmee aan de reeks prestatieniveaus en -klassen van een bouwproduct, zoals naar voren komt uit de hiervoor opgestelde prestatieverklaring. Bovendien is het voor de ontvangers van bouwproducten en in het bijzonder voor hun eindgebruikers noodzakelijk om deze reeks prestatieniveaus en -klassen voor ieder willekeurig product te kunnen vaststellen. Daarom moet ieder bouwproduct waar een prestatieverklaring voor is opgesteld door zijn fabrikant zijn gekoppeld aan het respectieve producttype en een bepaalde reeks van prestatieniveaus en -klassen aan de hand van de unieke identificatiecode, die tevens als referentie dient zoals vermeld in artikel 6, lid 2, onder a), van Verordening (EU) nr. 305/2011.
Punt 2
Vermeld, indien van toepassing, de beoogde gebruiken van het bouwproduct, overeenkomstig de toepasselijke geharmoniseerde technische specificatie, zoals door de fabrikant bepaald.
Punt 3
Vermeld naam, geregistreerde handelsnaam of geregistreerd handelsmerk en contactadres van de fabrikant, zoals voorgeschreven in artikel 11, lid 5, van Verordening (EU) nr. 305/2011.
Punt 4
Dit punt hoeft alleen maar toegevoegd en ingevuld te worden indien er een gemachtigde is toegewezen. Vermeld in dat geval naam en contactadres van de gemachtigde wiens mandaat geldt voor de in artikel 12, lid 2, van Verordening (EU) nr. 305/2011 vermelde taken.
Punt 5
Vermeld het nummer van het systeem of de systemen voor de beoordeling en verificatie van de prestatiebestendigheid van het bouwproduct zoals vermeld in bijlage V bij Verordening (EU) nr. 305/2011. Wanneer er sprake is van meerdere systemen, vermeld dan ieder systeem afzonderlijk.
Punt 6a en 6b
```

### eu-construction-products-regulation-305-2011 p-60e46085affd611f54d758d4 (cited by lk-a9c4b8e3-c48a-49e1-8d72-b7c1a6e20008, lk-c8d1b3e4-a72c-4bd9-8e61-dc39a7b20009, lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009, lk-f6a20c91-c48a-49e1-8d72-b7c1a6e20007)

```text
Aangezien een fabrikant een prestatieverklaring alleen kan opstellen op basis van hetzij een geharmoniseerde norm, hetzij een voor het product afgegeven Europese technische beoordeling, moeten deze twee opties onder punt 6a en 6b als alternatief worden gezien, waarvan er slechts één in de prestatieverklaring wordt opgenomen en ingevuld.
Indien punt 6a van toepassing is en de prestatieverklaring dus gebaseerd is op een geharmoniseerde norm, vermeld dan alle onderstaande informatie:
a) referentienummer en datum van afgifte (referentiedatum) van de geharmoniseerde norm, en
b) identificatienummer van de aangemelde instantie(s).
De naam van de aangemelde instantie(s) moet in de originele taal worden vermeld en dient niet vertaald te worden.
Indien punt 6b van toepassing is en de prestatieverklaring dus gebaseerd is op een voor het product afgegeven Europese technische beoordeling, vermeld dan alle onderstaande informatie:
a) nummer en datum van afgifte van het Europees beoordelingsdocument;
b) nummer en datum van afgifte van de Europese technische beoordeling;
c) naam van de technische beoordelingsinstantie, en
d) identificatienummer van de aangemelde instantie(s).
Punt 7
Dit punt van de prestatieverklaring moet de volgende informatie bevatten:
a) de lijst van essentiële kenmerken die voor het/de onder punt 2 aangegeven beoogde gebruik(en) in de geharmoniseerde technische specificatie zijn bepaald, en
b) de aangegeven prestatie voor elk essentieel kenmerk vermeld in niveaus, klassen of in een beschrijving met betrekking tot deze kenmerken. Voor kenmerken waar geen prestatie voor is aangegeven, moeten de letters „NPD” (No Performance Determined — geen prestatie bepaald) worden vermeld.
Onder dit punt kan een tabel worden ingevoerd waarin de verbanden worden aangegeven tussen de geharmoniseerde technische specificaties en de systemen voor beoordeling en verificatie van de prestatiebestendigheid die respectievelijk op ieder essentieel kenmerk van het product worden toegepast, alsook de prestatie van ieder essentieel kenmerk.
De prestatie moet op duidelijke en expliciete wijze worden aangegeven. Daarom mag de prestatie in de prestatieverklaring niet worden beschreven door uitsluitend een berekeningsformule op te nemen die door de ontvangers dient te worden toegepast. Voorts moeten de in de referentiedocumenten aangegeven prestatieniveaus of -klassen in de eigenlijke prestatieverklaring worden weergegeven; deze mogen in de prestatieverklaring bijgevolg niet uitsluitend worden weergegeven door simpele verwijzingen naar die documenten.
De prestatie, met name wat het structureel gedrag van een bouwproduct betreft, mag echter worden uitgedrukt door te verwijzen naar de respectieve productdocumenten of de berekeningen voor het structureel ontwerp. In dit geval moeten de desbetreffende documenten bij de prestatieverklaring worden gevoegd.
Punt 8
Dit punt hoeft slechts toegevoegd en ingevuld te worden als er geëigende technische documentatie en/of specifieke technische documentatie is gebruikt overeenkomstig de artikelen 36 tot en met 38 van Verordening (EU) nr. 305/2011 om de eisen aan te geven waaraan het product voldoet.
In dat geval moet de prestatieverklaring onder dit punt de volgende informatie bevatten:
```

### eu-construction-products-regulation-305-2011 p-7af5ab6bd41d10bc9f74ef15 (context by lk-a9c4b8e3-c48a-49e1-8d72-b7c1a6e20008, lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009, lk-f6a20c91-c48a-49e1-8d72-b7c1a6e20007)

```text
a) het referentienummer van de gebruikte specifieke of geëigende technische documentatie, en
b) de eisen waaraan het product voldoet.
Handtekening
Vervang de tekstvakken tussen de vierkante haken met de gevraagde informatie en een handtekening.
▼M6 —————
▼M1
BIJLAGE V
BEOORDELING EN VERIFICATIE VAN DE PRESTATIEBESTENDIGHEID
1. SYSTEMEN VOOR BEOORDELING EN VERIFICATIE VAN DE PRESTATIEBESTENDIGHEID
De fabrikant stelt de prestatieverklaring op en bepaalt het producttype op basis van de beoordelingen en verificaties van de prestatiebestendigheid die in het kader van de volgende systemen zijn uitgevoerd:
1.1. Systeem 1+
a)
De fabrikant voert het volgende uit:
i)
de productiecontrole in de fabriek;
ii)
verdere tests van door de fabrikant in de productie-installatie genomen monsters volgens het voorgeschreven testprogramma.
b)
De aangemelde productcertificatie-instantie beslist over de afgifte, de beperking, de schorsing of de intrekking van het certificaat van bestendigheid van de prestaties van het bouwproduct op basis van de resultaten van de volgende door die instantie uitgevoerde beoordelingen en verificaties:
i)
```

### eu-construction-products-regulation-305-2011 p-c3910e0e3fb94c43ea34a5e4 (context by lk-a9c4b8e3-c48a-49e1-8d72-b7c1a6e20008, lk-c5d12a90-a39d-4c72-9b56-8e21d4f9a000, lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009, lk-f6a20c91-c48a-49e1-8d72-b7c1a6e20007)

```text
29.
“crisisrelevante goederen” : crisisrelevante goederen zoals gedefinieerd in artikel 3, punt 6, van Verordening (EU) 2024/2747 van het Europees Parlement en de Raad ( 2 );
30.
“noodfase voor de interne markt” : noodfase voor de interne markt zoals gedefinieerd in artikel 3, punt 3, van Verordening (EU) 2024/2747.
▼M6 —————
▼B
HOOFDSTUK II
PRESTATIEVERKLARING EN CE-MARKERING
```

### eu-construction-products-regulation-305-2011 p-a39c7382efb235c5d9cb52a5 (cited by lk-a9c4b8e3-c48a-49e1-8d72-b7c1a6e20008, lk-c5d12a90-a39d-4c72-9b56-8e21d4f9a000, lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009, lk-f6a20c91-c48a-49e1-8d72-b7c1a6e20007)

```text
Artikel 4
Prestatieverklaring
1.
Indien een bouwproduct onder een geharmoniseerde norm valt of in overeenstemming is met een daarvoor verstrekte Europese technische beoordeling, stelt de fabrikant een prestatieverklaring op wanneer een dergelijk product in de handel wordt gebracht.
2.
Indien een bouwproduct onder een geharmoniseerde norm valt of in overeenstemming is met een daarvoor verstrekte Europese technische beoordeling, mag elke vorm van informatie over de prestaties met betrekking tot de essentiële kenmerken, vastgelegd in de toepasselijke geharmoniseerde technische specificatie, slechts ter beschikking gesteld worden indien zij in de prestatieverklaring is vermeld en gespecificeerd, behalve indien, in overeenstemming met artikel 5, geen prestatieverklaring is opgesteld.
3.
Met het opstellen van de prestatieverklaring neemt de fabrikant de verantwoordelijkheid op zich dat het bouwproduct overeenkomt met de daarin opgegeven prestaties. Zonder objectieve aanwijzingen voor het tegendeel, gaan de lidstaten ervan uit dat de door de fabrikant opgestelde prestatieverklaring nauwkeurig en betrouwbaar is.
```

### eu-construction-products-regulation-305-2011 p-207cc40094fed988e22b6f34 (cited by lk-a9c4b8e3-c48a-49e1-8d72-b7c1a6e20008, lk-c5d12a90-a39d-4c72-9b56-8e21d4f9a000, lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009, lk-f6a20c91-c48a-49e1-8d72-b7c1a6e20007)

```text
Artikel 5
Afwijkingen van het opstellen van een prestatieverklaring
Indien uniale of nationale bepalingen er niet toe verplichten de essentiële kenmerken aan te geven waar de bouwproducten zullen worden gebruikt, kan een fabrikant in afwijking van artikel 4, lid 1, bij het in de handel brengen van een onder een geharmoniseerde norm vallend bouwproduct afzien van de opstelling van een prestatieverklaring wanneer:
a)
het bouwproduct afzonderlijk of als maatwerk is vervaardigd in een niet-seriematig productieproces in antwoord op een specifieke bestelling en in één enkel geïdentificeerd bouwwerk is geïnstalleerd door een fabrikant die verantwoordelijk is voor de veilige verwerking van het product in de bouwwerken, overeenkomstig de toepasselijke nationale regels en onder de verantwoordelijkheid van diegenen die conform die regels als verantwoordelijken voor de veilige uitvoering van de werken zijn aangewezen;
b)
het bouwproduct op de bouwplaats is vervaardigd om in de betrokken bouwwerken te worden verwerkt, overeenkomstig de toepasselijke nationale regels en onder de verantwoordelijkheid van diegenen die conform die regels als verantwoordelijken voor de veilige uitvoering van de werken zijn aangewezen; of
c)
het bouwproduct op een traditionele manier of met het oog op monumentenzorg in een niet-industrieel proces is vervaardigd voor de deugdelijke renovatie van bouwwerken die, overeenkomstig de toepasselijke nationale regels, als onderdeel van een geklasseerd gebied of vanwege hun bijzondere architecturale of historische waarde, officieel beschermd zijn.
```

### eu-construction-products-regulation-305-2011 p-87108e84f0fba0e0bceb9d31 (cited by lk-a9c4b8e3-c48a-49e1-8d72-b7c1a6e20008, lk-c5d12a90-a39d-4c72-9b56-8e21d4f9a000, lk-c8d1b3e4-a72c-4bd9-8e61-dc39a7b20009, lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009, lk-f6a20c91-c48a-49e1-8d72-b7c1a6e20007)

```text
Artikel 6
Inhoud van de prestatieverklaring
1.
De prestatieverklaring formuleert de prestaties van bouwproducten met betrekking tot hun essentiële kenmerken overeenkomstig de relevante geharmoniseerde technische specificaties.
2.
De prestatieverklaring bevat in het bijzonder de volgende gegevens:
a)
de referentie van het producttype waarvoor de prestatieverklaring is opgesteld;
b)
het systeem of de systemen voor de beoordeling en verificatie van de prestatiebestendigheid van het bouwproduct, vermeld in bijlage V;
c)
het referentienummer en de datum van afgifte van de geharmoniseerde norm of het Europees beoordelingsdocument waarvan gebruik is gemaakt voor de beoordeling van elk essentieel kenmerk;
d)
in voorkomend geval, het referentienummer van de specifieke technische documentatie die is gebruikt en de vereisten waaraan het product volgens de fabrikant voldoet.
3.
Voorts bevat de prestatieverklaring de volgende gegevens:
a)
het beoogde gebruik van het bouwproduct overeenkomstig de toepasselijke geharmoniseerde technische specificatie;
b)
de lijst van essentiële kenmerken die voor het aangegeven beoogde gebruik in de geharmoniseerde technische specificatie zijn bepaald;
```

### eu-construction-products-regulation-305-2011 p-2457267a355bf37f9d3170d7 (cited by lk-a9c4b8e3-c48a-49e1-8d72-b7c1a6e20008, lk-c5d12a90-a39d-4c72-9b56-8e21d4f9a000, lk-c8d1b3e4-a72c-4bd9-8e61-dc39a7b20009, lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009, lk-f6a20c91-c48a-49e1-8d72-b7c1a6e20007)

```text
c)
de prestaties van minstens één essentieel kenmerk van het bouwproduct dat relevant is voor het(de) aangegeven beoogde gebruik(en);
d)
in voorkomend geval, de prestaties van het bouwproduct in niveaus of klassen of in een beschrijving, indien nodig op grond van een berekening met betrekking tot de essentiële kenmerken, die overeenkomstig artikel 3, lid 3, zijn bepaald;
e)
de prestaties van die essentiële kenmerken van het bouwproduct die verband houden met het beoogde gebruik of de beoogde gebruiksvormen, met inoverwegingneming van de bepalingen met betrekking tot het beoogde gebruik of de beoogde gebruiksvormen waar de fabrikant voornemens is het product op de markt aan te bieden;
f)
de in de lijst vermelde essentiële kenmerken waarvoor geen prestaties zijn aangegeven, de letters „NPD” (No Performance Determined — geen prestatie bepaald);
g)
indien voor dat product een Europese technische beoordeling is verstrekt, de prestaties van het bouwproduct in niveaus of klassen, of in een beschrijving, met betrekking tot alle essentiële kenmerken die in de betrokken Europese technische beoordeling zijn aangegeven.
4.
De prestatieverklaring wordt opgesteld volgens het model in bijlage III.
5.
De informatie als bedoeld in artikel 31 of in voorkomend geval in artikel 33 van Verordening (EG) nr. 1907/2006 wordt verstrekt samen met de prestatieverklaring.
```

### eu-construction-products-regulation-305-2011 p-bbdf6f0e1d06c809a7d446a6 (cited by lk-a9c4b8e3-c48a-49e1-8d72-b7c1a6e20008, lk-c5d12a90-a39d-4c72-9b56-8e21d4f9a000, lk-c8d1b3e4-a72c-4bd9-8e61-dc39a7b20009, lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009, lk-f6a20c91-c48a-49e1-8d72-b7c1a6e20007)

```text
Artikel 7
Verstrekking van de prestatieverklaring
1.
Van elk product dat op de markt wordt aangeboden, wordt op papier of in elektronische vorm een exemplaar van de prestatieverklaring verstrekt.
Indien echter een partij van hetzelfde product aan een enkele gebruiker wordt geleverd, mag deze vergezeld gaan van één enkel exemplaar van de prestatieverklaring op papier of in elektronische vorm.
2.
Indien de ontvanger dat wenst, wordt een exemplaar van de prestatieverklaring op papier verstrekt.
3.
In afwijking van de leden 1 en 2 mag het exemplaar van de prestatieverklaring onder de door de Commissie bij gedelegeerde handelingen overeenkomstig artikel 60 vast te stellen voorwaarden op een website ter beschikking worden gesteld. Deze voorwaarden garanderen onder meer dat de prestatieverklaring ten minste voor de in artikel 11, lid 2, bedoelde periode beschikbaar blijft.
4.
De prestatieverklaring wordt verstrekt in de taal of talen die de lidstaat waar het product op de markt wordt aangeboden, voorschrijft.
```

### eu-cyber-resilience-act-2024-2847 p-70201ad3917d77b3225f5446 (context by lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003)

```text
Artikel 29
Algemene beginselen van de CE-markering
De CE-markering is onderworpen aan de algemene beginselen die zijn vastgesteld in artikel 30 van Verordening (EG) nr. 765/2008.
```

### eu-cyber-resilience-act-2024-2847 p-f35a479a4a1a4154b9473965 (cited by lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003)

```text
Artikel 30
Regels en voorwaarden voor het aanbrengen van de CE-markering
1.
De CE-markering wordt zichtbaar, leesbaar en onuitwisbaar op het product met digitale elementen aangebracht. Wanneer dat gezien de aard van het product met digitale elementen niet mogelijk of gerechtvaardigd is, wordt de markering aangebracht op de verpakking en op de in artikel 28 bedoelde EU-conformiteitsverklaring die het product met digitale elementen vergezelt. Voor producten met digitale elementen in de vorm van software wordt de CE-markering aangebracht hetzij op de in artikel 28 bedoelde EU-conformiteitsverklaring, hetzij op de website die bij het softwareproduct hoort. In het laatste geval is het relevante gedeelte van de website eenvoudig en rechtstreeks toegankelijk voor consumenten.
2.
Gezien de aard van het product met digitale elementen mag de hoogte van de CE-markering die op het product met digitale elementen wordt aangebracht, minder dan 5 mm bedragen, mits de markering zichtbaar en leesbaar blijft.
3.
De CE-markering wordt aangebracht voordat het product met digitale elementen in de handel wordt gebracht. Zij kan worden gevolgd door een pictogram of een ander merkteken dat wijst op een bijzonder cyberbeveiligingsrisico of gebruik, zoals bepaald in de in lid 6 bedoelde uitvoeringshandelingen.
4.
De CE-markering wordt gevolgd door het identificatienummer van de aangemelde instantie, indien die instantie betrokken is bij de in artikel 32 bedoelde conformiteitsbeoordelingsprocedure op basis van volledige kwaliteitsborging (op basis van module H).
Het identificatienummer van de aangemelde instantie wordt aangebracht door die instantie zelf dan wel overeenkomstig haar instructies door de fabrikant of de gemachtigde vertegenwoordiger van de fabrikant.
5.
De lidstaten bouwen voort op bestaande mechanismen om de correcte toepassing van de regeling inzake de CE-markering te waarborgen en nemen passende maatregelen in geval van oneigenlijk gebruik van die markering. Indien het product met digitale elementen onderworpen is aan andere harmonisatiewetgeving van de Unie dan deze verordening, die ook voorziet in het aanbrengen van de CE-markering, geeft de CE-markering aan dat het product ook aan de vereisten van dergelijke andere harmonisatiewetgeving van de Unie voldoet.
6.
De Commissie kan door middel van uitvoeringshandelingen technische specificaties vaststellen voor etiketten, pictogrammen of andere merktekens die verband houden met de beveiliging van producten met digitale elementen, de ondersteuningsperioden ervan alsook mechanismen om het gebruik ervan te bevorderen en het publieke bewustzijn omtrent de veiligheid van producten met digitale elementen te vergroten. Bij het opstellen van de ontwerpuitvoeringshandelingen raadpleegt de Commissie de relevante belanghebbenden en, indien die reeds is opgericht op grond van artikel 52, lid 15, de ADCO. Die uitvoeringshandelingen worden volgens de in artikel 62, lid 2, bedoelde onderzoeksprocedure vastgesteld.
```

### eu-cyber-resilience-act-2024-2847 p-18602c49d135914bb55807d3 (context by lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003)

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

### eu-cyber-resilience-act-2024-2847 p-6750d9992e113273747a6a66 (context by lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003)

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

### eu-cyber-resilience-act-2024-2847 p-b6516009617b218514f78b9a (cited by lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003)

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

### eu-cyber-resilience-act-2024-2847 p-5c2c7843493d81204bde08b6 (cited by lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003)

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

### eu-cyber-resilience-act-2024-2847 p-25fc9ee2be5eec6d93d7b4b7 (context by lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003; excerpt; retrieve the complete passage with source.passages)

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
Onverminderd de tweede alinea bedraagt de ondersteuningsperiode ten minste vijf jaar. Wanneer het product met digitale elementen naar verwachting minder dan vijf jaar in gebruik zal zijn, stemt de ondersteuningsper
[... 43 more characters]
```

### eu-cyber-resilience-act-2024-2847 p-5fa4fd6b0aa9b82ac95b1ef5 (cited by lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003)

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

### eu-cyber-resilience-act-2024-2847 p-cae60e611a5cfc2f0bb48843 (context by lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003)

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

### eu-cyber-resilience-act-2024-2847 p-aee8b647a6157ac6d41e562c (context by lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003)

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

### eu-cyber-resilience-act-2024-2847 p-dcd18c1a05c3cdc7011bbb5b (cited by lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003)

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

### eu-cyber-resilience-act-2024-2847 p-06e14e157108e240e7387bd8 (cited by lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003)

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

### eu-cyber-resilience-act-2024-2847 p-d5b0479adce21af9418bb085 (context by lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003)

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

### eu-cyber-resilience-act-2024-2847 p-3b488b4dd223d28584ceeb1e (context by lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003)

```text
Artikel 70
Evaluatie en toetsing
1.
Uiterlijk op 11 december 2030 en vervolgens om de vier jaar dient de Commissie bij het Europees Parlement en de Raad een verslag in over de evaluatie en de toetsing van deze verordening. Die verslagen worden openbaar gemaakt.
2.
Uiterlijk op 11 september 2028 dient de Commissie, na raadpleging van Enisa en het CSIRT-netwerk, bij het Europees Parlement en de Raad een verslag in met een beoordeling van de doeltreffendheid van het in artikel 16 bedoelde centrale meldingsplatform en van het effect van de toepassing van de in artikel 16, lid 2, bedoelde cyberbeveiligingsgerelateerde redenen door de als coördinatoren aangewezen CSIRT’s op de doeltreffendheid van het centrale meldingsplatform wat de tijdige verspreiding van ontvangen meldingen naar andere relevante CSIRT’s betreft.
```

### eu-cyber-resilience-act-2024-2847 p-3ea3848bfd46c583fe14ae28 (cited by lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003)

```text
Artikel 71
Inwerkingtreding en toepassing
1.
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
2.
Deze verordening is van toepassing met ingang van 11 december 2027.
```

### eu-cyber-resilience-act-2024-2847 p-90b34054b794b3e4673b4c87 (cited by lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003)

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

### eu-cyber-resilience-act-2024-2847 p-ce4a6f566c1dcc4e210af04e (context by lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003)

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

### eu-cyber-resilience-act-2024-2847 p-527f15ce20b8758644038fb2 (context by lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003)

```text
x
”
```

### eu-cyber-resilience-act-2024-2847 p-ba1646247e866b97c7381d0d (cited by lk-bc91d7a2-73d2-48b6-9fa1-fc7ab2e10003)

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

### eu-construction-products-regulation-305-2011 p-1977f3824c7beae5273a959d (context by lk-c5d12a90-a39d-4c72-9b56-8e21d4f9a000)

```text
Artikel 8
Algemene beginselen en gebruik van de CE-markering
1.
De algemene beginselen die zijn vastgesteld in artikel 30 van Verordening (EG) nr. 765/2008 zijn op de CE-markering van toepassing.
2.
De CE-markering wordt aangebracht op bouwproducten waarvoor de fabrikant een prestatieverklaring overeenkomstig de artikelen 4 en 6 heeft opgesteld.
Als een prestatieverklaring door de fabrikant niet overeenkomstig de artikelen 4 en 6 is opgesteld, mag de CE-markering niet worden aangebracht.
Door de CE-markering aan te brengen of te laten aanbrengen, geven de fabrikanten te kennen dat zij de verantwoordelijkheid op zich nemen voor de conformiteit van het product met de aangegeven prestaties en de naleving van alle eisen die zijn vastgelegd in deze verordening en in andere relevante uniale harmonisatiewetgeving waarin het aanbrengen van een markering wordt voorgeschreven.
Dit lid laat de voorschriften inzake het aanbrengen van de CE-markering waarin andere relevante uniale harmonisatiewetgeving voorziet, onverlet.
3.
Voor een bouwproduct dat onder een geharmoniseerde norm valt of waarvoor een Europese technische beoordeling is afgegeven, is de CE-markering het enige merkteken dat verklaart dat het bouwproduct in overeenstemming is met de aangegeven prestaties met betrekking tot de essentiële kenmerken die onder die geharmoniseerde norm of Europese technische beoordeling vallen.
De lidstaten verwijzen in dat verband in hun nationale maatregelen alleen naar de CE-markering en schrappen verwijzingen naar andere merktekens die de conformiteit attesteren van de aangegeven prestaties met betrekking tot de essentiële kenmerken die onder een geharmoniseerde norm vallen.
4.
De lidstaten mogen, op hun grondgebied of onder hun verantwoordelijkheid, het op de markt aanbieden of het gebruik van bouwproducten met de CE-markering niet verbieden of belemmeren wanneer de aangegeven prestaties overeenstemmen met de voorschriften voor dat gebruik in die lidstaat.
5.
De lidstaten zorgen ervoor dat het gebruik van bouwproducten met de CE-markering niet wordt belemmerd door regels of voorwaarden die zijn opgelegd door overheidsorganen of particuliere instellingen die als overheidsbedrijf of op grond van een monopoliepositie of overheidsmandaat als overheidsorgaan optreden, wanneer de aangegeven prestaties overeenstemmen met de voorschriften voor dat gebruik in die lidstaat.
6.
De methoden die de lidstaten in hun eisen voor bouwwerken toepassen, en ook alle andere nationale voorschriften met betrekking tot de essentiële kenmerken van bouwproducten, zijn in overeenstemming met de geharmoniseerde normen.
```

### eu-construction-products-regulation-305-2011 p-24447f15d815cb6ccb71dcc8 (context by lk-c5d12a90-a39d-4c72-9b56-8e21d4f9a000, lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002)

```text
Artikel 12
Gemachtigden
1.
Een fabrikant kan via een schriftelijk mandaat een gemachtigde aanstellen.
De opstelling van technische documentatie maakt geen deel uit van het mandaat van de gemachtigde.
2.
Een gemachtigde voert de taken uit die gespecificeerd zijn in het mandaat. Het mandaat laat de gemachtigde toe ten minste de volgende taken te verrichten:
a)
hij houdt de prestatieverklaring en de technische documentatie gedurende de in artikel 11, lid 2, bedoelde termijn ter beschikking van de nationale toezichtautoriteiten;
b)
hij verstrekt op een met redenen omkleed verzoek van een bevoegde nationale autoriteit aan deze autoriteit alle benodigde informatie en documentatie om aan te tonen dat het bouwproduct conform de prestatieverklaring is en aan andere toepasselijke voorschriften van deze verordening voldoet;
c)
hij verleent op verzoek van de bevoegde nationale instanties medewerking aan eventueel genomen maatregelen ter uitschakeling van de risico’s van bouwproducten die onder het mandaat van de gemachtigde vallen.
```

### eu-construction-products-regulation-305-2011 p-6da735cd94bc537ff30d551c (cited by lk-c5d12a90-a39d-4c72-9b56-8e21d4f9a000, lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002)

```text
Artikel 13
Verplichtingen van importeurs
1.
Importeurs mogen op de uniale markt alleen bouwproducten in de handel brengen die aan de voorschriften van deze verordening voldoen.
2.
Alvorens een bouwproduct in de handel wordt gebracht, zorgen importeurs ervoor dat de beoordeling en verificatie van de bestendigheid van de prestaties door de fabrikant is uitgevoerd. Zij zorgen ervoor dat de fabrikant de in artikel 11, lid 1, tweede alinea, bedoelde technische documentatie heeft opgesteld, dat de prestatieverklaring conform de artikelen 4 en 6 is, dat op het product indien vereist de CE-markering is aangebracht en dat het product vergezeld gaat van de vereiste documenten, en dat de fabrikant voldoet aan de voorschriften van artikel 11, leden 4 en 5.
Indien een importeur van mening is of redenen heeft om aan te nemen dat het bouwproduct niet conform de prestatieverklaring is of aan andere toepasselijke voorschriften van deze verordening niet voldoet, brengt de importeur het bouwproduct niet in de handel zolang het niet in overeenstemming is met de bijgevoegde prestatieverklaring of aan andere toepasselijke voorschriften van deze verordening voldoet, of zolang de prestatieverklaring niet is gecorrigeerd. Indien het product een risico vertoont, brengt de importeur de fabrikant en de markttoezichtautoriteiten hiervan op de hoogte.
3.
Importeurs vermelden hun naam, geregistreerde handelsnaam of geregistreerd handelsmerk en hun contactadres op het bouwproduct of, wanneer dit niet mogelijk is, op de verpakking of in een bij het product gevoegd document.
4.
Importeurs zien erop toe dat wanneer zij een bouwproduct op de markt aanbieden, het product vergezeld gaat van instructies en informatie aangaande de veiligheid, in een taal bepaald door de betrokken lidstaat, die de gebruikers gemakkelijk kunnen begrijpen.
5.
Gedurende de periode dat een bouwproduct onder hun verantwoordelijkheid valt, zorgen importeurs ervoor dat de opslag- en vervoersomstandigheden de conformiteit met de prestatieverklaring en met andere toepasselijke voorschriften van deze verordening niet in het gedrang brengen.
6.
Indien dit voor de nauwkeurigheid, betrouwbaarheid en bestendigheid van de aangegeven prestaties van een bouwproduct passend wordt geacht, voeren importeurs steekproeven uit op bouwproducten die in de handel wordt gebracht of aangeboden, onderzoeken zij klachten, non-conforme producten en teruggeroepen producten en houden daarvan zo nodig een register bij, en houden zij de distributeurs op de hoogte van dat toezicht.
7.
Importeurs die van mening zijn of redenen hebben om aan te nemen dat een door hen in de handel gebracht bouwproduct niet in overeenstemming is met de prestatieverklaring of niet aan andere toepasselijke voorschriften van deze verordening voldoet, nemen onmiddellijk de nodige corrigerende maatregelen om het product conform te maken of zo nodig uit de handel te nemen of terug te roepen. Bovendien brengen importeurs, indien het product een risico vertoont, de bevoegde nationale autoriteiten van de lidstaten waar zij het bouwproduct op de markt hebben aangeboden hiervan onmiddellijk op de hoogte, waarbij zij in het bijzonder de non-conformiteit en alle genomen corrigerende maatregelen uitvoerig beschrijven.
8.
Importeurs houden gedurende de in artikel 11, lid 2, bedoelde termijn een kopie van de prestatieverklaring ter beschikking van de markttoezichtautoriteiten en zorgen ervoor dat de technische documentatie op verzoek aan die autoriteiten wordt verstrekt.
9.
```

### eu-construction-products-regulation-305-2011 p-d963b48e798833029cd0b3b7 (context by lk-c5d12a90-a39d-4c72-9b56-8e21d4f9a000, lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002)

```text
Importeurs verstrekken op een met redenen omkleed verzoek van een bevoegde nationale autoriteit aan deze autoriteit alle benodigde informatie en documentatie om aan te tonen dat het product in overeenstemming is met de prestatieverklaring en aan andere toepasselijke voorschriften van deze verordening voldoet, in een taal die die autoriteit gemakkelijk kan begrijpen. Op verzoek van deze autoriteit verlenen zij medewerking aan alle genomen maatregelen ter uitschakeling van de risico’s van de door hen in de handel gebrachte bouwproducten.
```

### eu-construction-products-regulation-305-2011 p-660343a3d5673f67601c8d5e (context by lk-c5d12a90-a39d-4c72-9b56-8e21d4f9a000)

```text
Artikel 2
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1.
„bouwproduct” : elk product of kit dat wordt vervaardigd en in de handel wordt gebracht om blijvend te worden verwerkt in bouwwerken of delen ervan, en waarvan de prestaties gevolgen hebben voor de prestaties van het bouwwerk met betrekking tot de fundamentele eisen voor bouwwerken;
2.
„kit” : een bouwproduct dat door één fabrikant in de handel wordt gebracht met ten minste twee afzonderlijke componenten die gecombineerd moeten worden om in het bouwwerk te worden verwerkt;
3.
„bouwwerken” : bouwkundige en civieltechnische werken;
4.
„essentiële kenmerken” : kenmerken van het bouwproduct die verband houden met de fundamentele eisen voor bouwwerken;
5.
„prestaties van een bouwproduct” : de prestaties met betrekking tot de essentiële kenmerken, uitgedrukt in niveau of klasse of op beschrijvende wijze;
6.
„niveau” : het resultaat van de prestatiebeoordeling van een bouwproduct, met betrekking tot de essentiële kenmerken daarvan, uitgedrukt in een numerieke waarde;
7.
„klasse” : een reeks niveaus voor de prestaties van een bouwproduct, die wordt begrensd door een minimum- en een maximumprestatiewaarde;
8.
„drempelniveau” : een minimum- of maximumprestatieniveau van een essentieel kenmerk van een bouwproduct;
9.
```

### eu-construction-products-regulation-305-2011 p-8e1686134e6ec20da0b19ef3 (cited by lk-c5d12a90-a39d-4c72-9b56-8e21d4f9a000)

```text
„producttype” : de reeks representatieve klassen of niveaus van de prestaties van een bouwproduct met betrekking tot de essentiële kenmerken ervan, dat is vervaardigd met een bepaalde combinatie van grondstoffen of andere elementen in een specifiek productieproces;
10.
„geharmoniseerde technische specificaties” : geharmoniseerde normen en Europese beoordelingsdocumenten;
11.
„geharmoniseerde norm” : een norm die door een van de in bijlage I bij Richtlijn 98/34/EG genoemde Europese normalisatie-instellingen is vastgesteld op grond van een verzoek dat door de Commissie overeenkomstig artikel 6 van die richtlijn is ingediend;
12.
„Europees beoordelingsdocument” : een document dat door de organisatie van TBI’s is vastgesteld met het oog op afgifte van Europese technische beoordelingen;
13.
„Europese technische beoordeling” : de gedocumenteerde beoordeling van de prestaties van een bouwproduct, met betrekking tot de essentiële kenmerken daarvan, overeenkomstig het desbetreffende Europese beoordelingsdocument;
14.
„beoogd gebruik” : het beoogde gebruik van het bouwproduct dat is omschreven in de toepasselijke geharmoniseerde technische specificatie;
15.
„specifieke technische documentatie” : documentatie die aantoont dat methoden in het toepasselijke systeem voor de beoordeling en verificatie van de prestatiebestendigheid vervangen zijn door andere methoden, op voorwaarde dat de resultaten van die andere methoden gelijkwaardig zijn met die van de testmethoden van de betrokken geharmoniseerde norm;
16.
„het op de markt aanbieden” : het in het kader van een handelsactiviteit, al dan niet tegen betaling, verstrekken van een bouwproduct met het oog op distributie of gebruik op de uniale markt;
17.
„in de handel brengen” : het voor het eerst op de uniale markt aanbieden van een bouwproduct;
18.
„marktdeelnemer” : de fabrikant, de importeur, de distributeur of de gemachtigde;
19.
```

### eu-construction-products-regulation-305-2011 p-fe63ab735fc3d03de8f81ddd (context by lk-c5d12a90-a39d-4c72-9b56-8e21d4f9a000)

```text
„fabrikant” : een natuurlijke of rechtspersoon die een bouwproduct vervaardigt of laat ontwerpen of vervaardigen, en dat product onder zijn naam of merknaam verhandelt;
20.
„distributeur” : een natuurlijke of rechtspersoon in de toeleveringsketen, anders dan de fabrikant of de importeur, die een bouwproduct op de markt aanbiedt;
21.
„importeur” : een in de Unie gevestigde natuurlijke of rechtspersoon die een bouwproduct uit een derde land op de uniale markt in de handel brengt;
22.
„gemachtigde” : een in de Unie gevestigde natuurlijke of rechtspersoon die schriftelijk door een fabrikant is gemachtigd om namens hem op te treden met betrekking tot bepaalde taken;
23.
„uit de handel nemen” : maatregel waarmee wordt beoogd te voorkomen dat een bouwproduct dat zich in de toeleveringsketen bevindt, op de markt wordt aangeboden;
24.
„terugroepen” : maatregel waarmee wordt beoogd een bouwproduct dat al aan de eindgebruiker ter beschikking is gesteld, te doen terugkeren;
25.
„accreditatie” : heeft de betekenis als in Verordening (EG) nr. 765/2008;
26.
„productiecontrole in de fabriek” : de gedocumenteerde permanente interne productiecontrole in een fabriek, overeenkomstig de toepasselijke geharmoniseerde technische specificaties;
27.
„micro-onderneming” : een micro-onderneming zoals gedefinieerd in de aanbeveling van de Commissie van 6 mei 2003 betreffende de definitie van kleine, middelgrote en micro-ondernemingen ( 1 );
28.
„levenscyclus” : de opeenvolgende en onderling gerelateerde fasen van de levensduur van een bouwproduct, vanaf de aanschaf van de grondstof of de winning uit natuurlijke hulpbronnen tot de definitieve verwijdering;
▼M5
```

### eu-construction-products-regulation-305-2011 p-91b6952c001441ff45b093f6 (context by lk-c8d1b3e4-a72c-4bd9-8e61-dc39a7b20009)

```text
1. Unieke identificatiecode van het producttype:
2. Beoogd(e) gebruik(en):
3. Fabrikant:
4. Gemachtigde:
5. Het systeem of de systemen voor de beoordeling en verificatie van de prestatiebestendigheid:
6a. Geharmoniseerde norm:
Aangemelde instantie(s):
6b. Europees beoordelingsdocument:
Europese technische beoordeling:
Technische beoordelingsinstantie:
Aangemelde instantie(s):
7. Aangegeven prestatie(s):
8. Geëigende technische documentatie en/of specifieke technische documentatie:
De prestaties van het hierboven omschreven product zijn conform de aangegeven prestaties. Deze prestatieverklaring wordt in overeenstemming met Verordening (EU) nr. 305/2011 onder de exclusieve verantwoordelijkheid van de hierboven vermelde fabrikant verstrekt.
Ondertekend voor en namens de fabrikant door:
[naam]
Te [plaats] op [datum van afgifte]
[handtekening]
Instructies voor het opstellen van een prestatieverklaring
1. ALGEMEEN
```

### eu-construction-products-regulation-305-2011 p-6e90ffcb715feae6d942a0e0 (cited by lk-c8d1b3e4-a72c-4bd9-8e61-dc39a7b20009)

```text
Deze instructies zijn bedoeld ter ondersteuning van fabrikanten bij het opstellen van een prestatieverklaring in overeenstemming met Verordening (EU) nr. 305/2011 volgens het model in deze bijlage (hierna „het model” genoemd).
Deze instructies maken geen deel uit van de door de fabrikanten verstrekte prestatieverklaringen en moeten niet bij deze prestatieverklaringen worden gevoegd.
Bij het opstellen van een prestatieverklaring moet de fabrikant:
1.
de teksten en koppen uit het model overnemen die niet tussen vierkante haken staan;
2.
de lege tekstvakken en vierkante haken vervangen door de benodigde informatie.
Fabrikanten mogen in de prestatieverklaring ook verwijzen naar de website waar de kopie van de prestatieverklaring ter beschikking wordt gesteld in overeenstemming met artikel 7, lid 3, van Verordening (EU) nr. 305/2011. Dit kan na punt 8 of onder een ander punt worden opgenomen, zolang het de leesbaarheid en duidelijkheid van de verplichte informatie niet schaadt.
2. FLEXIBILITEIT
Op voorwaarde dat de verplichte informatie op grond van artikel 6 van Verordening (EU) nr. 305/2011 bij het opstellen van een prestatieverklaring op duidelijke, volledige en coherente wijze wordt verstrekt, is het mogelijk om:
1.
een andere opmaak dan in het model aan te houden;
2.
punten in het model samen te voegen en deze gebundeld te presenteren;
3.
de punten in het model in een andere volgorde te presenteren of gebruik te maken van één of meer tabellen;
4.
punten die niet relevant zijn voor het product waar een prestatieverklaring voor wordt opgesteld, weg te laten. Dit is bijvoorbeeld het geval omdat de prestatieverklaring gebaseerd is op hetzij een geharmoniseerde norm, hetzij een voor het product afgegeven Europese technische beoordeling, waardoor de andere optie niet van toepassing is. Deze weglatingen gelden ook met betrekking tot de punten inzake de gemachtigde of het gebruik van de geëigende technische documentatie en de specifieke technische documentatie;
5.
de punten ongenummerd in te dienen.
```

### economic-law-code-2013 p-a2558c21d2d67dfdad41813b (context by lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002)

```text
Art. IX.8. [1 � 1. De producenten verstrekken binnen het bestek van hun activiteiten de gebruiker de informatie die hem in staat stelt zich een oordeel te vormen over de aan een product inherente risico's gedurende de normale of redelijkerwijs te verwachten gebruiksduur, indien deze risico's zonder passende waarschuwing niet onmiddellijk herkenbaar zijn, en zich tegen deze risico's te beschermen.
Een dergelijke waarschuwing ontslaat de betrokkenen evenwel niet van de verplichting de andere bij dit boek gestelde eisen na te komen.
� 2. De producenten nemen binnen het bestek van hun activiteiten, maatregelen die zijn afgestemd op de kenmerken van de door hen geleverde producten en diensten om :
1� op de hoogte te kunnen blijven van de risico's van deze producten en diensten;
2� de passende acties te kunnen ondernemen om deze risico's te voorkomen, waaronder het uit de handel nemen, het aangepast en doeltreffend waarschuwen van de gebruikers en het terugroepen. Deze acties kunnen door de Koning, respectievelijk de minister of zijn gemachtigde in toepassing van de artikelen IX.4 en IX.5 verplicht worden.
Tot deze maatregelen behoren onder andere :
1� de vermelding, op het product of op de verpakking ervan, van de identiteit en de contactinformatie van de producent alsmede de referentie van het product of, in voorkomend geval, van de partij waartoe het product behoort, tenzij weglating van die vermelding gerechtvaardigd is;
2� in alle gevallen waarin dat toepasselijk is, het uitvoeren van steekproeven op de in de handel gebrachte producten, het onderzoek van de klachten en, in voorkomend geval, het bijhouden van een klachtenregister en het inlichten van de distributeurs door de producent over de bewaking van de producten.
� 3. De distributeurs dragen bij tot de naleving van de toepasselijke veiligheidseisen, met name door geen producten te leveren waarvan zij weten, of op grond van de hun ter beschikking staande gegevens beroepshalve hadden moeten concluderen, dat deze niet aan die eisen voldoen. Bovendien nemen zij binnen het bestek van hun activiteiten deel aan de bewaking van de veiligheid van de op de markt gebrachte producten, vooral door informatie over de risico's van de producten door te geven, de nodige documentatie bij te houden en te verstrekken om de oorsprong van producten op te sporen en medewerking te verlenen aan de door de producenten en de bevoegde autoriteiten genomen maatregelen om de risico's te vermijden.
� 4. De producenten en distributeurs stellen het Centraal Meldpunt voor producten onmiddellijk in kennis wanneer zij weten, of op grond van de hun ter beschikking staande gegevens beroepshalve behoren te weten, dat een product of dienst, door hen op de markt gebracht, voor de gebruiker risico's met zich brengt die onverenigbaar zijn met de algemene veiligheidsverplichting of niet in overeenstemming is met een besluit genomen ter uitvoering van artikel IX.4, �� 1 en 3, of artikel IX.5, �� 1 en 2. Zij verstrekken ten minste volgende informatie :
1� gegevens aan de hand waarvan het product of de bewuste partij producten exact kan worden ge�dentificeerd;
2� een volledige beschrijving van het aan de betrokken producten verbonden risico;
3� alle beschikbare informatie aan de hand waarvan het product kan worden getraceerd;
4� een beschrijving van de ondernomen stappen om risico's voor de gebruikers te voorkomen.
De Koning kan de inhoud en de vorm van het aangifteformulier vaststellen.
� 5. De producenten en distributeurs verlenen de bevoegde autoriteiten desgevraagd, en binnen het bestek van hun activiteiten, samenwerking bij de acties die ondernomen zijn om de risico's, verbonden aan producten die zij leveren of geleverd hebben, te vermijden.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
```

### economic-law-code-2013 p-6a477824d9305f5fd7385fb1 (cited by lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002)

```text
Art. IX.9. [1 Voor de producten bestemd voor consumenten zijn de etikettering en de informatie die dwingend voorgeschreven zijn bij dit boek en bij zijn uitvoeringsbesluiten, de gebruiksaanwijzingen en de garantiebewijzen minstens gesteld in een voor de gemiddelde consument begrijpelijke taal, gelet op het taalgebied waar de producten of diensten op de markt worden gebracht. Ten aanzien van de andere producten geldt dezelfde verplichting behalve indien de besluiten die ter uitvoering van de artikelen IX.4 en IX.5 genomen worden, in afwijkende voorwaarden voorzien.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
```

### economic-law-code-2013 p-5e11316f9233b32701abb0de (context by lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002)

```text
Art. IX.10.
<Opgeheven bij W 2022-09-25/14, art. 27, 120; Inwerkingtreding : 26-01-2023>
```

### economic-law-code-2013 p-19a2c80065603be6ebfb10e5 (context by lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002)

```text
Art. VIII.66. [1 Uiterlijk tegen 28 juni 2030, en vervolgens om de vijf jaar, bereiden de ministers bevoegd voor Economie en Maatschappelijke Integratie, na consultatie van de betrokken belangengroepen en na evaluatie van de realiteit op het terrein, een verslag voor ter attentie van de Kamer van volksvertegenwoordigers. In dit verslag wordt de toepassing van de toegankelijkheidsvoorschriften in de praktijk beschreven en wordt aangeduid of het toepassingsgebied zou kunnen uitgebreid worden tot andere diensten.]1
----------
(1)<Ingevoegd bij W 2023-11-05/06, art. 22, 141; Inwerkingtreding : 28-06-2025>
Bijlagen. [1 Bijlagen 1-4 boek VIII]1
(Beeld niet opgenomen om technische redenen, zie B.St. van 28-11-2023, p. 110587)
----------
(1)<Ingevoegd bij W 2023-11-05/06, art. 23, 141; Inwerkingtreding : 28-06-2025>
Boek IX. [1 Veiligheid van producten en diensten]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
HOOFDSTUK 1. - [1 Algemene veiligheidsverplichting]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
```

### economic-law-code-2013 p-a30738163014614f6839f9d0 (cited by lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002)

```text
Art. IX.1. [1 Dit boek beoogt voornamelijk de bescherming van de veiligheid van de gebruiker en de omzetting van de Richtlijn 2001/95/EG van 3 december 2001 van het Europees Parlement en de Raad inzake de algemene productveiligheid.
Ten aanzien van producten en diensten waarvoor specifieke reglementering inzake veiligheid geldt, is dit boek alleen van toepassing voor de risico's die niet gereglementeerd worden in die specifieke reglementering.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
```

### economic-law-code-2013 p-badc45cbcb7b8c73777959cb (context by lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002)

```text
Art. IX.2. [1 De producenten zijn gehouden uitsluitend veilige producten op de markt te brengen en veilige diensten aan te bieden.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
```

