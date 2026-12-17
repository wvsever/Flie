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
  "seconds": 13.6,
  "detail": "run by the remote factory executor at 60c612fabdb90150ba0753dd4417eee0e5577a59"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.3,
  "detail": "run by the remote factory executor at 60c612fabdb90150ba0753dd4417eee0e5577a59"
 }
]
```

## lk-25c16e08-25c5-4941-b1e9-c5ace21dba22

- inputSha256: `d7f0371286f51ccd57ead8e14657a08b3bdca6ea439965932e829b4bbdc273d7`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-72d6e65c487b00ab20cc3034 (context), eu-construction-products-regulation-2024-3110/p-9c3f5c07c3631fd46730dc3a (cited), eu-construction-products-regulation-2024-3110/p-761befac01f46e52e49c70d0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-25c16e08-25c5-4941-b1e9-c5ace21dba22","kind":"exception","title":"CPR Article 62(1): recognition of another notified body's assessment","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-9c3f5c07c3631fd46730dc3a","quote":"1. Wanneer een aangemelde instantie een bepaald product moet beoordelen en verifiëren overeenkomstig bijlage IX, kan zij afzien van de beoordeling en de verificatie en de beoordeling en verificatie die door een andere aangemelde instantie voor dezelfde marktdeelnemer zijn uitgevoerd, erkennen indien aan elk van de volgende voorwaarden is voldaan:"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-9c3f5c07c3631fd46730dc3a","quote":"het product is correct beoordeeld en geverifieerd door de andere aangemelde instantie;"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-9c3f5c07c3631fd46730dc3a","quote":"de beoordeelde of geverifieerde marktdeelnemer stemt ermee in alle relevante gegevens en documenten te delen met de erkennende aangemelde instantie, en"},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-9c3f5c07c3631fd46730dc3a","quote":"de geldigheid van het certificaat is beperkt tot de geldigheid van het door de andere aangemelde instantie afgegeven certificaat."}],"actor":{"text":"Notified body","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"May recognise another notified body's assessment and verification for the same economic operator instead of repeating it.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Correct prior assessment and verification; operator consents to sharing all relevant information and documents; certificate validity limited to prior certificate validity.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-7822d125-6e8c-41d8-9ac7-d2c268faef12

- inputSha256: `68a91f5070cc1d8ee4097542473cf9a3372d845d6dcf3772df2126adfe43b547`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-72d6e65c487b00ab20cc3034 (context), eu-construction-products-regulation-2024-3110/p-9c3f5c07c3631fd46730dc3a (cited), eu-construction-products-regulation-2024-3110/p-761befac01f46e52e49c70d0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7822d125-6e8c-41d8-9ac7-d2c268faef12","kind":"exception","title":"CPR Article 62(2): recognition of component assessments","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-9c3f5c07c3631fd46730dc3a","quote":"2. Wanneer een aangemelde instantie een bepaald product moet beoordelen en verifiëren overeenkomstig bijlage IX, kan zij afzien van de beoordeling en verificatie van de onderdelen of materialen ervan en de resultaten van de beoordeling en verificatie door een andere aangemelde instantie erkennen, indien de aanbieder van die onderdelen of materialen het vereiste beoordelings- en verificatiesysteem daarop heeft toegepast en er tussen de fabrikant van het product en de aanbieder een overeenkomst bestaat die de vrije uitwisseling van alle informatie tussen hen en de aangemelde instanties waarborgt met het oog op de naleving van deze verordening."}],"actor":{"text":"Notified body","evidenceIds":["e1"]},"action":{"text":"May recognise another body's assessment and verification of parts or materials instead of repeating it.","evidenceIds":["e1"]},"conditions":[{"text":"Supplier applied required assessment and verification system; manufacturer-supplier agreement guarantees free information exchange with notified bodies for compliance.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-83ea9301-6750-4d51-8fab-55ce4064bf47

- inputSha256: `08d0af3862da829f212afa1efbfe3b88bf9468abfc0bb7d26d60e8bebd01fdd1`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-beeea5eba69581b7c5cfa682 (context), eu-construction-products-regulation-2024-3110/p-320a8505a42e5bb00e5bee08 (cited), eu-construction-products-regulation-2024-3110/p-2cec8bf166c51c191bf282e8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-83ea9301-6750-4d51-8fab-55ce4064bf47","kind":"deadline","title":"CPR Article 5(7): Commission standard assessment","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-320a8505a42e5bb00e5bee08","quote":"De Commissie voert de in de eerste alinea van dit lid bedoelde beoordeling uit en deelt haar redenen schriftelijk mee aan de betrokken Europese normalisatieorganisatie en aan de deskundigengroep voor het acquis bouwproductenverordening binnen zes maanden nadat de desbetreffende geharmoniseerde norm aan haar is toegezonden. Wanneer de Commissie van oordeel is dat een norm, of een deel daarvan, ontoereikend is, specificeert zij de tekortkomingen. Om de Commissie in staat te stellen binnen die termijn aan die verplichting te voldoen, brengen de Europese normalisatieorganisaties de Commissie regelmatig op de hoogte van de voortgang en de inhoud van het Europese normalisatieproduct overeenkomstig artikel 10, lid 5, van Verordening (EU) nr. 1025/2012."}],"actor":{"text":"Commission","evidenceIds":["e1"]},"action":{"text":"Assess the submitted harmonised standard and communicate reasons in writing to the relevant standardisation organisation and expert group.","evidenceIds":["e1"]},"timing":[{"text":"Within six months of receiving the harmonised standard.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-b9cbda1ceed651839f59458d4f602379. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b496190f-8aa1-4b21-9dcf-59cc7e707161

- inputSha256: `4a245faa888f5433aa2fca9a23bf85f34261639e36d632a046f90eba8377758d`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-2cec8bf166c51c191bf282e8 (context), eu-construction-products-regulation-2024-3110/p-7f85302855019e989fbd75df (cited), eu-construction-products-regulation-2024-3110/p-69d038df45ae24e2e17f6d23 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b496190f-8aa1-4b21-9dcf-59cc7e707161","kind":"exception","title":"CPR Article 6(1): alternative harmonised technical specifications","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7f85302855019e989fbd75df","quote":"1. Hoewel voorrang moet worden gegeven aan de opstelling van normen, kan de Commissie, in afwijking van artikel 5, leden 1 tot en met 4, van deze verordening en om tegemoet te komen aan de regelgevingsbehoeften van de lidstaten en de doelstellingen van artikel 114 VWEU na te streven, op grond van artikel 5 van deze verordening uitvoeringshandelingen vaststellen waarin essentiële kenmerken, de beoordelingsmethoden ervan en technische details worden vastgelegd voor een of meer productfamilies of voor een of meer productcategorieën binnen een familie."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7f85302855019e989fbd75df","quote":"het verzoek is niet aanvaard, of"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7f85302855019e989fbd75df","quote":"de geharmoniseerde norm waarop dat verzoek betrekking heeft, wordt niet geleverd binnen de overeenkomstig artikel 10, lid 1, van Verordening (EU) nr. 1025/2012 vastgestelde termijn en niet later dan drie jaar na aanvaarding van het normalisatieverzoek, of"},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7f85302855019e989fbd75df","quote":"de geharmoniseerde norm voldoet niet aan het verzoek; alsook"},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7f85302855019e989fbd75df","quote":"in de laatste vijf jaar is geen uitvoeringshandeling zoals bedoeld in artikel 5, lid 8, eerste alinea, vastgesteld die een geharmoniseerde norm verplicht stelt voor de essentiële kenmerken, de beoordelingsmethoden ervan en de technische details op grond van artikel 5, of in de laatste vijf jaar is een dergelijke uitvoeringshandeling vastgesteld, maar met beperkingen zoals bedoeld in artikel 5, lid 8, tweede alinea."}],"actor":{"text":"Commission","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"May adopt implementing acts specifying essential characteristics, methods and technical details as an alternative to standards, only if the stated prerequisites are met.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Standardisation request rejected, not delivered within prescribed time and no later than three years after acceptance, or not compliant; additionally no relevant unrestricted Article 5(8) act in the past five years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-b9cbda1ceed651839f59458d4f602379. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7e8f20a-1bc4-46da-8d70-000000000010

- inputSha256: `de3ad2d2226292d43cf0549bbbe1deddb2d6f40c35def2d16781f8dffe0acd3e`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-5e056fb39e98ca3829d79a62 (context), eu-construction-products-regulation-2024-3110/p-13e129c85e8d462809be1cb0 (cited), eu-construction-products-regulation-2024-3110/p-076969ec9b3c35fdda0bfead (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7e8f20a-1bc4-46da-8d70-000000000010","kind":"obligation","title":"CPR Article 50(1–2): notification application","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-13e129c85e8d462809be1cb0","quote":"1. Om te worden gemachtigd voor het uitvoeren van taken van derden binnen de beoordelings- en verificatiesystemen, dient een instantie een verzoek om aanmelding in bij de aanmeldende autoriteit van de lidstaat waar zij is gevestigd."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-13e129c85e8d462809be1cb0","quote":"2. Het verzoek gaat vergezeld van een beschrijving van de te verrichten activiteiten, van de beoordelings- en verificatieprocessen waarvoor de instantie verklaart bekwaam te zijn, een beschrijving van bekwaamheid zoals bedoeld in artikel 46, lid 6, punt b), alsook, in voorkomend geval, van een accreditatiecertificaat dat is afgegeven door een nationale accreditatie-instantie waarin wordt verklaard dat de instantie voldoet aan de eisen van artikel 46. Het accreditatiecertificaat heeft uitsluitend betrekking op de specifieke juridische instantie die om aanmelding verzoekt en is, behalve op de desbetreffende geharmoniseerde normen, gebaseerd op de specifieke eisen en taken zoals bepaald in deze verordening."}],"actor":{"text":"Conformity assessment body seeking notification","evidenceIds":["e1","e2"]},"action":{"text":"Apply to the notifying authority of the Member State of establishment, with activity and process descriptions, competence description and accreditation certificate where applicable; certificate must concern the specific legal entity.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","These institutional duties do not automatically apply to construction contractors. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7e8f20a-1bc4-46da-8d70-000000000011

- inputSha256: `6cb2dac3da264135908e9492df87b61de9174983eb4f922fc008f59b5c5049e5`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-5e056fb39e98ca3829d79a62 (context), eu-construction-products-regulation-2024-3110/p-13e129c85e8d462809be1cb0 (cited), eu-construction-products-regulation-2024-3110/p-076969ec9b3c35fdda0bfead (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7e8f20a-1bc4-46da-8d70-000000000011","kind":"obligation","title":"CPR Article 50(3): alternative evidence without accreditation","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-13e129c85e8d462809be1cb0","quote":"3. Indien de betrokken instantie geen accreditatiecertificaat kan verstrekken, verstrekt zij de aanmeldende autoriteit alle bewijsstukken die nodig zijn voor de verificatie en erkenning van en het regelmatig toezicht op haar conformiteit met de eisen van artikel 46."}],"actor":{"text":"Conformity assessment body seeking notification","evidenceIds":["e1"]},"action":{"text":"If unable to provide an accreditation certificate, submit all documentary evidence necessary for verification, recognition and regular monitoring of Article 46 conformity.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","These institutional duties do not automatically apply to construction contractors. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7e8f20a-1bc4-46da-8d70-000000000012

- inputSha256: `c4df1278241261e09f3ad87b916127e3f4242a1d63e98947157b011df6fedadb`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-990c75c5caaddb0227c6ac86 (context), eu-construction-products-regulation-2024-3110/p-c60ecd783b06c421b2d23b81 (cited), eu-construction-products-regulation-2024-3110/p-09bbbf93f95891f418095482 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7e8f20a-1bc4-46da-8d70-000000000012","kind":"obligation","title":"CPR Article 56(1): notifications to notifying authority","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-c60ecd783b06c421b2d23b81","quote":"elke weigering, beperking, schorsing of intrekking van certificaten, valideringsverslagen of testverslagen;"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-c60ecd783b06c421b2d23b81","quote":"alle omstandigheden die van invloed zijn op het toepassingsgebied en de voorwaarden voor hun aanmelding;"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-c60ecd783b06c421b2d23b81","quote":"elk verzoek om informatie over uitgevoerde beoordelings- of verificatieactiviteiten die zij van bevoegde nationale autoriteiten hebben ontvangen, en"},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-c60ecd783b06c421b2d23b81","quote":"op verzoek, de binnen het toepassingsgebied van hun aanmelding uitgevoerde taken van derden overeenkomstig de beoordelings- en verificatiesystemen, en alle andere verrichte activiteiten, waaronder grensoverschrijdende activiteiten en uitbesteding."}],"actor":{"text":"Notified body","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Report refusal, restriction, suspension or withdrawal of certificates, validation or test reports, changes affecting notification scope or conditions and information requests by competent national authorities; provide task and other activity details on request.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","These institutional duties do not automatically apply to construction contractors. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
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

## lk-b907ce5f-45bc-4e31-b8ce-000000000013

- inputSha256: `0c30876f386e2d34f8320c6001dc0737da1877bcae18f5a62fba34eca94a877a`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-320a8505a42e5bb00e5bee08 (context), eu-construction-products-regulation-2024-3110/p-2cec8bf166c51c191bf282e8 (cited), eu-construction-products-regulation-2024-3110/p-7f85302855019e989fbd75df (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b907ce5f-45bc-4e31-b8ce-000000000013","kind":"reference","title":"CPR Article 5(8): restricted mandatory standards","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-2cec8bf166c51c191bf282e8","quote":"Wanneer de Commissie een geharmoniseerde norm of een deel daarvan onbevredigend acht, kan zij een uitvoeringshandeling vaststellen waarbij die geharmoniseerde norm verplicht wordt gesteld met beperkingen."}],"actor":{"text":"Commission or relevant institutional actor","evidenceIds":["e1"]},"action":{"text":"The Commission may adopt an implementing act making an unsatisfactory harmonised standard mandatory with restrictions.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-b9cbda1ceed651839f59458d4f602379. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Institutional power or procedure, not a standalone contractor obligation. Verify implementing or delegated acts and product-family activation under Article 95."]}
```

## lk-b907ce5f-45bc-4e31-b8ce-000000000014

- inputSha256: `c26aec0e261de89f7c3910e39ae526400869a8bcf43fb7203d07adf0fd8c6f66`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-320a8505a42e5bb00e5bee08 (context), eu-construction-products-regulation-2024-3110/p-2cec8bf166c51c191bf282e8 (cited), eu-construction-products-regulation-2024-3110/p-7f85302855019e989fbd75df (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b907ce5f-45bc-4e31-b8ce-000000000014","kind":"reference","title":"CPR Article 5(9): formal objections","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-2cec8bf166c51c191bf282e8","quote":"9. Wanneer een lidstaat, het Europees Parlement of de Commissie, de laatste met de steun van de deskundigengroep voor het acquis bouwproductenverordening, van oordeel is dat een geharmoniseerde prestatienorm niet volledig voldoet aan de toepasselijke wettelijke eisen of de eisen waaraan moet worden voldaan met betrekking tot de essentiële kenmerken die moeten worden bestreken in het licht van de fundamentele eisen voor bouwwerken, is de procedure voor formele bezwaren tegen geharmoniseerde normen van artikel 11 van Verordening (EU) nr. 1025/2012 van toepassing."}],"actor":{"text":"Commission or relevant institutional actor","evidenceIds":["e1"]},"action":{"text":"Apply the formal objection procedure of Article 11 of Regulation 1025/2012 when a Member State, Parliament or Commission with expert-group support considers a harmonised performance standard not fully compliant with applicable legal or essential-characteristic requirements.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-b9cbda1ceed651839f59458d4f602379. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Institutional power or procedure, not a standalone contractor obligation. Verify implementing or delegated acts and product-family activation under Article 95."]}
```

## lk-b907ce5f-45bc-4e31-b8ce-000000000015

- inputSha256: `eeaaad6e660394c669ac95aa4792412436356b67a9e8f3b887fad476c61cdcf5`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-320a8505a42e5bb00e5bee08 (context), eu-construction-products-regulation-2024-3110/p-2cec8bf166c51c191bf282e8 (cited), eu-construction-products-regulation-2024-3110/p-7f85302855019e989fbd75df (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b907ce5f-45bc-4e31-b8ce-000000000015","kind":"reference","title":"CPR Article 5(10): horizontal essential characteristics","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-2cec8bf166c51c191bf282e8","quote":"10. De Commissie is bevoegd om overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen om bijlage X te wijzigen door aanvullende groepen essentiële kenmerken van horizontale aard toe te voegen."}],"actor":{"text":"Commission or relevant institutional actor","evidenceIds":["e1"]},"action":{"text":"The Commission may amend Annex X by delegated act to add further groups of horizontal essential characteristics.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-b9cbda1ceed651839f59458d4f602379. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Institutional power or procedure, not a standalone contractor obligation. Verify implementing or delegated acts and product-family activation under Article 95."]}
```

## lk-c0927e70-474e-4bb5-b8be-491757ef268f

- inputSha256: `7305184c857c704a93de9099080628cebd42fd8a6efe466aa6585672b1499ccf`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-4bb58ce0888079b5b737c8d2 (context), eu-construction-products-regulation-2024-3110/p-37b0cf6fc8ce2140bab2dd5e (cited), eu-construction-products-regulation-2024-3110/p-b850d9f0523de12e89b66034 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c0927e70-474e-4bb5-b8be-491757ef268f","kind":"deadline","title":"CPR Article 65(7): objection period for provisional measure","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-37b0cf6fc8ce2140bab2dd5e","quote":"7. Indien een lidstaat noch de Commissie, binnen twee maanden na de ontvangst van de in lid 4 bedoelde informatie, bezwaar maakt tegen een voorlopige maatregel van een lidstaat jegens het betrokken product, wordt die maatregel geacht gerechtvaardigd te zijn."}],"actor":{"text":"Member State or Commission","evidenceIds":["e1"]},"action":{"text":"A provisional Member State measure is deemed justified if neither another Member State nor the Commission objects within the specified period.","evidenceIds":["e1"]},"timing":[{"text":"Two months from receipt of information under Article 65(4).","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-e2b15a73-5321-4ad0-87f0-3040be45c64a

- inputSha256: `5b0d19c58cb6c2618ee40c29b9cc8277ada1d262847a1f97623b08e295d9d7da`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-beeea5eba69581b7c5cfa682 (context), eu-construction-products-regulation-2024-3110/p-320a8505a42e5bb00e5bee08 (cited), eu-construction-products-regulation-2024-3110/p-2cec8bf166c51c191bf282e8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e2b15a73-5321-4ad0-87f0-3040be45c64a","kind":"obligation","title":"CPR Article 5(2): used products in standardisation requests","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-320a8505a42e5bb00e5bee08","quote":"2. De Commissie verzoekt overeenkomstig artikel 10 van Verordening (EU) nr. 1025/2012 een of meer Europese normalisatieorganisaties om geharmoniseerde normen op te stellen waarin voor een of meer productfamilies of voor een of meer productcategorieën binnen een familie de essentiële kenmerken en de beoordelingsmethoden ervan worden vastgelegd. In het normalisatieverzoek worden de basisbeginselen en referentiepunten voor de vaststelling van die essentiële kenmerken en de beoordelingsmethoden ervan vastgesteld. In het normalisatieverzoek wordt uitdrukkelijk vermeld of het gebruikte producten omvat dan wel die van het toepassingsgebied van het verzoek uitsluit."}],"actor":{"text":"Commission","evidenceIds":["e1"]},"action":{"text":"Expressly state whether the standardisation request includes or excludes used products.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-b9cbda1ceed651839f59458d4f602379. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-construction-products-regulation-2024-3110 p-72d6e65c487b00ab20cc3034 (context by lk-25c16e08-25c5-4941-b1e9-c5ace21dba22, lk-7822d125-6e8c-41d8-9ac7-d2c268faef12)

```text
Artikel 61
Als maatwerk vervaardigde niet-seriematige producten
1. Als alternatief voor de vrijstelling in artikel 14, punt a), kan een fabrikant van een product dat voldoet aan de voorwaarden van artikel 14, punt a), de prestatiebeoordeling van het product vervangen door een specifiek deel in de in artikel 22, lid 3, bedoelde technische documentatie waaruit blijkt dat het product aan de toepasselijke eisen voldoet, waarbij de fabrikant gegevens verstrekt die gelijkwaardig zijn aan de gegevens die vereist zijn door deze verordening en de toepasselijke geharmoniseerde technische specificaties of het Europees beoordelingsdocument.
2. Indien het toepasselijke beoordelings- en verificatiesysteem een prestatiebeoordeling door een aangemelde instantie zoals bedoeld in bijlage IX omvat, beoordeelt en certificeert een aangemelde instantie of TBI, in plaats van de prestaties van het product te beoordelen zoals beschreven in bijlage IX, of de in lid 1 van dit artikel bedoelde verplichtingen correct zijn nagekomen.
```

### eu-construction-products-regulation-2024-3110 p-9c3f5c07c3631fd46730dc3a (cited by lk-25c16e08-25c5-4941-b1e9-c5ace21dba22, lk-7822d125-6e8c-41d8-9ac7-d2c268faef12)

```text
Artikel 62
Erkenning van de beoordeling en verificatie door een andere aangemelde instantie
1. Wanneer een aangemelde instantie een bepaald product moet beoordelen en verifiëren overeenkomstig bijlage IX, kan zij afzien van de beoordeling en de verificatie en de beoordeling en verificatie die door een andere aangemelde instantie voor dezelfde marktdeelnemer zijn uitgevoerd, erkennen indien aan elk van de volgende voorwaarden is voldaan:
a)
het product is correct beoordeeld en geverifieerd door de andere aangemelde instantie;
b)
de beoordeelde of geverifieerde marktdeelnemer stemt ermee in alle relevante gegevens en documenten te delen met de erkennende aangemelde instantie, en
c)
de geldigheid van het certificaat is beperkt tot de geldigheid van het door de andere aangemelde instantie afgegeven certificaat.
Dit lid is ook van toepassing op valideringsverslagen en op beoordelingen van de berekening van de ecologische duurzaamheid die zijn uitgevoerd in het kader van Verordening (EU) 2024/1781.
2. Wanneer een aangemelde instantie een bepaald product moet beoordelen en verifiëren overeenkomstig bijlage IX, kan zij afzien van de beoordeling en verificatie van de onderdelen of materialen ervan en de resultaten van de beoordeling en verificatie door een andere aangemelde instantie erkennen, indien de aanbieder van die onderdelen of materialen het vereiste beoordelings- en verificatiesysteem daarop heeft toegepast en er tussen de fabrikant van het product en de aanbieder een overeenkomst bestaat die de vrije uitwisseling van alle informatie tussen hen en de aangemelde instanties waarborgt met het oog op de naleving van deze verordening.
Dit lid is ook van toepassing op beoordelingen van berekeningen van de ecologische duurzaamheid die zijn uitgevoerd in het kader van Verordening (EU) 2024/1781.
HOOFDSTUK VIII
MARKTTOEZICHT- EN VRIJWARINGSPROCEDURES
```

### eu-construction-products-regulation-2024-3110 p-761befac01f46e52e49c70d0 (context by lk-25c16e08-25c5-4941-b1e9-c5ace21dba22, lk-7822d125-6e8c-41d8-9ac7-d2c268faef12)

```text
Artikel 63
Klachtenportaal
1. Onverminderd de verplichtingen van marktdeelnemers uit hoofde van deze verordening en de activiteiten van markttoezichtautoriteiten uit hoofde van Verordening (EU) 2019/1020, zet de Commissie een systeem op dat alle natuurlijke of rechtspersonen in staat stelt klachten of meldingen met betrekking tot mogelijke gevallen van non-conformiteit met deze verordening te delen.
2. Wanneer de Commissie een klacht of een melding op grond van duidelijk gedefinieerde criteria relevant en onderbouwd acht, geeft zij die klacht of melding zonder onnodige vertraging door aan het centrale contactpunt van de desbetreffende lidstaat voor een follow-up met de betrokken natuurlijke of rechtspersoon overeenkomstig artikel 11, lid 7, punt a), van Verordening (EU) 2019/1020.
```

### eu-construction-products-regulation-2024-3110 p-beeea5eba69581b7c5cfa682 (context by lk-83ea9301-6750-4d51-8fab-55ce4064bf47, lk-e2b15a73-5321-4ad0-87f0-3040be45c64a)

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

### eu-construction-products-regulation-2024-3110 p-320a8505a42e5bb00e5bee08 (cited by lk-83ea9301-6750-4d51-8fab-55ce4064bf47, lk-b907ce5f-45bc-4e31-b8ce-000000000013, lk-b907ce5f-45bc-4e31-b8ce-000000000014, lk-b907ce5f-45bc-4e31-b8ce-000000000015, lk-e2b15a73-5321-4ad0-87f0-3040be45c64a)

```text
Artikel 5
Geharmoniseerde normen tot vaststelling van essentiële kenmerken met betrekking tot prestaties
1. De methoden en criteria voor de beoordeling van de prestaties van een product met betrekking tot de essentiële kenmerken ervan worden vastgelegd in geharmoniseerde normen die verplicht worden gesteld door middel van de in lid 8 bedoelde uitvoeringshandelingen (“geharmoniseerde prestatienormen”). Geharmoniseerde prestatienormen voorzien indien passend en zonder de nauwkeurigheid, betrouwbaarheid en bestendigheid van de testresultaten in het gedrang te brengen, in methoden om de prestaties van de producten met betrekking tot hun essentiële kenmerken te beoordelen die minder belastend zijn dan tests.
2. De Commissie verzoekt overeenkomstig artikel 10 van Verordening (EU) nr. 1025/2012 een of meer Europese normalisatieorganisaties om geharmoniseerde normen op te stellen waarin voor een of meer productfamilies of voor een of meer productcategorieën binnen een familie de essentiële kenmerken en de beoordelingsmethoden ervan worden vastgelegd. In het normalisatieverzoek worden de basisbeginselen en referentiepunten voor de vaststelling van die essentiële kenmerken en de beoordelingsmethoden ervan vastgesteld. In het normalisatieverzoek wordt uitdrukkelijk vermeld of het gebruikte producten omvat dan wel die van het toepassingsgebied van het verzoek uitsluit.
3. In het kader van de in lid 2 van dit artikel bedoelde normalisatieverzoeken kan de Commissie de Europese normalisatieorganisaties ook verzoeken de technische details te verstrekken die nodig zijn voor de uitvoering van het beoordelings- en verificatiesysteem dat overeenkomstig de in artikel 10, lid 2, bedoelde gedelegeerde handelingen moet worden toegepast.
4. De in lid 2 bedoelde normalisatieverzoeken kunnen een verzoek omvatten om een of meer van de volgende elementen voor te stellen:
a)
vrijwillige of verplichte drempelniveaus met betrekking tot de essentiële kenmerken;
b)
prestatieklassen met betrekking tot de essentiële kenmerken;
c)
de essentiële kenmerken die altijd door de fabrikanten moeten worden opgegeven.
In die normalisatieverzoeken worden de basisbeginselen en referentiepunten voor de vaststelling van de gevraagde elementen vermeld.
5. Wanneer de Commissie bij haar normalisatieverzoek een verzoek om een voorstel overeenkomstig lid 4 van dit artikel heeft gevoegd, is zij bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen om deze verordening aan te vullen door voor de productfamilies of productcategorieën en voor de elementen waarop dat verzoek betrekking heeft, de in lid 4, eerste alinea, van dit artikel bedoelde elementen te bepalen.
Na raadpleging van de deskundigengroep voor het acquis bouwproductenverordening kan de Commissie van de voorstellen van de Europese normalisatieorganisatie afwijken.
De Commissie is bevoegd om, ongeacht een voorafgaand normalisatieverzoek, maar op advies van de deskundigengroep voor het acquis bouwproductenverordening, overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen om deze verordening aan te vullen door de in lid 4, eerste alinea, van dit artikel genoemde elementen te bepalen met betrekking tot een van de in bijlage X vermelde groepen essentiële kenmerken van horizontale aard.
6. Wanneer op grond van de aard of de technische kenmerken van een product blijkt dat tests onnodig of overbodig zijn, is de Commissie bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen om deze verordening aan te vullen door de voorwaarden vast te stellen waaronder een product geacht wordt aan een bepaald niveau of een bepaald drempelniveau te voldoen of in aanmerking te komen voor een prestatieklasse zonder tests of zonder verdere tests.
7. De Commissie beoordeelt of geharmoniseerde normen in overeenstemming zijn met de desbetreffende normalisatieverzoeken, met deze verordening en met ander Unierecht, met inbegrip van de algemene rechtsbeginselen. De Commissie kan beoordelen of geharmoniseerde normen voldoen aan andere geharmoniseerde normen in het kader van deze verordening of aan andere geharmoniseerde normen waarvan de referentienummers zijn bekendgemaakt in het Publicatieblad van de Europese Unie.
De Commissie voert de in de eerste alinea van dit lid bedoelde beoordeling uit en deelt haar redenen schriftelijk mee aan de betrokken Europese normalisatieorganisatie en aan de deskundigengroep voor het acquis bouwproductenverordening binnen zes maanden nadat de desbetreffende geharmoniseerde norm aan haar is toegezonden. Wanneer de Commissie van oordeel is dat een norm, of een deel daarvan, ontoereikend is, specificeert zij de tekortkomingen. Om de Commissie in staat te stellen binnen die termijn aan die verplichting te voldoen, brengen de Europese normalisatieorganisaties de Commissie regelmatig op de hoogte van de voortgang en de inhoud van het Europese normalisatieproduct overeenkomstig artikel 10, lid 5, van Verordening (EU) nr. 1025/2012.
8. Wanneer een geharmoniseerde norm in overeenstemming is met de toepasselijke wettelijke eisen en voldoet aan de eisen waaraan moet worden voldaan met betrekking tot de in het normalisatieverzoek vastgestelde basisbeginselen en referentiepunten, alsook met betrekking tot de essentiële kenmerken die moeten worden bestreken in het licht van de fundamentele eisen voor bouwwerken, stelt de Commissie onverwijld een uitvoeringshandeling vast waarbij die norm verplicht wordt gesteld. Een jaar na die vaststelling wordt de geharmoniseerde prestatienorm verplicht voor de toepassing van deze verordening, tenzij in de uitvoeringshandeling een latere toepassingsdatum is vastgesteld. Een latere toepassingsdatum wordt alleen vastgesteld in uitzonderlijke gevallen en het gebruik ervan wordt naar behoren met redenen omkleed. Een geharmoniseerde prestatienorm kan vrijwillig worden toegepast vanaf de datum van vaststelling van de uitvoeringshandeling.
```

### eu-construction-products-regulation-2024-3110 p-2cec8bf166c51c191bf282e8 (cited by lk-83ea9301-6750-4d51-8fab-55ce4064bf47, lk-b496190f-8aa1-4b21-9dcf-59cc7e707161, lk-b907ce5f-45bc-4e31-b8ce-000000000013, lk-b907ce5f-45bc-4e31-b8ce-000000000014, lk-b907ce5f-45bc-4e31-b8ce-000000000015, lk-e2b15a73-5321-4ad0-87f0-3040be45c64a)

```text
Wanneer de Commissie een geharmoniseerde norm of een deel daarvan onbevredigend acht, kan zij een uitvoeringshandeling vaststellen waarbij die geharmoniseerde norm verplicht wordt gesteld met beperkingen.
De in de eerste en tweede alinea bedoelde uitvoeringshandelingen worden vastgesteld volgens de in artikel 90, lid 2, bedoelde raadplegingsprocedure.
Indien het niet mogelijk is een geharmoniseerde norm met beperkingen verplicht te stellen, kan de Commissie een uitvoeringshandeling vaststellen overeenkomstig artikel 6.
9. Wanneer een lidstaat, het Europees Parlement of de Commissie, de laatste met de steun van de deskundigengroep voor het acquis bouwproductenverordening, van oordeel is dat een geharmoniseerde prestatienorm niet volledig voldoet aan de toepasselijke wettelijke eisen of de eisen waaraan moet worden voldaan met betrekking tot de essentiële kenmerken die moeten worden bestreken in het licht van de fundamentele eisen voor bouwwerken, is de procedure voor formele bezwaren tegen geharmoniseerde normen van artikel 11 van Verordening (EU) nr. 1025/2012 van toepassing.
10. De Commissie is bevoegd om overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen om bijlage X te wijzigen door aanvullende groepen essentiële kenmerken van horizontale aard toe te voegen.
```

### eu-construction-products-regulation-2024-3110 p-7f85302855019e989fbd75df (cited by lk-b496190f-8aa1-4b21-9dcf-59cc7e707161, lk-b907ce5f-45bc-4e31-b8ce-000000000013, lk-b907ce5f-45bc-4e31-b8ce-000000000014, lk-b907ce5f-45bc-4e31-b8ce-000000000015)

```text
Artikel 6
Andere geharmoniseerde technische specificaties waarin essentiële kenmerken zijn vastgelegd
1. Hoewel voorrang moet worden gegeven aan de opstelling van normen, kan de Commissie, in afwijking van artikel 5, leden 1 tot en met 4, van deze verordening en om tegemoet te komen aan de regelgevingsbehoeften van de lidstaten en de doelstellingen van artikel 114 VWEU na te streven, op grond van artikel 5 van deze verordening uitvoeringshandelingen vaststellen waarin essentiële kenmerken, de beoordelingsmethoden ervan en technische details worden vastgelegd voor een of meer productfamilies of voor een of meer productcategorieën binnen een familie.
Die uitvoeringshandelingen worden alleen vastgesteld indien aan de volgende voorwaarden is voldaan:
a)
de Commissie heeft op grond van artikel 5, lid 2, een of meer Europese normalisatieorganisaties verzocht een geharmoniseerde norm op te stellen en:
i)
het verzoek is niet aanvaard, of
ii)
de geharmoniseerde norm waarop dat verzoek betrekking heeft, wordt niet geleverd binnen de overeenkomstig artikel 10, lid 1, van Verordening (EU) nr. 1025/2012 vastgestelde termijn en niet later dan drie jaar na aanvaarding van het normalisatieverzoek, of
iii)
de geharmoniseerde norm voldoet niet aan het verzoek; alsook
b)
in de laatste vijf jaar is geen uitvoeringshandeling zoals bedoeld in artikel 5, lid 8, eerste alinea, vastgesteld die een geharmoniseerde norm verplicht stelt voor de essentiële kenmerken, de beoordelingsmethoden ervan en de technische details op grond van artikel 5, of in de laatste vijf jaar is een dergelijke uitvoeringshandeling vastgesteld, maar met beperkingen zoals bedoeld in artikel 5, lid 8, tweede alinea.
Die uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 90, lid 3, bedoelde onderzoeksprocedure.
2. Alvorens een in lid 1 van dit artikel bedoelde ontwerpuitvoeringshandeling op te stellen, stelt de Commissie het in artikel 22 van Verordening (EU) nr. 1025/2012 bedoelde comité ervan in kennis dat zij van oordeel is dat aan de voorwaarden van lid 1 van dit artikel is voldaan.
3. Bij het opstellen van de ontwerpuitvoeringshandeling houdt de Commissie rekening met de standpunten van de relevante instanties en van de deskundigengroep voor het acquis bouwproductenverordening en raadpleegt zij naar behoren alle relevante organisaties van belanghebbenden die financiering van de Unie ontvangen uit hoofde van Verordening (EU) nr. 1025/2012.
4. Wanneer een in lid 1 van dit artikel bedoelde uitvoeringshandeling betrekking heeft op dezelfde essentiële kenmerken of beoordelingsmethoden met betrekking tot een specifieke productfamilie of productcategorie als een geharmoniseerde norm waarvan een referentienummer is bekendgemaakt in het Publicatieblad van de Europese Unie of waarvoor een uitvoeringshandeling zoals bedoeld in artikel 5, lid 8, is vastgesteld, trekt de Commissie het referentienummer van die geharmoniseerde norm in het Publicatieblad van de Europese Unie in of trekt zij die uitvoeringshandeling in. Indien de in lid 1 van dit artikel bedoelde uitvoeringshandeling slechts gedeeltelijk betrekking heeft op de geharmoniseerde norm, handhaaft de Commissie de uitvoeringshandeling tot vaststelling van een geharmoniseerde norm waarvoor beperkingen gelden.
5. Wanneer een lidstaat of het Europees Parlement van oordeel is dat een overeenkomstig lid 1 vastgestelde uitvoeringshandeling niet volledig voldoet aan de eisen waaraan moet worden voldaan met betrekking tot de essentiële kenmerken die in het licht van de fundamentele eisen voor bouwwerken moeten worden bestreken, stelt die lidstaat of het Parlement de Commissie daarvan in kennis, met een gedetailleerde toelichting. De Commissie beoordeelt die gedetailleerde toelichting en kan de uitvoeringshandeling in kwestie indien nodig wijzigen.
6. De Commissie volgt de procedure van artikel 5 om te verzoeken om herziening of actualisering van de essentiële kenmerken of beoordelingsmethoden met betrekking tot dezelfde productfamilies of productcategorieën als die welke onder de in lid 1 van dit artikel bedoelde uitvoeringshandeling vallen. Wanneer de door de Europese normalisatieorganisatie geleverde geharmoniseerde norm geschikt is om overeenkomstig artikel 5, lid 8, te worden vastgesteld, trekt de Commissie de overeenkomstig lid 1 van dit artikel vastgestelde uitvoeringshandeling in, of de delen daarvan die betrekking hebben op dezelfde essentiële kenmerken of beoordelingsmethoden met betrekking tot dezelfde productfamilies of -categorieën als die waarop de geharmoniseerde norm betrekking heeft.
```

### eu-construction-products-regulation-2024-3110 p-69d038df45ae24e2e17f6d23 (context by lk-b496190f-8aa1-4b21-9dcf-59cc7e707161)

```text
Artikel 7
Productvereisten en geharmoniseerde normen die een vermoeden van conformiteit verlenen
1. Wanneer een productfamilie of een of meer productcategorieën binnen een productfamilie onder een geharmoniseerde prestatienorm of onder een uitvoeringshandeling zoals bedoeld in artikel 6, lid 1, vallen, is de Commissie bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen om deze verordening aan te vullen door overeenkomstig bijlage III productvereisten vast te stellen voor die productfamilie of -categorie, of delen daarvan.
2. Voordat zij in de handel worden gebracht voldoen producten die onder deze verordening vallen, aan de toepasselijke productvereisten.
3. De Commissie kan overeenkomstig artikel 10, lid 1, van Verordening (EU) nr. 1025/2012 een of meer Europese normalisatieorganisaties verzoeken om geharmoniseerde normen die het vermoeden van conformiteit verlenen (“vrijwillige geharmoniseerde normen”) op te stellen voor de productvereisten die bij de in lid 1 van dit artikel bedoelde gedelegeerde handelingen zijn vastgesteld.
4. Wanneer een Europese normalisatieorganisatie een vrijwillige geharmoniseerde norm waarom overeenkomstig lid 3 is verzocht, vaststelt en die aan de Commissie voorstelt met het oog op de bekendmaking van het referentienummer ervan in het Publicatieblad van de Europese Unie, beoordeelt de Commissie de vrijwillige geharmoniseerde norm overeenkomstig Verordening (EU) nr. 1025/2012.
5. Wanneer een vrijwillige geharmoniseerde norm in overeenstemming is met de toepasselijke wettelijke eisen en voldoet aan de eisen met betrekking tot de in het normalisatieverzoek vastgestelde productvereisten, maakt de Commissie onverwijld het referentienummer van die norm bekend in het Publicatieblad van de Europese Unie.
6. Wanneer het referentienummer van een vrijwillige geharmoniseerde norm niet in het Publicatieblad van de Europese Unie kan worden bekendgemaakt, kan de Commissie een dergelijk referentienummer met beperkingen bekendmaken. Wanneer het referentienummer van een vrijwillige geharmoniseerde norm niet in het Publicatieblad van de Europese Unie kan worden bekendgemaakt en niet als referentienummer met beperkingen kan worden bekendgemaakt, brengt de Commissie de kwestie onder de aandacht van het in artikel 22 van Verordening (EU) nr. 1025/2012 bedoelde comité en van de deskundigengroep voor het acquis bouwproductenverordening.
7. Een product waarvoor productvereisten gelden en dat voldoet aan vrijwillige geharmoniseerde normen of delen daarvan waarvan de referentienummers in het Publicatieblad van de Europese Unie zijn bekendgemaakt, wordt geacht in overeenstemming te zijn met de productvereisten voor zover die binnen het toepassingsgebied van die normen of delen daarvan vallen.
8. De Commissie is bevoegd gedelegeerde handelingen overeenkomstig artikel 89 vast te stellen tot wijziging van bijlage III teneinde die aan de technische vooruitgang aan te passen, nieuwe risico’s en milieuaspecten te bestrijken en te voldoen aan de in artikel 4 vastgestelde prioriteiten, op basis van de regelgevingsbehoeften van de lidstaten.
```

### eu-construction-products-regulation-2024-3110 p-5e056fb39e98ca3829d79a62 (context by lk-b7e8f20a-1bc4-46da-8d70-000000000010, lk-b7e8f20a-1bc4-46da-8d70-000000000011)

```text
Artikel 49
Gebruik van faciliteiten buiten het testlaboratorium van de aangemelde instantie
1. Indien dat om technische, economische of logistieke redenen in verband met de aard van het product of de testapparatuur verantwoord is, kunnen aangemelde instanties op verzoek van de fabrikant besluiten de in bijlage IX bedoelde tests voor de beoordelings- en verificatiesystemen 1+, 1 en 3 uit te voeren of onder hun toezicht te laten uitvoeren, hetzij in de productie-installaties met gebruikmaking van de testapparatuur van het interne laboratorium van de fabrikant, hetzij, met zijn voorafgaande toestemming, in een extern laboratorium met gebruikmaking van de testapparatuur van dat laboratorium.
Aangemelde instanties die die tests uitvoeren, worden specifiek aangewezen als bevoegd om buiten hun eigen testfaciliteiten te werken en voldoen in dat verband ook aan de voorschriften van artikel 46.
2. Alvorens de tests zoals bedoeld in lid 1 uit te voeren, gaan de aangemelde instanties na of aan de voorschriften van de testmethode is voldaan en beoordelen zij:
a)
of de testapparatuur een passend ijksysteem heeft en of de traceerbaarheid van de metingen gewaarborgd is, en
b)
of de kwaliteit van de testresultaten gewaarborgd is.
De aangemelde instanties zijn volledig verantwoordelijk voor de tests in hun geheel, met inbegrip van de nauwkeurigheid en traceerbaarheid van de ijking en metingen, en voor de betrouwbaarheid van de testresultaten.
```

### eu-construction-products-regulation-2024-3110 p-13e129c85e8d462809be1cb0 (cited by lk-b7e8f20a-1bc4-46da-8d70-000000000010, lk-b7e8f20a-1bc4-46da-8d70-000000000011)

```text
Artikel 50
Verzoek om aanmelding
1. Om te worden gemachtigd voor het uitvoeren van taken van derden binnen de beoordelings- en verificatiesystemen, dient een instantie een verzoek om aanmelding in bij de aanmeldende autoriteit van de lidstaat waar zij is gevestigd.
2. Het verzoek gaat vergezeld van een beschrijving van de te verrichten activiteiten, van de beoordelings- en verificatieprocessen waarvoor de instantie verklaart bekwaam te zijn, een beschrijving van bekwaamheid zoals bedoeld in artikel 46, lid 6, punt b), alsook, in voorkomend geval, van een accreditatiecertificaat dat is afgegeven door een nationale accreditatie-instantie waarin wordt verklaard dat de instantie voldoet aan de eisen van artikel 46. Het accreditatiecertificaat heeft uitsluitend betrekking op de specifieke juridische instantie die om aanmelding verzoekt en is, behalve op de desbetreffende geharmoniseerde normen, gebaseerd op de specifieke eisen en taken zoals bepaald in deze verordening.
3. Indien de betrokken instantie geen accreditatiecertificaat kan verstrekken, verstrekt zij de aanmeldende autoriteit alle bewijsstukken die nodig zijn voor de verificatie en erkenning van en het regelmatig toezicht op haar conformiteit met de eisen van artikel 46.
```

### eu-construction-products-regulation-2024-3110 p-076969ec9b3c35fdda0bfead (context by lk-b7e8f20a-1bc4-46da-8d70-000000000010, lk-b7e8f20a-1bc4-46da-8d70-000000000011)

```text
Artikel 51
Aanmeldingsprocedure
1. Aanmeldende autoriteiten mogen uitsluitend instanties aanmelden die voldoen aan de eisen van artikel 46.
2. Aanmeldende autoriteiten verrichten de aanmelding bij de Commissie en de andere lidstaten met gebruikmaking van het door de Commissie ontwikkelde en beheerde elektronische aanmeldingssysteem.
Voor de in bijlage X genoemde gevallen met betrekking tot groepen essentiële kenmerken waarvoor het passende elektronische instrument niet beschikbaar is, wordt bij wijze van uitzondering een aanmelding in een ander elektronisch formaat aanvaard.
3. De aanmelding bevat de volledige gegevens over de uit te voeren functies, een verwijzing naar de relevante geharmoniseerde technische specificatie of het relevante Europese beoordelingsdocument en, voor de toepassing van het in bijlage IX beschreven systeem, de essentiële kenmerken waarvoor de instantie bekwaam is en het desbetreffende attest van die bekwaamheid.
Verwijzing naar de relevante geharmoniseerde technische specificatie of het relevante Europese beoordelingsdocument is echter niet vereist in de in bijlage X beschreven gevallen betreffende groepen essentiële kenmerken.
4. Indien een aanmelding niet gebaseerd is op een accreditatiecertificaat zoals bedoeld in artikel 50, lid 2, verschaft de aanmeldende autoriteit de Commissie en de andere lidstaten alle bewijsstukken waaruit de bekwaamheid van de instantie blijkt, evenals de regeling die waarborgt dat die instantie regelmatig wordt gemonitord en zal blijven voldoen aan de eisen van artikel 46.
5. De betrokken instantie mag de activiteiten van een aangemelde instantie alleen verrichten als de Commissie of de andere lidstaten geen bezwaren hebben ingediend binnen twee weken na een aanmelding indien er een accreditatiecertificaat wordt gebruikt, of binnen twee maanden na een aanmelding zonder accreditatiecertificaat.
Alleen een dergelijke instantie wordt voor de toepassing van deze verordening als aangemelde instantie beschouwd.
6. Geldige aanmeldingen worden door de Commissie opgenomen in de in artikel 52, lid 2, bedoelde lijst van aangemelde instanties.
7. De Commissie en de andere lidstaten worden in kennis gesteld van alle ter zake dienende latere wijzigingen in de aanmelding.
```

### eu-construction-products-regulation-2024-3110 p-990c75c5caaddb0227c6ac86 (context by lk-b7e8f20a-1bc4-46da-8d70-000000000012, lk-b7e8f20a-1bc4-46da-8d70-000000000013, lk-b7e8f20a-1bc4-46da-8d70-000000000014)

```text
7. Op verzoek van een fabrikant of aanbieder werken aangemelde instanties samen en delen zij alle relevante informatie met aangemelde instanties die zijn beoordelingen en verificaties overeenkomstig artikel 62 hebben erkend. De aangemelde instanties sluiten daartoe een overeenkomst.
```

### eu-construction-products-regulation-2024-3110 p-c60ecd783b06c421b2d23b81 (cited by lk-b7e8f20a-1bc4-46da-8d70-000000000012, lk-b7e8f20a-1bc4-46da-8d70-000000000013, lk-b7e8f20a-1bc4-46da-8d70-000000000014)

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

### eu-construction-products-regulation-2024-3110 p-09bbbf93f95891f418095482 (context by lk-b7e8f20a-1bc4-46da-8d70-000000000012, lk-b7e8f20a-1bc4-46da-8d70-000000000013, lk-b7e8f20a-1bc4-46da-8d70-000000000014, lk-b7e8f20a-1bc4-46da-8d70-000000000015)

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

### eu-construction-products-regulation-2024-3110 p-4bb58ce0888079b5b737c8d2 (context by lk-c0927e70-474e-4bb5-b8be-491757ef268f)

```text
Artikel 64
Markttoezichtautoriteiten en centraal contactpunt
1. De lidstaten wijzen onder hun markttoezichtautoriteiten een of meer autoriteiten aan die beschikken over de specifieke kennis die nodig is om producten zowel technisch als juridisch te beoordelen.
2. De lidstaten wijzen een centraal contactpunt aan dat fungeert als contactpunt voor contacten met de Commissie en de centrale contactpunten van andere lidstaten die uit hoofde van deze verordening bevoegd zijn, met inbegrip van verzoeken op grond van de artikelen 22, 23 en 24 van Verordening (EU) 2019/1020.
3. De overeenkomstig lid 1 van dit artikel aangewezen markttoezichtautoriteiten beschikken over alle in artikel 14 van Verordening (EU) 2019/1020 genoemde bevoegdheden. Voor de toepassing van deze verordening gelden die bevoegdheden ook voor alle marktdeelnemers die onder deze verordening vallen.
4. Met het oog op markttoezicht, onderzoek en handhaving hebben de bevoegde markttoezichtautoriteiten de bevoegdheid om van andere autoriteiten of instanties relevante informatie op te vragen die zij in hun bezit hebben.
```

### eu-construction-products-regulation-2024-3110 p-37b0cf6fc8ce2140bab2dd5e (cited by lk-c0927e70-474e-4bb5-b8be-491757ef268f)

```text
Artikel 65
Procedures voor non-conformiteit
1. Indien een markttoezichtautoriteit van een lidstaat voldoende redenen heeft om aan te nemen dat bepaalde producten die onder een geharmoniseerde technische specificatie vallen of waarvoor een Europese technische beoordeling is verstrekt, niet conform zijn of de fabrikant ervan niet aan de eisen voldoet, voert zij een evaluatie uit van die producten en van de betrokken fabrikant in het licht van de in deze verordening vastgestelde respectieve eisen. De desbetreffende marktdeelnemers werken zo nodig samen met de markttoezichtautoriteiten.
Wanneer de markttoezichtautoriteit bij die evaluatie vaststelt dat de producten of de fabrikant ervan niet aan de eisen en verplichtingen van deze verordening voldoen, vereist zij onverwijld van de betrokken marktdeelnemer dat die passende en evenredige corrigerende maatregelen neemt om, zoals bepaald in artikel 16, lid 3, van Verordening (EU) 2019/1020, een einde te maken aan de non-conformiteit, of indien dat niet mogelijk is, de producten allemaal binnen een redelijke termijn, die evenredig is met de aard van de non-conformiteit, uit de handel te nemen of terug te roepen.
De markttoezichtautoriteit stelt de eventueel betrokken aangemelde instanties daarvan op de hoogte.
2. Indien de markttoezichtautoriteit van mening is dat de non-conformiteit niet tot het nationale grondgebied van de autoriteit beperkt is, brengt zij de Commissie en de andere lidstaten via het centrale contactpunt op de hoogte van de resultaten van de evaluatie en van de maatregelen die zij van de marktdeelnemer heeft verlangd.
3. De marktdeelnemer zorgt ervoor dat alle passende corrigerende maatregelen worden genomen met betrekking tot alle betrokken producten die de marktdeelnemer in de Unie op de markt heeft aangeboden.
4. Wanneer de betrokken marktdeelnemer niet binnen de in lid 1, tweede alinea, bedoelde termijn de in lid 1, tweede alinea, bedoelde corrigerende maatregelen neemt of indien de non-conformiteit aanhoudt, zorgt de markttoezichtautoriteit ervoor dat het desbetreffende product uit de handel wordt genomen of wordt teruggeroepen of dat het op de markt aanbieden ervan wordt verboden of beperkt.
De markttoezichtautoriteit stelt het publiek en, via het centrale contactpunt, de Commissie en de andere lidstaten onverwijld in kennis van die maatregelen.
5. De in de tweede alinea van lid 4 bedoelde informatie omvat alle beschikbare details, met name de gegevens die nodig zijn om de non-conforme producten te identificeren en om de oorsprong van die producten, de aard van de beweerde non-conformiteit en van het risico, en de aard en de duur van de nationale maatregelen vast te stellen, evenals de argumenten die door de desbetreffende marktdeelnemer worden aangevoerd. De markttoezichtautoriteiten vermelden met name of de non-conformiteit een van de volgende redenen heeft:
a)
de producten halen de aangegeven prestatie niet;
b)
de producten voldoen niet aan de productvereisten die zijn vastgesteld in de in artikel 7, lid 1, bedoelde gedelegeerde handelingen;
c)
de fabrikant komt zijn verplichtingen niet na;
d)
er zijn tekortkomingen in de geharmoniseerde technische specificaties, in een Europees beoordelingsdocument, in de vrijwillige geharmoniseerde normen voor productvereisten waarvan de referentienummers overeenkomstig artikel 7, lid 5 of lid 6, in het Publicatieblad van de Europese Unie zijn bekendgemaakt of in de gemeenschappelijke specificaties die zijn vastgesteld bij de in artikel 8, lid 1, bedoelde uitvoeringshandelingen.
6. De andere lidstaten dan die welke de procedure in gang heeft gezet, brengen de Commissie en de andere lidstaten onverwijld op de hoogte van door hen genomen maatregelen en van aanvullende informatie waarover zij beschikken in verband met de non-conformiteit van de producten, en van hun bezwaren indien zij het niet eens zijn met de aangemelde nationale maatregel.
7. Indien een lidstaat noch de Commissie, binnen twee maanden na de ontvangst van de in lid 4 bedoelde informatie, bezwaar maakt tegen een voorlopige maatregel van een lidstaat jegens het betrokken product, wordt die maatregel geacht gerechtvaardigd te zijn.
```

### eu-construction-products-regulation-2024-3110 p-b850d9f0523de12e89b66034 (context by lk-c0927e70-474e-4bb5-b8be-491757ef268f)

```text
8. De lidstaten zorgen ervoor dat ten aanzien van het betrokken product of de betrokken fabrikant onverwijld de passende beperkende maatregelen worden genomen, zoals het uit de handel nemen van de producten op hun markt.
```

