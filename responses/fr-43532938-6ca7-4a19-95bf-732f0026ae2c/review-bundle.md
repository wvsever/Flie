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
  "seconds": 13.3,
  "detail": "run by the remote factory executor at 684b9cb4c91efdb5796a8a50e1e8b9128d15709d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.8,
  "detail": "run by the remote factory executor at 684b9cb4c91efdb5796a8a50e1e8b9128d15709d"
 }
]
```

## lk-ce27b9d1-a8d1-42b7-9c3e-ace8f13b0001

- inputSha256: `6809a8e148568a6523f6f61d267978ae72ae376941b04a2f82f2dff7cea502da`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-a39c7382efb235c5d9cb52a5 (context), eu-construction-products-regulation-305-2011/p-207cc40094fed988e22b6f34 (cited), eu-construction-products-regulation-305-2011/p-87108e84f0fba0e0bceb9d31 (context), eu-construction-products-regulation-305-2011/p-bbdf6f0e1d06c809a7d446a6 (context), eu-construction-products-regulation-305-2011/p-1977f3824c7beae5273a959d (cited), eu-construction-products-regulation-305-2011/p-d4fef4314664ab4e5830bc4b (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (cited), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (cited), eu-construction-products-regulation-2024-3110/p-9e93fdff5ab50b23d24ec7d7 (context), eu-construction-products-regulation-2024-3110/p-a15a9059c4e1af7f0f0083fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ce27b9d1-a8d1-42b7-9c3e-ace8f13b0001","kind":"exception","title":"Regulation 305/2011, Article 5(b): no declaration of performance needed for a product manufactured on the construction site for incorporation in the works concerned (legacy products only)","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-207cc40094fed988e22b6f34","quote":"Indien uniale of nationale bepalingen er niet toe verplichten de essentiële kenmerken aan te geven waar de bouwproducten zullen worden gebruikt, kan een fabrikant in afwijking van artikel 4, lid 1, bij het in de handel brengen van een onder een geharmoniseerde norm vallend bouwproduct afzien van de opstelling van een prestatieverklaring wanneer:"},{"id":"e2","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-207cc40094fed988e22b6f34","quote":"het bouwproduct op de bouwplaats is vervaardigd om in de betrokken bouwwerken te worden verwerkt, overeenkomstig de toepasselijke nationale regels en onder de verantwoordelijkheid van diegenen die conform die regels als verantwoordelijken voor de veilige uitvoering van de werken zijn aangewezen;"},{"id":"e3","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-1977f3824c7beae5273a959d","quote":"Als een prestatieverklaring door de fabrikant niet overeenkomstig de artikelen 4 en 6 is opgesteld, mag de CE-markering niet worden aangebracht."},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen."},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken."},{"id":"e6","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b00b697c73e5c88ab1c28501","quote":"Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040."},{"id":"e7","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d092721a41fab0b38bc03787","quote":"Zij is van toepassing met ingang van 8 januari 2026, met uitzondering van de artikelen 1 tot en met artikel 4, artikel 5, leden 1 tot en met 7, artikel 7, lid 1, artikel 9, artikel 10, artikel 12, lid 1, eerste alinea, artikel 16, lid 3, artikel 37, lid 4, artikel 63, artikel 89 en artikel 90, en bijlagen I, II, III, IV, VII, IX en X daarbij, die van toepassing zijn met ingang van 7 januari 2025, en artikel 92, dat van toepassing is met ingang van 8 januari 2027."}],"actor":{"text":"Manufacturer","evidenceIds":["e1","e2"]},"action":{"text":"May, by derogation from Article 4(1), refrain from drawing up a declaration of performance when placing on the market a product that was manufactured on the construction site to be incorporated in the construction works concerned. Without a declaration of performance the CE marking may not be affixed (Article 8(2)).","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"All conditions below must be met together.","evidenceIds":["e1","e2"]},{"text":"The product is covered by a harmonised standard whose reference is in the list published under Article 17(5) of Regulation (EU) No 305/2011 and that was in force on 8 January 2026, as long as that standard has not been withdrawn. The articles of Regulation 305/2011 that remain, including Article 5, no longer apply to products outside the legacy regime of Regulation (EU) 2024/3110, Article 95(3), (4) and (8).","evidenceIds":["e4","e5"]},{"text":"No Union or national provision requires the essential characteristics to be declared where the products are to be used.","evidenceIds":["e1"]},{"text":"The product is covered by a harmonised standard.","evidenceIds":["e1"]},{"text":"The product was manufactured on the construction site to be incorporated in the construction works concerned.","evidenceIds":["e2"]},{"text":"This takes place in accordance with the applicable national rules and under the responsibility of the persons designated under those rules as responsible for the safe execution of the works.","evidenceIds":["e2"]}],"timing":[{"text":"Article 5 is among the provisions of Regulation (EU) No 305/2011 that were kept when the rest was repealed from 8 January 2026; it is repealed from 8 January 2040, so 7 January 2040 is the last day on which it applies (Regulation (EU) 2024/3110, Article 94).","evidenceIds":["e6"]}],"limitations":["UNKNOWN: which products are still in the legacy regime. The Article 17(5) list is only partly archived: Implementing Decision (EU) 2019/451 as published (annex entries 1 to 6 and Annex II) and Implementing Decision (EU) 2026/284 (entries 13 to 17). The main list (OJ C 92 of 9 March 2018, p. 139) and entries 7 to 12 are not archived.","Implementing Decision (EU) 2026/284 added entries 13 to 17 to the Article 17(5) list with effect from 9 February 2026, after the date of 8 January 2026 in Article 95(3). The archived texts do not say how products covered only by those later entries fit the wording of Article 95(3) and (8): UNKNOWN.","For products governed by Regulation (EU) 2024/3110 that Regulation has its own rules, which are not covered here. When they start to apply to a product family depends on implementing acts (Article 95(9)); that was not established for any family.","Belgian or regional provisions that require essential characteristics to be declared, or that designate who is responsible for the safe execution of the works, were not identified; the derogation depends on them.","Article 14 of Regulation 2024/3110 lists derogations for custom-made and heritage products and has no separate ground for products manufactured on site. This derogation must not be carried over to products governed by that Regulation.","Regulation 305/2011 was read in the archived Dutch consolidation dated 29 May 2026, which has no legal force of its own; the English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-08","evidenceIds":["e6","e4","e7"],"note":"Start of the present scope, legacy products only: Article 95(8) of Regulation (EU) 2024/3110, which applies from 8 January 2026 because Article 96 does not list Article 95 among the exceptions. The rule itself is older; its first start date is not in the archived texts."},"applicationUntil":{"status":"KNOWN","value":"2040-01-08","evidenceIds":["e6","e5"],"note":"Exclusive: 7 January 2040 is the last day. For a product it can end earlier, when the harmonised standard is withdrawn (Article 95(3))."},"repeal":{"status":"KNOWN","value":"2040-01-08","evidenceIds":["e6"],"note":"Article 94 of Regulation (EU) 2024/3110."},"verifiedOn":"2026-12-25"}}
```

## lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002

- inputSha256: `9cf1878643da717eb9172939e49aa5030ec21fed759a647025268362d76e7df0`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-d4fef4314664ab4e5830bc4b (context), eu-construction-products-regulation-305-2011/p-dcb68ae8096fae7c27cef5cb (cited), eu-construction-products-regulation-305-2011/p-621816e026078526076cc968 (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (cited), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (cited), economic-law-code-2013/p-a2558c21d2d67dfdad41813b (context), economic-law-code-2013/p-6a477824d9305f5fd7385fb1 (cited), economic-law-code-2013/p-5e11316f9233b32701abb0de (context), economic-law-code-2013/p-19a2c80065603be6ebfb10e5 (context), economic-law-code-2013/p-a30738163014614f6839f9d0 (cited), economic-law-code-2013/p-badc45cbcb7b8c73777959cb (context), eu-construction-products-regulation-305-2011/p-24447f15d815cb6ccb71dcc8 (context), eu-construction-products-regulation-305-2011/p-6da735cd94bc537ff30d551c (cited), eu-construction-products-regulation-305-2011/p-d963b48e798833029cd0b3b7 (context), eu-construction-products-regulation-305-2011/p-1ad1fd343adb27cf46189bfa (cited), eu-construction-products-regulation-305-2011/p-87432543e1424e29c42dd832 (context), eu-construction-products-regulation-2024-3110/p-9e93fdff5ab50b23d24ec7d7 (context), eu-construction-products-regulation-2024-3110/p-a15a9059c4e1af7f0f0083fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002","kind":"obligation","title":"Regulation 305/2011, Article 11(6): the manufacturer must ensure that a product it makes available is accompanied by instructions and safety information in the language determined by the Member State (legacy products only)","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-dcb68ae8096fae7c27cef5cb","quote":"Fabrikanten zien erop toe dat wanneer zij een bouwproduct op de markt aanbieden, het product vergezeld gaat van instructies en informatie aangaande de veiligheid, in een taal, zoals bepaald door de betrokken lidstaat, die de gebruikers gemakkelijk kunnen begrijpen."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen."},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken."},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Europese beoordelingsdocumenten waarvan de referentienummers uiterlijk op 8 januari 2026 in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, blijven geldig tot 9 januari 2031, tenzij ze om andere redenen zijn vervallen."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-6a477824d9305f5fd7385fb1","quote":"Voor de producten bestemd voor consumenten zijn de etikettering en de informatie die dwingend voorgeschreven zijn bij dit boek en bij zijn uitvoeringsbesluiten, de gebruiksaanwijzingen en de garantiebewijzen minstens gesteld in een voor de gemiddelde consument begrijpelijke taal, gelet op het taalgebied waar de producten of diensten op de markt worden gebracht. Ten aanzien van de andere producten geldt dezelfde verplichting behalve indien de besluiten die ter uitvoering van de artikelen IX.4 en IX.5 genomen worden, in afwijkende voorwaarden voorzien."},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-a30738163014614f6839f9d0","quote":"Ten aanzien van producten en diensten waarvoor specifieke reglementering inzake veiligheid geldt, is dit boek alleen van toepassing voor de risico's die niet gereglementeerd worden in die specifieke reglementering."},{"id":"e7","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-6da735cd94bc537ff30d551c","quote":"Importeurs zien erop toe dat wanneer zij een bouwproduct op de markt aanbieden, het product vergezeld gaat van instructies en informatie aangaande de veiligheid, in een taal bepaald door de betrokken lidstaat, die de gebruikers gemakkelijk kunnen begrijpen."},{"id":"e8","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-1ad1fd343adb27cf46189bfa","quote":"Alvorens een bouwproduct op de markt aan te bieden, zorgen distributeurs ervoor dat op het product, waar vereist, de CE-markering is aangebracht en dat het vergezeld gaat van de krachtens deze verordening vereiste documenten en van instructies en veiligheidsinformatie in een taal bepaald door de betrokken lidstaat, die gebruikers gemakkelijk kunnen begrijpen,"},{"id":"e9","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b00b697c73e5c88ab1c28501","quote":"Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040."},{"id":"e10","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d092721a41fab0b38bc03787","quote":"Zij is van toepassing met ingang van 8 januari 2026, met uitzondering van de artikelen 1 tot en met artikel 4, artikel 5, leden 1 tot en met 7, artikel 7, lid 1, artikel 9, artikel 10, artikel 12, lid 1, eerste alinea, artikel 16, lid 3, artikel 37, lid 4, artikel 63, artikel 89 en artikel 90, en bijlagen I, II, III, IV, VII, IX en X daarbij, die van toepassing zijn met ingang van 7 januari 2025, en artikel 92, dat van toepassing is met ingang van 8 januari 2027."},{"id":"e11","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Producten worden niet in de handel gebracht op basis van Europese technische beoordelingen die na 9 januari 2036 overeenkomstig die Europese beoordelingsdocumenten zijn afgegeven."},{"id":"e12","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"5. Wanneer een overeenkomstig artikel 5, lid 8, of artikel 6, lid 1, van deze verordening vastgestelde geharmoniseerde technische specificatie betrekking heeft op hetzelfde product en hetzelfde beoogde gebruik als een Europees beoordelingsdocument waarvan het referentienummer is opgenomen in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst, wordt het Europees beoordelingsdocument niet langer gebruikt voor de toepassing van deze verordening en worden producten niet in de handel gebracht op basis van Europese technische beoordelingen die overeenkomstig dat Europees beoordelingsdocument zijn afgegeven."}],"actor":{"text":"Manufacturer","evidenceIds":["e1"]},"action":{"text":"Must ensure, when making a construction product available on the market, that the product is accompanied by instructions and safety information in a language determined by the Member State concerned that users can easily understand.","evidenceIds":["e1"]},"conditions":[{"text":"The product is covered by a harmonised standard whose reference is in the list published under Article 17(5) of Regulation (EU) No 305/2011 and that was in force on 8 January 2026, as long as that standard has not been withdrawn; OR by a European assessment document whose reference was in the Article 22 list by 8 January 2026 (for how long, see timing). The articles of Regulation 305/2011 that remain, including Articles 11, 13 and 14, apply only to those products (Regulation (EU) 2024/3110, Article 95(3), (4) and (8)).","evidenceIds":["e2","e3","e4"]},{"text":"Belgium: Article IX.9 of the Code of Economic Law requires instructions for use of products intended for consumers to be at least in a language that the average consumer understands, given the language area where the products are placed on the market. The same applies to other products unless decrees under Articles IX.4 and IX.5 provide otherwise. Where specific safety rules exist for a product, Book IX applies only to risks that those rules do not regulate (Article IX.1).","evidenceIds":["e5","e6"]},{"text":"Importers have a parallel duty when they make a construction product available (Article 13(4)), and distributors must check before making it available that these instructions and safety information accompany it (Article 14(2)). Those duties are not worked out here.","evidenceIds":["e7","e8"]}],"timing":[{"text":"Article 11 is among the provisions of Regulation (EU) No 305/2011 that were kept when the rest was repealed from 8 January 2026; it is repealed from 8 January 2040, so 7 January 2040 is the last day on which it applies (Regulation (EU) 2024/3110, Article 94).","evidenceIds":["e9"]},{"text":"A European assessment document on the Article 22 list by 8 January 2026 remains valid until 9 January 2031, unless it lapses earlier for another reason (Article 95(4), first sentence). UNKNOWN: what applies after that date to products on this route. Article 95(8) refers to products covered by the documents of Article 95(4) and does not itself require that the document is still valid.","evidenceIds":["e4","e2"]},{"text":"Separately, products are not placed on the market on the basis of European technical assessments issued under those documents after 9 January 2036 (Article 95(4), second sentence). In the archived Dutch text the date is attached to the issue of the assessment. UNKNOWN: whether it is also the last day for placing products on the market on the basis of earlier assessments.","evidenceIds":["e11"]},{"text":"The assessment-document route can end earlier: once a harmonised technical specification adopted under Article 5(8) or 6(1) of Regulation (EU) 2024/3110 covers the same product and the same intended use, the European assessment document is no longer used and products are not placed on the market on the basis of European technical assessments issued under it (Article 95(5)).","evidenceIds":["e12"]}],"limitations":["UNKNOWN: which products are still in the legacy regime. The Article 17(5) list is only partly archived: Implementing Decision (EU) 2019/451 as published (annex entries 1 to 6 and Annex II) and Implementing Decision (EU) 2026/284 (entries 13 to 17). The main list (OJ C 92 of 9 March 2018, p. 139) and entries 7 to 12 are not archived. The Article 22 list of European assessment documents is not archived either.","Implementing Decision (EU) 2026/284 added entries 13 to 17 to the Article 17(5) list with effect from 9 February 2026, after the date of 8 January 2026 in Article 95(3). The archived texts do not say how products covered only by those later entries fit the wording of Article 95(3) and (8): UNKNOWN.","For products governed by Regulation (EU) 2024/3110 that Regulation has its own rules, which are not covered here. When they start to apply to a product family depends on implementing acts (Article 95(9)); that was not established for any family.","UNKNOWN: whether Article IX.9 of the Belgian Code of Economic Law is the determination of the language that Article 11(6) refers to, or whether another Belgian rule makes it. The archived text of Article IX.9 does not mention Regulation 305/2011.","Regulation 305/2011 was read in the archived Dutch consolidation dated 29 May 2026, which has no legal force of its own; the English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-08","evidenceIds":["e9","e2","e10"],"note":"Start of the present scope, legacy products only: Article 95(8) of Regulation (EU) 2024/3110, which applies from 8 January 2026 because Article 96 does not list Article 95 among the exceptions. The rule itself is older; its first start date is not in the archived texts."},"applicationUntil":{"status":"KNOWN","value":"2040-01-08","evidenceIds":["e9","e3","e4","e12"],"note":"Exclusive: 7 January 2040 is the last day. For a product it can end earlier, when the harmonised standard is withdrawn (Article 95(3)) or, for products under a European assessment document, under Article 95(4) and (5) (see timing)."},"repeal":{"status":"KNOWN","value":"2040-01-08","evidenceIds":["e9"],"note":"Article 94 of Regulation (EU) 2024/3110."},"verifiedOn":"2026-12-25"}}
```

## lk-e2b70b4d-a39d-4c72-9b56-8e21d4f9a001

- inputSha256: `744de34e49aa2cf43a0ade83415bb8d64a112fda451d0fe2409e59b33e0bad14`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-0ecc13c86707b7afdf25a327 (context), eu-construction-products-regulation-305-2011/p-2cded81e6f95a7d0fdb0b6fe (cited), eu-construction-products-regulation-305-2011/p-ec8a77e04073ce27ced9c91a (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (cited), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (cited), eu-construction-products-regulation-2024-3110/p-9e93fdff5ab50b23d24ec7d7 (context), eu-construction-products-regulation-2024-3110/p-a15a9059c4e1af7f0f0083fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e2b70b4d-a39d-4c72-9b56-8e21d4f9a001","kind":"exception","title":"Regulation 305/2011, Article 37: a micro-enterprise may use other methods than type testing under systems 3 and 4 and may treat a system 3 product under system 4, if specific technical documentation shows compliance and equivalence (legacy products only)","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-2cded81e6f95a7d0fdb0b6fe","quote":"Micro-ondernemingen die een bouwproduct vervaardigen dat onder een geharmoniseerde norm valt, kunnen de bepaling van het producttype op basis van een typeonderzoek volgens de systemen 3 en 4 van bijlage V, vervangen door methoden die verschillen van die in de toepasselijke geharmoniseerde norm."},{"id":"e2","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-2cded81e6f95a7d0fdb0b6fe","quote":"Die fabrikanten kunnen ook bouwproducten waarop systeem 3 van toepassing is, behandelen overeenkomstig de bepalingen die gelden voor systeem 4."},{"id":"e3","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-2cded81e6f95a7d0fdb0b6fe","quote":"Indien een fabrikant deze vereenvoudigde procedures toepast, dient hij met specifieke technische documentatie aan te tonen dat het bouwproduct voldoet aan de toepasselijke voorschriften en dat de toegepaste procedures gelijkwaardig zijn aan de procedures waarin de geharmoniseerde normen voorzien."},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen."},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken."},{"id":"e6","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b00b697c73e5c88ab1c28501","quote":"Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040."},{"id":"e7","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d092721a41fab0b38bc03787","quote":"Zij is van toepassing met ingang van 8 januari 2026, met uitzondering van de artikelen 1 tot en met artikel 4, artikel 5, leden 1 tot en met 7, artikel 7, lid 1, artikel 9, artikel 10, artikel 12, lid 1, eerste alinea, artikel 16, lid 3, artikel 37, lid 4, artikel 63, artikel 89 en artikel 90, en bijlagen I, II, III, IV, VII, IX en X daarbij, die van toepassing zijn met ingang van 7 januari 2025, en artikel 92, dat van toepassing is met ingang van 8 januari 2027."}],"actor":{"text":"Micro-enterprise manufacturing a product covered by a harmonised standard","evidenceIds":["e1","e2","e3"]},"action":{"text":"May replace the determination of the product type on the basis of type testing under systems 3 and 4 of Annex V by methods that differ from those in the applicable harmonised standard. May also treat construction products to which system 3 applies under the provisions for system 4.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The manufacturer that uses these simplified procedures must show with specific technical documentation that the product meets the applicable requirements and that the procedures used are equivalent to those in the harmonised standards.","evidenceIds":["e3"]},{"text":"The product is covered by a harmonised standard whose reference is in the list published under Article 17(5) of Regulation (EU) No 305/2011 and that was in force on 8 January 2026, as long as that standard has not been withdrawn. The articles of Regulation 305/2011 that remain, including Article 37, no longer apply to products outside the legacy regime of Regulation (EU) 2024/3110, Article 95(3), (4) and (8).","evidenceIds":["e4","e5"]}],"timing":[{"text":"Article 37 is among the provisions of Regulation (EU) No 305/2011 that were kept when the rest was repealed from 8 January 2026; it is repealed from 8 January 2040, so 7 January 2040 is the last day on which it applies (Regulation (EU) 2024/3110, Article 94).","evidenceIds":["e6"]}],"limitations":["UNKNOWN: which products are still in the legacy regime. The Article 17(5) list is only partly archived: Implementing Decision (EU) 2019/451 as published (annex entries 1 to 6 and Annex II) and Implementing Decision (EU) 2026/284 (entries 13 to 17). The main list (OJ C 92 of 9 March 2018, p. 139) and entries 7 to 12 are not archived.","Implementing Decision (EU) 2026/284 added entries 13 to 17 to the Article 17(5) list with effect from 9 February 2026, after the date of 8 January 2026 in Article 95(3). The archived texts do not say how products covered only by those later entries fit the wording of Article 95(3) and (8): UNKNOWN.","For products governed by Regulation (EU) 2024/3110 that Regulation has its own rules, which are not covered here. When they start to apply to a product family depends on implementing acts (Article 95(9)); that was not established for any family.","Micro-enterprise is defined by reference to a Commission recommendation of 6 May 2003 that was not read for this record.","Regulation 305/2011 was read in the archived Dutch consolidation dated 29 May 2026, which has no legal force of its own; the English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-08","evidenceIds":["e6","e4","e7"],"note":"Start of the present scope, legacy products only: Article 95(8) of Regulation (EU) 2024/3110, which applies from 8 January 2026 because Article 96 does not list Article 95 among the exceptions. The rule itself is older; its first start date is not in the archived texts."},"applicationUntil":{"status":"KNOWN","value":"2040-01-08","evidenceIds":["e6","e5"],"note":"Exclusive: 7 January 2040 is the last day. For a product it can end earlier, when the harmonised standard is withdrawn (Article 95(3))."},"repeal":{"status":"KNOWN","value":"2040-01-08","evidenceIds":["e6"],"note":"Article 94 of Regulation (EU) 2024/3110."},"verifiedOn":"2026-12-25"}}
```

## lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009

- inputSha256: `1db28f130e116ec2b44420b3796fd7d5a3fc8f4d5f9088f8b28037e189f8113a`
- dependencyDigests: `{"lk-a9c4b8e3-c48a-49e1-8d72-b7c1a6e20008": "9415c445fc9ad5d82b6b30bc88da691a136c6bc638af1d0da719782260fbf684"}`
- passages: eu-construction-products-regulation-305-2011/p-94c50eb987d20c318053d11b (context), eu-construction-products-regulation-305-2011/p-60e46085affd611f54d758d4 (cited), eu-construction-products-regulation-305-2011/p-7af5ab6bd41d10bc9f74ef15 (context), eu-construction-products-regulation-305-2011/p-c3910e0e3fb94c43ea34a5e4 (context), eu-construction-products-regulation-305-2011/p-a39c7382efb235c5d9cb52a5 (cited), eu-construction-products-regulation-305-2011/p-207cc40094fed988e22b6f34 (context), eu-construction-products-regulation-305-2011/p-87108e84f0fba0e0bceb9d31 (context), eu-construction-products-regulation-305-2011/p-2457267a355bf37f9d3170d7 (cited), eu-construction-products-regulation-305-2011/p-bbdf6f0e1d06c809a7d446a6 (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (cited), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (cited), eu-construction-products-regulation-2024-3110/p-9e93fdff5ab50b23d24ec7d7 (context), eu-construction-products-regulation-2024-3110/p-a15a9059c4e1af7f0f0083fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009","kind":"exception","title":"Regulation 305/2011, Annex III, instructions for point 7: performance, in particular structural behaviour, may be expressed by reference to product documents or structural design calculations if these are attached to the declaration of performance (legacy products only)","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-60e46085affd611f54d758d4","quote":"De prestatie, met name wat het structureel gedrag van een bouwproduct betreft, mag echter worden uitgedrukt door te verwijzen naar de respectieve productdocumenten of de berekeningen voor het structureel ontwerp."},{"id":"e2","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-60e46085affd611f54d758d4","quote":"In dit geval moeten de desbetreffende documenten bij de prestatieverklaring worden gevoegd."},{"id":"e3","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-a39c7382efb235c5d9cb52a5","quote":"Indien een bouwproduct onder een geharmoniseerde norm valt of in overeenstemming is met een daarvoor verstrekte Europese technische beoordeling, stelt de fabrikant een prestatieverklaring op wanneer een dergelijk product in de handel wordt gebracht."},{"id":"e4","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-60e46085affd611f54d758d4","quote":"De prestatie moet op duidelijke en expliciete wijze worden aangegeven. Daarom mag de prestatie in de prestatieverklaring niet worden beschreven door uitsluitend een berekeningsformule op te nemen die door de ontvangers dient te worden toegepast."},{"id":"e5","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-60e46085affd611f54d758d4","quote":"Voorts moeten de in de referentiedocumenten aangegeven prestatieniveaus of -klassen in de eigenlijke prestatieverklaring worden weergegeven; deze mogen in de prestatieverklaring bijgevolg niet uitsluitend worden weergegeven door simpele verwijzingen naar die documenten."},{"id":"e6","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-2457267a355bf37f9d3170d7","quote":"De prestatieverklaring wordt opgesteld volgens het model in bijlage III."},{"id":"e7","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen."},{"id":"e8","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken."},{"id":"e9","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Europese beoordelingsdocumenten waarvan de referentienummers uiterlijk op 8 januari 2026 in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, blijven geldig tot 9 januari 2031, tenzij ze om andere redenen zijn vervallen."},{"id":"e10","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b00b697c73e5c88ab1c28501","quote":"Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040."},{"id":"e11","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d092721a41fab0b38bc03787","quote":"Zij is van toepassing met ingang van 8 januari 2026, met uitzondering van de artikelen 1 tot en met artikel 4, artikel 5, leden 1 tot en met 7, artikel 7, lid 1, artikel 9, artikel 10, artikel 12, lid 1, eerste alinea, artikel 16, lid 3, artikel 37, lid 4, artikel 63, artikel 89 en artikel 90, en bijlagen I, II, III, IV, VII, IX en X daarbij, die van toepassing zijn met ingang van 7 januari 2025, en artikel 92, dat van toepassing is met ingang van 8 januari 2027."},{"id":"e12","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Producten worden niet in de handel gebracht op basis van Europese technische beoordelingen die na 9 januari 2036 overeenkomstig die Europese beoordelingsdocumenten zijn afgegeven."},{"id":"e13","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"5. Wanneer een overeenkomstig artikel 5, lid 8, of artikel 6, lid 1, van deze verordening vastgestelde geharmoniseerde technische specificatie betrekking heeft op hetzelfde product en hetzelfde beoogde gebruik als een Europees beoordelingsdocument waarvan het referentienummer is opgenomen in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst, wordt het Europees beoordelingsdocument niet langer gebruikt voor de toepassing van deze verordening en worden producten niet in de handel gebracht op basis van Europese technische beoordelingen die overeenkomstig dat Europees beoordelingsdocument zijn afgegeven."}],"actor":{"text":"Manufacturer drawing up a declaration of performance","evidenceIds":["e1","e2","e3"]},"action":{"text":"May express the performance of the product, in particular its structural behaviour, by referring to the respective product documents or the structural design calculations. Must then attach the documents concerned to the declaration of performance.","evidenceIds":["e1","e2"]},"conditions":[{"text":"This is an exception (\"echter\") to the preceding instructions: performance must be stated clearly and explicitly, not only by a calculation formula for the recipient to apply, and not only by simple references to reference documents.","evidenceIds":["e1","e4","e5"]},{"text":"The declaration of performance is drawn up according to the model in Annex III (Article 6(4)); this rule is part of the instructions to that model.","evidenceIds":["e6"]},{"text":"The product is covered by a harmonised standard whose reference is in the list published under Article 17(5) of Regulation (EU) No 305/2011 and that was in force on 8 January 2026, as long as that standard has not been withdrawn; OR by a European assessment document whose reference was in the Article 22 list by 8 January 2026 (for how long, see timing). The articles of Regulation 305/2011 that remain, including Article 6, which prescribes the Annex III model, apply only to those products (Regulation (EU) 2024/3110, Article 95(3), (4) and (8)).","evidenceIds":["e7","e8","e9"]}],"timing":[{"text":"Annex III is among the provisions of Regulation (EU) No 305/2011 that were kept when the rest was repealed from 8 January 2026; it is repealed from 8 January 2040, so 7 January 2040 is the last day on which it applies (Regulation (EU) 2024/3110, Article 94).","evidenceIds":["e10"]},{"text":"A European assessment document on the Article 22 list by 8 January 2026 remains valid until 9 January 2031, unless it lapses earlier for another reason (Article 95(4), first sentence). UNKNOWN: what applies after that date to products on this route. Article 95(8) refers to products covered by the documents of Article 95(4) and does not itself require that the document is still valid.","evidenceIds":["e9","e7"]},{"text":"Separately, products are not placed on the market on the basis of European technical assessments issued under those documents after 9 January 2036 (Article 95(4), second sentence). In the archived Dutch text the date is attached to the issue of the assessment. UNKNOWN: whether it is also the last day for placing products on the market on the basis of earlier assessments.","evidenceIds":["e12"]},{"text":"The assessment-document route can end earlier: once a harmonised technical specification adopted under Article 5(8) or 6(1) of Regulation (EU) 2024/3110 covers the same product and the same intended use, the European assessment document is no longer used and products are not placed on the market on the basis of European technical assessments issued under it (Article 95(5)).","evidenceIds":["e13"]}],"limitations":["UNKNOWN: which products are still in the legacy regime. The Article 17(5) list is only partly archived: Implementing Decision (EU) 2019/451 as published (annex entries 1 to 6 and Annex II) and Implementing Decision (EU) 2026/284 (entries 13 to 17). The main list (OJ C 92 of 9 March 2018, p. 139) and entries 7 to 12 are not archived. The Article 22 list of European assessment documents is not archived either.","Implementing Decision (EU) 2026/284 added entries 13 to 17 to the Article 17(5) list with effect from 9 February 2026, after the date of 8 January 2026 in Article 95(3). The archived texts do not say how products covered only by those later entries fit the wording of Article 95(3) and (8): UNKNOWN.","For products governed by Regulation (EU) 2024/3110 that Regulation has its own rules, which are not covered here (its declaration of performance and conformity is a different document). When they start to apply to a product family depends on implementing acts (Article 95(9)); that was not established for any family.","The permission and the duty to attach are kept in one record because the text allows the reference only together with the attached documents.","The archived text does not define \"product documents\" and gives structural behaviour as the main example (\"met name\"), not as the only case.","Article 95(8) of Regulation 2024/3110 lists articles, not annexes; that Annex III is limited to legacy products follows from its use through Article 6(4).","Regulation 305/2011 was read in the archived Dutch consolidation dated 29 May 2026, which has no legal force of its own; the English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-a9c4b8e3-c48a-49e1-8d72-b7c1a6e20008","evidenceIds":["e1"],"note":"The instructions for point 7 allow this way of expressing performance as an exception to the rule that performance must be stated explicitly in the declaration itself."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-08","evidenceIds":["e10","e7","e11"],"note":"Start of the present scope, legacy products only: Article 95(8) of Regulation (EU) 2024/3110 (Annex III through Article 6), which applies from 8 January 2026 because Article 96 does not list Article 95 among the exceptions. The rule itself is older; its first start date is not in the archived texts."},"applicationUntil":{"status":"KNOWN","value":"2040-01-08","evidenceIds":["e10","e8","e9","e13"],"note":"Exclusive: 7 January 2040 is the last day. For a product it can end earlier, when the harmonised standard is withdrawn (Article 95(3)) or, for products under a European assessment document, under Article 95(4) and (5) (see timing)."},"repeal":{"status":"KNOWN","value":"2040-01-08","evidenceIds":["e10"],"note":"Article 94 of Regulation (EU) 2024/3110."},"verifiedOn":"2026-12-25"}}
```

## lk-f029db62-e25a-4b13-8c40-8df9b31c0001

- inputSha256: `c70984e9628417273a1e61bbc9ba2e65a70c4a1581f9a4a6816c2e5b95e76103`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-d4fef4314664ab4e5830bc4b (context), eu-construction-products-regulation-305-2011/p-dcb68ae8096fae7c27cef5cb (cited), eu-construction-products-regulation-305-2011/p-621816e026078526076cc968 (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (cited), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (cited), eu-construction-products-regulation-2024-3110/p-9e93fdff5ab50b23d24ec7d7 (context), eu-construction-products-regulation-2024-3110/p-a15a9059c4e1af7f0f0083fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f029db62-e25a-4b13-8c40-8df9b31c0001","kind":"obligation","title":"Regulation 305/2011, Article 11(4): the manufacturer must ensure that its products bear a type, batch or serial number or another means of identification (legacy products only)","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-dcb68ae8096fae7c27cef5cb","quote":"Fabrikanten zorgen ervoor dat op hun bouwproducten een type-, partij- of serienummer, dan wel een ander identificatiemiddel wordt aangebracht of, wanneer dit door de omvang of aard van het product niet mogelijk is, dat de vereiste informatie op de verpakking of in een bij het bouwproduct gevoegd document wordt vermeld."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen."},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken."},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Europese beoordelingsdocumenten waarvan de referentienummers uiterlijk op 8 januari 2026 in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, blijven geldig tot 9 januari 2031, tenzij ze om andere redenen zijn vervallen."},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b00b697c73e5c88ab1c28501","quote":"Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040."},{"id":"e6","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d092721a41fab0b38bc03787","quote":"Zij is van toepassing met ingang van 8 januari 2026, met uitzondering van de artikelen 1 tot en met artikel 4, artikel 5, leden 1 tot en met 7, artikel 7, lid 1, artikel 9, artikel 10, artikel 12, lid 1, eerste alinea, artikel 16, lid 3, artikel 37, lid 4, artikel 63, artikel 89 en artikel 90, en bijlagen I, II, III, IV, VII, IX en X daarbij, die van toepassing zijn met ingang van 7 januari 2025, en artikel 92, dat van toepassing is met ingang van 8 januari 2027."},{"id":"e7","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Producten worden niet in de handel gebracht op basis van Europese technische beoordelingen die na 9 januari 2036 overeenkomstig die Europese beoordelingsdocumenten zijn afgegeven."},{"id":"e8","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"5. Wanneer een overeenkomstig artikel 5, lid 8, of artikel 6, lid 1, van deze verordening vastgestelde geharmoniseerde technische specificatie betrekking heeft op hetzelfde product en hetzelfde beoogde gebruik als een Europees beoordelingsdocument waarvan het referentienummer is opgenomen in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst, wordt het Europees beoordelingsdocument niet langer gebruikt voor de toepassing van deze verordening en worden producten niet in de handel gebracht op basis van Europese technische beoordelingen die overeenkomstig dat Europees beoordelingsdocument zijn afgegeven."}],"actor":{"text":"Manufacturer","evidenceIds":["e1"]},"action":{"text":"Must ensure that its construction products bear a type, batch or serial number or another means of identification.","evidenceIds":["e1"]},"conditions":[{"text":"The product is covered by a harmonised standard whose reference is in the list published under Article 17(5) of Regulation (EU) No 305/2011 and that was in force on 8 January 2026, as long as that standard has not been withdrawn; OR by a European assessment document whose reference was in the Article 22 list by 8 January 2026 (for how long, see timing). The articles of Regulation 305/2011 that remain, including Article 11, apply only to those products (Regulation (EU) 2024/3110, Article 95(3), (4) and (8)).","evidenceIds":["e2","e3","e4"]}],"exceptions":[{"text":"Where the size or nature of the product makes this impossible, the required information must be given on the packaging or in a document accompanying the product. This is another place for the same information, not a release from the duty.","evidenceIds":["e1"]}],"timing":[{"text":"Article 11 is among the provisions of Regulation (EU) No 305/2011 that were kept when the rest was repealed from 8 January 2026; it is repealed from 8 January 2040, so 7 January 2040 is the last day on which it applies (Regulation (EU) 2024/3110, Article 94).","evidenceIds":["e5"]},{"text":"A European assessment document on the Article 22 list by 8 January 2026 remains valid until 9 January 2031, unless it lapses earlier for another reason (Article 95(4), first sentence). UNKNOWN: what applies after that date to products on this route. Article 95(8) refers to products covered by the documents of Article 95(4) and does not itself require that the document is still valid.","evidenceIds":["e4","e2"]},{"text":"Separately, products are not placed on the market on the basis of European technical assessments issued under those documents after 9 January 2036 (Article 95(4), second sentence). In the archived Dutch text the date is attached to the issue of the assessment. UNKNOWN: whether it is also the last day for placing products on the market on the basis of earlier assessments.","evidenceIds":["e7"]},{"text":"The assessment-document route can end earlier: once a harmonised technical specification adopted under Article 5(8) or 6(1) of Regulation (EU) 2024/3110 covers the same product and the same intended use, the European assessment document is no longer used and products are not placed on the market on the basis of European technical assessments issued under it (Article 95(5)).","evidenceIds":["e8"]}],"limitations":["UNKNOWN: which products are still in the legacy regime. The Article 17(5) list is only partly archived: Implementing Decision (EU) 2019/451 as published (annex entries 1 to 6 and Annex II) and Implementing Decision (EU) 2026/284 (entries 13 to 17). The main list (OJ C 92 of 9 March 2018, p. 139) and entries 7 to 12 are not archived. The Article 22 list of European assessment documents is not archived either.","Implementing Decision (EU) 2026/284 added entries 13 to 17 to the Article 17(5) list with effect from 9 February 2026, after the date of 8 January 2026 in Article 95(3). The archived texts do not say how products covered only by those later entries fit the wording of Article 95(3) and (8): UNKNOWN.","For products governed by Regulation (EU) 2024/3110 that Regulation has its own rules, which are not covered here (Article 22(5) has its own identification duty). When they start to apply to a product family depends on implementing acts (Article 95(9)); that was not established for any family.","Regulation 305/2011 was read in the archived Dutch consolidation dated 29 May 2026, which has no legal force of its own; the English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-08","evidenceIds":["e5","e2","e6"],"note":"Start of the present scope, legacy products only: Article 95(8) of Regulation (EU) 2024/3110, which applies from 8 January 2026 because Article 96 does not list Article 95 among the exceptions. The rule itself is older; its first start date is not in the archived texts."},"applicationUntil":{"status":"KNOWN","value":"2040-01-08","evidenceIds":["e5","e3","e4","e8"],"note":"Exclusive: 7 January 2040 is the last day. For a product it can end earlier, when the harmonised standard is withdrawn (Article 95(3)) or, for products under a European assessment document, under Article 95(4) and (5) (see timing)."},"repeal":{"status":"KNOWN","value":"2040-01-08","evidenceIds":["e5"],"note":"Article 94 of Regulation (EU) 2024/3110."},"verifiedOn":"2026-12-25"}}
```

## lk-f2a6c9d1-a72c-4bd9-8e61-dc39a7b2000a

- inputSha256: `fb328c2435db71c046509666e020b3a9c4a33c80d7a5e2607f77a5a3f2e8323a`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-6e90ffcb715feae6d942a0e0 (context), eu-construction-products-regulation-305-2011/p-94c50eb987d20c318053d11b (cited), eu-construction-products-regulation-305-2011/p-60e46085affd611f54d758d4 (context), eu-construction-products-regulation-305-2011/p-87108e84f0fba0e0bceb9d31 (context), eu-construction-products-regulation-305-2011/p-2457267a355bf37f9d3170d7 (cited), eu-construction-products-regulation-305-2011/p-bbdf6f0e1d06c809a7d446a6 (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (cited), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (cited), eu-construction-products-regulation-2024-3110/p-9e93fdff5ab50b23d24ec7d7 (context), eu-construction-products-regulation-2024-3110/p-a15a9059c4e1af7f0f0083fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2a6c9d1-a72c-4bd9-8e61-dc39a7b2000a","kind":"obligation","title":"Regulation 305/2011, Annex III section 2: a manufacturer that uses one declaration of performance for several product types must state at least the declaration number, the identification code and the declared performance separately and clearly for each product variant (legacy products only)","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-94c50eb987d20c318053d11b","quote":"Als een fabrikant één enkele prestatieverklaring voor verschillende producttypen wil indienen, moeten minimaal de volgende onderdelen voor iedere productvariant apart en duidelijk worden vermeld: het nummer van de prestatieverklaring, de identificatiecode onder punt 1 en de aangegeven prestatie(s) onder punt 7."},{"id":"e2","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-2457267a355bf37f9d3170d7","quote":"De prestatieverklaring wordt opgesteld volgens het model in bijlage III."},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen."},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken."},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Europese beoordelingsdocumenten waarvan de referentienummers uiterlijk op 8 januari 2026 in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, blijven geldig tot 9 januari 2031, tenzij ze om andere redenen zijn vervallen."},{"id":"e6","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b00b697c73e5c88ab1c28501","quote":"Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040."},{"id":"e7","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d092721a41fab0b38bc03787","quote":"Zij is van toepassing met ingang van 8 januari 2026, met uitzondering van de artikelen 1 tot en met artikel 4, artikel 5, leden 1 tot en met 7, artikel 7, lid 1, artikel 9, artikel 10, artikel 12, lid 1, eerste alinea, artikel 16, lid 3, artikel 37, lid 4, artikel 63, artikel 89 en artikel 90, en bijlagen I, II, III, IV, VII, IX en X daarbij, die van toepassing zijn met ingang van 7 januari 2025, en artikel 92, dat van toepassing is met ingang van 8 januari 2027."},{"id":"e8","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Producten worden niet in de handel gebracht op basis van Europese technische beoordelingen die na 9 januari 2036 overeenkomstig die Europese beoordelingsdocumenten zijn afgegeven."},{"id":"e9","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"5. Wanneer een overeenkomstig artikel 5, lid 8, of artikel 6, lid 1, van deze verordening vastgestelde geharmoniseerde technische specificatie betrekking heeft op hetzelfde product en hetzelfde beoogde gebruik als een Europees beoordelingsdocument waarvan het referentienummer is opgenomen in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst, wordt het Europees beoordelingsdocument niet langer gebruikt voor de toepassing van deze verordening en worden producten niet in de handel gebracht op basis van Europese technische beoordelingen die overeenkomstig dat Europees beoordelingsdocument zijn afgegeven."}],"actor":{"text":"Manufacturer that wants to use one declaration of performance for several product types","evidenceIds":["e1"]},"action":{"text":"Must state at least the following separately and clearly for each product variant: the number of the declaration of performance, the identification code under point 1 and the declared performance under point 7. The text sets this as a minimum, not as a complete list.","evidenceIds":["e1"]},"conditions":[{"text":"The manufacturer chooses to use one single declaration of performance for different product types.","evidenceIds":["e1"]},{"text":"The declaration of performance is drawn up according to the model in Annex III (Article 6(4)); this rule is part of the instructions to that model.","evidenceIds":["e2"]},{"text":"The product is covered by a harmonised standard whose reference is in the list published under Article 17(5) of Regulation (EU) No 305/2011 and that was in force on 8 January 2026, as long as that standard has not been withdrawn; OR by a European assessment document whose reference was in the Article 22 list by 8 January 2026 (for how long, see timing). The articles of Regulation 305/2011 that remain, including Article 6, which prescribes the Annex III model, apply only to those products (Regulation (EU) 2024/3110, Article 95(3), (4) and (8)).","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"Annex III is among the provisions of Regulation (EU) No 305/2011 that were kept when the rest was repealed from 8 January 2026; it is repealed from 8 January 2040, so 7 January 2040 is the last day on which it applies (Regulation (EU) 2024/3110, Article 94).","evidenceIds":["e6"]},{"text":"A European assessment document on the Article 22 list by 8 January 2026 remains valid until 9 January 2031, unless it lapses earlier for another reason (Article 95(4), first sentence). UNKNOWN: what applies after that date to products on this route. Article 95(8) refers to products covered by the documents of Article 95(4) and does not itself require that the document is still valid.","evidenceIds":["e5","e3"]},{"text":"Separately, products are not placed on the market on the basis of European technical assessments issued under those documents after 9 January 2036 (Article 95(4), second sentence). In the archived Dutch text the date is attached to the issue of the assessment. UNKNOWN: whether it is also the last day for placing products on the market on the basis of earlier assessments.","evidenceIds":["e8"]},{"text":"The assessment-document route can end earlier: once a harmonised technical specification adopted under Article 5(8) or 6(1) of Regulation (EU) 2024/3110 covers the same product and the same intended use, the European assessment document is no longer used and products are not placed on the market on the basis of European technical assessments issued under it (Article 95(5)).","evidenceIds":["e9"]}],"limitations":["UNKNOWN: which products are still in the legacy regime. The Article 17(5) list is only partly archived: Implementing Decision (EU) 2019/451 as published (annex entries 1 to 6 and Annex II) and Implementing Decision (EU) 2026/284 (entries 13 to 17). The main list (OJ C 92 of 9 March 2018, p. 139) and entries 7 to 12 are not archived. The Article 22 list of European assessment documents is not archived either.","Implementing Decision (EU) 2026/284 added entries 13 to 17 to the Article 17(5) list with effect from 9 February 2026, after the date of 8 January 2026 in Article 95(3). The archived texts do not say how products covered only by those later entries fit the wording of Article 95(3) and (8): UNKNOWN.","For products governed by Regulation (EU) 2024/3110 that Regulation has its own rules, which are not covered here (its declaration of performance and conformity is a different document). When they start to apply to a product family depends on implementing acts (Article 95(9)); that was not established for any family.","Article 95(8) of Regulation 2024/3110 lists articles, not annexes; that Annex III is limited to legacy products follows from its use through Article 6(4).","Regulation 305/2011 was read in the archived Dutch consolidation dated 29 May 2026, which has no legal force of its own; the English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-08","evidenceIds":["e6","e3","e7"],"note":"Start of the present scope, legacy products only: Article 95(8) of Regulation (EU) 2024/3110 (Annex III through Article 6), which applies from 8 January 2026 because Article 96 does not list Article 95 among the exceptions. The rule itself is older; its first start date is not in the archived texts."},"applicationUntil":{"status":"KNOWN","value":"2040-01-08","evidenceIds":["e6","e4","e5","e9"],"note":"Exclusive: 7 January 2040 is the last day. For a product it can end earlier, when the harmonised standard is withdrawn (Article 95(3)) or, for products under a European assessment document, under Article 95(4) and (5) (see timing)."},"repeal":{"status":"KNOWN","value":"2040-01-08","evidenceIds":["e6"],"note":"Article 94 of Regulation (EU) 2024/3110."},"verifiedOn":"2026-12-25"}}
```

## lk-f6a20c91-c48a-49e1-8d72-b7c1a6e20007

- inputSha256: `39f84913f2ff7dbdc4186bef294a07a000fcf07388bde3c3c32f112b00536c2b`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-94c50eb987d20c318053d11b (context), eu-construction-products-regulation-305-2011/p-60e46085affd611f54d758d4 (cited), eu-construction-products-regulation-305-2011/p-7af5ab6bd41d10bc9f74ef15 (context), eu-construction-products-regulation-305-2011/p-c3910e0e3fb94c43ea34a5e4 (context), eu-construction-products-regulation-305-2011/p-a39c7382efb235c5d9cb52a5 (cited), eu-construction-products-regulation-305-2011/p-207cc40094fed988e22b6f34 (context), eu-construction-products-regulation-305-2011/p-87108e84f0fba0e0bceb9d31 (cited), eu-construction-products-regulation-305-2011/p-2457267a355bf37f9d3170d7 (cited), eu-construction-products-regulation-305-2011/p-bbdf6f0e1d06c809a7d446a6 (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (cited), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (cited), eu-construction-products-regulation-2024-3110/p-9e93fdff5ab50b23d24ec7d7 (context), eu-construction-products-regulation-2024-3110/p-a15a9059c4e1af7f0f0083fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f6a20c91-c48a-49e1-8d72-b7c1a6e20007","kind":"obligation","title":"Regulation 305/2011, Article 6(3) and Annex III point 7: the declaration of performance must list the essential characteristics for the intended use with the declared performance, and \"NPD\" where none is declared, but not for every characteristic (legacy products only)","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-60e46085affd611f54d758d4","quote":"de lijst van essentiële kenmerken die voor het/de onder punt 2 aangegeven beoogde gebruik(en) in de geharmoniseerde technische specificatie zijn bepaald, en"},{"id":"e2","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-60e46085affd611f54d758d4","quote":"de aangegeven prestatie voor elk essentieel kenmerk vermeld in niveaus, klassen of in een beschrijving met betrekking tot deze kenmerken."},{"id":"e3","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-60e46085affd611f54d758d4","quote":"Voor kenmerken waar geen prestatie voor is aangegeven, moeten de letters „NPD” (No Performance Determined — geen prestatie bepaald) worden vermeld."},{"id":"e4","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-a39c7382efb235c5d9cb52a5","quote":"Indien een bouwproduct onder een geharmoniseerde norm valt of in overeenstemming is met een daarvoor verstrekte Europese technische beoordeling, stelt de fabrikant een prestatieverklaring op wanneer een dergelijk product in de handel wordt gebracht."},{"id":"e5","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-87108e84f0fba0e0bceb9d31","quote":"de lijst van essentiële kenmerken die voor het aangegeven beoogde gebruik in de geharmoniseerde technische specificatie zijn bepaald;"},{"id":"e6","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-2457267a355bf37f9d3170d7","quote":"de in de lijst vermelde essentiële kenmerken waarvoor geen prestaties zijn aangegeven, de letters „NPD” (No Performance Determined — geen prestatie bepaald);"},{"id":"e7","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-2457267a355bf37f9d3170d7","quote":"de prestaties van minstens één essentieel kenmerk van het bouwproduct dat relevant is voor het(de) aangegeven beoogde gebruik(en);"},{"id":"e8","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-2457267a355bf37f9d3170d7","quote":"de prestaties van die essentiële kenmerken van het bouwproduct die verband houden met het beoogde gebruik of de beoogde gebruiksvormen, met inoverwegingneming van de bepalingen met betrekking tot het beoogde gebruik of de beoogde gebruiksvormen waar de fabrikant voornemens is het product op de markt aan te bieden;"},{"id":"e9","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-2457267a355bf37f9d3170d7","quote":"indien voor dat product een Europese technische beoordeling is verstrekt, de prestaties van het bouwproduct in niveaus of klassen, of in een beschrijving, met betrekking tot alle essentiële kenmerken die in de betrokken Europese technische beoordeling zijn aangegeven."},{"id":"e10","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-2457267a355bf37f9d3170d7","quote":"De prestatieverklaring wordt opgesteld volgens het model in bijlage III."},{"id":"e11","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen."},{"id":"e12","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken."},{"id":"e13","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Europese beoordelingsdocumenten waarvan de referentienummers uiterlijk op 8 januari 2026 in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, blijven geldig tot 9 januari 2031, tenzij ze om andere redenen zijn vervallen."},{"id":"e14","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b00b697c73e5c88ab1c28501","quote":"Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040."},{"id":"e15","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d092721a41fab0b38bc03787","quote":"Zij is van toepassing met ingang van 8 januari 2026, met uitzondering van de artikelen 1 tot en met artikel 4, artikel 5, leden 1 tot en met 7, artikel 7, lid 1, artikel 9, artikel 10, artikel 12, lid 1, eerste alinea, artikel 16, lid 3, artikel 37, lid 4, artikel 63, artikel 89 en artikel 90, en bijlagen I, II, III, IV, VII, IX en X daarbij, die van toepassing zijn met ingang van 7 januari 2025, en artikel 92, dat van toepassing is met ingang van 8 januari 2027."},{"id":"e16","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Producten worden niet in de handel gebracht op basis van Europese technische beoordelingen die na 9 januari 2036 overeenkomstig die Europese beoordelingsdocumenten zijn afgegeven."},{"id":"e17","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"5. Wanneer een overeenkomstig artikel 5, lid 8, of artikel 6, lid 1, van deze verordening vastgestelde geharmoniseerde technische specificatie betrekking heeft op hetzelfde product en hetzelfde beoogde gebruik als een Europees beoordelingsdocument waarvan het referentienummer is opgenomen in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst, wordt het Europees beoordelingsdocument niet langer gebruikt voor de toepassing van deze verordening en worden producten niet in de handel gebracht op basis van Europese technische beoordelingen die overeenkomstig dat Europees beoordelingsdocument zijn afgegeven."}],"actor":{"text":"Manufacturer drawing up a declaration of performance","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Must list in the declaration of performance the essential characteristics that the harmonised technical specification lays down for the declared intended use, and give the declared performance for each by level, class or description. Must state the letters \"NPD\" (No Performance Determined) for listed characteristics for which no performance is declared.","evidenceIds":["e1","e2","e3","e5","e6"]},"conditions":[{"text":"NPD cannot be used for every characteristic: the declaration must contain the performance of at least one essential characteristic of the product that is relevant for the declared intended use (Article 6(3)(c)).","evidenceIds":["e7"]},{"text":"The declaration must contain the performance of those essential characteristics that are related to the intended use, taking into consideration the provisions on that intended use where the manufacturer intends to make the product available on the market (Article 6(3)(e)).","evidenceIds":["e8"]},{"text":"Where a European technical assessment has been issued for the product, the declaration must contain the performance, by level, class or description, for all essential characteristics contained in that assessment (Article 6(3)(g)).","evidenceIds":["e9"]},{"text":"The declaration of performance is drawn up according to the model in Annex III (Article 6(4)); this rule is part of the instructions to that model.","evidenceIds":["e10"]},{"text":"The product is covered by a harmonised standard whose reference is in the list published under Article 17(5) of Regulation (EU) No 305/2011 and that was in force on 8 January 2026, as long as that standard has not been withdrawn; OR by a European assessment document whose reference was in the Article 22 list by 8 January 2026 (for how long, see timing). The articles of Regulation 305/2011 that remain, including Article 6, which prescribes the Annex III model, apply only to those products (Regulation (EU) 2024/3110, Article 95(3), (4) and (8)).","evidenceIds":["e11","e12","e13"]}],"timing":[{"text":"Article 6 and Annex III are among the provisions of Regulation (EU) No 305/2011 that were kept when the rest was repealed from 8 January 2026; they are repealed from 8 January 2040, so 7 January 2040 is the last day on which they apply (Regulation (EU) 2024/3110, Article 94).","evidenceIds":["e14"]},{"text":"A European assessment document on the Article 22 list by 8 January 2026 remains valid until 9 January 2031, unless it lapses earlier for another reason (Article 95(4), first sentence). UNKNOWN: what applies after that date to products on this route. Article 95(8) refers to products covered by the documents of Article 95(4) and does not itself require that the document is still valid.","evidenceIds":["e13","e11"]},{"text":"Separately, products are not placed on the market on the basis of European technical assessments issued under those documents after 9 January 2036 (Article 95(4), second sentence). In the archived Dutch text the date is attached to the issue of the assessment. UNKNOWN: whether it is also the last day for placing products on the market on the basis of earlier assessments.","evidenceIds":["e16"]},{"text":"The assessment-document route can end earlier: once a harmonised technical specification adopted under Article 5(8) or 6(1) of Regulation (EU) 2024/3110 covers the same product and the same intended use, the European assessment document is no longer used and products are not placed on the market on the basis of European technical assessments issued under it (Article 95(5)).","evidenceIds":["e17"]}],"limitations":["UNKNOWN: which products are still in the legacy regime. The Article 17(5) list is only partly archived: Implementing Decision (EU) 2019/451 as published (annex entries 1 to 6 and Annex II) and Implementing Decision (EU) 2026/284 (entries 13 to 17). The main list (OJ C 92 of 9 March 2018, p. 139) and entries 7 to 12 are not archived. The Article 22 list of European assessment documents is not archived either.","Implementing Decision (EU) 2026/284 added entries 13 to 17 to the Article 17(5) list with effect from 9 February 2026, after the date of 8 January 2026 in Article 95(3). The archived texts do not say how products covered only by those later entries fit the wording of Article 95(3) and (8): UNKNOWN.","For products governed by Regulation (EU) 2024/3110 that Regulation has its own rules, which are not covered here (its declaration of performance and conformity is a different document). When they start to apply to a product family depends on implementing acts (Article 95(9)); that was not established for any family.","Belgian or regional provisions that require the performance of a characteristic to be declared for a given intended use were not identified. Whether NPD is allowed for a given characteristic of a given product is therefore UNKNOWN here.","The other content that Article 6(2) and (3) requires in the declaration is not covered here.","Article 95(8) of Regulation 2024/3110 lists articles, not annexes; that Annex III is limited to legacy products follows from its use through Article 6(4).","Regulation 305/2011 was read in the archived Dutch consolidation dated 29 May 2026, which has no legal force of its own; the English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-08","evidenceIds":["e14","e11","e15"],"note":"Start of the present scope, legacy products only: Article 95(8) of Regulation (EU) 2024/3110 (Annex III through Article 6), which applies from 8 January 2026 because Article 96 does not list Article 95 among the exceptions. The rule itself is older; its first start date is not in the archived texts."},"applicationUntil":{"status":"KNOWN","value":"2040-01-08","evidenceIds":["e14","e12","e13","e17"],"note":"Exclusive: 7 January 2040 is the last day. For a product it can end earlier, when the harmonised standard is withdrawn (Article 95(3)) or, for products under a European assessment document, under Article 95(4) and (5) (see timing)."},"repeal":{"status":"KNOWN","value":"2040-01-08","evidenceIds":["e14"],"note":"Article 94 of Regulation (EU) 2024/3110."},"verifiedOn":"2026-12-25"}}
```

## lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458

- inputSha256: `8f67e96d0eca776609e4cf42a67fef71c245ad5813f54c33e5968ac23cff34c0`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-aaf5961641093c7dc6fe1966 (context), eu-machinery-directive-2006-42/p-5da66a28f104979cea5df6aa (cited), eu-machinery-directive-2006-42/p-9b34c4e51d6670b2128d3835 (context), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context), eu-machinery-directive-2006-42/p-b8f648b0edf8a653a62b4d25 (cited), eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-472c57b10992a9fb2c851595 (context), eu-machinery-regulation-2023-1230/p-39e0b7597e182e4ff0923847 (cited), eu-machinery-regulation-2023-1230/p-9e139bcc71681255357b6a11 (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-9e61f23d94219650c0ef201f (context), eu-machinery-regulation-2023-1230/p-a366e3d1a9eae9d15beb8f15 (cited), eu-machinery-regulation-2023-1230/p-2b8d29e68217d2f91f7c9563 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458","kind":"obligation","title":"Machinery Directive 2006/42 Annex I point 1.1.7: for machinery intended for use in, or itself creating, a hazardous environment, the operator must have good working conditions and be protected against all foreseeable hazards (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:\na)\nzich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-5da66a28f104979cea5df6aa","quote":"Indien de machine bedoeld is om te worden gebruikt in een gevaarlijke omgeving die risico's voor de gezondheid of de veiligheid van de bediener vertoont, dan wel indien de machine zelf een gevaarlijke omgeving creëert, moet er met passende middelen voor worden gezorgd dat de bediener in goede arbeidsomstandigheden werkt en beschermd is tegen alle voorzienbare gevaren."},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-39e0b7597e182e4ff0923847","quote":"Indien de machine of het verwante product bedoeld is om te worden gebruikt in een gevaarlijke omgeving die risico’s voor de gezondheid of de veiligheid van de bediener vertoont, dan wel indien de machine of het verwante product zelf een gevaarlijke omgeving creëert, moet er met passende middelen voor worden gezorgd dat de bediener in goede arbeidsomstandigheden werkt en beschermd is tegen alle voorzienbare gevaren."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a366e3d1a9eae9d15beb8f15","quote":"Bijlage I, punten 1.1.2 - 1.1.8\nBijlage III, hoofdstuk 1"},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Verwijzingen naar de ingetrokken Richtlijn 2006/42/EG gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XII."},{"id":"e12","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e13","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative of the machinery","evidenceIds":["e1"]},"action":{"text":"Must ensure by appropriate means that the operator works in good conditions and is protected against all foreseeable hazards.","evidenceIds":["e2"]},"conditions":[{"text":"The machinery is intended for use in a hazardous environment that presents risks to the operator's health or safety, or the machinery itself creates a hazardous environment. One of the two is enough.","evidenceIds":["e2"]},{"text":"The hazard concerned exists for the machinery when it is used as intended by the manufacturer or authorised representative, or in foreseeable abnormal situations (Annex I, general principle 2).","evidenceIds":["e3"]},{"text":"If the state of the art does not allow the objective to be reached, the machinery must be designed and built to approach it as far as possible (Annex I, general principle 3).","evidenceIds":["e4"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e5","e6"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e7"]},{"text":"From 20 January 2027 the corresponding requirement is point 1.1.7 of Annex III to Regulation (EU) 2023/1230, which the manufacturer must meet under Article 10(1). Its text for the hazardous environment is the same in substance.","evidenceIds":["e8","e9","e10","e11"]}],"limitations":["Read in the archived Dutch consolidations of Directive 2006/42/EC and Regulation (EU) 2023/1230. Missing source: the Belgian transposition of the Directive is not archived and was not read, so the Belgian rule itself is UNKNOWN. The Directive is addressed to the Member States (Art. 29).","The archive labels Annex I passages \"Art. 29\" by inheritance; the actual place is Annex I.","A product-design duty; it is not by itself an employer inspection duty. Research proposition, not validated; empty arrays do not establish absence of other conditions or exceptions.","The third paragraph of point 1.1.7 is not extracted as a separate claim: where appropriate, the workstation must have an adequate cabin designed, built and/or equipped to meet the requirements of the point, with an exit that allows rapid evacuation and, where appropriate, an emergency exit in a different direction from the normal exit."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ac91b2d7-a6c2-48f1-9bd3-d1e7a3b20008","evidenceIds":["e2"],"note":"Successor for the hazardous-environment requirement of point 1.1.7."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e13"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e5","e6","e12"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-25"}}
```

## lk-265b2972-c840-4904-8b19-20c4f3e15792

- inputSha256: `35a0ead5c0e44d7457b823ea9197fa54e8f3b172955a74a6b3e38ad232741034`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-cea84b88bd5c12f44172a338 (context), eu-machinery-directive-2006-42/p-ce9350e7bf822f5194d77b1c (cited), eu-machinery-directive-2006-42/p-cb5f751fd6e265fcc1b69882 (context), eu-machinery-directive-2006-42/p-0fdce880c5fcfa0a7dfd9682 (context), eu-machinery-directive-2006-42/p-bcaa06f19095a013db244e84 (cited), eu-machinery-directive-2006-42/p-0ef08b2d1e7b272becc6842d (context), eu-machinery-directive-2006-42/p-714b1e2d02c98a6600f7bfe6 (cited), eu-machinery-directive-2006-42/p-c916cc9bf09ef413d5277737 (context), eu-machinery-directive-2006-42/p-61f2a2abc637af9fc2439721 (context), eu-machinery-directive-2006-42/p-5285050b25db7f94cdeaee0d (cited), eu-machinery-directive-2006-42/p-25ca5e3d0b55080bdae4cabe (context), eu-machinery-directive-2006-42/p-2422a94787778f96309dc223 (context), eu-machinery-directive-2006-42/p-81ea19ccfca3ef74e62f5196 (cited), eu-machinery-directive-2006-42/p-e4a803bdc0a3ba67567fef3e (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-d6e27feaf97c585fc3c516e5 (context), eu-machinery-regulation-2023-1230/p-d5072c7a6acb91fca4925def (cited), eu-machinery-regulation-2023-1230/p-f970889395a0d42e68706bbe (context), eu-machinery-regulation-2023-1230/p-f918dfc73ca602fb10df4708 (context), eu-machinery-regulation-2023-1230/p-c6eb612e62971498c4bd4cbf (cited), eu-machinery-regulation-2023-1230/p-7f2386768b3b0e08a11cdd0e (context), eu-machinery-directive-2006-42/p-17ee87b7c08941e625916232 (cited), eu-machinery-directive-2006-42/p-bf931c351657fab9e6221589 (cited), eu-machinery-directive-2006-42/p-dfc80625046962c41dee26b0 (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-265b2972-c840-4904-8b19-20c4f3e15792","kind":"obligation","title":"Until 19 January 2027: Machinery manufacturer carries out the Article 12 conformity assessment before placing machinery on the market or putting it into service (Directive 2006/42/EC, Article 5(1)(d))","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"de procedures ter beoordeling van de overeenstemming uitvoeren, overeenkomstig artikel 12;"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-ce9350e7bf822f5194d77b1c","quote":"„fabrikant”: elke natuurlijke persoon of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine ontwerpt en/of produceert, en die verantwoordelijk is voor de overeenstemming van deze machine of niet voltooide machine met deze richtlijn teneinde haar onder zijn eigen naam of merk of voor eigen gebruik in de handel te brengen of voor eigen gebruik. Bij gebreke van een fabrikant die aan deze definitie voldoet, wordt elke natuurlijke of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine in de handel brengt of in bedrijf stelt, als fabrikant beschouwd;"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-bcaa06f19095a013db244e84","quote":"In deze richtlijn worden onder „machines” verstaan, de producten bedoeld in artikel 1, lid 1, punten a) tot en met f)."},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een niet voltooide machine in de handel te brengen, zich ervan vergewissen dat de in artikel 13 bedoelde procedures zijn afgewikkeld."},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-714b1e2d02c98a6600f7bfe6","quote":"Wanneer de machine niet in bijlage IV wordt genoemd, past de fabrikant of diens gemachtigde de in bijlage VIII bedoelde overeenstemmingsbeoordelingsprocedure met interne controle van de productie van machines toe."},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-714b1e2d02c98a6600f7bfe6","quote":"Wanneer de machine in bijlage IV wordt genoemd en de machine overeenkomstig de in artikel 7, lid 2, bedoelde, geharmoniseerde normen is gebouwd, past de fabrikant of diens gemachtigde, op voorwaarde dat de geharmoniseerde normen alle relevante essentiële gezondheids- en veiligheidseisen dekken, een van de volgende procedures toe:"},{"id":"e8","sourceId":"eu-machinery-directive-2006-42","passageId":"p-714b1e2d02c98a6600f7bfe6","quote":"Wanneer de machine in bijlage IV wordt genoemd en de machine niet of slechts gedeeltelijk overeenkomstig de in artikel 7, lid 2, bedoelde, geharmoniseerde normen is gebouwd, dan wel wanneer de geharmoniseerde normen niet alle relevante essentiële gezondheids- en veiligheidseisen dekken of er voor de machine in kwestie geen geharmoniseerde normen bestaan, past de fabrikant of diens gemachtigde een van de volgende procedures toe:"},{"id":"e9","sourceId":"eu-machinery-directive-2006-42","passageId":"p-714b1e2d02c98a6600f7bfe6","quote":"de in bijlage VIII bedoelde procedure voor overeenstemmingsbeoordeling met interne controle van de productie van machines;"},{"id":"e10","sourceId":"eu-machinery-directive-2006-42","passageId":"p-714b1e2d02c98a6600f7bfe6","quote":"de in bijlage IX omschreven procedure voor het EG-typeonderzoek, plus de interne controle van de productie van machines bedoeld in punt 3 van bijlage VIII;"},{"id":"e11","sourceId":"eu-machinery-directive-2006-42","passageId":"p-714b1e2d02c98a6600f7bfe6","quote":"de in bijlage X omschreven procedure voor volledige kwaliteitsborging."},{"id":"e12","sourceId":"eu-machinery-directive-2006-42","passageId":"p-5285050b25db7f94cdeaee0d","quote":"De lidstaten zorgen ervoor dat de maatregelen ter omzetting van de artikelen 21 quater tot en met 21 septies van deze richtlijn alleen van toepassing zijn wanneer de Commissie op grond van artikel 28 van Verordening (EU) 2024/2747 een uitvoeringshandeling met betrekking tot onder deze richtlijn vallende machines heeft vastgesteld."},{"id":"e13","sourceId":"eu-machinery-directive-2006-42","passageId":"p-5285050b25db7f94cdeaee0d","quote":"De lidstaten zorgen ervoor dat de maatregelen ter omzetting van de artikelen 21 quater tot en met 21 septies van deze richtlijn alleen van toepassing zijn op machines die op grond van artikel 18, lid 4, van Verordening (EU) 2024/2747 als crisisrelevante goederen zijn aangemerkt."},{"id":"e14","sourceId":"eu-machinery-directive-2006-42","passageId":"p-5285050b25db7f94cdeaee0d","quote":"De lidstaten zorgen ervoor dat de maatregelen ter omzetting van de artikelen 21 quater tot en met 21 septies van deze richtlijn alleen van toepassing zijn tijdens de noodfase voor de interne markt die overeenkomstig artikel 18 van Verordening (EU) 2024/2747 is geactiveerd."},{"id":"e15","sourceId":"eu-machinery-directive-2006-42","passageId":"p-81ea19ccfca3ef74e62f5196","quote":"In afwijking van artikel 12 kan een lidstaat op grond van een naar behoren gemotiveerd verzoek van een marktdeelnemer toestemming verlenen voor het in de handel brengen of het in bedrijf stellen op het grondgebied van die lidstaat van specifieke machines die zijn opgenomen in de in artikel 21 ter, lid 1, bedoelde uitvoeringshandeling en waarvoor de in artikel 12 bedoelde conformiteitsbeoordelingsprocedures die de betrokkenheid van een aangemelde instantie vereisen, niet zijn uitgevoerd, maar waarvoor is aangetoond dat aan alle toepasselijke essentiële gezondheids- en veiligheidseisen van deze richtlijn is voldaan in overeenstemming met de in die vergunning bedoelde procedures."},{"id":"e16","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e17","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e18","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e19","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e20","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Voordat zij een machine of verwant product in de handel brengen of in bedrijf stellen, stellen fabrikanten de in bijlage IV, deel A, beschreven technische documentatie op en voeren zij de in artikel 25 bedoelde relevante conformiteitsbeoordelingsprocedure uit of laten deze uitvoeren."},{"id":"e21","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-d5072c7a6acb91fca4925def","quote":"Artikel 5\nArtikelen 10 en 11"},{"id":"e22","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-c6eb612e62971498c4bd4cbf","quote":"In afwijking van artikel 25 kan een lidstaat op grond van een naar behoren gemotiveerd verzoek van een marktdeelnemer toestemming verlenen voor het in de handel brengen of het in bedrijf stellen op het grondgebied van die lidstaat van specifieke machines of verwante producten"},{"id":"e23","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"Certificaten van EG-typeonderzoek en goedkeuringsbesluiten die overeenkomstig artikel 12 van Richtlijn 2006/42/EG zijn afgegeven, blijven geldig totdat zij verstrijken."},{"id":"e24","sourceId":"eu-machinery-directive-2006-42","passageId":"p-bf931c351657fab9e6221589","quote":"RICHTLIJN (EU) 2024/2749 VAN HET EUROPEES PARLEMENT EN DE RAAD van 9 oktober 2024"},{"id":"e25","sourceId":"eu-machinery-directive-2006-42","passageId":"p-17ee87b7c08941e625916232","quote":"02006L0042 — NL — 30.05.2026 — 006.001"},{"id":"e26","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer of the machinery or its authorised representative; failing a manufacturer within Article 2(i), whoever places the machinery on the market or puts it into service. The definition also covers machinery made for own use.","evidenceIds":["e1","e3"]},"action":{"text":"Until 19 January 2027, before placing machinery on the market and/or putting it into service, the manufacturer or authorised representative must carry out the conformity assessment procedures in accordance with Article 12.","evidenceIds":["e1","e2","e16"]},"conditions":[{"text":"'Machinery' means the products in Article 1(1)(a) to (f). Partly completed machinery follows Articles 5(2) and 13 instead.","evidenceIds":["e4","e5"]},{"text":"Machinery not listed in Annex IV: internal checks on the manufacture of machinery under Annex VIII (Article 12(2)).","evidenceIds":["e6"]},{"text":"Machinery listed in Annex IV and built in accordance with harmonised standards that cover all relevant essential requirements: Annex VIII internal checks, or EC type-examination (Annex IX) plus the Annex VIII, point 3 internal checks, or full quality assurance (Annex X) (Article 12(3)).","evidenceIds":["e7","e9","e10","e11"]},{"text":"Machinery listed in Annex IV and not, or only partly, built in accordance with harmonised standards, or where those standards do not cover all relevant essential requirements or do not exist: EC type-examination (Annex IX) plus the Annex VIII, point 3 internal checks, or full quality assurance (Annex X) (Article 12(4)).","evidenceIds":["e8","e10","e11"]}],"exceptions":[{"text":"Emergency derogation (Article 21d(1)): on a duly reasoned request a Member State may authorise specific machinery on its territory without the Article 12 procedures that require a notified body, if compliance with all applicable essential requirements has been demonstrated under the procedures in the authorisation. This is possible only where the Commission has adopted an implementing act under Article 28 of Regulation (EU) 2024/2747 for the machinery, the machinery is designated as crisis-relevant goods, and the internal market emergency mode is activated (Article 21b).","evidenceIds":["e15","e12","e13","e14"]}],"timing":[{"text":"Before the machinery is placed on the market and/or put into service.","evidenceIds":["e1"]},{"text":"The emergency derogation is later than the rest of the rule: Directive (EU) 2024/2749 of 9 October 2024 added it (marker M6). Its start date is not archived; the consolidated text of 30 May 2026 contains it.","evidenceIds":["e24","e25"]},{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e16","e19"]},{"text":"From 20 January 2027, the general application date of the Regulation (Article 54), the successor rule is Article 10(2) with Article 25 of the Regulation: manufacturers carry out the relevant Article 25 conformity assessment procedure, or have it carried out, before placing machinery on the market or putting it into service (concordance table, Annex XII: Article 5 becomes Articles 10 and 11). The emergency derogation continues in Article 25c (numbered 25 quater in Dutch).","evidenceIds":["e18","e20","e21","e22"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e17"]},{"text":"EC type-examination certificates and approval decisions issued under Article 12 of the Directive stay valid until they expire (Regulation (EU) 2023/1230, Article 52(2)).","evidenceIds":["e23"]}],"limitations":["Whether any emergency activation exists is unknown here. The Annex IV list and the content of Annexes VIII to X are not stated here.","One of the six duties of Article 5(1); the others are in lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-b667c243-da9f-400b-806b-92787bd0c5db, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-6ad58e63-c959-46b1-b29d-82b11158daa9.","The Directive is addressed to the Member States; the Belgian transposition is not archived and was not read, so the Belgian wording and applicability stay unknown. Product-design duties are not automatically employer inspection duties.","Source: archived Dutch consolidated text of Directive 2006/42/EC and archived Dutch text of Regulation (EU) 2023/1230 with corrigendum marker C1; amendments not in the archived copies stay unknown. Research proposition, not an executable compliance rule.","Split on 2026-12-23 from lk-b4fe0d29-a39d-4c72-9b56-8e21d4f9a014.","Article 52(1) of the Regulation covers products placed on the market before 20 January 2027. It does not mention machinery that is first put into service from that day without having been placed on the market, such as machinery made for own use.","Related record on the Regulation: lk-7454d601-637b-49e3-9208-13713e327380."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b4fe0d29-a39d-4c72-9b56-8e21d4f9a014","evidenceIds":["e1","e2"],"note":"Atomic successor: Article 5(1)(d)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e26"],"note":"Article 26(1) of the Directive: the Member States apply the national provisions that transpose it from 29 December 2009. The archived consolidation shows the quoted rule as original text (▼B), not as a later amendment. The Belgian transposition is not archived, so its own start date is unverified. This is the start of the duty itself, not of the emergency derogation, which Directive (EU) 2024/2749 added later (see timing)."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e16","e19"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e17"]},{"text":"EC type-examination certificates and approval decisions issued under Article 12 of the Directive stay valid until they expire (Regulation (EU) 2023/1230, Article 52(2)).","evidenceIds":["e23"]}],"verifiedOn":"2026-12-25"}}
```

## lk-2b19df80-e16a-4db8-9ac3-d0a3b7c1000a

- inputSha256: `b32d0414cf7517b5c8590727a169775f6e9797467a6e67ae6332826fea24499f`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-20520b6d24ae42a35cadf1e0 (context), eu-machinery-directive-2006-42/p-16a28afd3f696c8d86e21d8f (cited), eu-machinery-directive-2006-42/p-4c0a365b109f5faf60889055 (context), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context), eu-machinery-directive-2006-42/p-b8f648b0edf8a653a62b4d25 (cited), eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-dc53fb9d1039870063b36657 (context), eu-machinery-regulation-2023-1230/p-568d707fac43f00eb3ea2fca (cited), eu-machinery-regulation-2023-1230/p-f30b86420c322dc46e54e22c (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2b19df80-e16a-4db8-9ac3-d0a3b7c1000a","kind":"obligation","title":"Machinery Directive 2006/42 Annex I point 1.3.7: unexpected blockage of working moving parts must be prevented and, where still likely, be safe to clear (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-16a28afd3f696c8d86e21d8f","quote":"Alle nodige maatregelen moeten worden genomen om het onverwacht blokkeren van bewegende delen die bij het werk zijn betrokken, te verhinderen."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-16a28afd3f696c8d86e21d8f","quote":"Wanneer ondanks deze voorzorgsmaatregelen het waarschijnlijk is dat een blokkering kan optreden, moet waar nodig worden gezorgd dat deze blokkering met de nodige specifieke beschermingsmiddelen en gereedschappen zonder gevaar kan worden verholpen."},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-16a28afd3f696c8d86e21d8f","quote":"Deze specifieke beschermingsmiddelen moeten in de gebruiksaanwijzing en, indien mogelijk, op de machine zelf worden vermeld, met een beschrijving van het gebruik ervan."},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:\na)\nzich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;"},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-568d707fac43f00eb3ea2fca","quote":"Alle nodige maatregelen moeten worden genomen om onverwachte blokkering van bewegende delen te voorkomen. Wanneer ondanks deze voorzorgsmaatregelen een grote kans bestaat dat een blokkering optreedt, moet er waar nodig voor worden gezorgd dat deze blokkering zonder gevaar kan worden verholpen met behulp van de nodige specifieke beveiligingsinrichtingen en gereedschappen."},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-568d707fac43f00eb3ea2fca","quote":"Deze specifieke beveiligingsinrichtingen moeten in de gebruiksaanwijzing en, indien mogelijk, op de machine of het verwante product zelf worden vermeld, met een beschrijving van de manier waarop ze moeten worden gebruikt."},{"id":"e12","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e13","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e14","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative of the machinery","evidenceIds":["e4"]},"action":{"text":"Must take all necessary measures to prevent moving parts involved in the work from blocking unexpectedly. Where a blockage is still likely, the machinery must, where necessary, come with the specific protective devices and tools needed to clear it safely. The instructions and, if possible, the machinery itself must identify these specific protective devices and describe how to use them.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The hazard concerned exists for the machinery when it is used as intended by the manufacturer or authorised representative, or in foreseeable abnormal situations (Annex I, general principle 2).","evidenceIds":["e5"]},{"text":"If the state of the art does not allow the objective to be reached, the machinery must be designed and built to approach it as far as possible (Annex I, general principle 3).","evidenceIds":["e6"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e7","e8"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e9"]},{"text":"From 20 January 2027 the corresponding requirement is point 1.3.7 of Annex III to Regulation (EU) 2023/1230, which the manufacturer must meet under Article 10(1). It keeps the same steps, but speaks of moving parts in general and of a high chance of blockage.","evidenceIds":["e10","e11","e12"]}],"limitations":["Read in the archived Dutch consolidations of Directive 2006/42/EC and Regulation (EU) 2023/1230. Missing source: the Belgian transposition of the Directive is not archived and was not read, so the Belgian rule itself is UNKNOWN. The Directive is addressed to the Member States (Art. 29).","The archive labels Annex I passages \"Art. 29\" by inheritance; the actual place is Annex I.","A product-design duty; it is not by itself an employer inspection duty. Research proposition, not validated; empty arrays do not establish absence of other conditions or exceptions.","The rule on contact with moving parts in the same point is recorded in lk-b55d03ac-e16a-4db8-9ac3-d0a3b7c10009.","The correlation table in Annex XII to Regulation (EU) 2023/1230 names only points 1.1.2 to 1.1.8 of chapter 1 of Annex I. The successor point given here therefore rests on a comparison of the two archived texts, which use the same point number."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e14"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e7","e8","e13"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-construction-products-regulation-305-2011 p-a39c7382efb235c5d9cb52a5 (cited by lk-ce27b9d1-a8d1-42b7-9c3e-ace8f13b0001, lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009, lk-f6a20c91-c48a-49e1-8d72-b7c1a6e20007)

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

### eu-construction-products-regulation-305-2011 p-207cc40094fed988e22b6f34 (cited by lk-ce27b9d1-a8d1-42b7-9c3e-ace8f13b0001, lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009, lk-f6a20c91-c48a-49e1-8d72-b7c1a6e20007)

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

### eu-construction-products-regulation-305-2011 p-87108e84f0fba0e0bceb9d31 (cited by lk-ce27b9d1-a8d1-42b7-9c3e-ace8f13b0001, lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009, lk-f2a6c9d1-a72c-4bd9-8e61-dc39a7b2000a, lk-f6a20c91-c48a-49e1-8d72-b7c1a6e20007)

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

### eu-construction-products-regulation-305-2011 p-bbdf6f0e1d06c809a7d446a6 (context by lk-ce27b9d1-a8d1-42b7-9c3e-ace8f13b0001, lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009, lk-f2a6c9d1-a72c-4bd9-8e61-dc39a7b2000a, lk-f6a20c91-c48a-49e1-8d72-b7c1a6e20007)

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

### eu-construction-products-regulation-305-2011 p-1977f3824c7beae5273a959d (cited by lk-ce27b9d1-a8d1-42b7-9c3e-ace8f13b0001)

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

### eu-construction-products-regulation-305-2011 p-d4fef4314664ab4e5830bc4b (context by lk-ce27b9d1-a8d1-42b7-9c3e-ace8f13b0001, lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002, lk-f029db62-e25a-4b13-8c40-8df9b31c0001)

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

### eu-construction-products-regulation-2024-3110 p-b00b697c73e5c88ab1c28501 (cited by lk-ce27b9d1-a8d1-42b7-9c3e-ace8f13b0001, lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002, lk-e2b70b4d-a39d-4c72-9b56-8e21d4f9a001, lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009, lk-f029db62-e25a-4b13-8c40-8df9b31c0001, lk-f2a6c9d1-a72c-4bd9-8e61-dc39a7b2000a, lk-f6a20c91-c48a-49e1-8d72-b7c1a6e20007)

```text
Artikel 94
Intrekking
Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040.
Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar deze verordening en worden gelezen volgens de in bijlage XI bij deze verordening opgenomen concordantietabel.
```

### eu-construction-products-regulation-2024-3110 p-a0e7fd422e46bd34110ee851 (cited by lk-ce27b9d1-a8d1-42b7-9c3e-ace8f13b0001, lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002, lk-e2b70b4d-a39d-4c72-9b56-8e21d4f9a001, lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009, lk-f029db62-e25a-4b13-8c40-8df9b31c0001, lk-f2a6c9d1-a72c-4bd9-8e61-dc39a7b2000a, lk-f6a20c91-c48a-49e1-8d72-b7c1a6e20007)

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

### eu-construction-products-regulation-2024-3110 p-d092721a41fab0b38bc03787 (cited by lk-ce27b9d1-a8d1-42b7-9c3e-ace8f13b0001, lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002, lk-e2b70b4d-a39d-4c72-9b56-8e21d4f9a001, lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009, lk-f029db62-e25a-4b13-8c40-8df9b31c0001, lk-f2a6c9d1-a72c-4bd9-8e61-dc39a7b2000a, lk-f6a20c91-c48a-49e1-8d72-b7c1a6e20007)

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

### eu-construction-products-regulation-2024-3110 p-9e93fdff5ab50b23d24ec7d7 (context by lk-ce27b9d1-a8d1-42b7-9c3e-ace8f13b0001, lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002, lk-e2b70b4d-a39d-4c72-9b56-8e21d4f9a001, lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009, lk-f029db62-e25a-4b13-8c40-8df9b31c0001, lk-f2a6c9d1-a72c-4bd9-8e61-dc39a7b2000a, lk-f6a20c91-c48a-49e1-8d72-b7c1a6e20007)

```text
Artikel 93
Evaluatie
Uiterlijk op 9 januari 2033, en vervolgens ten minste om de zes jaar, voert de Commissie een evaluatie uit van deze verordening en van de bijdrage ervan aan de werking van de interne markt en de verbetering van de ecologische duurzaamheid van producten en bouwwerken en de gebouwde omgeving. Bij die evaluatie wordt onder meer gekeken naar de samenhang tussen deze verordening en Verordening (EU) 2024/1781 en naar de potentiële ecologische en economische voordelen en het effect van uitgebreide producentenverantwoordelijkheid voor fabrikanten van bepaalde bouwproducten, alsook van de terugname van overtollige en onverkochte producten op het niveau van de Unie. De Commissie evalueert tevens het effect van de toepassing van deze verordening op de marktsituatie voor verschillende categorieën gebruikte producten. De Commissie gaat na of de door de lidstaten opgelegde sancties doeltreffend zijn en of zij leiden tot versnippering van de interne markt. Indien nodig stelt de Commissie voor hoe die sancties kunnen worden geharmoniseerd.
De Commissie legt een verslag over haar belangrijkste bevindingen voor aan het Europees Parlement, de Raad, het Europees Economisch en Sociaal Comité en het Comité van de Regio’s. De lidstaten verstrekken de Commissie de nodige gegevens voor de opstelling van dat verslag.
Indien nodig gaat het verslag vergezeld van een wetgevingsvoorstel tot wijziging van de desbetreffende bepalingen van deze verordening.
```

### eu-construction-products-regulation-2024-3110 p-a15a9059c4e1af7f0f0083fe (context by lk-ce27b9d1-a8d1-42b7-9c3e-ace8f13b0001, lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002, lk-e2b70b4d-a39d-4c72-9b56-8e21d4f9a001, lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009, lk-f029db62-e25a-4b13-8c40-8df9b31c0001, lk-f2a6c9d1-a72c-4bd9-8e61-dc39a7b2000a, lk-f6a20c91-c48a-49e1-8d72-b7c1a6e20007; excerpt; retrieve the complete passage with source.passages)

```text
(9) Verordening (EU) nr. 1025/2012 van het Europees Parlement en de Raad van 25 oktober 2012 betreffende Europese normalisatie, tot wijziging van de Richtlijnen 89/686/EEG en 93/15/EEG van de Raad alsmede de Richtlijnen 94/9/EG, 94/25/EG, 95/16/EG, 97/23/EG, 98/34/EG, 2004/22/EG, 2007/23/EG, 2009/23/EG en 2009/105/EG van het Europees Parlement en de Raad en tot intrekking van Beschikking 87/95/EEG van de Raad en Besluit nr. 1673/2006/EG van het Europees Parlement en de Raad (PB L 316 van 14.11.2012, blz. 12).
(10) Besluit nr. 768/2008/EG van het Europees Parlement en de Raad van 9 juli 2008 betreffende een gemeenschappelijk kader voor het verhandelen van producten en tot intrekking van Besluit 93/465/EEG van de Raad (PB L 218 van 13.8.2008, blz. 82).
(11) Richtlijn 89/106/EEG van de Raad van 21 december 1988 betreffende de onderlinge aanpassing van de wettelijke en bestuursrechtelijke bepalingen der lidstaten inzake voor de bouw bestemde producten (PB L 40 van 11.2.1989, blz. 12).
(12) Verordening (EU) 2024/1781 van het Europees Parlement en de Raad van 13 juni 2024 betreffende de totstandbrenging van een kader voor het vaststellen van vereisten inzake ecologisch ontwerp voor duurzame producten, tot wijziging van Richtlijn (EU) 2020/1828 en Verordening (EU) 2023/1542, en tot intrekking van Richtlijn 2009/125/EG (PB L, 2024/1781, 28.6.2024, ELI: http://data.europa.eu/eli/reg/2024/1781/oj).
(13) Richtlijn 2008/98/EG van het Europees Parlement en de Raad van 19 november 2008 betreffende afvalstoffen en tot intrekking van een aantal richtlijnen (PB L 312 van 22.11.2008, blz. 3).
(14) Verordening (EG) nr. 765/2008 van het Europees Parlement en de Raad van 9 juli 2008 tot vaststelling van de eisen inzake accreditatie en tot intrekking van Verordening (EEG) nr. 339/93 (PB L 218 van 13.8.2008, blz. 30).
(15) Verordening (EU) 2019/1020 van het Europees Parlement en de Raad van 20 juni 2019 betreffende markttoezicht en conformiteit van producten en tot wijziging van Richtlijn 2004/42/EG en de Verordeningen (EG) nr. 765/2008 en (EU) nr. 305/2011 (PB L 169 van 25.6.2019, blz. 1).
(16) Verordening (EU) 2023/988 van het Europees Parlement en de Raad van 10 mei 2023 inzake algemene productveiligheid, tot wijziging van Verordening (EU) nr. 1025/2012 van het Europees Parlement en de Raad en Richtlijn (EU) 2020/1828 van het Europees Parlement en de Raad, en tot intrekking van Richtlijn 2001/95/EG van het Europees Parlement en de Raad en Richtlijn 87/357/EEG van de Raad (PB L 135 van 23.5.2023, blz. 1).
(17) PB L 123 van 12.5.2016, blz. 1.
(18) Verordening (EU) 2024/2748 van het Europees Parlement en de Raad van 9 oktober 2024 tot wijziging van de Verordeningen (EU) nr. 305/2011, (EU) 2016/424, (EU) 2016/425, (EU) 2016/426, (EU) 2023/988 en (EU) 2023/1230 inzake noodprocedures voor conformiteitsbeoordeling, vermoeden van conformiteit, vaststelling van gemeenschappelijke specificaties en markttoezicht in geval van noodsituaties op de interne markt (PB L, 2024/2748, 8.11.2024, ELI: http://data.europa.eu/eli/reg/2024/2748/oj).
(19) Verordening (EU) nr. 182/2011 van het Europees Parlement en de Raad van 16 februari 2011 tot vaststelling van de algemene voorschriften en beginselen die van toepassing zijn op de wijze waarop de lidstaten de uitoefening van de uitvoeringsbevoegdheden door de Commissie controleren (PB L 55 van 28.2.2011, blz. 13).
(20) Verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG (PB L 257 van 28.8.2014, blz. 73).
(21) Richtlijn 2014/33/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake liften en veiligheidscomponenten voor liften (PB L 96 van 29.3.2014, blz. 251).
(22) Richtlijn (EU) 2020/2184 van het Europees Parlement en de Raad van 16 december 2020 betreffende de kwaliteit van voor menselijke consumptie bestemd water (PB L 435 van 23.12.2020, blz. 1).
(23) Aanbeveling 2003/361/EG van de Commissie van 6 mei 2003 betreffende de definitie van kleine, middelgrote en micro-ondernemingen (PB L 124 van 20.5.2003, blz. 36).
(24) Verordening (EU) 2024/2747 van het Europees Parlement en de Raad van 9 oktober 2024 tot vaststelling van een kader van maatregelen in verband met noodsituaties op de interne markt en met de veerkracht van de interne markt en tot wijziging van Verordening (EG) nr. 2679/98 van de Raad (Verordening inzake noodsituaties op de interne markt en veerkracht van de interne markt) (PB L, 2024/2747, 8.11.2024, ELI: http://data.europa.eu/eli/reg/2024/2747/oj).
(25) Verordening (EU) 2018/1724 van het Europees Parlement en de Raad van 2 oktober 2018 tot oprichting van één digitale toegangspoort voor informatie, procedures en diensten voor ondersteuning en probleemoplossing en houdende wijziging van Verordening (EU) nr. 1024/2012 (PB L 295 van 21.11.2018, blz. 1).
(26) Richtlijn (EU) 2015/1535 van het Europees Parlement en de Raad van 9 september 2015 betreffende een informatieprocedure op het gebied van technische voorschriften en regels betreffende de diensten van de informatiemaatschappij (PB L 241 van 17.9.2015, blz. 1).
(27) Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad van 18 december 2006 inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie (PB L 396 van 30.12.2006, blz. 1).
(28) Verordening (EU) 2022/2065 van het Europees Parlement en de Raad van 19 oktober 2022 betreffende een een
[... 144 more characters]
```

### eu-construction-products-regulation-305-2011 p-dcb68ae8096fae7c27cef5cb (cited by lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002, lk-f029db62-e25a-4b13-8c40-8df9b31c0001)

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

### eu-construction-products-regulation-305-2011 p-621816e026078526076cc968 (context by lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002, lk-f029db62-e25a-4b13-8c40-8df9b31c0001)

```text
Fabrikanten verstrekken op een met redenen omkleed verzoek van een bevoegde nationale autoriteit aan deze autoriteit alle benodigde informatie en documentatie om aan te tonen dat het bouwproduct conform de prestatieverklaring is en aan andere toepasselijke voorschriften van deze verordening voldoet, in een taal die die autoriteit gemakkelijk kan begrijpen. Op verzoek van deze autoriteit verlenen zij medewerking aan alle genomen maatregelen ter uitschakeling van de risico’s van de door hen in de handel gebrachte bouwproducten.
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

### eu-construction-products-regulation-305-2011 p-24447f15d815cb6ccb71dcc8 (context by lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002)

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

### eu-construction-products-regulation-305-2011 p-6da735cd94bc537ff30d551c (cited by lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002)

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

### eu-construction-products-regulation-305-2011 p-d963b48e798833029cd0b3b7 (context by lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002)

```text
Importeurs verstrekken op een met redenen omkleed verzoek van een bevoegde nationale autoriteit aan deze autoriteit alle benodigde informatie en documentatie om aan te tonen dat het product in overeenstemming is met de prestatieverklaring en aan andere toepasselijke voorschriften van deze verordening voldoet, in een taal die die autoriteit gemakkelijk kan begrijpen. Op verzoek van deze autoriteit verlenen zij medewerking aan alle genomen maatregelen ter uitschakeling van de risico’s van de door hen in de handel gebrachte bouwproducten.
```

### eu-construction-products-regulation-305-2011 p-1ad1fd343adb27cf46189bfa (cited by lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002)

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

### eu-construction-products-regulation-305-2011 p-87432543e1424e29c42dd832 (context by lk-d118a9b5-e25a-4b13-8c40-8df9b31c0002)

```text
Artikel 15
Gevallen waarin de verplichtingen van fabrikanten van toepassing zijn op importeurs en distributeurs
Een importeur of distributeur wordt beschouwd als fabrikant voor de toepassing van deze verordening en is onderworpen aan de verplichtingen van de fabrikant overeenkomstig artikel 11, wanneer hij een product onder zijn naam of merknaam in de handel brengt of een al in de handel gebracht bouwproduct zodanig wijzigt dat de conformiteit met de prestatieverklaring in het gedrang kan komen.
```

### eu-construction-products-regulation-305-2011 p-0ecc13c86707b7afdf25a327 (context by lk-e2b70b4d-a39d-4c72-9b56-8e21d4f9a001)

```text
Artikel 36
Gebruik van geëigende technische documentatie
1.
Bij het bepalen van het producttype mag de fabrikant het typeonderzoek of de typeberekening vervangen door een geëigende technische documentatie waaruit blijkt dat:
a)
voor een of meer essentiële kenmerken van het bouwproduct dat de fabrikant in de handel brengt, dat product geacht wordt een bepaald prestatieniveau of een bepaalde prestatieklasse te halen zonder tests of berekening of zonder verdere tests of berekening, overeenkomstig de voorwaarden die in de betrokken geharmoniseerde technische specificatie of in een besluit van de Commissie zijn vastgesteld;
b)
het bouwproduct dat onder een geharmoniseerde norm valt en dat de fabrikant in de handel brengt, in overeenstemming is met het producttype van een ander bouwproduct dat door een andere fabrikant is vervaardigd en al overeenkomstig de betrokken geharmoniseerde norm is getest. Indien deze voorwaarden zijn vervuld, heeft de fabrikant het recht de prestaties aan te geven op basis van alle of een deel van de testresultaten van dat andere product. De fabrikant kan de door een andere fabrikant verkregen testresultaten pas gebruiken als hij daarvoor de toestemming heeft gekregen van die andere fabrikant, die verantwoordelijk blijft voor de nauwkeurigheid, betrouwbaarheid en bestendigheid van die testresultaten; of
c)
het bouwproduct dat onder een geharmoniseerde technische specificatie valt en dat de fabrikant in de handel brengt, een samenstel is van componenten die de fabrikant naar behoren samenvoegt volgens nauwkeurige instructies van de leverancier van dat samenstel of component ervan, die dat samenstel of die component al overeenkomstig de relevante geharmoniseerde technische specificatie op een of meer essentiële kenmerken heeft getest. Wanneer deze voorwaarden zijn vervuld, heeft de fabrikant het recht de prestaties aan te geven op basis van alle of een deel van de hem verstrekte testresultaten voor het samenstel of de component. De fabrikant kan de door een andere fabrikant of leverancier van het samenstel verkregen testresultaten pas gebruiken als hij daarvoor van die andere fabrikant of leverancier van het samenstel de toestemming heeft gekregen; deze laatste blijft verantwoordelijk voor de nauwkeurigheid, betrouwbaarheid en bestendigheid van die testresultaten.
2.
Als het in lid 1 bedoelde bouwproduct behoort tot een familie van bouwproducten waarvoor het toepasselijke systeem voor de beoordeling en verificatie van de prestatiebestendigheid systeem 1 + of 1 van bijlage V wordt uitgevoerd, wordt de in lid 1 bedoelde geëigende technische documentatie geverifieerd door een aangemelde productcertificatie-instantie als bedoeld in bijlage V.
```

### eu-construction-products-regulation-305-2011 p-2cded81e6f95a7d0fdb0b6fe (cited by lk-e2b70b4d-a39d-4c72-9b56-8e21d4f9a001)

```text
Artikel 37
Gebruik van vereenvoudigde procedures door micro-ondernemingen
Micro-ondernemingen die een bouwproduct vervaardigen dat onder een geharmoniseerde norm valt, kunnen de bepaling van het producttype op basis van een typeonderzoek volgens de systemen 3 en 4 van bijlage V, vervangen door methoden die verschillen van die in de toepasselijke geharmoniseerde norm. Die fabrikanten kunnen ook bouwproducten waarop systeem 3 van toepassing is, behandelen overeenkomstig de bepalingen die gelden voor systeem 4. Indien een fabrikant deze vereenvoudigde procedures toepast, dient hij met specifieke technische documentatie aan te tonen dat het bouwproduct voldoet aan de toepasselijke voorschriften en dat de toegepaste procedures gelijkwaardig zijn aan de procedures waarin de geharmoniseerde normen voorzien.
```

### eu-construction-products-regulation-305-2011 p-ec8a77e04073ce27ced9c91a (context by lk-e2b70b4d-a39d-4c72-9b56-8e21d4f9a001)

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

### eu-construction-products-regulation-305-2011 p-94c50eb987d20c318053d11b (cited by lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009, lk-f2a6c9d1-a72c-4bd9-8e61-dc39a7b2000a, lk-f6a20c91-c48a-49e1-8d72-b7c1a6e20007)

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

### eu-construction-products-regulation-305-2011 p-60e46085affd611f54d758d4 (cited by lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009, lk-f2a6c9d1-a72c-4bd9-8e61-dc39a7b2000a, lk-f6a20c91-c48a-49e1-8d72-b7c1a6e20007)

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

### eu-construction-products-regulation-305-2011 p-7af5ab6bd41d10bc9f74ef15 (context by lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009, lk-f6a20c91-c48a-49e1-8d72-b7c1a6e20007)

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

### eu-construction-products-regulation-305-2011 p-c3910e0e3fb94c43ea34a5e4 (context by lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009, lk-f6a20c91-c48a-49e1-8d72-b7c1a6e20007)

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

### eu-construction-products-regulation-305-2011 p-2457267a355bf37f9d3170d7 (cited by lk-e2d71a60-c48a-49e1-8d72-b7c1a6e20009, lk-f2a6c9d1-a72c-4bd9-8e61-dc39a7b2000a, lk-f6a20c91-c48a-49e1-8d72-b7c1a6e20007)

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

### eu-construction-products-regulation-305-2011 p-6e90ffcb715feae6d942a0e0 (context by lk-f2a6c9d1-a72c-4bd9-8e61-dc39a7b2000a)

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

### eu-machinery-directive-2006-42 p-cf7e10c38af4cbed54665323 (context by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458, lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-2b19df80-e16a-4db8-9ac3-d0a3b7c1000a)

```text
Artikel 4
Markttoezicht
▼M2
1.
De lidstaten treffen alle dienstige maatregelen om te waarborgen dat machines uitsluitend in de handel gebracht en/of in bedrijf gesteld kunnen worden indien zij voldoen aan de erop van toepassing zijnde bepalingen van de richtlijn en geen gevaar opleveren voor de veiligheid en de gezondheid van personen en, in voorkomend geval, huisdieren en goederen en, indien van toepassing, het milieu, wanneer zij op passende wijze worden geïnstalleerd en onderhouden en overeenkomstig hun bestemming of in redelijkerwijze voorzienbare omstandigheden worden gebruikt.
▼B
2.
De lidstaten treffen alle dienstige maatregelen om ervoor te zorgen dat niet voltooide machines uitsluitend in de handel kunnen worden gebracht indien zij voldoen aan de erop van toepassing zijnde bepalingen van deze richtlijn.
3.
Door de lidstaten worden autoriteiten gecreëerd of aangewezen die bevoegd zijn om te controleren of machines en niet voltooide machines met de leden 1 en 2 in overeenstemming zijn.
4.
De lidstaten stellen de taken, organisatie en bevoegdheden van de in lid 3 bedoelde bevoegde autoriteiten vast en stellen de Commissie en de andere lidstaten hiervan en van eventuele latere wijzigingen in kennis.
```

### eu-machinery-directive-2006-42 p-a0b6022b364b868c51102e32 (cited by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458, lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-2b19df80-e16a-4db8-9ac3-d0a3b7c1000a)

```text
Artikel 5
In de handel brengen en in bedrijf stellen
1.
De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:
a)
zich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;
b)
zich ervan vergewissen dat het in bijlage VII, afdeling A, bedoelde technisch dossier beschikbaar is;
c)
inzonderheid de noodzakelijke informatie verstrekken, zoals de gebruiksaanwijzing;
d)
de procedures ter beoordeling van de overeenstemming uitvoeren, overeenkomstig artikel 12;
e)
de EG-verklaring van overeenstemming opstellen overeenkomstig bijlage II, deel 1, onder A, en zeker stellen dat deze de machine vergezelt;
f)
overeenkomstig artikel 16 de CE-markering aanbrengen.
2.
De fabrikant of diens gemachtigde moet, alvorens een niet voltooide machine in de handel te brengen, zich ervan vergewissen dat de in artikel 13 bedoelde procedures zijn afgewikkeld.
3.
De fabrikant of diens gemachtigde moet, ten behoeve van de in artikel 12 bedoelde procedure, beschikken over of toegang hebben tot de middelen die nodig zijn om zich ervan te vergewissen dat de machine voldoet aan de essentiële gezondheids- en veiligheidseisen van bijlage I.
```

### eu-machinery-directive-2006-42 p-438178ace560d7657e1cf38e (context by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458, lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-2b19df80-e16a-4db8-9ac3-d0a3b7c1000a)

```text
4.
Wanneer de machines ook vallen onder andere richtlijnen, die betrekking hebben op andere aspecten en voorzien in het aanbrengen van de CE-markering, wordt door deze markering aangegeven dat de machines ook aan die andere richtlijnen voldoen.
Wanneer de fabrikant of diens gemachtigde op grond van een of meer van die richtlijnen echter gedurende een overgangsperiode de toe te passen regeling kan kiezen, wordt door de CE-markering uitsluitend aangegeven dat de machine in overeenstemming is met de bepalingen van de door de fabrikant of diens gemachtigde toegepaste richtlijnen. De verwijzingen naar de toegepaste richtlijnen, zoals in het Publicatieblad van de Europese Unie bekendgemaakt, moeten in de EG-verklaring van overeenstemming worden vermeld.
```

### eu-machinery-directive-2006-42 p-aaf5961641093c7dc6fe1966 (context by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458)

```text
—
zodanig zijn ontworpen dat dergelijke bevestigingspunten kunnen worden aangebracht, of
—
een vorm hebben die gemakkelijke bevestiging van standaard hijs- en hefgereedschap mogelijk maakt.
Wanneer de machine of een van de samenstellende delen daarvan met de hand wordt verplaatst, moeten deze:
—
hetzij gemakkelijk verplaatsbaar zijn,
—
hetzij uitgerust om veilig te kunnen worden opgepakt en verplaatst.
Bijzondere voorzieningen moeten worden getroffen voor het hanteren van gereedschappen en/of onderdelen van machines die gevaarlijk zouden kunnen zijn, zelfs als deze een gering gewicht hebben.
1.1.6. Ergonomie
Onder de beoogde gebruiksomstandigheden moeten hinder, vermoeidheid en fysieke en psychische belasting waarmee de bediener wordt geconfronteerd tot het minimum beperkt blijven, met inachtneming van ergonomische beginselen zoals:
—
het rekening houden met de verscheidenheid aan fysieke afmetingen, kracht en uithoudingsvermogen van de bedieners,
—
het voorhanden zijn van voldoende ruimte opdat de bediener zijn lichaamsdelen vrijelijk kan bewegen,
—
het vermijden dat de machine het werktempo bepaalt,
—
het vermijden dat langdurige concentratie is vereist,
```

### eu-machinery-directive-2006-42 p-5da66a28f104979cea5df6aa (cited by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458)

```text
—
het aanpassen van het raakvlak tussen mens en machine op de te voorziene eigenschappen van de bedieners.
1.1.7. Bedienerspost
De bedienerspost moet zo zijn ontworpen en gebouwd dat ieder risico door uitlaatgassen en/of zuurstofgebrek wordt vermeden.
Indien de machine bedoeld is om te worden gebruikt in een gevaarlijke omgeving die risico's voor de gezondheid of de veiligheid van de bediener vertoont, dan wel indien de machine zelf een gevaarlijke omgeving creëert, moet er met passende middelen voor worden gezorgd dat de bediener in goede arbeidsomstandigheden werkt en beschermd is tegen alle voorzienbare gevaren.
In voorkomend geval, moet de werkplek van een deugdelijke cabine zijn voorzien, die zo moet zijn ontworpen, gebouwd en/of uitgerust dat aan de bovengenoemde eisen wordt voldaan. De uitgang moet een snelle ontruiming mogelijk maken. Bovendien moet, in voorkomend geval, een nooduitgang worden voorzien in een andere richting dan de gewone uitgang.
1.1.8. Zitplaats
In voorkomend geval en wanneer de arbeidsomstandigheden dit toelaten, moeten de bedieningsposten die een integrerend deel van de machine uitmaken, zo ontworpen zijn dat zitplaatsen kunnen worden geïnstalleerd.
Indien het de bedoeling is dat de bediener tijdens het werk zit en indien de bedieningspost een integrerend deel van de machine uitmaakt, moet op de machine een zitplaats zijn aangebracht.
De zitplaats voor de bediener moet hem de mogelijkheid bieden een stabiele positie te behouden. Bovendien moeten de zitplaats en de afstand tussen de zitplaats en de bedieningsorganen kunnen worden aangepast aan de bediener.
Als de machine aan trillingen onderhevig is, moet de zitplaats zodanig zijn ontworpen en gebouwd dat het doorgeven van trillingen aan de bediener zoveel als redelijkerwijs mogelijk is, wordt beperkt. De verankering van de zitplaats moet tegen alle mogelijke belastingen bestand zijn. Indien zich onder de voeten van de bediener geen vloer bevindt, moet deze kunnen gebruikmaken van voetsteunen met een stroeve bekleding.
1.2. BESTURINGSSYSTEMEN
1.2.1. Veiligheid en betrouwbaarheid van de besturingssystemen
De besturingssystemen moeten zodanig ontworpen en gebouwd zijn dat er geen gevaarlijke situaties ontstaan. Meer bepaald moeten zij zodanig ontworpen en gebouwd zijn dat:
—
zij bestand zijn tegen de normale bedrijfsbelasting en tegen invloeden van buitenaf,
—
een storing in de apparatuur of de programmatuur van het besturingssysteem niet tot een gevaarlijke situatie leidt,
—
fouten in de besturingslogica niet tot een gevaarlijke situatie leiden,
```

### eu-machinery-directive-2006-42 p-9b34c4e51d6670b2128d3835 (context by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458)

```text
—
redelijkerwijs voorzienbare menselijke fouten gedurende de werking niet tot een gevaarlijke situatie leiden.
Bijzondere aandacht moet worden besteed aan de volgende punten:
—
de machine mag zich niet onverwacht in werking stellen,
—
de parameters van de machine mogen niet op een ongecontroleerde wijze veranderen wanneer dit tot gevaarlijke situaties kan leiden,
—
het stopzetten van de machine mag niet worden verhinderd indien de opdracht tot stopzetten reeds is gegeven,
—
geen enkel bewegend deel van de machine of geen enkel door de machine vastgehouden stuk mag vallen of worden uitgeworpen,
—
het automatisch of manueel stopzetten van enig bewegend deel mag niet worden gehinderd,
—
de beschermingsinrichtingen moeten volkomen functioneel blijven dan wel een opdracht tot stopzetten geven,
—
de veiligheidsgerelateerde elementen van het besturingssysteem moeten op een coherente wijze gelden voor een samenstel van machines en/of niet voltooide machines.
Bij draadloze bediening wordt de machine automatisch stopgezet wanneer er geen correcte besturingssignalen worden ontvangen; dit is ook het geval wanneer de communicatie is weggevallen.
1.2.2. Bedieningsorganen
De bedieningsorganen moeten:
```

### eu-machinery-directive-2006-42 p-62d69c2fe0bee7b26a22ae0a (context by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458, lk-2b19df80-e16a-4db8-9ac3-d0a3b7c1000a)

```text
Artikel 28
Inwerkingtreding
Deze richtlijn treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie.
```

### eu-machinery-directive-2006-42 p-b8f648b0edf8a653a62b4d25 (cited by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458, lk-2b19df80-e16a-4db8-9ac3-d0a3b7c1000a)

```text
Artikel 29
Adressaten
Deze richtlijn is gericht tot de lidstaten.
BIJLAGE I
Essentiële veiligheids- en gezondheidseisen betreffende het ontwerp en de bouw van machines
ALGEMENE BEGINSELEN
1. De fabrikant van een machine of diens gemachtigde garandeert dat een risicobeoordeling wordt uitgevoerd om na te gaan welke veiligheids- en gezondheidseisen op die machine van toepassing zijn; bij ontwerp en bouw van de machine moet vervolgens rekening worden gehouden met de resultaten van deze risicobeoordeling.
Via het herhalen van bovenbedoelde risicobeoordeling en -beperking dient de fabrikant of diens gemachtigde:
—
de grenzen van de machines te bepalen, zowel uitgaande van het beoogde gebruik als van elk redelijkerwijs voorzienbare verkeerde gebruik daarvan,
—
na te gaan welke gevaren door de machines kunnen worden veroorzaakt en welke gevaarlijke situaties daaraan verbonden zijn,
—
de risico's in te schatten met inachtneming van de ernst van het mogelijke letsel of de aantasting van de gezondheid en de waarschijnlijkheid dat deze zich voordoet,
—
de risico's te beoordelen teneinde, overeenkomstig de doelstelling van deze richtlijn, te bepalen of risicoreductie vereist is,
—
de gevaren weg te nemen of de aan deze gevaren verbonden risico's te verminderen door de toepassing van beschermende maatregelen in de in punt 1.1.2, onder b) vastgestelde volgorde.
2. De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt. De beginselen van geïntegreerde veiligheid van punt 1.1.2 en de voorschriften inzake markering en gebruiksaanwijzing van de punten 1.7.3 en 1.7.4 gelden in ieder geval.
3. De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend. Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd.
```

### eu-machinery-directive-2006-42 p-3b7f77a2ad009a379beb969b (context by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458, lk-2b19df80-e16a-4db8-9ac3-d0a3b7c1000a)

```text
▼M2
4. Deze bijlage bestaat uit verschillende delen. Het eerste deel heeft een algemene werkingssfeer en is van toepassing op alle soorten machines. In de andere delen wordt verwezen naar bepaalde soorten meer specifieke gevaren. De gehele bijlage moet evenwel worden bekeken om zeker te zijn dat aan alle toepasselijke essentiële eisen is voldaan. Bij het ontwerpen van machines worden de eisen van het algemene deel en de eisen van een of meer andere delen in aanmerking genomen, naargelang van de resultaten van de risicobeoordeling, uitgevoerd overeenkomstig punt 1 van deze algemene beginselen. Essentiële gezondheids- en veiligheidseisen voor de bescherming van het milieu zijn enkel van toepassing op de machines als bedoeld in afdeling 2.4.
▼B
1. ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN
1.1. ALGEMEEN
1.1.1. Definities
In deze bijlage wordt verstaan onder:
a)
„gevaar”: een mogelijke bron van verwonding of aantasting van de gezondheid;
b)
„gevarenzone”: zone in en/of rondom een machine waar een persoon blootstaat aan gevaar voor zijn veiligheid of gezondheid;
c)
„blootgestelde persoon”: persoon die zich geheel of gedeeltelijk in een gevarenzone bevindt;
d)
„bediener”: persoon die een machine installeert, laat werken, afstelt, onderhoudt, reinigt, herstelt of verplaatst;
e)
„risico”: combinatie van de waarschijnlijkheid en de ernst van een letsel of aantasting van de gezondheid die zich kan voordoen in een gevaarlijke situatie;
f)
„afscherming”: een machineonderdeel dat specifiek wordt gebruikt om te beschermen door middel van een materiële barrière;
g)
```

### eu-machinery-regulation-2023-1230 p-58f086783b2cfe1429105f78 (context by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458, lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-2b19df80-e16a-4db8-9ac3-d0a3b7c1000a)

```text
Artikel 50
Sancties
1.
De lidstaten stellen voorschriften vast ten aanzien van de sancties die van toepassing zijn op overtredingen van deze verordening door marktdeelnemers, en nemen alle nodige maatregelen om ervoor te zorgen dat deze sancties worden toegepast. De sancties moeten doeltreffend, evenredig en afschrikkend zijn, en kunnen in het geval van ernstige overtredingen strafrechtelijke sancties omvatten.
2.
De lidstaten stellen de Commissie uiterlijk op ►C1 20 oktober 2026 ◄ van die voorschriften en maatregelen in kennis en delen haar onverwijld alle latere wijzigingen daarvan mee.
HOOFDSTUK IX
OVERGANGS- EN SLOTBEPALINGEN
```

### eu-machinery-regulation-2023-1230 p-26ead602469a1923ba8f064a (cited by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458, lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-2b19df80-e16a-4db8-9ac3-d0a3b7c1000a)

```text
Artikel 51
Intrekkingen
1.
Richtlijn 73/361/EEG wordt ingetrokken.
Verwijzingen naar de ingetrokken Richtlijn 73/361/EEG gelden als verwijzingen naar deze verordening.
2.
Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken.
Verwijzingen naar de ingetrokken Richtlijn 2006/42/EG gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XII.
```

### eu-machinery-regulation-2023-1230 p-bd60525390b43d8906f5cfe8 (cited by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458, lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-2b19df80-e16a-4db8-9ac3-d0a3b7c1000a)

```text
Artikel 52
Overgangsbepalingen
1.
De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden. Hoofdstuk VI van deze verordening is echter met ingang van ►C1 19 juli 2023 ◄ in plaats van artikel 11 van Richtlijn 2006/42/EG van overeenkomstige toepassing op dergelijke producten, met inbegrip van producten waarvoor al een procedure overeenkomstig dat artikel is ingeleid.
2.
Certificaten van EG-typeonderzoek en goedkeuringsbesluiten die overeenkomstig artikel 12 van Richtlijn 2006/42/EG zijn afgegeven, blijven geldig totdat zij verstrijken.
```

### eu-machinery-regulation-2023-1230 p-ab77056e3d31317fb839b4f1 (context by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458, lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-2b19df80-e16a-4db8-9ac3-d0a3b7c1000a)

```text
Artikel 53
Evaluatie en herziening
1.
Uiterlijk op ►C1 20 juli 2028 ◄ en daarna om de vier jaar, dient de Commissie bij het Europees Parlement en de Raad een verslag in over de evaluatie en herziening van deze verordening. De verslagen worden openbaar gemaakt.
2.
Met inachtneming van de technische vooruitgang en de in de lidstaten opgedane ervaring als bedoeld in artikel 6, neemt de Commissie in haar verslag een evaluatie op van de volgende aspecten van deze verordening:
a)
de essentiële gezondheids- en veiligheidseisen van bijlage III;
b)
de conformiteitsbeoordelingsprocedure voor in bijlage I opgenomen machines en verwante producten.
Indien nodig gaat het verslag vergezeld van een wetgevingsvoorstel tot wijziging van de desbetreffende bepalingen van deze verordening.
3.
Uiterlijk op ►C1 20 juli 2026 ◄ en daarna om de vijf jaar dient de Commissie bij het Europees Parlement en de Raad een verslag in dat specifiek de beoordeling van artikel 6, leden 4 en 5, van deze verordening betreft. De verslagen worden openbaar gemaakt.
De Commissie neemt in haar verslagen de volgende elementen op:
a)
een samenvatting van de gegevens en informatie die de lidstaten overeenkomstig artikel 6, lid 5, tijdens de verslagperiode hebben verstrekt;
b)
een beoordeling van de lijst van categorieën van machines en verwante producten in bijlage I, in het licht van de criteria van artikel 6, lid 4.
In de verslagen gaat de Commissie na of de door de lidstaten verstrekte gegevens en informatie beschikbaar en adequaat zijn, onder andere wat betreft de toereikendheid en geschiktheid ervan voor het maken van vergelijkingen, en stelt zij de eventuele tekortkomingen vast die een doeltreffende werking en handhaving van artikel 6 in de weg staan.
```

### eu-machinery-regulation-2023-1230 p-a06daab11490f2b92f419673 (cited by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458, lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-2b19df80-e16a-4db8-9ac3-d0a3b7c1000a)

```text
Artikel 54
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .
De volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:
a)
de artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;
b)
```

### eu-machinery-regulation-2023-1230 p-675aef8eeba53e2d08597e00 (context by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458, lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-2b19df80-e16a-4db8-9ac3-d0a3b7c1000a)

```text
artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;
c)
```

### eu-machinery-regulation-2023-1230 p-472c57b10992a9fb2c851595 (context by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458)

```text
1.1.5. Ontwerp van een machine of een verwant product om het hanteren ervan gemakkelijker te maken
Een machine of een verwant product of elk van de componenten daarvan moet:
a)
veilig kunnen worden gehanteerd en vervoerd;
b)
verpakt of ontworpen zijn om veilig en zonder beschadigingen te kunnen worden opgeslagen.
Bij vervoer van de machine of het verwante product of onderdelen daarvan mogen zich geen plotselinge verplaatsingen kunnen voordoen en mag er geen gevaar ontstaan door gebrek aan stabiliteit, indien de machine of het verwante product of onderdelen daarvan volgens de gebruiksaanwijzing worden gehanteerd.
Wanneer het gewicht, de omvang of de vorm van een machine of een verwant product of de verschillende componenten ervan handmatige verplaatsing onmogelijk maakt, moet ervoor worden gezorgd dat de machine of het verwante product of elk samenstellend deel:
a)
voorzien is van bevestigingspunten voor een hefinrichting, of
b)
zodanig is ontworpen dat dergelijke bevestigingspunten kunnen worden aangebracht, of
c)
een vorm heeft die gemakkelijke bevestiging van standaard hijs- en hefgereedschap mogelijk maakt.
Wanneer een machine of een verwant product of een van de samenstellende delen daarvan met de hand wordt verplaatst, moet deze/dit:
a)
gemakkelijk verplaatsbaar zijn, of
b)
uitgerust zijn om veilig te kunnen worden opgepakt en verplaatst.
Bijzondere voorzieningen moeten worden getroffen voor het hanteren van gereedschappen en/of onderdelen van machines of verwante producten die gevaarlijk zouden kunnen zijn, zelfs als deze een gering gewicht hebben.
```

### eu-machinery-regulation-2023-1230 p-39e0b7597e182e4ff0923847 (cited by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458)

```text
1.1.6. Ergonomie
Onder de beoogde gebruiksomstandigheden moeten de hinder, vermoeidheid en fysieke en psychische belasting waarmee de bediener wordt geconfronteerd, worden weggenomen of tot een minimum worden beperkt, met inachtneming van ten minste de volgende ergonomische beginselen:
a)
het rekening houden met de verscheidenheid aan fysieke afmetingen, kracht en uithoudingsvermogen van de bedieners;
b)
het vermijden van de noodzakelijkheid van veeleisende werkhoudingen of bewegingen en van krachtinspanningen die de capaciteit van de bediener te boven gaan;
c)
het voorhanden zijn van voldoende ruimte opdat de bediener zijn lichaamsdelen vrijelijk kan bewegen;
d)
het vermijden dat de machine het werktempo bepaalt;
e)
het vermijden dat langdurige concentratie is vereist;
f)
het aanpassen van het raakvlak tussen mens en machine op de te voorziene eigenschappen van de bedieners, ook met betrekking tot een machine of een verwant product met voorzien volledig of gedeeltelijk zelfontwikkelend gedrag of voorziene volledig of gedeeltelijk zelfontwikkelende logica die/dat is ontworpen om met verschillende niveaus van autonomie te werken;
g)
waar relevant, het aanpassen van een machine of een verwant product met voorzien volledig of gedeeltelijk zelfontwikkelend gedrag of voorziene volledig of gedeeltelijk zelfontwikkelende logica die/dat is ontworpen om met verschillende niveaus van autonomie te werken om adequaat en passend te reageren op mensen (bijvoorbeeld verbaal via woorden en non-verbaal door middel van gebaren, gezichtsuitdrukkingen of lichaamsbewegingen) en om haar of zijn geplande handelingen (bijvoorbeeld wat de machine of het verwant product gaat doen en waarom) op begrijpelijke wijze aan de bedieners mee te delen.
1.1.7. Bedienerspost
De bedienerspost moet zodanig ontworpen en gebouwd zijn dat ieder risico door uitlaatgassen of zuurstofgebrek wordt vermeden.
Indien de machine of het verwante product bedoeld is om te worden gebruikt in een gevaarlijke omgeving die risico’s voor de gezondheid of de veiligheid van de bediener vertoont, dan wel indien de machine of het verwante product zelf een gevaarlijke omgeving creëert, moet er met passende middelen voor worden gezorgd dat de bediener in goede arbeidsomstandigheden werkt en beschermd is tegen alle voorzienbare gevaren.
In voorkomend geval moet de werkplek van een deugdelijke cabine zijn voorzien, die zo moet zijn ontworpen, gebouwd of uitgerust dat aan de bovengenoemde eisen wordt voldaan. De uitgang moet een snelle ontruiming mogelijk maken. Bovendien moet, in voorkomend geval, een nooduitgang worden voorzien in een andere richting dan de gewone uitgang.
```

### eu-machinery-regulation-2023-1230 p-9e139bcc71681255357b6a11 (context by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458)

```text
1.1.8. Zitplaatsen
In voorkomend geval en wanneer de arbeidsomstandigheden dit toelaten, moeten de bedieningsposten die een integrerend deel van de machine of het verwante product uitmaken, zo ontworpen zijn dat zitplaatsen kunnen worden geïnstalleerd.
Indien het de bedoeling is dat de bediener tijdens het werk zit en indien de bedieningspost een integrerend deel van de machine of het verwante product uitmaakt, moet op de machine of het verwante product een zitplaats zijn aangebracht.
De zitplaats moet de bediener de mogelijkheid bieden een stabiele positie te behouden. Bovendien moeten de zitplaats en de afstand tussen de zitplaats en de bedieningsorganen kunnen worden aangepast aan de bediener.
Als de machine of het verwante product aan trillingen onderhevig is, moet de zitplaats zodanig zijn ontworpen en gebouwd dat het doorgeven van trillingen aan de bediener zoveel als redelijkerwijs mogelijk is, wordt beperkt. De verankering van de zitplaats moet tegen alle mogelijke belastingen bestand zijn. Indien zich onder de voeten van de bediener geen vloer bevindt, moet deze kunnen gebruikmaken van voetsteunen met een antislip-bekleding.
1.1.9. Bescherming tegen corruptie
De machine of het verwante product moet zodanig ontworpen en gebouwd zijn dat de verbinding ervan met een ander apparaat, via een functie van het aangesloten apparaat zelf of via een apparaat op afstand dat communiceert met de machine of het verwante product, niet tot een gevaarlijke situatie leidt.
Een hardwarecomponent die een signaal of gegevens uitzendt die relevant zijn voor aansluiting op of toegang tot software die van essentieel belang is voor de overeenstemming van de machine of het verwante product met de relevante essentiële veiligheids- en gezondheidseisen, moet zodanig ontworpen zijn dat deze afdoende beschermd is tegen al dan niet opzettelijke corruptie. De machine of het verwante product moet bewijzen verzamelen van al dan niet rechtmatige ingrepen in de bovenvermelde hardwarecomponent indien deze relevant zijn voor de aansluiting op of de toegang tot software die van essentieel belang is voor de overeenstemming van de machine of het verwante product.
Software en gegevens die van cruciaal belang zijn voor de overeenstemming van de machine of het verwante product met de relevante essentiële gezondheids- en veiligheidseisen, moeten als zodanig herkenbaar zijn en afdoende beveiligd worden tegen al dan niet opzettelijke corruptie.
De machine of het verwante product moet de in zich geïnstalleerde software die nodig is om veilig te functioneren identificeren en deze informatie te allen tijde in een gemakkelijk toegankelijke vorm kunnen verstrekken.
De machine of het verwante product moet bewijzen van al dan niet rechtmatige ingrepen in en wijzigingen van de in de machine of het verwante product of een configuratie ervan geïnstalleerde software verzamelen.
1.2. Besturingssystemen
1.2.1. Veiligheid en betrouwbaarheid van de besturingssystemen
De besturingssystemen moeten zodanig ontworpen en gebouwd zijn dat er geen gevaarlijke situaties ontstaan.
De besturingssystemen moeten zodanig ontworpen en gebouwd zijn dat:
a)
zij, gezien de omstandigheden en de risico’s, bestand zijn tegen de voorziene bedrijfsbelasting en tegen al dan niet voorziene invloeden van buitenaf, met inbegrip van redelijkerwijs voorzienbare kwaadwillige pogingen van derden die tot een gevaarlijke situatie leiden;
b)
een storing in de hardware of de besturingslogica niet tot een gevaarlijke situatie leidt;
c)
```

### eu-machinery-regulation-2023-1230 p-68775b255ea1d217be81a82a (context by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458, lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-2b19df80-e16a-4db8-9ac3-d0a3b7c1000a)

```text
Artikel 9
Specifieke harmonisatiewetgeving van de Unie
Indien voor bepaalde producten die binnen het toepassingsgebied van deze verordening vallen, de risico’s die met de essentiële gezondheids- en veiligheidseisen van bijlage III worden aangepakt volledig of gedeeltelijk vallen onder harmonisatiewetgeving van de Unie die specifieker is dan deze verordening, is deze verordening niet van toepassing op dat product voor zover dergelijke risico’s onder die specifieke Uniewetgeving vallen.
HOOFDSTUK II
VERPLICHTINGEN VAN MARKTDEELNEMERS
```

### eu-machinery-regulation-2023-1230 p-a4104fadc3a499dfbb656716 (cited by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458, lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-2b19df80-e16a-4db8-9ac3-d0a3b7c1000a)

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

### eu-machinery-regulation-2023-1230 p-ba72fc77938e68cf91a9bcc3 (context by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458, lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-2b19df80-e16a-4db8-9ac3-d0a3b7c1000a)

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

### eu-machinery-regulation-2023-1230 p-9e61f23d94219650c0ef201f (context by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458)

```text
Artikel 29
```

### eu-machinery-regulation-2023-1230 p-a366e3d1a9eae9d15beb8f15 (cited by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458)

```text
Artikel 54, tweede en derde alinea
Bijlage I — Algemene beginselen en punt 1.1.1 (definities)
Bijlage III — deel A (definities) en deel B (algemene beginselen)
Bijlage I, punten 1.1.2 - 1.1.8
Bijlage III, hoofdstuk 1
Bijlage I, afdeling 2
Bijlage III, hoofdstuk 2
Bijlage I, afdeling 3
Bijlage III, hoofdstuk 3
Bijlage I, afdeling 4
Bijlage III, hoofdstuk 4
Bijlage I, afdeling 5
Bijlage III, hoofdstuk 5
Bijlage I, afdeling 6
Bijlage III, hoofdstuk 6
Bijlage II, delen A en B
Bijlage V, delen A en B
Bijlage III
—
Bijlage IV
```

### eu-machinery-regulation-2023-1230 p-2b8d29e68217d2f91f7c9563 (context by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458)

```text
Bijlage I
Bijlage V
Bijlage II
Bijlage VI
Bijlage XI
Bijlage VII, delen A en B
Bijlage IV, delen A en B
Bijlage VIII, gelezen in samenhang met artikel 12, lid 3, punt a)
Bijlage VI
Bijlage VIII (punt 3), gelezen in samenhang met artikel 12, lid 3, punt b)
Bijlage VIII
Bijlage IX
Bijlage VII
Bijlage X
Bijlage IX
Bijlage XI
```

### eu-machinery-regulation-2023-1230 p-db41a88cfdc049dcde96a703 (context by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458, lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-2b19df80-e16a-4db8-9ac3-d0a3b7c1000a)

```text
02023R1230 — NL — 27.07.2026 — 002.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
VERORDENING (EU) 2023/1230 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 14 juni 2023
betreffende machines en tot intrekking van Richtlijn 2006/42/EG van het Europees Parlement en de Raad en Richtlijn 73/361/EEG van de Raad
(Voor de EER relevante tekst)
(PB L 165 van 29.6.2023, blz. 1)
Gewijzigd bij:
Publicatieblad
nr.
blz.
datum
►M1
VERORDENING (EU) 2024/2748 VAN HET EUROPEES PARLEMENT EN DE RAAD van 9 oktober 2024
L 2748
1
8.11.2024
►M2
VERORDENING (EU) 2026/1744 VAN HET EUROPEES PARLEMENT EN DE RAAD van 8 juli 2026
```

### eu-machinery-regulation-2023-1230 p-134b4650c569fd5d76d35979 (cited by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458, lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-2b19df80-e16a-4db8-9ac3-d0a3b7c1000a)

```text
L 1744
1
24.7.2026
Gerectificeerd bij:
►C1
Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)
►C2
Rectificatie, PB L 90277, 25.3.2025, blz. 1 (2023/1230)
▼B
VERORDENING (EU) 2023/1230 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 14 juni 2023
betreffende machines en tot intrekking van Richtlijn 2006/42/EG van het Europees Parlement en de Raad en Richtlijn 73/361/EEG van de Raad
(Voor de EER relevante tekst)
HOOFDSTUK I
ALGEMENE BEPALINGEN
```

### eu-machinery-regulation-2023-1230 p-909fa74a6da28427fa26b1fa (context by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458, lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-2b19df80-e16a-4db8-9ac3-d0a3b7c1000a)

```text
Artikel 1
Onderwerp
In deze verordening worden gezondheids- en veiligheidseisen vastgesteld voor het ontwerp en de bouw van machines, verwante producten en niet voltooide machines opdat deze op de markt kunnen worden aangeboden en in bedrijf kunnen worden gesteld, terwijl tegelijkertijd een hoog niveau van bescherming van de gezondheid en veiligheid van personen, met name consumenten en professionele gebruikers, en indien passend huisdieren en eigendommen, alsook in voorkomend geval van het milieu wordt gewaarborgd. In deze verordening worden ook voorschriften vastgesteld voor het vrije verkeer van producten die binnen het toepassingsgebied van deze verordening vallen, in de Unie.
```

### eu-machinery-directive-2006-42 p-c5d9aa3c950b8ca397067b2a (context by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458, lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-2b19df80-e16a-4db8-9ac3-d0a3b7c1000a)

```text
Artikel 25
Intrekking
▼C1
Richtlijn 98/37/EG wordt ingetrokken met ingang van 29 december 2009.
▼B
Verwijzingen naar de ingetrokken richtlijn gelden als verwijzingen naar deze richtlijn en worden gelezen volgens de concordantietabel in bijlage XII.
```

### eu-machinery-directive-2006-42 p-1cca5de0d8dd87bf6fa9d5bb (cited by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458, lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-2b19df80-e16a-4db8-9ac3-d0a3b7c1000a)

```text
Artikel 26
Uitvoering
1.
De lidstaten stellen uiterlijk op 29 juni 2008 de bepalingen vast, die nodig zijn om aan deze richtlijn te voldoen, en maken deze bekend. Zij stellen de Commissie onverwijld in kennis van de tekst van deze bepalingen.
Zij passen die bepalingen toe met ingang van 29 december 2009.
Wanneer de lidstaten deze bepalingen aannemen, wordt in die bepalingen zelf of bij de officiële bekendmaking daarvan naar deze richtlijn verwezen. De regels voor deze verwijzing worden vastgesteld door de lidstaten.
2.
De lidstaten delen de Commissie de tekst van de bepalingen van intern recht mee die zij op het onder deze richtlijn vallende gebied vaststellen, alsmede een transponeringstabel waarin wordt aangegeven in welke nationale bepalingen de bepalingen van deze richtlijn zijn verwerkt.
```

### eu-machinery-directive-2006-42 p-bb8064710bb3c640aaf123ed (context by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458, lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-2b19df80-e16a-4db8-9ac3-d0a3b7c1000a)

```text
Artikel 27
Uitzondering
De lidstaten kunnen tot 29 juni 2011 het op de markt brengen en in bedrijf stellen toestaan van draagbare bevestigingswerktuigen met explosieve lading en andere slagwerktuigen die in overeenstemming zijn met de op de datum van aanneming van deze richtlijn vigerende nationale voorschriften.
```

### eu-machinery-directive-2006-42 p-cea84b88bd5c12f44172a338 (context by lk-265b2972-c840-4904-8b19-20c4f3e15792)

```text
—
die een veiligheidsfunctie vervult,
—
die afzonderlijk in de handel wordt gebracht,
—
waarvan het niet en/of verkeerd functioneren de veiligheid van personen in gevaar brengt, en
—
die niet nodig is voor de werking van de machine of die door gewone componenten kan worden vervangen om de machine te doen werken.
▼M5
In bijlage V is een indicatieve lijst opgenomen van veiligheidscomponenten;
▼B
d)
„hijs- of hefgereedschap”: niet vast met de hijs- of hefmachine verbonden onderdeel of uitrustingsstuk voor het hijsen of heffen van een last, dat tussen de machine en de last, of op de last zelf, wordt aangebracht dan wel bestemd is om een integrerend deel van de last uit te maken, en dat afzonderlijk in de handel wordt gebracht. Stroppen en hun onderdelen worden eveneens als hijs- of hefgereedschappen beschouwd;
e)
„kettingen, kabels en banden”: kettingen, kabels en banden die zijn ontworpen en geproduceerd voor hijs- en hefdoeleinden als onderdeel van hijs- of hefmachines of van hijs- of hefgereedschap;
f)
„verwijderbare mechanische overbrengingsinrichting”: verwijderbaar onderdeel dat is bestemd voor krachtoverbrenging van een aandrijfmachine of trekker naar de eerste vaste aslager van de aangedreven machine. Wanneer de inrichting mét de afscherming in de handel wordt gebracht, moet het als één product worden beschouwd;
g)
„niet voltooide machine”: een samenstel dat bijna een machine vormt maar dat niet zelfstandig een bepaalde toepassing kan realiseren. Een aandrijfsysteem is een niet voltooide machine. Een niet voltooide machine is slechts bedoeld om te worden ingebouwd in of te worden samengebouwd met een of meer andere machines of andere niet voltooide machine(s) of uitrusting, tot een machine waarop deze richtlijn van toepassing is;
h)
```

### eu-machinery-directive-2006-42 p-ce9350e7bf822f5194d77b1c (cited by lk-265b2972-c840-4904-8b19-20c4f3e15792)

```text
„in de handel brengen”: het voor het eerst tegen vergoeding of gratis in de Gemeenschap ter beschikking stellen van een machine of niet voltooide machine met het oog op de distributie of het gebruik ervan;
i)
„fabrikant”: elke natuurlijke persoon of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine ontwerpt en/of produceert, en die verantwoordelijk is voor de overeenstemming van deze machine of niet voltooide machine met deze richtlijn teneinde haar onder zijn eigen naam of merk of voor eigen gebruik in de handel te brengen of voor eigen gebruik. Bij gebreke van een fabrikant die aan deze definitie voldoet, wordt elke natuurlijke of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine in de handel brengt of in bedrijf stelt, als fabrikant beschouwd;
j)
„gemachtigde”: elke in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon die schriftelijk door de fabrikant is gemachtigd om namens hem alle of een deel van de in deze richtlijn bedoelde verplichtingen en formaliteiten te vervullen;
k)
„inbedrijfstelling”: eerste gebruik in de Gemeenschap van een onder deze richtlijn vallende machine overeenkomstig het gebruiksdoel;
l)
„geharmoniseerde norm”: niet-bindende technische specificatie die op grond van een door de Commissie volgens de procedures van Richtlijn 98/34/EG van het Europees Parlement en de Raad van 22 juni 1998 betreffende een informatieprocedure op het gebied van normen en technische voorschriften ( 4 ) verstrekte opdracht is vastgesteld door een normalisatie-instelling, namelijk de Europese Commissie voor Normalisatie (CEN), het Europees Comité voor Elektrotechnische Normalisatie (CENELEC) of het Europees Instituut voor Telecommunicatienormen (ETSI);
▼M2
m)
„essentiële gezondheids- en veiligheidseisen”: bindende bepalingen betreffende het ontwerp en de bouw van de producten die onder deze richtlijn vallen, om te zorgen voor een hoog beschermingsniveau van de gezondheid en de veiligheid van personen en, in voorkomend geval, huisdieren en goederen en, indien van toepassing, van het milieu.
De essentiële gezondheids- en veiligheidseisen worden vermeld in bijlage I. Essentiële gezondheids- en veiligheidseisen voor de bescherming van het milieu zijn enkel van toepassing op de machines als bedoeld in afdeling 2.4 van die bijlage;
▼M6
n)
„crisisrelevante goederen”: crisisrelevante goederen zoals gedefinieerd in artikel 3, punt 6, van Verordening (EU) 2024/2747 van het Europees Parlement en de Raad ( 5 );
o)
„noodfase voor de interne markt”: noodfase voor de interne markt zoals gedefinieerd in artikel 3, punt 3, van Verordening (EU) 2024/2747.
▼B
```

### eu-machinery-directive-2006-42 p-cb5f751fd6e265fcc1b69882 (context by lk-265b2972-c840-4904-8b19-20c4f3e15792)

```text
Artikel 3
Bijzondere richtlijnen
Wanneer voor machines de in bijlage I bedoelde gevaren al geheel of gedeeltelijk en meer specifiek door andere communautaire richtlijnen worden bestreken, is de onderhavige richtlijn, wat betreft bovengenoemde gevaren, vanaf de toepassingsdatum van die andere richtlijnen niet of niet langer van toepassing op die machines.
```

### eu-machinery-directive-2006-42 p-0fdce880c5fcfa0a7dfd9682 (context by lk-265b2972-c840-4904-8b19-20c4f3e15792)

```text
—
gewone kantoormachines,
—
schakelmaterieel en besturingsapparatuur voor laagspanning,
—
elektromotoren;
l)
de volgende hoogspanningsinstallaties:
—
schakelmaterieel en besturingsapparatuur,
—
transformators.
```

### eu-machinery-directive-2006-42 p-bcaa06f19095a013db244e84 (cited by lk-265b2972-c840-4904-8b19-20c4f3e15792)

```text
Artikel 2
Definities
In deze richtlijn worden onder „machines” verstaan, de producten bedoeld in artikel 1, lid 1, punten a) tot en met f).
De volgende definities zijn van toepassing:
a)
„machine”:
—
een samenstel, voorzien van of bestemd om te worden voorzien van een aandrijfsysteem — maar niet op basis van rechtstreeks gebruikte menselijke of dierlijke spierkracht —, van onderling verbonden onderdelen of componenten waarvan er ten minste één kan bewegen, en die samengevoegd worden voor een bepaalde toepassing;
—
een samenstel als bedoeld onder het eerste streepje waaraan slechts de componenten voor de montage op de plaats van gebruik of voor de aansluiting op kracht- of aandrijfbronnen ontbreken;
—
een samenstel als bedoeld onder de eerste twee streepjes dat gereed is voor montage en dat alleen in deze staat kan functioneren na montage op een vervoermiddel of montage in een gebouw of bouwwerk;
—
samenstellen van machines als bedoeld onder het eerste, tweede en derde streepje, en/of niet voltooide machines als bedoeld onder g) die, teneinde tot hetzelfde resultaat te komen, zodanig zijn opgesteld en worden bestuurd dat zij als één geheel functioneren;
—
een samenstel van onderling verbonden onderdelen of componenten waarvan er ten minste één kan bewegen, en die in hun samenhang bestemd zijn voor het heffen van lasten en die uitsluitend rechtstreeks aangedreven worden door menselijke spierkracht;
b)
„verwisselbaar uitrustingsstuk”: een inrichting die na inbedrijfstelling van een machine of trekker door de bediener zelf hieraan wordt gekoppeld om deze een andere of bijkomende functie te geven, voorzover dit uitrustingsstuk geen gereedschap is;
c)
„veiligheidscomponent”: een component:
```

### eu-machinery-directive-2006-42 p-0ef08b2d1e7b272becc6842d (context by lk-265b2972-c840-4904-8b19-20c4f3e15792)

```text
Wanneer een machine niet met de richtlijn in overeenstemming is en toch van de CE-markering is voorzien, neemt de bevoegde lidstaat passende maatregelen jegens degene die de markering heeft aangebracht en stelt hij de Commissie hiervan in kennis. De Commissie stelt de andere lidstaten in kennis.
6.
De Commissie ziet erop toe dat de lidstaten van het verloop en de resultaten van de procedure op de hoogte worden gehouden.
```

### eu-machinery-directive-2006-42 p-714b1e2d02c98a6600f7bfe6 (cited by lk-265b2972-c840-4904-8b19-20c4f3e15792)

```text
Artikel 12
Procedures voor de overeenstemmingsbeoordeling van machines
1.
Met het oog op certificatie van overeenstemming van een machine met de bepalingen van deze richtlijn, past de fabrikant of diens gemachtigde een van de in de leden 2, 3 en 4 beschreven procedures voor de beoordeling van de overeenstemming toe.
2.
Wanneer de machine niet in bijlage IV wordt genoemd, past de fabrikant of diens gemachtigde de in bijlage VIII bedoelde overeenstemmingsbeoordelingsprocedure met interne controle van de productie van machines toe.
3.
Wanneer de machine in bijlage IV wordt genoemd en de machine overeenkomstig de in artikel 7, lid 2, bedoelde, geharmoniseerde normen is gebouwd, past de fabrikant of diens gemachtigde, op voorwaarde dat de geharmoniseerde normen alle relevante essentiële gezondheids- en veiligheidseisen dekken, een van de volgende procedures toe:
a)
de in bijlage VIII bedoelde procedure voor overeenstemmingsbeoordeling met interne controle van de productie van machines;
b)
de in bijlage IX omschreven procedure voor het EG-typeonderzoek, plus de interne controle van de productie van machines bedoeld in punt 3 van bijlage VIII;
c)
de in bijlage X omschreven procedure voor volledige kwaliteitsborging.
4.
Wanneer de machine in bijlage IV wordt genoemd en de machine niet of slechts gedeeltelijk overeenkomstig de in artikel 7, lid 2, bedoelde, geharmoniseerde normen is gebouwd, dan wel wanneer de geharmoniseerde normen niet alle relevante essentiële gezondheids- en veiligheidseisen dekken of er voor de machine in kwestie geen geharmoniseerde normen bestaan, past de fabrikant of diens gemachtigde een van de volgende procedures toe:
a)
de in bijlage IX omschreven procedure voor het EG-typeonderzoek, plus de interne controle van de productie van machines bedoeld in punt 3 van bijlage VIII;
b)
de in bijlage X omschreven procedure voor volledige kwaliteitsborging.
```

### eu-machinery-directive-2006-42 p-c916cc9bf09ef413d5277737 (context by lk-265b2972-c840-4904-8b19-20c4f3e15792)

```text
Artikel 13
Procedure voor niet voltooide machines
1.
De fabrikant of diens gemachtigde moet, alvorens een niet voltooide machine in de handel te brengen, zich ervan vergewissen dat:
a)
de relevante technische documenten zoals beschreven in bijlage VII, deel B, worden opgesteld;
b)
de montagehandleiding zoals beschreven in bijlage VI wordt opgesteld;
c)
een inbouwverklaring zoals beschreven in bijlage II, deel 1, onder B, is opgesteld.
2.
De montagehandleiding en de inbouwverklaring moeten bij de niet voltooide machine zijn gevoegd totdat de inbouw is geschied, en vervolgens deel uitmaken van het technische dossier van de afgewerkte machine.
```

### eu-machinery-directive-2006-42 p-61f2a2abc637af9fc2439721 (context by lk-265b2972-c840-4904-8b19-20c4f3e15792)

```text
Artikel 21 bis
Uitoefening van de bevoegdheidsdelegatie
1.
De bevoegdheid om gedelegeerde handelingen vast te stellen, wordt aan de Commissie toegekend onder de in dit artikel neergelegde voorwaarden.
2.
De in artikel 8, lid 1, bedoelde bevoegdheid om gedelegeerde handelingen vast te stellen, wordt aan de Commissie toegekend voor een termijn van vijf jaar met ingang van 26 juli 2019. De Commissie stelt uiterlijk negen maanden voor het einde van de termijn van vijf jaar een verslag op over de bevoegdheidsdelegatie. De bevoegdheidsdelegatie wordt stilzwijgend met termijnen van dezelfde duur verlengd, tenzij het Europees Parlement of de Raad zich uiterlijk drie maanden voor het einde van elke termijn tegen deze verlenging verzet.
3.
Het Europees Parlement of de Raad kan de in artikel 8, lid 1, bedoelde bevoegdheidsdelegatie te allen tijde intrekken. Het besluit tot intrekking beëindigt de delegatie van de in dat besluit genoemde bevoegdheid. Het wordt van kracht op de dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie of op een daarin genoemde latere datum. Het laat de geldigheid van de reeds van kracht zijnde gedelegeerde handelingen onverlet.
4.
Vóór de vaststelling van een gedelegeerde handeling raadpleegt de Commissie de door elke lidstaat aangewezen deskundigen overeenkomstig de beginselen die zijn neergelegd in het Interinstitutioneel Akkoord van 13 april 2016 over beter wetgeven ( 6 ).
5.
Zodra de Commissie een gedelegeerde handeling heeft vastgesteld, doet zij daarvan gelijktijdig kennisgeving aan het Europees Parlement en de Raad.
6.
Een overeenkomstig artikel 8, lid 1, vastgestelde gedelegeerde handeling treedt alleen in werking indien het Europees Parlement noch de Raad daartegen binnen een termijn van drie maanden na de kennisgeving van de handeling aan het Europees Parlement en de Raad bezwaar heeft gemaakt, of indien zowel het Europees Parlement als de Raad voor het verstrijken van die termijn de Commissie hebben medegedeeld dat zij daartegen geen bezwaar zullen maken. Deze termijn wordt op initiatief van het Europees Parlement of de Raad met twee maanden verlengd.
▼M6
```

### eu-machinery-directive-2006-42 p-5285050b25db7f94cdeaee0d (cited by lk-265b2972-c840-4904-8b19-20c4f3e15792)

```text
Artikel 21 ter
Toepassing van noodprocedures
1.
De lidstaten zorgen ervoor dat de maatregelen ter omzetting van de artikelen 21 quater tot en met 21 septies van deze richtlijn alleen van toepassing zijn wanneer de Commissie op grond van artikel 28 van Verordening (EU) 2024/2747 een uitvoeringshandeling met betrekking tot onder deze richtlijn vallende machines heeft vastgesteld.
2.
De lidstaten zorgen ervoor dat de maatregelen ter omzetting van de artikelen 21 quater tot en met 21 septies van deze richtlijn alleen van toepassing zijn op machines die op grond van artikel 18, lid 4, van Verordening (EU) 2024/2747 als crisisrelevante goederen zijn aangemerkt.
3.
De lidstaten zorgen ervoor dat de maatregelen ter omzetting van de artikelen 21 quater tot en met 21 septies van deze richtlijn alleen van toepassing zijn tijdens de noodfase voor de interne markt die overeenkomstig artikel 18 van Verordening (EU) 2024/2747 is geactiveerd.
```

### eu-machinery-directive-2006-42 p-25ca5e3d0b55080bdae4cabe (context by lk-265b2972-c840-4904-8b19-20c4f3e15792)

```text
Artikel 21 quinquies, lid 7, van deze richtlijn is echter zowel van toepassing tijdens de noodfase voor de interne markt als na het verstrijken of deactiveren ervan.
4.
De Commissie kan uitvoeringshandelingen vaststellen met betrekking tot de te nemen corrigerende of beperkende maatregelen, de te volgen procedures en de specifieke etiketterings- en traceerbaarheidsvoorschriften ten aanzien van machines die, overeenkomstig artikel 21 quinquies en artikel 21 sexies, in de handel zijn gebracht of in bedrijf zijn gesteld. Die uitvoeringshandelingen worden volgens de in artikel 22, lid 3, bedoelde onderzoeksprocedure vastgesteld.
```

### eu-machinery-directive-2006-42 p-2422a94787778f96309dc223 (context by lk-265b2972-c840-4904-8b19-20c4f3e15792)

```text
Artikel 21 quater
Prioritering van de conformiteitsbeoordeling van als crisisrelevante goederen aangemerkte machines
1.
Dit artikel is van toepassing op machines die zijn opgenomen in de in artikel 21 ter, lid 1, bedoelde uitvoeringshandeling en onderworpen zijn aan de in artikel 12 bedoelde conformiteitsbeoordelingsprocedures waarvoor de betrokkenheid van een aangemelde instantie vereist is.
2.
De aangemelde instanties stellen alles in het werk om alle aanvragen voor een conformiteitsbeoordeling van machines als bedoeld in lid 1 van dit artikel met voorrang te behandelen, ongeacht of die aanvragen voor of na de activering van de noodprocedures op grond van artikel 21 ter zijn ingediend.
3.
De prioritering van aanvragen voor een conformiteitsbeoordeling van machines op grond van lid 2 leidt niet tot onevenredige extra kosten voor de fabrikanten die die aanvragen hebben ingediend.
4.
De aangemelde instanties leveren redelijke inspanningen om hun testcapaciteit te vergroten voor de in lid 1 bedoelde machines in verband waarmee de aanmelding bij hen is gebeurd.
```

### eu-machinery-directive-2006-42 p-81ea19ccfca3ef74e62f5196 (cited by lk-265b2972-c840-4904-8b19-20c4f3e15792)

```text
Artikel 21 quinquies
Afwijking van de conformiteitsbeoordelingsprocedures die de betrokkenheid van een aangemelde instantie vereisen
1.
In afwijking van artikel 12 kan een lidstaat op grond van een naar behoren gemotiveerd verzoek van een marktdeelnemer toestemming verlenen voor het in de handel brengen of het in bedrijf stellen op het grondgebied van die lidstaat van specifieke machines die zijn opgenomen in de in artikel 21 ter, lid 1, bedoelde uitvoeringshandeling en waarvoor de in artikel 12 bedoelde conformiteitsbeoordelingsprocedures die de betrokkenheid van een aangemelde instantie vereisen, niet zijn uitgevoerd, maar waarvoor is aangetoond dat aan alle toepasselijke essentiële gezondheids- en veiligheidseisen van deze richtlijn is voldaan in overeenstemming met de in die vergunning bedoelde procedures.
2.
De lidstaat stelt de Commissie en de andere lidstaten onmiddellijk in kennis van een eventuele vergunning die is afgegeven overeenkomstig lid 1 van dit artikel. Mits de eisen in de vergunning garanderen dat wordt voldaan aan de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage I, stelt de Commissie onverwijld een uitvoeringshandeling vast waarbij de geldigheid van de door een lidstaat overeenkomstig lid 1 van dit artikel verleende vergunning tot het grondgebied van de hele Unie wordt uitgebreid, en bepaalt zij de voorwaarden waaronder de specifieke machines in de handel mogen worden gebracht of in bedrijf mogen worden gesteld. Bij het opstellen van de ontwerpuitvoeringshandeling kan de Commissie nationale markttoezichtautoriteiten verzoeken relevante informatie of opmerkingen te verstrekken over de technische beoordeling die als basis heeft gediend voor de in lid 1 van dit artikel bedoelde vergunning. Die uitvoeringshandeling wordt vastgesteld volgens de in artikel 22, lid 3, bedoelde onderzoeksprocedure.
Op de machines waarop de in de eerste alinea bedoelde uitbreiding van de geldigheid van toepassing is, wordt vermeld dat ze als „crisisrelevante goederen” in de handel worden gebracht of in bedrijf worden gesteld. In de in de eerste alinea bedoelde uitvoeringshandeling worden de inhoud en de presentatie van die informatie gespecificeerd. Die informatie en eventuele etikettering zijn duidelijk, verstaanbaar en begrijpelijk en worden, indien relevant, verwoord in een door de betrokken lidstaat bepaalde taal die de consumenten en andere eindgebruikers gemakkelijk kunnen begrijpen.
3.
Om naar behoren gemotiveerde dwingende redenen van urgentie die verband houden met de noodzaak om de gezondheid en veiligheid van personen te beschermen, stelt de Commissie volgens de in artikel 22, lid 4, bedoelde procedure onmiddellijk toepasselijke uitvoeringshandelingen vast.
4.
Zolang een in lid 2 of 3 bedoelde uitvoeringshandeling niet is vastgesteld, is de door een bevoegde nationale autoriteit in één lidstaat verleende vergunning alleen geldig op het grondgebied van die lidstaat en op het grondgebied van alle andere lidstaten waarvan de bevoegde nationale autoriteiten de geldigheid van die vergunning hebben erkend vóór de vaststelling van een dergelijke uitvoeringshandeling. De lidstaten stellen de Commissie en de andere lidstaten in kennis van elk besluit waarbij de geldigheid van die vergunning wordt erkend.
5.
Fabrikanten van machines waarop de in lid 1 bedoelde vergunningsprocedure van toepassing is, verklaren op eigen verantwoordelijkheid dat de machines in kwestie voldoen aan alle toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage I en zijn verantwoordelijk voor de naleving van alle door de bevoegde nationale autoriteit aangegeven conformiteitsbeoordelingsprocedures.
6.
In elke op grond van lid 1 afgegeven vergunning worden de voorwaarden en eisen vermeld waaronder de machines in de handel mogen worden gebracht of in bedrijf mogen worden gesteld. Dergelijke vergunningen bevatten ten minste het volgende:
a)
een beschrijving van de procedures waarmee met succes is aangetoond dat aan de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage I bij deze richtlijn is voldaan;
b)
eventuele specifieke eisen met betrekking tot de traceerbaarheid van de machines in kwestie;
c)
```

### eu-machinery-directive-2006-42 p-e4a803bdc0a3ba67567fef3e (context by lk-265b2972-c840-4904-8b19-20c4f3e15792)

```text
een einddatum van de geldigheid van de vergunning, die niet later mag vallen dan de laatste dag van de periode waarvoor de noodfase voor de interne markt is geactiveerd in overeenstemming met artikel 18 van Verordening (EU) 2024/2747;
d)
eventuele specifieke eisen met betrekking tot de noodzaak om een permanente conformiteitsbeoordeling van de machines in kwestie te waarborgen;
e)
maatregelen die na het verstrijken of deactiveren van de noodfase voor de interne markt moeten worden genomen met betrekking tot de machines in kwestie die in de handel zijn gebracht of in bedrijf zijn gesteld.
7.
In afwijking van de artikelen 6 en 16 worden machines waarvoor overeenkomstig lid 1 van dit artikel een vergunning is verleend, niet voorzien van een CE-markering en is artikel 6 daarop niet van toepassing.
8.
De markttoezichtautoriteiten van een lidstaat waar een vergunning op grond van de leden 1, 2 en 4 van dit artikel geldig is, hebben het recht om met betrekking tot dergelijke machines op nationaal niveau alle corrigerende en beperkende maatregelen te nemen waarin uit hoofde van Verordening (EU) 2019/1020 van het Europees Parlement en de Raad ( 7 ) en deze richtlijn is voorzien. Zij stellen de Commissie en de markttoezichtautoriteiten van alle andere lidstaten onmiddellijk van die maatregelen in kennis.
9.
Het gebruik van de in de leden 1 tot en met 4 van dit artikel beschreven vergunningsprocedure laat de toepassing van de relevante conformiteitsbeoordelingsprocedures van artikel 12 op het grondgebied van de betrokken lidstaat onverlet.
```

### eu-machinery-regulation-2023-1230 p-d6e27feaf97c585fc3c516e5 (context by lk-265b2972-c840-4904-8b19-20c4f3e15792)

```text
Artikel 4, leden 3 en 4
—
```

### eu-machinery-regulation-2023-1230 p-d5072c7a6acb91fca4925def (cited by lk-265b2972-c840-4904-8b19-20c4f3e15792)

```text
Artikel 5
Artikelen 10 en 11
```

### eu-machinery-regulation-2023-1230 p-f970889395a0d42e68706bbe (context by lk-265b2972-c840-4904-8b19-20c4f3e15792)

```text
Artikel 6
```

### eu-machinery-regulation-2023-1230 p-f918dfc73ca602fb10df4708 (context by lk-265b2972-c840-4904-8b19-20c4f3e15792)

```text
Artikel 25 ter
Prioritering van de conformiteitsbeoordeling van als crisisrelevante goederen aangemerkte machines en verwante producten
1.
Dit artikel is van toepassing op alle soorten machines en verwante producten die zijn opgenomen in de in artikel 25 bis, lid 1, bedoelde uitvoeringshandeling en die onderworpen zijn aan de in artikel 25 bedoelde conformiteitsbeoordelingsprocedures waarvoor de betrokkenheid van een aangemelde instantie vereist is.
2.
De aangemelde instanties stellen alles in het werk om alle aanvragen voor conformiteitsbeoordeling van machines en verwante producten als bedoeld in lid 1 van dit artikel met voorrang te behandelen, ongeacht of die aanvragen voor of na de activering van de noodprocedures op grond van artikel 25 bis zijn ingediend.
3.
De prioritering van aanvragen voor een conformiteitsbeoordeling van machines en verwante producten op grond van lid 2 leidt niet tot onevenredige extra kosten voor de fabrikanten die die aanvragen hebben ingediend.
4.
De aangemelde instanties leveren redelijke inspanningen om hun testcapaciteit te vergroten voor de in lid 1 bedoelde machines en verwante producten in verband waarmee de aanmelding bij hen is gebeurd.
```

### eu-machinery-regulation-2023-1230 p-c6eb612e62971498c4bd4cbf (cited by lk-265b2972-c840-4904-8b19-20c4f3e15792)

```text
Artikel 25 quater
Afwijking van de conformiteitsbeoordelingsprocedures die de betrokkenheid van een aangemelde instantie vereisen
1.
In afwijking van artikel 25 kan een lidstaat op grond van een naar behoren gemotiveerd verzoek van een marktdeelnemer toestemming verlenen voor het in de handel brengen of het in bedrijf stellen op het grondgebied van die lidstaat van specifieke machines of verwante producten die zijn opgenomen in de in artikel 25 bis, lid 1, bedoelde uitvoeringshandeling en waarvoor de in artikel 25 bedoelde conformiteitsbeoordelingsprocedures die de betrokkenheid van een aangemelde instantie vereisen, niet zijn uitgevoerd, maar waarvoor is aangetoond dat aan alle toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III is voldaan in overeenstemming met de in die vergunning bedoelde procedures.
2.
De lidstaat stelt de Commissie en de andere lidstaten onmiddellijk in kennis van een eventuele vergunning die is afgegeven overeenkomstig lid 1 van dit artikel. Mits de eisen in de vergunning garanderen dat wordt voldaan aan de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III, stelt de Commissie onverwijld een uitvoeringshandeling vast waarbij de geldigheid van de door een lidstaat overeenkomstig lid 1 van dit artikel verleende vergunning gedurende een beperkte periode tot het grondgebied van de hele Unie wordt uitgebreid, en bepaalt zij de voorwaarden waaronder de specifieke machine of verwante producten in de handel mogen worden gebracht of in bedrijf mogen worden gesteld. Bij het opstellen van de ontwerpuitvoeringshandeling kan de Commissie nationale markttoezichtautoriteiten verzoeken relevante informatie of opmerkingen te verstrekken over de technische beoordeling die als basis heeft gediend voor de in lid 1 van dit artikel bedoelde vergunning. Die uitvoeringshandeling wordt vastgesteld volgens de in artikel 48, lid 3, bedoelde onderzoeksprocedure.
Op de machines of verwante producten waarop de in de eerste alinea bedoelde uitbreiding van de geldigheid van toepassing is, wordt vermeld dat zij als “crisisrelevante goederen” in de handel worden gebracht of in bedrijf worden gesteld. In de in de eerste alinea bedoelde uitvoeringshandeling worden de inhoud en de presentatie van die informatie gespecificeerd. Die informatie en eventuele etikettering zijn duidelijk, verstaanbaar en begrijpelijk en worden, indien relevant, verwoord in een door de betrokken lidstaat bepaalde taal die de consumenten en andere eindgebruikers gemakkelijk kunnen begrijpen.
3.
Om naar behoren gemotiveerde dwingende redenen van urgentie die verband houden met de noodzaak om de gezondheid en veiligheid van personen te beschermen, stelt de Commissie volgens de in artikel 48, lid 4, bedoelde procedure onmiddellijk toepasselijke uitvoeringshandelingen vast.
4.
Zolang een in lid 2 of lid 3 bedoelde uitvoeringshandeling niet is vastgesteld, is de door een bevoegde nationale autoriteit in één lidstaat verleende vergunning alleen geldig op het grondgebied van die lidstaat en op het grondgebied van alle andere lidstaten waarvan de bevoegde nationale autoriteiten de geldigheid van die vergunning hebben erkend vóór de vaststelling van een dergelijke uitvoeringshandeling. De lidstaten stellen de Commissie en de andere lidstaten in kennis van elk besluit waarbij de geldigheid van die vergunning wordt erkend.
5.
Fabrikanten van machines of van verwante producten waarop de in lid 1 bedoelde vergunningsprocedure van toepassing is, verklaren op eigen verantwoordelijkheid dat de machines of verwante producten in kwestie voldoen aan alle toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III en zijn verantwoordelijk voor de naleving van alle door de bevoegde nationale autoriteit aangegeven conformiteitsbeoordelingsprocedures.
6.
In elke op grond van lid 1 afgegeven vergunning worden de voorwaarden en eisen vermeld waaronder de machines of verwante producten in de handel mogen worden gebracht of in bedrijf mogen worden gesteld. Dergelijke vergunningen bevatten ten minste het volgende:
a)
een beschrijving van de procedures waarmee met succes is aangetoond dat aan de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III bij deze verordening is voldaan;
b)
eventuele specifieke eisen met betrekking tot de traceerbaarheid van de machine en het verwante product in kwestie;
c)
```

### eu-machinery-regulation-2023-1230 p-7f2386768b3b0e08a11cdd0e (context by lk-265b2972-c840-4904-8b19-20c4f3e15792)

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

### eu-machinery-directive-2006-42 p-17ee87b7c08941e625916232 (cited by lk-265b2972-c840-4904-8b19-20c4f3e15792)

```text
02006L0042 — NL — 30.05.2026 — 006.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
RICHTLIJN 2006/42/EG VAN HET EUROPEES PARLEMENT EN DE RAAD
van 17 mei 2006
betreffende machines en tot wijziging van Richtlijn 95/16/EG (herschikking)
(Voor de EER relevante tekst)
(PB L 157 van 9.6.2006, blz. 24)
Gewijzigd bij:
Publicatieblad
nr.
blz.
datum
►M1
VERORDENING (EG) Nr. 596/2009 VAN HET EUROPEES PARLEMENT EN DE RAAD van 18 juni 2009
L 188
14
18.7.2009
►M2
RICHTLIJN 2009/127/EG VAN HET EUROPEES PARLEMENT EN DE RAAD van 21 oktober 2009
```

### eu-machinery-directive-2006-42 p-bf931c351657fab9e6221589 (cited by lk-265b2972-c840-4904-8b19-20c4f3e15792)

```text
L 310
29
25.11.2009
►M3
VERORDENING (EU) Nr. 167/2013 VAN HET EUROPEES PARLEMENT EN DE RAAD van 5 februari 2013
L 60
1
2.3.2013
►M4
RICHTLIJN 2014/33/EU VAN HET EUROPEES PARLEMENT EN DE RAAD van 26 februari 2014
L 96
251
29.3.2014
►M5
VERORDENING (EU) 2019/1243 VAN HET EUROPEES PARLEMENT EN DE RAAD van 20 juni 2019
L 198
241
25.7.2019
►M6
RICHTLIJN (EU) 2024/2749 VAN HET EUROPEES PARLEMENT EN DE RAAD van 9 oktober 2024
```

### eu-machinery-directive-2006-42 p-dfc80625046962c41dee26b0 (context by lk-265b2972-c840-4904-8b19-20c4f3e15792)

```text
L 2749
1
8.11.2024
Gerectificeerd bij:
►C1
Rectificatie, PB L 076, 16.3.2007, blz. 35 (2006/42/EG)
▼B
RICHTLIJN 2006/42/EG VAN HET EUROPEES PARLEMENT EN DE RAAD
van 17 mei 2006
betreffende machines en tot wijziging van Richtlijn 95/16/EG (herschikking)
(Voor de EER relevante tekst)
```

### eu-machinery-directive-2006-42 p-20520b6d24ae42a35cadf1e0 (context by lk-2b19df80-e16a-4db8-9ac3-d0a3b7c1000a)

```text
de parameters van de machine mogen niet op een ongecontroleerde wijze veranderen wanneer dit gevaarlijke situaties kan doen ontstaan;
—
het stopzetten van de machine mag niet worden verhinderd indien de opdracht tot stopzetten reeds is gegeven;
—
geen enkel bewegend deel van de machine of geen enkel door de machine vastgehouden stuk mag vallen of worden uitgeworpen;
—
het automatisch of manueel stopzetten van enig bewegend deel mag niet worden gehinderd;
—
de beschermende inrichtingen moeten volkomen functioneel blijven dan wel een opdracht tot stopzetting geven.
1.3. MAATREGELEN TER BEVEILIGING TEGEN MECHANISCHE GEVAREN
1.3.1. Risico van verlies van stabiliteit
De machine, haar onderdelen en toebehoren moeten voldoende stabiliteit bezitten opdat kantelen, omvallen of onbeheerste verplaatsingen worden vermeden tijdens het vervoeren, monteren, demonteren en elke andere handeling waarbij de machine betrokken is.
Als de vorm van de machine zelf of de bedoelde installatie, onvoldoende stabiliteit bieden, moeten passende verankeringsmiddelen worden ingebouwd, die in de gebruiksaanwijzing moeten zijn aangegeven.
1.3.2. Risico van breuken tijdens het gebruik
De verschillende delen van de machine en hun verbindingen moeten bestand zijn tegen de belastingen waaraan zij tijdens het gebruik worden blootgesteld.
De duurzaamheid van de gebruikte materialen moet toereikend zijn voor het soort gebruiksomgeving, dat verwacht wordt door de fabrikant of diens gemachtigde, inzonderheid wat betreft de verschijnselen moeheid, veroudering, corrosie en (af)slijting.
In de gebruiksaanwijzing moeten de aard en de frequentie worden vermeld van het onderhoud en de inspecties die om veiligheidsredenen noodzakelijk zijn. Zo nodig dient te worden aangegeven welke onderdelen aan slijtage onderhevig zijn, en welke de criteria voor vervanging zijn.
Indien ondanks de getroffen voorzorgsmaatregelen gevaar voor scheuring of verwering van betreffende onderdelen blijft bestaan, moeten de betreffende delen zodanig worden aangebracht, gepositioneerd en/of beschermd dat brokstukken worden ingekapseld en gevaarlijke situaties worden vermeden.
Zowel stijve als flexibele leidingen voor fluïda, in het bijzonder hogedrukleidingen, moeten bestand zijn tegen de bedoelde interne en externe spanningen waaraan zij normaal worden blootgesteld; zij moeten stevig zijn bevestigd en/of afgeschermd om er zeker van te zijn dat geen risico door het scheuren wordt gevormd.
Bij automatische toevoer van het te bewerken materiaal naar het gereedschap moet aan de volgende voorwaarden worden voldaan om risico's voor personen te vermijden:
```

### eu-machinery-directive-2006-42 p-16a28afd3f696c8d86e21d8f (cited by lk-2b19df80-e16a-4db8-9ac3-d0a3b7c1000a)

```text
—
wanneer het werktuig in contact raakt met het gereedschap moet het laatstgenoemde zijn normale gebruiksomstandigheden hebben bereikt;
—
wanneer het gereedschap (al dan niet opzettelijk) in werking wordt gesteld en/of stopgezet, moet de aanvoerbeweging en de beweging van het gereedschap gecoördineerd zijn.
1.3.3. Risico's in verband met vallende of uitgeworpen voorwerpen
Er moeten voorzorgsmaatregelen worden genomen om risico's in verband met vallende of uitgeworpen voorwerpen te voorkomen.
1.3.4. Risico's in verband met oppervlakken, scherpe kanten, hoeken
Bereikbare machineonderdelen mogen, voorzover dat in verband met hun functie toegelaten is, geen scherpe kanten en hoeken of ruwe oppervlakken vertonen die gemakkelijk verwondingen kunnen veroorzaken.
1.3.5. Risico's in verband met gecombineerde machines
Wanneer een machine is bedoeld om een aantal verschillende bewerkingen te verrichten, waarbij het werkstuk na iedere bewerking met de hand wordt verwijderd (gecombineerde machine), moet zij zodanig zijn ontworpen en gebouwd dat het mogelijk is ieder deel afzonderlijk te gebruiken zonder dat de overige machinedelen voor de blootgestelde persoon een risico inhouden.
Met het oog hierop moet ieder deel, dat niet volledig is afgeschermd, afzonderlijk in werking gesteld of gestopt kunnen worden.
1.3.6. Risico's in verband met de verschillende bedrijfsomstandigheden
Bij bewerkingen in verschillende gebruiksomstandigheden, moet de machine zodanig zijn ontworpen en gebouwd dat deze gebruiksomstandigheden veilig en betrouwbaar kunnen worden gekozen en ingesteld.
1.3.7. Risico's in verband met de bewegende delen
De bewegende delen van de machine moeten zodanig zijn ontworpen en gebouwd dat wat betreft risico voor aanraking waardoor zich ongelukken zouden kunnen voordoen, wordt voorkomen, of, wanneer risico's blijven bestaan, voorzien zijn van afschermingen of beveiligingsinrichtingen.
Alle nodige maatregelen moeten worden genomen om het onverwacht blokkeren van bewegende delen die bij het werk zijn betrokken, te verhinderen. Wanneer ondanks deze voorzorgsmaatregelen het waarschijnlijk is dat een blokkering kan optreden, moet waar nodig worden gezorgd dat deze blokkering met de nodige specifieke beschermingsmiddelen en gereedschappen zonder gevaar kan worden verholpen.
Deze specifieke beschermingsmiddelen moeten in de gebruiksaanwijzing en, indien mogelijk, op de machine zelf worden vermeld, met een beschrijving van het gebruik ervan.
1.3.8. Keuze van de beveiliging tegen risico's in verband met bewegende delen
Afschermingen of beveiligingsinrichtingen ontworpen om te beschermen tegen risico's veroorzaakt door bewegende delen, moeten worden gekozen op grond van de aard van het risico. De volgende richtsnoeren moeten als hulp worden gehanteerd om de keuze te maken.
1.3.8.1. Bewegende overbrengingsorganen
```

### eu-machinery-directive-2006-42 p-4c0a365b109f5faf60889055 (context by lk-2b19df80-e16a-4db8-9ac3-d0a3b7c1000a)

```text
Afschermingen ontworpen ter beveiliging van personen tegen de gevaren die worden veroorzaakt door bewegende overbrengingsorganen, moeten:
—
hetzij vaste afschermingen zijn als bedoeld in punt 1.4.2.1,
—
hetzij beweegbare afschermingen met blokkeervoorziening als bedoeld in punt 1.4.2.2.
Als frequente toegang te verwachten is, zouden beweegbare afschermingen met blokkeervoorziening moeten worden gebruikt.
1.3.8.2. Bewegende delen die voor de bewerking dienen
Afschermingen of beveiligingsinrichtingen ter beveiliging van personen tegen gevaren veroorzaakt door bewegende delen die voor de bewerking dienen, moeten:
—
hetzij vaste afschermingen zijn als bedoeld in punt 1.4.2.1,
—
hetzij beweegbare afschermingen met blokkeervoorziening zijn als bedoeld in punt 1.4.2.2,
—
hetzij beveiligingsinrichtingen zijn als bedoeld in punt 1.4.3,
—
hetzij een combinatie zijn van bovenstaande elementen.
Wanneer echter bepaalde bewegende delen die dienen voor de uitvoering van de werkzaamheden, niet volledig onbereikbaar kunnen worden gemaakt wanneer zij in werking zijn, wegens handelingen die het ingrijpen van de bediener noodzakelijk maken, moeten deze delen worden voorzien van:
—
vaste schermen of beweegbare afschermingen met blokkeervoorziening, waardoor de toegang tot de niet bij het werk gebruikte delen onmogelijk wordt, en
—
```

### eu-machinery-regulation-2023-1230 p-dc53fb9d1039870063b36657 (context by lk-2b19df80-e16a-4db8-9ac3-d0a3b7c1000a)

```text
de automatische of handmatige stopzetting van bewegende delen mag niet worden belemmerd;
f)
de beveiligingsinrichtingen moeten volkomen functioneel blijven of een stopopdracht geven.
1.3. Maatregelen ter beveiliging tegen mechanische risico’s
1.3.1. Risico op verlies van stabiliteit
Machines en verwante producten en onderdelen en toebehoren ervan moeten voldoende stabiel zijn opdat kantelen, omvallen of niet-gecontroleerde bewegingen worden vermeden tijdens het vervoer, de montage, de ontmanteling en elke andere handeling waarbij de machines of verwante producten betrokken zijn.
Als de vorm van de machines of verwante producten zelf of de beoogde installatie daarvan onvoldoende stabiliteit biedt, moeten passende verankeringsmiddelen worden ingebouwd, die in de gebruiksaanwijzing moeten worden vermeld.
1.3.2. Risico op breuken tijdens het gebruik
De verschillende onderdelen van machines en verwante producten en hun verbindingen moeten bestand zijn tegen de belasting waaraan zij tijdens het gebruik worden blootgesteld.
De duurzaamheid van de gebruikte materialen moet toereikend zijn voor de gebruiksomgeving waarvoor de fabrikant de machine of het verwante product heeft bestemd, met name wat betreft moeheids-, verouderings-, corrosie- en slijtageverschijnselen.
In de gebruiksaanwijzing moeten de aard en frequentie worden vermeld van het onderhoud en de inspecties die om veiligheidsredenen vereist zijn. In voorkomend geval moet worden aangegeven welke onderdelen aan slijtage onderhevig zijn en welke criteria gehanteerd worden voor vervanging.
Indien ondanks de getroffen maatregelen een risico op scheuring of afbrokkeling blijft bestaan, moeten de betreffende onderdelen zodanig worden aangebracht, gepositioneerd of beschermd dat brokstukken worden ingekapseld en gevaarlijke situaties worden voorkomen.
Zowel stijve als flexibele leidingen voor fluïda, en met name hogedrukleidingen, moeten bestand zijn tegen de beoogde interne en externe druk; zij moeten stevig zijn bevestigd of afgeschermd om ervoor te zorgen dat scheuring geen risico’s met zich meebrengt.
Bij automatische toevoer van het te bewerken materiaal naar het gereedschap moet aan de volgende voorwaarden worden voldaan om risico’s voor personen uit de weg te gaan:
a)
wanneer het stuk met het gereedschap in aanraking komt, moet het gereedschap zijn normale bedrijfsomstandigheden hebben bereikt;
b)
wanneer het gereedschap (al dan niet opzettelijk) in werking wordt gesteld en/of wordt stopgezet, moeten de toevoerbeweging en de beweging van het gereedschap gelijklopen.
1.3.3. Risico’s in verband met vallende of uitgeworpen voorwerpen
Er moeten voorzorgsmaatregelen worden getroffen om risico’s in verband met vallende of uitgeworpen voorwerpen te voorkomen.
```

### eu-machinery-regulation-2023-1230 p-568d707fac43f00eb3ea2fca (cited by lk-2b19df80-e16a-4db8-9ac3-d0a3b7c1000a)

```text
1.3.4. Risico’s in verband met oppervlakken, randen en hoeken
Bereikbare onderdelen van machines of verwante producten mogen, voor zover hun functie dit toelaat, geen scherpe randen of hoeken of ruwe oppervlakken hebben die gemakkelijk verwondingen kunnen veroorzaken.
1.3.5. Risico’s in verband met gecombineerde machines en verwante producten
Indien machines of verwante producten bedoeld zijn om verschillende bewerkingen te verrichten waarbij het stuk na iedere bewerking handmatig wordt verwijderd (gecombineerde machine of gecombineerd verwant product), moeten de machines of verwante producten zodanig zijn ontworpen en gebouwd dat het mogelijk is ieder element afzonderlijk te gebruiken zonder dat de overige elementen voor de blootgestelde persoon een risico met zich mee brengen.
Hiertoe moet ieder element dat niet volledig is afgeschermd, afzonderlijk in werking gesteld of gestopt kunnen worden.
1.3.6. Risico’s in verband met verschillende bedrijfsomstandigheden
Machines en verwante producten die bedoeld zijn om in verschillende omstandigheden te worden gebruikt, moeten zodanig zijn ontworpen en gebouwd dat deze gebruiksomstandigheden op veilige en betrouwbare wijze kunnen worden gekozen en ingesteld.
1.3.7. Risico’s in verband met bewegende delen
De bewegende delen van machines en verwante producten moeten zijn ontworpen en gebouwd om een risico op aanraking waardoor zich ongelukken zouden kunnen voordoen, te voorkomen, of moeten, wanneer risico’s blijven bestaan, voorzien zijn van afschermingen of beveiligingsinrichtingen.
Alle nodige maatregelen moeten worden genomen om onverwachte blokkering van bewegende delen te voorkomen. Wanneer ondanks deze voorzorgsmaatregelen een grote kans bestaat dat een blokkering optreedt, moet er waar nodig voor worden gezorgd dat deze blokkering zonder gevaar kan worden verholpen met behulp van de nodige specifieke beveiligingsinrichtingen en gereedschappen.
Deze specifieke beveiligingsinrichtingen moeten in de gebruiksaanwijzing en, indien mogelijk, op de machine of het verwante product zelf worden vermeld, met een beschrijving van de manier waarop ze moeten worden gebruikt.
De voorkoming van een risico op aanraking die tot gevaarlijke situaties kan leiden en de psychische belasting die door het gebruik van de machine of het verwante product kan ontstaan, moet worden afgestemd op:
a)
het naast elkaar bestaan van mens en machine in een gedeelde ruimte zonder rechtstreekse samenwerking;
b)
de interactie tussen mens en machine.
1.3.8. Keuze van beveiliging tegen risico’s in verband met bewegende delen
Afschermingen of beveiligingsinrichtingen die dienen ter bescherming tegen risico’s in verband met bewegende delen, moeten op basis van het soort risico worden gekozen. De volgende richtsnoeren moeten helpen bij het maken van deze keuze.
1.3.8.1. Risico’s in verband met bewegende overbrengingsorganen
Afschermingen die dienen ter bescherming van personen tegen gevaren in verband met bewegende overbrengingsorganen, moeten:
```

### eu-machinery-regulation-2023-1230 p-f30b86420c322dc46e54e22c (context by lk-2b19df80-e16a-4db8-9ac3-d0a3b7c1000a)

```text
a)
vaste afschermingen zijn als bedoeld in punt 1.4.2.1; of
b)
beweegbare afschermingen met vergrendeling zijn als bedoeld in punt 1.4.2.2.
Als frequente toegang te verwachten is, moeten beweegbare afschermingen met vergrendeling worden gebruikt.
1.3.8.2. Bewegende delen voor bewerking
Afschermingen of beveiligingsinrichtingen die dienen ter bescherming van personen tegen gevaren in verband met bewegende delen voor bewerking, moeten:
a)
vaste afschermingen zijn als bedoeld in punt 1.4.2.1; of
b)
beweegbare afschermingen met vergrendeling zijn als bedoeld in punt 1.4.2.2; of
c)
beveiligingsinrichtingen zijn als bedoeld in punt 1.4.3; of
d)
een combinatie zijn van bovenstaande elementen.
Indien bepaalde bewegende delen voor bewerking echter niet volledig onbereikbaar kunnen worden gemaakt wanneer zij in werking zijn omdat een handeling van de bediener vereist is, moeten deze delen worden voorzien van:
a)
vaste afschermingen of beweegbare afschermingen met vergrendeling die de niet bij de werkzaamheden gebruikte delen onbereikbaar maken; en
b)
instelbare afschermingen als bedoeld in punt 1.4.2.3 die de toegang beperken tot de bij de werkzaamheden gebruikte bewegende delen die bereikbaar moeten zijn.
```

