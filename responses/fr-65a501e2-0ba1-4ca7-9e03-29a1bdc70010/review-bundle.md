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
  "seconds": 13.0,
  "detail": "run by the remote factory executor at 420d6840b5cee2d2f263b84964037e1c9d5747ca"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.1,
  "detail": "run by the remote factory executor at 420d6840b5cee2d2f263b84964037e1c9d5747ca"
 }
]
```

## lk-2a960877-e99b-46c8-b072-c102f69a8bb4

- inputSha256: `3ff9ec0ce72746f74e89541ca6d48d3debef249332a889e37905b3fb887f500c`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-6351f5daebe2e64481112886 (context), eu-construction-products-regulation-2024-3110/p-432ce645220dd21929c60f0e (cited), eu-construction-products-regulation-2024-3110/p-b25ce8d053b96d57237fa790 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2a960877-e99b-46c8-b072-c102f69a8bb4","kind":"deadline","title":"CPR Annex VI: Commission comments on draft EAD","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-432ce645220dd21929c60f0e","quote":"De Commissie beoordeelt het ingediende ontwerp van Europees beoordelingsdocument en deelt binnen 30 werkdagen na ontvangst ervan haar opmerkingen mee aan de organisatie van TBI’s."}],"actor":{"text":"European Commission","evidenceIds":["e1"]},"action":{"text":"Assess submitted draft European assessment document and communicate comments to TAB organisation.","evidenceIds":["e1"]},"timing":[{"text":"Within 30 working days of receipt.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-2385f2dc73f07e0e4e14f6df29a3e4f9. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.","Verify Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates before applying requirements. A contractor is not automatically an economic operator subject to every manufacturer duty. No verified product-specific effective period or executable rule."]}
```

## lk-891cfb40-5a92-49f9-ae0c-000000000014

- inputSha256: `8ffbd0fc17bc2793c146b7111644c44ed8454096407deb7e8c9f3c8eac96ee74`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-7b6e4b82aea03246ded46465 (context), eu-construction-products-regulation-2024-3110/p-88fc83cc599668cd8ce0ab91 (cited), eu-construction-products-regulation-2024-3110/p-6351f5daebe2e64481112886 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-891cfb40-5a92-49f9-ae0c-000000000014","kind":"obligation","title":"CPR Annex VI 1.1: technical assessment request dossier","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-88fc83cc599668cd8ce0ab91","quote":"Indien een fabrikant een TBI een verzoek om een Europese technische beoordeling van een product voorlegt, legt de fabrikant de TBI (“verantwoordelijke TBI”), nadat de fabrikant en de verantwoordelijke TBI een overeenkomst inzake bescherming van het beroepsgeheim en de vertrouwelijkheid hebben ondertekend, tenzij de fabrikant anderszins besluit, een technisch dossier voor met een omschrijving van het product, het gebruik ervan zoals beoogd door de fabrikant, en details over de productiecontrole in de fabriek die hij voornemens is uit te voeren."}],"actor":{"text":"Manufacturer requesting European technical assessment","evidenceIds":["e1"]},"action":{"text":"Submit a technical dossier to the responsible technical assessment body describing the product, intended use and proposed factory production control.","evidenceIds":["e1"]},"conditions":[{"text":"Confidentiality and professional secrecy agreement precedes submission unless manufacturer decides otherwise.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Annexes I, IV, V and VI are not Article 96 despite inherited navigation labels. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-891cfb40-5a92-49f9-ae0c-000000000015

- inputSha256: `2827f05d94a9853f5e953b05d5a20c6ab388db387011adcf1e7d37675e6f0c4f`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-7b6e4b82aea03246ded46465 (context), eu-construction-products-regulation-2024-3110/p-88fc83cc599668cd8ce0ab91 (cited), eu-construction-products-regulation-2024-3110/p-6351f5daebe2e64481112886 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-891cfb40-5a92-49f9-ae0c-000000000015","kind":"deadline","title":"CPR Annex VI 2: assessment agreement","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-88fc83cc599668cd8ce0ab91","quote":"Voor de in artikel 33, lid 1, punt c), bedoelde producten wordt binnen een maand na ontvangst van het technisch dossier, in de in de punten 1.1 en 1.2 bedoelde gevallen, een overeenkomst gesloten tussen respectievelijk de fabrikant of de groep en de verantwoordelijke TBI inzake de opstelling van de Europese technische beoordeling, waarin het werkprogramma voor de opstelling van het Europees beoordelingsdocument wordt vastgesteld, waaronder:"}],"actor":{"text":"Manufacturer or group and responsible technical assessment body","evidenceIds":["e1"]},"action":{"text":"Conclude the assessment agreement and establish the work programme for the European assessment document for Article 33(1)(c) products in Annex VI 1.1 or 1.2 cases.","evidenceIds":["e1"]},"timing":[{"text":"Within one month of receiving the technical dossier.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Annexes I, IV, V and VI are not Article 96 despite inherited navigation labels. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-891cfb40-5a92-49f9-ae0c-000000000016

- inputSha256: `44ccee906982fabb306f79f2a09f510b6a56464b3b269c9e7979850135755763`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-88fc83cc599668cd8ce0ab91 (context), eu-construction-products-regulation-2024-3110/p-6351f5daebe2e64481112886 (cited), eu-construction-products-regulation-2024-3110/p-432ce645220dd21929c60f0e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-891cfb40-5a92-49f9-ae0c-000000000016","kind":"deadline","title":"CPR Annex VI 3: work programme notification","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-6351f5daebe2e64481112886","quote":"In de in de punten 1.1 en 1.2 bedoelde gevallen stelt de organisatie van TBI’s, nadat een overeenkomst is gesloten met respectievelijk de fabrikant en de groep, de Commissie in kennis van het werkprogramma voor de opstelling van het Europees beoordelingsdocument en van de uitvoeringstermijnen daarvoor, met vermelding van het beoordelingsprogramma. Die kennisgeving doet zij binnen drie maanden na ontvangst van het verzoek om een Europese technische beoordeling van een TBI, waarna de TBI de in de punten 1.1 en 1.2 neergelegde procedure inleidt."}],"actor":{"text":"Organisation of technical assessment bodies","evidenceIds":["e1"]},"action":{"text":"Notify the Commission of the work programme, assessment programme and implementation deadlines in manufacturer or group request cases.","evidenceIds":["e1"]},"timing":[{"text":"Within three months of receipt of the European technical assessment request by a TAB.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Annexes I, IV, V and VI are not Article 96 despite inherited navigation labels. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-891cfb40-5a92-49f9-ae0c-000000000017

- inputSha256: `38aaa1f9459d2a4bf7690e2b90a58ae7a57ba8e55b876264f1a46c580419e985`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-88fc83cc599668cd8ce0ab91 (context), eu-construction-products-regulation-2024-3110/p-6351f5daebe2e64481112886 (cited), eu-construction-products-regulation-2024-3110/p-432ce645220dd21929c60f0e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-891cfb40-5a92-49f9-ae0c-000000000017","kind":"deadline","title":"CPR Annex VI 4: draft assessment document","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-6351f5daebe2e64481112886","quote":"De organisatie van TBI’s legt, via de werkgroep die door de verantwoordelijke TBI wordt gecoördineerd, de laatste hand aan een ontwerp van Europees beoordelingsdocument en deelt dat aan de betrokken partijen mee binnen zes maanden na de datum waarop de Commissie in de in de punten 1.1 en 1.2 bedoelde gevallen op de hoogte is gebracht van het werkprogramma of na de datum waarop de Commissie in het in punt 1.3 bedoelde geval haar opmerkingen over het werkprogramma aan de verantwoordelijke TBI heeft meegedeeld."}],"actor":{"text":"Organisation of technical assessment bodies","evidenceIds":["e1"]},"action":{"text":"Finalise the draft European assessment document via the working group and communicate it to the relevant parties.","evidenceIds":["e1"]},"timing":[{"text":"Within six months of Commission notification of the work programme in 1.1/1.2 cases, or Commission comments on the programme in 1.3 cases.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Annexes I, IV, V and VI are not Article 96 despite inherited navigation labels. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-891cfb40-5a92-49f9-ae0c-000000000018

- inputSha256: `831c0a841eb72794ca46ce54b6a68b6e61c2d0701bcccbe0de5d8c543246d2bd`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-88fc83cc599668cd8ce0ab91 (context), eu-construction-products-regulation-2024-3110/p-6351f5daebe2e64481112886 (cited), eu-construction-products-regulation-2024-3110/p-432ce645220dd21929c60f0e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-891cfb40-5a92-49f9-ae0c-000000000018","kind":"obligation","title":"CPR Annex VI 7: delay reporting","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-6351f5daebe2e64481112886","quote":"Elke vertraging ten opzichte van de in de punten 1 tot en met 4 van deze bijlage vastgestelde termijnen wordt door de werkgroep aan de organisatie van TBI’s en de Commissie meegedeeld."}],"actor":{"text":"Working group","evidenceIds":["e1"]},"action":{"text":"Notify the organisation of technical assessment bodies and Commission of any delay relative to Annex VI sections 1–4.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Annexes I, IV, V and VI are not Article 96 despite inherited navigation labels. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-891cfb40-5a92-49f9-ae0c-000000000019

- inputSha256: `da541613a8d1a485f51ae8e8e68ce6b8e4a2df503ac2ee342f77a7a80a875667`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-88fc83cc599668cd8ce0ab91 (context), eu-construction-products-regulation-2024-3110/p-6351f5daebe2e64481112886 (cited), eu-construction-products-regulation-2024-3110/p-432ce645220dd21929c60f0e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-891cfb40-5a92-49f9-ae0c-000000000019","kind":"deadline","title":"CPR Annex VI 8.1: manufacturer response window","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-6351f5daebe2e64481112886","quote":"In de in de punten 1.1 en 1.2 bedoelde gevallen deelt de verantwoordelijke TBI het ontwerp van Europees beoordelingsdocument mee aan respectievelijk de fabrikant of de groep, die vervolgens twintig werkdagen de tijd heeft om erop te reageren. Daarna gaat de organisatie van TBI’s als volgt te werk:"}],"actor":{"text":"Responsible technical assessment body and manufacturer or group","evidenceIds":["e1"]},"action":{"text":"Communicate the draft assessment document to the manufacturer or group and allow the stated response period for cases 1.1 and 1.2.","evidenceIds":["e1"]},"timing":[{"text":"Twenty working days to respond.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Annexes I, IV, V and VI are not Article 96 despite inherited navigation labels. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-c4e90f4d-6d10-44ad-99d8-dd62d47b4638

- inputSha256: `89a615919bd295f69778dd63744c78731468eaf0c6e9c1297181b6191911123d`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-6351f5daebe2e64481112886 (context), eu-construction-products-regulation-2024-3110/p-432ce645220dd21929c60f0e (cited), eu-construction-products-regulation-2024-3110/p-b25ce8d053b96d57237fa790 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c4e90f4d-6d10-44ad-99d8-dd62d47b4638","kind":"deadline","title":"CPR Annex VI: publication of EAD","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-432ce645220dd21929c60f0e","quote":"De organisatie van TBI’s maakt het Europees beoordelingsdocument binnen 90 dagen na de datum van vaststelling in een of meer talen van de Unie bekend en zorgt er ten minste voor dat het toegankelijk blijft totdat geen enkele daarop gebaseerde Europese technische beoordeling nog geldig is."}],"actor":{"text":"Organisation of TABs","evidenceIds":["e1"]},"action":{"text":"Publish adopted European assessment document in one or more EU languages and keep accessible at least while any ETA based on it remains valid.","evidenceIds":["e1"]},"timing":[{"text":"Within 90 days of adoption.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-2385f2dc73f07e0e4e14f6df29a3e4f9. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.","Verify Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates before applying requirements. A contractor is not automatically an economic operator subject to every manufacturer duty. No verified product-specific effective period or executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-construction-products-regulation-2024-3110 p-6351f5daebe2e64481112886 (cited by lk-2a960877-e99b-46c8-b072-c102f69a8bb4, lk-891cfb40-5a92-49f9-ae0c-000000000014, lk-891cfb40-5a92-49f9-ae0c-000000000015, lk-891cfb40-5a92-49f9-ae0c-000000000016, lk-891cfb40-5a92-49f9-ae0c-000000000017, lk-891cfb40-5a92-49f9-ae0c-000000000018, lk-891cfb40-5a92-49f9-ae0c-000000000019, lk-c4e90f4d-6d10-44ad-99d8-dd62d47b4638)

```text
In de in de punten 1.1 en 1.2 bedoelde gevallen stelt de organisatie van TBI’s, nadat een overeenkomst is gesloten met respectievelijk de fabrikant en de groep, de Commissie in kennis van het werkprogramma voor de opstelling van het Europees beoordelingsdocument en van de uitvoeringstermijnen daarvoor, met vermelding van het beoordelingsprogramma. Die kennisgeving doet zij binnen drie maanden na ontvangst van het verzoek om een Europese technische beoordeling van een TBI, waarna de TBI de in de punten 1.1 en 1.2 neergelegde procedure inleidt.
In het in punt 1.3 bedoelde geval stelt de organisatie van TBI’s de Commissie in kennis van het werkprogramma voor de opstelling van het Europees beoordelingsdocument met dezelfde inhoud en binnen dezelfde termijn als de in de vorige alinea vermelde termijn. Vervolgens deelt de Commissie de organisatie van TBI’s binnen 30 werkdagen haar opmerkingen over het werkprogramma mee. Nadat de verantwoordelijke TBI en de organisatie van TBI’s in de gelegenheid zijn gesteld om opmerkingen te maken, past de verantwoordelijke TBI het werkprogramma dienovereenkomstig aan.
4. Het ontwerp van Europees beoordelingsdocument
De organisatie van TBI’s legt, via de werkgroep die door de verantwoordelijke TBI wordt gecoördineerd, de laatste hand aan een ontwerp van Europees beoordelingsdocument en deelt dat aan de betrokken partijen mee binnen zes maanden na de datum waarop de Commissie in de in de punten 1.1 en 1.2 bedoelde gevallen op de hoogte is gebracht van het werkprogramma of na de datum waarop de Commissie in het in punt 1.3 bedoelde geval haar opmerkingen over het werkprogramma aan de verantwoordelijke TBI heeft meegedeeld.
5. Deelname van de Commissie
Een vertegenwoordiger van de Commissie kan als waarnemer aan alle onderdelen van de uitvoering van het werkprogramma deelnemen. De Commissie kan de organisatie van TBI’s te allen tijde verzoeken de ontwikkeling van een bepaald Europees beoordelingsdocument stop te zetten of te wijzigen indien de ontwikkeling niet in overeenstemming is met deze verordening of indien de aanpak niet efficiënt of doeltreffend is wat betreft middelen en definitieve toepasbaarheid. De Commissie kan de organisatie van TBI’s te allen tijde verzoeken parallelle processen voor de ontwikkeling van Europese beoordelingsdocumenten samen te voegen of één proces in twee delen op te splitsen om het ontwikkelingsproces of de toekomstige toepassing van het desbetreffende beoordelingsdocument te verduidelijken of de efficiëntie ervan te waarborgen.
Indien de betrokken TBI’s binnen de gestelde termijnen niet tot overeenstemming zijn gekomen over een Europees beoordelingsdocument, legt de organisatie van TBI’s die kwestie voor aan de Commissie om een oplossing te vinden, onder meer door de organisatie van TBI’s instructies te geven over de manier waarop zij haar werk moet voltooien.
6. Raadpleging van de lidstaten
In het in punt 1.3 bedoelde geval stelt de Commissie de lidstaten in kennis van de ontwikkeling van het Europees beoordelingsdocument nadat het werkprogramma is afgerond. Waar passend kunnen de lidstaten desgevraagd deelnemen aan de uitvoering ervan. Opmerkingen van de lidstaten worden meegedeeld aan en behandeld door de Commissie. De organisatie van TBI’s wordt door de Commissie in kennis gesteld van elke door de Commissie verlangde en goedgekeurde wijziging in het werkprogramma binnen de termijn waarbinnen de Commissie opmerkingen kan maken over het werkprogramma alvorens met de ontwikkeling van het Europees beoordelingsdocument te beginnen.
7. Verlenging en vertraging
Elke vertraging ten opzichte van de in de punten 1 tot en met 4 van deze bijlage vastgestelde termijnen wordt door de werkgroep aan de organisatie van TBI’s en de Commissie meegedeeld.
Indien een verlenging van de termijnen voor de ontwikkeling van het Europees beoordelingsdocument kan worden gerechtvaardigd, met name omdat de Commissie geen besluit heeft genomen over het op het product van toepassing zijnde beoordelings- en verificatiesysteem of omdat een nieuwe testmethode moet worden ontwikkeld, stelt de Commissie de termijn van de verlenging vast.
8. Wijzigingen en vaststelling van een ontwerp van Europees beoordelingsdocument
8.1.
In de in de punten 1.1 en 1.2 bedoelde gevallen deelt de verantwoordelijke TBI het ontwerp van Europees beoordelingsdocument mee aan respectievelijk de fabrikant of de groep, die vervolgens twintig werkdagen de tijd heeft om erop te reageren. Daarna gaat de organisatie van TBI’s als volgt te werk:
a)
indien toepasselijk deelt zij de fabrikant of de groep mee op welke wijze met de reacties rekening is gehouden;
b)
zij stelt het ontwerp van Europees beoordelingsdocument vast;
c)
```

### eu-construction-products-regulation-2024-3110 p-432ce645220dd21929c60f0e (cited by lk-2a960877-e99b-46c8-b072-c102f69a8bb4, lk-891cfb40-5a92-49f9-ae0c-000000000016, lk-891cfb40-5a92-49f9-ae0c-000000000017, lk-891cfb40-5a92-49f9-ae0c-000000000018, lk-891cfb40-5a92-49f9-ae0c-000000000019, lk-c4e90f4d-6d10-44ad-99d8-dd62d47b4638)

```text
zij zendt de Commissie daarvan een afschrift toe.
8.2.
In het in punt 1.3 bedoelde geval gaat de verantwoordelijke TBI als volgt te werk:
a)
zij stelt het ontwerp van Europees beoordelingsdocument vast;
b)
zij zendt de Commissie daarvan een afschrift toe.
9. Beoordeling door de Commissie van ontwerpen van Europese beoordelingsdocumenten
De Commissie beoordeelt het ingediende ontwerp van Europees beoordelingsdocument en deelt binnen 30 werkdagen na ontvangst ervan haar opmerkingen mee aan de organisatie van TBI’s. Na in de gelegenheid te zijn gesteld om opmerkingen te maken, wijzigt de organisatie van TBI’s het ontwerp dienovereenkomstig en zendt zij opnieuw afschriften van het gewijzigde ontwerp van Europees beoordelingsdocument overeenkomstig punt 8.1, c), en punt 8.2, b).
10. Vaststelling en bekendmaking van het definitieve Europese beoordelingsdocument
De organisatie van TBI’s stelt het definitieve Europese beoordelingsdocument vast en zendt de Commissie daarvan een afschrift toe, samen met een vertaling van de titel van het Europees beoordelingsdocument in alle officiële talen van de Unie, opdat het referentienummer daarvan onverwijld in het Publicatieblad van de Europese Unie kan worden bekendgemaakt.
De organisatie van TBI’s maakt het Europees beoordelingsdocument binnen 90 dagen na de datum van vaststelling in een of meer talen van de Unie bekend en zorgt er ten minste voor dat het toegankelijk blijft totdat geen enkele daarop gebaseerde Europese technische beoordeling nog geldig is.
BIJLAGE VII
Lijst van productfamilies
CODE
PRODUCTFAMILIE
1
GEPREFABRICEERDE NORMALE/LICHTE/AUTOCLAAFGEHARDE CELBETONNEN PRODUCTEN
2
DEUREN, RAMEN, LUIKEN, POORTEN EN BIJBEHOREND HANG- EN SLUITWERK
```

### eu-construction-products-regulation-2024-3110 p-b25ce8d053b96d57237fa790 (context by lk-2a960877-e99b-46c8-b072-c102f69a8bb4, lk-c4e90f4d-6d10-44ad-99d8-dd62d47b4638)

```text
3
MEMBRANEN, WAARONDER IN VLOEIBARE TOEPASSINGEN EN KITS (WATER- EN/OF DAMPREMMEND)
4
PRODUCTEN VOOR THERMISCHE ISOLATIE; SAMENGESTELDE ISOLATIEKITS/-SYSTEMEN
5
DRAGENDE OPLEGGINGEN; CONSTRUCTIEVE PENVERBINDINGEN
6
SCHOORSTENEN, ROOKKANALEN EN SPECIFIEKE PRODUCTEN
7
GIPSPRODUCTEN
8
GEOTEXTIEL, GEOMEMBRANEN EN AANVERWANTE PRODUCTEN
9
VLIESGEVELS/BEKLEDING/VERLIJMDE BEGLAZINGSSYSTEMEN
10
VASTE BRANDBESTRIJDINGSSYSTEMEN (BRANDALARM- EN DETECTIESYSTEMEN, VASTE BRANDBESTRIJDINGSSYSTEMEN, BRANDBEVEILIGINGS- EN ANTIROOKSYSTEMEN EN EXPLOSIEBEVEILIGINGSPRODUCTEN)
11
SANITAIR
12
VERKEERSINRICHTINGEN: WEGENUITRUSTING
```

### eu-construction-products-regulation-2024-3110 p-7b6e4b82aea03246ded46465 (context by lk-891cfb40-5a92-49f9-ae0c-000000000014, lk-891cfb40-5a92-49f9-ae0c-000000000015)

```text
een verwijzing naar de versie van de gebruikte, door de Commissie verstrekte software.
10.
De in geharmoniseerde technische specificaties vastgestelde toepasselijke productvereisten, het beoordelings- en verificatiesysteem dat daarop van toepassing is, en de verwijzing naar de toegepaste vrijwillige geharmoniseerde norm of de toegepaste gemeenschappelijke specificaties, of delen daarvan, met inbegrip van de datum.
Indien toepasselijk, informatie over de prestaties van het product, gemeten aan de hand van de productvereisten.
11.
Verklaringen:
a)
de prestaties van het bovengenoemde product zijn in overeenstemming met de in punt 9 bedoelde aangegeven prestaties;
b)
de duurzaamheidsgegevens van het bovengenoemde product zijn correct berekend op basis van de voorschriften voor de productcategorie die daarop van toepassing zijn;
c)
het bovengenoemde product voldoet aan de in punt 10 vermelde eisen.
Ondertekend voor en namens de fabrikant door:
[naam, functie (4)]
Te … [plaats]
op … [datum van afgifte]
[handtekening]
(1) Wanneer een prestatie- en conformiteitsverklaring wordt afgegeven met betrekking tot een product waarvoor de productvereisten die zijn vastgesteld bij gedelegeerde handelingen als bedoeld in artikel 7, lid 1, niet gelden, worden punt 10 en punt 11, c), weggelaten.
(2) Er wordt slechts één unieke, ondubbelzinnige verklaringscode per producttype gebruikt, zelfs als er varianten zijn, aangezien varianten varianten van het producttype zijn en daarmee niet van invloed zijn op de prestaties of de conformiteit van het product.
(3) Er kunnen verschillende versies worden afgegeven, bijvoorbeeld om fouten te corrigeren of aanvullende informatie toe te voegen.
```

### eu-construction-products-regulation-2024-3110 p-88fc83cc599668cd8ce0ab91 (cited by lk-891cfb40-5a92-49f9-ae0c-000000000014, lk-891cfb40-5a92-49f9-ae0c-000000000015, lk-891cfb40-5a92-49f9-ae0c-000000000016, lk-891cfb40-5a92-49f9-ae0c-000000000017, lk-891cfb40-5a92-49f9-ae0c-000000000018, lk-891cfb40-5a92-49f9-ae0c-000000000019)

```text
(4) De ondertekenaar moet uit hoofde van het nationale recht gemachtigd zijn om de fabrikant te vertegenwoordigen, hetzij op basis van een volmacht, hetzij op grond van zijn of haar rol als wettelijk vertegenwoordiger.
BIJLAGE VI
Procedure voor het verzoeken om een europese technische beoordeling en de vaststelling van een europees beoordelingsdocument
1. Verzoek om een Europese technische beoordeling
1.1.
Indien een fabrikant een TBI een verzoek om een Europese technische beoordeling van een product voorlegt, legt de fabrikant de TBI (“verantwoordelijke TBI”), nadat de fabrikant en de verantwoordelijke TBI een overeenkomst inzake bescherming van het beroepsgeheim en de vertrouwelijkheid hebben ondertekend, tenzij de fabrikant anderszins besluit, een technisch dossier voor met een omschrijving van het product, het gebruik ervan zoals beoogd door de fabrikant, en details over de productiecontrole in de fabriek die hij voornemens is uit te voeren.
1.2.
Indien een groep fabrikanten of een organisatie van fabrikanten (de “groep”) een verzoek om een Europese technische beoordeling indient, richt zij het verzoek tot de organisatie van TBI’s, die de groep een TBI zal voorstellen die als verantwoordelijke TBI zal optreden. De groep kan de voorgestelde TBI aanvaarden of de organisatie van TBI’s verzoeken een alternatieve TBI voor te stellen. Zodra de groep de door de organisatie van TBI’s voorgestelde verantwoordelijke TBI heeft aanvaard, ondertekenen de leden van de groep, tenzij de groep anderszins beslist, met die TBI een overeenkomst inzake handelsgeheim en vertrouwelijkheid, en dient de groep bij de verantwoordelijke TBI een technisch dossier in waarin het product wordt omschreven, het door de groep beoogde gebruik alsook details over de productiecontrole in de fabriek die de leden van de groep beogen te gebruiken.
1.3.
Indien geen verzoek om een Europese technische beoordeling wordt ingediend, verstrekt de Commissie, wanneer zij begint met de ontwikkeling van een Europees beoordelingsdocument, aan de organisatie van TBI’s een technisch dossier met een omschrijving van het product, het gebruik ervan en details, dat van toepassing wordt. De organisatie van TBI’s kiest, samen met de Commissie, een TBI die als verantwoordelijke TBI moet optreden.
2. Overeenkomst
Voor de in artikel 33, lid 1, punt c), bedoelde producten wordt binnen een maand na ontvangst van het technisch dossier, in de in de punten 1.1 en 1.2 bedoelde gevallen, een overeenkomst gesloten tussen respectievelijk de fabrikant of de groep en de verantwoordelijke TBI inzake de opstelling van de Europese technische beoordeling, waarin het werkprogramma voor de opstelling van het Europees beoordelingsdocument wordt vastgesteld, waaronder:
a)
de organisatie van de werkzaamheden in de organisatie van TBI’s;
b)
de samenstelling van de werkgroep die voor de desbetreffende productfamilie is aangewezen en binnen de organisatie van TBI’s moet worden opgericht, en
c)
de coördinatie van TBI’s.
In het in punt 1.3 bedoelde geval dient de verantwoordelijke TBI bij de Commissie het werkprogramma in voor de opstelling van het Europees beoordelingsdocument met dezelfde inhoud en binnen dezelfde termijn. Vervolgens heeft de Commissie dertig werkdagen om haar opmerkingen over het werkprogramma aan de verantwoordelijke TBI mee te delen en past de verantwoordelijke TBI dat werkprogramma dienovereenkomstig aan.
3. Kennisgeving van het werkprogramma
```

