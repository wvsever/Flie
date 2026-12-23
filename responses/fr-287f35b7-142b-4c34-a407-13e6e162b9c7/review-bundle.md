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
  "seconds": 10.7,
  "detail": "run by the remote factory executor at 84f03d59ccb6235d9b52f3d41c6c0dccec2cd2f0"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.6,
  "detail": "run by the remote factory executor at 84f03d59ccb6235d9b52f3d41c6c0dccec2cd2f0"
 }
]
```

## lk-0759ebc5-0d68-498e-bcb7-0221d7de1144

- inputSha256: `4e50e367bf67ac7332fe2c0c7b9668381794412953a816bd253d4f0f84383ff4`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-4a5f43c6d8d146dc04d6abe7 (context), eu-construction-products-regulation-2024-3110/p-7b6fac3248b1310607b1d59e (cited), eu-construction-products-regulation-2024-3110/p-1124c7816862a4b1c03d93b1 (context), eu-construction-products-regulation-2024-3110/p-7722e71ec22463df2ae39136 (context), eu-construction-products-regulation-2024-3110/p-03b40845f39c9fa6a288216c (cited), eu-construction-products-regulation-2024-3110/p-5067b230d2c4acb54322596e (context), eu-construction-products-regulation-2024-3110/p-9f2e520caaf4f4752866a3d3 (context), eu-construction-products-regulation-2024-3110/p-32ffde030c717707203b6f99 (cited), eu-construction-products-regulation-2024-3110/p-bdda08d5f4ea468f5408a29f (context), eu-construction-products-regulation-2024-3110/p-218c780402d675e28306fef8 (context), eu-construction-products-regulation-2024-3110/p-d27db463c9c43826ba194f26 (cited), eu-construction-products-regulation-2024-3110/p-7f6ff00a4480a3f58230b268 (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (context), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0759ebc5-0d68-498e-bcb7-0221d7de1144","kind":"deadline","title":"CPR Article 22(7): the manufacturer must make a digital product passport available within 18 months after the Article 75(1) delegated act enters into force","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7b6fac3248b1310607b1d59e","quote":"7. Uiterlijk 18 maanden na de datum van inwerkingtreding van de in artikel 75, lid 1, bedoelde gedelegeerde handeling stelt de fabrikant een in artikel 76 bedoeld digitaal productpaspoort beschikbaar via het in artikel 75 bedoelde systeem voor een digitaal productpaspoort voor de bouw, verbonden met een gegevensdrager zoals bedoeld in artikel 18, lid 2, punt g)."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-03b40845f39c9fa6a288216c","quote":"De verplichtingen van marktdeelnemers uit hoofde van dit hoofdstuk zijn alleen van toepassing op producten die onder een geharmoniseerde technische specificatie vallen of op producten die op basis van een Europese technische beoordeling een CE-markering hebben gekregen."},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-32ffde030c717707203b6f99","quote":"4. Producten waarvoor de vrijstelling van artikel 14 geldt, zijn eveneens vrijgesteld van de verplichting om een digitaal productpaspoort aan te bieden."},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d27db463c9c43826ba194f26","quote":"In afwijking van artikel 13, lid 1, mag een fabrikant besluiten de toepasselijke beoordeling en verificatie van de conformiteit van het product met de toepasselijke productvereisten niet te ondergaan en een prestatie- en conformiteitsverklaring niet op te stellen wanneer een van de volgende situaties van toepassing is:\na)\nhet product is afzonderlijk of als maatwerk vervaardigd en voldoet aan alle volgende voorwaarden:\ni)\nhet is vervaardigd in een niet-seriematig productieproces;\nii)\nhet is geproduceerd in verband met een specifieke bestelling;\niii)\nhet is in één enkel geïdentificeerd bouwwerk geïnstalleerd door een fabrikant die ook verantwoordelijk is voor de veilige verwerking van het product in het bouwwerk, en\niv)\nhet voldoet aan de toepasselijke nationale regels en het staat onder het toezicht van diegenen die uit hoofde van die regels als verantwoordelijken voor de veilige uitvoering van de bouwwerken zijn aangewezen;\nb)\nhet product is vervaardigd op een uitsluitend voor monumentenzorg geschikte manier in een niet-seriematig productieproces voor de deugdelijke renovatie van bouwwerken die als onderdeel van een als waardevol aangemerkt gebied of vanwege hun bijzondere architecturale of historische waarde, officieel beschermd zijn, overeenkomstig de toepasselijke nationale regels."},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"De in de hoofdstukken I tot en met III vastgestelde vereisten en verplichtingen voor marktdeelnemers zijn alleen van toepassing op een bepaalde productfamilie of een bepaalde productcategorie binnen een dergelijke familie vanaf één jaar na de datum van vaststelling van een in artikel 5, lid 8, bedoelde uitvoeringshandeling die een geharmoniseerde norm verplicht stelt of een in artikel 6, lid 1, bedoelde uitvoeringshandeling die betrekking heeft op die productfamilie of -categorie, tenzij in de uitvoeringshandeling een latere toepassingsdatum is vastgesteld."},{"id":"e6","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Marktdeelnemers kunnen er niettemin voor kiezen die geharmoniseerde technische specificaties vanaf de inwerkingtreding ervan toe te passen door de procedure te volgen die tot een prestatie- en conformiteitsverklaring leidt."}],"actor":{"text":"Manufacturer.","evidenceIds":["e1"]},"action":{"text":"Must make a digital product passport as referred to in Article 76 available through the construction digital product passport system referred to in Article 75, connected to a data carrier as referred to in Article 18(2)(g).","evidenceIds":["e1"]},"conditions":[{"text":"The delegated act referred to in Article 75(1), which sets up the construction digital product passport system, has entered into force.","evidenceIds":["e1"]},{"text":"The product is covered by a harmonised technical specification, OR it has been CE-marked on the basis of a European technical assessment; either one is enough. The Chapter III duties of economic operators apply to no other products (Article 20(1)).","evidenceIds":["e2"]}],"exceptions":[{"text":"Products to which the Article 14 exemption applies are also exempt from the obligation to offer a digital product passport (Article 76(4)). Article 14 applies when the product is individually manufactured or custom-made and meets all of these conditions: made in a non-series production process, made for a specific order, installed in one single identified construction work by a manufacturer who is also responsible for the safe incorporation of the product into it, and compliant with the applicable national rules under the supervision of those designated as responsible for safe execution of the works; or it is made in a non-series process in a way suited exclusively to heritage conservation, for the proper renovation of officially protected construction works.","evidenceIds":["e3","e4"]}],"timing":[{"text":"No later than 18 months after the date of entry into force of the Article 75(1) delegated act.","evidenceIds":["e1"]},{"text":"Article 95(9): the requirements and obligations for economic operators in Chapters I to III apply to a product family, or to a product category within it, only from one year after the adoption of the implementing act under Article 5(8) (making a harmonised standard mandatory) or under Article 6(1) that covers that family or category, unless that act sets a later application date. Economic operators may choose to apply those harmonised technical specifications earlier, from their entry into force, by following the procedure that leads to a declaration of performance and conformity.","evidenceIds":["e5","e6"]}],"limitations":["Read in the archived Dutch text of Regulation (EU) 2024/3110 as published in the Official Journal; package rq-fe90abdb231098dfe13292eeb1992892. Corrigenda and amending acts are not archived, so later changes are not excluded. The English wording is a translation.","UNKNOWN: whether an Article 75(1) delegated act has been adopted and when it enters into force. None is archived, so no calendar deadline can be given.","The content of the passport (Articles 76 to 78) is not covered here.","UNKNOWN: the start date for any particular product family or category. No implementing act under Article 5(8) or 6(1) is archived. The general application date in Article 96 (8 January 2026) does not by itself start these duties for a product family. Products still placed on the market under Regulation (EU) No 305/2011 are outside this record. Article 95(9) names only the acts under Articles 5(8) and 6(1); how it applies to a product CE-marked solely on the basis of a European technical assessment is UNKNOWN. A construction company that only buys or installs products is not automatically an economic operator; its actual role must be established.","No executable rule. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im2): the Article 76(4) exemption, the Article 20(1) scope and the Article 95(9) timing were added with evidence, and the entry into force of the delegated act is now stated as the condition. Not yet independently reviewed."]}
```

## lk-13bb9a03-628c-4571-96ae-7a29c3788bd8

- inputSha256: `98a277f5acd1c2e73494364494815ad54eb274213671e6642baeaf0b6bb42776`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-4a5f43c6d8d146dc04d6abe7 (context), eu-construction-products-regulation-2024-3110/p-7b6fac3248b1310607b1d59e (cited), eu-construction-products-regulation-2024-3110/p-1124c7816862a4b1c03d93b1 (context), eu-construction-products-regulation-2024-3110/p-7722e71ec22463df2ae39136 (context), eu-construction-products-regulation-2024-3110/p-03b40845f39c9fa6a288216c (cited), eu-construction-products-regulation-2024-3110/p-5067b230d2c4acb54322596e (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (context), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-13bb9a03-628c-4571-96ae-7a29c3788bd8","kind":"obligation","title":"CPR Article 22(6): when making a product available on the market, the manufacturer must supply general product information, instructions for use and safety information in the required language","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7b6fac3248b1310607b1d59e","quote":"6. Bij het op de markt aanbieden van een product zorgt de fabrikant ervoor dat het vergezeld gaat van algemene productinformatie, gebruiksaanwijzingen en veiligheidsinformatie zoals bedoeld in bijlage IV in een door de betrokken lidstaat te bepalen taal of, bij ontstentenis daarvan, in een taal die de gebruikers gemakkelijk kunnen begrijpen."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-03b40845f39c9fa6a288216c","quote":"De verplichtingen van marktdeelnemers uit hoofde van dit hoofdstuk zijn alleen van toepassing op producten die onder een geharmoniseerde technische specificatie vallen of op producten die op basis van een Europese technische beoordeling een CE-markering hebben gekregen."},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"De in de hoofdstukken I tot en met III vastgestelde vereisten en verplichtingen voor marktdeelnemers zijn alleen van toepassing op een bepaalde productfamilie of een bepaalde productcategorie binnen een dergelijke familie vanaf één jaar na de datum van vaststelling van een in artikel 5, lid 8, bedoelde uitvoeringshandeling die een geharmoniseerde norm verplicht stelt of een in artikel 6, lid 1, bedoelde uitvoeringshandeling die betrekking heeft op die productfamilie of -categorie, tenzij in de uitvoeringshandeling een latere toepassingsdatum is vastgesteld."},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Marktdeelnemers kunnen er niettemin voor kiezen die geharmoniseerde technische specificaties vanaf de inwerkingtreding ervan toe te passen door de procedure te volgen die tot een prestatie- en conformiteitsverklaring leidt."}],"actor":{"text":"Manufacturer.","evidenceIds":["e1"]},"action":{"text":"Must ensure that the product is accompanied by general product information, instructions for use and safety information as referred to in Annex IV, in a language determined by the Member State concerned or, if that Member State has determined none, in a language that users can easily understand.","evidenceIds":["e1"]},"conditions":[{"text":"The product is covered by a harmonised technical specification, OR it has been CE-marked on the basis of a European technical assessment; either one is enough. The Chapter III duties of economic operators apply to no other products (Article 20(1)).","evidenceIds":["e2"]}],"timing":[{"text":"When making the product available on the market.","evidenceIds":["e1"]},{"text":"Article 95(9): the requirements and obligations for economic operators in Chapters I to III apply to a product family, or to a product category within it, only from one year after the adoption of the implementing act under Article 5(8) (making a harmonised standard mandatory) or under Article 6(1) that covers that family or category, unless that act sets a later application date. Economic operators may choose to apply those harmonised technical specifications earlier, from their entry into force, by following the procedure that leads to a declaration of performance and conformity.","evidenceIds":["e3","e4"]}],"limitations":["Read in the archived Dutch text of Regulation (EU) 2024/3110 as published in the Official Journal; package rq-fe90abdb231098dfe13292eeb1992892. Corrigenda and amending acts are not archived, so later changes are not excluded. The English wording is a translation.","The content required by Annex IV is not listed here. Which language Belgium or a Region has determined was not checked and is UNKNOWN.","Article 91(2) contains separate rules on giving this information electronically, through the digital product passport or, at the request of the end user, on paper.","UNKNOWN: the start date for any particular product family or category. No implementing act under Article 5(8) or 6(1) is archived. The general application date in Article 96 (8 January 2026) does not by itself start these duties for a product family. Products still placed on the market under Regulation (EU) No 305/2011 are outside this record. Article 95(9) names only the acts under Articles 5(8) and 6(1); how it applies to a product CE-marked solely on the basis of a European technical assessment is UNKNOWN. A construction company that only buys or installs products is not automatically an economic operator; its actual role must be established.","No executable rule. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im2): the language rule was moved from the conditions to the action, and the Article 20(1) scope and the Article 95(9) timing were added with evidence. Not yet independently reviewed."]}
```

## lk-3386ab91-d2ae-4a2a-a9db-5183ee4b6c66

- inputSha256: `8172262ada5a41399c6bad65fa2e878a59141f121ad63e31aa0395bfa9fbfccb`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-4a5f43c6d8d146dc04d6abe7 (context), eu-construction-products-regulation-2024-3110/p-7b6fac3248b1310607b1d59e (cited), eu-construction-products-regulation-2024-3110/p-1124c7816862a4b1c03d93b1 (context), eu-construction-products-regulation-2024-3110/p-7722e71ec22463df2ae39136 (context), eu-construction-products-regulation-2024-3110/p-03b40845f39c9fa6a288216c (cited), eu-construction-products-regulation-2024-3110/p-5067b230d2c4acb54322596e (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (context), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3386ab91-d2ae-4a2a-a9db-5183ee4b6c66","kind":"obligation","title":"CPR Article 22(8): where a delegated act so requires for a product family or category, the manufacturer must offer specific spare parts that are not generally available on the market","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7b6fac3248b1310607b1d59e","quote":"8. Om voor de beschikbaarheid te zorgen van reserveonderdelen die niet algemeen op de markt verkrijgbaar zijn, is de Commissie bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen teneinde deze verordening aan te vullen door voor bepaalde productfamilies en -categorieën fabrikanten de verplichting op te leggen specifieke reserveonderdelen die niet algemeen beschikbaar zijn voor de producten die zij in de handel brengen, op de markt aan te bieden."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7b6fac3248b1310607b1d59e","quote":"De verplichting die is vastgelegd in de in de eerste alinea van dit lid bedoelde gedelegeerde handelingen geldt voor een periode van tien jaar nadat het laatste product van het type in kwestie in de handel is gebracht, tenzij in de gedelegeerde handeling een andere periode is vastgesteld."},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7b6fac3248b1310607b1d59e","quote":"Fabrikanten op wie de in de eerste alinea vastgestelde verplichting van toepassing is, bieden de reserveonderdelen aan met een redelijk korte leveringsperiode, tegen een redelijke en niet-discriminerende prijs, en stellen het publiek daarvan in kennis."},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-03b40845f39c9fa6a288216c","quote":"De verplichtingen van marktdeelnemers uit hoofde van dit hoofdstuk zijn alleen van toepassing op producten die onder een geharmoniseerde technische specificatie vallen of op producten die op basis van een Europese technische beoordeling een CE-markering hebben gekregen."},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"De in de hoofdstukken I tot en met III vastgestelde vereisten en verplichtingen voor marktdeelnemers zijn alleen van toepassing op een bepaalde productfamilie of een bepaalde productcategorie binnen een dergelijke familie vanaf één jaar na de datum van vaststelling van een in artikel 5, lid 8, bedoelde uitvoeringshandeling die een geharmoniseerde norm verplicht stelt of een in artikel 6, lid 1, bedoelde uitvoeringshandeling die betrekking heeft op die productfamilie of -categorie, tenzij in de uitvoeringshandeling een latere toepassingsdatum is vastgesteld."},{"id":"e6","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Marktdeelnemers kunnen er niettemin voor kiezen die geharmoniseerde technische specificaties vanaf de inwerkingtreding ervan toe te passen door de procedure te volgen die tot een prestatie- en conformiteitsverklaring leidt."}],"actor":{"text":"Manufacturer on whom a delegated act under Article 22(8) imposes the obligation.","evidenceIds":["e1","e3"]},"action":{"text":"Must offer on the market the specific spare parts, not generally available, for the products it places on the market; must offer them within a reasonably short delivery period and at a reasonable and non-discriminatory price; and must inform the public of this.","evidenceIds":["e1","e3"]},"conditions":[{"text":"A delegated act adopted by the Commission under Articles 22(8) and 89 imposes the obligation for the product family or category concerned. Article 22(8) empowers the Commission; without such an act it imposes no spare-part duty.","evidenceIds":["e1"]},{"text":"The spare parts are specific spare parts that are not generally available on the market. Parts that can be obtained only through limited channels are not excluded by this wording.","evidenceIds":["e1"]},{"text":"The product is covered by a harmonised technical specification, OR it has been CE-marked on the basis of a European technical assessment; either one is enough. The Chapter III duties of economic operators apply to no other products (Article 20(1)).","evidenceIds":["e4"]}],"timing":[{"text":"For a period of ten years after the last product of the type concerned is placed on the market, unless the delegated act sets a different period.","evidenceIds":["e2"]},{"text":"Article 95(9): the requirements and obligations for economic operators in Chapters I to III apply to a product family, or to a product category within it, only from one year after the adoption of the implementing act under Article 5(8) (making a harmonised standard mandatory) or under Article 6(1) that covers that family or category, unless that act sets a later application date. Economic operators may choose to apply those harmonised technical specifications earlier, from their entry into force, by following the procedure that leads to a declaration of performance and conformity.","evidenceIds":["e5","e6"]}],"limitations":["Read in the archived Dutch text of Regulation (EU) 2024/3110 as published in the Official Journal; package rq-fe90abdb231098dfe13292eeb1992892. Corrigenda and amending acts are not archived, so later changes are not excluded. The English wording is a translation.","UNKNOWN: whether any delegated act under Article 22(8) has been adopted, for which families or categories and for which parts. None is archived.","UNKNOWN: the start date for any particular product family or category. No implementing act under Article 5(8) or 6(1) is archived. The general application date in Article 96 (8 January 2026) does not by itself start these duties for a product family. Products still placed on the market under Regulation (EU) No 305/2011 are outside this record. Article 95(9) names only the acts under Articles 5(8) and 6(1); how it applies to a product CE-marked solely on the basis of a European technical assessment is UNKNOWN. A construction company that only buys or installs products is not automatically an economic operator; its actual role must be established.","No executable rule. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im2): \"unavailable\" was corrected to \"not generally available on the market\", the ten years are stated as a period, and the Article 20(1) scope and the Article 95(9) timing were added with evidence. Not yet independently reviewed."]}
```

## lk-7745a3f9-2388-42fb-9c31-fbbd745b99db

- inputSha256: `bea36e8e1893544a84bf85401d7af5f3ab9437d1f4bd545b360c8b3ee96f30b8`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-7a3354b6acd775a90c590c84 (context), eu-construction-products-regulation-2024-3110/p-fc15bd1e9519519555fa95ef (cited), eu-construction-products-regulation-2024-3110/p-3eda4c6eea7433151e5a475c (context), eu-construction-products-regulation-2024-3110/p-7722e71ec22463df2ae39136 (context), eu-construction-products-regulation-2024-3110/p-03b40845f39c9fa6a288216c (cited), eu-construction-products-regulation-2024-3110/p-5067b230d2c4acb54322596e (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (context), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7745a3f9-2388-42fb-9c31-fbbd745b99db","kind":"prohibition","title":"CPR Article 24(1): importers may place on the market only products that comply with the Regulation","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-fc15bd1e9519519555fa95ef","quote":"Importeurs mogen alleen producten in de handel brengen die aan de voorschriften van deze verordening voldoen."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-03b40845f39c9fa6a288216c","quote":"De verplichtingen van marktdeelnemers uit hoofde van dit hoofdstuk zijn alleen van toepassing op producten die onder een geharmoniseerde technische specificatie vallen of op producten die op basis van een Europese technische beoordeling een CE-markering hebben gekregen."},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"De in de hoofdstukken I tot en met III vastgestelde vereisten en verplichtingen voor marktdeelnemers zijn alleen van toepassing op een bepaalde productfamilie of een bepaalde productcategorie binnen een dergelijke familie vanaf één jaar na de datum van vaststelling van een in artikel 5, lid 8, bedoelde uitvoeringshandeling die een geharmoniseerde norm verplicht stelt of een in artikel 6, lid 1, bedoelde uitvoeringshandeling die betrekking heeft op die productfamilie of -categorie, tenzij in de uitvoeringshandeling een latere toepassingsdatum is vastgesteld."},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Marktdeelnemers kunnen er niettemin voor kiezen die geharmoniseerde technische specificaties vanaf de inwerkingtreding ervan toe te passen door de procedure te volgen die tot een prestatie- en conformiteitsverklaring leidt."}],"actor":{"text":"Importer.","evidenceIds":["e1"]},"action":{"text":"Must not place a product on the market unless it complies with the requirements of the Regulation.","evidenceIds":["e1"]},"conditions":[{"text":"The product is covered by a harmonised technical specification, OR it has been CE-marked on the basis of a European technical assessment; either one is enough. The Chapter III duties of economic operators apply to no other products (Article 20(1)).","evidenceIds":["e2"]}],"timing":[{"text":"At the time of placing the product on the market.","evidenceIds":["e1"]},{"text":"Article 95(9): the requirements and obligations for economic operators in Chapters I to III apply to a product family, or to a product category within it, only from one year after the adoption of the implementing act under Article 5(8) (making a harmonised standard mandatory) or under Article 6(1) that covers that family or category, unless that act sets a later application date. Economic operators may choose to apply those harmonised technical specifications earlier, from their entry into force, by following the procedure that leads to a declaration of performance and conformity.","evidenceIds":["e3","e4"]}],"limitations":["Read in the archived Dutch text of Regulation (EU) 2024/3110 as published in the Official Journal; package rq-fe90abdb231098dfe13292eeb1992892. Corrigenda and amending acts are not archived, so later changes are not excluded. The English wording is a translation.","Covers Article 24(1) only. Not covered: the checks before placing on the market (paragraphs 2 and 3), storage and transport (4), the stop on suspected non-conformity (5), identification of the importer (6), complaints (7), corrective measures and risk notification (8), and the distributor duties of importers that sell to end users (9).","Article 3(34) defines importer by reference to Regulation (EU) 2019/1020, which is not archived.","UNKNOWN: the start date for any particular product family or category. No implementing act under Article 5(8) or 6(1) is archived. The general application date in Article 96 (8 January 2026) does not by itself start these duties for a product family. Products still placed on the market under Regulation (EU) No 305/2011 are outside this record. Article 95(9) names only the acts under Articles 5(8) and 6(1); how it applies to a product CE-marked solely on the basis of a European technical assessment is UNKNOWN. A construction company that only buys or installs products is not automatically an economic operator; its actual role must be established.","No executable rule. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im2): the title was corrected to paragraph 1, the paragraphs not covered are named, and the Article 20(1) scope and the Article 95(9) timing were added with evidence. Not yet independently reviewed."]}
```

## lk-bb354aa1-b5b0-4b8a-8f40-4f69c4e8fb38

- inputSha256: `fa18c9c39ae577de1fc1372841fa59730803f60e01e3ababf92a9f03f13c1f0e`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-9e020d608720c08c66aa47db (context), eu-construction-products-regulation-2024-3110/p-6408277dac016b3d4a0500f1 (cited), eu-construction-products-regulation-2024-3110/p-68917095a03f269d5fddb656 (context), eu-construction-products-regulation-2024-3110/p-b7b42960d84f0e265c4c0031 (context), eu-construction-products-regulation-2024-3110/p-d280928a2a8c580ab0ff56da (cited), eu-construction-products-regulation-2024-3110/p-6c6e992fbe69df93d9286223 (context), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (context), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (cited), eu-construction-products-regulation-2024-3110/p-a15a9059c4e1af7f0f0083fe (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bb354aa1-b5b0-4b8a-8f40-4f69c4e8fb38","kind":"definition","title":"CPR Article 3(41): \"data carrier\" means a barcode, a two-dimensional symbol or another automatic identification data capture medium that a device can read","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-6408277dac016b3d4a0500f1","quote":"“gegevensdrager”: een streepjescode, een tweedimensionaal symbool of een ander medium voor automatische vergaring van identificatiegegevens dat met een apparaat kan worden gelezen;"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d280928a2a8c580ab0ff56da","quote":"Voor de toepassing van deze verordening wordt verstaan onder:"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d092721a41fab0b38bc03787","quote":"Zij is van toepassing met ingang van 8 januari 2026, met uitzondering van de artikelen 1 tot en met artikel 4, artikel 5, leden 1 tot en met 7, artikel 7, lid 1, artikel 9, artikel 10, artikel 12, lid 1, eerste alinea, artikel 16, lid 3, artikel 37, lid 4, artikel 63, artikel 89 en artikel 90, en bijlagen I, II, III, IV, VII, IX en X daarbij, die van toepassing zijn met ingang van 7 januari 2025, en artikel 92, dat van toepassing is met ingang van 8 januari 2027."}],"actor":{"text":"None stated: the definition applies for the purposes of the Regulation as a whole.","evidenceIds":["e2","e1"]},"action":{"text":"\"Data carrier\" means a barcode, a two-dimensional symbol or another medium for the automatic capture of identification data that can be read by a device.","evidenceIds":["e1"]},"conditions":[{"text":"The term is used for the application of Regulation (EU) 2024/3110.","evidenceIds":["e2"]}],"timing":[{"text":"Article 3 applies from 7 January 2025: Article 96 names Articles 1 to 4 among the provisions that apply from that date.","evidenceIds":["e3"]}],"limitations":["Read in the archived Dutch text of Regulation (EU) 2024/3110 as published in the Official Journal; package rq-fe90abdb231098dfe13292eeb1992892. Corrigenda and amending acts are not archived, so later changes are not excluded. The English wording is a translation.","The definition is not limited to the digital product passport: the term is also used for the link to a declaration on a website (Article 16(2)(f)) and for the information next to the CE marking (Article 18(2)).","A definition imposes no duty by itself. When a data carrier must or may be used follows from the articles that use the term.","No executable rule. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im2): the unsupported limitation to digital product passport participants was removed and the opening words of Article 3 were added as evidence. Not yet independently reviewed."]}
```

## lk-c1199f17-3760-4e31-bd8e-80f8403dc965

- inputSha256: `9a8c0dfaaa8d4ae4ba97b92e45b01cf90213bdb63c814f44ab8bd5ba375d000b`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-9e020d608720c08c66aa47db (context), eu-construction-products-regulation-2024-3110/p-6408277dac016b3d4a0500f1 (cited), eu-construction-products-regulation-2024-3110/p-68917095a03f269d5fddb656 (context), eu-construction-products-regulation-2024-3110/p-b7b42960d84f0e265c4c0031 (context), eu-construction-products-regulation-2024-3110/p-d280928a2a8c580ab0ff56da (cited), eu-construction-products-regulation-2024-3110/p-6c6e992fbe69df93d9286223 (context), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (context), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (cited), eu-construction-products-regulation-2024-3110/p-a15a9059c4e1af7f0f0083fe (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c1199f17-3760-4e31-bd8e-80f8403dc965","kind":"definition","title":"CPR Article 3(42): \"harmonised technical specifications\" means mandatory harmonised performance standards (Article 5(8)), implementing acts under Article 6(1) and delegated acts under Articles 7(1), 9(3) and 10(2)","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-6408277dac016b3d4a0500f1","quote":"“geharmoniseerde technische specificaties”: de geharmoniseerde prestatienormen die verplicht zijn gesteld voor de toepassing van deze verordening overeenkomstig artikel 5, lid 8, de in artikel 6, lid 1, bedoelde uitvoeringshandelingen en de in artikel 7, lid 1, artikel 9, lid 3, en artikel 10, lid 2, bedoelde gedelegeerde handelingen;"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d280928a2a8c580ab0ff56da","quote":"Voor de toepassing van deze verordening wordt verstaan onder:"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d092721a41fab0b38bc03787","quote":"Zij is van toepassing met ingang van 8 januari 2026, met uitzondering van de artikelen 1 tot en met artikel 4, artikel 5, leden 1 tot en met 7, artikel 7, lid 1, artikel 9, artikel 10, artikel 12, lid 1, eerste alinea, artikel 16, lid 3, artikel 37, lid 4, artikel 63, artikel 89 en artikel 90, en bijlagen I, II, III, IV, VII, IX en X daarbij, die van toepassing zijn met ingang van 7 januari 2025, en artikel 92, dat van toepassing is met ingang van 8 januari 2027."}],"actor":{"text":"None stated: the definition applies for the purposes of the Regulation as a whole.","evidenceIds":["e2","e1"]},"action":{"text":"\"Harmonised technical specifications\" means: (a) the harmonised performance standards that have been made mandatory for the application of the Regulation in accordance with Article 5(8); (b) the implementing acts referred to in Article 6(1); and (c) the delegated acts referred to in Article 7(1), Article 9(3) and Article 10(2).","evidenceIds":["e1"]},"conditions":[{"text":"The term is used for the application of Regulation (EU) 2024/3110.","evidenceIds":["e2"]}],"timing":[{"text":"Article 3 applies from 7 January 2025: Article 96 names Articles 1 to 4 among the provisions that apply from that date.","evidenceIds":["e3"]}],"limitations":["Read in the archived Dutch text of Regulation (EU) 2024/3110 as published in the Official Journal; package rq-fe90abdb231098dfe13292eeb1992892. Corrigenda and amending acts are not archived, so later changes are not excluded. The English wording is a translation.","Delegated acts under other provisions are not in the list. The archived Delegated Regulations (EU) 2026/331 and 2026/557 (performance classes) cite Article 5(5) as their legal basis; the archived Delegated Regulation (EU) 2026/1310 (assessment and verification systems) cites Article 10(2).","UNKNOWN: which harmonised performance standards have been made mandatory. No implementing act under Article 5(8) or 6(1) is archived. The definition does not name harmonised standards under Regulation (EU) No 305/2011; Article 95(8) treats them as harmonised performance standards only for Articles 5(7), 6(1) and 31(2).","The term decides the scope of other rules, such as Article 20(1); a definition imposes no duty by itself.","No executable rule. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im2): the provisions for the implementing and delegated acts are now named, the invented actor was removed and the opening words of Article 3 were added as evidence. Not yet independently reviewed."]}
```

## lk-c7ba8a78-b745-4e42-9ba7-4e2452e544a9

- inputSha256: `b23b5709a9a4faccaf9093e7f316f8fda0eff9187581071a732d7c8baab34955`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-4a5f43c6d8d146dc04d6abe7 (context), eu-construction-products-regulation-2024-3110/p-7b6fac3248b1310607b1d59e (cited), eu-construction-products-regulation-2024-3110/p-1124c7816862a4b1c03d93b1 (context), eu-construction-products-regulation-2024-3110/p-7722e71ec22463df2ae39136 (context), eu-construction-products-regulation-2024-3110/p-03b40845f39c9fa6a288216c (cited), eu-construction-products-regulation-2024-3110/p-5067b230d2c4acb54322596e (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (context), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c7ba8a78-b745-4e42-9ba7-4e2452e544a9","kind":"obligation","title":"CPR Article 22(5), first subparagraph: the manufacturer must affix a unique product-type identification code and, if available, a batch or serial number to its products","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7b6fac3248b1310607b1d59e","quote":"5. De fabrikant zorgt ervoor dat op zijn producten een fabrieksspecifieke unieke identificatiecode van het producttype en, indien beschikbaar, een partij- of serienummer worden aangebracht dat gemakkelijk zichtbaar en leesbaar is voor de gebruikers. Indien dat wegens de aard van het product onmogelijk is, wordt de vereiste informatie op een aangebracht etiket, op de verpakking of, indien ook dat niet mogelijk is, in een bij het product gevoegd document vermeld."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-03b40845f39c9fa6a288216c","quote":"De verplichtingen van marktdeelnemers uit hoofde van dit hoofdstuk zijn alleen van toepassing op producten die onder een geharmoniseerde technische specificatie vallen of op producten die op basis van een Europese technische beoordeling een CE-markering hebben gekregen."},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"De in de hoofdstukken I tot en met III vastgestelde vereisten en verplichtingen voor marktdeelnemers zijn alleen van toepassing op een bepaalde productfamilie of een bepaalde productcategorie binnen een dergelijke familie vanaf één jaar na de datum van vaststelling van een in artikel 5, lid 8, bedoelde uitvoeringshandeling die een geharmoniseerde norm verplicht stelt of een in artikel 6, lid 1, bedoelde uitvoeringshandeling die betrekking heeft op die productfamilie of -categorie, tenzij in de uitvoeringshandeling een latere toepassingsdatum is vastgesteld."},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Marktdeelnemers kunnen er niettemin voor kiezen die geharmoniseerde technische specificaties vanaf de inwerkingtreding ervan toe te passen door de procedure te volgen die tot een prestatie- en conformiteitsverklaring leidt."}],"actor":{"text":"Manufacturer.","evidenceIds":["e1"]},"action":{"text":"Must ensure that a manufacturer-specific unique identification code of the product type and, if available, a batch or serial number are affixed to its products, easily visible and legible to users.","evidenceIds":["e1"]},"conditions":[{"text":"The product is covered by a harmonised technical specification, OR it has been CE-marked on the basis of a European technical assessment; either one is enough. The Chapter III duties of economic operators apply to no other products (Article 20(1)).","evidenceIds":["e2"]}],"exceptions":[{"text":"Where affixing them to the product is impossible because of the nature of the product, the required information is given on an affixed label or on the packaging or, if that is not possible either, in a document accompanying the product.","evidenceIds":["e1"]}],"timing":[{"text":"Article 95(9): the requirements and obligations for economic operators in Chapters I to III apply to a product family, or to a product category within it, only from one year after the adoption of the implementing act under Article 5(8) (making a harmonised standard mandatory) or under Article 6(1) that covers that family or category, unless that act sets a later application date. Economic operators may choose to apply those harmonised technical specifications earlier, from their entry into force, by following the procedure that leads to a declaration of performance and conformity.","evidenceIds":["e3","e4"]}],"limitations":["Read in the archived Dutch text of Regulation (EU) 2024/3110 as published in the Official Journal; package rq-fe90abdb231098dfe13292eeb1992892. Corrigenda and amending acts are not archived, so later changes are not excluded. The English wording is a translation.","Covers the first subparagraph only. The marking \"Alleen voor professioneel gebruik\" (for professional use only) in the second subparagraph and the display of required information to customers before they are bound by a sales contract in the second and third subparagraphs are not covered here.","\"Manufacturer-specific\" renders \"fabrieksspecifieke\" in the archived Dutch text of Article 22(5).","UNKNOWN: the start date for any particular product family or category. No implementing act under Article 5(8) or 6(1) is archived. The general application date in Article 96 (8 January 2026) does not by itself start these duties for a product family. Products still placed on the market under Regulation (EU) No 305/2011 are outside this record. Article 95(9) names only the acts under Articles 5(8) and 6(1); how it applies to a product CE-marked solely on the basis of a European technical assessment is UNKNOWN. A construction company that only buys or installs products is not automatically an economic operator; its actual role must be established.","No executable rule. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im2): the duty to affix the identifiers to the product, the wording \"easily visible and legible\", the Article 20(1) scope and the Article 95(9) timing were added. Not yet independently reviewed."]}
```

## lk-cd165db8-0212-405c-8ecb-9bf99fd43936

- inputSha256: `0da826946b7cf9f05df4e5044f37ca1f34fa2fc834a030cc59eb63b455ba3fa6`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-7b6fac3248b1310607b1d59e (context), eu-construction-products-regulation-2024-3110/p-1124c7816862a4b1c03d93b1 (cited), eu-construction-products-regulation-2024-3110/p-605ace412d54f9157b190f01 (context), eu-construction-products-regulation-2024-3110/p-68917095a03f269d5fddb656 (context), eu-construction-products-regulation-2024-3110/p-84e8025ecc55928f351bd65f (cited), eu-construction-products-regulation-2024-3110/p-beeea5eba69581b7c5cfa682 (context), eu-construction-products-regulation-2024-3110/p-7722e71ec22463df2ae39136 (context), eu-construction-products-regulation-2024-3110/p-03b40845f39c9fa6a288216c (cited), eu-construction-products-regulation-2024-3110/p-5067b230d2c4acb54322596e (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (context), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cd165db8-0212-405c-8ecb-9bf99fd43936","kind":"obligation","title":"CPR Article 22(12), third sentence: where risky products are already with end users or consumers who cannot be directly identified or reached, the manufacturer must spread information through the media and other appropriate channels","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-1124c7816862a4b1c03d93b1","quote":"In geval van risico’s die worden veroorzaakt door producten die al in handen zijn van een eindgebruiker of consument die niet rechtstreeks kan worden geïdentificeerd of benaderd, verspreidt de fabrikant informatie over passende maatregelen om de risico’s weg te nemen of, indien dat niet mogelijk is, te beperken, via de media en andere passende kanalen, waarbij een zo breed mogelijk bereik wordt gewaarborgd."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-1124c7816862a4b1c03d93b1","quote":"12. Indien het product een risico vormt, stelt de fabrikant alle gemachtigden, importeurs, distributeurs, fulfilmentdienstverleners en onlinemarktplaatsen die bij de distributie betrokken zijn, alsook de bevoegde nationale autoriteiten van de lidstaten waar de fabrikant of — voor zover hem bekend — andere marktdeelnemers het product op de markt hebben aangeboden zonder onnodige vertraging en ten laatste binnen drie werkdagen daarvan in kennis."},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-84e8025ecc55928f351bd65f","quote":"“product dat een risico vormt”: een product dat, om het even wanneer tijdens de gehele levenscyclus ervan, inherent een negatief effect kan hebben op de gezondheid en veiligheid van personen, het milieu of het voldoen aan de fundamentele eisen voor bouwwerken wanneer het in die werken wordt verwerkt, in een mate die, rekening houdend met de stand van de techniek, verder gaat dan wat redelijk en aanvaardbaar wordt geacht in verhouding tot het beoogde gebruik ervan en onder normale of redelijkerwijs te verwachten gebruiksomstandigheden;"},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-03b40845f39c9fa6a288216c","quote":"De verplichtingen van marktdeelnemers uit hoofde van dit hoofdstuk zijn alleen van toepassing op producten die onder een geharmoniseerde technische specificatie vallen of op producten die op basis van een Europese technische beoordeling een CE-markering hebben gekregen."},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"De in de hoofdstukken I tot en met III vastgestelde vereisten en verplichtingen voor marktdeelnemers zijn alleen van toepassing op een bepaalde productfamilie of een bepaalde productcategorie binnen een dergelijke familie vanaf één jaar na de datum van vaststelling van een in artikel 5, lid 8, bedoelde uitvoeringshandeling die een geharmoniseerde norm verplicht stelt of een in artikel 6, lid 1, bedoelde uitvoeringshandeling die betrekking heeft op die productfamilie of -categorie, tenzij in de uitvoeringshandeling een latere toepassingsdatum is vastgesteld."},{"id":"e6","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Marktdeelnemers kunnen er niettemin voor kiezen die geharmoniseerde technische specificaties vanaf de inwerkingtreding ervan toe te passen door de procedure te volgen die tot een prestatie- en conformiteitsverklaring leidt."}],"actor":{"text":"Manufacturer.","evidenceIds":["e1"]},"action":{"text":"Must spread information about suitable measures to remove the risks or, if that is not possible, to limit them, through the media and other appropriate channels, ensuring the widest possible reach.","evidenceIds":["e1"]},"conditions":[{"text":"The risk is caused by products that are already in the hands of an end user or consumer who cannot be directly identified OR cannot be directly reached.","evidenceIds":["e1"]},{"text":"The product poses a risk: it can inherently have, at any time in its life cycle, a negative effect on the health and safety of persons, on the environment or on meeting the basic requirements for construction works when incorporated in them, to an extent that, having regard to the state of the art, goes beyond what is considered reasonable and acceptable for its intended use and under normal or reasonably foreseeable conditions of use (Article 3(59)). Not every hazard meets this test.","evidenceIds":["e2","e3"]},{"text":"The product is covered by a harmonised technical specification, OR it has been CE-marked on the basis of a European technical assessment; either one is enough. The Chapter III duties of economic operators apply to no other products (Article 20(1)).","evidenceIds":["e4"]}],"timing":[{"text":"Article 95(9): the requirements and obligations for economic operators in Chapters I to III apply to a product family, or to a product category within it, only from one year after the adoption of the implementing act under Article 5(8) (making a harmonised standard mandatory) or under Article 6(1) that covers that family or category, unless that act sets a later application date. Economic operators may choose to apply those harmonised technical specifications earlier, from their entry into force, by following the procedure that leads to a declaration of performance and conformity.","evidenceIds":["e5","e6"]}],"limitations":["Read in the archived Dutch text of Regulation (EU) 2024/3110 as published in the Official Journal; package rq-fe90abdb231098dfe13292eeb1992892. Corrigenda and amending acts are not archived, so later changes are not excluded. The English wording is a translation.","The third sentence sets no deadline of its own. The three-working-day limit stands in the first sentence, for the notification of operators and authorities; whether it also governs this information is not stated.","The notification of operators and authorities is in lk-3b8a761f-40d6-450f-9b07-1eb86e1d4cec; the serious-risk withdrawal and recall duty is in lk-6416ab77-faa1-443d-9202-da1c660ec046.","UNKNOWN: the start date for any particular product family or category. No implementing act under Article 5(8) or 6(1) is archived. The general application date in Article 96 (8 January 2026) does not by itself start these duties for a product family. Products still placed on the market under Regulation (EU) No 305/2011 are outside this record. Article 95(9) names only the acts under Articles 5(8) and 6(1); how it applies to a product CE-marked solely on the basis of a European technical assessment is UNKNOWN. A construction company that only buys or installs products is not automatically an economic operator; its actual role must be established.","No executable rule. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im2): split from lk-5c743219-1b8c-496c-9e45-93fbf0d39a10. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5c743219-1b8c-496c-9e45-93fbf0d39a10","evidenceIds":["e1"],"note":"Third sentence of Article 22(12): public information."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-construction-products-regulation-2024-3110 p-4a5f43c6d8d146dc04d6abe7 (context by lk-0759ebc5-0d68-498e-bcb7-0221d7de1144, lk-13bb9a03-628c-4571-96ae-7a29c3788bd8, lk-3386ab91-d2ae-4a2a-a9db-5183ee4b6c66, lk-c7ba8a78-b745-4e42-9ba7-4e2452e544a9)

```text
Artikel 22
Verplichtingen van fabrikanten
1. Wanneer de fabrikant een product in de handel brengt, bepaalt hij het producttype, met inachtneming van de grenzen die daarvoor door de definitie in artikel 3, punt 27, zijn vastgesteld. De fabrikant zorgt ervoor dat de prestaties van het product worden beoordeeld, zowel met betrekking tot de verplichte essentiële kenmerken als met betrekking tot de essentiële kenmerken die moeten worden aangegeven. Indien het product onder productvereisten valt die zijn vastgesteld in gedelegeerde handelingen zoals bedoeld in artikel 7, lid 1, zorgt de fabrikant ervoor dat het product ook overeenkomstig die vereisten is ontworpen en vervaardigd.
Een natuurlijke of rechtspersoon die een product vervaardigt met gebruikmaking van 3D-printen, moet, wanneer hij het in de handel brengt, voldoen aan de verplichtingen die rusten op fabrikanten. De verplichtingen omvatten, maar zijn niet beperkt tot, het gebruik van passende 3D-datasets, het gebruik van materialen die in overeenstemming zijn met de toepasselijke procedures uit hoofde van deze verordening, en de verificatie van de compatibiliteit van de 3D-datasets, het printmateriaal en de printtechnologie die worden gebruikt.
2. Wanneer de conformiteit van een product met de toepasselijke eisen en de prestaties ervan met betrekking tot de in lid 1 van dit artikel bedoelde essentiële kenmerken zijn aangetoond overeenkomstig het toepasselijke beoordelings- en verificatiesysteem of de toepasselijke beoordelings- en verificatiesystemen van bijlage IX, stelt de fabrikant een prestatie- en conformiteitsverklaring op overeenkomstig de artikelen 13 tot en met 15, brengt hij de CE-markering aan overeenkomstig de artikelen 17 en 18 en, indien van toepassing, zorgt hij voor de beschikbaarheid van reserveonderdelen die niet algemeen op de markt verkrijgbaar zijn, zoals bedoeld in lid 8 van dit artikel, en brengt hij de etikettering aan op grond van lid 9 van dit artikel.
3. De fabrikant stelt, als basis voor de prestatie- en conformiteitsverklaring, technische documentatie op waarin hij het volgende vermeldt:
a)
het aangegeven gebruik, dat binnen de reikwijdte van het toepasselijke beoogde gebruik valt;
b)
alle relevante elementen die nodig zijn om de prestaties en conformiteit aan te tonen;
c)
informatie over de procedures die ingesteld zijn zoals bedoeld in lid 4 van dit artikel;
d)
informatie over het toepasselijke systeem of de toepasselijke systemen zoals vermeld in bijlage IX;
e)
indien relevant, informatie over de toepassing van vereenvoudigde procedures die worden toegepast overeenkomstig de artikelen 59 tot en met 61, en
f)
de berekening van de prestaties inzake ecologische duurzaamheid met betrekking tot essentiële kenmerken zoals bedoeld in artikel 15, lid 2.
4. De fabrikant zorgt ervoor dat er procedures worden ingesteld om ervoor te zorgen dat producten hun aangegeven prestaties leveren en blijven voldoen aan deze verordening. Het productontwerp, met inbegrip van 3D-datasets, de productieprocessen en de gebruikte materialen moeten passend zijn. Wanneer het product wordt vervaardigd in een seriematig productieproces, zorgt de fabrikant ervoor dat er procedures zijn ingesteld om ervoor te zorgen dat het zijn aangegeven prestaties behoudt en dat het blijft voldoen aan deze verordening. Wijzigingen in het productontwerp, met inbegrip van 3D-datasets, het productieproces en het gebruikte materiaal moeten passend zijn. Er wordt terdege rekening gehouden met wijzigingen in de toepasselijke geharmoniseerde technische specificaties en, indien die de prestaties of conformiteit van het product beïnvloeden, geven zij aanleiding tot een nieuwe beoordeling overeenkomstig de desbetreffende beoordelingsprocedure.
Indien dat voor de nauwkeurigheid, betrouwbaarheid en bestendigheid van de aangegeven prestaties en van de conformiteit van een product passend wordt geacht, voert de fabrikant steekproeven uit op in de handel gebrachte of op de markt aangeboden producten en voert hij een onderzoek naar en houdt hij zo nodig een register bij van klachten, non-conforme producten en teruggeroepen producten, waarbij hij de importeurs en distributeurs daarvan op de hoogte houdt.
```

### eu-construction-products-regulation-2024-3110 p-7b6fac3248b1310607b1d59e (cited by lk-0759ebc5-0d68-498e-bcb7-0221d7de1144, lk-13bb9a03-628c-4571-96ae-7a29c3788bd8, lk-3386ab91-d2ae-4a2a-a9db-5183ee4b6c66, lk-c7ba8a78-b745-4e42-9ba7-4e2452e544a9, lk-cd165db8-0212-405c-8ecb-9bf99fd43936)

```text
5. De fabrikant zorgt ervoor dat op zijn producten een fabrieksspecifieke unieke identificatiecode van het producttype en, indien beschikbaar, een partij- of serienummer worden aangebracht dat gemakkelijk zichtbaar en leesbaar is voor de gebruikers. Indien dat wegens de aard van het product onmogelijk is, wordt de vereiste informatie op een aangebracht etiket, op de verpakking of, indien ook dat niet mogelijk is, in een bij het product gevoegd document vermeld.
De fabrikant vermeldt op dezelfde wijze als beschreven in de eerste alinea op het product “Alleen voor professioneel gebruik” indien het gebruik ervan deskundigheid vereist, en toont het etiket aan klanten voordat zij door een verkoopovereenkomst gebonden zijn, ook in het geval van verkoop op afstand. Producten die niet zijn voorzien van de vermelding “Alleen voor professioneel gebruik” worden geacht ook bestemd te zijn voor niet-professionele gebruikers en consumenten in de zin van deze verordening en Verordening (EU) 2023/988.
De fabrikant toont klanten, voordat zij door een verkoopovereenkomst gebonden zijn, op zichtbare wijze de informatie die op grond van deze verordening moet worden vermeld, ook in het geval van verkoop op afstand.
6. Bij het op de markt aanbieden van een product zorgt de fabrikant ervoor dat het vergezeld gaat van algemene productinformatie, gebruiksaanwijzingen en veiligheidsinformatie zoals bedoeld in bijlage IV in een door de betrokken lidstaat te bepalen taal of, bij ontstentenis daarvan, in een taal die de gebruikers gemakkelijk kunnen begrijpen.
7. Uiterlijk 18 maanden na de datum van inwerkingtreding van de in artikel 75, lid 1, bedoelde gedelegeerde handeling stelt de fabrikant een in artikel 76 bedoeld digitaal productpaspoort beschikbaar via het in artikel 75 bedoelde systeem voor een digitaal productpaspoort voor de bouw, verbonden met een gegevensdrager zoals bedoeld in artikel 18, lid 2, punt g).
8. Om voor de beschikbaarheid te zorgen van reserveonderdelen die niet algemeen op de markt verkrijgbaar zijn, is de Commissie bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen teneinde deze verordening aan te vullen door voor bepaalde productfamilies en -categorieën fabrikanten de verplichting op te leggen specifieke reserveonderdelen die niet algemeen beschikbaar zijn voor de producten die zij in de handel brengen, op de markt aan te bieden.
De verplichting die is vastgelegd in de in de eerste alinea van dit lid bedoelde gedelegeerde handelingen geldt voor een periode van tien jaar nadat het laatste product van het type in kwestie in de handel is gebracht, tenzij in de gedelegeerde handeling een andere periode is vastgesteld.
Fabrikanten op wie de in de eerste alinea vastgestelde verplichting van toepassing is, bieden de reserveonderdelen aan met een redelijk korte leveringsperiode, tegen een redelijke en niet-discriminerende prijs, en stellen het publiek daarvan in kennis.
9. Om transparantie voor gebruikers te waarborgen en duurzame producten te bevorderen, is de Commissie bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen om deze verordening aan te vullen door specifieke etiketteringsvoorschriften inzake ecologische duurzaamheid vast te stellen voor bepaalde productfamilies en -categorieën wanneer aan de volgende voorwaarden is voldaan:
a)
het product wordt doorgaans door consumenten gekozen of gekocht, en
b)
het product heeft over zijn gehele levenscyclus geen significant verschillende algemene milieuprestaties afhankelijk van de installatie ervan.
De etikettering is gebaseerd op de prestaties van het product, zoals beoordeeld overeenkomstig artikel 5, lid 1, of artikel 6, lid 1, en bevat consumentvriendelijke informatie die voor niet-deskundigen begrijpelijk is.
10. In de in lid 9 bedoelde gedelegeerde handelingen wordt bepaald hoe de fabrikant het etiket moet aanbrengen, door het volgende te specificeren:
a)
de inhoud van het etiket;
b)
de opmaak van het etiket, rekening houdend met de zichtbaarheid en leesbaarheid ervan;
c)
```

### eu-construction-products-regulation-2024-3110 p-1124c7816862a4b1c03d93b1 (cited by lk-0759ebc5-0d68-498e-bcb7-0221d7de1144, lk-13bb9a03-628c-4571-96ae-7a29c3788bd8, lk-3386ab91-d2ae-4a2a-a9db-5183ee4b6c66, lk-c7ba8a78-b745-4e42-9ba7-4e2452e544a9, lk-cd165db8-0212-405c-8ecb-9bf99fd43936)

```text
de wijze waarop het etiket moet worden getoond aan klanten, ook in het geval van verkoop op afstand;
d)
indien passend, de elektronische middelen die moeten worden gebruikt om etiketten te genereren.
11. Een fabrikant die van mening is of redenen heeft om aan te nemen dat een door hem in de handel gebracht product niet conform zijn aangegeven prestaties is of niet aan de eisen van deze verordening voldoet, neemt onmiddellijk de nodige corrigerende maatregelen om ervoor te zorgen dat dat wel het geval is of het product zo nodig uit de handel te nemen of terug te roepen. Wanneer het probleem verband houdt met een geleverde component of een extern verleende dienst, stelt de fabrikant de leverancier of dienstverlener en de bevoegde nationale autoriteit van de fabrikant daarvan in kennis.
12. Indien het product een risico vormt, stelt de fabrikant alle gemachtigden, importeurs, distributeurs, fulfilmentdienstverleners en onlinemarktplaatsen die bij de distributie betrokken zijn, alsook de bevoegde nationale autoriteiten van de lidstaten waar de fabrikant of — voor zover hem bekend — andere marktdeelnemers het product op de markt hebben aangeboden zonder onnodige vertraging en ten laatste binnen drie werkdagen daarvan in kennis. De fabrikant verstrekt daartoe alle nuttige details en specificeert met name het type non-conformiteit, de frequentie van de ongevallen of incidenten en de genomen of aanbevolen corrigerende maatregelen. In geval van risico’s die worden veroorzaakt door producten die al in handen zijn van een eindgebruiker of consument die niet rechtstreeks kan worden geïdentificeerd of benaderd, verspreidt de fabrikant informatie over passende maatregelen om de risico’s weg te nemen of, indien dat niet mogelijk is, te beperken, via de media en andere passende kanalen, waarbij een zo breed mogelijk bereik wordt gewaarborgd. In geval van een ernstig risico moet de fabrikant het product op eigen kosten uit de handel nemen en terugroepen.
```

### eu-construction-products-regulation-2024-3110 p-7722e71ec22463df2ae39136 (context by lk-0759ebc5-0d68-498e-bcb7-0221d7de1144, lk-13bb9a03-628c-4571-96ae-7a29c3788bd8, lk-3386ab91-d2ae-4a2a-a9db-5183ee4b6c66, lk-7745a3f9-2388-42fb-9c31-fbbd745b99db, lk-c7ba8a78-b745-4e42-9ba7-4e2452e544a9, lk-cd165db8-0212-405c-8ecb-9bf99fd43936)

```text
Artikel 19
Andere markeringen en prestatieclaims
1. Andere markeringen dan de CE-markering, met inbegrip van particuliere merktekens, mogen alleen op een product worden aangebracht indien zij niet aangeven dat de prestaties van het product met betrekking tot essentiële kenmerken die onder toepasselijke geharmoniseerde technische specificaties vallen, moesten worden beoordeeld op een andere wijze dan die welke in deze verordening is vastgesteld.
Op een product mogen officieel erkende EN ISO 14024-milieukeuren van type I worden aangebracht indien zij voldoen aan het vereiste van de eerste alinea.
2. Op een product mogen markeringen die zijn toegestaan overeenkomstig lid 1 en andere markeringen waarin de Uniewetgeving voorziet, worden aangebracht, mits die de zichtbaarheid, leesbaarheid en betekenis van de CE-markering niet schaden.
3. Wanneer een product onder een geharmoniseerde technische specificatie valt, moet een claim van een marktdeelnemer over de prestaties van het product die betrekking heeft op een essentieel kenmerk dat onder die geharmoniseerde technische specificatie valt, voldoen aan de beoordelingsmethode voor dat specifieke essentiële kenmerk zoals vastgelegd in de geharmoniseerde technische specificaties.
4. Wanneer een product onder geharmoniseerde technische specificaties valt, mogen claims over de prestaties ervan met betrekking tot de essentiële kenmerken die in die geharmoniseerde technische specificaties zijn vastgesteld, alleen elders dan in de prestatie- en conformiteitsverklaring bijkomend worden verstrekt indien zij al in de prestatie- en conformiteitsverklaring worden verstrekt.
De eerste alinea geldt niet voor situaties waarin overeenkomstig artikel 14 geen prestatie- en conformiteitsverklaring is opgesteld.
HOOFDSTUK III
VERPLICHTINGEN EN RECHTEN VAN MARKTDEELNEMERS
```

### eu-construction-products-regulation-2024-3110 p-03b40845f39c9fa6a288216c (cited by lk-0759ebc5-0d68-498e-bcb7-0221d7de1144, lk-13bb9a03-628c-4571-96ae-7a29c3788bd8, lk-3386ab91-d2ae-4a2a-a9db-5183ee4b6c66, lk-7745a3f9-2388-42fb-9c31-fbbd745b99db, lk-c7ba8a78-b745-4e42-9ba7-4e2452e544a9, lk-cd165db8-0212-405c-8ecb-9bf99fd43936)

```text
Artikel 20
Verplichtingen van alle marktdeelnemers
1. De verplichtingen van marktdeelnemers uit hoofde van dit hoofdstuk zijn alleen van toepassing op producten die onder een geharmoniseerde technische specificatie vallen of op producten die op basis van een Europese technische beoordeling een CE-markering hebben gekregen.
2. Een marktdeelnemer neemt alle nodige maatregelen om te zorgen voor de voortdurende naleving van deze verordening. Wanneer de niet-naleving door de marktdeelnemer of non-conformiteit van een product is vastgesteld en een markttoezichtautoriteit overeenkomstig artikel 65, lid 1, om corrigerende maatregelen heeft verzocht, dient de marktdeelnemer bij die autoriteit voortgangsverslagen in totdat die autoriteit besluit dat de corrigerende maatregel kan worden beëindigd.
3. Op verzoek van een bevoegde nationale autoriteit maakt een marktdeelnemer aan die autoriteit elke marktdeelnemer of andere actor bekend:
a)
die aan die marktdeelnemer een product, met inbegrip van componenten of reserveonderdelen van producten, heeft geleverd, en de omvang van die levering, of die aan hem een dienst heeft verleend die onder deze verordening valt;
b)
aan wie die marktdeelnemer een product, met inbegrip van componenten of reserveonderdelen van producten, heeft geleverd, en de omvang van die levering, of aan wie hij een dienst heeft verleend die onder deze verordening valt.
Bij het bekendmaken van de in de eerste alinea bedoelde marktdeelnemers of andere actoren stelt een marktdeelnemer de bevoegde nationale autoriteit in kennis van minstens het volgende:
a)
de contactgegevens, met inbegrip van adressen en e-mailadressen, van die marktdeelnemers of actoren;
b)
de belasting- en bedrijfsregistratienummers van die marktdeelnemers of actoren.
4. Een marktdeelnemer houdt alle in dit hoofdstuk bedoelde documentatie en informatie ter beschikking van de bevoegde nationale autoriteiten gedurende een periode van tien jaar nadat de marktdeelnemer het product of de dienst in kwestie heeft geleverd dan wel tien jaar na de levering ervan aan hem, tenzij de documenten of informatie beschikbaar zijn gesteld via het in artikel 76 bedoelde digitale productpaspoort. Een marktdeelnemer legt de documentatie en informatie binnen tien dagen na ontvangst van het verzoek van een bevoegde nationale autoriteit over.
5. Een marktdeelnemer kan zich in zijn respectieve nationale systeem dat overeenkomstig artikel 71, lid 5, is opgezet, registreren.
Een marktdeelnemer stelt aan consumenten en gebruikers communicatiekanalen ter beschikking, met inbegrip van telefoonnummers, e-mailadressen of specifieke rubrieken van zijn website, waarmee zij elk ongeval, elk ander incident of elk veiligheidsprobleem dat zij met het product hebben ondervonden, kunnen melden.
6. Wanneer een marktdeelnemer van mening is dat een non-conform product een risico vormt voor de gezondheid en veiligheid van personen of voor het milieu, stelt hij de bevoegde nationale autoriteiten van de lidstaten waar hij het product op de markt heeft aangeboden daarvan onmiddellijk in kennis, waarbij hij met name de non-conformiteit en alle genomen corrigerende maatregelen uitvoerig omschrijft. Een marktdeelnemer kan de bevoegde nationale autoriteiten in kennis stellen van elke andere waarschijnlijke inbreuk op deze verordening waarvan hij kennis krijgt, van de non-conformiteit en van alle genomen corrigerende maatregelen.
7. Een marktdeelnemer is aansprakelijk voor inbreuken op dit artikel of op de artikelen in dit hoofdstuk die betrekking hebben op zijn activiteiten, overeenkomstig het nationale recht inzake contractuele en niet-contractuele aansprakelijkheid.
```

### eu-construction-products-regulation-2024-3110 p-5067b230d2c4acb54322596e (context by lk-0759ebc5-0d68-498e-bcb7-0221d7de1144, lk-13bb9a03-628c-4571-96ae-7a29c3788bd8, lk-3386ab91-d2ae-4a2a-a9db-5183ee4b6c66, lk-7745a3f9-2388-42fb-9c31-fbbd745b99db, lk-c7ba8a78-b745-4e42-9ba7-4e2452e544a9, lk-cd165db8-0212-405c-8ecb-9bf99fd43936)

```text
Artikel 21
Rechten van fabrikanten
1. Een fabrikant heeft het recht om van zijn leveranciers en dienstverleners om de informatie te verzoeken die nodig is met betrekking tot hun producten om aan zijn verplichtingen uit hoofde van deze verordening te voldoen.
2. Indien de fabrikant onderworpen is aan taken van derden die door een aangemelde instantie worden uitgevoerd, heeft de fabrikant het recht zijn leveranciers of dienstverleners te verzoeken dat zij die aangemelde instantie toegang verlenen tot hun documentatie en tot hun bedrijfsruimten, voor zover de aangemelde instantie die toegang nodig heeft om haar taken uit te voeren.
3. De in lid 1 vastgestelde rechten zijn ook van toepassing op een fabrikant die een gebruikt of geherproduceerd product in de handel brengt ten aanzien van de leverancier van het gebruikte product, met inbegrip van de de-installateur, indien van toepassing. De vereiste informatie kan informatie omvatten over het eerdere gebruik van het product en over het proces van de de-installatie ervan, maar is daar niet toe beperkt.
4. Een fabrikant heeft het recht zijn leveranciers en dienstverleners te verzoeken om de uit hoofde van artikel 15, lid 2, vereiste gegevens en berekeningen met betrekking tot de gedane leveringen of geleverde diensten, met inbegrip van de nodige valideringsverslagen die door een aangemelde instantie zijn afgegeven.
```

### eu-construction-products-regulation-2024-3110 p-9f2e520caaf4f4752866a3d3 (context by lk-0759ebc5-0d68-498e-bcb7-0221d7de1144)

```text
b)
is verbonden met een of meer gegevensdragers;
c)
is elektronisch toegankelijk via de weergegeven gegevensdrager, overeenkomstig artikel 18, lid 2, punt g);
d)
stemt overeen met het producttype en de unieke identificatiecode daarvan zoals bedoeld in artikel 22, lid 5;
e)
is kosteloos toegankelijk voor alle marktdeelnemers, klanten, gebruikers en autoriteiten via de gegevensdrager;
f)
biedt verschillende niveaus van toegang tot het systeem van digitale productpaspoorten voor de bouw;
g)
stelt actoren die in het systeem van digitale productpaspoorten voor de bouw beschreven zijn, in staat om de informatie in het digitale productpaspoort in te voeren of bij te werken;
h)
is toegankelijk gedurende een bepaalde periode nadat het laatste product dat overeenkomt met het producttype in de handel is gebracht.
3. Met de in lid 2 bedoelde voorwaarden:
a)
wordt ervoor gezorgd dat actoren in de waardeketen gemakkelijk toegang hebben tot de productinformatie die voor hen van belang is en dat ze die informatie begrijpen;
b)
wordt de verificatie van de productconformiteit door de bevoegde nationale autoriteiten vergemakkelijkt, en
c)
```

### eu-construction-products-regulation-2024-3110 p-32ffde030c717707203b6f99 (cited by lk-0759ebc5-0d68-498e-bcb7-0221d7de1144)

```text
wordt de traceerbaarheid van producten in de waardeketen verbeterd.
4. Producten waarvoor de vrijstelling van artikel 14 geldt, zijn eveneens vrijgesteld van de verplichting om een digitaal productpaspoort aan te bieden.
```

### eu-construction-products-regulation-2024-3110 p-bdda08d5f4ea468f5408a29f (context by lk-0759ebc5-0d68-498e-bcb7-0221d7de1144)

```text
Artikel 77
Algemene vereisten voor het digitale productpaspoort
1. Een digitaal productpaspoort voldoet aan de volgende voorwaarden:
a)
het is via een of meer gegevensdragers verbonden met een permanente unieke identificatiecode van het producttype;
b)
de gegevensdrager wordt aangebracht overeenkomstig artikel 18, lid 2, punt g);
c)
de gegevensdrager voldoet aan de eisen van artikel 79, lid 1;
d)
alle informatie in het digitale productpaspoort is gebaseerd op open normen die in een interoperabel formaat zijn ontwikkeld en is, waar passend, machineleesbaar, gestructureerd, doorzoekbaar en overdraagbaar via een open interoperabel gegevensuitwisselingsnetwerk zonder afhankelijkheid van één aanbieder, in overeenstemming met de essentiële vereisten van artikel 78; documenten die samen met de in artikel 76, lid 2, punt a), i), bedoelde prestatie- en conformiteitsverklaring en de in artikel 76, lid 2, punt a), iii), bedoelde technische documentatie worden verstrekt, worden van die verplichting vrijgesteld indien dat om technische redenen gerechtvaardigd is;
e)
persoonsgegevens met betrekking tot de eindgebruiker van het product worden niet in het digitale productpaspoort opgeslagen zonder de uitdrukkelijke toestemming van de eindgebruiker in overeenstemming met artikel 6 van Verordening (EU) 2016/679 van het Europees Parlement en de Raad (30);
f)
de informatie in het digitale productpaspoort bevat een verwijzing naar het in artikel 76, lid 2, punt d), bedoelde producttype;
g)
de toegang tot de informatie in het digitale productpaspoort wordt in overeenstemming met de essentiële vereisten van artikel 78 gereguleerd en de specifieke toegangsrechten worden vastgesteld in overeenstemming met de toegangsniveaus van het systeem van digitale productpaspoorten voor de bouw;
h)
de in artikel 76, lid 2, punt a), i), bedoelde prestatie- en conformiteitsverklaring volgt de overeenkomstig artikel 16, lid 3, afgegeven richtsnoeren.
2. Indien andere Uniewetgeving vereist of toestaat dat er specifieke informatie in het digitale productpaspoort wordt opgenomen, kan die informatie in het digitale productpaspoort worden opgenomen overeenkomstig de in artikel 75, lid 1, bedoelde gedelegeerde handeling.
```

### eu-construction-products-regulation-2024-3110 p-218c780402d675e28306fef8 (context by lk-0759ebc5-0d68-498e-bcb7-0221d7de1144)

```text
Artikel 13
Prestatie- en conformiteitsverklaring
1. Wanneer een product onder een overeenkomstig de artikelen 5 of 6 vastgestelde geharmoniseerde technische specificatie valt, wordt de fabrikant onderworpen aan het toepasselijke beoordelings- en controlesysteem van bijlage IX en stelt hij een prestatie- en conformiteitsverklaring op voordat een dergelijk product in de handel wordt gebracht. Wanneer een product onder een overeenkomstig artikel 7 vastgestelde geharmoniseerde technische specificatie valt, controleert de fabrikant ook of het product voldoet aan de toepasselijke productvereisten die in gedelegeerde handelingen zijn gespecificeerd. De fabrikant van een product dat niet onder een geharmoniseerde technische specificatie valt, kan een prestatie- en conformiteitsverklaring afgeven overeenkomstig het desbetreffende Europese beoordelingsdocument en de Europese technische beoordeling.
2. Door de prestatie- en conformiteitsverklaring op te stellen, neemt de fabrikant de verantwoordelijkheid op zich voor de conformiteit van het product met de aangegeven prestaties ervan en met alle toepasselijke productvereisten en wordt hij aansprakelijk overeenkomstig de Uniewetgeving en de nationale wetgeving inzake contractuele en niet-contractuele aansprakelijkheid. Zonder objectieve aanwijzingen voor het tegendeel gaan de lidstaten ervan uit dat de door de fabrikant opgestelde prestatie- en conformiteitsverklaring nauwkeurig en betrouwbaar is.
In geval van non-conformiteit of het ontbreken van een prestatie- en conformiteitsverklaring wanneer een dergelijke verklaring vereist is, mag het product niet op de markt worden aangeboden.
```

### eu-construction-products-regulation-2024-3110 p-d27db463c9c43826ba194f26 (cited by lk-0759ebc5-0d68-498e-bcb7-0221d7de1144)

```text
Artikel 14
Vrijstellingen van het opstellen van een prestatie- en conformiteitsverklaring
In afwijking van artikel 13, lid 1, mag een fabrikant besluiten de toepasselijke beoordeling en verificatie van de conformiteit van het product met de toepasselijke productvereisten niet te ondergaan en een prestatie- en conformiteitsverklaring niet op te stellen wanneer een van de volgende situaties van toepassing is:
a)
het product is afzonderlijk of als maatwerk vervaardigd en voldoet aan alle volgende voorwaarden:
i)
het is vervaardigd in een niet-seriematig productieproces;
ii)
het is geproduceerd in verband met een specifieke bestelling;
iii)
het is in één enkel geïdentificeerd bouwwerk geïnstalleerd door een fabrikant die ook verantwoordelijk is voor de veilige verwerking van het product in het bouwwerk, en
iv)
het voldoet aan de toepasselijke nationale regels en het staat onder het toezicht van diegenen die uit hoofde van die regels als verantwoordelijken voor de veilige uitvoering van de bouwwerken zijn aangewezen;
b)
het product is vervaardigd op een uitsluitend voor monumentenzorg geschikte manier in een niet-seriematig productieproces voor de deugdelijke renovatie van bouwwerken die als onderdeel van een als waardevol aangemerkt gebied of vanwege hun bijzondere architecturale of historische waarde, officieel beschermd zijn, overeenkomstig de toepasselijke nationale regels.
```

### eu-construction-products-regulation-2024-3110 p-7f6ff00a4480a3f58230b268 (context by lk-0759ebc5-0d68-498e-bcb7-0221d7de1144)

```text
Artikel 15
Inhoud van de prestatie- en conformiteitsverklaring
1. De prestatie- en conformiteitsverklaring wordt opgesteld volgens het model in bijlage V. In de prestatie- en conformiteitsverklaring worden de prestaties van producten geformuleerd met betrekking tot hun essentiële kenmerken overeenkomstig de relevante geharmoniseerde technische specificaties of het Europees beoordelingsdocument.
Wanneer overeenkomstig artikel 7 gespecificeerde productvereisten van toepassing zijn, wordt in de prestatie- en conformiteitsverklaring vermeld dat is aangetoond dat aan die eisen is voldaan.
2. De prestatie- en conformiteitsverklaring bevat de prestaties inzake ecologische duurzaamheid van het product gedurende de levenscyclus met betrekking tot de in bijlage II vermelde vooraf bepaalde essentiële milieukenmerken voor de aangegeven kenmerken. De prestaties omvatten de gebruikte of waarschijnlijk te gebruiken verpakking en worden berekend aan de hand van de meest recente versie van de software die gratis beschikbaar is op de website van de Commissie.
Updates van de in de eerste alinea bedoelde software worden één jaar na de bekendmaking ervan verplicht voor de toepassing van deze verordening. Dergelijke software-updates kunnen vanaf de datum van bekendmaking vrijwillig worden toegepast.
3. De prestatie- en conformiteitsverklaring heeft ten minste betrekking op de prestaties van een product gedurende de levenscyclus met betrekking tot de volgende essentiële kenmerken:
a)
de essentiële kenmerken in de punten a) tot en met d) van bijlage II, vanaf 8 januari 2026;
b)
de essentiële kenmerken in de punten e) tot en met m) van bijlage II, vanaf 9 januari 2030;
c)
de essentiële kenmerken in de punten n) tot en met s) van bijlage II, vanaf 9 januari 2032.
De prestatie- en conformiteitsverklaring heeft ook betrekking op de essentiële kenmerken die altijd moeten worden aangegeven, zoals bepaald in de overeenkomstig artikel 5, lid 5, vastgestelde gedelegeerde handelingen.
4. Op de prestatie- en conformiteitsverklaring mag geen andere markering dan de CE-markering worden aangebracht.
5. De Commissie is bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen om het model in bijlage V te wijzigen teneinde het aan te passen aan de technische vooruitgang met betrekking tot nieuwe informatiebehoeften, de naleving van de in de artikelen 76 en 77 vastgestelde vereisten inzake digitale productpaspoorten te vergemakkelijken en interoperabiliteit en correcte integratie met het systeem voor een digitaal productpaspoort voor de bouw overeenkomstig artikel 75 te waarborgen.
6. De informatie zoals bedoeld in artikel 31 of in voorkomend geval, in artikel 33 van Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad (27), wordt samen met de prestatie- en conformiteitsverklaring verstrekt.
```

### eu-construction-products-regulation-2024-3110 p-b00b697c73e5c88ab1c28501 (context by lk-0759ebc5-0d68-498e-bcb7-0221d7de1144, lk-13bb9a03-628c-4571-96ae-7a29c3788bd8, lk-3386ab91-d2ae-4a2a-a9db-5183ee4b6c66, lk-7745a3f9-2388-42fb-9c31-fbbd745b99db, lk-c7ba8a78-b745-4e42-9ba7-4e2452e544a9, lk-cd165db8-0212-405c-8ecb-9bf99fd43936)

```text
Artikel 94
Intrekking
Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040.
Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar deze verordening en worden gelezen volgens de in bijlage XI bij deze verordening opgenomen concordantietabel.
```

### eu-construction-products-regulation-2024-3110 p-a0e7fd422e46bd34110ee851 (cited by lk-0759ebc5-0d68-498e-bcb7-0221d7de1144, lk-13bb9a03-628c-4571-96ae-7a29c3788bd8, lk-3386ab91-d2ae-4a2a-a9db-5183ee4b6c66, lk-7745a3f9-2388-42fb-9c31-fbbd745b99db, lk-bb354aa1-b5b0-4b8a-8f40-4f69c4e8fb38, lk-c1199f17-3760-4e31-bd8e-80f8403dc965, lk-c7ba8a78-b745-4e42-9ba7-4e2452e544a9, lk-cd165db8-0212-405c-8ecb-9bf99fd43936)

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

### eu-construction-products-regulation-2024-3110 p-d092721a41fab0b38bc03787 (cited by lk-0759ebc5-0d68-498e-bcb7-0221d7de1144, lk-13bb9a03-628c-4571-96ae-7a29c3788bd8, lk-3386ab91-d2ae-4a2a-a9db-5183ee4b6c66, lk-7745a3f9-2388-42fb-9c31-fbbd745b99db, lk-bb354aa1-b5b0-4b8a-8f40-4f69c4e8fb38, lk-c1199f17-3760-4e31-bd8e-80f8403dc965, lk-c7ba8a78-b745-4e42-9ba7-4e2452e544a9, lk-cd165db8-0212-405c-8ecb-9bf99fd43936)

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

### eu-construction-products-regulation-2024-3110 p-7a3354b6acd775a90c590c84 (context by lk-7745a3f9-2388-42fb-9c31-fbbd745b99db)

```text
c)
de fabrikant aan de eisen van artikel 22, leden 5, 6 en 7, heeft voldaan.
4. Wanneer een gemachtigde vaststelt dat er sprake is van een in lid 3 van dit artikel bedoelde non-conformiteit, verzoekt hij de fabrikant te handelen overeenkomstig artikel 22, leden 11 en 12.
```

### eu-construction-products-regulation-2024-3110 p-fc15bd1e9519519555fa95ef (cited by lk-7745a3f9-2388-42fb-9c31-fbbd745b99db)

```text
Artikel 24
Verplichtingen van importeurs
1. Importeurs mogen alleen producten in de handel brengen die aan de voorschriften van deze verordening voldoen.
2. Alvorens een product in de handel te brengen, zorgt de importeur ervoor dat de naleving van de toepasselijke voorschriften door het product en de prestaties van het product met betrekking tot de relevante essentiële kenmerken overeenkomstig artikel 22, leden 1 en 2, door de fabrikant werden aangetoond.
De importeur zorgt ervoor dat:
a)
de fabrikant de in artikel 22, lid 3, bedoelde technische documentatie heeft opgesteld;
b)
het product voorzien is van de CE-markering en van de etikettering overeenkomstig artikel 22, lid 9;
c)
het product vergezeld gaat van de prestatie- en conformiteitsverklaring dan wel dat de verklaring beschikbaar is overeenkomstig artikel 16, lid 1 of 2, en
d)
de fabrikant aan de eisen van artikel 22, leden 5, 6 en 7, heeft voldaan.
3. De importeur controleert of het gebruik van het product door de fabrikant is aangegeven, en zorgt ervoor dat het product vergezeld gaat van de algemene productinformatie, een gebruiksaanwijzing en veiligheidsinformatie zoals vermeld in bijlage IV, in een door de betrokken lidstaat bepaalde taal of, bij ontstentenis daarvan, in een taal die de gebruikers gemakkelijk kunnen begrijpen. De importeur toont de klanten, voordat zij door een verkoopovereenkomst gebonden zijn, op zichtbare wijze de informatie die op grond van deze verordening of geharmoniseerde technische specificaties moet worden verstrekt, ook in het geval van verkoop op afstand.
4. Gedurende de periode dat een product onder zijn verantwoordelijkheid valt, zorgt de importeur ervoor dat de opslag- en vervoersomstandigheden de conformiteit met de prestatie- en conformiteitsverklaring of de naleving van andere voorschriften van deze verordening niet in het gedrang brengen.
5. Indien een importeur van mening is of redenen heeft om aan te nemen dat een product niet conform de prestatie- en conformiteitsverklaring is of niet voldoet aan andere toepasselijke voorschriften van deze verordening, brengt de importeur het product niet in de handel zolang het niet in overeenstemming is met de bijgevoegde prestatie- en conformiteitsverklaring en aan de andere toepasselijke voorschriften van deze verordening voldoet, of zolang de prestatie- en conformiteitsverklaring niet is gecorrigeerd. Wanneer het product een risico vertoont, brengt de importeur bovendien de fabrikant en de verantwoordelijke bevoegde nationale autoriteit daarvan op de hoogte.
6. De importeur vermeldt zijn naam, geregistreerde handelsnaam of geregistreerde merknaam, vestigingsplaats, contactadres en, indien beschikbaar, elektronische communicatiemiddelen hetzij op het product, of wanneer dat niet mogelijk is, op de verpakking of in een bij het product gevoegd document.
7. De importeur onderzoekt klachten en houdt zo nodig een register bij van klachten, non-conforme producten en uit de handel genomen of teruggeroepen producten, en houdt de fabrikanten en distributeurs op de hoogte van dat toezicht.
8. Importeurs die van mening zijn of redenen hebben om aan te nemen dat een door hen in de handel gebracht product niet conform zijn aangegeven prestaties is of niet aan andere toepasselijke voorschriften van deze verordening voldoet, nemen onmiddellijk de nodige corrigerende maatregelen om dat product conform te maken of zo nodig uit de handel te nemen of terug te roepen. Wanneer het product een risico inhoudt, brengen importeurs bovendien de bevoegde nationale autoriteiten van de lidstaten waar zij het product op de markt hebben aangeboden daarvan onmiddellijk op de hoogte, waarbij zij in het bijzonder de niet-conformiteit en alle genomen corrigerende maatregelen uitvoerig beschrijven.
9. Importeurs die aan eindgebruikers verkopen, voldoen ook aan de verplichtingen die op distributeurs rusten.
```

### eu-construction-products-regulation-2024-3110 p-3eda4c6eea7433151e5a475c (context by lk-7745a3f9-2388-42fb-9c31-fbbd745b99db)

```text
Artikel 25
Verplichtingen van distributeurs
1. Distributeurs die producten op de markt aanbieden, betrachten de nodige zorgvuldigheid in verband met de voorschriften van deze verordening.
2. Alvorens een product op de markt aan te bieden, controleren distributeurs of:
a)
het product indien vereist voorzien is van de CE-markering en van de etikettering overeenkomstig artikel 22, lid 9;
b)
het product indien vereist vergezeld gaat van een prestatie- en conformiteitsverklaring, dan wel of de verklaring beschikbaar is overeenkomstig artikel 16, lid 2;
c)
het product vergezeld gaat van de algemene productinformatie, een gebruiksaanwijzing en veiligheidsinformatie overeenkomstig artikel 22, lid 6, in een taal die de eindgebruikers in de lidstaat waar het product op de markt zal worden aangeboden, gemakkelijk kunnen begrijpen;
d)
de fabrikant en de importeur aan de eisen van artikel 22, leden 5 en 7, respectievelijk artikel 24, lid 6, hebben voldaan.
3. De distributeur toont de klanten voordat zij door een verkoopovereenkomst gebonden zijn, op zichtbare wijze de informatie die op grond van deze verordening moet worden verstrekt, ook in het geval van verkoop op afstand.
4. Indien een distributeur van mening is of redenen heeft om aan te nemen dat een product niet conform zijn aangegeven prestaties is of niet aan andere toepasselijke voorschriften van deze verordening voldoet, biedt de distributeur het product niet op de markt aan zolang het niet conform de bijgevoegde prestatie- en conformiteitsverklaring is en niet aan de andere toepasselijke voorschriften van deze verordening voldoet. Wanneer het product een risico vertoont, brengt de distributeur bovendien de fabrikant en de verantwoordelijke bevoegde nationale autoriteiten daarvan op de hoogte.
5. Gedurende de periode dat een product onder zijn verantwoordelijkheid valt, zorgt de distributeur ervoor dat de opslag- en vervoersomstandigheden de conformiteit van het product met zijn aangegeven prestaties en de naleving van andere toepasselijke voorschriften van deze verordening niet in het gedrang brengen.
6. Een distributeur die van mening is of redenen heeft om aan te nemen dat een door hem op de markt aangeboden product niet conform zijn aangegeven prestaties is of niet aan andere toepasselijke voorschriften van deze verordening voldoet, zorgt ervoor dat de nodige corrigerende maatregelen worden genomen om dat product conform te maken of zo nodig uit de handel te nemen of terug te roepen. Wanneer het product een risico inhoudt, brengt de distributeur bovendien de bevoegde nationale autoriteiten van de lidstaten waar hij het product op de markt heeft aangeboden daarvan onmiddellijk op de hoogte, waarbij hij in het bijzonder de niet-conformiteit en alle genomen corrigerende maatregelen gedetailleerd beschrijft.
```

### eu-construction-products-regulation-2024-3110 p-9e020d608720c08c66aa47db (context by lk-bb354aa1-b5b0-4b8a-8f40-4f69c4e8fb38, lk-c1199f17-3760-4e31-bd8e-80f8403dc965)

```text
“producttype”: het abstracte model van afzonderlijke producten, dat wordt bepaald door het beoogde gebruik en een reeks kenmerken die elke wijziging met betrekking tot de prestaties of de naleving van de in of in overeenstemming met deze verordening vastgestelde productvereisten uitsluiten, waarbij identieke producten van verschillende fabrikanten tot verschillende producttypen behoren;
28)
“stand van de techniek”: een manier om een bepaald doel te bereiken die ofwel de meest doeltreffende en geavanceerde is, ofwel die benadert, of een manier die momenteel mogelijk is door toepassing van gangbare technologieën, ongeacht of dat de technologisch meest geavanceerde oplossing is;
29)
“recycling”: recycling zoals gedefinieerd in artikel 3, punt 17, van Richtlijn 2008/98/EG;
30)
“fulfilmentdienstverlener”: een fulfilmentdienstverlener zoals gedefinieerd in artikel 3, punt 11, van Verordening (EU) 2019/1020;
31)
“productfamilie”: alle producttypen die behoren tot een van de in bijlage VII vermelde families;
32)
“productcategorie”: een subgroep van de producttypen van een bepaalde productfamilie die de producttypen omvat die een bepaald beoogd gebruik gemeen hebben, zoals gespecificeerd in geharmoniseerde technische specificaties of Europese beoordelingsdocumenten;
33)
“productiecontrole in de fabriek”: de gedocumenteerde, voortdurende en interne productiecontrole in een productie-installatie met betrekking tot bepaalde parameters of kwaliteitsaspecten, die de specifieke kenmerken van een respectieve productfamilie of -categorie en productieprocessen weerspiegelen, en die gericht is op de bestendigheid van de prestaties of op de voortdurende conformiteit met de productvereisten, uitgevoerd overeenkomstig bijlage IX;
34)
“importeur”: een importeur zoals gedefinieerd in artikel 3, punt 9, van Verordening (EU) 2019/1020;
35)
“distributeur”: een natuurlijke of rechtspersoon in de toeleveringsketen, anders dan de fabrikant of de importeur, die een product op de markt aanbiedt, onder meer door producten in het kader van een handelsactiviteit, al dan niet tegen betaling, aan klanten of installateurs te koop, te huur of in huurkoop aan te bieden of producten uit te stallen, onder meer via verkoop op afstand;
36)
“gemachtigde”: een in de Unie gevestigde natuurlijke persoon of rechtspersoon die bij schriftelijk mandaat door een fabrikant is gemachtigd om namens die fabrikant nader omschreven taken te vervullen in verband met de verplichtingen van de fabrikant uit hoofde van deze verordening;
37)
```

### eu-construction-products-regulation-2024-3110 p-6408277dac016b3d4a0500f1 (cited by lk-bb354aa1-b5b0-4b8a-8f40-4f69c4e8fb38, lk-c1199f17-3760-4e31-bd8e-80f8403dc965)

```text
“afzonderlijk vervaardigd”: het feit dat, vanwege de specificaties van de klant, het productieproces moet worden aangepast ten opzichte van alle andere producten die door de betrokken marktdeelnemer voor andere klanten worden vervaardigd;
38)
“micro-onderneming”: een micro-onderneming zoals gedefinieerd in artikel 2, lid 3, van de bijlage bij Aanbeveling 2003/361/EG van de Commissie (23);
39)
“als maatwerk vervaardigd”: het feit dat er, vanwege de specificaties van de klant, sprake is van een verschil in afmetingen of materiaal ten opzichte van alle andere producten die door de betrokken marktdeelnemer voor andere klanten worden vervaardigd;
40)
“permalink”: een internetlink naar een website die zowel wat inhoud als adres betreft stabiel is (“URL”);
41)
“gegevensdrager”: een streepjescode, een tweedimensionaal symbool of een ander medium voor automatische vergaring van identificatiegegevens dat met een apparaat kan worden gelezen;
42)
“geharmoniseerde technische specificaties”: de geharmoniseerde prestatienormen die verplicht zijn gesteld voor de toepassing van deze verordening overeenkomstig artikel 5, lid 8, de in artikel 6, lid 1, bedoelde uitvoeringshandelingen en de in artikel 7, lid 1, artikel 9, lid 3, en artikel 10, lid 2, bedoelde gedelegeerde handelingen;
43)
“Europese normalisatieorganisatie”: een Europese normalisatieorganisatie zoals gedefinieerd in artikel 2, punt 8, van Verordening (EU) nr. 1025/2012;
44)
“niet-seriematig productieproces”: een proces dat noch hoofdzakelijk is geautomatiseerd noch hoofdzakelijk wordt uitgevoerd met behulp van assemblagelijntechnieken, noch heel vaak wordt herhaald in vergelijking met het productievolume door de betrokken marktdeelnemer of de marktdeelnemers die deel uitmaken van dezelfde groep ondernemingen, onder de gezamenlijke zeggenschap van een natuurlijke of rechtspersoon, of onder dezelfde organisatiestructuur;
45)
“uit de handel nemen”: het uit de handel nemen zoals gedefinieerd in artikel 3, punt 23, van Verordening (EU) 2019/1020;
46)
“terugroepen”: het terugroepen zoals gedefinieerd in artikel 3, punt 22, van Verordening (EU) 2019/1020;
47)
```

### eu-construction-products-regulation-2024-3110 p-68917095a03f269d5fddb656 (context by lk-bb354aa1-b5b0-4b8a-8f40-4f69c4e8fb38, lk-c1199f17-3760-4e31-bd8e-80f8403dc965, lk-cd165db8-0212-405c-8ecb-9bf99fd43936)

```text
“onlinemarktplaats”: een aanbieder van een tussenhandelsdienst die gebruikmaakt van een online interface waarmee klanten overeenkomsten op afstand met marktdeelnemers kunnen sluiten voor de verkoop van producten;
48)
“online interface”: een online interface zoals gedefinieerd in artikel 3, punt 15, van Verordening (EU) 2019/1020;
49)
“leverancier”: een natuurlijke of rechtspersoon die grondstoffen, intermediaire producten of gebruikte producten levert aan fabrikanten of aan andere personen die grondstoffen, intermediaire producten of gebruikte producten aan fabrikanten leveren;
50)
“dienstverlener”: een natuurlijke of rechtspersoon die een dienst verleent aan een fabrikant of een leverancier van een belangrijk onderdeel, op voorwaarde dat de dienst relevant is voor de vervaardiging van producten, met inbegrip van het ontwerp ervan of, in het geval van gebruikte producten, de de-installatie ervan;
51)
“accreditatie”: accreditatie zoals gedefinieerd in artikel 2, punt 10, van Verordening (EG) nr. 765/2008;
52)
“markttoezichtautoriteit”: een markttoezichtautoriteit zoals gedefinieerd in artikel 3, punt 4, van Verordening (EU) 2019/1020;
53)
“levenscyclus”: de opeenvolgende en onderling gerelateerde fasen van de levensduur van een product, vanaf de aanschaf van de grondstof of de opwekking uit natuurlijke hulpbronnen, of, in het geval van producten die eerder in bouwwerken zijn verwerkt, vanaf de laatste de-installatie uit het bouwwerk, tot de definitieve verwijdering;
54)
“centraal contactpunt”: de instantie die is aangewezen als aanspreekpunt voor contacten met de Commissie en andere lidstaten over kwesties in verband met bouwproducten;
55)
“aangemelde instantie”: een conformiteitsbeoordelingsinstantie die gemachtigd is taken van derden bij het beoordelings- en verificatieproces uit hoofde van deze verordening te verrichten en die naar behoren is aangemeld;
56)
“aanmeldende autoriteit”: de enige overheidsinstantie die belast is met de aanmelding van en het toezicht op aangemelde instanties, die wordt aangewezen overeenkomstig deze verordening;
57)
```

### eu-construction-products-regulation-2024-3110 p-b7b42960d84f0e265c4c0031 (context by lk-bb354aa1-b5b0-4b8a-8f40-4f69c4e8fb38, lk-c1199f17-3760-4e31-bd8e-80f8403dc965)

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

### eu-construction-products-regulation-2024-3110 p-d280928a2a8c580ab0ff56da (cited by lk-bb354aa1-b5b0-4b8a-8f40-4f69c4e8fb38, lk-c1199f17-3760-4e31-bd8e-80f8403dc965)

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

### eu-construction-products-regulation-2024-3110 p-6c6e992fbe69df93d9286223 (context by lk-bb354aa1-b5b0-4b8a-8f40-4f69c4e8fb38, lk-c1199f17-3760-4e31-bd8e-80f8403dc965)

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

### eu-construction-products-regulation-2024-3110 p-a15a9059c4e1af7f0f0083fe (context by lk-bb354aa1-b5b0-4b8a-8f40-4f69c4e8fb38, lk-c1199f17-3760-4e31-bd8e-80f8403dc965; excerpt; retrieve the complete passage with source.passages)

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

### eu-construction-products-regulation-2024-3110 p-605ace412d54f9157b190f01 (context by lk-cd165db8-0212-405c-8ecb-9bf99fd43936)

```text
Artikel 23
Verplichtingen van gemachtigden
1. Een in de Unie gevestigde fabrikant kan door middel van een schriftelijk mandaat een in de Unie gevestigde natuurlijke of rechtspersoon als enige gemachtigde aanwijzen. Een fabrikant die niet in de Unie is gevestigd, wijst één gemachtigde aan.
De opstelling van technische documentatie maakt geen deel uit van het mandaat van de gemachtigde.
2. De gemachtigde voert de taken uit die gespecificeerd zijn in het mandaat dat hij van de fabrikant heeft ontvangen. Het mandaat laat de gemachtigde toe ten minste het volgende te doen:
a)
de prestatie- en conformiteitsverklaring en de technische documentatie ter beschikking van de bevoegde nationale autoriteiten houden;
b)
op een met redenen omkleed verzoek van een bevoegde nationale autoriteit aan die autoriteit alle benodigde informatie en documentatie verstrekken om aan te tonen dat een product conform zijn aangegeven prestaties is en aan andere toepasselijke voorschriften van deze verordening voldoet;
c)
de overeenkomst beëindigen indien de fabrikant in strijd heeft gehandeld met zijn verplichtingen uit hoofde van deze verordening en de fabrikant, de bevoegde nationale autoriteiten van de lidstaten waar het product in de handel wordt gebracht en de bevoegde nationale autoriteit van zijn eigen vestigingsplaats daarvan in kennis stellen;
d)
wanneer er redenen zijn om aan te nemen dat een product niet conform is of een risico vormt, de fabrikant, de bevoegde nationale autoriteiten van de lidstaten waar de producten in de handel worden gebracht en de bevoegde nationale autoriteit van de gemachtigde daarvan in kennis stellen, en
e)
op verzoek van de bevoegde nationale autoriteiten medewerking verlenen aan eventueel genomen maatregelen om risico’s van producten die onder het mandaat van de gemachtigde vallen, te elimineren en om non-conformiteiten van die producten te verhelpen.
3. De gemachtigde controleert aan de hand van documentatie of:
a)
het product voorzien is van de CE-markering en van de etikettering overeenkomstig artikel 22, lid 9;
b)
het product vergezeld gaat van een prestatie- en conformiteitsverklaring dan wel of die verklaring beschikbaar is overeenkomstig artikel 16, lid 1 of 2, en
```

### eu-construction-products-regulation-2024-3110 p-84e8025ecc55928f351bd65f (cited by lk-cd165db8-0212-405c-8ecb-9bf99fd43936)

```text
“technischebeoordelingsinstantie” of “TBI”: een overeenkomstig deze verordening aangewezen instantie die Europese technische beoordelingen aflevert op basis van Europese beoordelingsdocumenten;
58)
“aanwijzende autoriteit”: de enige overheidsinstantie die belast is met de aanwijzing van en het toezicht op TBI’s in een lidstaat, die wordt aangewezen overeenkomstig deze verordening;
59)
“product dat een risico vormt”: een product dat, om het even wanneer tijdens de gehele levenscyclus ervan, inherent een negatief effect kan hebben op de gezondheid en veiligheid van personen, het milieu of het voldoen aan de fundamentele eisen voor bouwwerken wanneer het in die werken wordt verwerkt, in een mate die, rekening houdend met de stand van de techniek, verder gaat dan wat redelijk en aanvaardbaar wordt geacht in verhouding tot het beoogde gebruik ervan en onder normale of redelijkerwijs te verwachten gebruiksomstandigheden;
60)
“product dat een ernstig risico vormt”: een product dat een ernstig risico vormt zoals gedefinieerd in artikel 3, punt 20, van Verordening (EU) 2019/1020;
61)
“bijproduct”: een bijproduct in de zin van artikel 5 van Richtlijn 2008/98/EG;
62)
“recycleerbaarheid”: het vermogen van een materiaal of product om doeltreffend en efficiënt te worden gescheiden, ingezameld, gesorteerd en geaggregeerd in specifieke afvalstromen om te worden gerecycled tot secundaire grondstoffen en tegelijkertijd het kwaliteits- of functionaliteitsverlies in vergelijking met de primaire grondstof tot een minimum te beperken;
63)
“crisisrelevante goederen”: crisisrelevante goederen zoals gedefinieerd in artikel 3, punt 6), van Verordening (EU) 2024/2747 van het Europees Parlement en de Raad (24);
64)
“noodfase voor de interne markt”: noodfase voor de interne markt zoals gedefinieerd in artikel 3, punt 3), van Verordening (EU) 2024/2747;
```

### eu-construction-products-regulation-2024-3110 p-beeea5eba69581b7c5cfa682 (context by lk-cd165db8-0212-405c-8ecb-9bf99fd43936)

```text
Artikel 4
Werkplan en voorbereidende fase voor de ontwikkeling van geharmoniseerde technische specificaties
1. De Commissie wordt ondersteund door een deskundigengroep (de “deskundigengroep voor het acquis bouwproductenverordening”). De deskundigengroep voor het acquis bouwproductenverordening bestaat op zijn minst uit door de lidstaten aangewezen deskundigen en vertegenwoordigers van Europese normalisatieorganisaties en van relevante Europese organisaties van belanghebbenden die financiering van de Unie ontvangen uit hoofde van Verordening (EU) nr. 1025/2012. De deskundigengroep voor het acquis bouwproductenverordening ondersteunt de Commissie bij de verwerking van verzoeken van de lidstaten om harmonisatie op Unieniveau door middel van geharmoniseerde technische specificaties. De deskundigengroep voor het acquis bouwproductenverordening staat de Commissie met name bij bij het opstellen en bijwerken van een werkplan voor de ontwikkeling van geharmoniseerde technische specificaties, bij het voorbereiden van de technische inhoud van geharmoniseerde technische specificaties, bij het nemen van besluiten over de noodzaak om procedures in te leiden met betrekking tot geharmoniseerde technische specificaties die tekortkomingen vertonen, niet beschikbaar zijn of niet geschikt zijn om onmiddellijke regelgevingsbehoeften te dekken, en bij het bepalen van de opname van gebruikte producten in geharmoniseerde technische specificaties.
2. Na raadpleging van de deskundigengroep voor het acquis bouwproductenverordening stelt de Commissie een werkplan op voor de ontwikkeling van geharmoniseerde technische specificaties voor de in bijlage VII vermelde productfamilies, met inbegrip van productvereisten alsook algemene productinformatie, gebruiksaanwijzingen en veiligheidsinformatie, voor ten minste de volgende periode van drie jaar. Voor de bepaling van de prioriteiten van het werkplan maakt de Commissie gebruik van een transparante en evenwichtige methode, die samen met het werkplan wordt bekendgemaakt. Die methode weerspiegelt ten minste de regelgevingsbehoeften van de lidstaten, de veiligheidskwesties in verband met bouwwerken en -producten en de doelstellingen van de Unie op het gebied van klimaat en circulaire economie.
De Commissie maakt het eerste werkplan uiterlijk op 8 januari 2026 bekend.
De Commissie vernieuwt en actualiseert het werkplan ten minste om de drie jaar. Zij maakt het werkplan voor de volgende periode van drie jaar, een jaar voordat het actuele werkplan afloopt, bekend.
De Commissie informeert het Europees Parlement en de lidstaten jaarlijks over de bij de uitvoering van het werkplan geboekte vooruitgang.
Indien de Commissie van mening is dat zij de in het werkplan bepaalde doelstellingen niet kan verwezenlijken, past zij het werkplan zonder onnodige vertraging dienovereenkomstig aan en brengt zij het Europees Parlement en de lidstaten op de hoogte van de redenen daarvoor.
3. Op basis van het uit hoofde van lid 2 vastgestelde werkplan delen de lidstaten de Commissie en de deskundigengroep voor het acquis bouwproductenverordening de essentiële kenmerken mee die zij voor een productfamilie of -categorie vereisen, met de beoordelingsmethoden, drempelniveaus of prestatieklassen, alsook de productvereisten, die zij noodzakelijk achten.
Wanneer de lidstaten hun regelgevingsbehoeften op grond van de eerste alinea meedelen aan de Commissie, neemt de Commissie die op of geeft zij de redenen op waarom dat niet mogelijk is.
4. Op basis van de in bijlage I vermelde fundamentele eisen voor bouwwerken en rekening houdend met de regelgevingsbehoeften die de lidstaten overeenkomstig lid 3 van dit artikel hebben meegedeeld, alsook met de veiligheids-, milieu-, circulariteits- en klimaatdoelstellingen van de Unie, stelt de Commissie, met de steun van de deskundigengroep voor het acquis bouwproductenverordening, vast welke technische aspecten nodig zijn om normalisatieverzoeken op te stellen, met inbegrip van de relevante essentiële kenmerken. Die essentiële kenmerken en de in bijlage II opgenomen lijst van vooraf bepaalde essentiële milieukenmerken vormen de basis voor de opstelling van de in artikel 5, lid 2, bedoelde normalisatieverzoeken en de in artikel 6, lid 1, bedoelde uitvoeringshandelingen.
5. De Commissie zorgt ervoor dat essentiële kenmerken onder geharmoniseerde technische specificaties vallen, voor zover de ontwikkeling van dergelijke specificaties in technisch en economisch opzicht evenredig is.
6. De Commissie stelt, met de steun van de deskundigengroep voor het acquis bouwproductenverordening, de in artikel 7 bedoelde productvereisten en andere geharmoniseerde technische specificaties vast en bepaalt of gebruikte producten onder een normalisatieverzoek of een geharmoniseerde technische specificatie moeten vallen of daarvan moeten worden uitgesloten. De deskundigengroep voor het acquis bouwproductenverordening wordt met spoed geraadpleegd over kennisgevingen van de lidstaten die overeenkomstig artikel 11, lid 5, zijn gedaan.
7. De Commissie is bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen tot wijziging van:
a)
de lijst van vooraf bepaalde essentiële milieukenmerken in bijlage II om die aan te passen aan de technische vooruitgang en nieuwe milieurisico’s en om te voldoen aan de prioriteiten die op grond van lid 2 van dit artikel zijn vastgesteld op basis van de regelgevingsbehoeften van de lidstaten;
b)
de in bijlage VII vermelde productfamilies, om die aan te passen aan de technische vooruitgang en aan de regelgevingsbehoeften van de lidstaten.
```

