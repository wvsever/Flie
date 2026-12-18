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
  "seconds": 16.2,
  "detail": "run by the remote factory executor at 6ec97da7694056dd28a1ae96dbdefae960e4ce58"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.3,
  "detail": "run by the remote factory executor at 6ec97da7694056dd28a1ae96dbdefae960e4ce58"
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

## lk-2dbccae1-465a-4657-90f2-4c624b1bb0c2

- inputSha256: `195c85a539e3ccede03f64fc66e09e3753449e1e2172b0dc17ab3c6dc1a73f81`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-a2b5050195980d2ad1e7507b (context), eu-machinery-directive-2006-42/p-cc26a72ec76df1a44e5dd6e6 (cited), eu-machinery-directive-2006-42/p-7363ea3b486eefc7ab840cc3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2dbccae1-465a-4657-90f2-4c624b1bb0c2","kind":"deadline","title":"Full quality assurance: periodic audit coverage","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-cc26a72ec76df1a44e5dd6e6","quote":"De periodieke controles moeten zodanig worden gepland dat na elke periode van drie jaar alle onderdelen zijn gecontroleerd."}],"actor":{"text":"Notified body supervising an approved quality system.","evidenceIds":["e1"]},"action":{"text":"Plan periodic audits to cover all elements in each three-year period.","evidenceIds":["e1"]},"timing":[{"text":"All elements audited in each three-year period.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from selected archived passages of P1-006; not exhaustive. Empty exceptions does not establish that none exist. Verify surrounding provisions, scope, role, applicable version and Belgian implementation before use.","Directive product/design or conformity obligations; do not infer a general employer inspection obligation. Check the transition to Regulation (EU) 2023/1230, generally applicable 20 January 2027, and transitional provisions."]}
```

## lk-404980b2-0c3f-4eeb-a680-8ac2471f3925

- inputSha256: `28a6b6bdc6bc9002de01f40bc246dfa7ad5efee38b06aa3b3327320f2804e4ab`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-3248d79f6f4f2145d3f103c4 (context), eu-machinery-regulation-2023-1230/p-5784f793e5a2863ad21b4ec6 (cited), eu-machinery-regulation-2023-1230/p-2fea25b6d33a34e80a7239de (context)

```json
{"schemaVersion":"1.1.0","id":"lk-404980b2-0c3f-4eeb-a680-8ac2471f3925","kind":"obligation","title":"Periodic quality assurance surveillance audits","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-5784f793e5a2863ad21b4ec6","quote":"4.3. De aangemelde instantie moet periodieke audits verrichten om te controleren of de fabrikant het kwaliteitssysteem onderhoudt en toepast, en de fabrikant een auditverslag verstrekken."}],"actor":{"text":"Notified body supervising an approved quality system","evidenceIds":["e1"]},"action":{"text":"Carry out periodic audits to check the manufacturer maintains and applies its quality system and provide an audit report.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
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

## lk-770c9cbe-784f-4572-9cdf-0eb09d6e8d36

- inputSha256: `7ff932b9481dd3e04c899c962dc78e8451cbced7259f32adfe3b54ff37ecc0ee`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-24c709e37d5afc75239b913d (context), eu-machinery-regulation-2023-1230/p-edb65e5d714e93ece1711b83 (cited), eu-machinery-regulation-2023-1230/p-e9733704d0f33a86c6bef379 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-770c9cbe-784f-4572-9cdf-0eb09d6e8d36","kind":"deadline","title":"Regulation: type-examination renewal application window","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-edb65e5d714e93ece1711b83","quote":"In het in punt c) bedoelde geval mag de evaluatie slechts tot een vernieuwing van het certificaat van EU-typeonderzoek leiden als de fabrikant de aanvraag ten vroegste twaalf en ten laatste zes maanden vóór de vervaldatum van het certificaat van EU-typeonderzoek indient. Indien de fabrikant de bovengenoemde termijnen niet respecteert, kan de herziening alleen leiden tot een goedkeuring in de vorm van een aanvulling op het oorspronkelijke certificaat van EU-typeonderzoek en is de vervaldatum van het certificaat die van het oorspronkelijke certificaat."}],"actor":{"text":"Manufacturer seeking renewal in the case specified in Annex VII point 7.4(c) or corresponding archived paragraph.","evidenceIds":["e1"]},"action":{"text":"Submit within the stated 12-to-6-month window before expiry for renewal in the case referred to in point c; outside that window the review can only lead to a supplement with original expiry date.","evidenceIds":["e1"]},"conditions":[{"text":"Case referred to in point c; verify the precise renewal procedure and exceptions.","evidenceIds":["e1"]}],"timing":[{"text":"Earliest twelve and latest six months before expiry.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-83857e1d-373e-4369-b047-8065c90604f2

- inputSha256: `099bb3551dcbcf2e1465aec4e6c123aa9494928078888cd8515b4743790a34f3`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-5784f793e5a2863ad21b4ec6 (context), eu-machinery-regulation-2023-1230/p-2fea25b6d33a34e80a7239de (cited), eu-machinery-regulation-2023-1230/p-399e6c6ef5accefd2a2a9def (context)

```json
{"schemaVersion":"1.1.0","id":"lk-83857e1d-373e-4369-b047-8065c90604f2","kind":"exception","title":"Regulation: module H authorised representative mandate","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-2fea25b6d33a34e80a7239de","quote":"De in punten 3.1, 3.5, 5 en 6 vervatte verplichtingen van de fabrikant kunnen namens en onder de verantwoordelijkheid van de fabrikant worden vervuld door de gemachtigde van de fabrikant, op voorwaarde dat zij in het mandaat gespecificeerd zijn."}],"actor":{"text":"Authorised representative of manufacturer using full quality assurance","evidenceIds":["e1"]},"action":{"text":"May perform obligations in points 3.1, 3.5, 5 and 6 on behalf and responsibility of manufacturer when specified in mandate.","evidenceIds":["e1"]},"conditions":[{"text":"Obligations in points 3.1, 3.5, 5 and 6 are specified in the mandate; representative acts on behalf and responsibility of manufacturer.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-a11d26e2-13c4-4d58-ae64-a22fec451169

- inputSha256: `f245e4f4800cd76ecf9d70fef5be003f5cb6ef7559d07ef5be9a2bb6d07d34ff`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-02d6bc769327c8c4a8ac2767 (context), eu-machinery-directive-2006-42/p-a2b5050195980d2ad1e7507b (cited), eu-machinery-directive-2006-42/p-cc26a72ec76df1a44e5dd6e6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a11d26e2-13c4-4d58-ae64-a22fec451169","kind":"obligation","title":"Full quality assurance: proposed quality-system changes","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a2b5050195980d2ad1e7507b","quote":"De fabrikant of diens gemachtigde brengt de aangemelde instantie die het kwaliteitssysteem heeft goedgekeurd op de hoogte van elke voorgenomen wijziging van het kwaliteitssysteem."}],"actor":{"text":"Manufacturer or authorised representative under the full quality assurance procedure.","evidenceIds":["e1"]},"action":{"text":"Notify the notified body that approved the quality system of each proposed change to it.","evidenceIds":["e1"]},"conditions":[{"text":"The quality system was approved by that notified body.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from selected archived passages of P1-006; not exhaustive. Empty exceptions does not establish that none exist. Verify surrounding provisions, scope, role, applicable version and Belgian implementation before use.","Directive product/design or conformity obligations; do not infer a general employer inspection obligation. Check the transition to Regulation (EU) 2023/1230, generally applicable 20 January 2027, and transitional provisions."]}
```

## lk-a5d208cb-058f-462f-8db5-15e14d64a051

- inputSha256: `75231c0fab676c56b5015adfbd25e43777e292444d3c4c6511e85bd2bbd6c2b2`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-974808e79cb20f74b05ec169 (context), eu-machinery-regulation-2023-1230/p-24c709e37d5afc75239b913d (cited), eu-machinery-regulation-2023-1230/p-edb65e5d714e93ece1711b83 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a5d208cb-058f-462f-8db5-15e14d64a051","kind":"obligation","title":"EU type-examination report confidentiality","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-24c709e37d5afc75239b913d","quote":"De aangemelde instantie moet een evaluatieverslag opstellen over de overeenkomstig punt 4 verrichte activiteiten en de resultaten daarvan. Onverminderd haar verplichtingen jegens de aanmeldende autoriteiten, mag de aangemelde instantie de inhoud van dat verslag uitsluitend met instemming van de fabrikant geheel of gedeeltelijk openbaar maken."}],"actor":{"text":"Notified body carrying out EU type-examination","evidenceIds":["e1"]},"action":{"text":"Prepare an evaluation report of point 4 activities and results; disclose its contents wholly or partly only with manufacturer consent, without prejudice to obligations toward notifying authorities.","evidenceIds":["e1"]},"conditions":[{"text":"Disclosure of evaluation report contents.","evidenceIds":["e1"]}],"exceptions":[{"text":"Obligations toward notifying authorities remain unaffected.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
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

### eu-machinery-regulation-2023-1230 p-e2ca9671e8e861776685af53 (context by lk-05932c1c-8613-4804-8e13-cc34d542ea66)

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

### eu-machinery-regulation-2023-1230 p-3248d79f6f4f2145d3f103c4 (cited by lk-1656c40e-5b2b-4aa3-8256-fde8218b892a, lk-404980b2-0c3f-4eeb-a680-8ac2471f3925, lk-73564e7b-f92d-42e6-9576-7c09da20c9af)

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

### eu-machinery-regulation-2023-1230 p-5784f793e5a2863ad21b4ec6 (cited by lk-1656c40e-5b2b-4aa3-8256-fde8218b892a, lk-404980b2-0c3f-4eeb-a680-8ac2471f3925, lk-73564e7b-f92d-42e6-9576-7c09da20c9af, lk-83857e1d-373e-4369-b047-8065c90604f2)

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

### eu-machinery-directive-2006-42 p-a2b5050195980d2ad1e7507b (cited by lk-2dbccae1-465a-4657-90f2-4c624b1bb0c2, lk-a11d26e2-13c4-4d58-ae64-a22fec451169)

```text
de controle- en keuringstechnieken voor het ontwerp, de procédés en systematische maatregelen die zullen worden toegepast bij het ontwerpen van de machines waarop deze richtlijn betrekking heeft,
—
de daarbij gebruikte fabricage-, kwaliteitsbeheersings- en kwaliteitsborgingstechnieken en -procédés, alsmede de in dat verband systematisch toe te passen maatregelen,
—
de onderzoeken en testen die voor, tijdens en na de fabricage zullen worden verricht en de frequentie waarmee dat gebeurt,
—
de kwaliteitsrapporten, zoals controleverslagen, testgegevens, ijkgegevens, rapporten betreffende de kwalificatie van het betrokken personeel enz.,
—
de middelen om controle uit te oefenen op het bereiken van de vereiste ontwerp- en productkwaliteit van de machine en de doeltreffende werking van het kwaliteitssysteem.
2.3. De aangemelde instantie evalueert het kwaliteitssysteem om na te gaan of dit aan de in punt 2.2 bedoelde eisen voldoet.
Onderdelen van het kwaliteitssysteem die overeenkomen met de desbetreffende geharmoniseerde norm, worden geacht te voldoen aan de desbetreffende in punt 2.2 bedoelde eisen.
Ten minste één lid van het beoordelingsteam moet ervaring hebben met het evalueren van de technologie van de machines. De evaluatieprocedure omvat een inspectiebezoek aan de installaties van de fabrikant. Bij de evaluatie verricht het beoordelingsteam een onderzoek naar de technische dossiers als bedoeld in punt 2.1, tweede alinea, derde streepje, waarbij wordt nagegaan of zij voldoen aan de relevante gezondheids- en veiligheidseisen.
De fabrikant of diens gemachtigde wordt van de beslissing in kennis gesteld. De kennisgeving bevat de conclusies van het onderzoek en het met redenen omklede evaluatiebesluit. Er moet in een beroepsprocedure worden voorzien.
2.4. De fabrikant verbindt zich ertoe de verplichtingen die voortvloeien uit het goedgekeurde kwaliteitssysteem na te komen en te zorgen dat het passend en doeltreffend blijft.
De fabrikant of diens gemachtigde brengt de aangemelde instantie die het kwaliteitssysteem heeft goedgekeurd op de hoogte van elke voorgenomen wijziging van het kwaliteitssysteem.
De aangemelde instantie evalueert de voorgestelde wijzigingen en beslist of het gewijzigde kwaliteitssysteem nog steeds aan de in punt 2.2, bedoelde eisen voldoet dan wel of een nieuwe evaluatie noodzakelijk is.
Zij stelt de fabrikant van haar besluit in kennis. De kennisgeving bevat de conclusies van het onderzoek en het met redenen omklede evaluatiebesluit.
3. Toezicht onder verantwoordelijkheid van de aangemelde instantie
3.1. Het toezicht heeft tot doel ervoor te zorgen dat de fabrikant naar behoren voldoet aan de verplichtingen die voortvloeien uit het goedgekeurde kwaliteitssysteem.
3.2. De fabrikant verleent de aangemelde instantie voor inspectiedoeleinden toegang tot de ontwerp-, fabricage-, controle-, test- en opslagruimten en verstrekt haar alle nodige informatie, met name:
```

### eu-machinery-directive-2006-42 p-cc26a72ec76df1a44e5dd6e6 (cited by lk-2dbccae1-465a-4657-90f2-4c624b1bb0c2, lk-a11d26e2-13c4-4d58-ae64-a22fec451169)

```text
—
de documentatie over het kwaliteitssysteem,
—
kwaliteitsrapporten die volgens het aan ontwerpen gewijde gedeelte van het kwaliteitssysteem moeten worden opgemaakt, zoals resultaten van analysen, berekeningen, testen enz.,
—
kwaliteitsrapporten die volgens het aan de fabricage gewijde gedeelte van het kwaliteitssysteem moeten worden opgemaakt, zoals controleverslagen, testgegevens, ijkgegevens, rapporten betreffende de kwalificatie van het betrokken personeel enz.
3.3. De aangemelde instantie verricht periodieke controles om erop toe te zien dat de fabrikant het kwaliteitssysteem handhaaft en toepast; hij verstrekt een controleverslag aan de fabrikant. De periodieke controles moeten zodanig worden gepland dat na elke periode van drie jaar alle onderdelen zijn gecontroleerd.
3.4. De aangemelde instantie kan bovendien onaangekondigde bezoeken brengen aan de fabrikant. Over de noodzaak en frequentie van dergelijke extra bezoeken beslist de aangemelde instantie op basis van een door haar gehanteerd bezoekcontrolesysteem. Hierbij wordt in het bijzonder gelet op:
—
de resultaten van vorige controlebezoeken,
—
de noodzaak erop toe te zien dat corrigerende maatregelen ook daadwerkelijk worden uitgevoerd,
—
in voorkomend geval, aan de goedkeuring van het systeem verbonden speciale voorwaarden,
—
belangrijke wijzigingen in de productieorganisatie, -maatregelen of -technieken.
Bij die bezoeken kan de aangemelde instantie zo nodig testen verrichten of laten verrichten om zich van de goede werking van het kwaliteitssysteem te vergewissen. Zij verstrekt de fabrikant een verslag van het bezoek en, voorzover van toepassing, een testrapport.
4. De fabrikant of zijn gemachtigde houdt gedurende een periode van tien jaar na de laatste fabricagedatum de volgende gegevens ter beschikking van de nationale autoriteiten:
—
de in punt 2.1 bedoelde documentatie,
```

### eu-machinery-directive-2006-42 p-7363ea3b486eefc7ab840cc3 (context by lk-2dbccae1-465a-4657-90f2-4c624b1bb0c2)

```text
—
de in punt 2.4, derde en vierde alinea, en in de punten 3.3 en 3.4 bedoelde beslissingen en verslagen van de aangemelde instantie.
BIJLAGE XI
Door de lidstaten in acht te nemen minimumcriteria voor de aanmelding van instanties
1. De keuringsinstantie, de directeur ervan en het met de keuring belaste personeel mogen niet de ontwerper, de fabrikant, de leverancier of de installateur zijn van de machines die zij keuren, noch de gemachtigde van een der genoemde personen. Zij mogen bij het ontwerp, de bouw, de verkoop of het onderhoud van deze machines noch rechtstreeks, noch als gemachtigden van de betrokken partijen optreden. Een eventuele uitwisseling van technische informatie tussen fabrikant en keuringsinstantie wordt door deze bepaling niet uitgesloten.
2. De keuringsinstantie en het personeel voeren de keuring met de grootste mate van beroepsintegriteit en technische bekwaamheid uit; zij moeten vrij zijn van elke pressie en beïnvloeding, met name van financiële aard, die hun beoordeling of de uitslagen van hun keuring kan beïnvloeden, inzonderheid van personen of groepen van personen die belang hebben bij de resultaten van de keuring.
3. De keuringsinstantie moet voor iedere categorie machines waarvoor zij is aangemeld, over personeel met toereikende en relevante technische kennis en ervaring beschikken om de beoordeling van de overstemming te kunnen verrichten. Zij moet de nodige middelen hebben om de met de uitvoering van de keuringen verbonden technische en administratieve taken op passende wijze te vervullen; tevens moet zij toegang hebben tot het nodige materieel voor bijzondere keuringen.
4. Het met keuringen belaste personeel moet:
—
een goede technische en beroepsopleiding hebben genoten,
—
een behoorlijke kennis bezitten van de voorschriften betreffende de keuringen die het verricht en voldoende ervaring met deze keuringen hebben,
—
de vereiste bekwaamheid bezitten om op grond van de verrichte keuringen verklaringen, processen-verbaal en rapporten op te stellen.
5. De onafhankelijkheid van het personeel dat met de keuringen is belast, moet zijn gewaarborgd. De bezoldiging van een functionaris mag niet afhangen van het aantal keuringen dat hij verricht, noch van de uitslag van deze keuringen.
6. De keuringsinstantie moet een aansprakelijkheidsverzekering afsluiten, tenzij de wettelijke aansprakelijkheid op basis van het nationale recht door de staat wordt gedekt of de keuringen rechtstreeks door de lidstaat worden verricht.
7. Het personeel van de keuringsinstantie is gebonden aan het beroepsgeheim ten aanzien van al hetgeen het bij de uitoefening van zijn taak in het kader van de richtlijn of van de bepalingen van nationaal recht die daaraan uitvoering geven, ter kennis is gekomen (behalve tegenover de ter zake bevoegde overheidsinstanties van de staat waarin de keuringsinstantie haar werkzaamheden uitoefent).
8. De aangemelde instanties nemen deel aan de coördinerende werkzaamheden. Zij nemen ook rechtstreeks deel aan of zijn vertegenwoordigd in het overleg betreffende de Europese normalisatie, of zorgen ervoor dat zij van de toepasselijke normen op de hoogte zijn.
9. De lidstaten kunnen alle maatregelen treffen die zij noodzakelijk achten om ervoor te zorgen dat, wanneer de activiteiten van een aangemelde instantie worden beëindigd, de dossiers van de cliënten van die instantie aan een andere instantie worden overgedragen of ter beschikking worden gesteld van de lidstaat die de instantie heeft aangemeld.
BIJLAGE XII
```

### eu-machinery-regulation-2023-1230 p-2fea25b6d33a34e80a7239de (cited by lk-404980b2-0c3f-4eeb-a680-8ac2471f3925, lk-83857e1d-373e-4369-b047-8065c90604f2)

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

### eu-machinery-regulation-2023-1230 p-24c709e37d5afc75239b913d (cited by lk-5c8abf8d-863c-4368-8525-c86d6c281348, lk-770c9cbe-784f-4572-9cdf-0eb09d6e8d36, lk-a5d208cb-058f-462f-8db5-15e14d64a051)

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

### eu-machinery-regulation-2023-1230 p-edb65e5d714e93ece1711b83 (cited by lk-5c8abf8d-863c-4368-8525-c86d6c281348, lk-770c9cbe-784f-4572-9cdf-0eb09d6e8d36, lk-a5d208cb-058f-462f-8db5-15e14d64a051)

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

### eu-machinery-regulation-2023-1230 p-e9733704d0f33a86c6bef379 (context by lk-770c9cbe-784f-4572-9cdf-0eb09d6e8d36)

```text
a)
zijn of haar naam en adres en de gegevens ter identificatie van het betrokken certificaat van EU-typeonderzoek;
b)
de bevestiging dat er geen wijzigingen zijn aangebracht aan het goedgekeurde type bedoeld in punt 7.2, met inbegrip van materialen, onderdelen en subassemblages, noch aan de relevante geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties of andere toegepaste technische specificaties;
c)
de bevestiging dat er geen verandering is geweest in de stand van de techniek bedoeld in punt 7.3; en
d)
indien nog niet verstrekt, kopieën van de huidige producttekeningen en -foto’s, de productmarkering en informatie.
Als de aangemelde instantie heeft bevestigd dat er geen wijziging is aangebracht aan het goedgekeurde type bedoeld in punt 7.2, en dat zich geen verandering heeft voorgedaan in de stand van de techniek bedoeld in punt 7.3, moet de vereenvoudigde evaluatieprocedure worden toegepast en worden de onderzoeken en tests bedoeld in punt 7.5 niet uitgevoerd. In dat geval moet de aangemelde instantie het certificaat van EU-typeonderzoek verlengen.
De kosten die aan de verlenging verbonden zijn, moeten in verhouding staan tot de administratieve lasten die de vereenvoudigde procedure met zich meebrengt.
Indien de aangemelde instantie oordeelt dat zich een verandering in de stand van de techniek bedoeld in punt 7.3 heeft voorgedaan, moet de procedure van punt 7.5 van toepassing zijn.
7.7. Indien de aangemelde instantie naar aanleiding van de evaluatie tot de conclusie komt dat het certificaat van EU-typeonderzoek niet langer geldig is, moet de instantie het certificaat intrekken en moet de fabrikant het in de handel brengen van de machine of het verwante product in kwestie stoppen.
8.
Elke aangemelde instantie moet de autoriteit die haar heeft aangemeld, op de hoogte brengen van de door haar afgegeven of ingetrokken certificaten van EU-typeonderzoek en/of aanvullingen daarop, en moet de autoriteit die haar heeft aangemeld, op gezette tijden of op verzoek een lijst verstrekken van geweigerde, geschorste of anderszins beperkte certificaten en/of aanvullingen daarop.
Elke aangemelde instantie moet de andere aangemelde instanties op de hoogte brengen van de door haar geweigerde, ingetrokken, geschorste of anderszins beperkte certificaten van EU-typeonderzoek en/of aanvullingen daarop alsmede, op verzoek, van de door haar verstrekte certificaten van EU-typeonderzoek en/of aanvullingen daarop.
De Commissie, de lidstaten en de andere aangemelde instanties kunnen op verzoek een kopie van de certificaten van EU-typeonderzoek en aanvullingen daarop ontvangen. De Commissie en de lidstaten kunnen op verzoek een kopie van de technische documentatie en de resultaten van het door de aangemelde instantie verrichte onderzoek ontvangen.
De aangemelde instantie moet een kopie van het certificaat van EU-typeonderzoek, de bijlagen en aanvullingen, alsook het technisch dossier, met inbegrip van de door de fabrikant overgelegde documentatie, bewaren voor een periode van vijf jaar na het einde van de geldigheidsduur van dat certificaat.
9.
De fabrikant houdt tot ten minste tien jaar na het in de handel brengen of in bedrijf stellen van de machine of het verwante product een kopie van het certificaat van EU-typeonderzoek, de bijlagen en aanvullingen, samen met de technische documentatie, ter beschikking van de nationale autoriteiten.
10.
```

### eu-machinery-regulation-2023-1230 p-399e6c6ef5accefd2a2a9def (context by lk-83857e1d-373e-4369-b047-8065c90604f2)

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

### eu-machinery-directive-2006-42 p-02d6bc769327c8c4a8ac2767 (context by lk-a11d26e2-13c4-4d58-ae64-a22fec451169)

```text
2. Kwaliteitssysteem
2.1. De fabrikant of zijn gemachtigde vraagt bij een aangemelde instantie van zijn keuze een evaluatie van zijn kwaliteitssysteem aan.
Deze aanvraag bevat de volgende gegevens:
—
naam en adres van de fabrikant en, in voorkomend geval, diens gemachtigde,
—
de plaatsen van ontwerp, fabricage, inspectie, testen en opslag van de machines,
—
het in bijlage VII, onder A, beschreven technisch dossier voor één model van elke van de in bijlage IV opgesomde categorieën machines die hij wil gaan fabriceren,
—
de documentatie over het kwaliteitssysteem,
—
een schriftelijke verklaring dat er geen gelijkluidende aanvraag bij een andere aangemelde instantie is ingediend.
2.2. Het kwaliteitssysteem moet waarborgen dat de machines in overeenstemming zijn met de bepalingen van deze richtlijn. Alle door de fabrikant gevolgde beginselen, eisen en bepalingen moeten systematisch en ordelijk worden aangegeven in een documentatie van schriftelijk vastgelegde maatregelen, procedures en instructies. De documentatie over het kwaliteitssysteem moet ervoor zorgen dat de kwaliteits- en proceduremaatregelen, zoals kwaliteitsprogramma's, -plannen, -handleidingen en -rapporten, door iedereen op dezelfde manier kunnen worden geïnterpreteerd.
De documentatie bevat met name een deugdelijke beschrijving van:
—
de kwaliteitsdoelstellingen, het organisatieschema en de verantwoordelijkheden en bevoegdheden van de bedrijfsleiding met betrekking tot het ontwerp en de kwaliteit van de machines,
—
de technische specificaties van het ontwerp, met inbegrip van de normen die zullen worden toegepast en, indien de in artikel 7, lid 2, bedoelde normen niet volledig worden toegepast, de middelen die worden aangewend om te waarborgen dat aan de essentiële gezondheids- en veiligheidseisen van deze richtlijn wordt voldaan,
—
```

