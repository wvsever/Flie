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
  "seconds": 11.8,
  "detail": "run by the remote factory executor at ff9a9edd3c8a71ef2f39542b78ca5949a182157b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.4,
  "detail": "run by the remote factory executor at ff9a9edd3c8a71ef2f39542b78ca5949a182157b"
 }
]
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

## lk-c0066bc9-ea9d-4908-aa30-1a11b8bf5411

- inputSha256: `f2147ff05abf8d769d8516831906848a2df197d85abdf8b64395f62fc89eab48`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-4396aadfba09be3b8018bc1b (context), eu-clp-regulation-1272-2008/p-a5d6c05444c5fe862753cc3c (cited), eu-clp-regulation-1272-2008/p-1a21edf7b5fa8e75da6b83c2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c0066bc9-ea9d-4908-aa30-1a11b8bf5411","kind":"obligation","title":"CLP Article 15: reassessment on new information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a5d6c05444c5fe862753cc3c","quote":"Ingeval een fabrikant, importeur of downstreamgebruiker kennis heeft van informatie die hij adequaat en betrouwbaar acht, voert die fabrikant, importeur of downstreamgebruiker onverwijld een nieuwe evaluatie overeenkomstig dit hoofdstuk uit."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a5d6c05444c5fe862753cc3c","quote":"Een nieuwe evaluatie overeenkomstig de leden 1 en 2 is niet nodig indien er valide wetenschappelijke bewijzen zijn dat dit niet tot een andere indeling zal leiden."}],"actor":{"text":"Manufacturers, importers and downstream users.","evidenceIds":["e1","e2"]},"action":{"text":"Carry out a new classification evaluation.","evidenceIds":["e1","e2"]},"conditions":[{"text":"New information considered adequate and reliable in Article 15(1) context.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Valid scientific evidence that reassessment will not lead to different classification.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Without delay.","evidenceIds":["e1","e2"]}],"limitations":["Read complete Article 15 including duty to seek information, composition changes and harmonised classifications.","Archived consolidated wording only; effective period, authentic publication, amendments, exceptions and company applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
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

