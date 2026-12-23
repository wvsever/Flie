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
  "seconds": 9.6,
  "detail": "run by the remote factory executor at 4bb247056439eb4027882cbb19ec8263be83c099"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.6,
  "detail": "run by the remote factory executor at 4bb247056439eb4027882cbb19ec8263be83c099"
 }
]
```

## lk-05378dd6-112b-421f-b610-2c3643d9d536

- inputSha256: `d7de072765661b3fecf16857f050347204e839da4dcbb300f8f9ba74491252f1`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-7722e71ec22463df2ae39136 (context), eu-construction-products-regulation-2024-3110/p-03b40845f39c9fa6a288216c (cited), eu-construction-products-regulation-2024-3110/p-5067b230d2c4acb54322596e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-05378dd6-112b-421f-b610-2c3643d9d536","kind":"definition","title":"CPR Article 20: scope of economic operator duties","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-03b40845f39c9fa6a288216c","quote":"De verplichtingen van marktdeelnemers uit hoofde van dit hoofdstuk zijn alleen van toepassing op producten die onder een geharmoniseerde technische specificatie vallen of op producten die op basis van een Europese technische beoordeling een CE-markering hebben gekregen."}],"actor":{"text":"Economic operator","evidenceIds":["e1"]},"action":{"text":"Determine whether duties of Chapter III apply.","evidenceIds":["e1"]},"conditions":[{"text":"Products covered by harmonised technical specification or CE marked on the basis of European technical assessment.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.","Verify Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates before applying requirements. A contractor is not automatically an economic operator subject to every manufacturer duty. No verified product-specific effective period or executable rule."]}
```

## lk-0cfd2bf4-f7b5-48a4-90f2-4c2954ea11c2

- inputSha256: `b1c2cedeaee57f218f4a827e79f87a5fc33bcf04384a67350c74393951d34112`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-7b6fac3248b1310607b1d59e (context), eu-construction-products-regulation-2024-3110/p-1124c7816862a4b1c03d93b1 (cited), eu-construction-products-regulation-2024-3110/p-605ace412d54f9157b190f01 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0cfd2bf4-f7b5-48a4-90f2-4c2954ea11c2","kind":"obligation","title":"CPR Article 22(11): immediate corrective action","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-1124c7816862a4b1c03d93b1","quote":"11. Een fabrikant die van mening is of redenen heeft om aan te nemen dat een door hem in de handel gebracht product niet conform zijn aangegeven prestaties is of niet aan de eisen van deze verordening voldoet, neemt onmiddellijk de nodige corrigerende maatregelen om ervoor te zorgen dat dat wel het geval is of het product zo nodig uit de handel te nemen of terug te roepen. Wanneer het probleem verband houdt met een geleverde component of een extern verleende dienst, stelt de fabrikant de leverancier of dienstverlener en de bevoegde nationale autoriteit van de fabrikant daarvan in kennis."}],"actor":{"text":"Manufacturer","evidenceIds":["e1"]},"action":{"text":"Take immediate corrective measures for products believed non-conforming, including withdrawal or recall where necessary; notify supplier or service provider and national authority where the problem concerns a supplied component or externally provided service.","evidenceIds":["e1"]},"timing":[{"text":"Immediately.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-53b3d735-f2b4-4f20-9ada-92fce9f29a4f

- inputSha256: `e11d5c81eec0fbc4883efc50fe579ec333ade17b58d2f8f9ca65caed080be2db`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-d27db463c9c43826ba194f26 (context), eu-construction-products-regulation-2024-3110/p-7f6ff00a4480a3f58230b268 (cited), eu-construction-products-regulation-2024-3110/p-8901699a91abd21595c31ecf (context)

```json
{"schemaVersion":"1.1.0","id":"lk-53b3d735-f2b4-4f20-9ada-92fce9f29a4f","kind":"deadline","title":"CPR Article 15(2): environmental calculation software updates","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7f6ff00a4480a3f58230b268","quote":"2. De prestatie- en conformiteitsverklaring bevat de prestaties inzake ecologische duurzaamheid van het product gedurende de levenscyclus met betrekking tot de in bijlage II vermelde vooraf bepaalde essentiële milieukenmerken voor de aangegeven kenmerken. De prestaties omvatten de gebruikte of waarschijnlijk te gebruiken verpakking en worden berekend aan de hand van de meest recente versie van de software die gratis beschikbaar is op de website van de Commissie."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7f6ff00a4480a3f58230b268","quote":"Updates van de in de eerste alinea bedoelde software worden één jaar na de bekendmaking ervan verplicht voor de toepassing van deze verordening. Dergelijke software-updates kunnen vanaf de datum van bekendmaking vrijwillig worden toegepast."}],"actor":{"text":"Manufacturer","evidenceIds":["e1","e2"]},"action":{"text":"Use the Commission software for lifecycle environmental performance; updates become mandatory after the specified interval.","evidenceIds":["e1","e2"]},"timing":[{"text":"One year after publication of an update; voluntary use from publication.","evidenceIds":["e1","e2"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-5c743219-1b8c-496c-9e45-93fbf0d39a10

- inputSha256: `27ba722296fed6f8d385324ac890dead96fc34a128a87b77dfed874975ba62a9`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-7b6fac3248b1310607b1d59e (context), eu-construction-products-regulation-2024-3110/p-1124c7816862a4b1c03d93b1 (cited), eu-construction-products-regulation-2024-3110/p-605ace412d54f9157b190f01 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5c743219-1b8c-496c-9e45-93fbf0d39a10","kind":"deadline","title":"CPR Article 22(12): product risk notification","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-1124c7816862a4b1c03d93b1","quote":"12. Indien het product een risico vormt, stelt de fabrikant alle gemachtigden, importeurs, distributeurs, fulfilmentdienstverleners en onlinemarktplaatsen die bij de distributie betrokken zijn, alsook de bevoegde nationale autoriteiten van de lidstaten waar de fabrikant of — voor zover hem bekend — andere marktdeelnemers het product op de markt hebben aangeboden zonder onnodige vertraging en ten laatste binnen drie werkdagen daarvan in kennis. De fabrikant verstrekt daartoe alle nuttige details en specificeert met name het type non-conformiteit, de frequentie van de ongevallen of incidenten en de genomen of aanbevolen corrigerende maatregelen. In geval van risico’s die worden veroorzaakt door producten die al in handen zijn van een eindgebruiker of consument die niet rechtstreeks kan worden geïdentificeerd of benaderd, verspreidt de fabrikant informatie over passende maatregelen om de risico’s weg te nemen of, indien dat niet mogelijk is, te beperken, via de media en andere passende kanalen, waarbij een zo breed mogelijk bereik wordt gewaarborgd. In geval van een ernstig risico moet de fabrikant het product op eigen kosten uit de handel nemen en terugroepen."}],"actor":{"text":"Manufacturer","evidenceIds":["e1"]},"action":{"text":"Notify relevant distribution participants and competent national authorities about product risks, with details of non-conformity, incidents and corrective measures.","evidenceIds":["e1"]},"timing":[{"text":"Without undue delay and no later than three working days.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-67ab6757-5e1c-4baa-84c0-341aa8d8a111

- inputSha256: `7288066a0c228c6c51b6e5cd06c94db832f2375f682d8032cd3d50add430475b`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-5067b230d2c4acb54322596e (context), eu-construction-products-regulation-2024-3110/p-4a5f43c6d8d146dc04d6abe7 (cited), eu-construction-products-regulation-2024-3110/p-7b6fac3248b1310607b1d59e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-67ab6757-5e1c-4baa-84c0-341aa8d8a111","kind":"obligation","title":"CPR Article 22(2): manufacturer declaration and CE marking","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-4a5f43c6d8d146dc04d6abe7","quote":"2. Wanneer de conformiteit van een product met de toepasselijke eisen en de prestaties ervan met betrekking tot de in lid 1 van dit artikel bedoelde essentiële kenmerken zijn aangetoond overeenkomstig het toepasselijke beoordelings- en verificatiesysteem of de toepasselijke beoordelings- en verificatiesystemen van bijlage IX, stelt de fabrikant een prestatie- en conformiteitsverklaring op overeenkomstig de artikelen 13 tot en met 15, brengt hij de CE-markering aan overeenkomstig de artikelen 17 en 18 en, indien van toepassing, zorgt hij voor de beschikbaarheid van reserveonderdelen die niet algemeen op de markt verkrijgbaar zijn, zoals bedoeld in lid 8 van dit artikel, en brengt hij de etikettering aan op grond van lid 9 van dit artikel."}],"actor":{"text":"Manufacturer","evidenceIds":["e1"]},"action":{"text":"After demonstrating performance and conformity using the applicable Annex IX system, prepare the declaration and affix CE marking, plus conditional spare-part availability and labelling.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-683dfdbf-dc3f-4d3e-ace4-7f880b0ad4a9

- inputSha256: `642aefb5137023d28d7e62a24c5ff2602edee39a0a2dc2409593d0c3cbbe71de`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-473e6802876bd2bc83f6a2d1 (context), eu-construction-products-regulation-2024-3110/p-5a4a80a74904e25d677d44aa (cited), eu-construction-products-regulation-2024-3110/p-8d457abf9cd25801e50e3abf (context)

```json
{"schemaVersion":"1.1.0","id":"lk-683dfdbf-dc3f-4d3e-ace4-7f880b0ad4a9","kind":"prohibition","title":"CPR Article 11(2): national market-access restrictions and use rules","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-5a4a80a74904e25d677d44aa","quote":"2. De lidstaten nemen de geharmoniseerde zone in acht in hun nationale wettelijke en bestuursrechtelijke maatregelen en verbieden noch belemmeren het op de markt aanbieden van de onder die zone vallende producten wanneer die producten in overeenstemming zijn met deze verordening. De lidstaten stellen geen andere essentiële kenmerken en bijbehorende beoordelingsmethoden of productvereisten vast dan degene die zijn opgenomen in de geharmoniseerde technische specificaties."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-5a4a80a74904e25d677d44aa","quote":"De geharmoniseerde zone doet geen afbreuk aan het recht van de lidstaten om nationale voorschriften vast te stellen voor het gebruik van producten waarvoor geharmoniseerde technische specificaties gelden. Beoordelingsmethoden en systemen voor de beoordeling en verificatie die zijn opgenomen in dergelijke nationale vereisten moeten in overeenstemming zijn met de toepasselijke geharmoniseerde technische specificaties."}],"actor":{"text":"Member State","evidenceIds":["e1","e2"]},"action":{"text":"Do not prohibit or impede making compliant harmonised-zone products available on the market or set additional essential characteristics, associated assessment methods or product requirements beyond the harmonised specifications.","evidenceIds":["e1","e2"]},"conditions":[{"text":"National product-use rules remain possible; their assessment methods and systems must comply with applicable harmonised specifications.","evidenceIds":["e1","e2"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-b9cbda1ceed651839f59458d4f602379. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-a62bc821-b31c-46c5-853a-718bdf3e448b

- inputSha256: `2967c3f350b56aeb2ce87d7a003b1172dffdafa43b7022486b52b275f6bde347`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-d27db463c9c43826ba194f26 (context), eu-construction-products-regulation-2024-3110/p-7f6ff00a4480a3f58230b268 (cited), eu-construction-products-regulation-2024-3110/p-8901699a91abd21595c31ecf (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a62bc821-b31c-46c5-853a-718bdf3e448b","kind":"obligation","title":"CPR Article 15(1): declaration content","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7f6ff00a4480a3f58230b268","quote":"1. De prestatie- en conformiteitsverklaring wordt opgesteld volgens het model in bijlage V. In de prestatie- en conformiteitsverklaring worden de prestaties van producten geformuleerd met betrekking tot hun essentiële kenmerken overeenkomstig de relevante geharmoniseerde technische specificaties of het Europees beoordelingsdocument."}],"actor":{"text":"Manufacturer","evidenceIds":["e1"]},"action":{"text":"Use the Annex V model and declare product performance for essential characteristics under applicable harmonised specifications or the EAD.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b8d7a2c2-7f6f-4f29-b5ab-1b9f1f8d4a9d

- inputSha256: `94750e2b5f229a8db04f9b78978196b090572e219f130d77a2bf637dbcbb29cf`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-479f7d3b1359e68a87205541 (context), eu-construction-products-regulation-2024-3110/p-7722e71ec22463df2ae39136 (cited), eu-construction-products-regulation-2024-3110/p-03b40845f39c9fa6a288216c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b8d7a2c2-7f6f-4f29-b5ab-1b9f1f8d4a9d","kind":"prohibition","title":"CPR Article 19(4): additional performance claims","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7722e71ec22463df2ae39136","quote":"4. Wanneer een product onder geharmoniseerde technische specificaties valt, mogen claims over de prestaties ervan met betrekking tot de essentiële kenmerken die in die geharmoniseerde technische specificaties zijn vastgesteld, alleen elders dan in de prestatie- en conformiteitsverklaring bijkomend worden verstrekt indien zij al in de prestatie- en conformiteitsverklaring worden verstrekt."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7722e71ec22463df2ae39136","quote":"De eerste alinea geldt niet voor situaties waarin overeenkomstig artikel 14 geen prestatie- en conformiteitsverklaring is opgesteld."}],"actor":{"text":"Economic operator","evidenceIds":["e1","e2"]},"action":{"text":"Only make additional performance claims elsewhere for covered essential characteristics if already stated in the declaration.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Products covered by harmonised technical specifications.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Does not apply where no declaration has been drawn up in accordance with Article 14.","evidenceIds":["e1","e2"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-c7ba8a78-b745-4e42-9ba7-4e2452e544a9

- inputSha256: `6881c0885809e241b9c4d12aa47df4e68bb9f65365cf9eb969e102a4243bdb0f`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-4a5f43c6d8d146dc04d6abe7 (context), eu-construction-products-regulation-2024-3110/p-7b6fac3248b1310607b1d59e (cited), eu-construction-products-regulation-2024-3110/p-1124c7816862a4b1c03d93b1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c7ba8a78-b745-4e42-9ba7-4e2452e544a9","kind":"obligation","title":"CPR Article 22(5): product traceability identifiers","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7b6fac3248b1310607b1d59e","quote":"5. De fabrikant zorgt ervoor dat op zijn producten een fabrieksspecifieke unieke identificatiecode van het producttype en, indien beschikbaar, een partij- of serienummer worden aangebracht dat gemakkelijk zichtbaar en leesbaar is voor de gebruikers. Indien dat wegens de aard van het product onmogelijk is, wordt de vereiste informatie op een aangebracht etiket, op de verpakking of, indien ook dat niet mogelijk is, in een bij het product gevoegd document vermeld."}],"actor":{"text":"Manufacturer","evidenceIds":["e1"]},"action":{"text":"Provide a manufacturer-specific unique product-type identification code and, if available, a batch or serial number, visible and legible to users.","evidenceIds":["e1"]},"exceptions":[{"text":"Where impossible due to the product's nature, provide required information on a label, packaging or, if that too is impossible, an accompanying document.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-f2b8a112-c2b8-45be-982f-a4231554254d

- inputSha256: `ecb544d8738dd792597eda01b9a91ff028c6553ab0f701717cb8a16abfc0a44f`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-d27db463c9c43826ba194f26 (context), eu-construction-products-regulation-2024-3110/p-7f6ff00a4480a3f58230b268 (cited), eu-construction-products-regulation-2024-3110/p-8901699a91abd21595c31ecf (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (context), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f2b8a112-c2b8-45be-982f-a4231554254d","kind":"deadline","title":"CPR Article 15(3): staged environmental characteristics","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7f6ff00a4480a3f58230b268","quote":"3. De prestatie- en conformiteitsverklaring heeft ten minste betrekking op de prestaties van een product gedurende de levenscyclus met betrekking tot de volgende essentiële kenmerken:"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7f6ff00a4480a3f58230b268","quote":"de essentiële kenmerken in de punten a) tot en met d) van bijlage II, vanaf 8 januari 2026;"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7f6ff00a4480a3f58230b268","quote":"de essentiële kenmerken in de punten e) tot en met m) van bijlage II, vanaf 9 januari 2030;"},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7f6ff00a4480a3f58230b268","quote":"de essentiële kenmerken in de punten n) tot en met s) van bijlage II, vanaf 9 januari 2032."},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"De in de hoofdstukken I tot en met III vastgestelde vereisten en verplichtingen voor marktdeelnemers zijn alleen van toepassing op een bepaalde productfamilie of een bepaalde productcategorie binnen een dergelijke familie vanaf één jaar na de datum van vaststelling van een in artikel 5, lid 8, bedoelde uitvoeringshandeling die een geharmoniseerde norm verplicht stelt of een in artikel 6, lid 1, bedoelde uitvoeringshandeling die betrekking heeft op die productfamilie of -categorie, tenzij in de uitvoeringshandeling een latere toepassingsdatum is vastgesteld."}],"actor":{"text":"Manufacturer","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Include the lifecycle performance characteristics from Annex II in the declaration according to the staged dates.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Subject to product-family activation under Article 95(9) and the applicable declaration requirements.","evidenceIds":["e1","e5"]}],"timing":[{"text":"Annex II a–d: 8 January 2026; e–m: 9 January 2030; n–s: 9 January 2032.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-construction-products-regulation-2024-3110 p-7722e71ec22463df2ae39136 (cited by lk-05378dd6-112b-421f-b610-2c3643d9d536, lk-b8d7a2c2-7f6f-4f29-b5ab-1b9f1f8d4a9d)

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

### eu-construction-products-regulation-2024-3110 p-03b40845f39c9fa6a288216c (cited by lk-05378dd6-112b-421f-b610-2c3643d9d536, lk-b8d7a2c2-7f6f-4f29-b5ab-1b9f1f8d4a9d)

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

### eu-construction-products-regulation-2024-3110 p-5067b230d2c4acb54322596e (context by lk-05378dd6-112b-421f-b610-2c3643d9d536, lk-67ab6757-5e1c-4baa-84c0-341aa8d8a111)

```text
Artikel 21
Rechten van fabrikanten
1. Een fabrikant heeft het recht om van zijn leveranciers en dienstverleners om de informatie te verzoeken die nodig is met betrekking tot hun producten om aan zijn verplichtingen uit hoofde van deze verordening te voldoen.
2. Indien de fabrikant onderworpen is aan taken van derden die door een aangemelde instantie worden uitgevoerd, heeft de fabrikant het recht zijn leveranciers of dienstverleners te verzoeken dat zij die aangemelde instantie toegang verlenen tot hun documentatie en tot hun bedrijfsruimten, voor zover de aangemelde instantie die toegang nodig heeft om haar taken uit te voeren.
3. De in lid 1 vastgestelde rechten zijn ook van toepassing op een fabrikant die een gebruikt of geherproduceerd product in de handel brengt ten aanzien van de leverancier van het gebruikte product, met inbegrip van de de-installateur, indien van toepassing. De vereiste informatie kan informatie omvatten over het eerdere gebruik van het product en over het proces van de de-installatie ervan, maar is daar niet toe beperkt.
4. Een fabrikant heeft het recht zijn leveranciers en dienstverleners te verzoeken om de uit hoofde van artikel 15, lid 2, vereiste gegevens en berekeningen met betrekking tot de gedane leveringen of geleverde diensten, met inbegrip van de nodige valideringsverslagen die door een aangemelde instantie zijn afgegeven.
```

### eu-construction-products-regulation-2024-3110 p-7b6fac3248b1310607b1d59e (cited by lk-0cfd2bf4-f7b5-48a4-90f2-4c2954ea11c2, lk-5c743219-1b8c-496c-9e45-93fbf0d39a10, lk-67ab6757-5e1c-4baa-84c0-341aa8d8a111, lk-c7ba8a78-b745-4e42-9ba7-4e2452e544a9)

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

### eu-construction-products-regulation-2024-3110 p-1124c7816862a4b1c03d93b1 (cited by lk-0cfd2bf4-f7b5-48a4-90f2-4c2954ea11c2, lk-5c743219-1b8c-496c-9e45-93fbf0d39a10, lk-c7ba8a78-b745-4e42-9ba7-4e2452e544a9)

```text
de wijze waarop het etiket moet worden getoond aan klanten, ook in het geval van verkoop op afstand;
d)
indien passend, de elektronische middelen die moeten worden gebruikt om etiketten te genereren.
11. Een fabrikant die van mening is of redenen heeft om aan te nemen dat een door hem in de handel gebracht product niet conform zijn aangegeven prestaties is of niet aan de eisen van deze verordening voldoet, neemt onmiddellijk de nodige corrigerende maatregelen om ervoor te zorgen dat dat wel het geval is of het product zo nodig uit de handel te nemen of terug te roepen. Wanneer het probleem verband houdt met een geleverde component of een extern verleende dienst, stelt de fabrikant de leverancier of dienstverlener en de bevoegde nationale autoriteit van de fabrikant daarvan in kennis.
12. Indien het product een risico vormt, stelt de fabrikant alle gemachtigden, importeurs, distributeurs, fulfilmentdienstverleners en onlinemarktplaatsen die bij de distributie betrokken zijn, alsook de bevoegde nationale autoriteiten van de lidstaten waar de fabrikant of — voor zover hem bekend — andere marktdeelnemers het product op de markt hebben aangeboden zonder onnodige vertraging en ten laatste binnen drie werkdagen daarvan in kennis. De fabrikant verstrekt daartoe alle nuttige details en specificeert met name het type non-conformiteit, de frequentie van de ongevallen of incidenten en de genomen of aanbevolen corrigerende maatregelen. In geval van risico’s die worden veroorzaakt door producten die al in handen zijn van een eindgebruiker of consument die niet rechtstreeks kan worden geïdentificeerd of benaderd, verspreidt de fabrikant informatie over passende maatregelen om de risico’s weg te nemen of, indien dat niet mogelijk is, te beperken, via de media en andere passende kanalen, waarbij een zo breed mogelijk bereik wordt gewaarborgd. In geval van een ernstig risico moet de fabrikant het product op eigen kosten uit de handel nemen en terugroepen.
```

### eu-construction-products-regulation-2024-3110 p-605ace412d54f9157b190f01 (context by lk-0cfd2bf4-f7b5-48a4-90f2-4c2954ea11c2, lk-5c743219-1b8c-496c-9e45-93fbf0d39a10)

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

### eu-construction-products-regulation-2024-3110 p-d27db463c9c43826ba194f26 (context by lk-53b3d735-f2b4-4f20-9ada-92fce9f29a4f, lk-a62bc821-b31c-46c5-853a-718bdf3e448b, lk-f2b8a112-c2b8-45be-982f-a4231554254d)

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

### eu-construction-products-regulation-2024-3110 p-7f6ff00a4480a3f58230b268 (cited by lk-53b3d735-f2b4-4f20-9ada-92fce9f29a4f, lk-a62bc821-b31c-46c5-853a-718bdf3e448b, lk-f2b8a112-c2b8-45be-982f-a4231554254d)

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

### eu-construction-products-regulation-2024-3110 p-8901699a91abd21595c31ecf (context by lk-53b3d735-f2b4-4f20-9ada-92fce9f29a4f, lk-a62bc821-b31c-46c5-853a-718bdf3e448b, lk-f2b8a112-c2b8-45be-982f-a4231554254d)

```text
Artikel 16
Verstrekken van de prestatie- en conformiteitsverklaring
1. De fabrikant verstrekt langs elektronische weg een kopie van de prestatie- en conformiteitsverklaring van elk product dat op de markt wordt aangeboden, tenzij de verklaring is opgenomen in een digitaal productpaspoort dat voldoet aan de voorwaarden van artikel 76 en beschikbaar is via het overeenkomstig artikel 75 opgezette systeem voor een digitaal productpaspoort voor de bouw.
Indien echter een partij van hetzelfde product aan een enkele gebruiker wordt geleverd, mag die vergezeld gaan van één enkel exemplaar van de prestatie- en conformiteitsverklaring.
2. In afwijking van lid 1 van dit artikel mag een fabrikant de in artikel 13, lid 1, bedoelde prestatie- en conformiteitsverklaring beschikbaar stellen op een website, mits de fabrikant aan alle volgende voorwaarden voldoet:
a)
hij zorgt ervoor dat de inhoud van de prestatie- en conformiteitsverklaring op de website beschikbaar wordt gesteld in een elektronisch formaat dat niet kan worden gewijzigd;
b)
hij verstrekt de prestatie- en conformiteitsverklaring in een voor mensen leesbaar en machineleesbaar formaat en hij biedt de mogelijkheid aan om een exemplaar te downloaden in een algemeen leesbaar formaat;
c)
hij zorgt ervoor dat de website waar de prestatie- en conformiteitsverklaring ter beschikking wordt gesteld, wordt gecontroleerd en onderhouden, zodat de website en de prestatie- en conformiteitsverklaringen continu beschikbaar zijn voor ontvangers van het bouwproduct;
d)
hij zorgt ervoor dat de afnemers van bouwproducten kosteloos toegang hebben tot de prestatie- en conformiteitsverklaring;
e)
hij verstrekt instructies aan de afnemers van bouwproducten over de manier om toegang te krijgen tot de website en tot de prestatie- en conformiteitsverklaringen voor dergelijke producten die op die website beschikbaar zijn;
f)
hij voorziet in een link tussen het product en de prestatie- en conformiteitsverklaring ervoor, via de unieke identificatiecode van het producttype; fabrikanten mogen gebruikmaken van een gegevensdrager, met inbegrip van een permalink, om de link te verstrekken, mits aan punt a) is voldaan.
3. In het kader van het in artikel 5, lid 2, bedoelde normalisatieverzoek kan de Commissie de Europese normalisatieorganisatie ook verzoeken richtsnoeren uit te vaardigen om te zorgen voor interoperabiliteit tussen de voor mensen leesbare en machineleesbare formaten zoals bedoeld in lid 2, punt b), van dit artikel.
4. De fabrikant verstrekt de prestatie- en conformiteitsverklaring, of maakt die beschikbaar in een productpaspoort overeenkomstig lid 1 of op een website overeenkomstig lid 2, in de taal of talen zoals vereist door elk van de lidstaten waar de fabrikant voornemens is het product op de markt aan te bieden. Een andere marktdeelnemer die het product van die fabrikant aanbiedt in om het even welke andere lidstaat, zorgt voor de beschikbaarheid van een vertaling of vertalingen van de prestatie- en conformiteitsverklaring in de door de andere lidstaat vereiste talen, samen met het originele exemplaar.
```

### eu-construction-products-regulation-2024-3110 p-4a5f43c6d8d146dc04d6abe7 (cited by lk-67ab6757-5e1c-4baa-84c0-341aa8d8a111, lk-c7ba8a78-b745-4e42-9ba7-4e2452e544a9)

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

### eu-construction-products-regulation-2024-3110 p-473e6802876bd2bc83f6a2d1 (context by lk-683dfdbf-dc3f-4d3e-ace4-7f880b0ad4a9)

```text
Artikel 10
Beoordelings- en verificatiesystemen
1. De beoordeling en verificatie van de prestaties van een product met betrekking tot de essentiële kenmerken ervan, zoals beschreven in de geharmoniseerde technische specificaties die zijn vastgesteld overeenkomstig de artikelen 5 en 6 of in de in artikel 31 bedoelde Europese beoordelingsdocumenten, of van de conformiteit van het product met de overeenkomstig artikel 7 vastgestelde productvereisten, worden uitgevoerd overeenkomstig een of meer van de in bijlage IX opgenomen systemen.
2. De Commissie is bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen om deze verordening aan te vullen door voor elke productfamilie of -categorie het toepasselijke beoordelings- en verificatiesysteem vast te stellen uit de in bijlage IX bedoelde systemen. In die gedelegeerde handelingen kunnen verschillende beoordelings- en verificatiesystemen worden vastgesteld binnen dezelfde productfamilie of -categorie, waarbij onderscheid wordt gemaakt naar essentiële kenmerken of productvereisten. De beoordelings- en verificatiesystemen worden vastgesteld voordat de geharmoniseerde technische specificaties of de Europese beoordelingsdocumenten van toepassing worden.
3. In de overeenkomstig lid 2 vastgestelde gedelegeerde handelingen wordt rekening gehouden met de beoogde gebruiken, de potentiële schade als gevolg van productgebreken, de gevoeligheid van het product voor prestatievariaties volgens de productieomstandigheden, de waarschijnlijkheid van fouten tijdens de vervaardiging ervan en de mogelijkheid om fabricagefouten gemakkelijk op te sporen. Die gedelegeerde handelingen worden afgestemd op de respectieve productfamilies of -categorieën en minimaliseren de lasten voor de fabrikanten, waarbij een hoog niveau van bescherming van de gezondheid en de veiligheid van personen en een hoog niveau van bescherming van het milieu worden gewaarborgd.
4. De Commissie is bevoegd om overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen tot wijziging van bijlage IX om:
a)
aanvullende beoordelings- en verificatiesystemen in te voeren waar dat nodig is om zich aan te passen aan de technische vooruitgang, of
b)
de bestaande beoordelings- en verificatiesystemen te wijzigen om systematische niet-naleving door aangemelde instanties of fabrikanten tegen te gaan en de toepassing van de daarin vervatte vereisten of verplichtingen te harmoniseren, zonder dat een in een systeem omschreven taak wordt toegevoegd of geschrapt.
Bij de vaststelling van gedelegeerde handelingen uit hoofde van punt a) mag de Commissie geen aanvullende systemen invoeren die strengere verplichtingen voor marktdeelnemers inhouden dan die van systeem 1+. Bovendien kan de Commissie dergelijke aanvullende systemen alleen invoeren wanneer duidelijk is dat de richtsnoeren voor de toepassing van de bestaande systemen ontoereikend zijn gebleken.
```

### eu-construction-products-regulation-2024-3110 p-5a4a80a74904e25d677d44aa (cited by lk-683dfdbf-dc3f-4d3e-ace4-7f880b0ad4a9)

```text
Artikel 11
Geharmoniseerde zone en nationale maatregelen
1. Deze verordening en de overeenkomstig deze verordening vastgestelde geharmoniseerde technische specificaties vormen samen een “geharmoniseerde zone”.
De geharmoniseerde zone omvat alle producten waarvoor geharmoniseerde technische specificaties gelden.
Geharmoniseerde technische specificaties worden geacht alomvattend te zijn op de volgende punten:
a)
de vaststelling van alle essentiële kenmerken en beoordelingsmethoden ervan;
b)
het specificeren van alle productvereisten die niet onder ander Unierecht vallen; alsook
c)
de vaststelling van de toepasselijke beoordelings- en verificatiesystemen.
Geharmoniseerde technische specificaties voor nieuwe producten zijn van toepassing op gebruikte producten uit derde landen, tenzij de geharmoniseerde technische specificatie uitdrukkelijk voorziet in regels voor gebruikte producten.
2. De lidstaten nemen de geharmoniseerde zone in acht in hun nationale wettelijke en bestuursrechtelijke maatregelen en verbieden noch belemmeren het op de markt aanbieden van de onder die zone vallende producten wanneer die producten in overeenstemming zijn met deze verordening. De lidstaten stellen geen andere essentiële kenmerken en bijbehorende beoordelingsmethoden of productvereisten vast dan degene die zijn opgenomen in de geharmoniseerde technische specificaties.
De geharmoniseerde zone doet geen afbreuk aan het recht van de lidstaten om nationale voorschriften vast te stellen voor het gebruik van producten waarvoor geharmoniseerde technische specificaties gelden. Beoordelingsmethoden en systemen voor de beoordeling en verificatie die zijn opgenomen in dergelijke nationale vereisten moeten in overeenstemming zijn met de toepasselijke geharmoniseerde technische specificaties.
De lidstaten zorgen ervoor dat het op de markt aanbieden van onder de geharmoniseerde zone vallende producten die in overeenstemming zijn met deze verordening niet wordt belemmerd door regels of voorwaarden die zijn opgelegd door overheidsorganen of door particuliere instellingen die als overheidsbedrijf of particuliere instellingen die op grond van een monopoliepositie of overheidsmandaat als overheidsorgaan optreden.
3. Bij het nakomen van de in lid 2 bedoelde verplichtingen passen de lidstaten met name de volgende regels toe:
a)
er worden geen andere eisen inzake informatie of registratie in verband met het in de handel brengen van het product vastgesteld naast die welke in de geharmoniseerde zone zijn vastgelegd;
b)
er worden geen andere beoordelingen van het product verplicht gesteld dan die welke in de geharmoniseerde zone zijn vastgesteld;
```

### eu-construction-products-regulation-2024-3110 p-8d457abf9cd25801e50e3abf (context by lk-683dfdbf-dc3f-4d3e-ace4-7f880b0ad4a9)

```text
c)
er worden geen andere markeringen vereist om aan te tonen dat is voldaan aan de eisen of om de aangegeven prestaties met betrekking tot de essentiële kenmerken die onder de geharmoniseerde zone vallen te vermelden, dan de CE-markering, en alle bestaande bepalingen in nationale maatregelen die dergelijke markeringen voorschrijven, worden ingetrokken;
d)
de nationale wettelijke en bestuursrechtelijke maatregelen nemen de overeenkomstig artikel 5, lid 5, vastgestelde drempelniveaus in acht;
e)
de nationale wettelijke en bestuursrechtelijke maatregelen worden niet gebaseerd op andere klassen, subklassen of aanvullende klassen dan die welke overeenkomstig artikel 5 zijn vastgesteld;
f)
de nationale wettelijke en bestuursrechtelijke maatregelen vereisen niet meer beoordelingen en verificaties dan die welke overeenkomstig artikel 10, lid 1, zijn vastgesteld.
4. De lidstaten registreren in de bij Verordening (EU) 2018/1724 van het Europees Parlement en de Raad (25) ingestelde digitale toegangspoort alle nationale wettelijke en bestuursrechtelijke maatregelen met betrekking tot bouwproducten op hun grondgebied die onder de geharmoniseerde zone vallen.
5. Wanneer een lidstaat het om dwingende redenen van gezondheid en veiligheid van personen of om dwingende redenen van bescherming van het milieu en om onmiddellijke regelgevingsbehoeften aan te pakken noodzakelijk acht om maatregelen te nemen die van toepassing zijn op producten binnen de geharmoniseerde zone met betrekking tot kenmerken die niet in geharmoniseerde technische specificaties zijn vastgesteld, stelt hij de Commissie daarvan in kennis, waarbij hij de noodzaak van de genomen maatregelen motiveert en hij de regelgevingsbehoefte die hij beoogt aan te pakken toelicht.
Daartoe maken de lidstaten gebruik van de bij Richtlijn (EU) 2015/1535 van het Europees Parlement en de Raad (26) ingestelde procedure. Daarbij verwijzen de lidstaten naar dit lid en specificeren zij welke elementen deel uitmaken van de maatregel.
De Commissie antwoordt op de kennisgeving binnen de termijnen die zijn vastgesteld in de bij Richtlijn (EU) 2015/1535 ingestelde procedure. Binnen zes maanden na de kennisgeving dient de Commissie een voorstel tot machtiging in overeenkomstig lid 6 van dit artikel of deelt zij mee waarom zij de nationale maatregel afwijst.
Na ontvangst van een kennisgeving zoals bedoeld in de eerste alinea legt de Commissie, ongeacht of zij voornemens is de maatregel goed te keuren, de zaak onverwijld voor aan de deskundigengroep voor het acquis bouwproductenverordening voor overleg over de vraag of bij wijze van prioriteit bijwerkingen van bestaande geharmoniseerde prestatienormen moeten worden gevraagd.
6. De Commissie stelt een uitvoeringshandeling vast om voor de nationale maatregel waarvan uit hoofde van lid 5 kennis is gegeven toestemming te verlenen wanneer:
a)
de aangemelde maatregel naar behoren gerechtvaardigd lijkt in het licht van dwingende redenen van gezondheid en veiligheid van personen of dwingende redenen van bescherming van het milieu, met inbegrip van het klimaat;
b)
de regelgevingsbehoefte niet onder geharmoniseerde technische specificaties of ander Unierecht valt;
c)
de aangemelde maatregel geen marktdeelnemers uit andere lidstaten discrimineert;
```

### eu-construction-products-regulation-2024-3110 p-479f7d3b1359e68a87205541 (context by lk-b8d7a2c2-7f6f-4f29-b5ab-1b9f1f8d4a9d)

```text
Artikel 18
Voorschriften en voorwaarden voor het aanbrengen van de CE-markering
1. De CE-markering wordt zichtbaar, leesbaar en onuitwisbaar op het product aangebracht. Indien dat door de aard van het product niet mogelijk of niet gerechtvaardigd is, wordt de CE-markering aangebracht op een op het product bevestigd etiket of op de verpakking of, indien ook dat niet mogelijk is, in de begeleidende documenten.
2. De CE-markering wordt gevolgd door:
a)
de laatste twee cijfers van het jaar waarin de CE-markering voor het eerst werd aangebracht, of, in het geval van gebruikte producten, de laatste twee cijfers van het jaar waarin het product werd gede-installeerd, gevolgd door de laatste twee cijfers van het jaar waarin de CE-markering op het gebruikte product werd aangebracht;
b)
de naam en het geregistreerde adres van de fabrikant of het identificatiemerk aan de hand waarvan diens naam en adres zich gemakkelijk en eenduidig laten identificeren;
c)
de naam en het geregistreerde adres van de gemachtigde of het identificatiemerk aan de hand waarvan de naam en het adres van de gemachtigde zich gemakkelijk en eenduidig laten identificeren, wanneer de fabrikant geen vestigingsadres in de Unie heeft of wanneer de fabrikant ervoor kiest een gemachtigde te hebben;
d)
de unieke identificatiecode van het producttype;
e)
de verklaringscode van de prestatie- en conformiteitsverklaring, en
f)
het identificatienummer van de aangemelde instantie of instanties die het producttype verifiëren en de productiecontrole in de fabriek beoordelen, indien van toepassing, en
g)
een gegevensdrager die verbonden is met het in artikel 76 bedoelde digitale productpaspoort indien een dergelijk digitaal productpaspoort beschikbaar is via het op grond van artikel 75 ingestelde systeem voor een digitaal productpaspoort voor de bouw.
De in de punten d) en e) van de eerste alinea van dit lid vermelde informatie mag worden vervangen door een gegevensdrager, met inbegrip van een permalink die verbonden is met de prestatie- en conformiteitsverklaring op grond van artikel 16, lid 2, punt e), indien de prestatie- en conformiteitsverklaring beschikbaar is op een website. De in de punten d) en e) van de eerste alinea van dit lid vermelde informatie kan worden weggelaten indien een gegevensdrager zoals bedoeld in punt g) van de eerste alinea van dit lid wordt verstrekt.
3. De CE-markering wordt aangebracht voordat het product in de handel wordt gebracht. Zij kan worden gevolgd door een pictogram of ander teken dat een bijzonder risico of gebruik aanduidt.
```

### eu-construction-products-regulation-2024-3110 p-b00b697c73e5c88ab1c28501 (context by lk-f2b8a112-c2b8-45be-982f-a4231554254d)

```text
Artikel 94
Intrekking
Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040.
Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar deze verordening en worden gelezen volgens de in bijlage XI bij deze verordening opgenomen concordantietabel.
```

### eu-construction-products-regulation-2024-3110 p-a0e7fd422e46bd34110ee851 (cited by lk-f2b8a112-c2b8-45be-982f-a4231554254d)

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

### eu-construction-products-regulation-2024-3110 p-d092721a41fab0b38bc03787 (context by lk-f2b8a112-c2b8-45be-982f-a4231554254d)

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

