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
  "seconds": 10.6,
  "detail": "run by the remote factory executor at 593c1a2157b5bd278aa2e423653ee62005c3ff3d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.3,
  "detail": "run by the remote factory executor at 593c1a2157b5bd278aa2e423653ee62005c3ff3d"
 }
]
```

## lk-052ed20e-bbd8-4914-8e98-ddd1be83315a

- inputSha256: `37fdac88d05bbf8db8bc8f648751559f4dc2781188f56c5cad0b40e908e0aed9`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-ad1a4287a700fd2664f73198 (context), eu-construction-products-regulation-2024-3110/p-1e4b2a9fa920e1cc462ede42 (cited), eu-construction-products-regulation-2024-3110/p-837bd4e773f8dbb4470ac5e7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-052ed20e-bbd8-4914-8e98-ddd1be83315a","kind":"prohibition","title":"CPR Article 78: secondary use of stored passport data","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-1e4b2a9fa920e1cc462ede42","quote":"indien de in het digitale productpaspoort opgenomen gegevens worden bewaard door geautoriseerde deelnemers of dienstverleners op het gebied van digitale productpaspoorten, mogen zij die gegevens niet — hetzij in hun geheel, hetzij in delen — verkopen, hergebruiken of verwerken voor andere doeleinden dan hetgeen noodzakelijk is voor het verlenen van de desbetreffende bewaar- of verwerkingsdiensten, tenzij daarover expliciet overeenstemming is bereikt met de marktdeelnemer die het product in de handel brengt;"}],"actor":{"text":"Authorised passport data custodian or service provider","evidenceIds":["e1"]},"action":{"text":"Do not sell, reuse or process stored passport data for purposes beyond the necessary storage or processing services.","evidenceIds":["e1"]},"exceptions":[{"text":"Unless expressly agreed with the economic operator placing the product on the market.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-2d9761db-0315-4816-b758-f5cb9a3e8795

- inputSha256: `d139491fed7a4821b1308f84f33418290738b8bde9d0920643843db981b9c137`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-837bd4e773f8dbb4470ac5e7 (context), eu-construction-products-regulation-2024-3110/p-c8c016a8fac3f521300573ce (cited), eu-construction-products-regulation-2024-3110/p-05f3ee3865f2d1a4a0361aba (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2d9761db-0315-4816-b758-f5cb9a3e8795","kind":"reference","title":"CPR Article 79: identifier and registry rules","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-c8c016a8fac3f521300573ce","quote":"1. Artikel 12 van Verordening (EU) 2024/1781 is van toepassing op de uitvoering van deze verordening wat betreft de unieke identificatiemiddelen en gegevensdragers, tenzij in de in artikel 75, lid 1, van deze verordening bedoelde gedelegeerde handeling gedetailleerdere of alternatieve regels zijn vastgelegd met betrekking tot die unieke identificatiemiddelen en gegevensdragers, zoals bedoeld in artikel 75, lid 2, punt h), van deze verordening."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-c8c016a8fac3f521300573ce","quote":"2. Artikel 13 van Verordening (EU) 2024/1781 is van toepassing op de uitvoering van deze verordening wat betreft het register van digitale productpaspoorten, tenzij in de in artikel 75, lid 1, van deze verordening bedoelde gedelegeerde handeling gedetailleerdere of alternatieve regels zijn vastgelegd met betrekking tot dat register, zoals bedoeld in artikel 75, lid 2, punt h), van deze verordening."},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-c8c016a8fac3f521300573ce","quote":"3. Artikel 14 van Verordening (EU) 2024/1781 is van toepassing op deze verordening wat betreft het webportaal voor informatie in het digitale productpaspoort."}],"actor":{"text":"Construction digital product passport system participants","evidenceIds":["e1","e2","e3"]},"action":{"text":"Check ESPR Articles 12 and 13 for identifiers, data carriers and the registry, and Article 14 for the portal.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"The Article 75(1) delegated act may establish more detailed or alternative identifier, carrier or registry rules.","evidenceIds":["e1","e2","e3"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b907ce5f-45bc-4e31-b8ce-000000000001

- inputSha256: `f4552fc6aa572079846fba8bafdee3ec3d3225bcb9ad13c19a455cf74efcca4f`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-bc441e80c5dbf376a7740c0f (context), eu-construction-products-regulation-2024-3110/p-9574f1b9f2b42ba3f8ed1708 (cited), eu-construction-products-regulation-2024-3110/p-cede7faa200c053241179e32 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b907ce5f-45bc-4e31-b8ce-000000000001","kind":"reference","title":"CPR recital context: Digital information flows","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-9574f1b9f2b42ba3f8ed1708","quote":"Er moeten goed functionerende informatiestromen tot stand worden gebracht, onder meer via elektronische middelen en in een machineleesbare vorm, om ervoor te zorgen dat in de hele toeleveringsketen coherente en transparante informatie over de prestaties van bouwproducten beschikbaar is. Dat zal naar verwachting de transparantie vergroten en de efficiëntie wat betreft de informatieoverdracht verbeteren. Door te zorgen voor digitale toegang tot uitgebreide informatie over bouwproducten kan worden bijgedragen tot de digitalisering van de bouwsector in zijn geheel, en kan het kader geschikt worden gemaakt voor het digitale tijdperk. Bovendien zou het verschaffen van toegang tot betrouwbare en duurzame informatie ook betekenen dat de marktdeelnemers en andere actoren niet bijdragen tot elkaars non-conformiteit met vereisten."}],"actor":{"text":"Legal researcher interpreting the CPR","evidenceIds":["e1"]},"action":{"text":"The recital explains the policy objective of coherent, transparent product performance information throughout the supply chain, including machine-readable electronic information. Use as interpretive context for declaration and digital information provisions.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-b9cbda1ceed651839f59458d4f602379. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Non-operative recital: interpretive context only; not a legal obligation, eligibility decision, deadline or executable rule. Resolve the operative article and relevant acts separately."]}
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

### eu-construction-products-regulation-2024-3110 p-ad1a4287a700fd2664f73198 (context by lk-052ed20e-bbd8-4914-8e98-ddd1be83315a)

```text
3. De fabrikant die het product in de handel brengt, verstrekt actoren die het product online of via andere middelen van verkoop op afstand in de handel brengen een digitale kopie van de gegevensdrager en het productidentificatiemiddel, zodat zij die ter beschikking van klanten kunnen stellen indien die geen fysieke toegang hebben tot het product. De marktdeelnemer verstrekt die digitale kopie of een link naar een webpagina kosteloos en binnen vijf werkdagen na ontvangst van het verzoek.
```

### eu-construction-products-regulation-2024-3110 p-1e4b2a9fa920e1cc462ede42 (cited by lk-052ed20e-bbd8-4914-8e98-ddd1be83315a)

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

### eu-construction-products-regulation-2024-3110 p-837bd4e773f8dbb4470ac5e7 (context by lk-052ed20e-bbd8-4914-8e98-ddd1be83315a, lk-2d9761db-0315-4816-b758-f5cb9a3e8795)

```text
digitale productpaspoorten worden ontworpen en gebruikt om een hoog niveau van beveiliging en privacy te waarborgen en fraude te voorkomen.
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

### eu-construction-products-regulation-2024-3110 p-c196e7691bcd729ba4a23cd5 (context by lk-b907ce5f-45bc-4e31-b8ce-000000000009)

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

### eu-construction-products-regulation-2024-3110 p-c66b788885c8758d210e6b63 (cited by lk-b907ce5f-45bc-4e31-b8ce-000000000009, lk-b907ce5f-45bc-4e31-b8ce-000000000010; excerpt; retrieve the complete passage with source.passages)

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

### eu-construction-products-regulation-2024-3110 p-c0b60c8766affffa7d414710 (cited by lk-b91359db-e4e0-4bfc-a3c1-8c950be28c66)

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

### eu-construction-products-regulation-2024-3110 p-2deb3fad41a65b84e9afce89 (context by lk-b91359db-e4e0-4bfc-a3c1-8c950be28c66)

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

