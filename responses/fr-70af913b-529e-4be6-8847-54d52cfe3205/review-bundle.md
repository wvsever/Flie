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
  "seconds": 8.7,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.2,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 }
]
```

## lk-04cc2fe6-f279-40a9-bd8a-f5a88cb404fd

- inputSha256: `63a527d78b581a638989b835fea312d1d58891ed77ae3b6e42213f0b72611d1f`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-fff7c8a98c7819f6fd41f516 (context), eu-construction-products-regulation-2024-3110/p-253acc0e8d77aa4617161de9 (cited), eu-construction-products-regulation-2024-3110/p-dc2bcc035e3649de27cfdbbe (context)

```json
{"schemaVersion":"1.1.0","id":"lk-04cc2fe6-f279-40a9-bd8a-f5a88cb404fd","kind":"obligation","title":"CPR Article 42: notification of third-party assessment bodies","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-253acc0e8d77aa4617161de9","quote":"1. De instanties die bevoegd zijn om taken van derden uit te voeren bij de beoordeling en verificatie van de prestaties, de beoordeling van conformiteit en van de verificatie van berekeningen van de ecologische duurzaamheid in het kader van deze verordening, worden door de lidstaten bij de Commissie en de andere lidstaten aangemeld."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-253acc0e8d77aa4617161de9","quote":"2. De lidstaten brengen de Commissie op de hoogte van hun procedures voor de beoordeling en aanmelding van de instanties die moeten worden gemachtigd om die taken uit te voeren en voor het toezicht op aangemelde instanties, en van eventuele wijzigingen daarvan. De Commissie maakt die informatie voor het publiek beschikbaar."}],"actor":{"text":"Member State","evidenceIds":["e1","e2"]},"action":{"text":"Notify eligible third-party assessment bodies to the Commission and other Member States and inform the Commission of assessment, notification and supervision procedures and changes.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-0be9fc16-2159-40df-af0c-80227d650033

- inputSha256: `ce564f509ea6ea6fda6aaea4dad091c7476b392e892988e12987832399b5b49f`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-ff1d49f8abf73d2145c49779 (context), eu-construction-products-regulation-2024-3110/p-e0dbc2e8959ee255a2afb566 (cited), eu-construction-products-regulation-2024-3110/p-ed9b0c42d5afa658d4fe387d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0be9fc16-2159-40df-af0c-80227d650033","kind":"deadline","title":"CPR Article 39: TAB change notification","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-e0dbc2e8959ee255a2afb566","quote":"De TBI’s stellen de aanwijzende autoriteit onverwijld en uiterlijk binnen 15 dagen in kennis van alle wijzigingen die van invloed kunnen zijn op hun conformiteit met de in dit hoofdstuk vastgestelde eisen of op hun vermogen om aan hun verplichtingen uit hoofde van deze verordening te voldoen."}],"actor":{"text":"Technical assessment body (TAB)","evidenceIds":["e1"]},"action":{"text":"Notify designating authority of changes potentially affecting conformity or ability to discharge duties.","evidenceIds":["e1"]},"timing":[{"text":"Without delay and at latest within 15 days.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.","Verify Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates before applying requirements. A contractor is not automatically an economic operator subject to every manufacturer duty. No verified product-specific effective period or executable rule."]}
```

## lk-1ce702a8-596d-4c11-b7ac-684ada59fb32

- inputSha256: `2b11ca8d133f44ff77c922f586d4f39074119cdba0e98cc768a7d7c9349e1b6f`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-dc2bcc035e3649de27cfdbbe (context), eu-construction-products-regulation-2024-3110/p-a8abf4558bd76060edeb0bc1 (cited), eu-construction-products-regulation-2024-3110/p-3dc8a8b8e264d56c461bc141 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1ce702a8-596d-4c11-b7ac-684ada59fb32","kind":"obligation","title":"CPR Article 44(6): entity-specific assessment","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a8abf4558bd76060edeb0bc1","quote":"6. De aanmeldende autoriteit beoordeelt, ook wanneer de aanmeldende autoriteit de nationale accreditatie-instantie is, enkel de specifieke conformiteitsbeoordelingsinstantie die om aanmelding verzoekt en neemt de capaciteiten of het personeel van moeder- of zusterondernemingen niet in aanmerking. De aanmeldende autoriteit beoordeelt die instantie ten aanzien van alle relevante vereisten en beoordelings- en verificatietaken van derden."}],"actor":{"text":"Notifying authority","evidenceIds":["e1"]},"action":{"text":"Assess only the specific applicant conformity assessment body, without counting capabilities or personnel of parent or sister companies, against the relevant requirements and tasks.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-4ffb51f6-3b36-47e1-a4aa-3bac6ce2527a

- inputSha256: `ee702141760f7007d02015f752ec5133c3fab0f7ab69f8a9693cda355880e8e2`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-9456f76bc505830a91f668b2 (context), eu-construction-products-regulation-2024-3110/p-ff1d49f8abf73d2145c49779 (cited), eu-construction-products-regulation-2024-3110/p-e0dbc2e8959ee255a2afb566 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4ffb51f6-3b36-47e1-a4aa-3bac6ce2527a","kind":"obligation","title":"CPR Article 38(1): single designating authority","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-ff1d49f8abf73d2145c49779","quote":"1. Lidstaten die TBI’s wensen aan te wijzen, wijzen één enkele aanwijzende autoriteit aan die verantwoordelijk is voor het opzetten en uitvoeren van de nodige procedures voor de beoordeling en aanwijzing van TBI’s. De aanwijzende autoriteiten voldoen aan de eisen voor aanmeldende autoriteiten van artikel 43, lid 1, en artikel 44. De lidstaten kunnen de in artikel 43 bedoelde aanmeldende autoriteit aanwijzen als de aanwijzende autoriteit. De aanwijzende autoriteit komt niet in aanmerking voor aanwijzing overeenkomstig artikel 39, lid 1."}],"actor":{"text":"Member State wishing to designate technical assessment bodies","evidenceIds":["e1"]},"action":{"text":"Designate one authority responsible for the procedures for assessing and designating technical assessment bodies.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-711af41a-cd20-4364-8ed6-3cceeb0a228a

- inputSha256: `55e706568bc42c1b509d405b62f03a241e8983e5b03200bfd298d9a7a8f840ed`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-872114254dfcfc4bfda1cec6 (context), eu-construction-products-regulation-2024-3110/p-de20915c469f0b4fdbbae754 (cited), eu-construction-products-regulation-2024-3110/p-922a10133861cde4cf198c57 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-711af41a-cd20-4364-8ed6-3cceeb0a228a","kind":"deadline","title":"CPR Article 34(2): EAD validity for technical assessment","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-de20915c469f0b4fdbbae754","quote":"2. Na de bekendmaking overeenkomstig lid 1 van dit artikel kan een Europees beoordelingsdocument overeenkomstig artikel 37 gedurende een periode van tien jaar als basis voor een Europese technische beoordeling worden gebruikt, tenzij het referentienummer van het Europees beoordelingsdocument uit het Publicatieblad van de Europese Unie is geschrapt of dat Europees beoordelingsdocument op grond van artikel 31, lid 6, niet langer wordt gebruikt. De organisatie van TBI’s kan in het laatste jaar van die periode besluiten het Europees beoordelingsdocument ter verlenging voor te leggen. In dat geval beoordeelt de Commissie het Europees beoordelingsdocument opnieuw overeenkomstig lid 1 van dit artikel."}],"actor":{"text":"Technical assessment body","evidenceIds":["e1"]},"action":{"text":"Use a published EAD as the basis for European technical assessment during its applicable period.","evidenceIds":["e1"]},"exceptions":[{"text":"Unless the reference has been withdrawn or the EAD is no longer used under Article 31(6).","evidenceIds":["e1"]}],"timing":[{"text":"Ten years following publication; the organisation of TABs can submit it for extension in the final year.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-8f8dd43a-99a7-45e8-a3f1-0ab55d6a25f4

- inputSha256: `3fbd6120f249c0a8faa3b678567377ffce7d548034093254c0c9b53d127585d5`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-dc2bcc035e3649de27cfdbbe (context), eu-construction-products-regulation-2024-3110/p-a8abf4558bd76060edeb0bc1 (cited), eu-construction-products-regulation-2024-3110/p-3dc8a8b8e264d56c461bc141 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8f8dd43a-99a7-45e8-a3f1-0ab55d6a25f4","kind":"prohibition","title":"CPR Article 44(4): separation of notifying authority and assessment activities","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a8abf4558bd76060edeb0bc1","quote":"4. De aanmeldende autoriteit biedt geen activiteiten aan of verricht geen activiteiten die worden uitgevoerd door aangemelde instanties en verleent geen adviesdiensten op commerciële basis of in concurrentie."}],"actor":{"text":"Notifying authority","evidenceIds":["e1"]},"action":{"text":"Do not offer or perform activities carried out by notified bodies or provide commercial or competing consultancy services.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7e8f20a-1bc4-46da-8d70-000000000001

- inputSha256: `4127b5dafb48e90a27bb9957a32eecfc13019d62b306b0545c6bd3235254d7be`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-a5182ed3f883f085b3de1ec0 (context), eu-construction-products-regulation-2024-3110/p-fff7c8a98c7819f6fd41f516 (cited), eu-construction-products-regulation-2024-3110/p-253acc0e8d77aa4617161de9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7e8f20a-1bc4-46da-8d70-000000000001","kind":"obligation","title":"CPR Article 41(2): public assessment document access","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-fff7c8a98c7819f6fd41f516","quote":"ervoor zorgen dat vastgestelde Europese beoordelingsdocumenten en verwijzingen naar Europese technische beoordelingen openbaar beschikbaar zijn."}],"actor":{"text":"Organisation of technical assessment bodies","evidenceIds":["e1"]},"action":{"text":"Ensure adopted European assessment documents and references to European technical assessments are publicly available.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","These institutional duties do not automatically apply to construction contractors. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7e8f20a-1bc4-46da-8d70-000000000002

- inputSha256: `dc2d00c067fb9161dca9b200a16777b77f90028f859016a2416e4ef3108dc5b6`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-a5182ed3f883f085b3de1ec0 (context), eu-construction-products-regulation-2024-3110/p-fff7c8a98c7819f6fd41f516 (cited), eu-construction-products-regulation-2024-3110/p-253acc0e8d77aa4617161de9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7e8f20a-1bc4-46da-8d70-000000000002","kind":"obligation","title":"CPR Article 41(3): assessment body contributions","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-fff7c8a98c7819f6fd41f516","quote":"3. De lidstaten zorgen ervoor dat de TBI’s adequaat met financiële en personele middelen bijdragen aan de organisatie van TBI’s. De organisatie van TBI’s stelt de bijdrage van elke TBI vast, die evenredig is, rekening houdend met de jaarlijkse begroting of omzet van elke TBI met betrekking tot haar activiteiten als TBI."}],"actor":{"text":"Member State and organisation of technical assessment bodies","evidenceIds":["e1"]},"action":{"text":"Ensure adequate financial and personnel contributions by technical assessment bodies; determine each contribution proportionately to its annual budget or turnover from technical assessment body activities.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","These institutional duties do not automatically apply to construction contractors. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7e8f20a-1bc4-46da-8d70-000000000003

- inputSha256: `a4362800e60f5fb328a8b7716c6ddfbc05916b1df21ad2d406761c61f5de5f3b`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-a5182ed3f883f085b3de1ec0 (context), eu-construction-products-regulation-2024-3110/p-fff7c8a98c7819f6fd41f516 (cited), eu-construction-products-regulation-2024-3110/p-253acc0e8d77aa4617161de9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7e8f20a-1bc4-46da-8d70-000000000003","kind":"prohibition","title":"CPR Article 41(4): decision-making weight","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-fff7c8a98c7819f6fd41f516","quote":"4. Het gewicht van de organisatie van TBI’s in het besluitvormingsproces mag niet afhankelijk zijn van de financiële bijdrage van de TBI’s, het aantal ontwikkelde Europese beoordelingsdocumenten of het aantal door hen afgegeven Europese technische beoordelingen."}],"actor":{"text":"Organisation of technical assessment bodies","evidenceIds":["e1"]},"action":{"text":"Do not tie the specified decision-making weight to financial contributions, number of European assessment documents developed or European technical assessments issued.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","These institutional duties do not automatically apply to construction contractors. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7e8f20a-1bc4-46da-8d70-000000000004

- inputSha256: `68cffea1f14a83b059c8dae8fc1326d7e2daf94a17a84be79262b24496df7b7e`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-3dc8a8b8e264d56c461bc141 (context), eu-construction-products-regulation-2024-3110/p-f5b1c117cb4a049ea8da5704 (cited), eu-construction-products-regulation-2024-3110/p-7ad1adcf382dcec289e435cd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7e8f20a-1bc4-46da-8d70-000000000004","kind":"obligation","title":"CPR Article 46(2–3): legal personality and independence","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-f5b1c117cb4a049ea8da5704","quote":"2. Een conformiteitsbeoordelingsinstantie is naar het nationale recht van een lidstaat opgericht en heeft rechtspersoonlijkheid."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-f5b1c117cb4a049ea8da5704","quote":"3. Een conformiteitsbeoordelingsinstantie is een derde partij die onafhankelijk is van de door haar beoordeelde organisaties of producten."},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-f5b1c117cb4a049ea8da5704","quote":"Zij heeft geen zakelijke banden met organisaties die een belang hebben in de producten die zij beoordeelt, in het bijzonder fabrikanten, hun handelspartners en hun investeerders met aandelen."},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-f5b1c117cb4a049ea8da5704","quote":"Een instantie die lid is van een ondernemersorganisatie en/of een vakorganisatie die ondernemingen vertegenwoordigt die betrokken zijn bij het ontwerp, de vervaardiging, levering, assemblage, het gebruik of het onderhoud van de door hen beoordeelde producten, kan echter als een dergelijke instantie worden beschouwd op voorwaarde dat haar onafhankelijkheid en de afwezigheid van belangenconflicten aangetoond worden. Dat sluit niet uit dat de instantie beoordelings- en verificatieactiviteiten voor concurrerende fabrikanten kan verrichten."}],"actor":{"text":"Conformity assessment body seeking notification","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Be established under national law of a Member State, have legal personality, act as an independent third party and avoid business links with organisations having interests in assessed products.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Membership of trade or professional organisations may be compatible where independence and absence of conflicts are demonstrated.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","These institutional duties do not automatically apply to construction contractors. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7e8f20a-1bc4-46da-8d70-000000000005

- inputSha256: `14f997a008e4f6f9d559faf3f4eb23b18da512dcb450d7871ce11a7637ea6182`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-3dc8a8b8e264d56c461bc141 (context), eu-construction-products-regulation-2024-3110/p-f5b1c117cb4a049ea8da5704 (cited), eu-construction-products-regulation-2024-3110/p-7ad1adcf382dcec289e435cd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7e8f20a-1bc4-46da-8d70-000000000005","kind":"prohibition","title":"CPR Article 46(4): non-delegable decisions","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-f5b1c117cb4a049ea8da5704","quote":"Een conformiteitsbeoordelingsinstantie delegeert de vaststelling van en het toezicht op interne procedures, algemeen beleid, gedragscodes of andere interne regels, de toewijzing van haar personeel aan specifieke taken en de conformiteitsbeoordelingsbeslissingen niet aan een onderaannemer of dochteronderneming."}],"actor":{"text":"Conformity assessment body","evidenceIds":["e1"]},"action":{"text":"Do not delegate establishment or oversight of internal procedures, general policies, codes of conduct or other internal rules, personnel task allocation or conformity assessment decisions to a subcontractor or subsidiary.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","These institutional duties do not automatically apply to construction contractors. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7e8f20a-1bc4-46da-8d70-000000000006

- inputSha256: `222ff3f5528ea5ccd68768494de19b4cc68f7619b18b21a6bae7e53cea9e3244`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-3dc8a8b8e264d56c461bc141 (context), eu-construction-products-regulation-2024-3110/p-f5b1c117cb4a049ea8da5704 (cited), eu-construction-products-regulation-2024-3110/p-7ad1adcf382dcec289e435cd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7e8f20a-1bc4-46da-8d70-000000000006","kind":"obligation","title":"CPR Article 46(5–6): technical capability and impartiality","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-f5b1c117cb4a049ea8da5704","quote":"5. Conformiteitsbeoordelingsinstanties en hun personeel voeren de taken van derden bij het beoordelings- en verificatieproces uit met de grootste mate van beroepsintegriteit en met de vereiste technische bekwaamheid op het specifieke gebied. Zij zijn vrij van elke druk en beïnvloeding, met name van financiële aard, die hun oordeel of de resultaten van hun beoordelings- of verificatieactiviteiten kunnen beïnvloeden, inzonderheid van personen of groepen van personen die belang hebben bij de resultaten van die activiteiten."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-f5b1c117cb4a049ea8da5704","quote":"6. Een conformiteitsbeoordelingsinstantie is in staat alle taken van derden bij het beoordelings- en verificatieproces te verrichten die haar overeenkomstig bijlage IX zijn toegewezen en waarvoor zij is aangemeld, ongeacht of die taken door de conformiteitsbeoordelingsinstantie zelf of namens haar en onder haar verantwoordelijkheid worden verricht."}],"actor":{"text":"Conformity assessment body and personnel","evidenceIds":["e1","e2"]},"action":{"text":"Perform third-party assessment and verification tasks with professional integrity and technical competence, free from influence; retain capability for all notified Annex IX tasks even when performed on its behalf.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","These institutional duties do not automatically apply to construction contractors. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7e8f20a-1bc4-46da-8d70-000000000007

- inputSha256: `985e67110c41913d73f5f51679f8c9ec72e364847a8706a66d5c9db4bd4237a1`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-7ad1adcf382dcec289e435cd (context), eu-construction-products-regulation-2024-3110/p-84b89dfc03d1a457dff08ee5 (cited), eu-construction-products-regulation-2024-3110/p-4f599afffbb4e160e736ef7c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7e8f20a-1bc4-46da-8d70-000000000007","kind":"obligation","title":"CPR Article 46(10): liability insurance","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-84b89dfc03d1a457dff08ee5","quote":"10. Een conformiteitsbeoordelingsinstantie sluit een aansprakelijkheidsverzekering af, tenzij de wettelijke aansprakelijkheid op basis van het nationale recht door de lidstaat wordt gedekt of de lidstaat zelf rechtstreeks verantwoordelijk is voor de verrichte beoordeling of verificatie."}],"actor":{"text":"Conformity assessment body","evidenceIds":["e1"]},"action":{"text":"Obtain liability insurance.","evidenceIds":["e1"]},"exceptions":[{"text":"Where the Member State covers statutory liability under national law or is directly responsible for the assessment or verification.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","These institutional duties do not automatically apply to construction contractors. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7e8f20a-1bc4-46da-8d70-000000000008

- inputSha256: `4e9338945e0a0fef4e49db67b70b55915b82d6bf03cdd32753d43a73ac91b041`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-7ad1adcf382dcec289e435cd (context), eu-construction-products-regulation-2024-3110/p-84b89dfc03d1a457dff08ee5 (cited), eu-construction-products-regulation-2024-3110/p-4f599afffbb4e160e736ef7c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7e8f20a-1bc4-46da-8d70-000000000008","kind":"obligation","title":"CPR Article 46(11): professional secrecy","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-84b89dfc03d1a457dff08ee5","quote":"11. Het personeel van de conformiteitsbeoordelingsinstantie is gebonden aan het beroepsgeheim ten aanzien van alle informatie waarvan het kennis neemt bij de uitoefening van de taken uit hoofde van bijlage IX, behalve ten opzichte van de aanmeldende autoriteiten en andere bevoegde nationale autoriteiten van de lidstaat waar de activiteiten plaatsvinden. Eigendomsrechten worden beschermd."}],"actor":{"text":"Conformity assessment body personnel","evidenceIds":["e1"]},"action":{"text":"Maintain professional secrecy for information acquired while performing Annex IX tasks and protect property rights.","evidenceIds":["e1"]},"exceptions":[{"text":"Disclosure to notifying authorities and other competent national authorities in the Member State where the activities occur.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","These institutional duties do not automatically apply to construction contractors. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7e8f20a-1bc4-46da-8d70-000000000009

- inputSha256: `6d60ceccc70412ad10a60190fb97962b45a37c9375c3eaa6528336b8d56d28d1`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-84b89dfc03d1a457dff08ee5 (context), eu-construction-products-regulation-2024-3110/p-4f599afffbb4e160e736ef7c (cited), eu-construction-products-regulation-2024-3110/p-b33027f181c289cc52dfb216 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7e8f20a-1bc4-46da-8d70-000000000009","kind":"reference","title":"CPR Article 47: presumption of conformity of notified bodies","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-4f599afffbb4e160e736ef7c","quote":"Indien een conformiteitsbeoordelingsinstantie die moet worden gemachtigd om taken van derden uit te voeren binnen het beoordelings- en verificatieproces, aantoont dat zij voldoet aan de criteria van de toepasselijke geharmoniseerde normen waarvan de referentienummers in het Publicatieblad van de Europese Unie zijn bekendgemaakt, geharmoniseerde technische specificaties zoals bedoeld in artikel 5, Europese beoordelingsdocumenten, vrijwillige geharmoniseerde normen voor productvereisten waarvan de referentienummers overeenkomstig artikel 7, lid 5 of lid 6, in het Publicatieblad van de Europese Unie zijn bekendgemaakt of de in artikel 8, lid 1, bedoelde gemeenschappelijke specificaties, of delen daarvan, wordt zij geacht aan de eisen van artikel 46 te voldoen, voor zover de toepasselijke geharmoniseerde documenten die eisen bestrijken."}],"actor":{"text":"Conformity assessment body seeking authorisation","evidenceIds":["e1"]},"action":{"text":"Use demonstrated conformity with applicable published harmonised standards or listed technical documents as a presumption of conformity with Article 46 only to the extent those documents cover its requirements.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","These institutional duties do not automatically apply to construction contractors. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b89e8da3-c7f3-4f78-9ac8-000000000007

- inputSha256: `aef2d36e65778e36741095e91bbfa71af667b5221fcd8a77a4978f85d9a0e1c5`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-5afb8d1f2ddd39c471dbe48f (context), eu-construction-products-regulation-2024-3110/p-9302b8161d4f61fc358fbccf (cited), eu-construction-products-regulation-2024-3110/p-872114254dfcfc4bfda1cec6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b89e8da3-c7f3-4f78-9ac8-000000000007","kind":"obligation","title":"CPR Article 32(1–2): European assessment document procedure","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-9302b8161d4f61fc358fbccf","quote":"1. Bij de ontwikkeling en vaststelling van Europese beoordelingsdocumenten volgen individuele TBI’s en de organisatie van TBI’s de procedure van bijlage VI."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-9302b8161d4f61fc358fbccf","quote":"transparant zijn ten aanzien van de lidstaten, de betrokken fabrikant en andere fabrikanten of belanghebbenden die om informatie verzoeken;"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-9302b8161d4f61fc358fbccf","quote":"vertrouwelijke informatie alleen aan de Commissie vrijgeven wanneer dat nodig is om te beoordelen of een Europees beoordelingsdocument voldoet aan de wettelijke bepalingen en om het handelsgeheim en de vertrouwelijkheid te beschermen;"},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-9302b8161d4f61fc358fbccf","quote":"passende verplichte termijnen opgeven teneinde onnodige vertragingen te voorkomen;"},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-9302b8161d4f61fc358fbccf","quote":"een adequate deelname van de lidstaten en de Commissie mogelijk maken;"},{"id":"e6","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-9302b8161d4f61fc358fbccf","quote":"voor de fabrikant kosteneffectief zijn, en"},{"id":"e7","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-9302b8161d4f61fc358fbccf","quote":"voldoende collegialiteit en coördinatie tussen de voor het betrokken product aangemelde TBI’s waarborgen."}],"actor":{"text":"Technical assessment bodies and their organisation","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Follow Annex VI for development and adoption of European assessment documents, with transparency, controlled disclosure of confidential information, mandatory deadlines, participation of Member States and Commission, cost-effectiveness and coordination.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b89e8da3-c7f3-4f78-9ac8-000000000008

- inputSha256: `5fd1222e9f2a868407cda7c6d611c2d60092fc425e66c5cdcf69f0cba2cf4076`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-5afb8d1f2ddd39c471dbe48f (context), eu-construction-products-regulation-2024-3110/p-9302b8161d4f61fc358fbccf (cited), eu-construction-products-regulation-2024-3110/p-872114254dfcfc4bfda1cec6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b89e8da3-c7f3-4f78-9ac8-000000000008","kind":"obligation","title":"CPR Article 32(3): assessment document development costs","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-9302b8161d4f61fc358fbccf","quote":"3. De TBI’s dragen samen met de organisatie van TBI’s de volledige kosten voor de ontwikkeling en vaststelling van Europese beoordelingsdocumenten, tenzij de Commissie het initiatief tot de ontwikkeling neemt."}],"actor":{"text":"Technical assessment bodies and their organisation","evidenceIds":["e1"]},"action":{"text":"Bear the full costs of developing and adopting European assessment documents.","evidenceIds":["e1"]},"exceptions":[{"text":"Unless the Commission initiates development.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b89e8da3-c7f3-4f78-9ac8-000000000009

- inputSha256: `6b50a86440aa15fc0c29a58834f6d753099f154afad1dd7b1f8206ad1d4b8413`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-5afb8d1f2ddd39c471dbe48f (context), eu-construction-products-regulation-2024-3110/p-9302b8161d4f61fc358fbccf (cited), eu-construction-products-regulation-2024-3110/p-872114254dfcfc4bfda1cec6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b89e8da3-c7f3-4f78-9ac8-000000000009","kind":"obligation","title":"CPR Article 32(4): avoid unnecessary assessment document proliferation","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-9302b8161d4f61fc358fbccf","quote":"4. De TBI’s en de organisatie van TBI’s vermijden een wildgroei van Europese beoordelingsdocumenten wanneer er geen technische rechtvaardiging is om een onderscheid te maken tussen producten. Zij geven met name de voorkeur aan de uitbreiding van het toepassingsgebied van een bestaand Europees beoordelingsdocument boven het creëren van nieuwe Europese beoordelingsdocumenten."}],"actor":{"text":"Technical assessment bodies and their organisation","evidenceIds":["e1"]},"action":{"text":"Avoid proliferation of European assessment documents where no technical justification exists for distinguishing products; prefer extending an existing document over creating a new one.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b89e8da3-c7f3-4f78-9ac8-000000000010

- inputSha256: `7088fdc1af3d16a71dc932e4d00eee28a09e225944b1887e50e44974cba64141`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-de20915c469f0b4fdbbae754 (context), eu-construction-products-regulation-2024-3110/p-922a10133861cde4cf198c57 (cited), eu-construction-products-regulation-2024-3110/p-7fb312e582b481c0a5eb78db (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b89e8da3-c7f3-4f78-9ac8-000000000010","kind":"reference","title":"CPR Article 35(1): European assessment document content","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-922a10133861cde4cf198c57","quote":"een beschrijving van het bestreken product of de bestreken productcategorie en het beoogde gebruik ervan, en"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-922a10133861cde4cf198c57","quote":"de lijst met essentiële kenmerken die relevant zijn voor het beoogde gebruik van het product of de productcategorie zoals overeengekomen tussen de fabrikant en de organisatie van TBI’s, alsook vooraf bepaalde essentiële milieukenmerken zoals vermeld in bijlage II en de methoden en criteria voor de beoordeling van de prestaties van het product of de productcategorie die verband houden met de in de lijst vermelde essentiële kenmerken."}],"actor":{"text":"Technical assessment bodies developing European assessment documents","evidenceIds":["e1","e2"]},"action":{"text":"Include product or category description, intended use, relevant essential characteristics agreed with the manufacturer, predetermined essential environmental characteristics and associated performance assessment methods and criteria.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b89e8da3-c7f3-4f78-9ac8-000000000011

- inputSha256: `582be5666387156970142df2e82f6c18dfc5e861394809d5fde54fe34536055f`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-de20915c469f0b4fdbbae754 (context), eu-construction-products-regulation-2024-3110/p-922a10133861cde4cf198c57 (cited), eu-construction-products-regulation-2024-3110/p-7fb312e582b481c0a5eb78db (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b89e8da3-c7f3-4f78-9ac8-000000000011","kind":"reference","title":"CPR Article 35(2): implementation guidance and interoperability","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-922a10133861cde4cf198c57","quote":"de technische details die nodig zijn voor de implementatie van de beoordelings- en verificatiesystemen die overeenkomstig de uit hoofde van artikel 10, lid 2, vastgestelde gedelegeerde handelingen moeten worden toegepast;"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-922a10133861cde4cf198c57","quote":"de richtsnoeren, met inbegrip van de technische details die nodig zijn voor het opstellen van algemene productinformatie, gebruiksaanwijzingen en veiligheidsinformatie zoals bedoeld in bijlage IV;"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-922a10133861cde4cf198c57","quote":"de richtsnoeren om te zorgen voor interoperabiliteit tussen de voor mensen en machines leesbare formaten voor de prestatie- en conformiteitsverklaring overeenkomstig lid 16, lid 2, punt b)."}],"actor":{"text":"Technical assessment bodies developing European assessment documents","evidenceIds":["e1","e2","e3"]},"action":{"text":"Include technical details for assessment and verification systems, Annex IV product, use and safety information guidance, and guidance for interoperability between human- and machine-readable performance and conformity declaration formats.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Check the authentic cross-reference as the archived wording reads 'lid 16, lid 2, punt b)'.","evidenceIds":["e1","e2","e3"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b89e8da3-c7f3-4f78-9ac8-000000000012

- inputSha256: `8a1fac15d9078e2ef9fc9d823618ebfb587a66a8c6def42ec0a762f73338b6a9`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-de20915c469f0b4fdbbae754 (context), eu-construction-products-regulation-2024-3110/p-922a10133861cde4cf198c57 (cited), eu-construction-products-regulation-2024-3110/p-7fb312e582b481c0a5eb78db (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b89e8da3-c7f3-4f78-9ac8-000000000012","kind":"obligation","title":"CPR Article 35(3): reuse existing essential characteristics","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-922a10133861cde4cf198c57","quote":"3. Wanneer de prestaties van het product op passende wijze kunnen worden beoordeeld onder verwijzing naar de essentiële kenmerken ervan, met inbegrip van beoordelingsmethoden en -criteria die daarvoor reeds in andere geharmoniseerde technische specificaties of andere Europese beoordelingsdocumenten zijn vastgesteld, worden die bestaande essentiële kenmerken en hun methoden en criteria opgenomen als onderdelen van het Europese beoordelingsdocument, tenzij het technisch noodzakelijk is om van die regel af te wijken."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-922a10133861cde4cf198c57","quote":"Indien toepasselijk zijn die beginselen ook van toepassing op overeenkomstig artikel 5, lid 5, vastgestelde drempelniveaus en prestatieklassen."}],"actor":{"text":"Technical assessment bodies developing European assessment documents","evidenceIds":["e1","e2"]},"action":{"text":"Reuse existing essential characteristics and assessment methods and criteria from harmonised technical specifications or other European assessment documents where they appropriately assess the product; apply the principle to threshold levels and performance classes where applicable.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Unless technical necessity requires deviation.","evidenceIds":["e1","e2"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-be836df1-42b0-4b0d-99d1-1b4ba5dab422

- inputSha256: `6c561ad24783a55eed9ee1c261149adeb9943a5679e97e7814d4dd439908bd06`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-922a10133861cde4cf198c57 (context), eu-construction-products-regulation-2024-3110/p-7fb312e582b481c0a5eb78db (cited), eu-construction-products-regulation-2024-3110/p-9456f76bc505830a91f668b2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-be836df1-42b0-4b0d-99d1-1b4ba5dab422","kind":"obligation","title":"CPR Article 36: formal objections to European assessment documents","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7fb312e582b481c0a5eb78db","quote":"1. Een lidstaat stelt de Commissie in kennis van al het volgende:"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7fb312e582b481c0a5eb78db","quote":"wanneer de lidstaat van mening is dat een Europees beoordelingsdocument niet geheel in overeenstemming is met de toepasselijke wettelijke voorschriften of niet voldoet aan de eisen waaraan moet worden voldaan in verband met de essentiële kenmerken die moeten worden bestreken met het oog op de fundamentele eisen voor bouwwerken zoals neergelegd in bijlage I en de vooraf bepaalde essentiële milieukenmerken zoals vermeld in bijlage II;"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7fb312e582b481c0a5eb78db","quote":"wanneer hij van mening is dat een Europees beoordelingsdocument aanleiding geeft tot grote bezorgdheid voor de gezondheid en veiligheid van personen, de bescherming van het milieu of de consumentenbescherming;"},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7fb312e582b481c0a5eb78db","quote":"wanneer hij van mening is dat een Europees beoordelingsdocument niet voldoet aan de vereisten van artikel 31, lid 1."},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7fb312e582b481c0a5eb78db","quote":"De betrokken lidstaat motiveert zijn standpunten. De Commissie raadpleegt de andere lidstaten over de door de betrokken lidstaat aan de orde gestelde kwesties."}],"actor":{"text":"Member State","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Notify the Commission of the specified objections to European assessment documents and give reasons.","evidenceIds":["e1","e2","e3","e4","e5"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-d4b8e3cc-7e64-47f3-95cb-5057dd2fb928

- inputSha256: `caf7981f0a8f9b7429ba31f0003ec199dc4b4a5c19ebdbb191261d6f7ac13284`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-84e8025ecc55928f351bd65f (context), eu-construction-products-regulation-2024-3110/p-beeea5eba69581b7c5cfa682 (cited), eu-construction-products-regulation-2024-3110/p-320a8505a42e5bb00e5bee08 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d4b8e3cc-7e64-47f3-95cb-5057dd2fb928","kind":"deadline","title":"CPR Article 4(2): harmonisation work plan publication","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-beeea5eba69581b7c5cfa682","quote":"De Commissie maakt het eerste werkplan uiterlijk op 8 januari 2026 bekend."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-beeea5eba69581b7c5cfa682","quote":"De Commissie vernieuwt en actualiseert het werkplan ten minste om de drie jaar. Zij maakt het werkplan voor de volgende periode van drie jaar, een jaar voordat het actuele werkplan afloopt, bekend."}],"actor":{"text":"Commission","evidenceIds":["e1","e2"]},"action":{"text":"Publish, renew and update the harmonised technical specification work plan.","evidenceIds":["e1","e2"]},"timing":[{"text":"First plan by 8 January 2026; renew and update at least every three years; publish the next three-year plan one year before expiry of the current plan.","evidenceIds":["e1","e2"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-b9cbda1ceed651839f59458d4f602379. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-construction-products-regulation-2024-3110 p-fff7c8a98c7819f6fd41f516 (cited by lk-04cc2fe6-f279-40a9-bd8a-f5a88cb404fd, lk-b7e8f20a-1bc4-46da-8d70-000000000001, lk-b7e8f20a-1bc4-46da-8d70-000000000002, lk-b7e8f20a-1bc4-46da-8d70-000000000003)

```text
i)
de uitvoering van de bovengenoemde taken;
ii)
de toewijzing van taken voor de ontwikkeling van Europese beoordelingsdocumenten aan de TBI’s;
iii)
de evenwichtige geografische taakverdeling tussen TBI’s;
iv)
de voor elk Europees beoordelingsdocument afgegeven Europese technische beoordelingen, met inbegrip van de geografische spreiding van de betrokken TBI’s en van de fabrikanten die de documenten ontvangen, en
v)
de prestaties en de onafhankelijkheid van TBI’s, en
i)
ervoor zorgen dat vastgestelde Europese beoordelingsdocumenten en verwijzingen naar Europese technische beoordelingen openbaar beschikbaar zijn.
De organisatie van TBI’s zet voor de uitvoering van die taken een secretariaat op.
3. De lidstaten zorgen ervoor dat de TBI’s adequaat met financiële en personele middelen bijdragen aan de organisatie van TBI’s. De organisatie van TBI’s stelt de bijdrage van elke TBI vast, die evenredig is, rekening houdend met de jaarlijkse begroting of omzet van elke TBI met betrekking tot haar activiteiten als TBI.
4. Het gewicht van de organisatie van TBI’s in het besluitvormingsproces mag niet afhankelijk zijn van de financiële bijdrage van de TBI’s, het aantal ontwikkelde Europese beoordelingsdocumenten of het aantal door hen afgegeven Europese technische beoordelingen.
5. De Commissie wordt uitgenodigd om deel te nemen aan alle vergaderingen van de organisatie van TBI’s.
6. Aan de organisatie van TBI’s kan voor de uitvoering van de in lid 2 genoemde taken financiering van de Unie worden verstrekt. De Commissie kan de financiering van de organisatie van TBI’s, ongeacht of het om subsidies of openbare aanbestedingen gaat, afhankelijk stellen van de naleving van bepaalde in die taken vermelde organisatorische en prestatievereisten.
HOOFDSTUK VI
AANMELDENDE AUTORITEITEN EN AANGEMELDE INSTANTIES
```

### eu-construction-products-regulation-2024-3110 p-253acc0e8d77aa4617161de9 (cited by lk-04cc2fe6-f279-40a9-bd8a-f5a88cb404fd, lk-b7e8f20a-1bc4-46da-8d70-000000000001, lk-b7e8f20a-1bc4-46da-8d70-000000000002, lk-b7e8f20a-1bc4-46da-8d70-000000000003)

```text
Artikel 42
Aanmelding
1. De instanties die bevoegd zijn om taken van derden uit te voeren bij de beoordeling en verificatie van de prestaties, de beoordeling van conformiteit en van de verificatie van berekeningen van de ecologische duurzaamheid in het kader van deze verordening, worden door de lidstaten bij de Commissie en de andere lidstaten aangemeld.
2. De lidstaten brengen de Commissie op de hoogte van hun procedures voor de beoordeling en aanmelding van de instanties die moeten worden gemachtigd om die taken uit te voeren en voor het toezicht op aangemelde instanties, en van eventuele wijzigingen daarvan. De Commissie maakt die informatie voor het publiek beschikbaar.
```

### eu-construction-products-regulation-2024-3110 p-dc2bcc035e3649de27cfdbbe (context by lk-04cc2fe6-f279-40a9-bd8a-f5a88cb404fd, lk-1ce702a8-596d-4c11-b7ac-684ada59fb32, lk-8f8dd43a-99a7-45e8-a3f1-0ab55d6a25f4)

```text
Artikel 43
Aanmeldende autoriteiten
1. De lidstaten wijzen een aanmeldende autoriteit aan die verantwoordelijk is voor de instelling en uitvoering van de nodige procedures voor de beoordeling en aanmelding van de instanties die zullen worden gemachtigd om taken van derden uit te voeren bij het beoordelings- en verificatieproces voor de toepassing van deze verordening, en het toezicht op de aangemelde instanties, met inbegrip van hun naleving van de vereisten van de artikelen 46 en 48.
2. De lidstaten kunnen de beoordeling en het toezicht zoals bedoeld in lid 1 overeenkomstig Verordening (EG) nr. 765/2008 laten uitvoeren door hun nationale accreditatie-instantie zoals gedefinieerd in die verordening.
3. Indien de aanmeldende autoriteit de beoordeling, de aanmelding of het toezicht zoals bedoeld in lid 1 van dit artikel delegeert of op andere wijze toevertrouwt aan een instantie die geen overheidsinstantie is, is die instantie een rechtspersoon en voldoet zij mutatis mutandis aan de eisen die zijn vastgesteld in artikel 44. Bovendien treft die instantie maatregelen om de aansprakelijkheid voor haar activiteiten te dekken.
4. De aanmeldende autoriteit is volledig verantwoordelijk voor de door de in de leden 2 en 3 bedoelde instantie uitgevoerde taken.
```

### eu-construction-products-regulation-2024-3110 p-ff1d49f8abf73d2145c49779 (cited by lk-0be9fc16-2159-40df-af0c-80227d650033, lk-4ffb51f6-3b36-47e1-a4aa-3bac6ce2527a)

```text
Artikel 38
Aanwijzende autoriteiten
1. Lidstaten die TBI’s wensen aan te wijzen, wijzen één enkele aanwijzende autoriteit aan die verantwoordelijk is voor het opzetten en uitvoeren van de nodige procedures voor de beoordeling en aanwijzing van TBI’s. De aanwijzende autoriteiten voldoen aan de eisen voor aanmeldende autoriteiten van artikel 43, lid 1, en artikel 44. De lidstaten kunnen de in artikel 43 bedoelde aanmeldende autoriteit aanwijzen als de aanwijzende autoriteit. De aanwijzende autoriteit komt niet in aanmerking voor aanwijzing overeenkomstig artikel 39, lid 1.
2. Tenzij in dit hoofdstuk anders is bepaald, zijn de bepalingen die van toepassing zijn op aanmeldende autoriteiten en op aanmeldingsprocedures ook van toepassing op aanwijzende autoriteiten en op aanwijzingsprocedures.
```

### eu-construction-products-regulation-2024-3110 p-e0dbc2e8959ee255a2afb566 (cited by lk-0be9fc16-2159-40df-af0c-80227d650033, lk-4ffb51f6-3b36-47e1-a4aa-3bac6ce2527a)

```text
Artikel 39
Aanwijzing van, toezicht op en evaluatie van TBI’s
1. Via hun aanwijzende autoriteiten kunnen de lidstaten op hun grondgebied TBI’s aanwijzen voor een of meer in bijlage VII vermelde productfamilies. De lidstaten kunnen op hun grondgebied ook TBI’s aanwijzen als bevoegd voor opkomende of innovatieve producten die niet tot reeds bestaande in bijlage VII vermelde productfamilies behoren.
De lidstaten delen de Commissie de naam van de TBI, haar adres en de productfamilie of productfamilies waarvoor zij bevoegd is mee.
2. De Commissie kent aan elke aangemelde TBI een identificatienummer toe.
De Commissie maakt de lijst van uit hoofde van deze verordening aangewezen TBI’s langs elektronische weg openbaar en vermeldt hun identificatienummers, de productfamilies waarvoor zij zijn aangewezen en eventuele beperkingen zo nauwkeurig mogelijk.
De Commissie zorgt voor de bijwerking van die lijst.
3. De aanwijzende autoriteit houdt toezicht op de activiteiten en de bekwaamheid van de in hun respectieve lidstaat aangewezen TBI’s en, indien nodig, hun dochterondernemingen en onderaannemers, en beoordeelt die in het licht van de respectieve eisen van dit hoofdstuk. De aanwijzende autoriteit legt corrigerende maatregelen op aan TBI’s wanneer er sprake is van een inbreuk op deze verordening.
De lidstaten brengen de Commissie op de hoogte van hun nationale procedures voor de aanwijzing van TBI’s en voor het toezicht op hun activiteiten en bekwaamheid, en van alle wijzigingen in die informatie.
4. De TBI’s stellen de aanwijzende autoriteit onverwijld en uiterlijk binnen 15 dagen in kennis van alle wijzigingen die van invloed kunnen zijn op hun conformiteit met de in dit hoofdstuk vastgestelde eisen of op hun vermogen om aan hun verplichtingen uit hoofde van deze verordening te voldoen.
5. Op verzoek van de bevoegde aanwijzende autoriteit verstrekken de TBI’s alle relevante informatie en documenten die nodig zijn om die autoriteit, de Commissie en de lidstaten in staat te stellen te controleren of zij aan de eisen uit hoofde van deze verordening voldoen.
6. Indien een TBI niet langer voldoet aan de eisen van deze verordening, wordt de aanwijzing van die TBI voor de betrokken productfamilie door de aanwijzende autoriteit beperkt, geschorst of ingetrokken, afhankelijk van de mate waarin niet aan die eisen wordt voldaan. Indien een TBI de overeenkomstig lid 3 van dit artikel opgelegde corrigerende maatregelen herhaaldelijk niet in acht heeft genomen, kan de aanwijzende autoriteit de aanwijzing van die TBI beperken, schorsen of intrekken. De aanwijzende autoriteit stelt de Commissie en de andere lidstaten in kennis als een aanwijzing wordt beperkt, geschorst of ingetrokken. Artikel 53, lid 2, en artikel 54 zijn van toepassing.
```

### eu-construction-products-regulation-2024-3110 p-ed9b0c42d5afa658d4fe387d (context by lk-0be9fc16-2159-40df-af0c-80227d650033)

```text
Artikel 40
Voorschriften voor TBI’s
1. Een TBI is bevoegd tot en uitgerust voor het uitvoeren van de beoordeling met betrekking tot de productfamilies waarvoor zij is aangewezen. Het personeel dat besluiten neemt en ten minste de helft van het technisch bevoegde personeel is in dienst van de TBI uit hoofde van het nationale recht van de aanwijzende lidstaat.
2. De TBI voldoet binnen het toepassingsgebied van haar bevoegdheden aan de eisen in bijlage VIII. Artikel 46, leden 2 tot en met 5, artikel 46, lid 6, punten a) en b), artikel 46, leden 7, 8, 9 en 11, en artikel 47 zijn van toepassing.
3. Een TBI heeft haar organigram en de namen van de leden van haar interne besluitvormingsorganen voor het publiek beschikbaar gemaakt.
4. Een TBI neemt deel aan de activiteiten van de organisatie van TBI’s of zorgt ervoor dat haar beoordelingspersoneel over die activiteiten wordt geïnformeerd.
```

### eu-construction-products-regulation-2024-3110 p-a8abf4558bd76060edeb0bc1 (cited by lk-1ce702a8-596d-4c11-b7ac-684ada59fb32, lk-8f8dd43a-99a7-45e8-a3f1-0ab55d6a25f4)

```text
Artikel 44
Vereisten ten aanzien van aanmeldende autoriteiten
1. De aanmeldende autoriteit is zodanig opgericht dat zich geen belangenconflicten met aangemelde instanties voordoen.
2. De aanmeldende autoriteit is zodanig georganiseerd en functioneert zodanig dat de objectiviteit en onpartijdigheid van haar activiteiten gewaarborgd zijn.
3. De aanmeldende autoriteit is zodanig georganiseerd dat elk besluit in verband met de aanmelding van een instantie waaraan toestemming moet worden verleend om taken van derden uit te voeren bij het beoordelings- en verificatieproces, genomen wordt door bekwame personen die niet de beoordeling hebben verricht.
4. De aanmeldende autoriteit biedt geen activiteiten aan of verricht geen activiteiten die worden uitgevoerd door aangemelde instanties en verleent geen adviesdiensten op commerciële basis of in concurrentie.
5. De aanmeldende autoriteit waarborgt de vertrouwelijkheid van de verkregen informatie. Zij wisselt op verzoek echter informatie over aangemelde instanties uit met de Commissie, met de aanmeldende autoriteiten van andere lidstaten en met andere bevoegde nationale autoriteiten, die de vertrouwelijkheid van de ontvangen informatie waarborgen.
6. De aanmeldende autoriteit beoordeelt, ook wanneer de aanmeldende autoriteit de nationale accreditatie-instantie is, enkel de specifieke conformiteitsbeoordelingsinstantie die om aanmelding verzoekt en neemt de capaciteiten of het personeel van moeder- of zusterondernemingen niet in aanmerking. De aanmeldende autoriteit beoordeelt die instantie ten aanzien van alle relevante vereisten en beoordelings- en verificatietaken van derden.
7. De aanmeldende autoriteit beschikt over een voldoende aantal bekwame personeelsleden en toereikende financiering om haar taken naar behoren uit te voeren.
```

### eu-construction-products-regulation-2024-3110 p-3dc8a8b8e264d56c461bc141 (context by lk-1ce702a8-596d-4c11-b7ac-684ada59fb32, lk-8f8dd43a-99a7-45e8-a3f1-0ab55d6a25f4, lk-b7e8f20a-1bc4-46da-8d70-000000000004, lk-b7e8f20a-1bc4-46da-8d70-000000000005, lk-b7e8f20a-1bc4-46da-8d70-000000000006)

```text
Artikel 45
Coördinatie van aanmeldende en aanwijzende autoriteiten
1. De Commissie zorgt ervoor dat passende coördinatie en samenwerking tussen de nationale autoriteiten van de lidstaten die verantwoordelijk zijn voor het aanmeldingsbeleid en de aanmeldende en aanwijzende autoriteiten tot stand worden gebracht en plaatsvinden in de vorm van een coördinatiegroep van aanmeldende en aanwijzende autoriteiten op het gebied van bouwproducten. Die groep vergadert regelmatig en ten minste één keer per jaar.
De nationale autoriteiten van de lidstaten die verantwoordelijk zijn voor het aanmeldingsbeleid en de aanmeldende en aanwijzende autoriteiten uit hoofde van deze verordening nemen deel aan de activiteiten van die groep.
2. De Commissie kan de specifieke regelingen voor het functioneren van de coördinatiegroep van aanmeldende en aanwijzende autoriteiten vaststellen.
3. De Commissie voorziet in de organisatie van regelmatige uitwisselingen van ervaringen tussen de nationale autoriteiten van de lidstaten die verantwoordelijk zijn voor het aanmeldingsbeleid en de aanmeldende en aanwijzende autoriteiten.
```

### eu-construction-products-regulation-2024-3110 p-9456f76bc505830a91f668b2 (context by lk-4ffb51f6-3b36-47e1-a4aa-3bac6ce2527a, lk-be836df1-42b0-4b0d-99d1-1b4ba5dab422)

```text
Artikel 37
Europese technische beoordeling
1. Een Europese technische beoordeling wordt afgegeven door een TBI, nadat een fabrikant daarom heeft verzocht op basis van een Europees beoordelingsdocument, waarvan het referentienummer overeenkomstig artikel 34 in het Publicatieblad van de Europese Unie is bekendgemaakt.
Mits een Europees beoordelingsdocument beschikbaar is waarvan het referentienummer overeenkomstig artikel 34 in het Publicatieblad van de Europese Unie is bekendgemaakt, kan een Europese technische beoordeling zelfs worden afgegeven wanneer er een normalisatieverzoek is ingediend. Een dergelijke afgifte is mogelijk totdat het Europees beoordelingsdocument op grond van artikel 31, lid 6, niet langer wordt gebruikt.
2. Wanneer om een Europese technische beoordeling is verzocht, is de procedure van bijlage VI van toepassing.
3. De Europese technische beoordeling omvat de in niveaus of klassen of door middel van een beschrijving aan te geven prestatie van die essentiële kenmerken waarover de fabrikant en de TBI die het verzoek om een Europese technische beoordeling heeft ontvangen, het voor het aangegeven gebruik eens zijn, en de technische details die nodig zijn voor de uitvoering van het beoordelings- en verificatiesysteem.
De Europese technische beoordeling omvat ook de beoordeling van de prestaties voor de in artikel 15, lid 3, vermelde vooraf bepaalde essentiële milieukenmerken.
4. De Commissie kan uitvoeringshandelingen vaststellen om het formaat van de Europese technische beoordeling vast te stellen.
Die uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 90, lid 3, bedoelde onderzoeksprocedure.
5. Europese technische beoordelingen die zijn afgegeven op basis van een Europees beoordelingsdocument blijven geldig gedurende hetzij vijf jaar na afloop van de in artikel 34, lid 2, bedoelde periode, hetzij vijf jaar nadat het referentienummer van het Europees beoordelingsdocument uit het Publicatieblad van de Europese Unie is geschrapt.
Wanneer het betreffende Europese beoordelingsdocument voor een product op grond van artikel 31, lid 6, niet langer wordt gebruikt, mag dat product niet langer in de handel worden gebracht op basis van een Europese technische beoordeling.
6. Producten die onder een Europees beoordelingsdocument vallen waarvoor een Europese technische beoordeling is afgegeven, kunnen van een CE-markering worden voorzien en aldus dezelfde status krijgen als producten met CE-markering op basis van geharmoniseerde technische specificaties, mits de fabrikant voldoet aan de verplichtingen uit hoofde van deze verordening. Wanneer die verplichtingen betrekking hebben op geharmoniseerde technische specificaties, verwijst de fabrikant in plaats daarvan naar het Europese beoordelingsdocument of, indien de geharmoniseerde technische specificaties ook relevant zijn, daarenboven naar het Europese beoordelingsdocument.
HOOFDSTUK V
TECHNISCHEBEOORDELINGSINSTANTIES
```

### eu-construction-products-regulation-2024-3110 p-872114254dfcfc4bfda1cec6 (context by lk-711af41a-cd20-4364-8ed6-3cceeb0a228a, lk-b89e8da3-c7f3-4f78-9ac8-000000000007, lk-b89e8da3-c7f3-4f78-9ac8-000000000008, lk-b89e8da3-c7f3-4f78-9ac8-000000000009)

```text
Artikel 33
Verplichtingen van de TBI bij ontvangst van een verzoek tot Europese technische beoordeling
1. Wanneer de TBI een verzoek om een Europese technische beoordeling van een fabrikant, een groep fabrikanten of een vereniging van fabrikanten ontvangt, voldoet zij aan de volgende vereisten:
a)
indien het product onder een geharmoniseerde technische specificatie valt of wanneer er geen Europees beoordelingsdocument kan worden opgesteld overeenkomstig artikel 31, deelt de TBI de aanvrager mee dat er geen Europese technische beoordeling kan worden verstrekt;
b)
indien het product volledig onder een Europees beoordelingsdocument valt waarvan het referentienummer in het Publicatieblad van de Europese Unie is bekendgemaakt, deelt de TBI de aanvrager mee dat het Europees beoordelingsdocument waarnaar wordt verwezen, als basis voor de te verstrekken Europese technische beoordeling zal worden gebruikt;
c)
wanneer het product in aanmerking komt voor een Europees beoordelingsdocument zoals bedoeld in artikel 31 en een dergelijk document nog niet in ontwikkeling is, deelt de TBI de aanvrager mee dat de procedures van bijlage VI zullen worden ingeleid.
In de in de eerste alinea, punt c), van dit artikel bedoelde gevallen, maar wanneer een geharmoniseerde norm voor hetzelfde product naar verwachting zal worden geleverd binnen een termijn die langer is dan één jaar zoals vastgesteld in een normalisatieverzoek zoals bedoeld in artikel 5, lid 2, stelt de TBI de aanvrager in kennis van de mogelijkheid dat een Europees beoordelingsdocument niet langer wordt gebruikt op grond van artikel 31, lid 6.
2. In de in lid 1, eerste alinea, punten b) en c), van dit artikel bedoelde gevallen stelt de TBI de organisatie van TBI’s en de Commissie in kennis van de inhoud van het verzoek en van het referentienummer van de gedelegeerde handeling waarmee het in artikel 10, lid 2, bedoelde beoordelings- en verificatiesysteem is vastgesteld, dat de TBI voor dat product wil toepassen, of van het ontbreken van een dergelijke gedelegeerde handeling.
3. Indien de Commissie van oordeel is dat er geen passende gedelegeerde handeling tot vaststelling van het beoordelings- en verificatiesysteem voor het product bestaat, kan zij een dergelijke gedelegeerde handeling vaststellen overeenkomstig artikel 10, lid 2.
```

### eu-construction-products-regulation-2024-3110 p-de20915c469f0b4fdbbae754 (cited by lk-711af41a-cd20-4364-8ed6-3cceeb0a228a, lk-b89e8da3-c7f3-4f78-9ac8-000000000010, lk-b89e8da3-c7f3-4f78-9ac8-000000000011, lk-b89e8da3-c7f3-4f78-9ac8-000000000012)

```text
Artikel 34
Bekendmaking van referentienummers
1. De Commissie beoordeelt overeenkomstig punt 9 van bijlage VI of Europese beoordelingsdocumenten aan geharmoniseerde technische specificaties, aan deze verordening en aan ander Unierecht voldoen. Wanneer een Europees beoordelingsdocument in overeenstemming is met de toepasselijke wettelijke voorschriften, maakt de Commissie onverwijld een referentienummer van dat document bekend in het Publicatieblad van de Europese Unie. Wanneer een referentienummer naar een Europees beoordelingsdocument niet in het Publicatieblad van de Europese Unie kan worden bekendgemaakt, kan de Commissie een dergelijk referentienummer met beperkingen bekendmaken.
2. Na de bekendmaking overeenkomstig lid 1 van dit artikel kan een Europees beoordelingsdocument overeenkomstig artikel 37 gedurende een periode van tien jaar als basis voor een Europese technische beoordeling worden gebruikt, tenzij het referentienummer van het Europees beoordelingsdocument uit het Publicatieblad van de Europese Unie is geschrapt of dat Europees beoordelingsdocument op grond van artikel 31, lid 6, niet langer wordt gebruikt. De organisatie van TBI’s kan in het laatste jaar van die periode besluiten het Europees beoordelingsdocument ter verlenging voor te leggen. In dat geval beoordeelt de Commissie het Europees beoordelingsdocument opnieuw overeenkomstig lid 1 van dit artikel.
```

### eu-construction-products-regulation-2024-3110 p-922a10133861cde4cf198c57 (cited by lk-711af41a-cd20-4364-8ed6-3cceeb0a228a, lk-b89e8da3-c7f3-4f78-9ac8-000000000010, lk-b89e8da3-c7f3-4f78-9ac8-000000000011, lk-b89e8da3-c7f3-4f78-9ac8-000000000012, lk-be836df1-42b0-4b0d-99d1-1b4ba5dab422)

```text
Artikel 35
Inhoud van het Europees beoordelingsdocument
1. Een Europees beoordelingsdocument bevat de volgende elementen:
a)
een beschrijving van het bestreken product of de bestreken productcategorie en het beoogde gebruik ervan, en
b)
de lijst met essentiële kenmerken die relevant zijn voor het beoogde gebruik van het product of de productcategorie zoals overeengekomen tussen de fabrikant en de organisatie van TBI’s, alsook vooraf bepaalde essentiële milieukenmerken zoals vermeld in bijlage II en de methoden en criteria voor de beoordeling van de prestaties van het product of de productcategorie die verband houden met de in de lijst vermelde essentiële kenmerken.
2. Het Europees beoordelingsdocument bevat:
a)
de technische details die nodig zijn voor de implementatie van de beoordelings- en verificatiesystemen die overeenkomstig de uit hoofde van artikel 10, lid 2, vastgestelde gedelegeerde handelingen moeten worden toegepast;
b)
de richtsnoeren, met inbegrip van de technische details die nodig zijn voor het opstellen van algemene productinformatie, gebruiksaanwijzingen en veiligheidsinformatie zoals bedoeld in bijlage IV;
c)
de richtsnoeren om te zorgen voor interoperabiliteit tussen de voor mensen en machines leesbare formaten voor de prestatie- en conformiteitsverklaring overeenkomstig lid 16, lid 2, punt b).
3. Wanneer de prestaties van het product op passende wijze kunnen worden beoordeeld onder verwijzing naar de essentiële kenmerken ervan, met inbegrip van beoordelingsmethoden en -criteria die daarvoor reeds in andere geharmoniseerde technische specificaties of andere Europese beoordelingsdocumenten zijn vastgesteld, worden die bestaande essentiële kenmerken en hun methoden en criteria opgenomen als onderdelen van het Europese beoordelingsdocument, tenzij het technisch noodzakelijk is om van die regel af te wijken.
Indien toepasselijk zijn die beginselen ook van toepassing op overeenkomstig artikel 5, lid 5, vastgestelde drempelniveaus en prestatieklassen.
```

### eu-construction-products-regulation-2024-3110 p-a5182ed3f883f085b3de1ec0 (context by lk-b7e8f20a-1bc4-46da-8d70-000000000001, lk-b7e8f20a-1bc4-46da-8d70-000000000002, lk-b7e8f20a-1bc4-46da-8d70-000000000003)

```text
Artikel 41
Coördinatie van TBI’s
1. De TBI’s richten een organisatie voor technische beoordeling op (“organisatie van TBI’s”) uit hoofde van deze verordening.
2. De organisatie van TBI’s voert minstens de volgende taken uit:
a)
de Commissie relevante technische inhoud met betrekking tot Europese beoordelingsdocumenten verstrekken wanneer de ontwikkeling van geharmoniseerde technische specificaties op basis van dezelfde productfamilies zal plaatsvinden overeenkomstig het in artikel 4, lid 2, bedoelde werkplan. Die informatie is gebaseerd op nauwe samenwerking met de relevante Europese normalisatieorganisaties;
b)
de coördinatie van de TBI’s organiseren en de samenwerking met en raadpleging van andere belanghebbenden waarborgen, indien nodig;
c)
ervoor zorgen dat de TBI’s onderling voorbeelden van goede praktijken uitwisselen om efficiënter te werken en de sector een betere dienstverlening te bieden;
d)
Europese beoordelingsdocumenten ontwikkelen en vaststellen;
e)
de toepassing van de in artikel 59, lid 2, artikel 60, lid 2, en artikel 61, lid 2, beschreven procedures coördineren en de daarvoor benodigde steun verlenen;
f)
de Commissie op de hoogte brengen van elke vraag in verband met de voorbereiding van Europese beoordelingsdocumenten en van alle aspecten in verband met de interpretatie van de in artikel 60, lid 2, en artikel 61, lid 2, beschreven procedures, en aan de Commissie, op basis van de opgedane ervaring, verbeteringen voorstellen;
g)
opmerkingen over TBI’s die hun taken niet naar tevredenheid uitvoeren volgens de in artikel 60, lid 2, en artikel 61, lid 2, beschreven procedures, meedelen aan de Commissie en de lidstaat die de betrokken TBI heeft aangewezen;
h)
jaarlijks aan de Commissie verslag uitbrengen over:
```

### eu-construction-products-regulation-2024-3110 p-f5b1c117cb4a049ea8da5704 (cited by lk-b7e8f20a-1bc4-46da-8d70-000000000004, lk-b7e8f20a-1bc4-46da-8d70-000000000005, lk-b7e8f20a-1bc4-46da-8d70-000000000006)

```text
Artikel 46
Vereisten in verband met aangemelde instanties
1. Om te kunnen worden aangemeld, moeten conformiteitsbeoordelingsinstanties voldoen aan de eisen van de leden 2 tot en met 12.
2. Een conformiteitsbeoordelingsinstantie is naar het nationale recht van een lidstaat opgericht en heeft rechtspersoonlijkheid.
3. Een conformiteitsbeoordelingsinstantie is een derde partij die onafhankelijk is van de door haar beoordeelde organisaties of producten.
Zij heeft geen zakelijke banden met organisaties die een belang hebben in de producten die zij beoordeelt, in het bijzonder fabrikanten, hun handelspartners en hun investeerders met aandelen.
Een instantie die lid is van een ondernemersorganisatie en/of een vakorganisatie die ondernemingen vertegenwoordigt die betrokken zijn bij het ontwerp, de vervaardiging, levering, assemblage, het gebruik of het onderhoud van de door hen beoordeelde producten, kan echter als een dergelijke instantie worden beschouwd op voorwaarde dat haar onafhankelijkheid en de afwezigheid van belangenconflicten aangetoond worden. Dat sluit niet uit dat de instantie beoordelings- en verificatieactiviteiten voor concurrerende fabrikanten kan verrichten.
4. Een conformiteitsbeoordelingsinstantie, haar hoogste leidinggevenden en het personeel dat verantwoordelijk is voor de uitvoering van taken van derden bij het beoordelings- en verificatieproces, zijn niet de ontwerper, fabrikant, leverancier, importeur, distributeur, installateur, koper, eigenaar, gebruiker of onderhouder van de producten die zij beoordelen, noch de vertegenwoordiger van een van die partijen. Dat belet echter niet het gebruik van beoordeelde producten die nodig zijn voor de activiteiten van de conformiteitsbeoordelingsinstantie of het gebruik van de producten voor persoonlijke doeleinden.
Een conformiteitsbeoordelingsinstantie, haar hoogste leidinggevenden en het personeel dat verantwoordelijk is voor de uitvoering van taken van derden bij het beoordelings- en verificatieproces, zijn niet rechtstreeks betrokken bij het ontwerpen, vervaardigen of bouwen, verhandelen, installeren, gebruiken of onderhouden van die producten, noch vertegenwoordigen zij de partijen die die activiteiten verrichten. Zij oefenen geen activiteiten uit die de onafhankelijkheid van hun oordeel en hun integriteit met betrekking tot de activiteiten waarvoor zij zijn aangemeld, in het gedrang kunnen brengen. Dat geldt met name voor adviesdiensten met betrekking tot productfamilies waarvoor zij zijn aangemeld.
Conformiteitsbeoordelingsinstanties zorgen ervoor dat de activiteiten van hun moeder- of zusterondernemingen, dochterondernemingen of onderaannemers geen afbreuk doen aan de vertrouwelijkheid, objectiviteit en onpartijdigheid van hun beoordelings- of verificatieactiviteiten.
Een conformiteitsbeoordelingsinstantie delegeert de vaststelling van en het toezicht op interne procedures, algemeen beleid, gedragscodes of andere interne regels, de toewijzing van haar personeel aan specifieke taken en de conformiteitsbeoordelingsbeslissingen niet aan een onderaannemer of dochteronderneming.
5. Conformiteitsbeoordelingsinstanties en hun personeel voeren de taken van derden bij het beoordelings- en verificatieproces uit met de grootste mate van beroepsintegriteit en met de vereiste technische bekwaamheid op het specifieke gebied. Zij zijn vrij van elke druk en beïnvloeding, met name van financiële aard, die hun oordeel of de resultaten van hun beoordelings- of verificatieactiviteiten kunnen beïnvloeden, inzonderheid van personen of groepen van personen die belang hebben bij de resultaten van die activiteiten.
6. Een conformiteitsbeoordelingsinstantie is in staat alle taken van derden bij het beoordelings- en verificatieproces te verrichten die haar overeenkomstig bijlage IX zijn toegewezen en waarvoor zij is aangemeld, ongeacht of die taken door de conformiteitsbeoordelingsinstantie zelf of namens haar en onder haar verantwoordelijkheid worden verricht.
Te allen tijde beschikt de conformiteitsbeoordelingsinstantie voor elk beoordelings- en verificatiesysteem en voor elke soort of categorie producten, essentiële kenmerken en taken waarvoor zij is aangemeld, over:
a)
het benodigde bevoegde personeel met technische kennis en voldoende passende ervaring om de taken van derden bij het beoordelings- en verificatieproces te verrichten;
b)
de nodige beschrijving van de procedures die voor het beoordelingsproces worden gevolgd, waarbij de transparantie van die procedures en de mogelijkheid om ze te reproduceren worden gewaarborgd, met inbegrip van een beschrijving van bekwaamheid die toont hoe het betreffende personeel en de status en taken ervan overeenstemmen met de conformiteitsbeoordelingstaken waarvoor de instantie wenst te worden aangemeld;
c)
een passend beleid en geschikte procedures om een onderscheid te maken tussen de taken die zij als conformiteitsbeoordelingsinstantie verricht en haar andere activiteiten;
```

### eu-construction-products-regulation-2024-3110 p-7ad1adcf382dcec289e435cd (context by lk-b7e8f20a-1bc4-46da-8d70-000000000004, lk-b7e8f20a-1bc4-46da-8d70-000000000005, lk-b7e8f20a-1bc4-46da-8d70-000000000006, lk-b7e8f20a-1bc4-46da-8d70-000000000007, lk-b7e8f20a-1bc4-46da-8d70-000000000008)

```text
d)
procedures voor de uitoefening van haar taken die naar behoren rekening houden met de omvang van een onderneming, de sector waarin zij actief is, haar structuur, de mate van complexiteit van de producttechnologie in kwestie en het massa- of seriematige karakter van het productieproces.
De conformiteitsbeoordelingsinstantie beschikt over de nodige middelen om de technische en administratieve taken in verband met de activiteiten waarvoor zij wenst te worden aangemeld, op passende wijze uit te voeren en heeft toegang tot alle vereiste apparatuur en faciliteiten.
7. Het personeel dat verantwoordelijk is voor de uitvoering van de activiteiten waarvoor de instantie wenst te worden aangemeld, beschikt over:
a)
een gedegen technische en beroepsopleiding, die alle taken bestrijkt van derden bij het beoordelings- en verificatieproces, in het gebied waarvoor de instantie is aangemeld;
b)
een bevredigende kennis van de eisen inzake de beoordelingen en verificaties die het verricht en voldoende autoriteit om die activiteiten uit te voeren, met inbegrip van voldoende kennis van en inzicht in de toepasselijke geharmoniseerde technische specificaties, de Europese beoordelingsdocumenten en de toepasselijke bepalingen van de verordening;
c)
de vereiste bekwaamheid voor het opstellen van certificaten, dossiers en rapporten die aantonen dat de beoordelingen en verificaties zijn uitgevoerd.
8. Het personeel dat verantwoordelijk is voor het nemen van beoordelingsbesluiten:
a)
is in dienst van de conformiteitsbeoordelingsinstantie volgens het nationale recht van de aanmeldende lidstaat;
b)
heeft geen mogelijke belangenconflicten;
c)
is bevoegd om de beoordelingen van andere personeelsleden, externe deskundigen of onderaannemers te verifiëren;
d)
is toereikend in aantal om de bedrijfscontinuïteit en een consistente aanpak van conformiteitsbeoordelingen te waarborgen.
9. De onpartijdigheid van de instantie en haar hoogste leidinggevenden en van het beoordelingspersoneel wordt gewaarborgd.
```

### eu-construction-products-regulation-2024-3110 p-84b89dfc03d1a457dff08ee5 (cited by lk-b7e8f20a-1bc4-46da-8d70-000000000007, lk-b7e8f20a-1bc4-46da-8d70-000000000008, lk-b7e8f20a-1bc4-46da-8d70-000000000009)

```text
De vergoeding van de hoogste leidinggevenden en het beoordelingspersoneel van een instantie hangt niet af van het aantal uitgevoerde beoordelingen of van de resultaten daarvan.
10. Een conformiteitsbeoordelingsinstantie sluit een aansprakelijkheidsverzekering af, tenzij de wettelijke aansprakelijkheid op basis van het nationale recht door de lidstaat wordt gedekt of de lidstaat zelf rechtstreeks verantwoordelijk is voor de verrichte beoordeling of verificatie.
11. Het personeel van de conformiteitsbeoordelingsinstantie is gebonden aan het beroepsgeheim ten aanzien van alle informatie waarvan het kennis neemt bij de uitoefening van de taken uit hoofde van bijlage IX, behalve ten opzichte van de aanmeldende autoriteiten en andere bevoegde nationale autoriteiten van de lidstaat waar de activiteiten plaatsvinden. Eigendomsrechten worden beschermd.
12. Conformiteitsbeoordelingsinstanties nemen deel aan, of zorgen ervoor dat hun beoordelingspersoneel op de hoogte is van de desbetreffende normalisatieactiviteiten en de activiteiten van de coördinatiegroep van aangemelde instanties die uit hoofde van deze verordening is opgericht, en passen de door die groep genomen administratieve besluiten en geproduceerde documenten toe als algemene richtsnoeren.
```

### eu-construction-products-regulation-2024-3110 p-4f599afffbb4e160e736ef7c (cited by lk-b7e8f20a-1bc4-46da-8d70-000000000007, lk-b7e8f20a-1bc4-46da-8d70-000000000008, lk-b7e8f20a-1bc4-46da-8d70-000000000009)

```text
Artikel 47
Vermoeden van conformiteit van aangemelde instanties
Indien een conformiteitsbeoordelingsinstantie die moet worden gemachtigd om taken van derden uit te voeren binnen het beoordelings- en verificatieproces, aantoont dat zij voldoet aan de criteria van de toepasselijke geharmoniseerde normen waarvan de referentienummers in het Publicatieblad van de Europese Unie zijn bekendgemaakt, geharmoniseerde technische specificaties zoals bedoeld in artikel 5, Europese beoordelingsdocumenten, vrijwillige geharmoniseerde normen voor productvereisten waarvan de referentienummers overeenkomstig artikel 7, lid 5 of lid 6, in het Publicatieblad van de Europese Unie zijn bekendgemaakt of de in artikel 8, lid 1, bedoelde gemeenschappelijke specificaties, of delen daarvan, wordt zij geacht aan de eisen van artikel 46 te voldoen, voor zover de toepasselijke geharmoniseerde documenten die eisen bestrijken.
```

### eu-construction-products-regulation-2024-3110 p-b33027f181c289cc52dfb216 (context by lk-b7e8f20a-1bc4-46da-8d70-000000000009)

```text
Artikel 48
Dochterondernemingen van en uitbesteding door aangemelde instanties
1. Indien een aangemelde instantie specifieke taken in verband met de taken van derden binnen het beoordelings- en verificatieproces uitbesteedt of door een dochteronderneming laat uitvoeren, waarborgt zij dat de onderaannemer of dochteronderneming voldoet aan de eisen van artikel 46 en brengt zij de aanmeldende autoriteit daarvan op de hoogte.
2. De aangemelde instantie neemt de volledige verantwoordelijkheid op zich voor de taken die worden verricht door onderaannemers of dochterondernemingen, ongeacht waar die zijn gevestigd, en houdt toezicht op hun bekwaamheid in relatie tot haar eigen bekwaamheid zoals beschreven in artikel 46, lid 6, punt b).
3. Activiteiten mogen uitsluitend met instemming van de klant worden uitbesteed of door een dochteronderneming worden uitgevoerd.
4. De aangemelde instantie houdt alle ter zake dienende documenten over de beoordeling van en het toezicht op de kwalificaties van de onderaannemer of dochteronderneming en over de door hen uit hoofde van bijlage IX uitgevoerde werkzaamheden ter beschikking van de aanmeldende autoriteit.
```

### eu-construction-products-regulation-2024-3110 p-5afb8d1f2ddd39c471dbe48f (context by lk-b89e8da3-c7f3-4f78-9ac8-000000000007, lk-b89e8da3-c7f3-4f78-9ac8-000000000008, lk-b89e8da3-c7f3-4f78-9ac8-000000000009)

```text
6. Vanaf de datum van verplichte toepassing van een overeenkomstig artikel 5, lid 8, of artikel 6, lid 1, vastgestelde geharmoniseerde technische specificatie van toepassing wordt voor hetzelfde product en hetzelfde beoogde gebruik als een Europees beoordelingsdocument, wordt het Europees beoordelingsdocument niet langer gebruikt voor de toepassing van deze verordening. In dat geval schrapt de Commissie het referentienummer van het Europees beoordelingsdocument uit het Publicatieblad van de Europese Unie.
7. Europese beoordelingsdocumenten vormen de basis voor de in artikel 37 bedoelde Europese technische beoordelingen.
```

### eu-construction-products-regulation-2024-3110 p-9302b8161d4f61fc358fbccf (cited by lk-b89e8da3-c7f3-4f78-9ac8-000000000007, lk-b89e8da3-c7f3-4f78-9ac8-000000000008, lk-b89e8da3-c7f3-4f78-9ac8-000000000009)

```text
Artikel 32
Beginselen en procedure voor de ontwikkeling en vaststelling van Europese beoordelingsdocumenten
1. Bij de ontwikkeling en vaststelling van Europese beoordelingsdocumenten volgen individuele TBI’s en de organisatie van TBI’s de procedure van bijlage VI.
2. Bij de ontwikkeling en vaststelling van Europese beoordelingsdocumenten moeten individuele TBI’s en de organisatie van TBI’s:
a)
transparant zijn ten aanzien van de lidstaten, de betrokken fabrikant en andere fabrikanten of belanghebbenden die om informatie verzoeken;
b)
vertrouwelijke informatie alleen aan de Commissie vrijgeven wanneer dat nodig is om te beoordelen of een Europees beoordelingsdocument voldoet aan de wettelijke bepalingen en om het handelsgeheim en de vertrouwelijkheid te beschermen;
c)
passende verplichte termijnen opgeven teneinde onnodige vertragingen te voorkomen;
d)
een adequate deelname van de lidstaten en de Commissie mogelijk maken;
e)
voor de fabrikant kosteneffectief zijn, en
f)
voldoende collegialiteit en coördinatie tussen de voor het betrokken product aangemelde TBI’s waarborgen.
Bij het afwegen van de in de punten a) en b), van de eerste alinea vastgestelde vereisten is het ten minste mogelijk de naam van het product bekend te maken in de fase van goedkeuring en mededeling van het werkprogramma, zoals uiteengezet in punt 3 van bijlage VI, en de gedetailleerde inhoud van het in punt 8 van bijlage VI opgenomen ontwerp van Europees beoordelingsdocument bekend te maken.
3. De TBI’s dragen samen met de organisatie van TBI’s de volledige kosten voor de ontwikkeling en vaststelling van Europese beoordelingsdocumenten, tenzij de Commissie het initiatief tot de ontwikkeling neemt.
4. De TBI’s en de organisatie van TBI’s vermijden een wildgroei van Europese beoordelingsdocumenten wanneer er geen technische rechtvaardiging is om een onderscheid te maken tussen producten. Zij geven met name de voorkeur aan de uitbreiding van het toepassingsgebied van een bestaand Europees beoordelingsdocument boven het creëren van nieuwe Europese beoordelingsdocumenten.
5. De Commissie is bevoegd om, na overleg met de organisatie van TBI’s, overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen om bijlage VI te wijzigen teneinde aanvullende procedureregels voor de ontwikkeling en vaststelling van Europese beoordelingsdocumenten toe te voegen wanneer dat nodig is om de goede werking van het systeem van Europese beoordelingsdocumenten te waarborgen.
```

### eu-construction-products-regulation-2024-3110 p-7fb312e582b481c0a5eb78db (cited by lk-b89e8da3-c7f3-4f78-9ac8-000000000010, lk-b89e8da3-c7f3-4f78-9ac8-000000000011, lk-b89e8da3-c7f3-4f78-9ac8-000000000012, lk-be836df1-42b0-4b0d-99d1-1b4ba5dab422)

```text
Artikel 36
Formele bezwaren tegen Europese beoordelingsdocumenten
1. Een lidstaat stelt de Commissie in kennis van al het volgende:
a)
wanneer de lidstaat van mening is dat een Europees beoordelingsdocument niet geheel in overeenstemming is met de toepasselijke wettelijke voorschriften of niet voldoet aan de eisen waaraan moet worden voldaan in verband met de essentiële kenmerken die moeten worden bestreken met het oog op de fundamentele eisen voor bouwwerken zoals neergelegd in bijlage I en de vooraf bepaalde essentiële milieukenmerken zoals vermeld in bijlage II;
b)
wanneer hij van mening is dat een Europees beoordelingsdocument aanleiding geeft tot grote bezorgdheid voor de gezondheid en veiligheid van personen, de bescherming van het milieu of de consumentenbescherming;
c)
wanneer hij van mening is dat een Europees beoordelingsdocument niet voldoet aan de vereisten van artikel 31, lid 1.
De betrokken lidstaat motiveert zijn standpunten. De Commissie raadpleegt de andere lidstaten over de door de betrokken lidstaat aan de orde gestelde kwesties.
2. Op basis van de standpunten van alle lidstaten besluit de Commissie of zij de referentienummers van de betrokken Europese beoordelingsdocumenten in het Publicatieblad van de Europese Unie bekendmaakt, niet bekendmaakt, met beperkingen bekendmaakt, handhaaft, met beperkingen handhaaft of intrekt.
3. De Commissie brengt de lidstaten en de organisatie van TBI’s op de hoogte van het in lid 2 bedoelde besluit en verzoekt zo nodig om herziening van het betrokken Europese beoordelingsdocument.
```

### eu-construction-products-regulation-2024-3110 p-84e8025ecc55928f351bd65f (context by lk-d4b8e3cc-7e64-47f3-95cb-5057dd2fb928)

```text
“technischebeoordelingsinstantie” of “TBI”: een overeenkomstig deze verordening aangewezen instantie die Europese technische beoordelingen aflevert op basis van Europese beoordelingsdocumenten;
58)
“aanwijzende autoriteit”: de enige overheidsinstantie die belast is met de aanwijzing van en het toezicht op TBI’s in een lidstaat, die wordt aangewezen overeenkomstig deze verordening;
59)
“product dat een risico vormt”: een product dat, om het even wanneer tijdens de gehele levenscyclus ervan, inherent een negatief effect kan hebben op de gezondheid en veiligheid van personen, het milieu of het voldoen aan de fundamentele eisen voor bouwwerken wanneer het in die werken wordt verwerkt, in een mate die, rekening houdend met de stand van de techniek, verder gaat dan wat redelijk en aanvaardbaar wordt geacht in verhouding tot het beoogde gebruik ervan en onder normale of redelijkerwijs te verwachten gebruiksomstandigheden;
60)
“product dat een ernstig risico vormt”: een product dat een ernstig risico vormt zoals gedefinieerd in artikel 3, punt 20, van Verordening (EU) 2019/1020;
61)
“bijproduct”: een bijproduct in de zin van artikel 5 van Richtlijn 2008/98/EG;
62)
“recycleerbaarheid”: het vermogen van een materiaal of product om doeltreffend en efficiënt te worden gescheiden, ingezameld, gesorteerd en geaggregeerd in specifieke afvalstromen om te worden gerecycled tot secundaire grondstoffen en tegelijkertijd het kwaliteits- of functionaliteitsverlies in vergelijking met de primaire grondstof tot een minimum te beperken;
63)
“crisisrelevante goederen”: crisisrelevante goederen zoals gedefinieerd in artikel 3, punt 6), van Verordening (EU) 2024/2747 van het Europees Parlement en de Raad (24);
64)
“noodfase voor de interne markt”: noodfase voor de interne markt zoals gedefinieerd in artikel 3, punt 3), van Verordening (EU) 2024/2747;
```

### eu-construction-products-regulation-2024-3110 p-beeea5eba69581b7c5cfa682 (cited by lk-d4b8e3cc-7e64-47f3-95cb-5057dd2fb928)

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

### eu-construction-products-regulation-2024-3110 p-320a8505a42e5bb00e5bee08 (context by lk-d4b8e3cc-7e64-47f3-95cb-5057dd2fb928)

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

