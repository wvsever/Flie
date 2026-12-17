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
  "seconds": 25.2,
  "detail": "run by the remote factory executor at fd52121f07b1bb31a70e141203d2f728c24c1833"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.4,
  "detail": "run by the remote factory executor at fd52121f07b1bb31a70e141203d2f728c24c1833"
 }
]
```

## lk-b7e8f20a-1bc4-46da-8d70-000000000013

- inputSha256: `ad4cd032f3b1f201b5fd7dc9f94cb88a1647024a69f09a3e8fd9c8ceaeb7f1c4`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-990c75c5caaddb0227c6ac86 (context), eu-construction-products-regulation-2024-3110/p-c60ecd783b06c421b2d23b81 (cited), eu-construction-products-regulation-2024-3110/p-09bbbf93f95891f418095482 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7e8f20a-1bc4-46da-8d70-000000000013","kind":"obligation","title":"CPR Article 56(2): exchange assessment results and validity","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-c60ecd783b06c421b2d23b81","quote":"2. Aangemelde instanties verstrekken de andere uit hoofde van deze verordening aangemelde instanties die soortgelijke taken van derden uitvoeren overeenkomstig de beoordelings- en verificatiesystemen en voor producten die onder dezelfde geharmoniseerde technische specificatie of hetzelfde Europese beoordelingsdocument vallen relevante informatie over negatieve resultaten van die beoordelingen en verificaties, waarin zij met name eventuele weigeringen, beperkingen, schorsingen of intrekkingen van certificaten, valideringsverslagen of testverslagen melden, en op verzoek, positieve resultaten van die beoordelingen."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-c60ecd783b06c421b2d23b81","quote":"Een aangemelde instantie deelt op verzoek van een andere aangemelde instantie, een bevoegde nationale autoriteit of de Commissie de verzoekende partij mee of de door haar afgegeven certificaten, valideringsverslagen of testverslagen geldig, beperkt, geschorst of ingetrokken zijn."}],"actor":{"text":"Notified body","evidenceIds":["e1","e2"]},"action":{"text":"Share relevant negative results with other notified bodies undertaking comparable tasks for products covered by the same specification or European assessment document, and positive results upon request. On request inform another notified body, competent national authority or Commission of the validity status of issued certificates and reports.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","These institutional duties do not automatically apply to construction contractors. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7e8f20a-1bc4-46da-8d70-000000000014

- inputSha256: `c902e57ee13e61a353057c72c976ee2544d58aea59961bf429e91ceca6cee4cf`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-990c75c5caaddb0227c6ac86 (context), eu-construction-products-regulation-2024-3110/p-c60ecd783b06c421b2d23b81 (cited), eu-construction-products-regulation-2024-3110/p-09bbbf93f95891f418095482 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7e8f20a-1bc4-46da-8d70-000000000014","kind":"deadline","title":"CPR Article 56(3): cross-border authority request response","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-c60ecd783b06c421b2d23b81","quote":"3. Indien de Commissie of een bevoegde nationale autoriteit van een lidstaat bij een op het grondgebied van een andere lidstaat gevestigde aangemelde instantie een verzoek indient in verband met een door die aangemelde instantie verrichte beoordeling, stuurt zij een kopie van dat verzoek aan de aanmeldende autoriteit van die andere lidstaat. De betrokken aangemelde instantie reageert onverwijld, en uiterlijk binnen 15 dagen, op het verzoek. De aanmeldende autoriteit zorgt ervoor dat dergelijke verzoeken door de aangemelde instantie worden opgelost, tenzij er een gegronde reden is om dat niet te doen."}],"actor":{"text":"Notified body","evidenceIds":["e1"]},"action":{"text":"Respond to a request regarding its assessment from the Commission or competent authority of another Member State.","evidenceIds":["e1"]},"timing":[{"text":"Without delay and at the latest within 15 days.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","These institutional duties do not automatically apply to construction contractors. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7e8f20a-1bc4-46da-8d70-000000000015

- inputSha256: `afe4dafc3e599818f37b980d109eec992bb28056c6895b5e5dcd337d63e9c7bf`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-09bbbf93f95891f418095482 (context), eu-construction-products-regulation-2024-3110/p-2c18b6744b0292b32f9ba599 (cited), eu-construction-products-regulation-2024-3110/p-437ef7801a584915398cb9eb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7e8f20a-1bc4-46da-8d70-000000000015","kind":"reference","title":"CPR Article 57: harmonised notified body implementing measures","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-2c18b6744b0292b32f9ba599","quote":"Indien dat noodzakelijk is om een geharmoniseerde toepassing van deze verordening te waarborgen en indien de coördinatiegroep van aanmeldende en aanwijzende autoriteiten niet in staat is geweest een geschil over hun uiteenlopende praktijken op te lossen overeenkomstig artikel 45, kan de Commissie, enkel voor zover dat nodig is om te voorkomen dat uiteenlopende praktijken de interne markt voor marktdeelnemers fragmenteren, uitvoeringshandelingen vaststellen met nadere gegevens over de wijze waarop de in de artikelen 55 en 56 vervatte verplichtingen van aangemelde instanties moeten worden nagekomen."}],"actor":{"text":"Commission","evidenceIds":["e1"]},"action":{"text":"May detail how notified bodies fulfil Articles 55 and 56 by implementing act only where necessary for harmonised application, coordination has not resolved differing practices under Article 45 and the measure is needed to prevent internal market fragmentation.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","These institutional duties do not automatically apply to construction contractors. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7e8f20a-1bc4-46da-8d70-000000000016

- inputSha256: `db606165c06f9e4b7d8ca47a78bd97ef6d4d4d12d67235ae8fb89513884d26ee`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-31a0e262fe9560541e725f8c (context), eu-construction-products-regulation-2024-3110/p-d76ec0fbaae0b642938ecfa3 (cited), eu-construction-products-regulation-2024-3110/p-df86c8be1c0617688f7b6363 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7e8f20a-1bc4-46da-8d70-000000000016","kind":"obligation","title":"CPR Article 71(1): harmonised interpretation information system","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d76ec0fbaae0b642938ecfa3","quote":"1. De Commissie zorgt voor het opzetten en onderhouden van een informatie- en communicatiesysteem voor de gestructureerde verzameling, verwerking en opslag van informatie over kwesties met betrekking tot de interpretatie of toepassing van de bij of op grond van deze verordening vastgestelde regels, teneinde de geharmoniseerde toepassing van die regels te waarborgen."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d76ec0fbaae0b642938ecfa3","quote":"Naast de Commissie en de lidstaten hebben markttoezichtautoriteiten, de uit hoofde van artikel 10, lid 3, van Verordening (EU) 2019/1020 aangewezen verbindingsbureaus, de uit hoofde van artikel 25, lid 1, van Verordening (EU) 2019/1020 aangewezen autoriteiten, de aanmeldende autoriteiten, vertegenwoordigers van de groep van aangemelde instanties en van de organisatie van TBI’s en productcontactpunten voor de bouw toegang tot het informatie- en communicatiesysteem."}],"actor":{"text":"Commission","evidenceIds":["e1","e2"]},"action":{"text":"Establish and maintain a structured information and communication system for questions of interpretation or application of CPR rules to support harmonised application; provide access to the listed institutional actors.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","These institutional duties do not automatically apply to construction contractors. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7e8f20a-1bc4-46da-8d70-000000000017

- inputSha256: `110935afe34b34cf8db41f87a677afd4c8f48dc61105a172d4c050bca662add7`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-31a0e262fe9560541e725f8c (context), eu-construction-products-regulation-2024-3110/p-d76ec0fbaae0b642938ecfa3 (cited), eu-construction-products-regulation-2024-3110/p-df86c8be1c0617688f7b6363 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7e8f20a-1bc4-46da-8d70-000000000017","kind":"reference","title":"CPR Article 71(2–3): issues submitted for harmonised interpretation","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d76ec0fbaae0b642938ecfa3","quote":"2. De in lid 1 genoemde instanties kunnen het informatie- en communicatiesysteem gebruiken om kwesties of problemen aan de orde te stellen in verband met de interpretatie of toepassing van de bij of op grond van deze verordening vastgestelde regels, met inbegrip van hun verband met andere bepalingen van het Unierecht."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d76ec0fbaae0b642938ecfa3","quote":"de toepassing of interpretatie door een andere instantie van de bij of op grond van deze verordening vastgestelde regels op een wijze die afwijkt van hun eigen praktijk;"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d76ec0fbaae0b642938ecfa3","quote":"situaties waarin de bij of op grond van deze verordening vastgestelde regels niet voorzien wanneer zij voor het eerst worden bekendgemaakt of waarnaar in het Publicatieblad van de Europese Unie wordt verwezen, met name, maar niet beperkt tot situaties die het gevolg zijn van de opkomst van nieuwe producten of bedrijfsmodellen;"},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d76ec0fbaae0b642938ecfa3","quote":"de vraag of de bij of op grond van deze verordening vastgestelde regels van toepassing zijn op een situatie waarop ook andere bepalingen van het Unierecht van toepassing zijn en de daaruit voortvloeiende vraag welke regels voorrang moeten krijgen."}],"actor":{"text":"Institutions listed in Article 71(1)","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"May raise interpretation or application issues through the system, including divergent practice, novel products or business models not anticipated by rules and overlapping Union legislation and priority questions.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","These institutional duties do not automatically apply to construction contractors. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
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

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-construction-products-regulation-2024-3110 p-990c75c5caaddb0227c6ac86 (context by lk-b7e8f20a-1bc4-46da-8d70-000000000013, lk-b7e8f20a-1bc4-46da-8d70-000000000014)

```text
7. Op verzoek van een fabrikant of aanbieder werken aangemelde instanties samen en delen zij alle relevante informatie met aangemelde instanties die zijn beoordelingen en verificaties overeenkomstig artikel 62 hebben erkend. De aangemelde instanties sluiten daartoe een overeenkomst.
```

### eu-construction-products-regulation-2024-3110 p-c60ecd783b06c421b2d23b81 (cited by lk-b7e8f20a-1bc4-46da-8d70-000000000013, lk-b7e8f20a-1bc4-46da-8d70-000000000014)

```text
Artikel 56
Informatieverplichtingen voor aangemelde instanties
1. Aangemelde instanties brengen de aanmeldende autoriteit op de hoogte van:
a)
elke weigering, beperking, schorsing of intrekking van certificaten, valideringsverslagen of testverslagen;
b)
alle omstandigheden die van invloed zijn op het toepassingsgebied en de voorwaarden voor hun aanmelding;
c)
elk verzoek om informatie over uitgevoerde beoordelings- of verificatieactiviteiten die zij van bevoegde nationale autoriteiten hebben ontvangen, en
d)
op verzoek, de binnen het toepassingsgebied van hun aanmelding uitgevoerde taken van derden overeenkomstig de beoordelings- en verificatiesystemen, en alle andere verrichte activiteiten, waaronder grensoverschrijdende activiteiten en uitbesteding.
2. Aangemelde instanties verstrekken de andere uit hoofde van deze verordening aangemelde instanties die soortgelijke taken van derden uitvoeren overeenkomstig de beoordelings- en verificatiesystemen en voor producten die onder dezelfde geharmoniseerde technische specificatie of hetzelfde Europese beoordelingsdocument vallen relevante informatie over negatieve resultaten van die beoordelingen en verificaties, waarin zij met name eventuele weigeringen, beperkingen, schorsingen of intrekkingen van certificaten, valideringsverslagen of testverslagen melden, en op verzoek, positieve resultaten van die beoordelingen.
Een aangemelde instantie deelt op verzoek van een andere aangemelde instantie, een bevoegde nationale autoriteit of de Commissie de verzoekende partij mee of de door haar afgegeven certificaten, valideringsverslagen of testverslagen geldig, beperkt, geschorst of ingetrokken zijn.
3. Indien de Commissie of een bevoegde nationale autoriteit van een lidstaat bij een op het grondgebied van een andere lidstaat gevestigde aangemelde instantie een verzoek indient in verband met een door die aangemelde instantie verrichte beoordeling, stuurt zij een kopie van dat verzoek aan de aanmeldende autoriteit van die andere lidstaat. De betrokken aangemelde instantie reageert onverwijld, en uiterlijk binnen 15 dagen, op het verzoek. De aanmeldende autoriteit zorgt ervoor dat dergelijke verzoeken door de aangemelde instantie worden opgelost, tenzij er een gegronde reden is om dat niet te doen.
4. Indien aangemelde instanties bewijs hebben of krijgen dat:
a)
een andere aangemelde instantie niet voldoet aan de eisen van artikel 46 of aan haar verplichtingen;
b)
een in de handel gebracht product niet voldoet aan deze verordening;
c)
```

### eu-construction-products-regulation-2024-3110 p-09bbbf93f95891f418095482 (context by lk-b7e8f20a-1bc4-46da-8d70-000000000013, lk-b7e8f20a-1bc4-46da-8d70-000000000014, lk-b7e8f20a-1bc4-46da-8d70-000000000015)

```text
een in de handel gebracht product door zijn fysieke toestand waarschijnlijk een ernstig risico met zich meebrengt,
waarschuwen zij, en delen zij dat bewijs naargelang het geval met, de desbetreffende markttoezichtautoriteit of aanmeldende autoriteit.
```

### eu-construction-products-regulation-2024-3110 p-2c18b6744b0292b32f9ba599 (cited by lk-b7e8f20a-1bc4-46da-8d70-000000000015)

```text
Artikel 57
Uitvoeringshandelingen betreffende de verplichtingen van aangemelde instanties
Indien dat noodzakelijk is om een geharmoniseerde toepassing van deze verordening te waarborgen en indien de coördinatiegroep van aanmeldende en aanwijzende autoriteiten niet in staat is geweest een geschil over hun uiteenlopende praktijken op te lossen overeenkomstig artikel 45, kan de Commissie, enkel voor zover dat nodig is om te voorkomen dat uiteenlopende praktijken de interne markt voor marktdeelnemers fragmenteren, uitvoeringshandelingen vaststellen met nadere gegevens over de wijze waarop de in de artikelen 55 en 56 vervatte verplichtingen van aangemelde instanties moeten worden nagekomen.
Die uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 90, lid 3, bedoelde onderzoeksprocedure.
```

### eu-construction-products-regulation-2024-3110 p-437ef7801a584915398cb9eb (context by lk-b7e8f20a-1bc4-46da-8d70-000000000015)

```text
Artikel 58
Coördinatie van aangemelde instanties
1. De Commissie zorgt ervoor dat tussen de uit hoofde van deze verordening aangemelde instanties passende coördinatie en samenwerking tot stand komt en dat die coördinatie en samenwerking in de vorm van een groep van aangemelde instanties naar behoren functioneren.
Aangemelde instanties nemen rechtstreeks of via aangewezen vertegenwoordigers deel aan de werkzaamheden van die groep. De aanmeldende autoriteiten zorgen ervoor dat de aangemelde instanties aan de werkzaamheden van die groep deelnemen.
2. Aangemelde instanties passen als algemene richtsnoeren alle relevante documenten toe die zijn voortgekomen uit de werkzaamheden van de in lid 1 bedoelde groep.
3. De coördinatie en samenwerking binnen de in lid 1 bedoelde groep is erop gericht de geharmoniseerde toepassing van deze verordening te waarborgen.
HOOFDSTUK VII
VEREENVOUDIGDE PROCEDURES
```

### eu-construction-products-regulation-2024-3110 p-31a0e262fe9560541e725f8c (context by lk-b7e8f20a-1bc4-46da-8d70-000000000016, lk-b7e8f20a-1bc4-46da-8d70-000000000017)

```text
Artikel 70
Verslaglegging en benchmarking
1. De markttoezichtautoriteiten voeren in het in artikel 34 van Verordening (EU) 2019/1020 bedoelde informatie- en communicatiesysteem informatie in over de aard en de ernst van sancties die in verband met non-conformiteit met deze verordening worden opgelegd.
2. De Commissie stelt om de vier jaar, uiterlijk op 30 juni, een verslag op op basis van de informatie die de markttoezichtautoriteiten hebben ingevoerd in het in artikel 34 van Verordening (EU) 2019/1020 bedoelde informatie- en communicatiesysteem. De eerste van die verslagen wordt uiterlijk op 9 januari 2030 bekendgemaakt.
Het verslag bevat:
a)
informatie over de aard van en het aantal controles die de markttoezichtautoriteiten tijdens de vier voorgaande kalenderjaren op grond van artikel 34, leden 4 en 5, van Verordening (EU) 2019/1020 hebben verricht;
b)
informatie over de geconstateerde mate van niet-naleving en over de aard en zwaarte van de sancties die voor de vier voorgaande kalenderjaren zijn opgelegd met betrekking tot producten die onder geharmoniseerde technische specificaties of een CE-markering op basis van een Europese technische beoordeling vallen;
c)
indicatieve benchmarks voor markttoezichtautoriteiten met betrekking tot de frequentie van de controles en de aard en de zwaarte van de opgelegde sancties.
3. De Commissie maakt het in lid 2 van dit artikel bedoelde verslag bekend in het in artikel 34 van Verordening (EU) 2019/1020 bedoelde informatie- en communicatiesysteem en maakt een samenvatting van het verslag openbaar.
HOOFDSTUK IX
INFORMATIE EN ADMINISTRATIEVE SAMENWERKING
```

### eu-construction-products-regulation-2024-3110 p-d76ec0fbaae0b642938ecfa3 (cited by lk-b7e8f20a-1bc4-46da-8d70-000000000016, lk-b7e8f20a-1bc4-46da-8d70-000000000017)

```text
Artikel 71
Informatiesystemen voor geharmoniseerde besluitvorming
1. De Commissie zorgt voor het opzetten en onderhouden van een informatie- en communicatiesysteem voor de gestructureerde verzameling, verwerking en opslag van informatie over kwesties met betrekking tot de interpretatie of toepassing van de bij of op grond van deze verordening vastgestelde regels, teneinde de geharmoniseerde toepassing van die regels te waarborgen.
Naast de Commissie en de lidstaten hebben markttoezichtautoriteiten, de uit hoofde van artikel 10, lid 3, van Verordening (EU) 2019/1020 aangewezen verbindingsbureaus, de uit hoofde van artikel 25, lid 1, van Verordening (EU) 2019/1020 aangewezen autoriteiten, de aanmeldende autoriteiten, vertegenwoordigers van de groep van aangemelde instanties en van de organisatie van TBI’s en productcontactpunten voor de bouw toegang tot het informatie- en communicatiesysteem.
2. De in lid 1 genoemde instanties kunnen het informatie- en communicatiesysteem gebruiken om kwesties of problemen aan de orde te stellen in verband met de interpretatie of toepassing van de bij of op grond van deze verordening vastgestelde regels, met inbegrip van hun verband met andere bepalingen van het Unierecht.
3. Voor de toepassing van lid 2 kunnen de in lid 1 genoemde instanties vragen of kwesties in verband met de volgende onderwerpen opwerpen:
a)
de toepassing of interpretatie door een andere instantie van de bij of op grond van deze verordening vastgestelde regels op een wijze die afwijkt van hun eigen praktijk;
b)
vragen of kwesties die via het informatie- en communicatiesysteem aan de orde worden gesteld in verband met de situatie waarmee zij worden geconfronteerd of met hun eigen praktijk;
c)
situaties waarin de bij of op grond van deze verordening vastgestelde regels niet voorzien wanneer zij voor het eerst worden bekendgemaakt of waarnaar in het Publicatieblad van de Europese Unie wordt verwezen, met name, maar niet beperkt tot situaties die het gevolg zijn van de opkomst van nieuwe producten of bedrijfsmodellen;
d)
de vraag of de bij of op grond van deze verordening vastgestelde regels van toepassing zijn op een situatie waarop ook andere bepalingen van het Unierecht van toepassing zijn en de daaruit voortvloeiende vraag welke regels voorrang moeten krijgen.
4. Wanneer de relevante instantie een vraag of kwestie opwerpt, voert zij in het informatie- en communicatiesysteem informatie in over:
a)
elk besluit dat met betrekking tot de aan de orde gestelde vraag of kwestie is genomen;
b)
de reden voor de gevolgde aanpak;
c)
```

### eu-construction-products-regulation-2024-3110 p-df86c8be1c0617688f7b6363 (context by lk-b7e8f20a-1bc4-46da-8d70-000000000016, lk-b7e8f20a-1bc4-46da-8d70-000000000017)

```text
elke andere aanpak die zij heeft vastgesteld en de reden daarvoor.
5. De lidstaten zetten een nationaal informatiesysteem of een nationale e-maildistributiedienst op om hun bevoegde nationale autoriteiten, de op hun grondgebied actieve marktdeelnemers, TBI’s en aangemelde instanties met vestigingsplaats op hun grondgebied en, op verzoek, ook andere TBI’s en aangemelde instanties, te informeren over alle aangelegenheden die van belang zijn voor de juiste interpretatie of toepassing van de bij of op grond van deze verordening vastgestelde regels. Daarbij houden zij rekening met de informatie die beschikbaar is in het in lid 1 bedoelde informatie- en communicatiesysteem.
6. Bevoegde nationale autoriteiten, TBI’s en aangemelde instanties die in de respectieve lidstaat gevestigd zijn, registreren zich in het systeem of voor de e-maildistributiedienst en nemen alle via die kanalen doorgegeven informatie in aanmerking. Marktdeelnemers kunnen zich registreren in het systeem of voor de e-maildistributiedienst. De lidstaten nemen passende maatregelen om het systeem of de e-maildistributiedienst onder de aandacht van de marktdeelnemers te brengen.
7. Het nationale informatiesysteem of de nationale e-maildistributiedienst kan klachten ontvangen van natuurlijke of rechtspersonen, met inbegrip van TBI’s en aangemelde instanties, over de ongelijke toepassing van de bij of op grond van deze verordening vastgestelde regels. Wanneer dat passend wordt geacht, zendt het centrale contactpunt die klachten door aan haar collega’s in de andere lidstaten en aan de Commissie.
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

