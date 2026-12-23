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
  "seconds": 13.4,
  "detail": "run by the remote factory executor at 4bb247056439eb4027882cbb19ec8263be83c099"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.4,
  "detail": "run by the remote factory executor at 4bb247056439eb4027882cbb19ec8263be83c099"
 }
]
```

## lk-ef496290-482c-45ee-a93f-370c657108b8

- inputSha256: `453bdab4c4eeba2096a99988cb65011ea08c927150bbc9036a6e9ec2913bd752`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-3eda4c6eea7433151e5a475c (context), eu-construction-products-regulation-2024-3110/p-d1512e4a32292b17e4d355bd (cited), eu-construction-products-regulation-2024-3110/p-ea0fe084b3a4294199c4de02 (cited), eu-construction-products-regulation-2024-3110/p-83b8c5dd4bfa25640bccb3a8 (context), eu-construction-products-regulation-2024-3110/p-7722e71ec22463df2ae39136 (context), eu-construction-products-regulation-2024-3110/p-03b40845f39c9fa6a288216c (cited), eu-construction-products-regulation-2024-3110/p-5067b230d2c4acb54322596e (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (context), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ef496290-482c-45ee-a93f-370c657108b8","kind":"obligation","title":"CPR Article 26: manufacturer-role triggers for economic operators","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d1512e4a32292b17e4d355bd","quote":"Importeurs of distributeurs worden voor de toepassing van deze verordening beschouwd als een fabrikant en moeten voldoen aan de verplichtingen van de fabrikant op grond van artikel 22 wanneer:"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d1512e4a32292b17e4d355bd","quote":"zij een product onder hun eigen naam of merknaam in de handel brengen;"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d1512e4a32292b17e4d355bd","quote":"zij een product opzettelijk zodanig wijzigen of wanneer het product onopzettelijk zodanig wordt gewijzigd dat de conformiteit met de prestatie- en conformiteitsverklaring dan wel met de eisen van deze verordening of de eisen die overeenkomstig deze verordening zijn vastgesteld, in het gedrang kan komen;"},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d1512e4a32292b17e4d355bd","quote":"zij een product op de markt aanbieden met een aangegeven gebruik dat verschilt van het aangegeven gebruik dat de fabrikant in het beoordelings- en verificatieproces heeft aangegeven;"},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d1512e4a32292b17e4d355bd","quote":"zij voor het product kenmerken vermelden die afwijken van de door de fabrikant aangegeven kenmerken, of"},{"id":"e6","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d1512e4a32292b17e4d355bd","quote":"zij ervoor kiezen de rol van fabrikant op zich te nemen."},{"id":"e7","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d1512e4a32292b17e4d355bd","quote":"Lid 1 is ook van toepassing op een marktdeelnemer die de volgende producten in de handel brengt:"},{"id":"e8","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d1512e4a32292b17e4d355bd","quote":"een gebruikt product dat onder een geharmoniseerde technische specificatie valt die bepalingen betreffende gebruikte producten bevat;"},{"id":"e9","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d1512e4a32292b17e4d355bd","quote":"een gebruikt product dat niet onder een geharmoniseerde technische specificatie met bepalingen betreffende gebruikte producten valt en niet eerder in de Unie in de handel is gebracht;"},{"id":"e10","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d1512e4a32292b17e4d355bd","quote":"een geherproduceerd product."},{"id":"e11","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-ea0fe084b3a4294199c4de02","quote":"Lid 1 is niet van toepassing wanneer de marktdeelnemer uitsluitend:"},{"id":"e12","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-ea0fe084b3a4294199c4de02","quote":"vertalingen van door de fabrikant verstrekte informatie toevoegt;"},{"id":"e13","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-ea0fe084b3a4294199c4de02","quote":"de buitenverpakking vervangt van een reeds in de handel gebracht product, met inbegrip van het wijzigen van de grootte van de verpakking, indien het opnieuw verpakken zodanig plaatsvindt dat de oorspronkelijke toestand van het product daardoor niet kan worden beïnvloed en dat de bij deze verordening vereiste informatie nog steeds correct wordt verstrekt."},{"id":"e14","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-ea0fe084b3a4294199c4de02","quote":"Een marktdeelnemer die de in lid 3 vermelde activiteiten verricht, stelt de fabrikant of zijn gemachtigde daarvan in kennis, ongeacht of die marktdeelnemer eigenaar van de producten is of diensten verleent."},{"id":"e15","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-ea0fe084b3a4294199c4de02","quote":"De marktdeelnemer voert de herverpakking op dusdanige wijze uit dat noch de oorspronkelijke toestand van het product, noch de conformiteit van het product met deze verordening daardoor wordt beïnvloed en dat de bij deze verordening vereiste informatie nog steeds correct wordt verstrekt."},{"id":"e16","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-03b40845f39c9fa6a288216c","quote":"De verplichtingen van marktdeelnemers uit hoofde van dit hoofdstuk zijn alleen van toepassing op producten die onder een geharmoniseerde technische specificatie vallen of op producten die op basis van een Europese technische beoordeling een CE-markering hebben gekregen."},{"id":"e17","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"De in de hoofdstukken I tot en met III vastgestelde vereisten en verplichtingen voor marktdeelnemers zijn alleen van toepassing op een bepaalde productfamilie of een bepaalde productcategorie binnen een dergelijke familie vanaf één jaar na de datum van vaststelling van een in artikel 5, lid 8, bedoelde uitvoeringshandeling die een geharmoniseerde norm verplicht stelt of een in artikel 6, lid 1, bedoelde uitvoeringshandeling die betrekking heeft op die productfamilie of -categorie, tenzij in de uitvoeringshandeling een latere toepassingsdatum is vastgesteld."},{"id":"e18","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Marktdeelnemers kunnen er niettemin voor kiezen die geharmoniseerde technische specificaties vanaf de inwerkingtreding ervan toe te passen door de procedure te volgen die tot een prestatie- en conformiteitsverklaring leidt."}],"actor":{"text":"Importer or distributor under paragraph 1, or an economic operator placing a qualifying used or remanufactured product on the market under paragraph 2.","evidenceIds":["e1","e7"]},"action":{"text":"Treated as a manufacturer and must fulfil the manufacturer obligations in Article 22.","evidenceIds":["e1","e7"]},"conditions":[{"text":"Alternative triggers under paragraph 1 (OR): an importer or distributor places a product on the market under its own name or brand; intentionally modifies it or it is unintentionally modified in a way that could affect conformity; makes it available with a declared use different from the manufacturer's assessed and verified use; claims characteristics different from the manufacturer's declared characteristics; or chooses to assume the manufacturer's role.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},{"text":"Alternatively, paragraph 2 applies to an economic operator placing on the market a used product covered by a harmonised technical specification with used-product provisions; a used product not covered by such a specification and not previously placed on the Union market; or a remanufactured product (OR).","evidenceIds":["e7","e8","e9","e10"]},{"text":"Article 20(1): only products covered by a harmonised technical specification or CE-marked on the basis of a European technical assessment.","evidenceIds":["e16"]}],"exceptions":[{"text":"Paragraph 1 does not apply when the economic operator exclusively adds translations of manufacturer information or replaces outer packaging of an already marketed product (including changing package size) in a way that cannot affect its original condition and still correctly supplies required information.","evidenceIds":["e11","e12","e13"]},{"text":"The paragraph 3 activities remain subject to notifying the manufacturer or authorised representative; repackaging must preserve original condition and conformity and keep required information correct under paragraph 4.","evidenceIds":["e14","e15"]}],"timing":[{"text":"Article 95(9): the relevant Chapter I–III obligations apply to the product family or category one year after adoption of the Article 5(8) or Article 6(1) implementing act, unless it specifies a later application date. Economic operators may instead opt into the new harmonised technical specifications from their entry into force by following the declaration of performance and conformity procedure.","evidenceIds":["e17","e18"]}],"limitations":["Archived Dutch CPR text as published; package rq-fe90abdb231098dfe13292eeb1992892. Conditions describe two alternative actor/trigger groups subject to the common product scope, timing and applicable exceptions. Mere purchase or routine installation is not itself a stated manufacturer-role trigger; assess actual market role and conformity effects.","Article 96 general application date does not determine individual product-family activation. Product-specific implementing acts, actual effective dates, and full Article 22 obligations require verification before any executable rule. Previous formal review remains in Git history, bound to the unchanged predecessor digest."]}
```

## lk-ff0826a1-c398-4426-8f6e-4047a42c6754

- inputSha256: `ad806e2a676b6cc711888073f6503ea8feee641867fe3e079a76cc3b3d986d97`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-fc15bd1e9519519555fa95ef (cited), eu-construction-products-regulation-2024-3110/p-3eda4c6eea7433151e5a475c (cited), eu-construction-products-regulation-2024-3110/p-d1512e4a32292b17e4d355bd (context), eu-construction-products-regulation-2024-3110/p-4a5f43c6d8d146dc04d6abe7 (context), eu-construction-products-regulation-2024-3110/p-7b6fac3248b1310607b1d59e (cited), eu-construction-products-regulation-2024-3110/p-1124c7816862a4b1c03d93b1 (context), eu-construction-products-regulation-2024-3110/p-7a3354b6acd775a90c590c84 (context), eu-construction-products-regulation-2024-3110/p-7722e71ec22463df2ae39136 (context), eu-construction-products-regulation-2024-3110/p-03b40845f39c9fa6a288216c (cited), eu-construction-products-regulation-2024-3110/p-5067b230d2c4acb54322596e (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (context), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ff0826a1-c398-4426-8f6e-4047a42c6754","kind":"obligation","title":"CPR Article 25: distributor pre-market checks","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-3eda4c6eea7433151e5a475c","quote":"Alvorens een product op de markt aan te bieden, controleren distributeurs of:"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-3eda4c6eea7433151e5a475c","quote":"het product indien vereist voorzien is van de CE-markering en van de etikettering overeenkomstig artikel 22, lid 9;"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-3eda4c6eea7433151e5a475c","quote":"het product indien vereist vergezeld gaat van een prestatie- en conformiteitsverklaring, dan wel of de verklaring beschikbaar is overeenkomstig artikel 16, lid 2;"},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-3eda4c6eea7433151e5a475c","quote":"het product vergezeld gaat van de algemene productinformatie, een gebruiksaanwijzing en veiligheidsinformatie overeenkomstig artikel 22, lid 6, in een taal die de eindgebruikers in de lidstaat waar het product op de markt zal worden aangeboden, gemakkelijk kunnen begrijpen;"},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-3eda4c6eea7433151e5a475c","quote":"de fabrikant en de importeur aan de eisen van artikel 22, leden 5 en 7, respectievelijk artikel 24, lid 6, hebben voldaan."},{"id":"e6","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7b6fac3248b1310607b1d59e","quote":"De fabrikant zorgt ervoor dat op zijn producten een fabrieksspecifieke unieke identificatiecode van het producttype en, indien beschikbaar, een partij- of serienummer worden aangebracht dat gemakkelijk zichtbaar en leesbaar is voor de gebruikers."},{"id":"e7","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7b6fac3248b1310607b1d59e","quote":"Uiterlijk 18 maanden na de datum van inwerkingtreding van de in artikel 75, lid 1, bedoelde gedelegeerde handeling stelt de fabrikant een in artikel 76 bedoeld digitaal productpaspoort beschikbaar via het in artikel 75 bedoelde systeem voor een digitaal productpaspoort voor de bouw, verbonden met een gegevensdrager zoals bedoeld in artikel 18, lid 2, punt g)."},{"id":"e8","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7b6fac3248b1310607b1d59e","quote":"Om transparantie voor gebruikers te waarborgen en duurzame producten te bevorderen, is de Commissie bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen om deze verordening aan te vullen door specifieke etiketteringsvoorschriften inzake ecologische duurzaamheid vast te stellen voor bepaalde productfamilies en -categorieën wanneer aan de volgende voorwaarden is voldaan:"},{"id":"e9","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-fc15bd1e9519519555fa95ef","quote":"De importeur vermeldt zijn naam, geregistreerde handelsnaam of geregistreerde merknaam, vestigingsplaats, contactadres en, indien beschikbaar, elektronische communicatiemiddelen hetzij op het product, of wanneer dat niet mogelijk is, op de verpakking of in een bij het product gevoegd document."},{"id":"e10","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-fc15bd1e9519519555fa95ef","quote":"Importeurs die aan eindgebruikers verkopen, voldoen ook aan de verplichtingen die op distributeurs rusten."},{"id":"e11","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-03b40845f39c9fa6a288216c","quote":"De verplichtingen van marktdeelnemers uit hoofde van dit hoofdstuk zijn alleen van toepassing op producten die onder een geharmoniseerde technische specificatie vallen of op producten die op basis van een Europese technische beoordeling een CE-markering hebben gekregen."},{"id":"e12","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"De in de hoofdstukken I tot en met III vastgestelde vereisten en verplichtingen voor marktdeelnemers zijn alleen van toepassing op een bepaalde productfamilie of een bepaalde productcategorie binnen een dergelijke familie vanaf één jaar na de datum van vaststelling van een in artikel 5, lid 8, bedoelde uitvoeringshandeling die een geharmoniseerde norm verplicht stelt of een in artikel 6, lid 1, bedoelde uitvoeringshandeling die betrekking heeft op die productfamilie of -categorie, tenzij in de uitvoeringshandeling een latere toepassingsdatum is vastgesteld."},{"id":"e13","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Marktdeelnemers kunnen er niettemin voor kiezen die geharmoniseerde technische specificaties vanaf de inwerkingtreding ervan toe te passen door de procedure te volgen die tot een prestatie- en conformiteitsverklaring leidt."}],"actor":{"text":"Distributor; Article 24(9) also applies distributor obligations to importers selling to end users.","evidenceIds":["e1","e10"]},"action":{"text":"Before making a product available on the market, check (a) required CE marking and Article 22(9) labelling; (b) required accompanying declaration of performance and conformity or its availability under Article 16(2); (c) accompanying general product information, instructions and safety information under Article 22(6) in a language easily understood by end users in the destination Member State; and (d) manufacturer compliance with Article 22(5) and (7) and importer compliance with Article 24(6).","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"CE marking, ecological sustainability labelling and declaration checks are where required; specific Article 22(9) sustainability labels depend on applicable delegated acts for the family or category.","evidenceIds":["e2","e3","e8"]},{"text":"For the Article 25(2)(d) cross-check, Article 22(5) includes factory-specific product-type identification and batch or serial number if available; check importer identification and contact details under Article 24(6), where an importer is involved.","evidenceIds":["e5","e6","e9"]},{"text":"Article 20(1): only products covered by a harmonised technical specification or CE-marked on the basis of a European technical assessment.","evidenceIds":["e11"]}],"timing":[{"text":"Before making a product available on the market.","evidenceIds":["e1"]},{"text":"The Article 22(7) manufacturer digital product passport duty has its own deadline: no later than 18 months after the Article 75(1) delegated act enters into force; do not treat it as an immediate universal distributor check.","evidenceIds":["e5","e7"]},{"text":"Article 95(9): the relevant Chapter I–III obligations apply to the product family or category one year after adoption of the Article 5(8) or Article 6(1) implementing act, unless it specifies a later application date. Economic operators may instead opt into the new harmonised technical specifications from their entry into force by following the declaration of performance and conformity procedure.","evidenceIds":["e12","e13"]}],"limitations":["Archived Dutch CPR text as published; package rq-fe90abdb231098dfe13292eeb1992892. Scope is Article 25(2), not the separate distributor duties under paragraphs 1 and 3–6. Article 22(5) and 24(6) include placement and other details; read the complete referenced paragraphs before implementing a checklist.","A contractor is not automatically a distributor: assess the actual market role. Verify the product-specific Article 95(9) implementing act, Article 22(9) delegated act, Article 75(1) delegated act, and applicable dates before applying the checks. No executable rule or verified product-specific date. Previous formal review remains in Git history, bound to the predecessor digest."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-construction-products-regulation-2024-3110 p-3eda4c6eea7433151e5a475c (cited by lk-ef496290-482c-45ee-a93f-370c657108b8, lk-ff0826a1-c398-4426-8f6e-4047a42c6754)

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

### eu-construction-products-regulation-2024-3110 p-d1512e4a32292b17e4d355bd (cited by lk-ef496290-482c-45ee-a93f-370c657108b8, lk-ff0826a1-c398-4426-8f6e-4047a42c6754)

```text
Artikel 26
Gevallen waarin de verplichtingen van fabrikanten van toepassing zijn op importeurs en distributeurs
1. Importeurs of distributeurs worden voor de toepassing van deze verordening beschouwd als een fabrikant en moeten voldoen aan de verplichtingen van de fabrikant op grond van artikel 22 wanneer:
a)
zij een product onder hun eigen naam of merknaam in de handel brengen;
b)
zij een product opzettelijk zodanig wijzigen of wanneer het product onopzettelijk zodanig wordt gewijzigd dat de conformiteit met de prestatie- en conformiteitsverklaring dan wel met de eisen van deze verordening of de eisen die overeenkomstig deze verordening zijn vastgesteld, in het gedrang kan komen;
c)
zij een product op de markt aanbieden met een aangegeven gebruik dat verschilt van het aangegeven gebruik dat de fabrikant in het beoordelings- en verificatieproces heeft aangegeven;
d)
zij voor het product kenmerken vermelden die afwijken van de door de fabrikant aangegeven kenmerken, of
e)
zij ervoor kiezen de rol van fabrikant op zich te nemen.
2. Lid 1 is ook van toepassing op een marktdeelnemer die de volgende producten in de handel brengt:
a)
een gebruikt product dat onder een geharmoniseerde technische specificatie valt die bepalingen betreffende gebruikte producten bevat;
b)
een gebruikt product dat niet onder een geharmoniseerde technische specificatie met bepalingen betreffende gebruikte producten valt en niet eerder in de Unie in de handel is gebracht;
c)
een geherproduceerd product.
```

### eu-construction-products-regulation-2024-3110 p-ea0fe084b3a4294199c4de02 (cited by lk-ef496290-482c-45ee-a93f-370c657108b8)

```text
3. Lid 1 is niet van toepassing wanneer de marktdeelnemer uitsluitend:
a)
vertalingen van door de fabrikant verstrekte informatie toevoegt;
b)
de buitenverpakking vervangt van een reeds in de handel gebracht product, met inbegrip van het wijzigen van de grootte van de verpakking, indien het opnieuw verpakken zodanig plaatsvindt dat de oorspronkelijke toestand van het product daardoor niet kan worden beïnvloed en dat de bij deze verordening vereiste informatie nog steeds correct wordt verstrekt.
4. Een marktdeelnemer die de in lid 3 vermelde activiteiten verricht, stelt de fabrikant of zijn gemachtigde daarvan in kennis, ongeacht of die marktdeelnemer eigenaar van de producten is of diensten verleent. De marktdeelnemer voert de herverpakking op dusdanige wijze uit dat noch de oorspronkelijke toestand van het product, noch de conformiteit van het product met deze verordening daardoor wordt beïnvloed en dat de bij deze verordening vereiste informatie nog steeds correct wordt verstrekt. De marktdeelnemer betracht de nodige zorgvuldigheid met betrekking tot de verplichtingen van deze verordening.
```

### eu-construction-products-regulation-2024-3110 p-83b8c5dd4bfa25640bccb3a8 (context by lk-ef496290-482c-45ee-a93f-370c657108b8)

```text
Artikel 27
Verplichtingen van fulfilmentdienstverleners
1. Wanneer fulfilmentdienstverleners bijdragen tot het op de markt aanbieden van een product, handelen zij met de nodige zorgvuldigheid in verband met de verplichtingen van deze verordening.
2. Een fulfilmentdienstverlener zorgt ervoor dat de door de fabrikant of de importeur verstrekte etikettering en documenten beschikbaar zijn of bij het product gevoegd zijn, in het bijzonder:
a)
de CE-markering en de etikettering zoals bedoeld in artikel 22, lid 9;
b)
de prestatie- en conformiteitsverklaring;
c)
de algemene productinformatie, de gebruiksaanwijzing en de veiligheidsinformatie zoals bedoeld in artikel 22, lid 6.
3. Een fulfilmentdienstverlener zorgt ervoor dat de omstandigheden tijdens opslag, verpakking, adressering of verzending de conformiteit van een product met zijn aangegeven prestaties en de naleving van andere toepasselijke voorschriften van deze verordening niet in het gedrang brengen. Fabrikanten of importeurs van bouwproducten verstrekken hun fulfilmentdienstverleners de gedetailleerde informatie die nodig is om de veilige opslag, verpakking, adressering of verzending en de verdere werking van het product te waarborgen.
4. Fulfilmentdienstverleners verlenen steun bij het uit de handel nemen of terugroepen van producten, ongeacht of dat door markttoezichtautoriteiten, fabrikanten, gemachtigden of importeurs op gang is gebracht.
5. Indien een fulfilmentdienstverlener van mening is of redenen heeft om aan te nemen dat het product niet conform de prestatie- en conformiteitsverklaring is of niet voldoet aan andere toepasselijke voorschriften van deze verordening, ondersteunt hij het op de markt aanbieden van het product niet zolang het product niet in overeenstemming is met de relevante prestatie- en conformiteitsverklaring of niet aan andere toepasselijke voorschriften van deze verordening voldoet, of zolang de prestatie- en conformiteitsverklaring niet is gecorrigeerd. Wanneer het product een risico vertoont, brengt de fulfilmentdienstverlener bovendien de fabrikant en de verantwoordelijke bevoegde nationale autoriteit daarvan op de hoogte.
```

### eu-construction-products-regulation-2024-3110 p-7722e71ec22463df2ae39136 (context by lk-ef496290-482c-45ee-a93f-370c657108b8, lk-ff0826a1-c398-4426-8f6e-4047a42c6754)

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

### eu-construction-products-regulation-2024-3110 p-03b40845f39c9fa6a288216c (cited by lk-ef496290-482c-45ee-a93f-370c657108b8, lk-ff0826a1-c398-4426-8f6e-4047a42c6754)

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

### eu-construction-products-regulation-2024-3110 p-5067b230d2c4acb54322596e (context by lk-ef496290-482c-45ee-a93f-370c657108b8, lk-ff0826a1-c398-4426-8f6e-4047a42c6754)

```text
Artikel 21
Rechten van fabrikanten
1. Een fabrikant heeft het recht om van zijn leveranciers en dienstverleners om de informatie te verzoeken die nodig is met betrekking tot hun producten om aan zijn verplichtingen uit hoofde van deze verordening te voldoen.
2. Indien de fabrikant onderworpen is aan taken van derden die door een aangemelde instantie worden uitgevoerd, heeft de fabrikant het recht zijn leveranciers of dienstverleners te verzoeken dat zij die aangemelde instantie toegang verlenen tot hun documentatie en tot hun bedrijfsruimten, voor zover de aangemelde instantie die toegang nodig heeft om haar taken uit te voeren.
3. De in lid 1 vastgestelde rechten zijn ook van toepassing op een fabrikant die een gebruikt of geherproduceerd product in de handel brengt ten aanzien van de leverancier van het gebruikte product, met inbegrip van de de-installateur, indien van toepassing. De vereiste informatie kan informatie omvatten over het eerdere gebruik van het product en over het proces van de de-installatie ervan, maar is daar niet toe beperkt.
4. Een fabrikant heeft het recht zijn leveranciers en dienstverleners te verzoeken om de uit hoofde van artikel 15, lid 2, vereiste gegevens en berekeningen met betrekking tot de gedane leveringen of geleverde diensten, met inbegrip van de nodige valideringsverslagen die door een aangemelde instantie zijn afgegeven.
```

### eu-construction-products-regulation-2024-3110 p-b00b697c73e5c88ab1c28501 (context by lk-ef496290-482c-45ee-a93f-370c657108b8, lk-ff0826a1-c398-4426-8f6e-4047a42c6754)

```text
Artikel 94
Intrekking
Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040.
Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar deze verordening en worden gelezen volgens de in bijlage XI bij deze verordening opgenomen concordantietabel.
```

### eu-construction-products-regulation-2024-3110 p-a0e7fd422e46bd34110ee851 (cited by lk-ef496290-482c-45ee-a93f-370c657108b8, lk-ff0826a1-c398-4426-8f6e-4047a42c6754)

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

### eu-construction-products-regulation-2024-3110 p-d092721a41fab0b38bc03787 (context by lk-ef496290-482c-45ee-a93f-370c657108b8, lk-ff0826a1-c398-4426-8f6e-4047a42c6754)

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

### eu-construction-products-regulation-2024-3110 p-fc15bd1e9519519555fa95ef (cited by lk-ff0826a1-c398-4426-8f6e-4047a42c6754)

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

### eu-construction-products-regulation-2024-3110 p-4a5f43c6d8d146dc04d6abe7 (context by lk-ff0826a1-c398-4426-8f6e-4047a42c6754)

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

### eu-construction-products-regulation-2024-3110 p-7b6fac3248b1310607b1d59e (cited by lk-ff0826a1-c398-4426-8f6e-4047a42c6754)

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

### eu-construction-products-regulation-2024-3110 p-1124c7816862a4b1c03d93b1 (context by lk-ff0826a1-c398-4426-8f6e-4047a42c6754)

```text
de wijze waarop het etiket moet worden getoond aan klanten, ook in het geval van verkoop op afstand;
d)
indien passend, de elektronische middelen die moeten worden gebruikt om etiketten te genereren.
11. Een fabrikant die van mening is of redenen heeft om aan te nemen dat een door hem in de handel gebracht product niet conform zijn aangegeven prestaties is of niet aan de eisen van deze verordening voldoet, neemt onmiddellijk de nodige corrigerende maatregelen om ervoor te zorgen dat dat wel het geval is of het product zo nodig uit de handel te nemen of terug te roepen. Wanneer het probleem verband houdt met een geleverde component of een extern verleende dienst, stelt de fabrikant de leverancier of dienstverlener en de bevoegde nationale autoriteit van de fabrikant daarvan in kennis.
12. Indien het product een risico vormt, stelt de fabrikant alle gemachtigden, importeurs, distributeurs, fulfilmentdienstverleners en onlinemarktplaatsen die bij de distributie betrokken zijn, alsook de bevoegde nationale autoriteiten van de lidstaten waar de fabrikant of — voor zover hem bekend — andere marktdeelnemers het product op de markt hebben aangeboden zonder onnodige vertraging en ten laatste binnen drie werkdagen daarvan in kennis. De fabrikant verstrekt daartoe alle nuttige details en specificeert met name het type non-conformiteit, de frequentie van de ongevallen of incidenten en de genomen of aanbevolen corrigerende maatregelen. In geval van risico’s die worden veroorzaakt door producten die al in handen zijn van een eindgebruiker of consument die niet rechtstreeks kan worden geïdentificeerd of benaderd, verspreidt de fabrikant informatie over passende maatregelen om de risico’s weg te nemen of, indien dat niet mogelijk is, te beperken, via de media en andere passende kanalen, waarbij een zo breed mogelijk bereik wordt gewaarborgd. In geval van een ernstig risico moet de fabrikant het product op eigen kosten uit de handel nemen en terugroepen.
```

### eu-construction-products-regulation-2024-3110 p-7a3354b6acd775a90c590c84 (context by lk-ff0826a1-c398-4426-8f6e-4047a42c6754)

```text
c)
de fabrikant aan de eisen van artikel 22, leden 5, 6 en 7, heeft voldaan.
4. Wanneer een gemachtigde vaststelt dat er sprake is van een in lid 3 van dit artikel bedoelde non-conformiteit, verzoekt hij de fabrikant te handelen overeenkomstig artikel 22, leden 11 en 12.
```

