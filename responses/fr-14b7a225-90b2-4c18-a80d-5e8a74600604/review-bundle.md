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
  "seconds": 11.0,
  "detail": "run by the remote factory executor at 41d6192caf668b87d2aef58d8a2210aed1e79879"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.1,
  "detail": "run by the remote factory executor at 41d6192caf668b87d2aef58d8a2210aed1e79879"
 }
]
```

## lk-0457fc5d-bf1f-4514-a69d-52a9e7e80cdc

- inputSha256: `1f82cbc35ee5fe9a43c1b426622ef441ac9944d5c1ff0f9a0e68b4fe00e858bb`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (context), eu-clp-regulation-1272-2008/p-85de53858830bd1745a1ecdb (cited), eu-clp-regulation-1272-2008/p-42da5efc97d3bfaf33333cee (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0457fc5d-bf1f-4514-a69d-52a9e7e80cdc","kind":"deadline","title":"CLP Article 30(1): stricter classification label updates","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-85de53858830bd1745a1ecdb","quote":"In geval van een wijziging van de indeling of etikettering van een stof of een mengsel, die leidt tot de toevoeging van een nieuwe gevarenklasse of een strengere indeling, of die nieuwe aanvullende informatie op het etiket overeenkomstig artikel 25 vereist, zorgt de leverancier van die stof of dat mengsel ervoor dat het etiket wordt bijgewerkt zonder onnodige vertraging en in elk geval uiterlijk binnen zes maanden nadat de resultaten van de in artikel 15, lid 4, bedoelde nieuwe evaluatie zijn verkregen door, of zijn meegedeeld aan, die leverancier."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-85de53858830bd1745a1ecdb","quote":"De leden 1 en 2 zijn niet van toepassing wanneer een wijziging van de indeling en etikettering van een stof of mengsel het gevolg is van een geharmoniseerde indeling en etikettering van een stof in een op grond van artikel 37, lid 5, vastgestelde gedelegeerde handeling of van een bepaling in een op grond van artikel 53, lid 1, vastgestelde gedelegeerde handeling."}],"actor":{"text":"Supplier.","evidenceIds":["e1","e2"]},"action":{"text":"Update label.","evidenceIds":["e1","e2"]},"conditions":[{"text":"New hazard class, stricter classification or new Article 25 supplementary label information.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Article 30(3) delegated-act changes excluded.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Without undue delay; at latest six months after obtaining or receiving Article 15(4) reevaluation results in archived wording.","evidenceIds":["e1","e2"]}],"limitations":["Verify amendment application dates, later changes and Article 30(4) special regimes.","Archived consolidated wording only; effective period, authentic publication, amendments, exceptions and company applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-106bc82f-b7c0-421c-b3ab-390c1a47382d

- inputSha256: `90e36ae9c142e90e318e7866242be323620589cbdd0f30fde624cfebf5343694`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-2fc3ca0934eb7c25472d74b9 (context), eu-clp-regulation-1272-2008/p-5f625a02e8f7e4a39e95ab47 (cited), eu-clp-regulation-1272-2008/p-edd188b0552cac87f7785bb6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-106bc82f-b7c0-421c-b3ab-390c1a47382d","kind":"obligation","title":"CLP Annex VIII Part C: pH information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-5f625a02e8f7e4a39e95ab47","quote":"de pH, indien beschikbaar, van het mengsel zoals geleverd of, indien het mengsel een vaste stof is, de pH van een waterige vloeistof of oplossing met een bepaalde concentratie. De concentratie van het testmengsel in water moet worden aangegeven. Als de pH niet beschikbaar is, moeten de redenen daarvoor worden opgegeven;"}],"actor":{"text":"Submitter","evidenceIds":["e1"]},"action":{"text":"State available pH; for solids use an aqueous liquid or solution at a specified concentration and indicate test concentration.","evidenceIds":["e1"]},"exceptions":[{"text":"If pH is unavailable, state the reasons.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c3461b47b9f7a5a7876634c797bac6c3. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.","Annex table and section wording is not Article 62 merely because the mechanical index carries that label. A construction company using a purchased product is not automatically a manufacturer, importer or notification submitter. No verified effective period or executable rule."]}
```

## lk-41352ab7-c4bb-4d03-8f12-906d032181c5

- inputSha256: `9479de280d518e6652cd9e0ac565bf12ab16354b4f4b2237d1193dfdcebe41e2`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-cb3ba1487dcce670beb8c29f (context), eu-clp-regulation-1272-2008/p-56d8365323c9ccec7e27dc9e (cited), eu-clp-regulation-1272-2008/p-9e3dfd11e100fe82dab3ff41 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-41352ab7-c4bb-4d03-8f12-906d032181c5","kind":"obligation","title":"CLP Annex VIII: electronic submission format","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-56d8365323c9ccec7e27dc9e","quote":"De indiening moet de in deel B neergelegde informatie bevatten. Zij wordt elektronisch ingediend in het door het Agentschap kosteloos ter beschikking gestelde XML-formaat."}],"actor":{"text":"Submitter","evidenceIds":["e1"]},"action":{"text":"Submit Part B information electronically in the Agency's free XML format.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.","Annex table and section wording is not Article 62 merely because the mechanical index carries that label. A construction company using a purchased product is not automatically a manufacturer, importer or notification submitter. No verified effective period or executable rule."]}
```

## lk-436e2368-90e7-48d3-9143-a31557510b3f

- inputSha256: `dbcd89e484c2cf7e6f9f4ab01aad899c462723bc9a76480395ecddc4728caed1`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (context), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (cited), eu-clp-regulation-1272-2008/p-85de53858830bd1745a1ecdb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-436e2368-90e7-48d3-9143-a31557510b3f","kind":"exception","title":"CLP Article 29(1)–(2): limited package space","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9c820443c607e016e306e9c1","quote":"Indien de vorm van de verpakking van die aard is, of de verpakking dermate klein is, dat onmogelijk kan worden voldaan aan de in artikel 31 vastgestelde voorschriften voor een etiket gesteld in de officiële talen van de lidstaat waar de stof of het mengsel in de handel wordt gebracht, worden de etiketteringselementen als bedoeld in artikel 17, lid 1, verstrekt overeenkomstig punt 1.5.1 van bijlage I."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9c820443c607e016e306e9c1","quote":"Indien niet alle informatie op het etiket kan worden verstrekt zoals in lid 1 is vermeld, mag de informatie op het etiket worden beperkt overeenkomstig bijlage I, afdeling 1.5.2."}],"actor":{"text":"Supplier of products with qualifying packaging constraints.","evidenceIds":["e1","e2"]},"action":{"text":"Provide label elements under Annex I 1.5.1; restrict label information only in accordance with Annex I 1.5.2 if necessary.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Packaging shape or size makes Article 31 label requirements impossible to meet in official market languages.","evidenceIds":["e1","e2"]}],"limitations":["Not blanket permission to omit labels; read exact Annex I provisions and transitional dates.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-4584f54b-746d-46c1-8d37-88473ea92f65

- inputSha256: `d437aabb8d697fe604e033ffe60c6e3940686ce002a5a5067fc352802ed3cd74`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-be0633f716eaf9637aada202 (context), eu-clp-regulation-1272-2008/p-9cc939fa2516b7c405892521 (cited), eu-clp-regulation-1272-2008/p-5a02a2746f02d8be13946bee (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4584f54b-746d-46c1-8d37-88473ea92f65","kind":"financial","title":"CLP Article 24(2): reduced fee for SMEs","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9cc939fa2516b7c405892521","quote":"De in lid 1 van dit artikel bedoelde verzoeken worden gedaan in het in artikel 111 van Verordening (EG) nr. 1907/2006 bedoelde formaat; voor deze verzoeken wordt een vergoeding geheven."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9cc939fa2516b7c405892521","quote":"Voor het MKB wordt een lagere vergoeding vastgesteld."}],"actor":{"text":"SME making an Article 24(1) alternative name request.","evidenceIds":["e1","e2"]},"action":{"text":"A reduced fee is set for SMEs in the fee-bearing request procedure.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Qualifying SME; request under Article 24(1).","evidenceIds":["e1","e2"]}],"limitations":["Verify current implementing fee schedule, SME definition and evidence; no fee amount or entitlement to approval inferred.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-6bc5f519-e5df-4d48-975b-580e20583325

- inputSha256: `099eeef5d979511a53b0f3ea21778329c8ec9539c95f5a682b712a65bd9dcd86`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-56d8365323c9ccec7e27dc9e (context), eu-clp-regulation-1272-2008/p-9e3dfd11e100fe82dab3ff41 (cited), eu-clp-regulation-1272-2008/p-67cc19028c4b748098ba99da (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6bc5f519-e5df-4d48-975b-580e20583325","kind":"obligation","title":"CLP Annex VIII: limited submission emergency contact","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9e3dfd11e100fe82dab3ff41","quote":"In het geval van een beperkte indiening zoals bedoeld in deel A, punt 2.3, moeten een naam, een telefoonnummer en een e‐mailadres worden verstrekt waar de gebruiker onverwijld terechtkan voor gedetailleerde aanvullende productinformatie die relevant is voor respons in noodgevallen met betrekking tot de gezondheid in de taal zoals bedoeld in deel A, punt 3.3. Het telefoonnummer moet 24 uur per dag, zeven dagen per week bereikbaar zijn."}],"actor":{"text":"Submitter using limited submission","evidenceIds":["e1"]},"action":{"text":"Provide name, phone and email for immediate access to detailed emergency-response information.","evidenceIds":["e1"]},"conditions":[{"text":"Limited submission under Part A point 2.3; language per point 3.3.","evidenceIds":["e1"]}],"timing":[{"text":"Telephone accessible 24 hours per day, seven days per week.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.","Annex table and section wording is not Article 62 merely because the mechanical index carries that label. A construction company using a purchased product is not automatically a manufacturer, importer or notification submitter. No verified effective period or executable rule."]}
```

## lk-8c640d05-7b2c-4c8f-a5e3-bde730bb2c04

- inputSha256: `f65cf7aa78d8e29007b77cb8254d1f00e0b29d49aff905cb06b2cd1e79a2f109`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-ad9b094dd66f4a6fe9656048 (context), eu-clp-regulation-1272-2008/p-3a9b38ee938a2e45c57ef8d8 (cited), eu-clp-regulation-1272-2008/p-c32a7b81f8af0b3a9ddb4bd4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8c640d05-7b2c-4c8f-a5e3-bde730bb2c04","kind":"prohibition","title":"CLP Article 10(4): harmonised specific concentration limits","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-3a9b38ee938a2e45c57ef8d8","quote":"In afwijking van lid 1, tweede en derde alinea, mogen voor geharmoniseerde gevarenklassen of onderverdelingen van stoffen opgenomen in deel 3 van bijlage VI geen specifieke concentratiegrenzen worden vastgesteld."}],"actor":{"text":"Manufacturer, importer or downstream user establishing specific concentration limits.","evidenceIds":["e1"]},"action":{"text":"Do not establish specific concentration limits under Article 10(1) for the specified harmonised hazard classes or subdivisions.","evidenceIds":["e1"]},"conditions":[{"text":"Substance listed in Annex VI Part 3; harmonised class or subdivision.","evidenceIds":["e1"]}],"limitations":["Read full Article 10 and Annex VI; no automated hazard calculation.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-8c640d06-7b2c-4c8f-a5e3-bde730bb2c05

- inputSha256: `e5dd3c90b46ba4d7f82ccc0bf62b320188ceee1d3eb1d9acf9d3c75e92377963`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-a5d6c05444c5fe862753cc3c (context), eu-clp-regulation-1272-2008/p-1a21edf7b5fa8e75da6b83c2 (cited), eu-clp-regulation-1272-2008/p-01b63d64d35d06bd826c7a10 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8c640d06-7b2c-4c8f-a5e3-bde730bb2c05","kind":"exception","title":"CLP Article 16: deviation from inventory classification","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-1a21edf7b5fa8e75da6b83c2","quote":"Fabrikanten en importeurs mogen een stof anders indelen dan in de inventaris van indelingen en etiketteringen is gebeurd, mits zij bij de kennisgeving overeenkomstig artikel 40 de redenen voor de indeling aan het Agentschap meedelen."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-1a21edf7b5fa8e75da6b83c2","quote":"Lid 1 is niet van toepassing als de in de inventaris van indelingen en etiketteringen opgenomen indeling een geharmoniseerde indeling is die in bijlage VI, deel 3, is opgenomen."}],"actor":{"text":"Manufacturers and importers.","evidenceIds":["e1","e2"]},"action":{"text":"May classify differently from the inventory if reasons are communicated in the Article 40 notification.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Reasons supplied to ECHA.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Not applicable to harmonised classifications in Annex VI Part 3.","evidenceIds":["e1","e2"]}],"limitations":["Not permission for end users to change supplier classification.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-8c640d0a-7b2c-4c8f-a5e3-bde730bb2c09

- inputSha256: `6105d262e26eecd95a42b576c641aeb1ae3f31e725af541e5c56251b7f4a8956`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-8867265f926346295369bb7b (context), eu-clp-regulation-1272-2008/p-f9b3eb0890d6a4a2a93ecf00 (cited), eu-clp-regulation-1272-2008/p-cddf77ba4b912b95d2d944b5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8c640d0a-7b2c-4c8f-a5e3-bde730bb2c09","kind":"deadline","title":"CLP Article 34(1): historical safe-use communication study","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f9b3eb0890d6a4a2a93ecf00","quote":"Uiterlijk op 20 januari 2012 voert het Agentschap een onderzoek uit naar de mededeling van informatie aan het publiek over het veilige gebruik van stoffen en mengsels, en naar de mogelijke behoefte aan aanvullende informatie op het etiket."}],"actor":{"text":"ECHA.","evidenceIds":["e1"]},"action":{"text":"Conduct study on public safe-use communication and need for supplementary label information.","evidenceIds":["e1"]},"timing":[{"text":"By 20 January 2012.","evidenceIds":["e1"]}],"limitations":["Historical institutional duty, not a company deadline.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-8c640d10-7b2c-4c8f-a5e3-bde730bb2c0f

- inputSha256: `e3318fdd546f59d5ee5eeaa92e5a504e5d0f9b24043830a49aabcac739b5ef59`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-df7fd2d405725a446f2338b6 (context), eu-clp-regulation-1272-2008/p-4c4dc9f1932df812beb3db24 (cited), eu-clp-regulation-1272-2008/p-6ead6c1fb244c1365c4f8521 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8c640d10-7b2c-4c8f-a5e3-bde730bb2c0f","kind":"obligation","title":"CLP Article 37(2 bis): notify intention to propose harmonised classification","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-4c4dc9f1932df812beb3db24","quote":"Alvorens een voorstel bij het Agentschap in te dienen, stelt een bevoegde instantie, fabrikant, importeur of downstreamgebruiker het Agentschap in kennis van zijn voornemen om een voorstel voor geharmoniseerde indeling en etikettering in te dienen."}],"actor":{"text":"Competent authority, manufacturer, importer or downstream user submitting a harmonised classification proposal.","evidenceIds":["e1"]},"action":{"text":"Notify ECHA of intention before submitting the proposal.","evidenceIds":["e1"]},"timing":[{"text":"Before submission.","evidenceIds":["e1"]}],"limitations":["Not a general notification for purchase or use of hazardous products.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-8c640d12-7b2c-4c8f-a5e3-bde730bb2c11

- inputSha256: `89020e4297baa45670b9c5240c85da73bab28b139ed387077f0544ca39c56407`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-d4ad210133ff4cf6f291e645 (context), eu-clp-regulation-1272-2008/p-77476391c04b204e22e8cdb1 (cited), eu-clp-regulation-1272-2008/p-457c52783963a348abbf6504 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8c640d12-7b2c-4c8f-a5e3-bde730bb2c11","kind":"reference","title":"CLP Article 39: classification notification chapter scope","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-77476391c04b204e22e8cdb1","quote":"stoffen die overeenkomstig Verordening (EG) nr. 1907/2006 moeten worden geregistreerd;"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-77476391c04b204e22e8cdb1","quote":"binnen het toepassingsgebied van artikel 1 vallende stoffen die aan de criteria voor indeling als gevaarlijk voldoen en in de handel worden gebracht als zodanig of in een mengsel in een concentratie die groter is dan de in deze verordening of in Richtlijn 1999/45/EG, indien toepasselijk, vermelde concentratiegrenzen, zodat het mengsel als gevaarlijk wordt ingedeeld."}],"actor":{"text":"Persons assessing classification notification chapter scope.","evidenceIds":["e1","e2"]},"action":{"text":"Consider REACH-registrable substances and the specified hazardous marketed substances or mixture constituents.","evidenceIds":["e1","e2"]},"limitations":["Read Article 40 for actual notifier and exceptions; check historical directive cross-reference.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-92dfc715-a2d4-4652-9886-095defa7b448

- inputSha256: `2ef18ff563d1bf053b18183d57a94522dd5d99a2cb52e58ae390e11f469ffbcc`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-b46ee06b21ef0fddb3b726cc (context), eu-clp-regulation-1272-2008/p-cb3ba1487dcce670beb8c29f (cited), eu-clp-regulation-1272-2008/p-56d8365323c9ccec7e27dc9e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-92dfc715-a2d4-4652-9886-095defa7b448","kind":"exception","title":"CLP Annex VIII: bespoke paint submission option","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"2.2 bis. In het geval van naar wens bereide verf kunnen de indieners, onverminderd artikel 25, lid 8, ervoor kiezen geen informatie in te dienen en geen unieke formule-identificatie overeenkomstig deze bijlage aan te maken."}],"actor":{"text":"Submitter of bespoke paint","evidenceIds":["e1"]},"action":{"text":"May choose not to submit information and not to create a UFI under Annex VIII.","evidenceIds":["e1"]},"conditions":[{"text":"Bespoke paint.","evidenceIds":["e1"]}],"exceptions":[{"text":"Without prejudice to Article 25(8).","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.","Annex table and section wording is not Article 62 merely because the mechanical index carries that label. A construction company using a purchased product is not automatically a manufacturer, importer or notification submitter. No verified effective period or executable rule."]}
```

## lk-9df3ec91-020e-4b6b-bd55-502862041ba0

- inputSha256: `d2d90c39cf4af7a83283e1918cffe0cdb160876968a5f1539f5d33c6c7e51e0c`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-8c3060d60e34dc17dfd0e9fa (context), eu-clp-regulation-1272-2008/p-f62411c3a343332d03ac7104 (cited), eu-clp-regulation-1272-2008/p-2fc3ca0934eb7c25472d74b9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9df3ec91-020e-4b6b-bd55-502862041ba0","kind":"obligation","title":"CLP Annex VIII: update notification before marketing changed mixture","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f62411c3a343332d03ac7104","quote":"Wanneer een van de volgende wijzigingen van toepassing is op een mengsel in een individuele of gegroepeerde indiening, moeten de indieners een geactualiseerde indiening verstrekken vóór dat aldus gewijzigde mengsel in de handel wordt gebracht:"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f62411c3a343332d03ac7104","quote":"— wanneer de productidentificatie of de UFI van het mengsel is gewijzigd;"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f62411c3a343332d03ac7104","quote":"— wanneer de indeling van het mengsel voor gezondheids- of fysische gevaren is gewijzigd;"}],"actor":{"text":"Submitter","evidenceIds":["e1","e2","e3"]},"action":{"text":"Update an individual or group submission when a triggering change occurs.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Changes in product identity/UFI or health/physical classification are among the triggers.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Before the changed mixture is placed on the market.","evidenceIds":["e1","e2","e3"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.","Annex table and section wording is not Article 62 merely because the mechanical index carries that label. A construction company using a purchased product is not automatically a manufacturer, importer or notification submitter. No verified effective period or executable rule."]}
```

## lk-a9cdff64-1731-4ad8-a9af-643555c3f871

- inputSha256: `65799831a4ed24082466adfa66b20e54ded7b727d8922677e8dad2b39f592431`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-fe7d606871564549a6b095a3 (context), eu-clp-regulation-1272-2008/p-be0633f716eaf9637aada202 (cited), eu-clp-regulation-1272-2008/p-9cc939fa2516b7c405892521 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a9cdff64-1731-4ad8-a9af-643555c3f871","kind":"reference","title":"CLP Article 23(a)–(b): specific gas cylinder label provisions","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-be0633f716eaf9637aada202","quote":"De specifieke etiketteringsvoorschriften van bijlage I, punt 1.3, gelden voor:"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-be0633f716eaf9637aada202","quote":"verplaatsbare gasflessen;"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-be0633f716eaf9637aada202","quote":"gasflessen bedoeld voor propaan, butaan of vloeibaar petroleumgas;"}],"actor":{"text":"Supplier assessing applicable label provisions for the listed gas cylinders.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Consult the specific labelling provisions of Annex I point 1.3.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Transportable gas cylinders or cylinders intended for propane, butane or LPG.","evidenceIds":["e1","e2","e3"]}],"limitations":["Not a blanket labelling exemption or a transport/storage safety rule; read Annex I 1.3 and relevant workplace and transport law.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-ae236b05-4d5a-4a56-b8d4-f2af1d3641c2

- inputSha256: `c8ebfc935251140b061520b3bfdf4b5ba8473266cdbdb0c132bcb9cc327de1bb`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-56d8365323c9ccec7e27dc9e (context), eu-clp-regulation-1272-2008/p-9e3dfd11e100fe82dab3ff41 (cited), eu-clp-regulation-1272-2008/p-67cc19028c4b748098ba99da (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ae236b05-4d5a-4a56-b8d4-f2af1d3641c2","kind":"obligation","title":"CLP Annex VIII: UFI presentation","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9e3dfd11e100fe82dab3ff41","quote":"De UFI moet worden voorafgegaan door de afkorting “UFI” in hoofdletters, gevolgd door een dubbelepunt (“UFI:”) en moet duidelijk zichtbaar, leesbaar en onuitwisbaar worden aangebracht."}],"actor":{"text":"Submitter","evidenceIds":["e1"]},"action":{"text":"Place identifier visibly, legibly and indelibly with uppercase UFI followed by a colon.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.","Annex table and section wording is not Article 62 merely because the mechanical index carries that label. A construction company using a purchased product is not automatically a manufacturer, importer or notification submitter. No verified effective period or executable rule."]}
```

## lk-b1c6319a-3ba1-4ae3-96bb-563c1ea22d51

- inputSha256: `218de1054ce22a467bea874c79ad067fa5b47cae36a050645b60db1cf8d707a4`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-9cc939fa2516b7c405892521 (context), eu-clp-regulation-1272-2008/p-5a02a2746f02d8be13946bee (cited), eu-clp-regulation-1272-2008/p-5f11788dd8c44567c7244e4c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b1c6319a-3ba1-4ae3-96bb-563c1ea22d51","kind":"prohibition","title":"CLP Article 25(4): misleading non-hazard claims on packaging","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-5a02a2746f02d8be13946bee","quote":"Vermeldingen zoals „niet toxisch”, „onschadelijk”, „niet vervuilend”, „milieuvriendelijk” of andere vermeldingen die aangeven dat een stof of mengsel niet gevaarlijk is dan wel andere aanduidingen of aanbevelingen die niet stroken met de indeling van die stof of dat mengsel, mogen niet op het etiket of de verpakking van stoffen en mengsels worden aangebracht."}],"actor":{"text":"Suppliers responsible for labels and packaging.","evidenceIds":["e1"]},"action":{"text":"Do not place the prohibited non-hazard claims or other statements inconsistent with classification on labels or packaging.","evidenceIds":["e1"]},"limitations":["Verify full Article 25 scope; do not generate or modify supplier labels automatically.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-b467bd84-58f3-4adf-9a7b-8ed1acac30a3

- inputSha256: `3ce31b707b12eefa7c83194dcbf7be078754cfe8ced624f0ef1018232f155ea4`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (context), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (cited), eu-clp-regulation-1272-2008/p-85de53858830bd1745a1ecdb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b467bd84-58f3-4adf-9a7b-8ed1acac30a3","kind":"exception","title":"CLP Article 29(4 bis): alternative UFI placement","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9c820443c607e016e306e9c1","quote":"Wanneer de indiener krachtens bijlage VIII een unieke formule-identificatie creëert, kan de indiener ervoor kiezen deze niet op te nemen in de aanvullende informatie op het etiket, maar op een andere manier te vermelden die op grond van deel A, punt 5, van die bijlage is toegestaan."}],"actor":{"text":"Submitter creating a UFI pursuant to Annex VIII.","evidenceIds":["e1"]},"action":{"text":"May use an alternative UFI placement permitted by Annex VIII Part A point 5 instead of supplementary label information.","evidenceIds":["e1"]},"conditions":[{"text":"UFI created pursuant to Annex VIII; alternative placement permitted by referenced provision.","evidenceIds":["e1"]}],"limitations":["Does not remove the need to provide a UFI where applicable; check Annex VIII and Article 25(7).","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-b978e51c-f23d-4199-bcf7-c4f867cdab92

- inputSha256: `887cfbe0c6b9fd8626e3e9188b4f2c133e3696248b507d5b9940b6a8c8a87540`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-cb3ba1487dcce670beb8c29f (context), eu-clp-regulation-1272-2008/p-56d8365323c9ccec7e27dc9e (cited), eu-clp-regulation-1272-2008/p-9e3dfd11e100fe82dab3ff41 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b978e51c-f23d-4199-bcf7-c4f867cdab92","kind":"obligation","title":"CLP Annex VIII: creation of UFI","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-56d8365323c9ccec7e27dc9e","quote":"Aan de hand van een door het Agentschap ter beschikking gesteld elektronisch instrument creëert de indiener een unieke formule-identificatie (UFI)."}],"actor":{"text":"Submitter","evidenceIds":["e1"]},"action":{"text":"Create unique formula identifier with the Agency's electronic tool.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.","Annex table and section wording is not Article 62 merely because the mechanical index carries that label. A construction company using a purchased product is not automatically a manufacturer, importer or notification submitter. No verified effective period or executable rule."]}
```

## lk-c0066bc9-ea9d-4908-aa30-1a11b8bf5411

- inputSha256: `f2147ff05abf8d769d8516831906848a2df197d85abdf8b64395f62fc89eab48`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-4396aadfba09be3b8018bc1b (context), eu-clp-regulation-1272-2008/p-a5d6c05444c5fe862753cc3c (cited), eu-clp-regulation-1272-2008/p-1a21edf7b5fa8e75da6b83c2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c0066bc9-ea9d-4908-aa30-1a11b8bf5411","kind":"obligation","title":"CLP Article 15: reassessment on new information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a5d6c05444c5fe862753cc3c","quote":"Ingeval een fabrikant, importeur of downstreamgebruiker kennis heeft van informatie die hij adequaat en betrouwbaar acht, voert die fabrikant, importeur of downstreamgebruiker onverwijld een nieuwe evaluatie overeenkomstig dit hoofdstuk uit."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a5d6c05444c5fe862753cc3c","quote":"Een nieuwe evaluatie overeenkomstig de leden 1 en 2 is niet nodig indien er valide wetenschappelijke bewijzen zijn dat dit niet tot een andere indeling zal leiden."}],"actor":{"text":"Manufacturers, importers and downstream users.","evidenceIds":["e1","e2"]},"action":{"text":"Carry out a new classification evaluation.","evidenceIds":["e1","e2"]},"conditions":[{"text":"New information considered adequate and reliable in Article 15(1) context.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Valid scientific evidence that reassessment will not lead to different classification.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Without delay.","evidenceIds":["e1","e2"]}],"limitations":["Read complete Article 15 including duty to seek information, composition changes and harmonised classifications.","Archived consolidated wording only; effective period, authentic publication, amendments, exceptions and company applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-c5fab9f4-a98f-443e-8d46-17ef3cd019d0

- inputSha256: `41012ba25d881dff03ec11d04e414adb18519ebe9faec1bf8452df701be31299`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-cb3ba1487dcce670beb8c29f (context), eu-clp-regulation-1272-2008/p-56d8365323c9ccec7e27dc9e (cited), eu-clp-regulation-1272-2008/p-9e3dfd11e100fe82dab3ff41 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c5fab9f4-a98f-443e-8d46-17ef3cd019d0","kind":"obligation","title":"CLP Annex VIII: pre-market notification","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-56d8365323c9ccec7e27dc9e","quote":"Vóór mengsels in de handel worden gebracht, moeten de indieners in de lidstaat of lidstaten waar een mengsel in de handel wordt gebracht, aan de krachtens artikel 45, lid 1, aangewezen organen (“aangewezen organen”) informatie verstrekken met betrekking tot mengsels die wegens hun gevolgen voor de gezondheid of hun fysische effecten als gevaarlijk zijn ingedeeld."}],"actor":{"text":"Submitter","evidenceIds":["e1"]},"action":{"text":"Provide information to designated bodies in Member States of marketing.","evidenceIds":["e1"]},"conditions":[{"text":"Mixture classified hazardous on health or physical grounds.","evidenceIds":["e1"]}],"timing":[{"text":"Before placing the mixture on the market.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.","Annex table and section wording is not Article 62 merely because the mechanical index carries that label. A construction company using a purchased product is not automatically a manufacturer, importer or notification submitter. No verified effective period or executable rule."]}
```

## lk-cd44e6a1-f3d9-4c5c-bcb9-6d3ec23201db

- inputSha256: `cd1b44615c4b834e85782e2fce2f8dbc0e23645a59457f27079ff6a282f4e935`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-be0633f716eaf9637aada202 (context), eu-clp-regulation-1272-2008/p-9cc939fa2516b7c405892521 (cited), eu-clp-regulation-1272-2008/p-5a02a2746f02d8be13946bee (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cd44e6a1-f3d9-4c5c-bcb9-6d3ec23201db","kind":"exception","title":"CLP Article 24(1): alternative chemical name request","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9cc939fa2516b7c405892521","quote":"De fabrikant, importeur of downstreamgebruiker van een stof in een mengsel kan het Agentschap verzoeken een andere chemische naam voor die stof in een mengsel die de belangrijkste functionele groepen aangeeft dan wel een andere benaming te mogen gebruiken, indien de stof voldoet aan de criteria van bijlage I, deel 1, en indien hij kan aantonen dat bekendmaking van de chemische identiteit van die stof op het etiket of het veiligheidsinformatieblad de vertrouwelijkheid van zijn werkzaamheden, en in het bijzonder zijn intellectuele eigendom, in gevaar zou brengen."}],"actor":{"text":"Manufacturer, importer or downstream user of a substance in a mixture.","evidenceIds":["e1"]},"action":{"text":"May request ECHA permission to use an alternative chemical name.","evidenceIds":["e1"]},"conditions":[{"text":"Annex I Part 1 criteria met; demonstration that revealing chemical identity on label or SDS would jeopardise confidentiality, particularly intellectual property.","evidenceIds":["e1"]}],"limitations":["Not automatic permission to conceal hazardous constituents; check Article 24 procedure and Annex I 1.4.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-cf5f8393-5fc5-4457-a69c-7c74450b1bad

- inputSha256: `e71b057a3483a00514cd5fa4b04a394b3f0cadd4f877e209976dfb498eac12a4`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-5f625a02e8f7e4a39e95ab47 (context), eu-clp-regulation-1272-2008/p-edd188b0552cac87f7785bb6 (cited), eu-clp-regulation-1272-2008/p-f76fe2012ce83931d3b72eec (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cf5f8393-5fc5-4457-a69c-7c74450b1bad","kind":"threshold","title":"CLP Annex VIII D: conditions for standard formulas 1–17","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-edd188b0552cac87f7785bb6","quote":"Voor de standaardformules 1‐17 gelden de volgende voorwaarden:"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-edd188b0552cac87f7785bb6","quote":"— zware metalen, sporenelementen: As, Ba, Cd, Cr, Co, Cu, Hg, Mo, Ni, Pb, Sb, Sn, Te, Tl, V minder dan 0,1 % massa en Mn, Sr, Zn minder dan 1 % massa;"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-edd188b0552cac87f7785bb6","quote":"— geen PAK’s aanwezig."}],"actor":{"text":"Mixture notification submitter","evidenceIds":["e1","e2","e3"]},"action":{"text":"Verify the common Part D constraints before relying on standard formulas 1–17.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"These are conditions for specified standard formulas, not universal permissible workplace exposure limits.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"As, Ba, Cd, Cr, Co, Cu, Hg, Mo, Ni, Pb, Sb, Sn, Te, Tl and V below 0.1% by mass; Mn, Sr and Zn below 1% by mass; no PAHs present.","evidenceIds":["e1","e2","e3"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c3461b47b9f7a5a7876634c797bac6c3. Verify authentic publication, amendments, referenced provisions, exemptions and actor-specific applicability before use.","Annex VIII wording is not Article 62 despite inherited index labels. No verified effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-e60f718c-6a2b-4b77-af2d-c81bf717d7f1

- inputSha256: `727905fe87ee586822628df4c03b7bd0774b42519f4be5f2b772b60d21684412`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-a0ce4b941fde327e1fb87392 (context), eu-clp-regulation-1272-2008/p-db6da452ef5227c804e3cd62 (cited), eu-clp-regulation-1272-2008/p-9703782136d1910c2ac4620b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e60f718c-6a2b-4b77-af2d-c81bf717d7f1","kind":"obligation","title":"CLP Article 35(1)(a): containment by packaging","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-db6da452ef5227c804e3cd62","quote":"Verpakkingen die gevaarlijke stoffen of gevaarlijke mengsels bevatten, voldoen aan de volgende voorschriften:"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-db6da452ef5227c804e3cd62","quote":"de verpakking is zodanig ontworpen en uitgevoerd dat verlies van de inhoud wordt voorkomen, behalve als andere, specifiekere veiligheidsvoorzieningen zijn voorgeschreven;"}],"actor":{"text":"Supplier responsible for hazardous product packaging.","evidenceIds":["e1","e2"]},"action":{"text":"Use packaging designed and executed to prevent loss of contents.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Packaging contains hazardous substance or mixture.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Other more specific safety provisions may apply.","evidenceIds":["e1","e2"]}],"limitations":["Only one packaging criterion; check remaining Article 35 provisions and paragraph 3.","Archived consolidated wording only; effective period, authentic publication, amendments, exceptions and company applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e80aa536-fb18-404c-b27c-92769701d2e5

- inputSha256: `4b419bbb1011b6e74dad45bb267ce4c70a97844bcfab941b6fea831c0420a5a1`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (context), eu-clp-regulation-1272-2008/p-85de53858830bd1745a1ecdb (cited), eu-clp-regulation-1272-2008/p-42da5efc97d3bfaf33333cee (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e80aa536-fb18-404c-b27c-92769701d2e5","kind":"deadline","title":"CLP Article 30(2): other label updates","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-85de53858830bd1745a1ecdb","quote":"Indien een andere dan de in lid 1 van dit artikel bedoelde wijziging van de indeling of etikettering van een stof of mengsel vereist is, zorgt de leverancier van die stof of dat mengsel ervoor dat het etiket wordt bijgewerkt zonder onnodige vertraging en in elk geval uiterlijk binnen 18 maanden nadat de resultaten van de in artikel 15, lid 4, bedoelde nieuwe evaluatie zijn verkregen door, of zijn meegedeeld aan, die leverancier."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-85de53858830bd1745a1ecdb","quote":"De leden 1 en 2 zijn niet van toepassing wanneer een wijziging van de indeling en etikettering van een stof of mengsel het gevolg is van een geharmoniseerde indeling en etikettering van een stof in een op grond van artikel 37, lid 5, vastgestelde gedelegeerde handeling of van een bepaling in een op grond van artikel 53, lid 1, vastgestelde gedelegeerde handeling."}],"actor":{"text":"Supplier.","evidenceIds":["e1","e2"]},"action":{"text":"Update label.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Change other than Article 30(1) changes required.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Article 30(3) delegated-act changes excluded.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Without undue delay; at latest 18 months after obtaining or receiving Article 15(4) reevaluation results in archived wording.","evidenceIds":["e1","e2"]}],"limitations":["Verify amendment application dates and Article 30(4).","Archived consolidated wording only; effective period, authentic publication, amendments, exceptions and company applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-ef4a8212-e69d-4899-b891-98123fe3dbe3

- inputSha256: `ae0745d4884cb69eebcd07e918efc52a3f3c8e5334c5426b84c7c160765526f5`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-457c52783963a348abbf6504 (context), eu-clp-regulation-1272-2008/p-0d44584979085b2f27959d15 (cited), eu-clp-regulation-1272-2008/p-5c33b4a6c70e0113f4c5c2e1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ef4a8212-e69d-4899-b891-98123fe3dbe3","kind":"deadline","title":"CLP Article 40(3): classification notification after market placement","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-0d44584979085b2f27959d15","quote":"Stoffen die op of na 1 december 2010 in de handel zijn gebracht, worden uiterlijk één maand nadat zij in de handel zijn gebracht overeenkomstig lid 1 gemeld."}],"actor":{"text":"Notifiers subject to Article 40(1).","evidenceIds":["e1"]},"action":{"text":"Notify qualifying substances in accordance with Article 40(1).","evidenceIds":["e1"]},"conditions":[{"text":"Substance placed on market on or after 1 December 2010.","evidenceIds":["e1"]}],"timing":[{"text":"Within one month after market placement.","evidenceIds":["e1"]}],"limitations":["Verify Article 39 scope and Article 40(1) exemptions for already registered/notified information; not an end-user filing.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-clp-regulation-1272-2008 p-9c820443c607e016e306e9c1 (cited by lk-0457fc5d-bf1f-4514-a69d-52a9e7e80cdc, lk-436e2368-90e7-48d3-9143-a31557510b3f, lk-b467bd84-58f3-4adf-9a7b-8ed1acac30a3, lk-e80aa536-fb18-404c-b27c-92769701d2e5)

```text
Artikel 29
Vrijstelling van de voorschriften voor het etiketteren en verpakken
▼M37
1. Indien de vorm van de verpakking van die aard is, of de verpakking dermate klein is, dat onmogelijk kan worden voldaan aan de in artikel 31 vastgestelde voorschriften voor een etiket gesteld in de officiële talen van de lidstaat waar de stof of het mengsel in de handel wordt gebracht, worden de etiketteringselementen als bedoeld in artikel 17, lid 1, verstrekt overeenkomstig punt 1.5.1 van bijlage I.
▼B
2. Indien niet alle informatie op het etiket kan worden verstrekt zoals in lid 1 is vermeld, mag de informatie op het etiket worden beperkt overeenkomstig bijlage I, afdeling 1.5.2.
▼M37
3. Indien een gevaarlijke stof of gevaarlijk mengsel als bedoeld in deel 5 van bijlage II aan het publiek wordt aangeboden zonder verpakking, wordt de etiketteringsinformatie verstrekt overeenkomstig de bepaling die in dat deel naar die stof of dat mengsel verwijst.
▼B
4. Voor bepaalde als gevaarlijk voor het milieu ingedeelde mengsels kan in uitzonderingen op bepaalde voorschriften inzake milieuetikettering of in specifieke voorschriften met betrekking tot milieuetikettering worden voorzien overeenkomstig de in artikel 53 bedoelde procedure, indien een beperking van de milieueffecten kan worden aangetoond. Die uitzonderingen of specifieke voorschriften worden omschreven in bijlage II, deel 2.
▼M21
4 bis.
Wanneer de indiener krachtens bijlage VIII een unieke formule-identificatie creëert, kan de indiener ervoor kiezen deze niet op te nemen in de aanvullende informatie op het etiket, maar op een andere manier te vermelden die op grond van deel A, punt 5, van die bijlage is toegestaan.
▼M37
4 ter.
In afwijking van artikel 17, lid 1, is het etiketteringsvoorschrift van dat artikel niet van toepassing op de verpakking van munitie die is bestemd voor gebruik door de strijdkrachten, indien etikettering overeenkomstig dat voorschrift een onaanvaardbaar veiligheidsrisico voor de munitie, het militair personeel of het burgerpersoneel zou inhouden en er niet voor voldoende camouflage kan worden gezorgd.
In het in de eerste alinea van dit lid bedoelde geval verstrekken fabrikanten, importeurs en downstreamgebruikers aan de strijdkrachten het veiligheidsinformatieblad of, indien er geen veiligheidsinformatieblad vereist is, een kopie van de etiketteringselementen zoals bepaald in artikel 17.
▼B
5. De Commissie kan het Agentschap verzoeken nadere ontwerpen voor vrijstelling van de etiketterings- en verpakkingsvoorschriften op te stellen en die aan haar voor te leggen.
▼M37
```

### eu-clp-regulation-1272-2008 p-85de53858830bd1745a1ecdb (cited by lk-0457fc5d-bf1f-4514-a69d-52a9e7e80cdc, lk-436e2368-90e7-48d3-9143-a31557510b3f, lk-b467bd84-58f3-4adf-9a7b-8ed1acac30a3, lk-e80aa536-fb18-404c-b27c-92769701d2e5)

```text
Artikel 30
Aanpassing van de informatie op het etiket
1. In geval van een wijziging van de indeling of etikettering van een stof of een mengsel, die leidt tot de toevoeging van een nieuwe gevarenklasse of een strengere indeling, of die nieuwe aanvullende informatie op het etiket overeenkomstig artikel 25 vereist, zorgt de leverancier van die stof of dat mengsel ervoor dat het etiket wordt bijgewerkt zonder onnodige vertraging en in elk geval uiterlijk binnen zes maanden nadat de resultaten van de in artikel 15, lid 4, bedoelde nieuwe evaluatie zijn verkregen door, of zijn meegedeeld aan, die leverancier.
2. Indien een andere dan de in lid 1 van dit artikel bedoelde wijziging van de indeling of etikettering van een stof of mengsel vereist is, zorgt de leverancier van die stof of dat mengsel ervoor dat het etiket wordt bijgewerkt zonder onnodige vertraging en in elk geval uiterlijk binnen 18 maanden nadat de resultaten van de in artikel 15, lid 4, bedoelde nieuwe evaluatie zijn verkregen door, of zijn meegedeeld aan, die leverancier.
3. De leden 1 en 2 zijn niet van toepassing wanneer een wijziging van de indeling en etikettering van een stof of mengsel het gevolg is van een geharmoniseerde indeling en etikettering van een stof in een op grond van artikel 37, lid 5, vastgestelde gedelegeerde handeling of van een bepaling in een op grond van artikel 53, lid 1, vastgestelde gedelegeerde handeling. In dergelijke gevallen zorgt de leverancier ervoor dat het etiket wordt bijgewerkt op de datum die in de desbetreffende gedelegeerde handeling is vastgesteld.
4. De leverancier van een stof die of een mengsel dat onder het toepassingsgebied van Verordening (EG) nr. 1107/2009 of Verordening (EU) nr. 528/2012 valt, werkt het etiket bij overeenkomstig die verordeningen.
▼B
HOOFDSTUK 2
Aanbrengen van etiketten
```

### eu-clp-regulation-1272-2008 p-42da5efc97d3bfaf33333cee (context by lk-0457fc5d-bf1f-4514-a69d-52a9e7e80cdc, lk-e80aa536-fb18-404c-b27c-92769701d2e5)

```text
Artikel 31
Algemene voorschriften voor het aanbrengen van etiketten
▼M37
1. Etiketten worden duurzaam op een of meer oppervlakken van de onmiddellijke verpakking van de stof of het mengsel bevestigd en zijn horizontaal leesbaar wanneer de verpakking op normale wijze neergezet wordt. Het etiket kan de vorm hebben van een uitvouwbaar etiket.
▼M37
1 bis.
Wanneer het etiket wordt aangeboden in de vorm van een opvouwbaar etiket, worden de in artikel 17, lid 1, bedoelde etiketteringselementen gepresenteerd overeenkomstig punt 1.2.1.6 van bijlage I.
1 ter.
Wanneer een digitaal etiket zoals bepaald in artikel 34 bis, lid 1, wordt gebruikt, wordt een gegevensdrager die naar dat digitale etiket leidt, stevig bevestigd of afgedrukt op het fysieke etiket of op de verpakking naast het etiket, op zodanige wijze dat deze automatisch kan worden verwerkt door digitale apparaten die algemeen worden gebruikt.
Wanneer etiketteringselementen alleen op een digitaal etiket worden vermeld op grond van artikel 34 bis, lid 2, gaat de gegevensdrager vergezeld van de mededeling “Meer gevareninformatie is online te vinden” of van een soortgelijke mededeling.
▼B
2. De kleur en de lay-out van etiketten zijn zodanig dat het gevarenpictogram duidelijk afsteekt.
3. De in artikel 17, lid 1, bedoelde etiketteringselementen worden duidelijk en onuitwisbaar aangebracht. Zij steken duidelijk tegen de achtergrond af en de grootte en spatiëring zijn zo gekozen dat zij gemakkelijk leesbaar zijn.
4. De vorm, kleur en grootte van een gevarenpictogram, alsook de afmetingen van het etiket voldoen aan bijlage I, deel 1.2.1.
5. Een etiket is niet vereist indien de in artikel 17, lid 1, bedoelde etiketteringselementen duidelijk op de verpakking zelf zijn aangebracht. In dat geval gelden de etiketteringsvoorschriften van dit hoofdstuk voor de informatie die op de verpakking wordt verstrekt.
```

### eu-clp-regulation-1272-2008 p-2fc3ca0934eb7c25472d74b9 (context by lk-106bc82f-b7c0-421c-b3ab-390c1a47382d, lk-9df3ec91-020e-4b6b-bd55-502862041ba0)

```text
Wanneer geurstoffen uit een gegroepeerde indiening wijzigen, moet de in punt 3.1 vereiste lijst van mengsels en de geurstoffen die zij bevatten, worden bijgewerkt.
4.2. Inhoud van de geactualiseerde indiening
De geactualiseerde indiening moet een herziene versie van de vorige indiening bevatten met daarin de nieuwe beschikbare informatie zoals beschreven in punt 4.1.
DEEL C
INDIENINGSFORMAAT
1. INDIENINGSFORMAAT
1.1. Indieningsformaat
De informatie moet bij de overeenkomstig artikel 45 aangewezen organen worden ingediend in een formaat dat door het Agentschap ter beschikking wordt gesteld. Het indieningsformaat omvat de volgende elementen:
1.2. Identificatie van het mengsel, van de indiener en van het contactpunt
Productidentificatie:
— volledige handelsnaam of handelsnamen van het product (in het geval van een gegroepeerde indiening moeten alle productidentificaties worden vermeld);
— andere namen, synoniemen;
— unieke formule-identificatie(s) (UFI);
— andere identificatiegegevens (vergunningsnummer, productcodes van het bedrijf).
Gegevens van de indiener en het contactpunt:
— naam;
— volledig adres;
— telefoonnummer;
— e‐mailadres.
Contactgegevens voor snelle toegang tot aanvullende productinformatie (24 uur per dag, zeven dagen per week). Alleen voor beperkte indiening:
```

### eu-clp-regulation-1272-2008 p-5f625a02e8f7e4a39e95ab47 (cited by lk-106bc82f-b7c0-421c-b3ab-390c1a47382d, lk-cf5f8393-5fc5-4457-a69c-7c74450b1bad)

```text
— naam;
— telefoonnummer (24 uur per dag, zeven dagen per week bereikbaar);
— e‐mailadres.
1.3. Indeling van het mengsel, etiketteringselementen en toxicologie
Indeling van het mengsel en etiketteringselementen:
— gevarenklasse en –categorie;
— gevarenpictogramcodes (bijlage V);
— signaalwoord;
— gevarenaanduidingscodes, met inbegrip van aanvullende gevareninformatiecodes (bijlage III);
— veiligheidsaanbevelingscodes (bijlage IV).
Toxicologische informatie:
— beschrijving van de toxiciteit van het mengsel of de bestanddelen daarvan (zoals overeenkomstig bijlage II bij Verordening (EG) nr. 1907/2006 vereist in rubriek 11 van het veiligheidsinformatieblad).
Aanvullende informatie over het mengsel:
— kleur(en);
— de pH, indien beschikbaar, van het mengsel zoals geleverd of, indien het mengsel een vaste stof is, de pH van een waterige vloeistof of oplossing met een bepaalde concentratie. De concentratie van het testmengsel in water moet worden aangegeven. Als de pH niet beschikbaar is, moeten de redenen daarvoor worden opgegeven;
— fysische toestand;
— verpakking (type(n) en grootte(n));
— beoogd gebruik (productcategorie);
— gebruik (door consumenten, beroepsmatig gebruik, industrieel gebruik).
1.4. Informatie over de bestanddelen van mengsels en groepen van onderling uitwisselbare bestanddelen
```

### eu-clp-regulation-1272-2008 p-edd188b0552cac87f7785bb6 (cited by lk-106bc82f-b7c0-421c-b3ab-390c1a47382d, lk-cf5f8393-5fc5-4457-a69c-7c74450b1bad)

```text
Identificatie van de bestanddelen van mengsels:
— chemische/handelsnaam van de bestanddelen;
— CAS-nummer (indien van toepassing);
— EC-nummer (indien van toepassing);
— UFI (indien van toepassing).
Naam van de groepen van onderling uitwisselbare bestanddelen (indien van toepassing)
Concentratie en concentratiebereik van de mengselbestanddelen:
— exacte concentratie of concentratiebereik.
Indeling van mengselbestanddelen:
— gevarenindeling (indien van toepassing);
— aanvullende identificatie (indien van toepassing en relevant voor de respons met betrekking tot de gezondheid).
Lijst overeenkomstig deel B, punt 3.1, vijfde alinea (indien van toepassing)
DEEL D
STANDAARDFORMULES
Voor de standaardformules 1‐17 gelden de volgende voorwaarden:
— zware metalen, sporenelementen: As, Ba, Cd, Cr, Co, Cu, Hg, Mo, Ni, Pb, Sb, Sn, Te, Tl, V minder dan 0,1 % massa en Mn, Sr, Zn minder dan 1 % massa;
— geen PAK’s aanwezig.
Noot bij de standaardformules 1‐17:
— (1) UVCB-stof die bestaat uit variabele hoeveelheden calciet, tricalciumsilicaat, dicalciumsilicaat, calciumoxide, kwarts, kaliumchloride, kaliumsulfaat, calciumsulfaat, natriumaluminiumsilicaat, magnesiumaluminiumsilicaat, muscoviet, …
1. CEMENT
```

### eu-clp-regulation-1272-2008 p-cb3ba1487dcce670beb8c29f (cited by lk-41352ab7-c4bb-4d03-8f12-906d032181c5, lk-92dfc715-a2d4-4652-9886-095defa7b448, lk-b978e51c-f23d-4199-bcf7-c4f867cdab92, lk-c5fab9f4-a98f-443e-8d46-17ef3cd019d0)

```text
GEHARMONISEERDE INFORMATIE IN VERBAND MET DE GEZONDHEID, MET HET OOG OP RESPONS IN NOODGEVALLEN EN PREVENTIEVE MAATREGELEN
DEEL A
ALGEMENE VOORSCHRIFTEN
1. TOEPASSING
1.1. De importeurs en downstreamgebruikers die mengsels voor gebruik door consumenten in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2021 aan deze bijlage voldoen.
1.2. De importeurs en downstreamgebruikers die mengsels voor beroepsmatig gebruik in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2021 aan deze bijlage voldoen.
1.3. De importeurs en downstreamgebruikers die mengsels voor industrieel gebruik of mengsels met een eindgebruik waarvoor geen meldingsplicht geldt in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2024 aan deze bijlage voldoen.
1.4. De importeurs en downstreamgebruikers die vóór de in de punten 1.1, 1.2 en 1.3 vermelde toepassingsdata aan een overeenkomstig artikel 45, lid 1, aangewezen orgaan informatie hebben verstrekt met betrekking tot gevaarlijke mengsels die niet in overeenstemming zijn met deze bijlage, hoeven voor die mengsels tot 1 januari 2025 niet aan deze bijlage te voldoen.
1.5. Als vóór 1 januari 2025 een van de in deel B, punt 4.1, van deze bijlage beschreven wijzigingen plaatsvindt, moeten de importeurs en downstreamgebruikers in afwijking van punt 1.4 voldoen aan deze bijlage vóór dat aldus gewijzigde mengsel in de handel wordt gebracht.
2. DOEL, DEFINITIES EN WERKINGSSFEER
2.1. Deze bijlage bevat de voorschriften waaraan de importeurs en downstreamgebruikers die mengsels in de handel brengen, hierna “indieners” genoemd, moeten voldoen met betrekking tot de indiening van informatie die de aangewezen organen in staat stelt de taken waarvoor zij op grond van artikel 45 verantwoordelijk zijn, uit te voeren.
2.2. Deze bijlage is niet van toepassing op mengsels voor wetenschappelijk onderzoek en wetenschappelijke ontwikkeling, noch op mengsels voor onderzoek en ontwikkeling gericht op producten en procedés zoals gedefinieerd in artikel 3, lid 22, van Verordening (EG) nr. 1907/2006.
Deze bijlage is niet van toepassing op mengsels die slechts voor een of meer van de volgende gevaren zijn ingedeeld:
1. gassen onder druk;
2. ontplofbare stoffen (instabiele ontplofbare stoffen en subklassen 1.1 tot en met 1.6).
2.2 bis. In het geval van naar wens bereide verf kunnen de indieners, onverminderd artikel 25, lid 8, ervoor kiezen geen informatie in te dienen en geen unieke formule-identificatie overeenkomstig deze bijlage aan te maken.
2.3. In het geval van mengsels met een eindgebruik waarvoor geen meldingsplicht geldt of mengsels die uitsluitend voor industrieel gebruik in de handel zijn gebracht, kunnen de indieners overeenkomstig deel B, punt 3.1, tweede alinea, kiezen voor een beperkte indiening als alternatief voor de algemene indieningsvoorschriften, op voorwaarde dat snelle toegang tot gedetailleerde aanvullende productinformatie zoals vastgesteld in punt 1.3 van dat deel beschikbaar is.
2.4. Voor de toepassing van deze bijlage wordt verstaan onder:
1) “mengsel voor gebruik door consumenten”: een mengsel bedoeld om door consumenten te worden gebruikt, hetzij als zodanig, hetzij verwerkt in een ander mengsel dat bedoeld is om door consumenten te worden gebruikt en waarvoor de informatievereisten van artikel 45 gelden;
2) “mengsel voor beroepsmatig gebruik”: een mengsel bedoeld om door professionele gebruikers te worden gebruikt, maar niet op industrielocaties, hetzij als zodanig, hetzij verwerkt in een ander mengsel dat bedoeld is om door professionele gebruikers te worden gebruikt, maar niet op industrielocaties en waarvoor de informatievereisten van artikel 45 gelden;
```

### eu-clp-regulation-1272-2008 p-56d8365323c9ccec7e27dc9e (cited by lk-41352ab7-c4bb-4d03-8f12-906d032181c5, lk-6bc5f519-e5df-4d48-975b-580e20583325, lk-92dfc715-a2d4-4652-9886-095defa7b448, lk-ae236b05-4d5a-4a56-b8d4-f2af1d3641c2, lk-b978e51c-f23d-4199-bcf7-c4f867cdab92, lk-c5fab9f4-a98f-443e-8d46-17ef3cd019d0)

```text
3) “mengsel voor industrieel gebruik”: een mengsel uitsluitend bedoeld om op industrielocaties te worden gebruikt;
4) “mengsel met een eindgebruik waarvoor geen meldingsplicht geldt”: een mengsel dat verwerkt is in een ander mengsel, waarbij dat laatstgenoemde mengsel bedoeld is om door consumenten of professionele gebruikers te worden gebruikt, maar waarvoor de informatievereisten van artikel 45 niet gelden;
5) “naar wens bereide verf”: een verf die op de plaats van verkoop in beperkte hoeveelheden voor een individuele consument of een professionele gebruiker naar wens wordt geformuleerd door middel van tinten of kleurmenging.
Indien mengsels meer dan één vorm van gebruik hebben, moet aan de voorschriften voor alle relevante categorieën van gebruik worden voldaan.
3. INDIENINGSVOORSCHRIFTEN
3.1. Vóór mengsels in de handel worden gebracht, moeten de indieners in de lidstaat of lidstaten waar een mengsel in de handel wordt gebracht, aan de krachtens artikel 45, lid 1, aangewezen organen (“aangewezen organen”) informatie verstrekken met betrekking tot mengsels die wegens hun gevolgen voor de gezondheid of hun fysische effecten als gevaarlijk zijn ingedeeld.
De indiening moet de in deel B neergelegde informatie bevatten. Zij wordt elektronisch ingediend in het door het Agentschap kosteloos ter beschikking gestelde XML-formaat.
3.2. Indien een aangewezen orgaan na ontvangst van een indiening uit hoofde van punt 3.1 een met redenen omkleed verzoek aan de indiener richt waarin dat orgaan verzoekt om aanvullende informatie of verduidelijking die het nodig heeft voor het vervullen van de taken waarvoor het op grond van artikel 45 verantwoordelijk is, moet de indiener zonder onnodige vertraging de nodige informatie of verduidelijking verstrekken.
3.3. De indiening wordt opgesteld in de officiële taal of talen van de lidstaat (lidstaten) waar het mengsel in de handel wordt gebracht, tenzij door de betrokken lidstaat (lidstaten) anders is bepaald.
3.4. Het beoogde gebruik van het mengsel wordt omschreven in overeenstemming met een door het Agentschap verstrekt geharmoniseerd productindelingssysteem.
3.5. Als aan de in deel B, punt 4.1, neergelegde voorwaarden is voldaan, moet zonder onnodige vertraging een geactualiseerde indiening worden verstrekt.
4. GEGROEPEERDE INDIENING
4.1. Voor meer dan één mengsel kan één enkele indiening volstaan indien alle mengsels in de groep op dezelfde wijze zijn ingedeeld voor gezondheids- en fysische gevaren. Een dergelijke indiening wordt “gegroepeerde indiening” genoemd.
4.2. Een gegroepeerde indiening is alleen toegestaan als alle mengsels in de groep dezelfde bestanddelen bevatten (zoals vastgesteld in deel B, punt 3.2) en het gerapporteerde concentratiebereik voor elk van de bestanddelen hetzelfde is voor alle mengsels (zoals bedoeld in deel B, punt 3.4).
4.3. In afwijking van punt 4.2 is een gegroepeerde indiening ook toegestaan indien het verschil in samenstelling tussen verscheidene mengsels in de groep alleen betrekking heeft op geurstoffen, op voorwaarde dat de totale concentratie van de afwijkende geurstoffen in geen enkel mengsel meer dan 5 % bedraagt.
4.4. In het geval van een gegroepeerde indiening moet de in deel B vereiste informatie in voorkomend geval voor elk van de in de groep opgenomen mengsels worden verstrekt.
5. UNIEKE FORMULE-IDENTIFICATIE (UNIQUE FORMULA IDENTIFIER — UFI)
5.1. Aan de hand van een door het Agentschap ter beschikking gesteld elektronisch instrument creëert de indiener een unieke formule-identificatie (UFI). De UFI is een unieke alfanumerieke code die de ingediende informatie over de samenstelling van een mengsel of een groep van mengsels onmiskenbaar koppelt aan een specifiek mengsel of een specifieke groep van mengsels. De toekenning van een UFI is gratis.
Wanneer een wijziging in de samenstelling van het mengsel of de groep van mengsels aan een of meer van de in deel B, punt 4.1, eerste alinea, vierde streepje, onder a), b) en c), bedoelde voorwaarden of, naargelang het geval, aan een van de in de tweede alinea van dat punt bedoelde voorwaarden voldoet, moet een nieuwe UFI worden gecreëerd.
In afwijking van de tweede alinea van dit punt is geen nieuwe UFI vereist voor mengsels in een gegroepeerde indiening die geurstoffen bevatten, op voorwaarde dat de wijziging in samenstelling uitsluitend betrekking heeft op die geurstoffen of op de toevoeging van nieuwe geurstoffen.
```

### eu-clp-regulation-1272-2008 p-9e3dfd11e100fe82dab3ff41 (cited by lk-41352ab7-c4bb-4d03-8f12-906d032181c5, lk-6bc5f519-e5df-4d48-975b-580e20583325, lk-ae236b05-4d5a-4a56-b8d4-f2af1d3641c2, lk-b978e51c-f23d-4199-bcf7-c4f867cdab92, lk-c5fab9f4-a98f-443e-8d46-17ef3cd019d0)

```text
In afwijking van de tweede alinea van dit punt is geen nieuwe UFI vereist wanneer een wijziging die aan de voorwaarde van deel B, punt 4.1, eerste alinea, vierde streepje, onder a), voldoet, uitsluitend betrekking heeft op een of meer bestanddelen die zijn opgenomen in een groep van onderling uitwisselbare bestanddelen die reeds in de indiening wordt vermeld overeenkomstig deel B, punt 3.5.
5.2. De UFI moet worden voorafgegaan door de afkorting “UFI” in hoofdletters, gevolgd door een dubbelepunt (“UFI:”) en moet duidelijk zichtbaar, leesbaar en onuitwisbaar worden aangebracht.
5.3. In plaats van de UFI in de aanvullende informatie op het etiket te vermelden, kan de indiener ervoor kiezen deze bij de andere etiketteringselementen op de binnenverpakking af te drukken of aan te brengen.
Indien de vorm van de binnenverpakking van dien aard is, of de binnenverpakking dermate klein is dat het onmogelijk is om de UFI daarop aan te brengen, kan de indiener de UFI bij de andere etiketteringselementen op een buitenverpakking afdrukken of aanbrengen.
In het geval van niet-verpakte mengsels moet de UFI op het veiligheidsinformatieblad worden vermeld of moet de UFI, naargelang het geval, worden opgenomen in het in artikel 29, lid 3, bedoelde afschrift van de etiketteringselementen.
In het geval van verpakte mengsels die worden geleverd voor gebruik op een industrielocatie, kan de indiener, in plaats van de UFI op het etiket of de verpakking te vermelden, ervoor kiezen deze op het veiligheidsinformatieblad te vermelden.
6. FORMATEN EN TECHNISCHE ONDERSTEUNING VOOR DE INDIENING VAN INFORMATIE
6.1. Het Agentschap ontwerpt de specificaties voor het UFI-genereerprogramma, voor de XML-formaten voor de indieningen en voor een geharmoniseerd productindelingssysteem, onderhoudt en actualiseert deze en stelt ze kosteloos ter beschikking op zijn website.
6.2. Het Agentschap verleent technisch en wetenschappelijk advies, technische ondersteuning en levert instrumenten waarmee het indienen van informatie wordt vereenvoudigd.
DEEL B
IN TE DIENEN INFORMATIE
1. IDENTIFICATIE VAN HET MENGSEL EN VAN DE INDIENER
1.1. Productidentificatie van het mengsel
De productidentificatie moet overeenkomstig artikel 18, lid 3, onder a), worden verstrekt.
De volledige handelsnaam van het mengsel moet worden verstrekt, met inbegrip van, in voorkomend geval, de merknaam of merknamen, de naam van het product en varianten daarvan zoals vermeld op het etiket, zonder afkortingen, aan de hand waarvan de specifieke identificatie van het mengsel mogelijk is.
Bovendien moeten de UFI’s in de indiening worden vermeld.
1.2. Gegevens van de indiener en het contactpunt
De naam, het volledige adres, het telefoonnummer en het e‐mailadres van de indiener moeten worden verstrekt en, indien verschillend, de naam, het volledige adres, het telefoonnummer en het e‐mailadres van het contactpunt dat moet worden gebruikt voor het verkrijgen van nadere informatie die relevant is voor respons in noodgevallen met betrekking tot de gezondheid.
1.3. Naam, telefoonnummer en e‐mailadres voor snelle toegang tot aanvullende productinformatie
In het geval van een beperkte indiening zoals bedoeld in deel A, punt 2.3, moeten een naam, een telefoonnummer en een e‐mailadres worden verstrekt waar de gebruiker onverwijld terechtkan voor gedetailleerde aanvullende productinformatie die relevant is voor respons in noodgevallen met betrekking tot de gezondheid in de taal zoals bedoeld in deel A, punt 3.3. Het telefoonnummer moet 24 uur per dag, zeven dagen per week bereikbaar zijn.
```

### eu-clp-regulation-1272-2008 p-d146310f1f6688d219cf0aa9 (context by lk-436e2368-90e7-48d3-9143-a31557510b3f, lk-b467bd84-58f3-4adf-9a7b-8ed1acac30a3)

```text
Artikel 28
Voorrangsbeginselen voor veiligheidsaanbevelingen
1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld.
2. Indien de stof of het mengsel aan het publiek wordt aangeboden, wordt één veiligheidsaanbeveling betreffende de verwijdering van die stof of dat mengsel alsook betreffende de verwijdering van de verpakking, op het etiket vermeld, tenzij dit niet vereist is uit hoofde van artikel 22 van deze verordening.
In alle andere gevallen zijn veiligheidsaanbevelingen betreffende verwijdering niet vereist als duidelijk is dat de verwijdering van de stof of het mengsel of de verpakking geen gevaar voor de gezondheid van de mens of voor het milieu oplevert.
3. Op het etiket worden niet meer dan zes veiligheidsaanbevelingen vermeld, tenzij dat nodig is om de aard en de ernst van de gevaren aan te geven.
```

### eu-clp-regulation-1272-2008 p-be0633f716eaf9637aada202 (cited by lk-4584f54b-746d-46c1-8d37-88473ea92f65, lk-a9cdff64-1731-4ad8-a9af-643555c3f871, lk-cd44e6a1-f3d9-4c5c-bcb9-6d3ec23201db)

```text
Artikel 23
Afwijkingen van de van de etiketteringsvoorschriften in bijzondere gevallen
De specifieke etiketteringsvoorschriften van bijlage I, punt 1.3, gelden voor:
a) verplaatsbare gasflessen;
b) gasflessen bedoeld voor propaan, butaan of vloeibaar petroleumgas;
c) aërosolen en van een vaste verstuiver voorziene houders die stoffen of mengsels bevatten die als gevaarlijk bij aspiratie zijn ingedeeld;
d) metalen in massieve vorm, legeringen, mengsels die polymeren bevatten, mengsels die elastomeren bevatten;
e) ontplofbare stoffen als bedoeld in bijlage I, punt 2.1, die in de handel worden gebracht met het oog op hun explosieve of pyrotechnische eigenschappen;
▼M12
f) stoffen en mengsels die zijn ingedeeld als bijtend voor metalen, maar niet zijn ingedeeld voor huidcorrosie of ernstig oogletsel (categorie 1);
▼M37
g) munitie als gedefinieerd in artikel 1, lid 1, punt 3), van Richtlijn (EU) 2021/555 van het Europees Parlement en de Raad ( 3 ), tenzij het een voorwerp is dat binnen het toepassingsgebied van artikel 4, lid 8, van de onderhavige verordening valt.
▼B
```

### eu-clp-regulation-1272-2008 p-9cc939fa2516b7c405892521 (cited by lk-4584f54b-746d-46c1-8d37-88473ea92f65, lk-a9cdff64-1731-4ad8-a9af-643555c3f871, lk-b1c6319a-3ba1-4ae3-96bb-563c1ea22d51, lk-cd44e6a1-f3d9-4c5c-bcb9-6d3ec23201db)

```text
Artikel 24
Verzoek tot gebruik van een andere chemische naam
1. De fabrikant, importeur of downstreamgebruiker van een stof in een mengsel kan het Agentschap verzoeken een andere chemische naam voor die stof in een mengsel die de belangrijkste functionele groepen aangeeft dan wel een andere benaming te mogen gebruiken, indien de stof voldoet aan de criteria van bijlage I, deel 1, en indien hij kan aantonen dat bekendmaking van de chemische identiteit van die stof op het etiket of het veiligheidsinformatieblad de vertrouwelijkheid van zijn werkzaamheden, en in het bijzonder zijn intellectuele eigendom, in gevaar zou brengen.
2. De in lid 1 van dit artikel bedoelde verzoeken worden gedaan in het in artikel 111 van Verordening (EG) nr. 1907/2006 bedoelde formaat; voor deze verzoeken wordt een vergoeding geheven.
▼M37
De hoogte van de vergoedingen wordt door de Commissie door middel van uitvoeringshandelingen vastgesteld. Die uitvoeringshandelingen worden volgens de in artikel 54, lid 2, van deze verordening bedoelde onderzoeksprocedure vastgesteld.
▼B
Voor het MKB wordt een lagere vergoeding vastgesteld.
3. Het Agentschap kan de fabrikant, importeur of downstreamgebruiker die het verzoek heeft ingediend om nadere informatie vragen indien dat nodig is om een besluit te nemen. Indien het Agentschap binnen zes weken na het verzoek of de ontvangst van nadere informatie geen bezwaar aantekent, wordt het gebruik van de naam waarom is verzocht, geacht te zijn toegestaan.
4. Indien het Agentschap het verzoek niet aanvaardt, zijn de praktische regelingen bedoeld in artikel 118, lid 3, van Verordening (EG) nr. 1907/2006 van toepassing.
5. Het Agentschap stelt de bevoegde autoriteiten in overeenstemming met lid 3 of lid 4, in kennis van het resultaat van het verzoek en verstrekt hen de door de fabrikant, importeur of downstreamgebruiker ingediende informatie.
6. Ingeval uit nieuwe informatie blijkt dat het gebruik van een andere chemische naam niet voldoende informatie verschaft voor de nodige veiligheidsaanbevelingen inzake gezondheid en veiligheid op het werk en voor minimalisatie van de risico's van het omgaan met het mengsel, herbeziet het Agentschap zijn besluit betreffende het gebruik van de andere chemische naam. Het Agentschap kan zijn besluit intrekken of wijzigen bij een besluit waarin het specificeert welke andere chemische naam mag worden gebruikt. Indien het Agentschap zijn besluit intrekt of wijzigt, zijn de praktische regelingen bedoeld in artikel 118, lid 3, van Verordening (EG) nr. 1907/2006 van toepassing.
7. Indien het gebruik van een andere chemische naam is toegestaan maar de indeling van de stof in een mengsel waarvoor de naam is gebruikt niet langer aan de criteria vastgelegd in bijlage I, afdeling 1.4.1, voldoet, gebruikt de leverancier van die stof in een mengsel de productidentificatie van de stof, overeenkomstig artikel 18, op het etiket en in het veiligheidsblad, en niet de andere chemische naam.
8. Voor stoffen, als zodanig of in een mengsel, waarvoor een verantwoording overeenkomstig artikel 10, onder a), xi), van Verordening (EG) nr. 1907/2006 betreffende informatie als bedoeld in artikel 119, lid 2, onder f) of onder g), van die verordening door het Agentschap als geldig is aanvaard, mag de fabrikant, importeur of downstreamgebruiker op het etiket en in het veiligheidsblad een naam gebruiken die op het internet openbaar wordt gemaakt. Voor stoffen in een mengsel waarvoor artikel 119, lid 2, onder f) of onder g), van die verordening niet langer van toepassing is, mag de fabrikant, importeur of downstreamgebruiker het Agentschap verzoeken een andere chemische naam, als beschreven in lid 1 van dit artikel, te mogen gebruiken.
9. Indien de leverancier van een mengsel vóór 1 juni 2015 overeenkomstig artikel 15 van Richtlijn 1999/45/EG heeft aangetoond dat bekendmaking van de chemische identiteit van een stof in een mengsel de vertrouwelijke aard van zijn werkzaamheden in gevaar zou brengen, kan hij voor de toepassing van deze verordening van de overeengekomen andere naam gebruik blijven maken.
```

### eu-clp-regulation-1272-2008 p-5a02a2746f02d8be13946bee (cited by lk-4584f54b-746d-46c1-8d37-88473ea92f65, lk-b1c6319a-3ba1-4ae3-96bb-563c1ea22d51, lk-cd44e6a1-f3d9-4c5c-bcb9-6d3ec23201db)

```text
Artikel 25
Aanvullende informatie op het etiket
1. Indien als gevaarlijk ingedeelde stoffen of mengsels de in bijlage II, punten 1.1 en 1.2, bedoelde fysische of gezondheidseigenschappen hebben, wordt een vermelding opgenomen in de rubriek voor aanvullende informatie op het etiket.
De te gebruiken vermeldingen zijn opgenomen in bijlage II, punten 1.1 en 1.2, en bijlage III, deel 2.
Indien een stof is opgenomen in bijlage VI, deel 3, worden de daarin voor die stof opgenomen aanvullende gevarenaanduidingen opgenomen in de rubriek voor aanvullende informatie op het etiket.
2. Indien als gevaarlijk ingedeelde stoffen of mengsels binnen de werkingssfeer van Richtlijn 91/414/EEG vallen, wordt een vermelding opgenomen in de rubriek voor aanvullende informatie op het etiket.
De vermelding wordt geformuleerd overeenkomstig bijlage II, deel 4, en bijlage III, deel 3, bij deze verordening.
▼M37
3. De leverancier kan in de rubriek voor aanvullende informatie op het etiket andere aanvullende informatie dan bedoeld in de leden 1, 2, en 6 tot en met 9, opnemen, mits die informatie het niet moeilijker maakt de in artikel 17, lid 1, punten a) tot en met g), genoemde etiketteringselementen te onderscheiden en die informatie nadere bijzonderheden verstrekt en niet in tegenspraak is met of twijfel zaait over de geldigheid van de met die etiketteringselementen verstrekte informatie.
▼B
4. Vermeldingen zoals „niet toxisch”, „onschadelijk”, „niet vervuilend”, „milieuvriendelijk” of andere vermeldingen die aangeven dat een stof of mengsel niet gevaarlijk is dan wel andere aanduidingen of aanbevelingen die niet stroken met de indeling van die stof of dat mengsel, mogen niet op het etiket of de verpakking van stoffen en mengsels worden aangebracht.
▼M2 —————
▼B
6. ►M37 De speciale etiketteringsvoorschriften van deel 2 van bijlage II zijn van toepassing op mengsels die stoffen als bedoeld in deel 2 van die bijlage bevatten. ◄
De aanduidingen worden geformuleerd overeenkomstig bijlage III, deel 3, en worden in de rubriek voor aanvullende informatie van het etiket geplaatst.
Op het etiket wordt voorts de in artikel 18 bedoelde productidentificatie vermeld, alsmede de naam, het adres en het telefoonnummer van de leverancier van het mengsel.
▼M21
7. Wanneer de indiener krachtens bijlage VIII een unieke formule-identificatie (Unique Formula Identifier) creëert, moet deze overeenkomstig deel A, punt 5, van die bijlage in de aanvullende informatie op het etiket worden vermeld.
▼M25
8. In het geval van een naar wens bereide verf waarvoor geen indiening overeenkomstig bijlage VIII heeft plaatsgevonden en geen overeenkomstige unieke formule-identificatie is aangemaakt, worden de unieke formule-identificaties van alle in een concentratie van meer dan 0,1 % in de naar wens bereide verf voorkomende mengsels die krachtens artikel 45 moeten worden gemeld, opgenomen in de aanvullende informatie op het etiket van de naar wens bereide verf, bij elkaar en in afnemende volgorde van de concentratie van de mengsels in de naar wens bereide verf, overeenkomstig de bepalingen van bijlage VIII, deel A, punt 5.
```

### eu-clp-regulation-1272-2008 p-67cc19028c4b748098ba99da (context by lk-6bc5f519-e5df-4d48-975b-580e20583325, lk-ae236b05-4d5a-4a56-b8d4-f2af1d3641c2)

```text
2. IDENTIFICATIE VAN DE GEVAREN EN AANVULLENDE INFORMATIE
Dit punt bevat de informatie die vereist is met betrekking tot de gezondheids- en fysische gevaren van het mengsel en de passende waarschuwingen voor die gevaren, alsmede de aanvullende informatie die bij een indiening moet worden gevoegd.
2.1. Indeling van het mengsel
De indeling van het mengsel met betrekking tot de gezondheids- en fysische gevaren (gevarenklasse, ‐categorie en ‐aanduiding) wordt aangegeven overeenkomstig de indelingsregels van bijlage I.
2.2. Etiketteringselementen
De volgende krachtens artikel 17 vereiste etiketteringselementen moeten in voorkomend geval worden aangebracht:
— gevarenpictogramcodes (bijlage V);
— signaalwoord;
— gevarenaanduidingscodes (bijlage III, met inbegrip van aanvullende gevareninformatie);
— veiligheidsaanbevelingscodes (bijlage IV).
2.3. Toxicologische informatie
De indiening moet de informatie over de toxicologische effecten van het mengsel of de bestanddelen daarvan bevatten die overeenkomstig bijlage II bij Verordening (EG) nr. 1907/2006 vereist is in rubriek 11 van het veiligheidsinformatieblad van het mengsel.
2.4. Aanvullende informatie
De volgende aanvullende informatie moet worden verstrekt:
— het type en de grootte van de verpakking waarin het mengsel voor gebruik door consumenten of voor beroepsmatig gebruik in de handel wordt gebracht;
— de kleur(en) en de fysische toestand(en) van het mengsel zoals geleverd;
— de pH, indien beschikbaar, van het mengsel zoals geleverd of, indien het product een vaste stof is, de pH van een waterige vloeistof of oplossing met een bepaalde concentratie. De concentratie van het testmengsel in water moet worden aangegeven. Als de pH niet beschikbaar is, moeten de redenen daarvoor worden opgegeven;
— de productcategorie (zie deel A, punt 3.4);
— het gebruik (door de consument, beroepsmatig gebruik, industrieel gebruik of een combinatie daarvan).
3. INFORMATIE OVER DE BESTANDDELEN VAN MENGSELS
```

### eu-clp-regulation-1272-2008 p-ad9b094dd66f4a6fe9656048 (context by lk-8c640d05-7b2c-4c8f-a5e3-bde730bb2c04)

```text
Artikel 9
Evaluatie van de informatie over de gevaren van stoffen en mengsels
1. Fabrikanten, importeurs en downstreamgebruikers van een stof of mengsel evalueren de overeenkomstig hoofdstuk 1 van deze titel geïnventariseerde informatie aan de hand van de indelingscriteria voor elke gevarenklasse of onderverdeling daarvan in bijlage I, delen 2 tot en met 5, om de aan de stof of het mengsel verbonden gevaren te identificeren.
2. Bij de evaluatie van over een stof of mengsel beschikbare testgegevens die zijn verkregen met andere dan de in artikel 8, lid 3, bedoelde testmethoden, vergelijken fabrikanten, importeurs en downstreamgebruikers de gebruikte testmethoden met de in dat artikel aangegeven methoden om na te gaan of de gebruikte methoden van invloed zijn op de in lid 1 van dit artikel bedoelde evaluatie.
▼M37
3. Indien de in lid 1 bedoelde criteria niet rechtstreeks op de beschikbare geïnventariseerde informatie kunnen worden toegepast, maken fabrikanten, importeurs en downstreamgebruikers een evaluatie door bepaling van de bewijskracht op basis van een beoordeling door deskundigen overeenkomstig punt 1.1.1 van bijlage I bij deze verordening, waarbij zij alle beschikbare informatie in aanmerking nemen die van invloed is op de bepaling van de gevaren van de stof of het mengsel, en overeenkomstig punt 1.2 van bijlage XI bij Verordening (EG) nr. 1907/2006.
4. Bij de evaluatie van informatie over de gevaren van mengsels maken fabrikanten, importeurs en downstreamgebruikers, indien voor het mengsel zelf geen of ontoereikende testgegevens beschikbaar zijn, gebruik van de in punt 1.1.3 van bijlage I en in elk punt van de delen 3 en 4 van die bijlage bedoelde extrapolatieprincipes.
Indien meer dan één soortgelijk mengsel beschikbaar is wanneer zij gebruikmaken van de extrapolatieprincipes, passen fabrikanten, importeurs en downstreamgebruikers een bepaling van de bewijskracht op basis van een beoordeling door deskundigen toe overeenkomstig punt 1.1.1 van bijlage I bij deze verordening, waarbij zij alle beschikbare informatie in aanmerking nemen die van invloed is op de bepaling van de gevaren van het mengsel, en overeenkomstig punt 1.2 van bijlage XI bij Verordening (EG) nr. 1907/2006 voor de selectie van de geschiktste soortgelijke mengsels overeenkomstig artikel 6, lid 5, van deze verordening voor hun besluit inzake indeling.
Bij de evaluatie van de informatie over de gevaren van mengsels evalueren fabrikanten, importeurs en downstreamgebruikers, indien toepassing van de extrapolatieprincipes overeenkomstig de eerste en de tweede alinea met die informatie niet mogelijk is, de informatie met behulp van de andere methode(n) zoals beschreven in de delen 3 en 4 van bijlage I.
▼B
5. Bij het beoordelen van de beschikbare informatie voor indeling, bezien de fabrikanten, importeurs en downstreamgebruikers de vorm(en) of de fysische toestand(en) waarin de stof of het mengsel in de handel wordt gebracht en die naar redelijke verwachting wordt gebruikt.
▼M37
```

### eu-clp-regulation-1272-2008 p-3a9b38ee938a2e45c57ef8d8 (cited by lk-8c640d05-7b2c-4c8f-a5e3-bde730bb2c04)

```text
Artikel 10
Concentratiegrenzen, M-factoren en acutetoxiciteitsschattingen voor de indeling van stoffen en mengsels
1. Specifieke concentratiegrenzen en algemene concentratiegrenzen zijn aan een stof toegewezen drempels waarop of waarboven de aanwezigheid van de betrokken stof als geïdentificeerde verontreiniging, additief of afzonderlijk bestanddeel in een andere stof of in een mengsel ertoe leidt dat de stof of het mengsel als gevaarlijk wordt ingedeeld.
Specifieke concentratiegrenzen worden vastgesteld door de fabrikant, importeur of downstreamgebruiker indien uit adequate en betrouwbare wetenschappelijke informatie blijkt dat het gevaar van een stof evident is wanneer die stof aanwezig is in een concentratie die kleiner is dan de in bijlage I, deel 2, voor de gevarenklassen vermelde concentraties of onder de in bijlage I, delen 3, 4 en 5, voor de gevarenklassen vermelde algemene concentratiegrenzen ligt.
In uitzonderlijke omstandigheden kunnen fabrikanten, importeurs en downstreamgebruikers een specifieke concentratiegrens voor een stof vaststellen indien uit adequate, betrouwbare en overtuigende wetenschappelijke informatie blijkt dat het gevaar van een als gevaarlijk ingedeelde stof niet evident is in een concentratie die hoger is dan de in bijlage I, deel 2, voor de toepasselijke gevarenklassen vermelde concentraties of hoger dan de in bijlage I, delen 3, 4 en 5, voor de toepasselijke gevarenklassen vermelde algemene concentratiegrenzen.
2. Fabrikanten, importeurs en downstreamgebruikers stellen M-factoren vast voor stoffen die ingedeeld zijn als gevaarlijk voor het aquatisch milieu, acuut categorie 1 of chronisch categorie 1.
3. Fabrikanten, importeurs en downstreamgebruikers stellen acutetoxiciteitsschattingen op voor stoffen die zijn ingedeeld als acuut toxisch voor de menselijke gezondheid.
4. In afwijking van lid 1, tweede en derde alinea, mogen voor geharmoniseerde gevarenklassen of onderverdelingen van stoffen opgenomen in deel 3 van bijlage VI geen specifieke concentratiegrenzen worden vastgesteld.
5. In afwijking van lid 2 mogen voor geharmoniseerde gevarenklassen of onderverdelingen van stoffen opgenomen in deel 3 van bijlage VI, waarvoor in dat deel een M-factor is opgenomen, geen M-factoren worden vastgesteld.
Indien in deel 3 van bijlage VI geen M-factor is opgenomen voor stoffen die ingedeeld zijn als gevaarlijk voor het aquatisch milieu, acuut categorie 1 of chronisch categorie 1, wijst de fabrikant, importeur of downstreamgebruiker evenwel een M-factor toe op basis van de beschikbare gegevens voor de stof. Wanneer een mengsel dat de stof bevat, door de fabrikant, importeur of downstreamgebruiker wordt ingedeeld met gebruikmaking van de optelmethode, wordt die M-factor gebruikt.
6. In afwijking van lid 3 mogen voor geharmoniseerde gevarenklassen of onderverdelingen van stoffen opgenomen in deel 3 van bijlage VI, waarvoor in dat deel een acutetoxiciteitsschatting is opgenomen, geen acutetoxiciteitsschattingen worden vastgesteld.
7. Bij de vaststelling van de specifieke concentratiegrens, M-factor of acutetoxiciteitsschatting houden fabrikanten, importeurs en downstreamgebruikers rekening met de eventuele specifieke concentratiegrenzen, M-factoren of acutetoxiciteitsschattingen voor die stof die in de inventaris van indelingen en etiketteringen zijn opgenomen.
8. Overeenkomstig lid 1, tweede en derde alinea, vastgestelde specifieke concentratiegrenzen hebben voorrang op de concentratiegrenzen die zijn vastgesteld in de toepasselijke punten van deel 2 van bijlage I of de algemene concentratiegrenzen voor indeling die zijn vastgesteld in de toepasselijke punten van de delen 3, 4 en 5 van die bijlage.
9. Het Agentschap verstrekt nadere richtsnoeren voor de toepassing van de leden 1, 2 en 3.
10. Wanneer een mengsel een stof bevat die uitsluitend wegens de aanwezigheid van een geïdentificeerde verontreiniging, additief of afzonderlijk bestanddeel als gevaarlijk is ingedeeld, zijn de in lid 1, tweede en derde alinea, bedoelde concentratiegrenzen van toepassing op de concentratie van die geïdentificeerde verontreiniging, dat additief of dat afzonderlijke bestanddeel in het mengsel.
11. Wanneer een mengsel een ander mengsel bevat, zijn de in lid 1, tweede en derde alinea, bedoelde concentratiegrenzen van toepassing op de concentratie van de geïdentificeerde verontreiniging, het additief of het afzonderlijk bestanddeel die of dat is bedoeld in lid 10 in het uiteindelijk gevormde mengsel.
▼B
```

### eu-clp-regulation-1272-2008 p-c32a7b81f8af0b3a9ddb4bd4 (context by lk-8c640d05-7b2c-4c8f-a5e3-bde730bb2c04)

```text
Artikel 11
Ondergrenzen
1. Indien een stof een andere, op zichzelf als gevaarlijk ingedeelde stof bevat, hetzij als geïdentificeerde verontreiniging, additief of afzonderlijk bestanddeel, wordt hiermee voor de indeling rekening gehouden als de concentratie van de geïdentificeerde verontreiniging, het additief of het afzonderlijke bestanddeel gelijk aan of groter is dan de toepasselijke ondergrens overeenkomstig lid 3.
2. Indien een mengsel als bestanddeel of als geïdentificeerde verontreiniging of additief een als gevaarlijk ingedeelde stof bevat, wordt voor de indeling met deze informatie rekening gehouden als de concentratie van die stof gelijk aan of groter is dan de toepasselijke ondergrens overeenkomstig lid 3.
3. De in de leden 1 en 2 bedoelde ondergrens wordt bepaald zoals aangegeven in punt 1.1.2.2 van bijlage I.
```

### eu-clp-regulation-1272-2008 p-a5d6c05444c5fe862753cc3c (cited by lk-8c640d06-7b2c-4c8f-a5e3-bde730bb2c05, lk-c0066bc9-ea9d-4908-aa30-1a11b8bf5411)

```text
Artikel 15
Evaluatie van de indeling van stoffen en mengsels
1. Fabrikanten, importeurs en downstreamgebruikers nemen alle redelijke maatregelen die hen ter beschikking staan om zich op de hoogte te stellen van nieuwe wetenschappelijke of technische informatie die gevolgen kan hebben voor de indeling van de stoffen of mengsels die zij in de handel brengen. Ingeval een fabrikant, importeur of downstreamgebruiker kennis heeft van informatie die hij adequaat en betrouwbaar acht, voert die fabrikant, importeur of downstreamgebruiker onverwijld een nieuwe evaluatie overeenkomstig dit hoofdstuk uit.
2. Indien de fabrikant, importeur of downstreamgebruiker wijzigingen aanbrengt in de samenstelling van een mengsel dat als gevaarlijk is ingedeeld, voert hij een nieuwe evaluatie overeenkomstig dit hoofdstuk uit indien:
a) de oorspronkelijke concentratie van een of meer van de gevaarlijke bestanddelen gelijk is aan of hoger is dan de in tabel 1.2 van bijlage I, deel 1, vermelde concentratiegrenzen;
b) de samenstelling is gewijzigd door een of meer bestanddelen te vervangen of toe te voegen in concentraties die gelijk zijn aan of hoger zijn dan de in artikel 11, lid 3, bedoelde ondergrens.
3. Een nieuwe evaluatie overeenkomstig de leden 1 en 2 is niet nodig indien er valide wetenschappelijke bewijzen zijn dat dit niet tot een andere indeling zal leiden.
4. Fabrikanten, importeurs en downstreamgebruikers wijzigen de indeling van de stof of het mengsel overeenkomstig de resultaten van de nieuwe evaluatie, tenzij er in bijlage VI, deel 3, geharmoniseerde indelingen of onderverdelingen voor de stoffen zijn vermeld.
5. Voor de toepassing van de leden 1 tot en met 4 van dit artikel zijn, ingeval de stof of het mengsel onder het toepassingsgebied van Richtlijn 91/414/EEG of Richtlijn 98/8/EG valt, de voorschriften van die richtlijnen eveneens van toepassing.
```

### eu-clp-regulation-1272-2008 p-1a21edf7b5fa8e75da6b83c2 (cited by lk-8c640d06-7b2c-4c8f-a5e3-bde730bb2c05, lk-c0066bc9-ea9d-4908-aa30-1a11b8bf5411)

```text
Artikel 16
Indeling van stoffen die in de inventaris van indelingen en etiketteringen zijn opgenomen
1. Fabrikanten en importeurs mogen een stof anders indelen dan in de inventaris van indelingen en etiketteringen is gebeurd, mits zij bij de kennisgeving overeenkomstig artikel 40 de redenen voor de indeling aan het Agentschap meedelen.
2. Lid 1 is niet van toepassing als de in de inventaris van indelingen en etiketteringen opgenomen indeling een geharmoniseerde indeling is die in bijlage VI, deel 3, is opgenomen.
TITEL III
VOORLICHTING OVER DE GEVAREN VIA HET ETIKET
HOOFDSTUK 1
Inhoud van het etiket
```

### eu-clp-regulation-1272-2008 p-01b63d64d35d06bd826c7a10 (context by lk-8c640d06-7b2c-4c8f-a5e3-bde730bb2c05)

```text
Artikel 17
Algemene voorschriften
1. Als gevaarlijk ingedeelde stoffen en mengsels die zijn verpakt, worden van een etiket voorzien dat de volgende elementen bevat:
a) de naam, het adres en het telefoonnummer van de leverancier(s);
b) de nominale hoeveelheid van de stof of het mengsel in de aan het publiek aangeboden verpakking, tenzij die hoeveelheid elders op de verpakking wordt vermeld;
c) productidentificaties zoals vermeld in artikel 18;
d) indien toepasselijk, gevarenpictogrammen overeenkomstig artikel 19;
e) indien toepasselijk, signaalwoorden overeenkomstig artikel 20;
f) indien toepasselijk, gevarenaanduidingen overeenkomstig artikel 21;
g) indien toepasselijk, de toepasselijke veiligheidsaanbevelingen overeenkomstig artikel 22;
h) indien toepasselijk, een rubriek voor aanvullende informatie overeenkomstig artikel 25.
2. Het etiket wordt gesteld in de officiële taal of talen van de lidstaat (lidstaten) waar de stof of het mengsel in de handel wordt gebracht, tenzij door de betrokken lidstaat (lidstaten) anders wordt bepaald.
Leveranciers mogen op het etiket meer talen gebruiken dan door de lidstaten wordt vereist, mits in alle gebruikte talen dezelfde gegevens worden vermeld.
```

### eu-clp-regulation-1272-2008 p-8867265f926346295369bb7b (context by lk-8c640d0a-7b2c-4c8f-a5e3-bde730bb2c09)

```text
Artikel 33
Specifieke voorschriften voor de etikettering van buitenverpakkingen, binnenverpakkingen en enkele verpakkingen
1. Indien een verpakking bestaat uit een buiten-, binnen- en enigerlei tussenverpakking, en de buitenverpakking voldoet aan de etiketteringsvoorschriften voor het vervoer van gevaarlijke goederen, worden de binnen- en tussenverpakking overeenkomstig deze verordening geëtiketteerd. Ook de buitenverpakking kan overeenkomstig deze verordening worden geëtiketteerd. Indien de bij deze verordening voorgeschreven gevarenpictogrammen verband houden met dezelfde gevaren als die van het vervoer van gevaarlijke goederen, behoeven de bij deze verordening voorgeschreven gevarenpictogrammen niet op de buitenverpakking te worden aangebracht.
2. Indien de buitenverpakking van een pakket niet aan de etiketteringsvoorschriften voor het vervoer van gevaarlijke goederen behoeft te voldoen, worden zowel de buiten- als enigerlei binnenverpakking, waaronder de tussenverpakking, overeenkomstig deze verordening geëtiketteerd. Indien de binnen- of tussenverpakking goed zichtbaar zijn door de buitenverpakking heen, behoeft de buitenverpakking evenwel niet te worden geëtiketteerd.
3. Enkele verpakkingen die aan de voorschriften voor het vervoer van gevaarlijke goederen voldoen, worden geëtiketteerd overeenkomstig deze verordening en overeenkomstig de voorschriften voor het vervoer van gevaarlijke goederen. Indien de bij deze verordening voorgeschreven gevarenpictogrammen verband houden met dezelfde gevaren als die van het vervoer van gevaarlijke goederen, behoeven de bij deze verordening voorgeschreven gevarenpictogrammen niet te worden aangebracht.
```

### eu-clp-regulation-1272-2008 p-f9b3eb0890d6a4a2a93ecf00 (cited by lk-8c640d0a-7b2c-4c8f-a5e3-bde730bb2c09)

```text
Artikel 34
Verslag over de mededeling van informatie over veilig gebruik van chemische stoffen
1. Uiterlijk op 20 januari 2012 voert het Agentschap een onderzoek uit naar de mededeling van informatie aan het publiek over het veilige gebruik van stoffen en mengsels, en naar de mogelijke behoefte aan aanvullende informatie op het etiket. Dit onderzoek gebeurt in overleg met de bevoegde instanties en de belanghebbende partijen en bouwt, indien toepasselijk, voort op de beste praktijken ter zake.
2. Onverminderd de etiketteringsvoorschriften vastgelegd in deze titel, legt de Commissie, op basis van het in lid 1 bedoelde onderzoek, het Europees Parlement en de Raad een verslag voor, en dient zij, indien zulks gerechtvaardigd is, een wetgevingsvoorstel tot wijziging van deze verordening in.
▼M37
Hoofdstuk 3
Opmaak van de etikettering
```

### eu-clp-regulation-1272-2008 p-cddf77ba4b912b95d2d944b5 (context by lk-8c640d0a-7b2c-4c8f-a5e3-bde730bb2c09)

```text
Artikel 34 bis
Fysieke en digitale etikettering
1. De in artikel 17 bedoelde etiketteringselementen voor stoffen en mengsels worden verstrekt op een etiket in fysieke vorm (“fysiek etiket”). Naast het fysieke etiket kunnen de in artikel 17 bedoelde etiketteringselementen in digitale vorm worden verstrekt (“digitaal etiket”).
2. In afwijking van lid 1 is het leveranciers toegestaan de in punt 1.6 van bijlage I vermelde etiketteringselementen uitsluitend op een digitaal etiket te verstrekken.
Indien de in punt 1.6 van bijlage I vermelde etiketteringselementen uitsluitend op een digitaal etiket worden verstrekt, verstrekken leveranciers die etiketteringselementen op mondeling of schriftelijk verzoek of, wanneer het digitale etiket tijdelijk niet beschikbaar is op het moment van aankoop van de stof of het mengsel, op alternatieve wijze. De leveranciers verstrekken deze elementen onafhankelijk van een aankoop en kosteloos.
3. Wanneer de informatie via een digitaal etiket wordt verstrekt, zijn de voorschriften voor digitale etiketten van artikel 34 ter van toepassing.
```

### eu-clp-regulation-1272-2008 p-df7fd2d405725a446f2338b6 (context by lk-8c640d10-7b2c-4c8f-a5e3-bde730bb2c0f)

```text
Artikel 36
Harmonisatie van de indeling en etikettering van stoffen
1. Een stof die voor de volgende eigenschappen voldoet aan de in bijlage I opgenomen criteria, wordt normaliter een geharmoniseerde indeling en etikettering toegekend overeenkomstig artikel 37:
▼M37
a) sensibilisatie van de luchtwegen, categorie 1, 1A of 1B (punt 3.4 van bijlage I);
▼B
b) mutageniteit in geslachtscellen, categorie 1A, 1B of 2 (bijlage I, afdeling 3.5);
c) kankerverwekkendheid, categorie 1A, 1B of 2 (bijlage I, afdeling 3.6);
d) voortplantingstoxiciteit, categorie 1A, 1B of 2 (bijlage I, afdeling 3.7);
▼M37
e) hormoonontregelende werking met gevolgen voor de menselijke gezondheid, categorie 1 of 2 (punt 3.11 van bijlage I);
f) hormoonontregelende werking met gevolgen voor het milieu, categorie 1 of 2 (punt 4.2 van bijlage I);
g) persistent, bioaccumulerend en toxisch (punt 4.3 van bijlage I);
h) zeer persistent, zeer bioaccumulerend (punt 4.3 van bijlage I);
i) persistent, mobiel en toxisch (punt 4.4 van bijlage I);
j) zeer persistent, zeer mobiel (punt 4.4 van bijlage I).
▼M37
2. Stoffen die werkzame stoffen zijn die onder het toepassingsgebied van Verordening (EG) nr. 1107/2009 of Verordening (EU) nr. 528/2012 vallen, zijn onderworpen aan geharmoniseerde indeling en etikettering. Op die stoffen zijn de in artikel 37, leden 1, 4, 5 en 6, vastgelegde procedures van toepassing.
▼B
3. Indien een stof voldoet aan de criteria voor andere dan de in lid 1 bedoelde gevarenklassen of onderverdelingen, en niet onder lid 2 valt, kan per geval ook aan bijlage VI een geharmoniseerde indeling en etikettering overeenkomstig artikel 37 worden toegevoegd indien wordt aangetoond dat deze maatregelen op Gemeenschapsniveau nodig zijn.
```

### eu-clp-regulation-1272-2008 p-4c4dc9f1932df812beb3db24 (cited by lk-8c640d10-7b2c-4c8f-a5e3-bde730bb2c0f)

```text
Artikel 37
Procedure voor de harmonisatie van de indeling en etikettering van stoffen
▼M37
1. Een bevoegde instantie kan bij het Agentschap een voorstel voor een geharmoniseerde indeling en etikettering van een stof of een groep stoffen of voor een herziening daarvan indienen, in voorkomend geval met specifieke concentratiegrenzen, M-factoren of acutetoxiciteitsschattingen.
De Commissie kan het Agentschap of de overeenkomstig artikel 1, lid 2, van Verordening (EG) nr. 178/2002 opgerichte Europese Autoriteit voor voedselveiligheid (“de Autoriteit”) verzoeken een voorstel voor een geharmoniseerde indeling en etikettering van een stof of een groep stoffen of een herziening daarvan en, in voorkomend geval, specifieke concentratiegrenzen, M-factoren of acutetoxiciteitsschattingen op te stellen. De Commissie kan het voorstel vervolgens indienen bij het Agentschap.
De in de eerste en tweede alinea bedoelde voorstellen voor geharmoniseerde indeling en etikettering van een stof of een groep stoffen worden ingediend in het formaat dat in deel 2 van bijlage VI is aangegeven en bevatten de in deel 1 van bijlage VI genoemde relevante informatie.
▼M37
1 bis.
Wanneer dit wetenschappelijk gerechtvaardigd en mogelijk wordt geacht door een bevoegde instantie of de Commissie, wordt er in voorstellen voor geharmoniseerde indeling en etikettering naar gestreefd voorrang te geven aan groepen stoffen boven afzonderlijke stoffen.
1 ter.
Het Agentschap en de Autoriteit kunnen de bevoegde instanties en de Commissie op eigen initiatief wetenschappelijk advies verstrekken waarin wordt aangegeven dat een geharmoniseerde indeling en etikettering van een stof of groep stoffen passend is.
▼M37
2. Fabrikanten, importeurs en downstreamgebruikers kunnen bij het Agentschap een voorstel voor een geharmoniseerde indeling en etikettering van stoffen indienen, in voorkomend geval met specifieke concentratiegrenzen, M-factoren of acutetoxiciteitsschattingen, mits voor die stoffen ten aanzien van de in het voorstel aangegeven gevarenklasse of onderverdeling geen vermelding is opgenomen in deel 3 van bijlage VI.
▼B
Het voorstel wordt opgesteld overeenkomstig de desbetreffende gedeelten van de punten 1, 2 en 3 van bijlage I bij Verordening (EG) nr. 1907/2006 en volgens het formaat in deel B van het chemische veiligheidsrapport van punt 7 van die bijlage. Het bevat de relevante informatie zoals aangegeven in bijlage VI, deel 1, bij deze verordening. Artikel 111 van Verordening (EG) nr. 1907/2006 is van toepassing.
▼M37
2 bis.
Alvorens een voorstel bij het Agentschap in te dienen, stelt een bevoegde instantie, fabrikant, importeur of downstreamgebruiker het Agentschap in kennis van zijn voornemen om een voorstel voor geharmoniseerde indeling en etikettering in te dienen.
Wanneer de Commissie op grond van lid 1, tweede alinea, om de opstelling van een voorstel heeft verzocht, stelt zij het Agentschap van dat verzoek in kennis.
Binnen een week na ontvangst van de in de eerste en tweede alinea bedoelde kennisgeving publiceert het Agentschap de naam en, indien van toepassing, het EG- en CAS-nummer van de stof(fen), de status van het voorstel en de naam van de indiener. Het Agentschap werkt de informatie over de status van het voorstel bij na de voltooiing van elke fase van het in de leden 4 en 5 bedoelde proces.
```

### eu-clp-regulation-1272-2008 p-6ead6c1fb244c1365c4f8521 (context by lk-8c640d10-7b2c-4c8f-a5e3-bde730bb2c0f; excerpt; retrieve the complete passage with source.passages)

```text
Indien een bevoegde instantie een voorstel overeenkomstig lid 6 ontvangt, stelt zij het Agentschap daarvan in kennis en verstrekt zij alle relevante informatie over de redenen waarom zij het voorstel aanvaardt of verwerpt. Het Agentschap deelt die informatie met de overige bevoegde instanties.
▼M37
3. Indien het voorstel van de fabrikant, importeur of downstreamgebruiker de geharmoniseerde indeling en etikettering van stoffen overeenkomstig artikel 36, lid 3, betreft, gaat het vergezeld van de vergoeding die door de Commissie door middel van een uitvoeringshandeling volgens de in artikel 54, lid 2, bedoelde onderzoeksprocedure is vastgesteld.
▼B
4. Het krachtens artikel 76, lid 1, onder c), van Verordening (EG) nr. 1907/2006 ingestelde Comité risicobeoordeling van het Agentschap brengt binnen achttien maanden na ontvangst van een voorstel overeenkomstig lid 1 of lid 2 daarover advies uit en stelt de betrokken partijen in de gelegenheid opmerkingen te maken. Het Agentschap zendt het advies en de eventuele opmerkingen aan de Commissie.
▼M37
5. Indien de Commissie van oordeel is dat de harmonisatie van de indeling en etikettering van de betrokken stof passend is, stelt zij overeenkomstig artikel 53 bis onverwijld, en bij voorkeur vóór het einde van het kalenderjaar volgend op de bekendmaking van het advies van het Comité risicobeoordeling, gedelegeerde handelingen vast tot wijziging van bijlage VI door te voorzien in de opneming van stoffen, samen met de bijbehorende indeling en etiketteringselementen alsook, in voorkomend geval, de specifieke concentratiegrenzen, M-factoren of acutetoxiciteitsschattingen in tabel 3 in deel 3 van bijlage VI.
Indien dit in geval van de harmonisatie van de indeling en etikettering van stoffen om dwingende redenen van urgentie vereist is, is de in artikel 53 ter neergelegde procedure van toepassing op overeenkomstig dit lid vastgestelde gedelegeerde handelingen.
6. Fabrikanten, importeurs en downstreamgebruikers die over nieuwe informatie beschikken die tot een wijziging kan leiden van de geharmoniseerde indeling en etikettering van stoffen in deel 3 van bijlage VI dienen bij de bevoegde instantie in een van de lidstaten waar de stoffen in de handel zijn gebracht een voorstel in overeenkomstig lid 2, tweede alinea.
▼M37
7. Om een dubbele beoordeling van gevaarlijke eigenschappen van stoffen te voorkomen, is de Commissie bevoegd overeenkomstig artikel 53 bis gedelegeerde handelingen vast te stellen tot wijziging van tabel 3 in deel 3 van bijlage VI bij de onderhavige verordening om:
a) uiterlijk op 11 juni 2026 stoffen op te nemen als stoffen met hormoonontregelende werking met gevolgen voor de menselijke gezondheid, categorie 1, als stoffen met hormoonontregelende werking met gevolgen voor het milieu, categorie 1, als persistent, bioaccumulerend en toxisch, of als zeer persistent, zeer bioaccumulerend, samen met de relevante indelings- en etiketteringselementen op basis van de respectieve criteria, indien uiterlijk op 11 juni 2025 deze stoffen:
i) zijn opgenomen in de in artikel 59, lid 1, van Verordening (EG) nr. 1907/2006 bedoelde lijst van in aanmerking komende stoffen omdat zij hormoonontregelende eigenschappen voor de menselijke gezondheid of het milieu hebben, of persistent, bioaccumulerend en toxisch of zeer persistent en zeer bioaccumulerend zijn,
ii) worden beschouwd als stoffen met hormoonontregelende eigenschappen, overeenkomstig punt 3.6.5 of punt 3.8.2 van bijlage II bij Verordening (EG) nr. 1107/2009, of als persistente, bioaccumulerende en toxische, of als zeer persistente en zeer bioaccumulerende stoffen, overeenkomstig punt 3.7.2 of 3.7.3 van bijlage II bij die verordening, en er uit hoofde van die verordening een besluit is genomen over de aanvraag tot goedkeuring of verlenging van de goedkeuring van die stoffen;
iii) worden beschouwd als stoffen met hormoonontregelende eigenschappen, overeenkomstig artikel 1 van Gedelegeerde Verordening (EU) 2017/2100, of als persistente, bioaccumulerende en toxische of zeer persistente en zeer bioaccumulerende stoffen, overeenkomstig artikel 5, lid 1, punt e), van Verordening (EU) nr. 528/2012 en er uit hoofde van Verordening (EU) nr. 528/2012 een besluit is genomen over de aanvraag tot goedkeuring of verlenging van de goedkeuring van die stoffen, en
b) in tabel 3 in deel 3 van bijlage VI stoffen op te nemen als stoffen met hormoonontregelende werking met gevolgen voor de menselijke gezondheid, categorie 1, als stoffen met hormoonontregelende werking met gevolgen voor het milieu, categorie 1, als persistent, bioaccumulerend en toxisch, of als zeer persistent, zeer bioaccumulerend, samen met de relevante indelings- en etiketteringselementen op basis van de respectieve criteria, indien:
i) deze stoffen vóór 11 juni 2026 zijn opgenomen in de in artikel 59 van Verordening (EG) nr. 1907/2006 bedoelde lijst van in aanmerking komende stoffen omdat zij een van de in de aanhef genoemde eigenschappen hebben en waarvoor uiterlijk op 11 juni 2025 een dossier zoals bepaald in bijlage XV bij die verordening werd beoordeeld;
ii) vóór 11 juni 2032 krachtens Verordening (EG) nr. 1107/2009 een besluit is genomen over de aanvraag tot goedkeuring of verlenging van de goedkeuring van die stoffen waarvan is vastgesteld dat zij een van de in de aanhef genoemde eigenschappen hebben, en vóór 11 juni 2025 een aanvraag tot goedkeuring of verlenging van de goedkeuring van die stoffen overeenkomstig de desbetreffende bepalingen van die verordening is ingediend;
iii) vóór 11 juni 2030 krachtens Verordening (EU) nr. 528/2012 een besluit is genomen over de aanvraag tot goedkeuring of de verlenging van de goedkeuring van stoffen waarvan is vastgesteld dat zij een van de in de aanhef genoemde eigenschappen hebben, en vóór 11 juni 2025:
— de beoordelende bevoegde instantie haar ontwerpbeoordelingsverslag over de aanvraag tot goedkeuring of verlenging van de goedkeuring overeenkomstig de relevante bepalingen van Verordening (EU) nr. 528/2012 
[... 35 more characters]
```

### eu-clp-regulation-1272-2008 p-d4ad210133ff4cf6f291e645 (context by lk-8c640d12-7b2c-4c8f-a5e3-bde730bb2c11)

```text
Artikel 38
Inhoud van adviezen en besluiten betreffende geharmoniseerde indelingen en etiketteringen in bijlage VI, deel 3 — toegankelijkheid van informatie
1. Adviezen als bedoeld in artikel 37, lid 4, en besluiten overeenkomstig artikel 37, lid 5, bevatten als minimum voor elke stof:
a) de identiteit van de stof overeenkomstig de punten 2.1 tot en met 2.3.4 van bijlage VI bij Verordening (EG) nr. 1907/2006;
b) de met redenen omklede geharmoniseerde indeling van de stof als bedoeld in artikel 36;
▼M37
c) de specifieke concentratiegrenzen, M-factoren of acutetoxiciteitsschattingen, indien van toepassing;
▼B
d) de in artikel 17, lid 1, onder d), e) en f), gespecificeerde etiketteringselementen voor de stof, vergezeld van aanvullende gevarenaanduidingen voor de stof, bepaald overeenkomstig artikel 25, lid 1;
e) eventuele andere parameters aan de hand waarvan het gezondheids- of milieugevaar van mengsels die de desbetreffende gevaarlijke stof bevatten, of van stoffen die de gevaarlijke stof als geïdentificeerde verontreiniging, additief of bestanddeel bevatten, kan worden beoordeeld, indien toepasselijk.
2. Bij het openbaar maken van een advies of besluit als bedoeld in artikel 37, leden 4 en 5, van deze verordening, zijn de artikelen 118, lid 2, en artikel 119 van Verordening (EG) nr. 1907/2006 van toepassing.
HOOFDSTUK 2
Inventaris van indelingen en etiketteringen
```

### eu-clp-regulation-1272-2008 p-77476391c04b204e22e8cdb1 (cited by lk-8c640d12-7b2c-4c8f-a5e3-bde730bb2c11)

```text
Artikel 39
Toepassingsgebied
Dit hoofdstuk is van toepassing op:
a) stoffen die overeenkomstig Verordening (EG) nr. 1907/2006 moeten worden geregistreerd;
b) binnen het toepassingsgebied van artikel 1 vallende stoffen die aan de criteria voor indeling als gevaarlijk voldoen en in de handel worden gebracht als zodanig of in een mengsel in een concentratie die groter is dan de in deze verordening of in Richtlijn 1999/45/EG, indien toepasselijk, vermelde concentratiegrenzen, zodat het mengsel als gevaarlijk wordt ingedeeld.
```

### eu-clp-regulation-1272-2008 p-457c52783963a348abbf6504 (context by lk-8c640d12-7b2c-4c8f-a5e3-bde730bb2c11, lk-ef4a8212-e69d-4899-b891-98123fe3dbe3)

```text
Artikel 40
Verplichting om het Agentschap in kennis te stellen
1. Een fabrikant of importeur, of een groep fabrikanten of importeurs, hierna „de informatieverstrekkers” genoemd, die een stof als bedoeld in artikel 39 in de handel brengt, verstrekt het Agentschap de volgende informatie voor opname in de in artikel 42 bedoelde inventaris:
a) de identiteit van de informatieverstrekker(s) die verantwoordelijk is (zijn) voor het in de handel brengen van de stof(fen) overeenkomstig punt 1 van bijlage VI bij Verordening (EG) nr. 1907/2006;
b) de identiteit van de stof(fen) overeenkomstig de punten 2.1 tot en met 2.3.4 van bijlage VI bij Verordening (EG) nr. 1907/2006;
c) de indeling van de stof(fen) overeenkomstig artikel 13;
d) indien een stof in een aantal, maar niet alle gevarenklassen of onderverdelingen daarvan is ingedeeld, een vermelding of dit het geval is wegens ontbrekende gegevens, gegevens die niet overtuigend zijn of gegevens die wel overtuigend zijn maar onvoldoende zijn om een indeling op te baseren;
▼M37
e) indien van toepassing, specifieke concentratiegrenzen, M-factoren of acutetoxiciteitsschattingen overeenkomstig artikel 10 van deze verordening, met een motivering zoals bedoeld in de desbetreffende gedeelten van de hoofdstukken 1, 2 en 3 van bijlage I bij Verordening (EG) nr. 1907/2006;
▼B
f) de in artikel 17, lid 1, onder d), e) en f), gespecificeerde etiketteringselementen voor de stof(fen), vergezeld van aanvullende gevarenaanduidingen voor de stof, bepaald overeenkomstig artikel 25, lid 1;
▼M37
g) indien van toepassing, de reden waarom wordt afgeweken van de strengste indeling per gevarenklasse die is opgenomen in de in artikel 42 bedoelde inventaris;
h) indien van toepassing, de reden voor de invoering van een strengere indeling per gevarenklasse dan die is opgenomen in de in artikel 42 bedoelde inventaris.
▼M37
De in de punten a) tot en met h) bedoelde informatie wordt niet meegedeeld als zij bij het Agentschap is ingediend in het kader van een registratie op grond van Verordening (EG) nr. 1907/2006 of als zij door die informatieverstrekker al is gemeld.
▼B
De informatieverstrekker legt deze informatie voor in het overeenkomstig artikel 111 van Verordening (EG) nr. 1907/2006 vastgestelde formaat.
▼M37
2. De in lid 1 genoemde informatie wordt door de betrokken informatieverstrekker aan het Agentschap meegedeeld uiterlijk zes maanden nadat op grond van de in artikel 15, lid 1, bedoelde evaluatie is besloten de indeling en etikettering van de stof te wijzigen.
```

### eu-clp-regulation-1272-2008 p-b46ee06b21ef0fddb3b726cc (context by lk-92dfc715-a2d4-4652-9886-095defa7b448)

```text
N; R59 | | Ozone | ►M2 H420 ◄
Noot 1 Voor deze klassen kan de aanbevolen minimumindeling als omschreven in bijlage VI, afdeling 1.2.1.1, worden gebruikt. Gegevens of andere informatie kunnen beschikbaar zijn om aan te geven dat een nieuwe indeling in een strengere categorie wenselijk is. ▼M12 Noot 2 Op grond van de oorspronkelijke gegevens is het wellicht niet mogelijk onderscheid te maken tussen categorie 1B en 1C, aangezien de blootstellingsduur volgens Verordening (EG) nr. 440/2008 in de regel maximaal 4 uur was. In deze gevallen wordt categorie 1 toegekend. Wanneer de gegevens echter afkomstig zijn van tests met een sequentiële benadering, zoals in Verordening (EG) nr. 440/2008 is voorzien, moet een verdere onderverdeling in categorie 1B of categorie 1C als mogelijkheid worden overwogen. ▼C1 Noot 3 De blootstellingsroute kan aan de gevarenaanduiding worden toegevoegd, indien afdoende bewezen is dat het gevaar bij andere blootstellingsroutes niet aanwezig is. ▼M4 Noot 4: De gevarenaanduidingen H360 en H361 duiden op een algemeen risico voor de vruchtbaarheid en/of ontwikkeling: „Kan de vruchtbaarheid of het ongeboren kind schaden” en „Wordt ervan verdacht de vruchtbaarheid of het ongeboren kind te schaden”. In voorkomend geval kan de algemene gevarenaanduiding worden vervangen door een specifiekere gevarenaanduiding overeenkomstig punt 1.1.2.1.2 van bijlage VI, waarin wordt aangeven om welk gevaar het gaat. Wanneer de andere onderverdeling niet wordt genoemd, is dit ofwel omdat er bewijs is dat dat gevaar niet bestaat, ofwel omdat de gegevens geen uitsluitsel geven, ofwel dat er geen gegevens zijn. In dat geval zijn de verplichtingen van artikel 4, lid 3, van toepassing op die onderverdeling. ▼C1
▼B
Tabel 1.2
Omzetting van de waarschuwingszinnen van Richtlijn 67/548/EEG naar de aanvullende etiketteringsvoorschriften van deze verordening
Richtlijn 67/548/EEG | Deze verordening
R1 | EUH001
▼M4 —————
▼B
R14 | EUH014
R18 | EUH018
R19 | EUH019
R44 | EUH044
R29 | EUH029
R31 | EUH031
R32 | EUH032
R66 | EUH066
R39-41 | EUH070
▼M26
BIJLAGE VIII
```

### eu-clp-regulation-1272-2008 p-8c3060d60e34dc17dfd0e9fa (context by lk-9df3ec91-020e-4b6b-bd55-502862041ba0)

```text
In afwijking van de punten 3.2, 3.3 en 3.4 mogen voor de in tabel 3 opgesomde brandstoffen de identiteit en de concentratie van de bestanddelen van het mengsel zoals vermeld op het veiligheidsinformatieblad overeenkomstig bijlage II bij Verordening (EG) nr. 1907/2006 worden ingediend. De identiteit en de concentratie van elk ander bekend bestanddeel moeten eveneens worden ingediend.
Tabel 3
Lijst van brandstoffen
Brandstof | Productomschrijving
Benzine EN228 | Brandstoffen voor automobielen — ongelode benzine
Benzine E85 | Brandstoffen voor automobielen — ethanol (E85) — brandstof voor automobielen
Alkylaatbenzine | Motorbrandstoffen — speciale benzine voor motorwerktuigen
Lpg | Als brandstof gebruikt vloeibaar petroleumgas
LNG | Als brandstof gebruikt vloeibaar aardgas
Dieselbrandstof | Brandstoffen voor automobielen — dieselmotorbrandstoffen met/zonder biobrandstof
Paraffinehoudende dieselbrandstoffen (bv. GTL, BTL of HVO) | Brandstoffen voor automobielen — paraffinehoudende dieselbrandstof afkomstig van synthese en waterstofbehandeling
Stookolie | Vloeibare minerale brandstoffen met de kenmerken van stookolie voor huishoudelijk gebruik
MK 1-diesel | Brandstoffen voor automobielen — dieselolie van milieuklassen 1 en 2 voor hogesnelheidsdieselmotoren
Vliegtuigbrandstoffen | Vliegtuigbrandstoffen voor turbine- en zuigermotoren
Kerosine — paraffine voor verlichting | Paraffinelampolie typen B en C
Zware stookolie | Alle soorten zware stookolie
Scheepsbrandstof | Scheepsbrandstoffen, met of zonder biodiesel
Methylesters van vetzuren (FAME) — diesel B100 | Methylesters van vetzuren (FAME) voor gebruik in dieselmotoren en verwarmingstoepassingen
3.8. Indeling van mengselbestanddelen
De indeling voor de gevolgen voor de gezondheid en de fysische effecten (gevarenklassen, gevarencategorieën en gevarenaanduidingen) van de overeenkomstig punt 3.3 geïdentificeerde en in het mengsel aanwezige stoffen moet worden verstrekt. Dit omvat de indeling voor ten minste alle overeenkomstig bijlage II, punt 3.2.1, bij Verordening (EG) nr. 1907/2006 op het veiligheidsinformatieblad van het mengsel en op het veiligheidsinformatieblad van elk in het mengsel aanwezig MIM aangegeven stoffen. Voor overeenkomstig punt 3.3 geïdentificeerde MIM’s waarvoor de indiener geen toegang heeft tot de volledige samenstelling van het MIM, moet daarnaast ook de indeling voor de gevolgen voor de gezondheid en de fysische effecten van het MIM worden verstrekt.
```

### eu-clp-regulation-1272-2008 p-f62411c3a343332d03ac7104 (cited by lk-9df3ec91-020e-4b6b-bd55-502862041ba0)

```text
4. INDIENING ACTUALISEREN
4.1. Voorwaarden voor het actualiseren van de indiening
Wanneer een van de volgende wijzigingen van toepassing is op een mengsel in een individuele of gegroepeerde indiening, moeten de indieners een geactualiseerde indiening verstrekken vóór dat aldus gewijzigde mengsel in de handel wordt gebracht:
— wanneer de productidentificatie of de UFI van het mengsel is gewijzigd;
— wanneer de indeling van het mengsel voor gezondheids- of fysische gevaren is gewijzigd;
— wanneer relevante nieuwe toxicologische informatie over de gevaarlijke eigenschappen van het mengsel of de bestanddelen daarvan beschikbaar wordt, die in rubriek 11 van het veiligheidsinformatieblad vereist is;
— indien een wijziging van de samenstelling van het mengsel voldoet aan een van de volgende voorwaarden:
a) toevoeging, vervanging of weglating van een of meer bestanddelen van het mengsel die overeenkomstig punt 3.3 moeten worden vermeld;
b) een wijziging in de concentratie van een bestanddeel van het mengsel die buiten het concentratiebereik van de oorspronkelijke indiening valt;
c) de exacte concentratie van een bestanddeel was overeenkomstig punt 3.4.1 of 3.4.2 verstrekt en een wijziging in die concentratie die buiten de grenswaarden in tabel 4 valt, doet zich voor.
In afwijking van de eerste alinea, vierde streepje, geldt het volgende:
a) een geactualiseerde indiening voor mengsels met een samenstelling die overeenstemt met een van de in deel D gespecificeerde standaardformules is alleen vereist wanneer de samenstelling van het mengsel zodanig wordt gewijzigd dat de samenstelling van het mengsel niet langer overeenstemt met de standaardformule;
b) voor mengsels waarvoor de informatie over de samenstelling overeenkomstig punt 3.6 of 3.7 op basis van het veiligheidsinformatieblad is verstrekt, is een geactualiseerde indiening vereist wanneer rubriek 3 van het veiligheidsinformatieblad is bijgewerkt.
Tabel 4
Variaties van de concentratie van bestanddelen waardoor een actualisering van de indiening vereist is
Exacte concentratie van het bestanddeel in het mengsel (%) | Variaties (±) ten opzichte van de oorspronkelijke concentratie van het bestanddeel waardoor een actualisering van de indiening vereist is
> 25-≤ 100 | 5 %
> 10-≤ 25 | 10 %
> 2,5-≤ 10 | 20 %
≤ 2,5 | 30 %
```

### eu-clp-regulation-1272-2008 p-fe7d606871564549a6b095a3 (context by lk-a9cdff64-1731-4ad8-a9af-643555c3f871)

```text
Artikel 22
Veiligheidsaanbevelingen
1. Op het etiket worden de toepasselijke veiligheidsaanbevelingen vermeld.
2. De veiligheidsaanbevelingen worden gekozen uit die welke zijn vermeld in de tabellen met de etiketteringselementen voor elke gevarenklasse in bijlage I, delen 2 tot en met 5.
3. De veiligheidsaanbevelingen worden gekozen aan de hand van de criteria in bijlage IV, deel 1, met inachtneming van de gevarenaanduidingen en de beoogde of geïdentificeerde vormen van gebruik van de stof of het mengsel.
4. De te gebruiken veiligheidsaanbevelingen staan vermeld in bijlage IV, deel 2.
```

### eu-clp-regulation-1272-2008 p-5f11788dd8c44567c7244e4c (context by lk-b1c6319a-3ba1-4ae3-96bb-563c1ea22d51)

```text
In een geval als bedoeld in de eerste alinea wordt, wanneer de concentratie van een mengsel met een unieke formule-identificatie in de naar wens bereide verf meer dan 5 % bedraagt, de concentratie van dat mengsel ook opgenomen in de aanvullende informatie op het etiket van de naar wens bereide verf, naast de unieke formule-identificatie ervan, overeenkomstig bijlage VIII, deel B, punt 3.4.
Voor de toepassing van dit lid wordt onder “naar wens bereide verf” verstaan: een verf die op de plaats van verkoop in beperkte hoeveelheden voor een individuele consument of een professionele gebruiker naar wens wordt geformuleerd door middel van tinten of kleurmenging.
▼M37
9. Etiketteringselementen die voortvloeien uit voorschriften van andere handelingen van de Unie, worden geplaatst in de rubriek voor aanvullende informatie op het etiket.
▼B
```

### eu-clp-regulation-1272-2008 p-4396aadfba09be3b8018bc1b (context by lk-c0066bc9-ea9d-4908-aa30-1a11b8bf5411)

```text
Artikel 14
Specifieke voorschriften voor de indeling van mengsels
1. Indien uit de evaluatie van de informatie een van de volgende eigenschappen blijkt, heeft dat geen invloed op de indeling van het mengsel:
a) de reactie van de stoffen in het mengsel met atmosferische gassen, met name zuurstof, koolstofdioxide, waterdamp, waarbij andere stoffen in een lage concentratie ontstaan, verloopt langzaam;
b) de reactie van de stoffen in het mengsel met andere stoffen in het mengsel, waarbij weer andere stoffen in een lage concentratie ontstaan, verloopt langzaam;
c) de stoffen in het mengsel kunnen door zelfpolymerisatie oligomeren of polymeren in een lage concentratie vormen.
2. Een mengsel hoeft niet wegens ontplofbare, oxiderende of ontvlambare eigenschappen als bedoeld in bijlage I, deel 2, te worden ingedeeld indien aan een van de volgende eisen is voldaan:
a) de stoffen in het mengsel hebben geen enkele van die eigenschappen en volgens de gegevens waarover de leverancier beschikt is het weinig waarschijnlijk dat bij het mengsel een dergelijk gevaar aanwezig is;
b) bij wijziging van de samenstelling van een mengsel zijn er wetenschappelijke aanwijzingen dat een evaluatie van de informatie over het mengsel niet tot een wijziging van de indeling zal leiden.
▼M4 —————
▼B
```

### eu-clp-regulation-1272-2008 p-f76fe2012ce83931d3b72eec (context by lk-cf5f8393-5fc5-4457-a69c-7c74450b1bad)

```text
Standaardformule voor cement — 1
Productomschrijving | Portlandcement met één hoofdbestanddeel: klinker
Naam bestanddeel | EG-nr. | Concentratie (% massa)
Portlandcementklinker | 266-043-4 | 86,5-100
Calciumsulfaat | 231-900-3 | 0-8
Rookgasstof (1) | 270-659-9 | 0-5
Anorganische natuurlijke minerale stoffen | 310-127-6
IJzer(II)sulfaat | 231-753-5 | 0-1
Tin(II)sulfaat | 231-302-2 | 0-0,1
Standaardformule voor cement — 2
Productomschrijving | Portlandslakkencement en hoogovencement met twee hoofdbestanddelen: klinker en slakken
Naam bestanddeel | EG-nr. | Concentratie (% massa)
Portlandcementklinker | 266-043-4 | 4,6-94
Gegranuleerde hoogovenslakken | 266-002-0 | 5,5-95
Calciumsulfaat | 231-900-3 | 0-8
Rookgasstof.(1) | 270-659-9 | 0-5
Anorganische natuurlijke minerale stoffen | 310-127-6
IJzer(II)sulfaat | 231-753-5 | 0-1
Tin(II)sulfaat | 231-302-2 | 0-0,1
Standaardformule voor cement — 3
```

### eu-clp-regulation-1272-2008 p-a0ce4b941fde327e1fb87392 (context by lk-e60f718c-6a2b-4b77-af2d-c81bf717d7f1)

```text
Artikel 34 ter
Voorschriften voor digitale etikettering
1. De leverancier die op grond van artikel 31, lid 1 bis, een gegevensdrager aanbrengt die leidt naar een digitaal etiket, zorgt ervoor dat het digitale etiket voldoet aan de volgende algemene regels en technische voorschriften:
a) alle in artikel 17, lid 1, bedoelde etiketteringselementen worden tezamen op één plaats en gescheiden van andere informatie verstrekt;
b) de informatie op het digitale etiket is doorzoekbaar;
c) de informatie op het digitale etiket is toegankelijk voor alle gebruikers in de Unie en blijft toegankelijk voor een periode van ten minste tien jaar of voor een langere periode indien vereist krachtens andere Uniewetgeving;
d) het digitale etiket is gratis toegankelijk, zonder verplichte registratie en zonder dat het nodig is om toepassingen te downloaden of installeren of een wachtwoord te verstrekken;
e) de informatie op het digitale etiket wordt zodanig gepresenteerd dat ook rekening wordt gehouden met de behoeften van kwetsbare groepen en de nodige aanpassingen worden zo nodig ondersteund om de toegang tot de informatie voor die groepen te vergemakkelijken;
f) de informatie op het digitale etiket is toegankelijk met niet meer dan twee klikken;
g) het digitale etiket is toegankelijk via algemeen gangbare digitale technologieën en is compatibel met alle belangrijke besturingssystemen en browsers;
h) als de informatie op het digitale etiket in meer dan één taal toegankelijk is, mag de taalkeuze niet afhankelijk zijn van de geografische locatie waar toegang wordt verkregen tot die informatie.
2. Het is verboden gebruiksinformatie te traceren, te analyseren of te gebruiken voor doeleinden die verder gaan dan wat absoluut noodzakelijk is voor het verstrekken van digitale etikettering.
▼B
TITEL IV
VERPAKKING
```

### eu-clp-regulation-1272-2008 p-db6da452ef5227c804e3cd62 (cited by lk-e60f718c-6a2b-4b77-af2d-c81bf717d7f1)

```text
Artikel 35
Verpakking
1. Verpakkingen die gevaarlijke stoffen of gevaarlijke mengsels bevatten, voldoen aan de volgende voorschriften:
a) de verpakking is zodanig ontworpen en uitgevoerd dat verlies van de inhoud wordt voorkomen, behalve als andere, specifiekere veiligheidsvoorzieningen zijn voorgeschreven;
b) het materiaal van verpakking en sluiting mag niet door de inhoud kunnen worden beschadigd of daarmee een gevaarlijke verbinding kunnen vormen;
c) de verpakking en sluiting moeten in alle onderdelen zo stevig en sterk zijn dat zij niet losraken en afdoende tegen elke normale behandeling bestand zijn;
d) verpakkingen die voorzien zijn van een herbruikbare sluiting, moeten zodanig zijn ontworpen dat de verpakking herhaalde malen opnieuw kan worden gesloten zonder verlies van inhoud.
2. Verpakkingen die een gevaarlijke stof of een gevaarlijk mengsel bevatten en aan het publiek aangeboden worden, mogen niet door vorm of ontwerp de actieve nieuwsgierigheid van kinderen wekken of prikkelen noch de consument in verwarring brengen, noch een gelijkaardige aanbiedingsvorm of ontwerp hebben als gebruikt voor levensmiddelen, diervoeders, geneesmiddelen of cosmetische producten, wat de consument zou misleiden.
Een verpakking die een aan de voorschriften van bijlage II, punt 3.1.1, beantwoordende stof of mengsel bevat, moet voorzien zijn van een kinderveilige sluiting overeenkomstig bijlage II, punten 3.1.2, 3.1.3 en 3.1.4.2.
Een verpakking die een aan de voorschriften van bijlage II, punt 3.2.1, beantwoordende stof of mengsel bevat, moet voorzien zijn van een tastbare gevarenaanduiding overeenkomstig bijlage II, punt 3.2.2.
▼M10
Een vloeibaar consumentenwasmiddel als omschreven in artikel 2, punt 1 bis, van Verordening (EG) nr. 648/2004 van het Europees Parlement en de Raad ( 4 ) dat is vervat in een oplosbare verpakking voor eenmalig gebruik, moet voldoen aan de voorschriften van bijlage II, punt 3.3.
▼M37
2 bis.
Gevaarlijke stoffen of mengsels mogen alleen via navulpunten aan consumenten en professionele gebruikers worden geleverd indien ook aan de voorwaarden van punt 3.4 van bijlage II is voldaan.
De eerste alinea is niet van toepassing op gevaarlijke stoffen of mengsels die aan het publiek worden aangeboden zonder verpakking overeenkomstig artikel 29, lid 3.
▼B
3. Verpakkingen van stoffen en mengsels worden geacht aan de in lid 1, onder a), b) en c), vermelde voorschriften te beantwoorden, als ze voldoen aan de eisen voor vervoer van gevaarlijke goederen door de lucht, over zee, over de weg, per spoor of over de binnenwateren.
TITEL V
HARMONISATIE VAN DE INDELING EN ETIKETTERING VAN STOFFEN EN DE INVENTARIS VAN INDELINGEN EN ETIKETTERINGEN
```

### eu-clp-regulation-1272-2008 p-9703782136d1910c2ac4620b (context by lk-e60f718c-6a2b-4b77-af2d-c81bf717d7f1)

```text
HOOFDSTUK 1
Opstelling van een geharmoniseerde indeling en etikettering van stoffen
```

### eu-clp-regulation-1272-2008 p-0d44584979085b2f27959d15 (cited by lk-ef4a8212-e69d-4899-b891-98123fe3dbe3)

```text
▼B
3. Stoffen die op of na 1 december 2010 in de handel zijn gebracht, worden uiterlijk één maand nadat zij in de handel zijn gebracht overeenkomstig lid 1 gemeld.
Stoffen die vóór 1 december 2010 in de handel zijn gebracht, kunnen echter overeenkomstig lid 1 vóór die datum worden gemeld.
```

### eu-clp-regulation-1272-2008 p-5c33b4a6c70e0113f4c5c2e1 (context by lk-ef4a8212-e69d-4899-b891-98123fe3dbe3)

```text
Artikel 41
Overeengekomen vermeldingen
Wanneer de kennisgeving krachtens artikel 40, lid 1, leidt tot verschillende vermeldingen in de in artikel 42 bedoelde inventaris voor dezelfde stof, stellen de informatieverstrekkers en registranten alles in het werk om een overeengekomen vermelding in de inventaris tot stand te brengen. De informatieverstrekkers stellen het Agentschap hiervan op de hoogte.
```

