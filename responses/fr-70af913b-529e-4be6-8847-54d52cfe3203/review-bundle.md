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
  "seconds": 8.8,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.3,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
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

## lk-90cb0737-23e4-4e76-9ae9-82bccafcc840

- inputSha256: `2941acd45694ba3670846067e44a32be295939971929fc891c9a15137e0f850a`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-442acc760bf4c59d6560bf4d (context), eu-construction-products-regulation-2024-3110/p-b902eb635713bab7f7e5b562 (cited), eu-construction-products-regulation-2024-3110/p-5afb8d1f2ddd39c471dbe48f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-90cb0737-23e4-4e76-9ae9-82bccafcc840","kind":"definition","title":"CPR Article 31(2): when product is outside harmonised coverage","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b902eb635713bab7f7e5b562","quote":"2. Een product wordt niet geacht onder de in lid 1 bedoelde geharmoniseerde normen of uitvoeringshandelingen te vallen indien:"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b902eb635713bab7f7e5b562","quote":"het aangegeven gebruik van het product buiten het toepassingsgebied van het in de geharmoniseerde norm of de uitvoeringshandeling vastgestelde beoogde gebruik valt;"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b902eb635713bab7f7e5b562","quote":"de gebruikte materialen niet identiek zijn aan de materialen die overeenkomstig de geharmoniseerde norm of de uitvoeringshandeling moeten worden gebruikt, of"},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b902eb635713bab7f7e5b562","quote":"de in de geharmoniseerde norm of uitvoeringshandeling beschreven beoordelingsmethode niet geschikt is voor dat product."}],"actor":{"text":"Manufacturer or technical assessment body","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Assess whether a product is considered outside the specified harmonised standard or implementing act for the EAD route.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Declared use outside intended-use scope, non-identical materials, or unsuitable assessment method.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-a4377202-6829-4b01-88e8-d72b825afceb

- inputSha256: `c04b80970cbf1d20881eb5cfa366130c5235e9e726e266888cb213ca68a5c6a2`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-c41cb737e042debe23897285 (context), eu-construction-products-regulation-2024-3110/p-e1a5a77cc4db1253ebb57e35 (cited), eu-construction-products-regulation-2024-3110/p-442acc760bf4c59d6560bf4d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a4377202-6829-4b01-88e8-d72b825afceb","kind":"obligation","title":"CPR Article 29: online offer product information","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-e1a5a77cc4db1253ebb57e35","quote":"Wanneer een marktdeelnemer een product online of via een andere soort verkoop op afstand op de markt aanbiedt, worden daarbij, indien vereist, duidelijk en zichtbaar de CE-markering, de in artikel 18, lid 2, genoemde informatie, het etiket op grond van artikel 22, lid 9, en een gegevensdrager die verbonden is aan een digitaal productpaspoort overeenkomstig artikel 22, lid 7, getoond."}],"actor":{"text":"Economic operator","evidenceIds":["e1"]},"action":{"text":"Clearly and visibly display CE marking, Article 18(2) information, Article 22(9) label and DPP-linked data carrier where required.","evidenceIds":["e1"]},"conditions":[{"text":"Product offered online or via other distance selling.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.","Verify Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates before applying requirements. A contractor is not automatically an economic operator subject to every manufacturer duty. No verified product-specific effective period or executable rule."]}
```

## lk-a9986317-1b77-4c18-b7c1-26e5f90ae31d

- inputSha256: `58361dba91df4869e1b4540e827802aa751af1d9d2774f60964b0113de407ab2`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-d1512e4a32292b17e4d355bd (context), eu-construction-products-regulation-2024-3110/p-ea0fe084b3a4294199c4de02 (cited), eu-construction-products-regulation-2024-3110/p-83b8c5dd4bfa25640bccb3a8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a9986317-1b77-4c18-b7c1-26e5f90ae31d","kind":"exception","title":"CPR Article 26(3–4): translation and repackaging","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-ea0fe084b3a4294199c4de02","quote":"3. Lid 1 is niet van toepassing wanneer de marktdeelnemer uitsluitend:"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-ea0fe084b3a4294199c4de02","quote":"vertalingen van door de fabrikant verstrekte informatie toevoegt;"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-ea0fe084b3a4294199c4de02","quote":"de buitenverpakking vervangt van een reeds in de handel gebracht product, met inbegrip van het wijzigen van de grootte van de verpakking, indien het opnieuw verpakken zodanig plaatsvindt dat de oorspronkelijke toestand van het product daardoor niet kan worden beïnvloed en dat de bij deze verordening vereiste informatie nog steeds correct wordt verstrekt."},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-ea0fe084b3a4294199c4de02","quote":"4. Een marktdeelnemer die de in lid 3 vermelde activiteiten verricht, stelt de fabrikant of zijn gemachtigde daarvan in kennis, ongeacht of die marktdeelnemer eigenaar van de producten is of diensten verleent. De marktdeelnemer voert de herverpakking op dusdanige wijze uit dat noch de oorspronkelijke toestand van het product, noch de conformiteit van het product met deze verordening daardoor wordt beïnvloed en dat de bij deze verordening vereiste informatie nog steeds correct wordt verstrekt. De marktdeelnemer betracht de nodige zorgvuldigheid met betrekking tot de verplichtingen van deze verordening."}],"actor":{"text":"Economic operator","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"For translation-only or qualifying repackaging activities, Article 26(1) does not apply; notify manufacturer or authorised representative and preserve product condition, conformity and required information.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Repackaging must not affect original product condition, and required information must remain correct.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b89e8da3-c7f3-4f78-9ac8-000000000001

- inputSha256: `447c55ecf92e64847ca5c84fedf62d4296a6cbdc4d73ec22c63a804cf9730973`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-5a4a80a74904e25d677d44aa (context), eu-construction-products-regulation-2024-3110/p-8d457abf9cd25801e50e3abf (cited), eu-construction-products-regulation-2024-3110/p-3c934baebb6e2d7c21bf3c36 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b89e8da3-c7f3-4f78-9ac8-000000000001","kind":"prohibition","title":"CPR Article 11(3)(c–f): national requirements in harmonised zone","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-8d457abf9cd25801e50e3abf","quote":"er worden geen andere markeringen vereist om aan te tonen dat is voldaan aan de eisen of om de aangegeven prestaties met betrekking tot de essentiële kenmerken die onder de geharmoniseerde zone vallen te vermelden, dan de CE-markering, en alle bestaande bepalingen in nationale maatregelen die dergelijke markeringen voorschrijven, worden ingetrokken;"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-8d457abf9cd25801e50e3abf","quote":"de nationale wettelijke en bestuursrechtelijke maatregelen nemen de overeenkomstig artikel 5, lid 5, vastgestelde drempelniveaus in acht;"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-8d457abf9cd25801e50e3abf","quote":"de nationale wettelijke en bestuursrechtelijke maatregelen worden niet gebaseerd op andere klassen, subklassen of aanvullende klassen dan die welke overeenkomstig artikel 5 zijn vastgesteld;"},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-8d457abf9cd25801e50e3abf","quote":"de nationale wettelijke en bestuursrechtelijke maatregelen vereisen niet meer beoordelingen en verificaties dan die welke overeenkomstig artikel 10, lid 1, zijn vastgesteld."}],"actor":{"text":"Member State","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Do not require additional markings demonstrating covered requirements or declared performance other than CE marking; withdraw existing national provisions requiring them. Respect established threshold levels, classes and assessment and verification requirements.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Read with Article 11(2–3) and the scope of the applicable harmonised zone.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b89e8da3-c7f3-4f78-9ac8-000000000002

- inputSha256: `9b9243e02b132507be78f6e5ac37dbbb88cb4d403e051881f011a9a981aed3eb`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-5a4a80a74904e25d677d44aa (context), eu-construction-products-regulation-2024-3110/p-8d457abf9cd25801e50e3abf (cited), eu-construction-products-regulation-2024-3110/p-3c934baebb6e2d7c21bf3c36 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b89e8da3-c7f3-4f78-9ac8-000000000002","kind":"deadline","title":"CPR Article 11(5): exceptional national measures response","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-8d457abf9cd25801e50e3abf","quote":"De Commissie antwoordt op de kennisgeving binnen de termijnen die zijn vastgesteld in de bij Richtlijn (EU) 2015/1535 ingestelde procedure. Binnen zes maanden na de kennisgeving dient de Commissie een voorstel tot machtiging in overeenkomstig lid 6 van dit artikel of deelt zij mee waarom zij de nationale maatregel afwijst."}],"actor":{"text":"Commission","evidenceIds":["e1"]},"action":{"text":"Respond to notification of urgent national measures addressing characteristics not specified in harmonised technical specifications under the referenced notification procedure; submit an authorisation proposal under paragraph 6 or explain rejection.","evidenceIds":["e1"]},"conditions":[{"text":"The measure is notified under Article 11(5); verify the separate notification procedure and substantive conditions.","evidenceIds":["e1"]}],"timing":[{"text":"Within six months of notification for the authorisation proposal or rejection explanation.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b89e8da3-c7f3-4f78-9ac8-000000000003

- inputSha256: `af2b51e5c282c3cc2baf39081c446153532c90514771ec5721060e587ce391ac`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-5a4a80a74904e25d677d44aa (context), eu-construction-products-regulation-2024-3110/p-8d457abf9cd25801e50e3abf (cited), eu-construction-products-regulation-2024-3110/p-3c934baebb6e2d7c21bf3c36 (cited), eu-construction-products-regulation-2024-3110/p-06b0e81a3f5c756883303ca1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b89e8da3-c7f3-4f78-9ac8-000000000003","kind":"reference","title":"CPR Article 11(6): authorisation conditions for national measures","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-8d457abf9cd25801e50e3abf","quote":"6. De Commissie stelt een uitvoeringshandeling vast om voor de nationale maatregel waarvan uit hoofde van lid 5 kennis is gegeven toestemming te verlenen wanneer:"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-8d457abf9cd25801e50e3abf","quote":"de aangemelde maatregel naar behoren gerechtvaardigd lijkt in het licht van dwingende redenen van gezondheid en veiligheid van personen of dwingende redenen van bescherming van het milieu, met inbegrip van het klimaat;"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-8d457abf9cd25801e50e3abf","quote":"de regelgevingsbehoefte niet onder geharmoniseerde technische specificaties of ander Unierecht valt;"},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-8d457abf9cd25801e50e3abf","quote":"de aangemelde maatregel geen marktdeelnemers uit andere lidstaten discrimineert;"},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-3c934baebb6e2d7c21bf3c36","quote":"de aangemelde maatregel in staat is in de desbetreffende regelgevingsbehoefte te voorzien;"},{"id":"e6","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-3c934baebb6e2d7c21bf3c36","quote":"de aangemelde maatregel geen ernstige belemmering vormt voor de werking van de interne markt, en"},{"id":"e7","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-3c934baebb6e2d7c21bf3c36","quote":"de aangemelde maatregel naar verwachting niet onder een geharmoniseerde norm zal vallen die binnen één jaar na de datum van de in lid 5 van dit artikel bedoelde kennisgeving moet worden ingediend naar aanleiding van een normalisatieverzoek op grond van artikel 5, lid 2, of er op het moment van die kennisgeving geen uitvoeringshandeling zoals bedoeld in artikel 6, lid 1, aan het in artikel 90, lid 1, bedoelde comité is voorgelegd."},{"id":"e8","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-3c934baebb6e2d7c21bf3c36","quote":"Die uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 90, lid 3, bedoelde onderzoeksprocedure. Zij worden ingetrokken zodra de regelgevingsbehoefte is gedekt door geharmoniseerde technische specificaties of ander Unierecht."}],"actor":{"text":"Commission","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"action":{"text":"Authorise a notified measure by implementing act only if the listed conditions are satisfied; repeal the act once the regulatory need is covered by harmonised technical specifications or other Union law.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b89e8da3-c7f3-4f78-9ac8-000000000004

- inputSha256: `a73d318d936777fc913a851e8be2e8c29d8e82a606cb0a0d8b4404ec13145296`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-8d457abf9cd25801e50e3abf (context), eu-construction-products-regulation-2024-3110/p-3c934baebb6e2d7c21bf3c36 (cited), eu-construction-products-regulation-2024-3110/p-06b0e81a3f5c756883303ca1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b89e8da3-c7f3-4f78-9ac8-000000000004","kind":"reference","title":"CPR Article 11(7): national deposit and take-back schemes","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-3c934baebb6e2d7c21bf3c36","quote":"7. Deze verordening doet geen afbreuk aan de mogelijkheid voor de lidstaten om verplichte statiegeldregelingen in te voeren of fabrikanten te verplichten om te aanvaarden dat zij rechtstreeks of via hun importeurs en distributeurs hun nieuwe, overtollige of onverkochte niet als maatwerk vervaardigde producten terugnemen die zich in een toestand bevinden die gelijkwaardig is aan die waarin zij in de handel zijn gebracht, mits de maatregel marktdeelnemers in andere lidstaten niet direct of indirect discrimineert."}],"actor":{"text":"Member State","evidenceIds":["e1"]},"action":{"text":"Recognise that the CPR does not prevent mandatory deposit schemes or national requirements for manufacturers to take back new, surplus or unsold non-custom-made products directly or via importers and distributors.","evidenceIds":["e1"]},"conditions":[{"text":"Products must be in an equivalent condition to that in which they were placed on the market; the measure must not directly or indirectly discriminate against operators in other Member States. Verify whether Belgium has actually adopted a relevant measure.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b89e8da3-c7f3-4f78-9ac8-000000000005

- inputSha256: `25d7c7d9074c6e2ef76c56720f8b32ee6bb3e639d59ef2eabd1330d72e23d4c2`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-8d457abf9cd25801e50e3abf (context), eu-construction-products-regulation-2024-3110/p-3c934baebb6e2d7c21bf3c36 (cited), eu-construction-products-regulation-2024-3110/p-06b0e81a3f5c756883303ca1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b89e8da3-c7f3-4f78-9ac8-000000000005","kind":"reference","title":"CPR Article 11(8): national surplus product destruction restrictions","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-3c934baebb6e2d7c21bf3c36","quote":"8. Deze verordening doet geen afbreuk aan de mogelijkheid voor de lidstaten om de vernietiging van overtollige of onverkochte producten te verbieden of de vernietiging van die producten afhankelijk stellen van de voorwaarde dat zij vooraf op een nationaal tussenhandelplatform voor niet-commercieel gebruik van producten beschikbaar worden gesteld."}],"actor":{"text":"Member State","evidenceIds":["e1"]},"action":{"text":"Recognise that the CPR does not preclude national prohibitions on destruction of surplus or unsold products or requirements to make them available first on a national intermediary platform for non-commercial use.","evidenceIds":["e1"]},"conditions":[{"text":"This is a reserved national power, not a directly applicable general destruction ban. Verify actual national legislation.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b89e8da3-c7f3-4f78-9ac8-000000000006

- inputSha256: `1aa0018e3e7a6b01aa6098934516ec3fddc1c56c4132326173c7e9ea41cda391`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-e1a5a77cc4db1253ebb57e35 (context), eu-construction-products-regulation-2024-3110/p-442acc760bf4c59d6560bf4d (cited), eu-construction-products-regulation-2024-3110/p-b902eb635713bab7f7e5b562 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b89e8da3-c7f3-4f78-9ac8-000000000006","kind":"reference","title":"CPR Article 30: implementing measures on economic operator obligations","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-442acc760bf4c59d6560bf4d","quote":"Wanneer dat noodzakelijk is om een geharmoniseerde toepassing van deze verordening te waarborgen en alleen voor zover nodig om te voorkomen dat uiteenlopende praktijken de interne markt voor marktdeelnemers fragmenteren, kan de Commissie uitvoeringshandelingen vaststellen met nadere bepalingen over de wijze waarop marktdeelnemers de in dit hoofdstuk vastgestelde verplichtingen moeten nakomen en de in dit hoofdstuk vastgestelde rechten moeten uitoefenen."}],"actor":{"text":"Commission","evidenceIds":["e1"]},"action":{"text":"May adopt implementing acts detailing how economic operators fulfil chapter obligations and exercise rights only where necessary for harmonised application and to prevent divergent practices fragmenting the internal market.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-bf284f5c-2b18-45f1-bf56-000000000016

- inputSha256: `e6db9a75d1b13351ebbbe5733e8663e9e19edcea2df9a99bfd2f1e4466a59743`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-0cb28565a6ef8c1ec0ad1648 (context), eu-construction-products-regulation-2024-3110/p-cc07947512a8ea24b7392e73 (cited), eu-construction-products-regulation-2024-3110/p-30432f9cbf0ef60817bb4e2e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bf284f5c-2b18-45f1-bf56-000000000016","kind":"reference","title":"CPR Annex VIII: technical assessment body independence","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-cc07947512a8ea24b7392e73","quote":"De potentiële risico’s en voordelen van het gebruik van innovatieve producten identificeren zonder te beschikken over gedegen/geconsolideerde technische informatie over de prestaties ervan wanneer ze in bouwwerken worden gebruikt"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-cc07947512a8ea24b7392e73","quote":"Er wordt een TBI naar nationaal recht opgericht, die rechtspersoonlijkheid heeft. Zij moet onafhankelijk zijn van de belanghebbenden en van alle bijzondere belangen."}],"actor":{"text":"Technical assessment body","evidenceIds":["e1","e2"]},"action":{"text":"Recognise the Annex VIII legal personality and independence criteria for technical assessment bodies, and the risk-analysis competence described in the table.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-2385f2dc73f07e0e4e14f6df29a3e4f9. Verify authentic publication, amendments, referenced provisions and actor-specific applicability.","Annex VIII is not Article 96 despite inherited index labels. Technical assessment body criteria are not standalone contractor duties. No verified product-specific effective period or executable rule."]}
```

## lk-bf284f5c-2b18-45f1-bf56-000000000017

- inputSha256: `b98b43ca8f4f33531faea0e78068b62e462cbe4d81fe6d6ea6c159265ba39f41`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-30432f9cbf0ef60817bb4e2e (context), eu-construction-products-regulation-2024-3110/p-cd17898fc1411d5daf3052b6 (cited), eu-construction-products-regulation-2024-3110/p-971d046cf1d460c27954ebc0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bf284f5c-2b18-45f1-bf56-000000000017","kind":"reference","title":"CPR Annex VIII: assessment and factory production control competence","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-cd17898fc1411d5daf3052b6","quote":"Het fabricageproces van het specifieke product begrijpen en evalueren om passende maatregelen vast te stellen ter waarborging van de bestendigheid van het product via het fabricageproces in kwestie"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-cd17898fc1411d5daf3052b6","quote":"Het personeel van de TBI heeft een passende kennis van de relatie tussen de fabricageprocessen en de productkenmerken in verband met de productiecontrole in de fabriek."},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-cd17898fc1411d5daf3052b6","quote":"Naast de in de punten 1, 2 en 3 gestelde eisen moet de TBI toegang hebben tot de benodigde middelen en uitrusting voor de beoordeling van de prestaties met betrekking tot essentiële kenmerken van producten uit de productfamilies waarvoor zij is aangewezen."}],"actor":{"text":"Technical assessment body","evidenceIds":["e1","e2","e3"]},"action":{"text":"Recognise the competence requirements for evaluating the manufacturing process, understanding the relationship between processes and product characteristics, and access to resources and equipment for assessment in designated product families.","evidenceIds":["e1","e2","e3"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-2385f2dc73f07e0e4e14f6df29a3e4f9. Verify authentic publication, amendments, referenced provisions and actor-specific applicability.","Annex VIII is not Article 96 despite inherited index labels. Technical assessment body criteria are not standalone contractor duties. No verified product-specific effective period or executable rule."]}
```

## lk-bf284f5c-2b18-45f1-bf56-000000000018

- inputSha256: `ac8d0ea1220539c82e6d94bf7e681c91bfcfe8ccba6910ae38917de762f6b1ae`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-30432f9cbf0ef60817bb4e2e (context), eu-construction-products-regulation-2024-3110/p-cd17898fc1411d5daf3052b6 (cited), eu-construction-products-regulation-2024-3110/p-971d046cf1d460c27954ebc0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bf284f5c-2b18-45f1-bf56-000000000018","kind":"reference","title":"CPR Annex VIII: management and document control","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-cd17898fc1411d5daf3052b6","quote":"Zorgen voor consistentie, betrouwbaarheid, objectiviteit en traceerbaarheid door de constante toepassing van passende beheersmethoden"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-cd17898fc1411d5daf3052b6","quote":"bewijs van correct bestuurlijk gedrag;"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-cd17898fc1411d5daf3052b6","quote":"een beleid met bijbehorende procedures ter waarborging van de vertrouwelijkheid en bescherming van gevoelige informatie bij de TBI zelf en bij al haar partners;"},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-cd17898fc1411d5daf3052b6","quote":"een documentcontrolesysteem ter waarborging van de registratie, de traceerbaarheid, de bewaring, de bescherming en de archivering van alle relevante documenten;"}],"actor":{"text":"Technical assessment body","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Recognise the requirements for appropriate management methods, evidence of sound governance, confidentiality procedures and document control ensuring registration, traceability, preservation, protection and archiving.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-2385f2dc73f07e0e4e14f6df29a3e4f9. Verify authentic publication, amendments, referenced provisions and actor-specific applicability.","Annex VIII is not Article 96 despite inherited index labels. Technical assessment body criteria are not standalone contractor duties. No verified product-specific effective period or executable rule."]}
```

## lk-c4e90f4d-6d10-44ad-99d8-dd62d47b4638

- inputSha256: `89a615919bd295f69778dd63744c78731468eaf0c6e9c1297181b6191911123d`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-6351f5daebe2e64481112886 (context), eu-construction-products-regulation-2024-3110/p-432ce645220dd21929c60f0e (cited), eu-construction-products-regulation-2024-3110/p-b25ce8d053b96d57237fa790 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c4e90f4d-6d10-44ad-99d8-dd62d47b4638","kind":"deadline","title":"CPR Annex VI: publication of EAD","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-432ce645220dd21929c60f0e","quote":"De organisatie van TBI’s maakt het Europees beoordelingsdocument binnen 90 dagen na de datum van vaststelling in een of meer talen van de Unie bekend en zorgt er ten minste voor dat het toegankelijk blijft totdat geen enkele daarop gebaseerde Europese technische beoordeling nog geldig is."}],"actor":{"text":"Organisation of TABs","evidenceIds":["e1"]},"action":{"text":"Publish adopted European assessment document in one or more EU languages and keep accessible at least while any ETA based on it remains valid.","evidenceIds":["e1"]},"timing":[{"text":"Within 90 days of adoption.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-2385f2dc73f07e0e4e14f6df29a3e4f9. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.","Verify Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates before applying requirements. A contractor is not automatically an economic operator subject to every manufacturer duty. No verified product-specific effective period or executable rule."]}
```

## lk-dca058fa-ea29-42af-b339-3e79056ea4fa

- inputSha256: `ced9583f88806711f513e0d08279ad05a9f5ec3d48ff500f85b1d13487273b39`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-5067b230d2c4acb54322596e (context), eu-construction-products-regulation-2024-3110/p-4a5f43c6d8d146dc04d6abe7 (cited), eu-construction-products-regulation-2024-3110/p-7b6fac3248b1310607b1d59e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-dca058fa-ea29-42af-b339-3e79056ea4fa","kind":"obligation","title":"CPR Article 22(4): continued conformity and reassessment","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-4a5f43c6d8d146dc04d6abe7","quote":"4. De fabrikant zorgt ervoor dat er procedures worden ingesteld om ervoor te zorgen dat producten hun aangegeven prestaties leveren en blijven voldoen aan deze verordening. Het productontwerp, met inbegrip van 3D-datasets, de productieprocessen en de gebruikte materialen moeten passend zijn. Wanneer het product wordt vervaardigd in een seriematig productieproces, zorgt de fabrikant ervoor dat er procedures zijn ingesteld om ervoor te zorgen dat het zijn aangegeven prestaties behoudt en dat het blijft voldoen aan deze verordening. Wijzigingen in het productontwerp, met inbegrip van 3D-datasets, het productieproces en het gebruikte materiaal moeten passend zijn. Er wordt terdege rekening gehouden met wijzigingen in de toepasselijke geharmoniseerde technische specificaties en, indien die de prestaties of conformiteit van het product beïnvloeden, geven zij aanleiding tot een nieuwe beoordeling overeenkomstig de desbetreffende beoordelingsprocedure."}],"actor":{"text":"Manufacturer","evidenceIds":["e1"]},"action":{"text":"Establish procedures to maintain declared performance and conformity; reassess when changes in harmonised specifications affect performance or conformity.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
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

### eu-construction-products-regulation-2024-3110 p-442acc760bf4c59d6560bf4d (cited by lk-90cb0737-23e4-4e76-9ae9-82bccafcc840, lk-a4377202-6829-4b01-88e8-d72b825afceb, lk-b89e8da3-c7f3-4f78-9ac8-000000000006)

```text
Artikel 30
Uitvoeringshandelingen betreffende de verplichtingen en rechten van marktdeelnemers
Wanneer dat noodzakelijk is om een geharmoniseerde toepassing van deze verordening te waarborgen en alleen voor zover nodig om te voorkomen dat uiteenlopende praktijken de interne markt voor marktdeelnemers fragmenteren, kan de Commissie uitvoeringshandelingen vaststellen met nadere bepalingen over de wijze waarop marktdeelnemers de in dit hoofdstuk vastgestelde verplichtingen moeten nakomen en de in dit hoofdstuk vastgestelde rechten moeten uitoefenen.
Die uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 90, lid 3, bedoelde onderzoeksprocedure.
HOOFDSTUK IV
EUROPESE BEOORDELINGSDOCUMENTEN
```

### eu-construction-products-regulation-2024-3110 p-b902eb635713bab7f7e5b562 (cited by lk-90cb0737-23e4-4e76-9ae9-82bccafcc840, lk-b89e8da3-c7f3-4f78-9ac8-000000000006)

```text
Artikel 31
Europese beoordelingsdocumenten
1. De methoden en criteria voor de beoordeling van de prestaties van producten, met inbegrip van gebruikte producten, met betrekking tot hun essentiële kenmerken kunnen worden vastgesteld in Europese beoordelingsdocumenten, mits de producten niet vallen onder:
a)
een geharmoniseerde norm die verplicht is gesteld bij een uitvoeringshandeling zoals bedoeld in artikel 5, lid 8;
b)
een uitvoeringshandeling zoals bedoeld in artikel 6, lid 1, of
c)
een geharmoniseerde norm die overeenkomstig een normalisatieverzoek zoals bedoeld in artikel 5, lid 2, binnen een termijn van minder dan één jaar moet worden geleverd.
2. Een product wordt niet geacht onder de in lid 1 bedoelde geharmoniseerde normen of uitvoeringshandelingen te vallen indien:
a)
het aangegeven gebruik van het product buiten het toepassingsgebied van het in de geharmoniseerde norm of de uitvoeringshandeling vastgestelde beoogde gebruik valt;
b)
de gebruikte materialen niet identiek zijn aan de materialen die overeenkomstig de geharmoniseerde norm of de uitvoeringshandeling moeten worden gebruikt, of
c)
de in de geharmoniseerde norm of uitvoeringshandeling beschreven beoordelingsmethode niet geschikt is voor dat product.
3. Na een verzoek om een Europese technische beoordeling door een fabrikant, een groep fabrikanten of een organisatie van fabrikanten, of op initiatief van de Commissie, kan de organisatie van TBI’s in overleg met de Commissie een Europees beoordelingsdocument opstellen en vaststellen.
De fundamentele eisen voor bouwwerken in bijlage I en de lijst van vooraf bepaalde essentiële milieukenmerken in bijlage II vormen de basis voor de opstelling van Europese beoordelingsdocumenten. Bij de ontwikkeling en vaststelling van een Europees beoordelingsdocument worden de beginselen en de procedure van artikel 32 gevolgd.
4. Er worden geen Europese beoordelingsdocumenten opgesteld met betrekking tot een essentieel kenmerk van, of een beoordelingsmethode voor, een product wanneer er voor dat specifieke product een ander Europees beoordelingsdocument bestaat dat hetzelfde essentiële kenmerk of dezelfde beoordelingsmethode bestrijkt en waarvan het referentienummer hetzij reeds in het Publicatieblad van de Europese Unie is bekendgemaakt, hetzij overeenkomstig artikel 34, lid 1, ter beoordeling aan de Commissie is voorgelegd.
5. De organisatie van TBI’s en de Commissie kunnen verzoeken tot ontwikkeling van een Europees beoordelingsdocument samenvoegen of afwijzen overeenkomstig punt 5 van bijlage VI.
```

### eu-construction-products-regulation-2024-3110 p-5afb8d1f2ddd39c471dbe48f (context by lk-90cb0737-23e4-4e76-9ae9-82bccafcc840)

```text
6. Vanaf de datum van verplichte toepassing van een overeenkomstig artikel 5, lid 8, of artikel 6, lid 1, vastgestelde geharmoniseerde technische specificatie van toepassing wordt voor hetzelfde product en hetzelfde beoogde gebruik als een Europees beoordelingsdocument, wordt het Europees beoordelingsdocument niet langer gebruikt voor de toepassing van deze verordening. In dat geval schrapt de Commissie het referentienummer van het Europees beoordelingsdocument uit het Publicatieblad van de Europese Unie.
7. Europese beoordelingsdocumenten vormen de basis voor de in artikel 37 bedoelde Europese technische beoordelingen.
```

### eu-construction-products-regulation-2024-3110 p-c41cb737e042debe23897285 (context by lk-a4377202-6829-4b01-88e8-d72b825afceb)

```text
Artikel 28
Verplichtingen van onlinemarktplaatsen
1. Een onlinemarktplaats:
a)
ontwerpt en organiseert zijn online interface, met het oog op de naleving van artikel 31, lid 1, van Verordening (EU) 2022/2065 van het Europees Parlement en de Raad (28), op dusdanige wijze dat marktdeelnemers aan hun verplichtingen uit hoofde van artikel 29, lid 2, van deze verordening kunnen voldoen;
b)
stelt een centraal contactpunt vast voor rechtstreekse communicatie met de bevoegde nationale autoriteiten van de lidstaten in verband met de naleving van deze verordening, dat hetzelfde kan zijn als het contactpunt bedoeld in artikel 22, lid 1, van Verordening (EU) 2023/988 of artikel 11, lid 1, van Verordening (EU) 2022/2065;
c)
geeft een passend antwoord op kennisgevingen in verband met meldingen van ongevallen en andere incidenten met ontvangen producten overeenkomstig artikel 16 van Verordening (EU) 2022/2065;
d)
werkt samen om doeltreffende markttoezichtmaatregelen te waarborgen, onder meer door geen belemmeringen voor dergelijke maatregelen op te werpen;
e)
stelt de bevoegde nationale autoriteiten in kennis van alle genomen maatregelen met betrekking tot de non-conformiteit of vermoedelijke non-conformiteit van producten die onder deze verordening vallen;
f)
brengt een regelmatige en gestructureerde informatie-uitwisseling tot stand over inhoud die op verzoek van de bevoegde nationale autoriteiten is verwijderd door onlinemarktplaatsen;
2. Wat betreft de door de lidstaten overeenkomstig artikel 14 van Verordening (EU) 2019/1020 verleende bevoegdheden, verlenen de lidstaten hun markttoezichtautoriteiten met betrekking tot alle producten die worden bestreken door deze verordening, de bevoegdheid om een onlinemarktplaats te bevelen specifieke illegale inhoud die verwijst naar een non-conform product, van zijn online interface te verwijderen, de toegang daartoe uit te schakelen of een expliciete waarschuwing voor eindgebruikers weer te geven als zij die bezoeken. Dergelijke bevelen voldoen aan artikel 9 van Verordening (EU) 2022/2065.
3. Een onlinemarktplaats neemt de nodige maatregelen om de in lid 2 van dit artikel bedoelde bevelen te ontvangen en te verwerken overeenkomstig artikel 9 van Verordening (EU) 2022/2065.
4. Dit artikel is ook van toepassing op fabrikanten, importeurs of distributeurs die producten online aanbieden zonder de betrokkenheid van een onlinemarktplaats.
```

### eu-construction-products-regulation-2024-3110 p-e1a5a77cc4db1253ebb57e35 (cited by lk-a4377202-6829-4b01-88e8-d72b825afceb, lk-b89e8da3-c7f3-4f78-9ac8-000000000006)

```text
Artikel 29
Onlineverkoop en andere verkoop op afstand
1. Online of via andere vormen van verkoop op afstand aangeboden producten worden als op de markt aangeboden beschouwd indien het aanbod op klanten in de Unie is gericht. Een verkoopaanbod wordt geacht op klanten in de Unie te zijn gericht indien de betrokken marktdeelnemer zijn activiteiten op enigerlei wijze op een lidstaat richt. Een aanbod wordt onder meer geacht gericht te zijn op klanten in de Unie wanneer:
a)
de marktdeelnemer de valuta gebruikt van een lidstaat;
b)
de marktdeelnemer een internetdomeinnaam heeft gebruikt die in een van de lidstaten is geregistreerd, of een internetdomein gebruikt dat naar de Unie of een van de lidstaten verwijst, of
c)
de geografische gebieden waarvoor verzending beschikbaar is, een lidstaat omvatten.
De in de eerste alinea genoemde voorwaarden zijn niet van toepassing indien de marktdeelnemer de markt van de Unie uitdrukkelijk en daadwerkelijk uitsluit.
2. Wanneer een marktdeelnemer een product online of via een andere soort verkoop op afstand op de markt aanbiedt, worden daarbij, indien vereist, duidelijk en zichtbaar de CE-markering, de in artikel 18, lid 2, genoemde informatie, het etiket op grond van artikel 22, lid 9, en een gegevensdrager die verbonden is aan een digitaal productpaspoort overeenkomstig artikel 22, lid 7, getoond.
3. Elke natuurlijke of rechtspersoon die een tussenhandelsdienst voor het in de handel brengen van producten aanbiedt, voldoet met betrekking tot de verleende diensten aan de verplichtingen van een marktdeelnemer op grond van lid 2.
```

### eu-construction-products-regulation-2024-3110 p-d1512e4a32292b17e4d355bd (context by lk-a9986317-1b77-4c18-b7c1-26e5f90ae31d)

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

### eu-construction-products-regulation-2024-3110 p-ea0fe084b3a4294199c4de02 (cited by lk-a9986317-1b77-4c18-b7c1-26e5f90ae31d)

```text
3. Lid 1 is niet van toepassing wanneer de marktdeelnemer uitsluitend:
a)
vertalingen van door de fabrikant verstrekte informatie toevoegt;
b)
de buitenverpakking vervangt van een reeds in de handel gebracht product, met inbegrip van het wijzigen van de grootte van de verpakking, indien het opnieuw verpakken zodanig plaatsvindt dat de oorspronkelijke toestand van het product daardoor niet kan worden beïnvloed en dat de bij deze verordening vereiste informatie nog steeds correct wordt verstrekt.
4. Een marktdeelnemer die de in lid 3 vermelde activiteiten verricht, stelt de fabrikant of zijn gemachtigde daarvan in kennis, ongeacht of die marktdeelnemer eigenaar van de producten is of diensten verleent. De marktdeelnemer voert de herverpakking op dusdanige wijze uit dat noch de oorspronkelijke toestand van het product, noch de conformiteit van het product met deze verordening daardoor wordt beïnvloed en dat de bij deze verordening vereiste informatie nog steeds correct wordt verstrekt. De marktdeelnemer betracht de nodige zorgvuldigheid met betrekking tot de verplichtingen van deze verordening.
```

### eu-construction-products-regulation-2024-3110 p-83b8c5dd4bfa25640bccb3a8 (context by lk-a9986317-1b77-4c18-b7c1-26e5f90ae31d)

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

### eu-construction-products-regulation-2024-3110 p-5a4a80a74904e25d677d44aa (context by lk-b89e8da3-c7f3-4f78-9ac8-000000000001, lk-b89e8da3-c7f3-4f78-9ac8-000000000002, lk-b89e8da3-c7f3-4f78-9ac8-000000000003)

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

### eu-construction-products-regulation-2024-3110 p-8d457abf9cd25801e50e3abf (cited by lk-b89e8da3-c7f3-4f78-9ac8-000000000001, lk-b89e8da3-c7f3-4f78-9ac8-000000000002, lk-b89e8da3-c7f3-4f78-9ac8-000000000003, lk-b89e8da3-c7f3-4f78-9ac8-000000000004, lk-b89e8da3-c7f3-4f78-9ac8-000000000005)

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

### eu-construction-products-regulation-2024-3110 p-3c934baebb6e2d7c21bf3c36 (cited by lk-b89e8da3-c7f3-4f78-9ac8-000000000001, lk-b89e8da3-c7f3-4f78-9ac8-000000000002, lk-b89e8da3-c7f3-4f78-9ac8-000000000003, lk-b89e8da3-c7f3-4f78-9ac8-000000000004, lk-b89e8da3-c7f3-4f78-9ac8-000000000005)

```text
d)
de aangemelde maatregel in staat is in de desbetreffende regelgevingsbehoefte te voorzien;
e)
de aangemelde maatregel geen ernstige belemmering vormt voor de werking van de interne markt, en
f)
de aangemelde maatregel naar verwachting niet onder een geharmoniseerde norm zal vallen die binnen één jaar na de datum van de in lid 5 van dit artikel bedoelde kennisgeving moet worden ingediend naar aanleiding van een normalisatieverzoek op grond van artikel 5, lid 2, of er op het moment van die kennisgeving geen uitvoeringshandeling zoals bedoeld in artikel 6, lid 1, aan het in artikel 90, lid 1, bedoelde comité is voorgelegd.
Die uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 90, lid 3, bedoelde onderzoeksprocedure. Zij worden ingetrokken zodra de regelgevingsbehoefte is gedekt door geharmoniseerde technische specificaties of ander Unierecht.
Om naar behoren gemotiveerde redenen van urgentie in verband met de gezondheid en veiligheid van personen of met de bescherming van het milieu stelt de Commissie onmiddellijk toepasselijke uitvoeringshandelingen vast overeenkomstig de in artikel 90, lid 4, bedoelde procedure.
7. Deze verordening doet geen afbreuk aan de mogelijkheid voor de lidstaten om verplichte statiegeldregelingen in te voeren of fabrikanten te verplichten om te aanvaarden dat zij rechtstreeks of via hun importeurs en distributeurs hun nieuwe, overtollige of onverkochte niet als maatwerk vervaardigde producten terugnemen die zich in een toestand bevinden die gelijkwaardig is aan die waarin zij in de handel zijn gebracht, mits de maatregel marktdeelnemers in andere lidstaten niet direct of indirect discrimineert.
8. Deze verordening doet geen afbreuk aan de mogelijkheid voor de lidstaten om de vernietiging van overtollige of onverkochte producten te verbieden of de vernietiging van die producten afhankelijk stellen van de voorwaarde dat zij vooraf op een nationaal tussenhandelplatform voor niet-commercieel gebruik van producten beschikbaar worden gesteld.
```

### eu-construction-products-regulation-2024-3110 p-06b0e81a3f5c756883303ca1 (context by lk-b89e8da3-c7f3-4f78-9ac8-000000000003, lk-b89e8da3-c7f3-4f78-9ac8-000000000004, lk-b89e8da3-c7f3-4f78-9ac8-000000000005)

```text
Artikel 12
Verband met ander Unierecht
1. Om dubbele beoordeling van dezelfde aspecten van de gezondheid en veiligheid van personen of de bescherming van het milieu met betrekking tot producten te voorkomen, is de Commissie bevoegd deze verordening aan te vullen door middel van overeenkomstig artikel 89 vastgestelde gedelegeerde handelingen door de voorwaarden vast te stellen waaronder de verplichtingen in verband met de beoordeling van de prestaties van een product of de naleving van bepaalde productvereisten, met inbegrip van de gelijkwaardigheid van de uit hoofde van deze verordening vereiste beoordelings- en verificatiesystemen en de verplichtingen met betrekking tot de algemene productinformatie, de gebruiksaanwijzingen en de eisen inzake veiligheidsinformatie, kunnen worden vervuld door te voldoen aan verplichtingen uit hoofde van ander Unierecht.
De in de eerste alinea bedoelde voorwaarden staan niet toe dat productveiligheidsniveaus worden vastgesteld die minder streng zijn dan die welke overeenkomstig deze verordening zijn vastgesteld.
2. In geval van strijdigheid tussen deze verordening en Verordening (EU) 2024/1781, alsook Verordening (EU) nr. 1025/2012, hebben de relevante bepalingen van deze verordening voorrang.
HOOFDSTUK II
PROCEDURE, VERKLARINGEN EN MARKERINGEN
```

### eu-construction-products-regulation-2024-3110 p-0cb28565a6ef8c1ec0ad1648 (context by lk-bf284f5c-2b18-45f1-bf56-000000000016)

```text
23
PRODUCTEN VOOR DE WEGENBOUW
24
TOESLAGMATERIALEN
25
BOUWLIJM
26
PRODUCTEN VOOR BETON, MORTEL EN INJECTIESPECIE
27
VOORZIENINGEN VOOR RUIMTEVERWARMING
28
BUIZEN, RESERVOIRS EN TOEBEHOREN DIE NIET IN CONTACT KOMEN MET VOOR MENSELIJKE CONSUMPTIE BESTEMD WATER
29
BOUWPRODUCTEN DIE IN CONTACT KOMEN MET VOOR MENSELIJKE CONSUMPTIE BESTEMD WATER
30
VLAKGLAS, GEPROFILEERD GLAS EN GLASBLOKKEN
31
STROOM-, BESTURINGS- EN COMMUNICATIEKABELS
32
VOEGMIDDELEN
```

### eu-construction-products-regulation-2024-3110 p-cc07947512a8ea24b7392e73 (cited by lk-bf284f5c-2b18-45f1-bf56-000000000016)

```text
33
BEVESTIGINGEN
34
BOUWKITS, BOUWEENHEDEN, GEPREFABRICEERDE ELEMENTEN
35
PRODUCTEN MET BRANDVERTRAGENDE, BRANDWERENDE EN TEGEN BRAND AFDICHTENDE EIGENSCHAPPEN; BRANDVERTRAGENDE PRODUCTEN
36
VERANKERDE LADDERS
BIJLAGE VIII
Eisen voor TBI’s
TBI’s moeten in staat zijn de volgende taken en eisen te vervullen:
Competentie
Taakomschrijving
Eis
1.
Risicoanalyse
De potentiële risico’s en voordelen van het gebruik van innovatieve producten identificeren zonder te beschikken over gedegen/geconsolideerde technische informatie over de prestaties ervan wanneer ze in bouwwerken worden gebruikt
Er wordt een TBI naar nationaal recht opgericht, die rechtspersoonlijkheid heeft. Zij moet onafhankelijk zijn van de belanghebbenden en van alle bijzondere belangen.
Het personeel van de TBI:
a)
```

### eu-construction-products-regulation-2024-3110 p-30432f9cbf0ef60817bb4e2e (context by lk-bf284f5c-2b18-45f1-bf56-000000000016, lk-bf284f5c-2b18-45f1-bf56-000000000017, lk-bf284f5c-2b18-45f1-bf56-000000000018)

```text
is objectief en heeft een gedegen technisch oordeel;
b)
heeft een grondige kennis van de in de lidstaat waarin de instantie is aangewezen geldende regelgeving en andere eisen met betrekking tot de productfamilies waarvoor de instantie wordt aangewezen;
c)
heeft een algemeen inzicht in de bouwpraktijken en grondige technische kennis van de productfamilies waarvoor de instantie wordt aangewezen;
d)
heeft een grondige kennis van de specifieke risico’s en de technische aspecten van het bouwproces;
e)
heeft een grondige kennis van de bestaande geharmoniseerde normen en testmethoden voor de productfamilies waarvoor de instantie wordt aangewezen;
f)
heeft een grondige kennis van deze verordening;
g)
heeft passende taalvaardigheden.
De vergoeding van het personeel van de TBI hangt niet af van het aantal uitgevoerde beoordelingen of van de resultaten daarvan.
2.
Vaststelling van technische criteria
De resultaten van de risicoanalyse omzetten in technische criteria voor de beoordeling van het gedrag en de prestaties van de producten in verband met de naleving van de toepasselijke nationale eisen;
de benodigde technische informatie verstrekken aan de deelnemers aan het bouwproces als potentiële gebruikers van de producten (fabrikanten, ontwerpers, aannemers, installateurs)
3.
Vaststelling van beoordelingsmethoden
```

### eu-construction-products-regulation-2024-3110 p-cd17898fc1411d5daf3052b6 (cited by lk-bf284f5c-2b18-45f1-bf56-000000000017, lk-bf284f5c-2b18-45f1-bf56-000000000018)

```text
Passende methoden (tests of berekeningen) ontwerpen en valideren om de prestaties met betrekking tot essentiële kenmerken van producten te beoordelen, rekening houdend met de huidige stand van de techniek
4.
Vaststelling van de specifieke productiecontrole in de fabriek
Het fabricageproces van het specifieke product begrijpen en evalueren om passende maatregelen vast te stellen ter waarborging van de bestendigheid van het product via het fabricageproces in kwestie
Het personeel van de TBI heeft een passende kennis van de relatie tussen de fabricageprocessen en de productkenmerken in verband met de productiecontrole in de fabriek.
5.
Beoordeling van het product
De prestaties met betrekking tot essentiële kenmerken van producten beoordelen op basis van geharmoniseerde methoden tegen geharmoniseerde criteria
Naast de in de punten 1, 2 en 3 gestelde eisen moet de TBI toegang hebben tot de benodigde middelen en uitrusting voor de beoordeling van de prestaties met betrekking tot essentiële kenmerken van producten uit de productfamilies waarvoor zij is aangewezen.
6.
Algemeen beheer
Zorgen voor consistentie, betrouwbaarheid, objectiviteit en traceerbaarheid door de constante toepassing van passende beheersmethoden
De TBI beschikt over:
a)
bewijs van correct bestuurlijk gedrag;
b)
een beleid met bijbehorende procedures ter waarborging van de vertrouwelijkheid en bescherming van gevoelige informatie bij de TBI zelf en bij al haar partners;
c)
een documentcontrolesysteem ter waarborging van de registratie, de traceerbaarheid, de bewaring, de bescherming en de archivering van alle relevante documenten;
d)
```

### eu-construction-products-regulation-2024-3110 p-971d046cf1d460c27954ebc0 (context by lk-bf284f5c-2b18-45f1-bf56-000000000017, lk-bf284f5c-2b18-45f1-bf56-000000000018)

```text
een mechanisme voor de interne controle en beoordeling van het beheer ter waarborging van regelmatig toezicht op de naleving van de passende beheersmethoden;
e)
een procedure voor de objectieve behandeling van beroepen en klachten.
BIJLAGE IX
Beoordelings- en verificatiesystemen
De fabrikant bepaalt overeenkomstig artikel 22, lid 1, het juiste producttype en past de bijbehorende productcategorie toe op basis van de toepasselijke geharmoniseerde technische specificatie of het toepasselijke Europese beoordelingsdocument. Indien een aangemelde instantie bij de beoordeling en verificatie wordt betrokken, verifieert zij overeenkomstig artikel 55, lid 1, of het producttype correct werd bepaald en of de bijbehorende productcategorie correct werd toegepast.
1. Systeem 1+
Volledige controle door de aangemelde instantie, met inbegrip van steekproeven tijdens controles
a)
De fabrikant voert de volgende taken uit:
i)
de productiecontrole in de fabriek;
ii)
het verder testen van in de productie-installatie genomen monsters volgens het voorgeschreven testprogramma;
iii)
de opstelling van technische documentatie die bewijs bevat van de correcte toepassing van deze verordening met betrekking tot de beoordeling van de prestaties;
iv)
de opstelling van technische documentatie die bewijs bevat van conformiteit met de toepasselijke productvereisten uit hoofde van deze verordening.
b)
De aangemelde instantie neemt een besluit over de afgifte, beperking, schorsing of intrekking van het certificaat van prestatiebestendigheid en van conformiteit van het product op basis van:
```

### eu-construction-products-regulation-2024-3110 p-5067b230d2c4acb54322596e (context by lk-dca058fa-ea29-42af-b339-3e79056ea4fa)

```text
Artikel 21
Rechten van fabrikanten
1. Een fabrikant heeft het recht om van zijn leveranciers en dienstverleners om de informatie te verzoeken die nodig is met betrekking tot hun producten om aan zijn verplichtingen uit hoofde van deze verordening te voldoen.
2. Indien de fabrikant onderworpen is aan taken van derden die door een aangemelde instantie worden uitgevoerd, heeft de fabrikant het recht zijn leveranciers of dienstverleners te verzoeken dat zij die aangemelde instantie toegang verlenen tot hun documentatie en tot hun bedrijfsruimten, voor zover de aangemelde instantie die toegang nodig heeft om haar taken uit te voeren.
3. De in lid 1 vastgestelde rechten zijn ook van toepassing op een fabrikant die een gebruikt of geherproduceerd product in de handel brengt ten aanzien van de leverancier van het gebruikte product, met inbegrip van de de-installateur, indien van toepassing. De vereiste informatie kan informatie omvatten over het eerdere gebruik van het product en over het proces van de de-installatie ervan, maar is daar niet toe beperkt.
4. Een fabrikant heeft het recht zijn leveranciers en dienstverleners te verzoeken om de uit hoofde van artikel 15, lid 2, vereiste gegevens en berekeningen met betrekking tot de gedane leveringen of geleverde diensten, met inbegrip van de nodige valideringsverslagen die door een aangemelde instantie zijn afgegeven.
```

### eu-construction-products-regulation-2024-3110 p-4a5f43c6d8d146dc04d6abe7 (cited by lk-dca058fa-ea29-42af-b339-3e79056ea4fa)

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

### eu-construction-products-regulation-2024-3110 p-7b6fac3248b1310607b1d59e (context by lk-dca058fa-ea29-42af-b339-3e79056ea4fa)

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

