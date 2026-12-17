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
  "seconds": 12.8,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.2,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 }
]
```

## lk-05932c1c-8613-4804-8e13-cc34d542ea66

- inputSha256: `c9788fb99650b4e5cbf9cbdd235db28d344c3762fa628ff86cfd8f98bc6ad6de`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-a2bdc834de69ec79dfe63024 (context), eu-machinery-regulation-2023-1230/p-8727f79f63ad03e07d179eeb (cited), eu-machinery-regulation-2023-1230/p-e2ca9671e8e861776685af53 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-05932c1c-8613-4804-8e13-cc34d542ea66","kind":"obligation","title":"Independent third-party conformity assessment body","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8727f79f63ad03e07d179eeb","quote":"Een conformiteitsbeoordelingsinstantie is een derde partij die onafhankelijk is van de door haar beoordeelde organisaties of machines of verwante producten."}],"actor":{"text":"Conformity assessment body","evidenceIds":["e1"]},"action":{"text":"Be a third party independent of organisations or machinery or related products assessed.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-1656c40e-5b2b-4aa3-8256-fde8218b892a

- inputSha256: `79a32c7e3a6f4f0b11502c7dbe64bebd5f6b7602b75df70ed1af79d22cb5ac22`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-3e83bd70844cf17bdb683702 (context), eu-machinery-regulation-2023-1230/p-3248d79f6f4f2145d3f103c4 (cited), eu-machinery-regulation-2023-1230/p-5784f793e5a2863ad21b4ec6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1656c40e-5b2b-4aa3-8256-fde8218b892a","kind":"obligation","title":"Regulation: full quality assurance audit team and site visit","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-3248d79f6f4f2145d3f103c4","quote":"Het auditteam moet ervaring hebben met kwaliteitsmanagementsystemen; bovendien moet ten minste één lid van het team ervaring hebben met beoordelingen op het gebied van de betrokken machine of het verwante product en de betrokken technologie en op de hoogte zijn van de essentiële gezondheids- en veiligheidseisen in bijlage III. De audit moet een inspectiebezoek aan de fabrikant omvatten. Het auditteam moet de in punt 3.1, b), bedoelde technische documentatie evalueren om te controleren of de fabrikant zich bewust is van de toepasselijke essentiële gezondheids- en veiligheidseisen in bijlage III en het vereiste onderzoek kan verrichten om te waarborgen dat de machine of het verwante product aan die eisen voldoet."}],"actor":{"text":"Notified body auditing a manufacturer's quality system","evidenceIds":["e1"]},"action":{"text":"Use an experienced quality-management audit team including at least one member with relevant machinery and technology assessment experience and knowledge of Annex III, conduct a manufacturer inspection visit and evaluate technical documentation.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-404980b2-0c3f-4eeb-a680-8ac2471f3925

- inputSha256: `28a6b6bdc6bc9002de01f40bc246dfa7ad5efee38b06aa3b3327320f2804e4ab`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-3248d79f6f4f2145d3f103c4 (context), eu-machinery-regulation-2023-1230/p-5784f793e5a2863ad21b4ec6 (cited), eu-machinery-regulation-2023-1230/p-2fea25b6d33a34e80a7239de (context)

```json
{"schemaVersion":"1.1.0","id":"lk-404980b2-0c3f-4eeb-a680-8ac2471f3925","kind":"obligation","title":"Periodic quality assurance surveillance audits","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-5784f793e5a2863ad21b4ec6","quote":"4.3. De aangemelde instantie moet periodieke audits verrichten om te controleren of de fabrikant het kwaliteitssysteem onderhoudt en toepast, en de fabrikant een auditverslag verstrekken."}],"actor":{"text":"Notified body supervising an approved quality system","evidenceIds":["e1"]},"action":{"text":"Carry out periodic audits to check the manufacturer maintains and applies its quality system and provide an audit report.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-531219c4-ec45-4dd3-8ef2-66eb9de34a85

- inputSha256: `0934765ceb0acda27175f56a64aacc8c67bc4c09411768fadd67fd6060114ba5`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-399e6c6ef5accefd2a2a9def (context), eu-machinery-regulation-2023-1230/p-9f2afd28412b0dcad3c3f6d7 (cited), eu-machinery-regulation-2023-1230/p-77bddf82d72443804e719841 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-531219c4-ec45-4dd3-8ef2-66eb9de34a85","kind":"obligation","title":"Regulation: unit verification test certificate and identification number","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-9f2afd28412b0dcad3c3f6d7","quote":"De aangemelde instantie moet een certificaat afgeven voor de verrichte onderzoeken en tests en haar identificatienummer aanbrengen op de goedgekeurde machine of het verwante product, of dit onder haar verantwoordelijkheid laten aanbrengen."}],"actor":{"text":"Notified body performing unit verification","evidenceIds":["e1"]},"action":{"text":"Issue certificate for examinations and tests and affix or arrange affixing its identification number under its responsibility to approved machinery or related product.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-5c8abf8d-863c-4368-8525-c86d6c281348

- inputSha256: `d1e4fb71945e3a45511f7a74eb03a85e9fb0adf19d05e7e2a80c01d038af3388`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-974808e79cb20f74b05ec169 (context), eu-machinery-regulation-2023-1230/p-24c709e37d5afc75239b913d (cited), eu-machinery-regulation-2023-1230/p-edb65e5d714e93ece1711b83 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5c8abf8d-863c-4368-8525-c86d6c281348","kind":"obligation","title":"Regulation: notified body type-examination certificate","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-24c709e37d5afc75239b913d","quote":"Indien het type voldoet aan de toepasselijke essentiële gezondheids- en veiligheidseisen, moet de aangemelde instantie de fabrikant een certificaat van EU-typeonderzoek verstrekken."}],"actor":{"text":"Notified body performing EU type-examination.","evidenceIds":["e1"]},"action":{"text":"Issue the manufacturer an EU type-examination certificate if the type complies with applicable essential health and safety requirements.","evidenceIds":["e1"]},"conditions":[{"text":"Type meets applicable essential requirements.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-73564e7b-f92d-42e6-9576-7c09da20c9af

- inputSha256: `b5c08122461ad5db0c8f15478d683b41416c0c2111576325d87760c7b0e52801`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-3e83bd70844cf17bdb683702 (context), eu-machinery-regulation-2023-1230/p-3248d79f6f4f2145d3f103c4 (cited), eu-machinery-regulation-2023-1230/p-5784f793e5a2863ad21b4ec6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-73564e7b-f92d-42e6-9576-7c09da20c9af","kind":"obligation","title":"Regulation: notified body quality system assessment","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-3248d79f6f4f2145d3f103c4","quote":"De aangemelde instantie moet het kwaliteitssysteem beoordelen om te controleren of het aan de in punt 3.2 bedoelde eisen voldoet."}],"actor":{"text":"Notified body performing full quality assurance assessment","evidenceIds":["e1"]},"action":{"text":"Assess the quality system to verify the requirements of point 3.2.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-8744bfda-e35e-4578-9d98-6cc70b329d16

- inputSha256: `d5a7b49d8fa941807625dfd959d754302963c150cb029049de0cc7f7b18d8be3`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-529d093cccd36d8a37c57766 (context), eu-machinery-regulation-2023-1230/p-d03b2cb9b6240245afca1b68 (cited), eu-machinery-regulation-2023-1230/p-43ece8a955e70d8bbc5e3243 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8744bfda-e35e-4578-9d98-6cc70b329d16","kind":"obligation","title":"Notification application supporting documents","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-d03b2cb9b6240245afca1b68","quote":"Het verzoek om aanmelding gaat vergezeld van een beschrijving van de conformiteitsbeoordelingsactiviteiten, van de in de bijlagen VII, IX en X beschreven conformiteitsbeoordelingsprocedures en van de soorten of categorieën machines of verwante producten waarvoor de conformiteitsbeoordelingsinstantie verklaart bevoegd te zijn, alsook in voorkomend geval van een accreditatiecertificaat dat is afgegeven door een nationale accreditatie-instantie waarin wordt verklaard dat de conformiteitsbeoordelingsinstantie voldoet aan de eisen van artikel 30."}],"actor":{"text":"Conformity assessment body applying for notification","evidenceIds":["e1"]},"action":{"text":"Attach descriptions of assessment activities, Annex VII IX X procedures and product types or categories for which competence is claimed, and where applicable a national accreditation certificate attesting Article 30 compliance.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-a5d208cb-058f-462f-8db5-15e14d64a051

- inputSha256: `75231c0fab676c56b5015adfbd25e43777e292444d3c4c6511e85bd2bbd6c2b2`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-974808e79cb20f74b05ec169 (context), eu-machinery-regulation-2023-1230/p-24c709e37d5afc75239b913d (cited), eu-machinery-regulation-2023-1230/p-edb65e5d714e93ece1711b83 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a5d208cb-058f-462f-8db5-15e14d64a051","kind":"obligation","title":"EU type-examination report confidentiality","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-24c709e37d5afc75239b913d","quote":"De aangemelde instantie moet een evaluatieverslag opstellen over de overeenkomstig punt 4 verrichte activiteiten en de resultaten daarvan. Onverminderd haar verplichtingen jegens de aanmeldende autoriteiten, mag de aangemelde instantie de inhoud van dat verslag uitsluitend met instemming van de fabrikant geheel of gedeeltelijk openbaar maken."}],"actor":{"text":"Notified body carrying out EU type-examination","evidenceIds":["e1"]},"action":{"text":"Prepare an evaluation report of point 4 activities and results; disclose its contents wholly or partly only with manufacturer consent, without prejudice to obligations toward notifying authorities.","evidenceIds":["e1"]},"conditions":[{"text":"Disclosure of evaluation report contents.","evidenceIds":["e1"]}],"exceptions":[{"text":"Obligations toward notifying authorities remain unaffected.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-f01c3c4d-6d3f-4e8d-a3b7-96058ee01897

- inputSha256: `1c4fef6a786488c2aa7b9c82fff7ea6ef7c6d0605f994c496854f287bb143d59`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-3248d79f6f4f2145d3f103c4 (context), eu-machinery-regulation-2023-1230/p-5784f793e5a2863ad21b4ec6 (cited), eu-machinery-regulation-2023-1230/p-2fea25b6d33a34e80a7239de (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f01c3c4d-6d3f-4e8d-a3b7-96058ee01897","kind":"obligation","title":"Regulation: unannounced quality assurance visits and reports","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-5784f793e5a2863ad21b4ec6","quote":"4.4. De aangemelde instantie kan bovendien onaangekondigde bezoeken aan de fabrikant brengen. Bij die bezoeken kan de aangemelde instantie zo nodig producttests verrichten of laten verrichten om te controleren of het kwaliteitssysteem goed functioneert. Zij moet de fabrikant een verslag van het bezoek en, indien tests zijn verricht, een testverslag verstrekken."}],"actor":{"text":"Notified body under module H","evidenceIds":["e1"]},"action":{"text":"Notified body may conduct unannounced visits and where necessary perform or arrange product tests to verify proper functioning of the quality system; supply visit report and test report if tests performed.","evidenceIds":["e1"]},"conditions":[{"text":"Visits optional; product testing where needed; test report if tests performed.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-f07fdf42-8d18-4391-8484-1dac982d75bb

- inputSha256: `0d9347bc9185ac77079b9c3078acd9b47fcb9553d3c3a0f294976eb93fb8f36d`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-e2ca9671e8e861776685af53 (context), eu-machinery-regulation-2023-1230/p-00059e211898de175bb12c16 (cited), eu-machinery-regulation-2023-1230/p-b343949377466af8eec7d245 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f07fdf42-8d18-4391-8484-1dac982d75bb","kind":"obligation","title":"Conformity assessment body liability insurance","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-00059e211898de175bb12c16","quote":"Een conformiteitsbeoordelingsinstantie sluit een aansprakelijkheidsverzekering af, tenzij de wettelijke aansprakelijkheid op basis van het nationale recht door de lidstaat wordt gedekt of de lidstaat zelf rechtstreeks verantwoordelijk is voor de conformiteitsbeoordeling."}],"actor":{"text":"Conformity assessment body","evidenceIds":["e1"]},"action":{"text":"Take out liability insurance unless legal liability is covered by the Member State under national law or the Member State is directly responsible for conformity assessment.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-regulation-2023-1230 p-a2bdc834de69ec79dfe63024 (context by lk-05932c1c-8613-4804-8e13-cc34d542ea66)

```text
Artikel 29
Informatieverplichting voor aanmeldende autoriteiten
De lidstaten brengen de Commissie op de hoogte van hun procedures voor de beoordeling en aanmelding van conformiteitsbeoordelingsinstanties en voor het toezicht op de aangemelde instanties, alsook van alle wijzigingen daarvan.
De Commissie maakt die informatie openbaar.
```

### eu-machinery-regulation-2023-1230 p-8727f79f63ad03e07d179eeb (cited by lk-05932c1c-8613-4804-8e13-cc34d542ea66)

```text
Artikel 30
Eisen voor aangemelde instanties
1.
Om te kunnen worden aangemeld, moeten conformiteitsbeoordelingsinstanties voldoen aan de eisen van de leden 2 tot en met 11.
2.
Een conformiteitsbeoordelingsinstantie is opgericht naar het nationale recht van een lidstaat en heeft rechtspersoonlijkheid.
3.
Een conformiteitsbeoordelingsinstantie is een derde partij die onafhankelijk is van de door haar beoordeelde organisaties of machines of verwante producten.
Een instantie die lid is van een organisatie van ondernemers of van een vakorganisatie die ondernemingen vertegenwoordigt die betrokken zijn bij het ontwerp, het vervaardigen, de levering, de montage, het gebruik of het onderhoud van de door haar beoordeelde machines of verwante producten, kan als een dergelijke conformiteitsbeoordelingsinstantie worden beschouwd, mits haar onafhankelijkheid en de afwezigheid van belangenconflicten worden aangetoond.
4.
Een conformiteitsbeoordelingsinstantie, haar hoogste leidinggevenden en het personeel dat de conformiteitsbeoordelingstaken verricht, zijn niet de ontwerper, fabrikant, leverancier, importeur, distributeur, installateur, koper, eigenaar, gebruiker of uitvoerder van onderhoud van door hen beoordeelde machines of verwante producten, vervullen geen van deze rollen met betrekking tot niet voltooide machines die in het beoordeelde product zijn ingebouwd, en zijn evenmin de vertegenwoordiger van een van deze partijen. Dit vormt echter geen beletsel voor het gebruik van beoordeelde machines of verwante producten die nodig zijn voor de activiteiten van de conformiteitsbeoordelingsinstantie, noch voor het gebruik van de machines of verwante producten voor persoonlijke doeleinden.
Een conformiteitsbeoordelingsinstantie, haar hoogste leidinggevenden en het personeel dat de conformiteitsbeoordelingstaken verricht, zijn niet rechtstreeks of als vertegenwoordiger van de betrokken partijen betrokken bij het ontwerpen, invoeren, distribueren, vervaardigen, verhandelen, installeren, gebruiken of onderhouden van de machines of verwante producten. Zij voeren geen activiteiten uit die hun onafhankelijk oordeel of hun integriteit met betrekking tot de conformiteitsbeoordelingsactiviteiten waarvoor zij zijn aangemeld in het gedrang kunnen brengen. Dit geldt met name voor adviesdiensten.
Een conformiteitsbeoordelingsinstantie zorgt ervoor dat de activiteiten van haar dochterondernemingen of onderaannemers geen afbreuk doen aan de vertrouwelijkheid, objectiviteit of onpartijdigheid van haar conformiteitsbeoordelingsactiviteiten.
5.
Een conformiteitsbeoordelingsinstantie en haar personeel voeren de conformiteitsbeoordelingsactiviteiten uit met de grootste mate van beroepsintegriteit en met de vereiste technische bekwaamheid op het specifieke gebied en zij zijn vrij van elke druk en beïnvloeding, met name van financiële aard, die hun oordeel of de resultaten van hun conformiteitsbeoordelingsactiviteiten kunnen beïnvloeden, met name van personen of groepen van personen die belang hebben bij de resultaten van die activiteiten.
6.
Een conformiteitsbeoordelingsinstantie is in staat alle conformiteitsbeoordelingstaken te verrichten die in de bijlagen VII, IX en X aan haar zijn toegewezen en waarvoor zij is aangemeld, ongeacht of deze taken door de conformiteitsbeoordelingsinstantie zelf of namens haar en onder haar verantwoordelijkheid worden verricht.
Een conformiteitsbeoordelingsinstantie beschikt te allen tijde, voor elke conformiteitsbeoordelingsprocedure en voor elk soort machines of verwante producten waarvoor zij is aangemeld, over:
a)
voldoende personeel met technische kennis en voldoende relevante ervaring om de conformiteitsbeoordelingstaken uit te voeren;
```

### eu-machinery-regulation-2023-1230 p-e2ca9671e8e861776685af53 (context by lk-05932c1c-8613-4804-8e13-cc34d542ea66, lk-f07fdf42-8d18-4391-8484-1dac982d75bb)

```text
b)
de nodige beschrijvingen van de procedures voor de uitvoering van de conformiteitsbeoordeling, waarbij de transparantie en de mogelijkheid tot reproductie van deze procedures worden gewaarborgd;
c)
een passend beleid en geschikte procedures om een onderscheid te maken tussen taken die zij als aangemelde instantie verricht en andere activiteiten;
d)
de nodige procedures om bij de uitoefening van haar conformiteitsbeoordelingsactiviteiten naar behoren rekening te houden met de omvang van een onderneming, de sector waarin deze actief is, haar structuur, de relatieve complexiteit van de desbetreffende technologie van de machines of verwante producten en het massa- of seriële karakter van het productieproces.
Een conformiteitsbeoordelingsinstantie beschikt over de middelen die nodig zijn om de technische en administratieve taken in verband met de conformiteitsbeoordelingsactiviteiten op passende wijze uit te voeren en heeft toegang tot alle vereiste apparatuur en faciliteiten.
7.
Het voor de uitvoering van de conformiteitsbeoordelingstaken verantwoordelijke personeel beschikt over:
a)
een gedegen technische en beroepsopleiding die alle conformiteitsbeoordelingsactiviteiten omvat waarvoor de conformiteitsbeoordelingsinstantie is aangemeld;
b)
voldoende kennis van de eisen inzake de beoordelingen die het verricht en voldoende bevoegdheden om deze beoordelingen uit te voeren;
c)
voldoende kennis van en inzicht in de essentiële gezondheids- en veiligheidseisen van bijlage III, de toepasselijke geharmoniseerde normen en gemeenschappelijke specificaties als bedoeld in artikel 20, en de relevante bepalingen van de harmonisatiewetgeving van de Unie en de nationale wetgeving;
d)
de bekwaamheid om certificaten, dossiers en rapporten op te stellen die aantonen dat de conformiteitsbeoordelingen zijn verricht.
8.
De onpartijdigheid van een conformiteitsbeoordelingsinstantie, haar hoogste leidinggevenden en het personeel dat de conformiteitsbeoordelingstaken verricht, wordt gewaarborgd.
De beloning van de hoogste leidinggevenden en het personeel dat de conformiteitsbeoordelingstaken verricht, hangt niet af van het aantal uitgevoerde conformiteitsbeoordelingen of van de resultaten daarvan.
```

### eu-machinery-regulation-2023-1230 p-3e83bd70844cf17bdb683702 (context by lk-1656c40e-5b2b-4aa3-8256-fde8218b892a, lk-73564e7b-f92d-42e6-9576-7c09da20c9af)

```text
1.
Met “conformiteit op basis van volledige kwaliteitsborging” wordt de conformiteitsbeoordelingsprocedure bedoeld waarbij de fabrikant de verplichtingen in de punten 2 en 5 nakomt en op geheel eigen verantwoording garandeert en verklaart dat de betrokken machine of het verwante product aan de toepasselijke eisen van deze verordening voldoet.
2.
Fabricage
De fabrikant moet op het ontwerp, het vervaardigen, de eindproductcontrole en de test van de betrokken machine of het verwante product een goedgekeurd kwaliteitssysteem als bedoeld in punt 3 toepassen, waarop overeenkomstig punt 4 toezicht wordt uitgeoefend.
3.
Kwaliteitssysteem
3.1. De fabrikant moet voor de betrokken machine of het verwante product bij een aangemelde instantie van zijn of haar keuze een aanvraag tot beoordeling van zijn of haar kwaliteitssysteem indienen.
De aanvraag moet het volgende omvatten:
a)
naam en adres van de fabrikant en, indien de aanvraag door de gemachtigde van de fabrikant wordt ingediend, naam en adres van de gemachtigde;
b)
de technische documentatie als omschreven in bijlage IV, deel A, punten a) tot en met g), i) tot en met k), m) en o), voor één model van elke categorie te vervaardigen machines of verwante producten.
c)
de documentatie over het kwaliteitssysteem; en
d)
een schriftelijke verklaring dat er geen gelijkluidende aanvraag bij een andere aangemelde instantie is ingediend.
3.2. Het kwaliteitssysteem moet waarborgen dat de machines of verwante producten in overeenstemming zijn met de toepasselijke eisen van deze verordening.
Alle door de fabrikant vastgestelde gegevens, eisen en bepalingen moeten systematisch en geordend worden gebundeld in een document met schriftelijk vastgelegde beleidsmaatregelen, procedures en instructies. Aan de hand van deze documentatie van het kwaliteitssysteem moeten de kwaliteitsprogramma’s, -plannen, -handboeken en -dossiers eenduidig kunnen worden geïnterpreteerd.
De documentatie moet met name een behoorlijke beschrijving bevatten van:
```

### eu-machinery-regulation-2023-1230 p-3248d79f6f4f2145d3f103c4 (cited by lk-1656c40e-5b2b-4aa3-8256-fde8218b892a, lk-404980b2-0c3f-4eeb-a680-8ac2471f3925, lk-73564e7b-f92d-42e6-9576-7c09da20c9af, lk-f01c3c4d-6d3f-4e8d-a3b7-96058ee01897)

```text
a)
de kwaliteitsdoelstellingen, het organisatieschema en de verantwoordelijkheden en bevoegdheden van de bedrijfsleiding met betrekking tot ontwerp- en productkwaliteit;
b)
de specificaties van het technisch ontwerp, met inbegrip van normen, die worden toegepast en, indien de relevante geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties niet volledig worden toegepast, de middelen, inclusief andere technische specificaties waarmee wordt gewaarborgd dat aan de essentiële gezondheids- en veiligheidseisen van deze verordening die op de machine of het verwante product van toepassing zijn, wordt voldaan;
c)
de controle- en keuringstechnieken voor het ontwerp, de procedés en systematische maatregelen die zullen worden toegepast bij het ontwerpen van de machine of het verwante product;
d)
de daarbij gebruikte fabricage-, kwaliteitsbeheersings- en kwaliteitsborgingstechnieken en -procedés, alsmede de in dat verband systematisch toe te passen maatregelen;
e)
de onderzoeken en tests die vóór, tijdens en na het vervaardigen worden verricht en de frequentie waarmee dat zal gebeuren;
f)
de kwaliteitsdossiers, zoals inspectieverslagen, test- en ijkgegevens, rapporten betreffende de kwalificatie van het betrokken personeel enz.;
g)
de middelen om toezicht te houden op het bereiken van de vereiste ontwerp- en productkwaliteit en de doeltreffende werking van het kwaliteitssysteem.
3.3. De aangemelde instantie moet het kwaliteitssysteem beoordelen om te controleren of het aan de in punt 3.2 bedoelde eisen voldoet.
Zij moet veronderstellen dat aan deze eisen wordt voldaan indien de elementen van het kwaliteitssysteem voldoen aan de desbetreffende specificaties van de relevante geharmoniseerde norm.
Het auditteam moet ervaring hebben met kwaliteitsmanagementsystemen; bovendien moet ten minste één lid van het team ervaring hebben met beoordelingen op het gebied van de betrokken machine of het verwante product en de betrokken technologie en op de hoogte zijn van de essentiële gezondheids- en veiligheidseisen in bijlage III. De audit moet een inspectiebezoek aan de fabrikant omvatten. Het auditteam moet de in punt 3.1, b), bedoelde technische documentatie evalueren om te controleren of de fabrikant zich bewust is van de toepasselijke essentiële gezondheids- en veiligheidseisen in bijlage III en het vereiste onderzoek kan verrichten om te waarborgen dat de machine of het verwante product aan die eisen voldoet.
De fabrikant of de gemachtigde van de fabrikant moet van de beslissing in kennis worden gesteld.
In deze kennisgeving moeten de conclusies van de audit worden opgenomen, evenals de met redenen omklede beoordelingsbeslissing.
3.4. De fabrikant moet zich ertoe verbinden de verplichtingen die voortvloeien uit het goedgekeurde kwaliteitssysteem na te komen en ervoor te zorgen dat het systeem passend en doeltreffend blijft.
```

### eu-machinery-regulation-2023-1230 p-5784f793e5a2863ad21b4ec6 (cited by lk-1656c40e-5b2b-4aa3-8256-fde8218b892a, lk-404980b2-0c3f-4eeb-a680-8ac2471f3925, lk-73564e7b-f92d-42e6-9576-7c09da20c9af, lk-f01c3c4d-6d3f-4e8d-a3b7-96058ee01897)

```text
3.5. De fabrikant moet de aangemelde instantie die het kwaliteitssysteem heeft goedgekeurd op de hoogte brengen van elke voorgenomen wijziging van het kwaliteitssysteem.
De aangemelde instantie moet de voorgestelde wijzigingen beoordelen en beslissen of het gewijzigde kwaliteitssysteem blijft voldoen aan de in punt 3.2 bedoelde eisen dan wel of een nieuwe beoordeling noodzakelijk is.
Zij moet de fabrikant van haar besluit in kennis stellen. De kennisgeving moet de conclusies van het onderzoek en het met redenen omklede evaluatiebesluit bevatten.
4.
Toezicht onder de verantwoordelijkheid van de aangemelde instantie
4.1. Het toezicht heeft tot doel ervoor te zorgen dat de fabrikant naar behoren voldoet aan de verplichtingen die voortvloeien uit het goedgekeurde kwaliteitssysteem.
4.2. De fabrikant moet de aangemelde instantie voor beoordelingsdoeleinden toegang verlenen tot de ontwerp-, fabricage-, inspectie-, test- en opslagruimten en haar alle nodige informatie verstrekken, met name:
a)
de documentatie over het kwaliteitssysteem;
b)
de kwaliteitsdossiers als bedoeld in het deel van het kwaliteitssysteem dat betrekking heeft op het ontwerp, zoals resultaten van analyses, berekeningen, tests enz.;
c)
de kwaliteitsdossiers als bedoeld in het deel van het kwaliteitssysteem dat betrekking heeft op de vervaardiging, zoals inspectieverslagen, test- en kalibratiegegevens, rapporten betreffende de kwalificaties van het betrokken personeel enz.
4.3. De aangemelde instantie moet periodieke audits verrichten om te controleren of de fabrikant het kwaliteitssysteem onderhoudt en toepast, en de fabrikant een auditverslag verstrekken.
4.4. De aangemelde instantie kan bovendien onaangekondigde bezoeken aan de fabrikant brengen. Bij die bezoeken kan de aangemelde instantie zo nodig producttests verrichten of laten verrichten om te controleren of het kwaliteitssysteem goed functioneert. Zij moet de fabrikant een verslag van het bezoek en, indien tests zijn verricht, een testverslag verstrekken.
5.
CE-markering en EU-conformiteitsverklaring
5.1. De fabrikant moet overeenkomstig deze verordening de vereiste CE-markering en, onder verantwoordelijkheid van de in punt 3.1 bedoelde aangemelde instantie, het identificatienummer van die instantie aanbrengen op elk afzonderlijk product dat aan de toepasselijke eisen van deze verordening voldoet.
5.2. De fabrikant moet voor elk model van machine of verwant product een schriftelijke EU-conformiteitsverklaring opstellen en deze verklaring tot tien jaar na het in de handel brengen of in bedrijf stellen van de machine of het verwante product ter beschikking van de nationale autoriteiten houden. In de EU-conformiteitsverklaring moet worden aangegeven op welk model van machine of verwant product de verklaring betrekking heeft.
Een kopie van de EU-conformiteitsverklaring moet aan de bevoegde autoriteiten worden verstrekt indien zij daarom verzoeken.
```

### eu-machinery-regulation-2023-1230 p-2fea25b6d33a34e80a7239de (context by lk-404980b2-0c3f-4eeb-a680-8ac2471f3925, lk-f01c3c4d-6d3f-4e8d-a3b7-96058ee01897)

```text
6.
De fabrikant moet gedurende ten minste tien jaar nadat de machine of het verwante product in de handel is gebracht of in bedrijf is gesteld de volgende gegevens ter beschikking van de nationale autoriteiten houden:
a)
de in punt 3.1, b), bedoelde technische documentatie;
b)
de in punt 3.1, c), bedoelde documentatie over het kwaliteitssysteem;
c)
de informatie over de in punt 3.5 bedoelde wijzigingen zoals deze zijn goedgekeurd;
d)
de in de punten 3.5, 4.3 en 4.4 bedoelde beslissingen en verslagen van de aangemelde instantie.
7.
Elke aangemelde instantie moet de autoriteit die haar heeft aangemeld op de hoogte brengen van de besluiten betreffende verleende of ingetrokken goedkeuringen voor kwaliteitssystemen en deze autoriteit op gezette tijden of op verzoek een lijst van geweigerde, geschorste of anderszins beperkte besluiten tot goedkeuring van kwaliteitssystemen verstrekken.
Elke aangemelde instantie moet de andere aangemelde instanties op de hoogte brengen van de door haar geweigerde, geschorste of ingetrokken besluiten tot goedkeuring van kwaliteitssystemen alsmede, op verzoek, van de door haar verleende besluiten tot goedkeuring van kwaliteitssystemen.
8.
Gemachtigde
De in punten 3.1, 3.5, 5 en 6 vervatte verplichtingen van de fabrikant kunnen namens en onder de verantwoordelijkheid van de fabrikant worden vervuld door de gemachtigde van de fabrikant, op voorwaarde dat zij in het mandaat gespecificeerd zijn.
BIJLAGE X
CONFORMITEIT OP BASIS VAN EENHEIDSKEURING
(Module G)
1.
```

### eu-machinery-regulation-2023-1230 p-399e6c6ef5accefd2a2a9def (context by lk-531219c4-ec45-4dd3-8ef2-66eb9de34a85)

```text
Met “conformiteit op basis van eenheidskeuring” wordt de conformiteitsbeoordelingsprocedure bedoeld waarbij de fabrikant de verplichtingen in de punten 2, 3 en 5 nakomt en op geheel eigen verantwoording garandeert en verklaart dat de machine of het verwante product waarop punt 4 van toepassing is, voldoet aan de in bijlage III vermelde essentiële gezondheids- en veiligheidseisen.
2.
Technische documentatie
De fabrikant moet de technische documentatie samenstellen en deze ter beschikking stellen van de in punt 4 bedoelde aangemelde instantie. Aan de hand van deze documentatie moet kunnen worden beoordeeld of de machine of het verwante product voldoet aan de relevante essentiële gezondheids- en veiligheidseisen in bijlage III, en de documentatie moet een adequate risicoanalyse en -beoordeling omvatten. De technische documentatie moet de toepasselijke essentiële gezondheids- en veiligheidseisen vermelden en – voor zover relevant voor de beoordeling – het ontwerp, het vervaardigen en de werking van de machine of het verwante product bestrijken.
De technische documentatie moet, indien van toepassing, ten minste de volgende elementen bevatten:
a)
naam en adres van de fabrikant en, indien de aanvraag door de gemachtigde van de fabrikant wordt ingediend, naam en adres van de gemachtigde;
b)
de technische documentatie voor de te vervaardigen machine-eenheid of verwante producteenheid.
Bovendien moet de technische documentatie, indien van toepassing, ten minste het volgende bevatten:
i)
de in bijlage IV, deel A, punten a) tot en met g), genoemde elementen;
ii)
de documentatie over het kwaliteitssysteem; en
iii)
een schriftelijke verklaring dat er geen gelijkluidende aanvraag bij een andere aangemelde instantie is ingediend.
2.1 De fabrikant moet tot ten minste tien jaar na het in de handel brengen van de machine of het verwante product de technische documentatie ter beschikking houden van de desbetreffende nationale autoriteiten.
3.
Fabricage
De fabrikant moet alle nodige maatregelen nemen om ervoor te zorgen dat het fabricageproces en de monitoring daarvan waarborgt dat de vervaardigde machine of het verwante product voldoet aan de toepasselijke essentiële gezondheids- en veiligheidseisen in bijlage III bij deze verordening.
```

### eu-machinery-regulation-2023-1230 p-9f2afd28412b0dcad3c3f6d7 (cited by lk-531219c4-ec45-4dd3-8ef2-66eb9de34a85)

```text
4.
Keuring
Een door de fabrikant gekozen aangemelde instantie moet de nodige onderzoeken en tests verrichten of laten verrichten als omschreven in de desbetreffende geharmoniseerde normen en/of gemeenschappelijke specificaties, of gelijkwaardige tests, om te controleren of de machine of het verwante product voldoet aan de toepasselijke essentiële gezondheids- en veiligheidseisen in bijlage III bij deze richtlijn. Indien er geen geharmoniseerde normen en/of gemeenschappelijke specificaties zijn, moet de aangemelde instantie in kwestie over de te verrichten passende tests beslissen.
De aangemelde instantie moet een certificaat afgeven voor de verrichte onderzoeken en tests en haar identificatienummer aanbrengen op de goedgekeurde machine of het verwante product, of dit onder haar verantwoordelijkheid laten aanbrengen.
De fabrikant moet tot ten minste tien jaar na het in de handel brengen van de machine of het verwante product de certificaten ter beschikking houden van de desbetreffende nationale autoriteiten.
5.
CE-markering en EU-conformiteitsverklaring
5.1. De fabrikant moet de in artikel 10, lid 2, omschreven vereiste CE-markering, alsmede, onder verantwoordelijkheid van in punt 4 bedoelde aangemelde instantie, het identificatienummer van die instantie aanbrengen op de machine die of het verwante product dat voldoet aan de toepasselijke essentiële gezondheids- en veiligheidseisen in bijlage III.
5.2. De fabrikant moet een schriftelijke EU-conformiteitsverklaring opstellen en deze verklaring tot ten minste tien jaar na het in de handel brengen of in bedrijf stellen van de machine of het verwante product ter beschikking van de nationale autoriteiten houden. In de EU-conformiteitsverklaring moet worden aangegeven op welke machine of welk verwant product de verklaring betrekking heeft.
Een kopie van de EU-conformiteitsverklaring moet aan de relevante autoriteiten worden verstrekt indien zij daarom verzoeken.
6.
Gemachtigde
De in de punten 2.1 en 5 vervatte verplichtingen van de fabrikant kunnen worden vervuld door een gemachtigde die namens en onder verantwoordelijkheid van de fabrikant handelt, op voorwaarde dat die verplichtingen in het mandaat zijn gespecificeerd.
BIJLAGE XI
MONTAGEHANDLEIDING VOOR NIET VOLTOOIDE MACHINES
1. De montagehandleiding voor niet voltooide machines moet een beschrijving bevatten van de voorwaarden waaraan moet worden voldaan om ervoor te zorgen dat de niet voltooide machine correct in de machine of andere niet voltooide machine of uitrusting wordt ingebouwd en dat de machine of andere niet voltooide machine of uitrusting waarin de niet voltooide machine is ingebouwd de gezondheid en veiligheid van personen en, in voorkomend geval, huisdieren en eigendommen en, indien van toepassing, het milieu niet in gevaar brengt.
2. De handleiding moet relevante informatie bevatten die moet worden gebruikt in de gebruiksaanwijzing van de machine of de andere niet voltooide machine of uitrusting waarin de niet voltooide machine moet worden gemonteerd. Iedere montagehandleiding moet, indien van toepassing, ten minste de volgende informatie bevatten:
a)
een algemene beschrijving van de niet voltooide machine;
b)
```

### eu-machinery-regulation-2023-1230 p-77bddf82d72443804e719841 (context by lk-531219c4-ec45-4dd3-8ef2-66eb9de34a85)

```text
de tekeningen, schema’s, beschrijvingen en toelichtingen die nodig zijn om de niet voltooide machine in te bouwen in de afgewerkte machine, die te onderhouden en te repareren en om de correcte werking ervan te controleren;
c)
waarschuwingen betreffende te ontraden gebruik van de niet voltooide machine dat, naar uit ervaring is gebleken, van de machine kan worden gemaakt;
d)
instructies voor de montage, installatie en aansluiting van de machine, met inbegrip van tekeningen, schema’s en de bevestigingsmiddelen, en aanduiding van het chassis of de installatie waarop de niet voltooide machine moet worden gemonteerd;
e)
informatie over lawaai of trillingen die door het inbouwen waarschijnlijk zullen afnemen;
f)
informatie over de essentiële gezondheids- en veiligheidseisen in bijlage III die op de niet voltooide machine van toepassing zijn;
g)
de essentiële kenmerken van de gereedschappen die op de niet voltooide machine kunnen worden gemonteerd;
h)
de voorwaarden waaronder de niet voltooide machine voldoet aan de stabiliteitseis tijdens gebruik, vervoer, montage en ontmanteling, alsmede wanneer deze buiten bedrijf is, tijdens tests en bij voorzienbare storingen;
i)
instructies met het oog op het veilig vervoeren, verplaatsen en opslaan van de niet voltooide machine, met vermelding van de massa en de verschillende onderdelen ervan, indien deze regelmatig afzonderlijk moeten worden vervoerd;
j)
de te volgen werkwijze bij ongevallen of storingen; indien het optreden van een blokkering waarschijnlijk is, de werkwijze om de blokkering van de uitrusting zonder risico te verhelpen;
k)
de beschrijving van de afstellings- en onderhoudswerkzaamheden die de gebruiker moet verrichten alsook het in acht te nemen preventieve onderhoud waarbij rekening moet worden gehouden met het ontwerp;
l)
```

### eu-machinery-regulation-2023-1230 p-974808e79cb20f74b05ec169 (context by lk-5c8abf8d-863c-4368-8525-c86d6c281348, lk-a5d208cb-058f-462f-8db5-15e14d64a051)

```text
b)
een schriftelijke verklaring dat dezelfde aanvraag niet is ingediend bij een andere aangemelde instantie;
c)
de technische documentatie zoals beschreven in bijlage IV, deel A;
d)
toegang tot de voor de geplande productie representatieve monsters van de machine of het verwante product. De aangemelde instantie kan meer exemplaren verlangen als dit voor het testprogramma nodig is. Voor machines en verwante producten die in serie zijn vervaardigd, waarbij elk exemplaar wordt aangepast aan een individuele gebruiker, moeten monsters worden verstrekt die representatief zijn voor het hele gamma van verschillende gebruikers, terwijl voor machines en verwante producten die individueel zijn vervaardigd om te voldoen aan de bijzondere behoeften van een individuele gebruiker, een basismodel moet worden verstrekt.
4.
EU-typeonderzoek
De aangemelde instantie moet de volgende handelingen verrichten:
a)
de technische documentatie onderzoeken om te beoordelen of het technisch ontwerp van de machine of het verwante product geschikt is. Bij dat onderzoek hoeft geen rekening te worden gehouden met bijlage IV, deel A, tweede alinea, punten h) en l);
b)
voor machines en verwante producten die in serie zijn vervaardigd, waarbij elk exemplaar wordt aangepast aan een individuele gebruiker, de beschrijving van de maatregelen onderzoeken om te beoordelen of zij toereikend zijn;
c)
controleren of de monsters in overeenstemming met de technische documentatie zijn vervaardigd en vaststellen welke elementen overeenkomstig de toepasselijke bepalingen van de relevante geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties zijn ontworpen, alsook welke elementen zijn ontworpen overeenkomstig andere technische specificaties;
d)
de nodige onderzoeken en tests verrichten of laten verrichten om, wanneer de fabrikant ervoor heeft gekozen de oplossingen uit de desbetreffende geharmoniseerde normen of de gemeenschappelijke specificaties die de Commissie overeenkomstig artikel 20, lid 3, heeft vastgesteld, toe te passen, te controleren of deze op de juiste wijze zijn toegepast;
e)
de nodige onderzoeken en tests verrichten of laten verrichten om, ingeval de oplossingen uit de relevante geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties niet zijn toegepast, te controleren of de door de fabrikant gekozen oplossingen, met inbegrip van oplossingen uit andere technische specificaties, aan de desbetreffende essentiële gezondheids- en veiligheidseisen voldoen en correct zijn toegepast.
5.
```

### eu-machinery-regulation-2023-1230 p-24c709e37d5afc75239b913d (cited by lk-5c8abf8d-863c-4368-8525-c86d6c281348, lk-a5d208cb-058f-462f-8db5-15e14d64a051)

```text
Evaluatieverslag
De aangemelde instantie moet een evaluatieverslag opstellen over de overeenkomstig punt 4 verrichte activiteiten en de resultaten daarvan. Onverminderd haar verplichtingen jegens de aanmeldende autoriteiten, mag de aangemelde instantie de inhoud van dat verslag uitsluitend met instemming van de fabrikant geheel of gedeeltelijk openbaar maken.
6.
Certificaat van EU-typeonderzoek
6.1. Indien het type voldoet aan de toepasselijke essentiële gezondheids- en veiligheidseisen, moet de aangemelde instantie de fabrikant een certificaat van EU-typeonderzoek verstrekken.
De geldigheidsduur van een nieuw certificaat en, in voorkomend geval, van een verlengd certificaat, mag niet meer dan vijf jaar bedragen.
6.2. In het certificaat van EU-typeonderzoek moeten ten minste de volgende gegevens worden opgenomen:
a)
naam, adres en identificatienummer van de aangemelde instantie;
b)
naam en adres van de fabrikant en, indien de aanvraag door de gemachtigde van de fabrikant wordt ingediend, naam en adres van de gemachtigde;
c)
identificatie van de machine of het verwante product waarop het certificaat betrekking heeft (typenummer);
d)
een verklaring dat het type machine of verwant product voldoet aan de toepasselijke essentiële gezondheids- en veiligheidseisen;
e)
als de geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties volledig of gedeeltelijk zijn toegepast, de referenties van die normen of gemeenschappelijke specificaties of delen daarvan;
f)
als andere technische specificaties zijn toegepast, de referenties van die technische specificaties;
g)
```

### eu-machinery-regulation-2023-1230 p-edb65e5d714e93ece1711b83 (context by lk-5c8abf8d-863c-4368-8525-c86d6c281348, lk-a5d208cb-058f-462f-8db5-15e14d64a051)

```text
de datum van afgifte, de vervaldatum en, in voorkomend geval, de datum (data) van verlenging;
h)
alle voorwaarden die aan de afgifte van het certificaat verbonden zijn.
6.3. Het certificaat van EU-typeonderzoek kan vergezeld gaan van een of meer bijlagen.
6.4. Wanneer het type niet aan de toepasselijke essentiële gezondheids- en veiligheidseisen voldoet, weigert de aangemelde instantie een certificaat van EU-typeonderzoek te verstrekken en brengt zij de aanvrager hiervan op de hoogte met vermelding van de precieze redenen voor de weigering.
7.
Evaluatie van het certificaat van EU-typeonderzoek
7.1. De aangemelde instantie moet zich op de hoogte houden van elke verandering in de algemeen erkende stand van de techniek; indien het goedgekeurde type vanwege deze veranderingen mogelijk niet langer aan de toepasselijke essentiële gezondheids- en veiligheidseisen voldoet, moet zij beoordelen of nader onderzoek nodig is. Als dit het geval is, brengt de aangemelde instantie de fabrikant daarvan op de hoogte.
7.2. De fabrikant moet de aangemelde instantie die de technische documentatie betreffende het certificaat van EU-typeonderzoek bewaart, op de hoogte brengen van elke wijziging van het goedgekeurde type en van elke wijziging van de technische documentatie die van invloed kunnen zijn op de conformiteit van de machine of het verwante product met de toepasselijke essentiële gezondheids- en veiligheidseisen of de voorwaarden voor de geldigheid van dat certificaat. Dergelijke wijzigingen vereisen een aanvullende goedkeuring in de vorm van een aanvulling op het oorspronkelijke certificaat van EU-typeonderzoek.
7.3. De fabrikant moet ervoor zorgen dat de machine of het verwante product blijft voldoen aan de toepasselijke essentiële gezondheids- en veiligheidseisen in het licht van de stand van de techniek.
7.4. De fabrikant moet de aangemelde instantie verzoeken om het certificaat van EU-typeonderzoek te herzien:
a)
in geval van een wijziging van het goedgekeurde type als bedoeld in punt 7.2;
b)
in geval van een wijziging in de stand van de techniek als bedoeld in punt 7.3;
c)
uiterlijk vóór de datum waarop het certificaat verstrijkt.
In het in punt c) bedoelde geval mag de evaluatie slechts tot een vernieuwing van het certificaat van EU-typeonderzoek leiden als de fabrikant de aanvraag ten vroegste twaalf en ten laatste zes maanden vóór de vervaldatum van het certificaat van EU-typeonderzoek indient. Indien de fabrikant de bovengenoemde termijnen niet respecteert, kan de herziening alleen leiden tot een goedkeuring in de vorm van een aanvulling op het oorspronkelijke certificaat van EU-typeonderzoek en is de vervaldatum van het certificaat die van het oorspronkelijke certificaat.
7.5. De aangemelde instantie moet het type machine of verwant product onderzoeken en, indien dat nodig is in het licht van de aangebrachte wijzigingen, de relevante tests verrichten om te verifiëren dat het goedgekeurde type aan de toepasselijke essentiële gezondheids- en veiligheidseisen blijft voldoen. Als de aangemelde instantie zich ervan heeft vergewist dat het goedgekeurde type aan de toepasselijke essentiële gezondheids- en veiligheidseisen blijft voldoen, verlengt zij het certificaat van EU-typeonderzoek of geeft zij een aanvulling af op het oorspronkelijke certificaat van EU-typeonderzoek. De aangemelde instantie moet ervoor zorgen dat de evaluatieprocedure vóór de vervaldatum van het certificaat van EU-typeonderzoek afgerond is.
7.6. Indien de voorwaarden van punt 7.4, punten a) en b), niet vervuld zijn, moet een vereenvoudigde evaluatieprocedure worden toegepast. De fabrikant moet de aangemelde instantie het volgende verstrekken:
```

### eu-machinery-regulation-2023-1230 p-529d093cccd36d8a37c57766 (context by lk-8744bfda-e35e-4578-9d98-6cc70b329d16)

```text
Artikel 32
Gebruik van onderaannemers en dochterondernemingen door aangemelde instanties
1.
Wanneer een aangemelde instantie specifieke taken in verband met de conformiteitsbeoordeling uitbesteedt of door een dochteronderneming laat uitvoeren, waarborgt zij dat de onderaannemer of dochteronderneming aan de eisen van artikel 30 voldoet, en brengt zij de aanmeldende autoriteit hiervan op de hoogte.
2.
Een aangemelde instantie is volledig aansprakelijk voor de taken die worden verricht door onderaannemers of dochterondernemingen, ongeacht waar deze gevestigd zijn.
3.
Activiteiten mogen uitsluitend met instemming van de klant worden uitbesteed of door een dochteronderneming worden uitgevoerd.
4.
Een aangemelde instantie houdt alle relevante documenten over de beoordeling van de kwalificaties van de onderaannemer of de dochterondernemingen over de door de onderaannemer of de dochteronderneming uit hoofde van de bijlagen VII, IX en X uitgevoerde werkzaamheden ter beschikking van de aanmeldende autoriteit.
```

### eu-machinery-regulation-2023-1230 p-d03b2cb9b6240245afca1b68 (cited by lk-8744bfda-e35e-4578-9d98-6cc70b329d16)

```text
Artikel 33
Verzoek om aanmelding
1.
Een conformiteitsbeoordelingsinstantie dient een verzoek om aanmelding in bij de aanmeldende autoriteit van de lidstaat waar zij gevestigd is.
2.
Het verzoek om aanmelding gaat vergezeld van een beschrijving van de conformiteitsbeoordelingsactiviteiten, van de in de bijlagen VII, IX en X beschreven conformiteitsbeoordelingsprocedures en van de soorten of categorieën machines of verwante producten waarvoor de conformiteitsbeoordelingsinstantie verklaart bevoegd te zijn, alsook in voorkomend geval van een accreditatiecertificaat dat is afgegeven door een nationale accreditatie-instantie waarin wordt verklaard dat de conformiteitsbeoordelingsinstantie voldoet aan de eisen van artikel 30.
3.
Wanneer de betrokken conformiteitsbeoordelingsinstantie geen accreditatiecertificaat als bedoeld in lid 2 kan overleggen, verstrekt zij de aanmeldende autoriteit alle bewijsstukken die nodig zijn om haar overeenstemming met de eisen van artikel 30 te verifiëren en te erkennen en daar geregeld toezicht op te houden.
```

### eu-machinery-regulation-2023-1230 p-43ece8a955e70d8bbc5e3243 (context by lk-8744bfda-e35e-4578-9d98-6cc70b329d16)

```text
Artikel 34
Aanmeldingsprocedure
1.
Een aanmeldende autoriteit meldt alleen conformiteitsbeoordelingsinstanties aan die aan de eisen van artikel 30 voldoen.
2.
De aanmeldende autoriteit stelt de Commissie en de andere lidstaten in kennis door middel van het door de Commissie ontwikkelde en beheerde elektronische aanmeldingssysteem.
3.
De in lid 2 bedoelde kennisgeving omvat het volgende:
a)
volledige details van de uit te voeren conformiteitsbeoordelingsactiviteiten;
b)
een indicatie van de conformiteitsbeoordelingsmodule(s) en de betrokken soorten of categorieën machines of verwante producten;
c)
het desbetreffende bekwaamheidsattest.
4.
Wanneer een aanmelding niet gebaseerd is op een accreditatiecertificaat als bedoeld in artikel 33, lid 2, verschaft de aanmeldende autoriteit de Commissie en de andere lidstaten de bewijsstukken waaruit de bekwaamheid van de conformiteitsbeoordelingsinstantie blijkt, evenals de regelingen waarmee wordt gewaarborgd dat die instantie regelmatig wordt gecontroleerd en aan de eisen van artikel 30 blijft voldoen.
5.
De betrokken conformiteitsbeoordelingsinstantie mag de activiteiten van een aangemelde instantie alleen verrichten als de Commissie en de andere lidstaten binnen twee weken na goedkeuring van de aanmelding indien een accreditatiecertificaat in de zin van artikel 33, lid 2, wordt gebruikt, of binnen twee maanden na de aanmelding indien de in lid 4 van dit artikel bedoelde bewijsstukken worden gebruikt, geen bezwaar hebben ingediend.
Alleen een dergelijke instantie wordt voor de toepassing van deze verordening als aangemelde instantie beschouwd.
6.
```

### eu-machinery-regulation-2023-1230 p-00059e211898de175bb12c16 (cited by lk-f07fdf42-8d18-4391-8484-1dac982d75bb)

```text
9.
Een conformiteitsbeoordelingsinstantie sluit een aansprakelijkheidsverzekering af, tenzij de wettelijke aansprakelijkheid op basis van het nationale recht door de lidstaat wordt gedekt of de lidstaat zelf rechtstreeks verantwoordelijk is voor de conformiteitsbeoordeling.
10.
Het personeel van een conformiteitsbeoordelingsinstantie is gebonden aan het beroepsgeheim ten aanzien van alle informatie waarvan het kennisneemt bij de verrichting van de conformiteitsbeoordelingstaken overeenkomstig de bijlagen VII, IX en X, behalve ten opzichte van de bevoegde autoriteiten van de lidstaat waarin de taken plaatsvinden. Eigendomsrechten, intellectuele-eigendomsrechten en bedrijfsgeheimen worden beschermd.
11.
Een conformiteitsbeoordelingsinstantie neemt deel aan, of zorgt ervoor dat haar personeel dat de conformiteitsbeoordelingstaken verricht in kennis wordt gesteld van, de desbetreffende normalisatieactiviteiten en de activiteiten van de coördinatiegroep van de aangemelde instantie die is opgericht uit hoofde van artikel 42, en past de op grond van de werkzaamheden van die groep genomen administratieve beslissingen en geproduceerde documenten toe als algemene richtsnoeren.
```

### eu-machinery-regulation-2023-1230 p-b343949377466af8eec7d245 (context by lk-f07fdf42-8d18-4391-8484-1dac982d75bb)

```text
Artikel 31
Vermoeden van conformiteit van aangemelde instanties
Wanneer een conformiteitsbeoordelingsinstantie aantoont dat zij voldoet aan de criteria in de ter zake doende geharmoniseerde normen of delen daarvan, waarvan de referenties in het Publicatieblad van de Europese Unie zijn bekendgemaakt, wordt zij geacht aan de eisen van artikel 30 te voldoen, op voorwaarde dat de van toepassing zijnde geharmoniseerde normen deze eisen dekken.
```

