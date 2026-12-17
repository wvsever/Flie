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
  "seconds": 12.7,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.1,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 }
]
```

## lk-102370fb-8323-43c7-8b89-b60d57e888dd

- inputSha256: `f31306175505197e11c59ab9e0706164de6eb399348d0b625723c09b3b34786f`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-5583c5e0a84c55492ea9e8b0 (context), eu-ai-act-regulation-2024-1689/p-6b52b31c48c2a0d7505bf20b (cited), eu-ai-act-regulation-2024-1689/p-5e099be8c2acf813e1fe29b7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-102370fb-8323-43c7-8b89-b60d57e888dd","kind":"obligation","title":"AI Act notified body impartiality procedures","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6b52b31c48c2a0d7505bf20b","quote":"Aangemelde instanties worden zodanig georganiseerd en functioneren zodanig dat de onafhankelijkheid, objectiviteit en onpartijdigheid van hun activiteiten gewaarborgd zijn. Aangemelde instanties documenteren en implementeren een structuur en procedures voor het waarborgen van de onpartijdigheid en voor het bevorderen en toepassen van de onpartijdigheidsbeginselen in hun gehele organisatie, onder het personeel en in de beoordelingsactiviteiten."}],"actor":{"text":"Notified bodies.","evidenceIds":["e1"]},"action":{"text":"Ensure independence, objectivity and impartiality; document and implement the requisite structure and procedures.","evidenceIds":["e1"]},"limitations":["Archived consolidated text of 27 July 2026; verify authentic acts, commencement dates, roles, system classification and linked provisions. No classification of Flie is inferred.","Research proposition rejected by Fable; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-2ddde947-71e2-4c7f-9f2b-152efb399388

- inputSha256: `cb9120099074843c31b9119daa3926e5156d293f83166be396a57c013ed71488`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-ecb5862e9a4b8ff6916d8d9b (context), eu-ai-act-regulation-2024-1689/p-722943dfb4d8355b6b283d48 (cited), eu-ai-act-regulation-2024-1689/p-ee9d87bf72d1d1d95170c9cd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2ddde947-71e2-4c7f-9f2b-152efb399388","kind":"deadline","title":"AI Act provisional certificate validity extension after designation withdrawal","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-722943dfb4d8355b6b283d48","quote":"Onder de in de eerste alinea bedoelde omstandigheden kan de nationale bevoegde autoriteit van de lidstaat waarin de aanbieder van het systeem waarop het certificaat betrekking heeft, zijn vestigingsplaats heeft, de voorlopige geldigheidsduur van de certificaten verlengen met perioden van drie maanden, die samen niet meer dan twaalf maanden mogen bedragen."}],"actor":{"text":"Competent national authority of Member State where provider is established.","evidenceIds":["e1"]},"action":{"text":"May extend provisional certificate validity in the circumstances specified in article 36(9), first subparagraph.","evidenceIds":["e1"]},"conditions":[{"text":"Requires circumstances of article 36(9), first subparagraph; consult both conditions and exclusion of wrongly issued certificates.","evidenceIds":["e1"]}],"timing":[{"text":"Extensions in three-month periods, aggregating to no more than twelve months.","evidenceIds":["e1"]}],"limitations":["Archived consolidated text of 27 July 2026; verify authentic acts, commencement dates, roles, system classification and linked provisions. No classification of Flie is inferred.","Research proposition rejected by Fable; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-52e03f80-81eb-4adc-821f-c6b3216c494b

- inputSha256: `27f0d0146da82820a77afdb33e31b284817ad8b4c1d6c879b8419f07bd928707`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-0b06aeb979ac79432954cb22 (context), eu-ai-act-regulation-2024-1689/p-feffa2146a459a7f2b601d06 (cited), eu-ai-act-regulation-2024-1689/p-5583c5e0a84c55492ea9e8b0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-52e03f80-81eb-4adc-821f-c6b3216c494b","kind":"obligation","title":"AI Act notification evidence without accreditation certificate","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-feffa2146a459a7f2b601d06","quote":"Wanneer de betrokken conformiteitsbeoordelingsinstantie geen accreditatiecertificaat kan overleggen, verschaft zij de aanmeldende autoriteit alle bewijsstukken die nodig zijn om haar overeenstemming met de eisen van artikel 31 te verifiëren en te erkennen en om daar geregeld toezicht op te houden."}],"actor":{"text":"Conformity assessment body unable to provide an accreditation certificate.","evidenceIds":["e1"]},"action":{"text":"Supply all evidence needed for verification, recognition and regular monitoring of compliance with article 31.","evidenceIds":["e1"]},"limitations":["Archived consolidated text of 27 July 2026; verify authentic acts, commencement dates, roles, system classification and linked provisions. No classification of Flie is inferred.","Research proposition rejected by Fable; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-585359bd-3389-4275-9dba-6d3e0132eb13

- inputSha256: `9418d0c32168edbea1186f1aa37cc2fd23469597c14d21fef3fa6c69d0cd9019`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-8626d14396ff64b24c30c090 (context), eu-ai-act-regulation-2024-1689/p-0b06aeb979ac79432954cb22 (cited), eu-ai-act-regulation-2024-1689/p-feffa2146a459a7f2b601d06 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-585359bd-3389-4275-9dba-6d3e0132eb13","kind":"reference","title":"AI Act single application for multi-sector designated assessment body","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-0b06aeb979ac79432954cb22","quote":"Een conformiteitsbeoordelingsinstantie die is aangewezen uit hoofde van meer dan één onderdeel van de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie, moet slechts eenmaal een aanvraag indienen om uit hoofde van deze verordening te worden aangewezen. Een aanwijzing op grond van deze verordening is van toepassing op alle in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie waarvoor de conformiteitsbeoordelingsinstantie is aangewezen."}],"actor":{"text":"Conformity assessment body designated under more than one component of Annex I section A legislation.","evidenceIds":["e1"]},"action":{"text":"Submit a single application for designation under the AI Act; designation applies to the relevant Annex I section A legislation for which the body is designated.","evidenceIds":["e1"]},"limitations":["Archived consolidated text of 27 July 2026; verify authentic acts, commencement dates, roles, system classification and linked provisions. No classification of Flie is inferred.","Research proposition rejected by Fable; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-624931e5-0cb1-44b4-a8e3-dc4f5da576d1

- inputSha256: `628f771ace960c1bb430963fbd706c1e7fed74c21013ac9ffb3d1ac312e293d9`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-e2935ff078a33eb0a7fa26a0 (context), eu-ai-act-regulation-2024-1689/p-841bafb5c4bf97c0101e641f (cited), eu-ai-act-regulation-2024-1689/p-685424168ecb3d45d48f3775 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-624931e5-0cb1-44b4-a8e3-dc4f5da576d1","kind":"reference","title":"AI Act Annex XIV point 3(a): symbolic AI designation code","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-841bafb5c4bf97c0101e641f","quote":"AIH 0101"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-841bafb5c4bf97c0101e641f","quote":"AI-systemen op basis van symbolische AI, expert- en op kennis gebaseerde systemen, en AI-systemen op basis van zoekopdrachten en optimalisatie"}],"actor":{"text":"Conformity assessment bodies specifying designation scope.","evidenceIds":["e1","e2"]},"action":{"text":"Use AIH 0101 for the listed symbolic AI, expert and knowledge-based, search and optimisation systems in the Annex XIV designation context.","evidenceIds":["e1","e2"]},"limitations":["Designation taxonomy only, not a finding that every expert system is high risk or legally an AI system.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-769fa1eb-4138-4daa-9adf-7d342e52f7ff

- inputSha256: `29bffb3f94035e707988ef9b8b8032e29b6275bb9a61d9937c7664f240fbbd67`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-e8bfce60a789c0026b06db99 (context), eu-ai-act-regulation-2024-1689/p-b18c6179fe6bcc6cecd89fe6 (cited), eu-ai-act-regulation-2024-1689/p-4503db820b44041184bcc409 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-769fa1eb-4138-4daa-9adf-7d342e52f7ff","kind":"obligation","title":"AI Act Annex VII: notify notified body of relevant changes","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-b18c6179fe6bcc6cecd89fe6","quote":"Eventuele wijzigingen in het AI-systeem die van invloed kunnen zijn op de naleving door het AI-systeem van de eisen of het beoogde doel, worden beoordeeld door de aangemelde instantie die het beoordelingscertificaat technische documentatie van de Unie heeft verstrekt."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-b18c6179fe6bcc6cecd89fe6","quote":"De aanbieder informeert die aangemelde instantie over zijn voornemen om een van voornoemde wijzigingen door te voeren of wanneer hij zich anderszins bewust wordt van het bestaan van dergelijke wijzigingen."}],"actor":{"text":"Provider under Annex VII notified-body assessment.","evidenceIds":["e1","e2"]},"action":{"text":"Inform notified body that issued technical documentation assessment certificate.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Changes may affect compliance or intended purpose.","evidenceIds":["e1","e2"]}],"timing":[{"text":"When intending the change or otherwise becoming aware of it.","evidenceIds":["e1","e2"]}],"limitations":["Confirm Article 43 assessment route; not all software updates.","Archived consolidated wording only; effective period, authentic publication, amendments, exceptions and company applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-772d24cb-39c4-42a8-93a4-21de704c7a6a

- inputSha256: `7f1b700df479136e69dd9aba248135319bea36c42d1316efa593bd49ded61cc6`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-ecb5862e9a4b8ff6916d8d9b (context), eu-ai-act-regulation-2024-1689/p-722943dfb4d8355b6b283d48 (cited), eu-ai-act-regulation-2024-1689/p-ee9d87bf72d1d1d95170c9cd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-772d24cb-39c4-42a8-93a4-21de704c7a6a","kind":"deadline","title":"AI Act notifying authority report after designation change","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-722943dfb4d8355b6b283d48","quote":"dient de aanmeldende autoriteit binnen drie maanden na mededeling van de wijzigingen in de aanwijzing een verslag over haar bevindingen in bij de Commissie en de overige lidstaten;"}],"actor":{"text":"Notifying authority under article 36(7)(b).","evidenceIds":["e1"]},"action":{"text":"Submit findings report to Commission and other Member States.","evidenceIds":["e1"]},"timing":[{"text":"Within three months after communication of designation changes.","evidenceIds":["e1"]}],"limitations":["Archived consolidated text of 27 July 2026; verify authentic acts, commencement dates, roles, system classification and linked provisions. No classification of Flie is inferred.","Research proposition rejected by Opus; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-794265fe-3a4b-49ac-b097-2f38ff22d953

- inputSha256: `3d4956ca8181f2ffa7d0e087183c96981ce19bf6369800acf8c036918d976dc7`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-0b06aeb979ac79432954cb22 (context), eu-ai-act-regulation-2024-1689/p-feffa2146a459a7f2b601d06 (cited), eu-ai-act-regulation-2024-1689/p-5583c5e0a84c55492ea9e8b0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-794265fe-3a4b-49ac-b097-2f38ff22d953","kind":"obligation","title":"AI Act notification application authority","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-feffa2146a459a7f2b601d06","quote":"Conformiteitsbeoordelingsinstanties dienen een verzoek om aanmelding in bij de aanmeldende autoriteit van de lidstaat waar zij zijn gevestigd."}],"actor":{"text":"Conformity assessment bodies seeking notification.","evidenceIds":["e1"]},"action":{"text":"Apply to the notifying authority of their Member State of establishment.","evidenceIds":["e1"]},"limitations":["Archived consolidated text of 27 July 2026; verify authentic acts, commencement dates, roles, system classification and linked provisions. No classification of Flie is inferred.","Research proposition rejected by Opus; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-86fa04f3-e09f-4ae1-b0fa-8b29d923078e

- inputSha256: `7b3456f31c30ada7bb4c712531d956d056348c0bba6c11f2a7e547a929026e32`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-5583c5e0a84c55492ea9e8b0 (context), eu-ai-act-regulation-2024-1689/p-6b52b31c48c2a0d7505bf20b (cited), eu-ai-act-regulation-2024-1689/p-5e099be8c2acf813e1fe29b7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-86fa04f3-e09f-4ae1-b0fa-8b29d923078e","kind":"obligation","title":"AI Act notified body organisational and cybersecurity requirements","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6b52b31c48c2a0d7505bf20b","quote":"Aangemelde instanties voldoen aan de eisen inzake organisatie, kwaliteitsbeheer, personeel en processen die nodig zijn voor het vervullen van hun taken, alsook aan de passende cyberbeveiligingseisen."}],"actor":{"text":"Notified bodies under the AI Act.","evidenceIds":["e1"]},"action":{"text":"Meet task-relevant organisational, quality management, personnel, process and appropriate cybersecurity requirements.","evidenceIds":["e1"]},"limitations":["Archived consolidated text of 27 July 2026; verify authentic acts, commencement dates, roles, system classification and linked provisions. No classification of Flie is inferred.","Research proposition rejected by Opus; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-8f42c5f9-d7f5-4b9e-bf6e-e0570836463d

- inputSha256: `ca026921ac12e53a280be8176fd1da1ff226357ede14621f54525f9cb9ee2225`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-841bafb5c4bf97c0101e641f (context), eu-ai-act-regulation-2024-1689/p-685424168ecb3d45d48f3775 (cited), eu-ai-act-regulation-2024-1689/p-974be1a877bafdf1d6760808 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8f42c5f9-d7f5-4b9e-bf6e-e0570836463d","kind":"obligation","title":"AI Act Annex XIV point 4: designation application codes","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-685424168ecb3d45d48f3775","quote":"De conformiteitsbeoordelingsinstanties maken gebruik van de lijsten met codes, categorieën en overeenkomstige soorten AI-systemen in deze bijlage bij het specificeren van de soorten AI-systemen in het in artikel 29 bedoelde verzoek om aanwijzing."}],"actor":{"text":"Conformity assessment bodies applying for designation.","evidenceIds":["e1"]},"action":{"text":"Use Annex XIV code, category and AI-system-type lists to specify system types in the Article 29 designation request.","evidenceIds":["e1"]},"limitations":["Authority designation procedure; not a general software provider filing obligation.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-a84479d9-f4a4-4db4-b4b5-c42086ea1bf9

- inputSha256: `8485d133969eb8add1e9709e94c15e1e05a56d989930689a2cb4957e97142c57`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-d7dbf2e7a732c1667fcc3544 (context), eu-ai-act-regulation-2024-1689/p-ecb5862e9a4b8ff6916d8d9b (cited), eu-ai-act-regulation-2024-1689/p-722943dfb4d8355b6b283d48 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a84479d9-f4a4-4db4-b4b5-c42086ea1bf9","kind":"deadline","title":"AI Act provider notice after notified body designation change","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-ecb5862e9a4b8ff6916d8d9b","quote":"Indien de aanwijzing van een aangemelde instantie wordt geschorst, beperkt of geheel of gedeeltelijk wordt ingetrokken, stelt die aangemelde instantie de betrokken aanbieders binnen tien dagen hiervan in kennis."}],"actor":{"text":"Notified body whose designation is suspended, restricted or wholly or partially withdrawn.","evidenceIds":["e1"]},"action":{"text":"Inform affected providers.","evidenceIds":["e1"]},"timing":[{"text":"Within ten days.","evidenceIds":["e1"]}],"limitations":["Archived consolidated text of 27 July 2026; verify authentic acts, commencement dates, roles, system classification and linked provisions. No classification of Flie is inferred.","Research proposition rejected by Opus; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-b685e735-2aa7-44bb-8e92-f249565beabc

- inputSha256: `faf424dd8756a8f2d4c88e3ade6b6158b9ecb1183a755131f35d9cc698af34c7`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-79d56bc0bc0cb184b8fa71f4 (context), eu-ai-act-regulation-2024-1689/p-116ddde568cb353d37df5cca (cited), eu-ai-act-regulation-2024-1689/p-e2935ff078a33eb0a7fa26a0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b685e735-2aa7-44bb-8e92-f249565beabc","kind":"reference","title":"AI Act Annex XIV point 1: scope of designated assessment bodies","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-116ddde568cb353d37df5cca","quote":"Alleen conformiteitsbeoordelingsinstanties die uit hoofde van deze verordening zijn aangewezen, mogen conformiteitsbeoordelingen uitvoeren, en dan alleen voor de activiteiten in verband met de betrokken soorten AI-systemen."}],"actor":{"text":"Conformity assessment bodies and providers selecting them.","evidenceIds":["e1"]},"action":{"text":"Restrict conformity assessments to bodies designated under the regulation for the relevant types of AI systems and activities.","evidenceIds":["e1"]},"limitations":["Verify whether third-party assessment is required and the body's current designation scope; Annex XIV is not a high-risk classification list.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-b974373d-f36c-4c27-a199-13ee2161d335

- inputSha256: `db791aee62caddc0ce0d61e69be4fe8bd38ecc482f8b285e91e2bf4e4523af50`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-0b06aeb979ac79432954cb22 (context), eu-ai-act-regulation-2024-1689/p-feffa2146a459a7f2b601d06 (cited), eu-ai-act-regulation-2024-1689/p-5583c5e0a84c55492ea9e8b0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b974373d-f36c-4c27-a199-13ee2161d335","kind":"obligation","title":"AI Act notified body application documentation updates","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-feffa2146a459a7f2b601d06","quote":"Om de voor aangemelde instanties verantwoordelijke autoriteit in staat te stellen de continue naleving van alle eisen van artikel 31 te monitoren en te verifiëren, werkt de aangemelde instantie de in de leden 2 en 3 bij dit artikel bedoelde documentatie telkens bij wanneer relevante veranderingen plaatsvinden."}],"actor":{"text":"Notified body.","evidenceIds":["e1"]},"action":{"text":"Update article 29(2) and (3) documentation to enable continuous compliance monitoring.","evidenceIds":["e1"]},"timing":[{"text":"Whenever relevant changes occur.","evidenceIds":["e1"]}],"limitations":["Archived consolidated text of 27 July 2026; verify authentic acts, commencement dates, roles, system classification and linked provisions. No classification of Flie is inferred.","Research proposition rejected by Opus; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-c14026fc-4498-4e31-b35f-8bf7bf933662

- inputSha256: `ac42335f1b522eee98e264eec3c00174b4c8f05a18adcb7885d0ebd23a4fed1b`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-d7dbf2e7a732c1667fcc3544 (context), eu-ai-act-regulation-2024-1689/p-ecb5862e9a4b8ff6916d8d9b (cited), eu-ai-act-regulation-2024-1689/p-722943dfb4d8355b6b283d48 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c14026fc-4498-4e31-b35f-8bf7bf933662","kind":"deadline","title":"AI Act notified body cessation and certificate transition","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-ecb5862e9a4b8ff6916d8d9b","quote":"Indien een aangemelde instantie besluit haar conformiteitsbeoordelingsactiviteiten stop te zetten, brengt zij de aanmeldende autoriteit en de betrokken aanbieders zo snel mogelijk, en in het geval van een geplande stopzetting minstens één jaar voor de stopzetting van haar activiteiten, daarvan op de hoogte. De certificaten van de aangemelde instantie kunnen gedurende een periode van negen maanden na de stopzetting van de activiteiten van de aangemelde instantie geldig blijven, op voorwaarde dat een andere aangemelde instantie schriftelijk heeft bevestigd dat zij de verantwoordelijkheid voor de AI-systemen met een hoog risico waarop die certificaten betrekking hebben, op zich zal nemen. Die laatste aangemelde instantie verricht vóór het einde van die periode van negen maanden een volledige beoordeling van de betrokken AI-systemen met een hoog risico, alvorens er nieuwe certificaten voor af te leveren. Ingeval de aangemelde instantie haar activiteiten heeft gestaakt, trekt de aanmeldende autoriteit de aanwijzing in."}],"actor":{"text":"Notified body ceasing activity, successor notified body and notifying authority.","evidenceIds":["e1"]},"action":{"text":"Notify authority and affected providers; successor performs a full assessment before issuing replacement certificates; notifying authority withdraws designation on cessation.","evidenceIds":["e1"]},"conditions":[{"text":"Nine-month continuation conditional on another notified body confirming responsibility in writing.","evidenceIds":["e1"]}],"timing":[{"text":"Notify as soon as possible; for planned cessation at least one year before cessation.","evidenceIds":["e1"]},{"text":"Possible certificate validity for nine months after cessation; successor full assessment before end of that period.","evidenceIds":["e1"]}],"limitations":["Archived consolidated text of 27 July 2026; verify authentic acts, commencement dates, roles, system classification and linked provisions. No classification of Flie is inferred.","Research proposition rejected by Opus; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-ai-act-regulation-2024-1689 p-5583c5e0a84c55492ea9e8b0 (context by lk-102370fb-8323-43c7-8b89-b60d57e888dd, lk-52e03f80-81eb-4adc-821f-c6b3216c494b, lk-794265fe-3a4b-49ac-b097-2f38ff22d953, lk-86fa04f3-e09f-4ae1-b0fa-8b29d923078e, lk-b974373d-f36c-4c27-a199-13ee2161d335)

```text
Artikel 30
Aanmeldingsprocedure
1.
Aanmeldende autoriteiten mogen uitsluitend conformiteitsbeoordelingsinstanties aanmelden die aan de eisen van artikel 31 voldoen.
▼M1
2.
Aanmeldende autoriteiten melden elke in lid 1 bedoelde conformiteitsbeoordelingsinstantie aan bij de Commissie en de andere lidstaten op basis van de in bijlage XIV bedoelde lijst met codes, categorieën en overeenkomstige soorten AI-systemen, gebruikmakend van het door de Commissie ontwikkelde en beheerde elektronische aanmeldingssysteem.
De Commissie is bevoegd overeenkomstig artikel 97 gedelegeerde handelingen vast te stellen om bijlage XIV te wijzigen in het licht van de technische vooruitgang, voortschrijdende kennis of nieuw wetenschappelijk bewijs, door aan de lijst met codes, categorieën en overeenkomstige soorten AI-systemen, een nieuwe code, nieuwe categorie of nieuw soort AI-systeem toe te voegen, een bestaande code, bestaande categorie of bestaande soort AI-systeem van de lijst te schrappen, of een code of soort AI-systeem van de ene naar de andere categorie te verplaatsen.
▼B
3.
Bij de in lid 2 van dit artikel bedoelde aanmelding worden de conformiteitsbeoordelingsactiviteiten, de conformiteitsbeoordelingsmodule(s), de soorten AI-systemen in kwestie en de desbetreffende bekwaamheidsattestatie uitvoerig beschreven. Indien een aanmelding niet gebaseerd is op een accreditatiecertificaat als bedoeld in artikel 29, lid 2, verschaft de aanmeldende autoriteit de Commissie en de andere lidstaten de bewijsstukken waaruit de bekwaamheid van de conformiteitsbeoordelingsinstantie blijkt, evenals de regeling die waarborgt dat de instantie regelmatig wordt gecontroleerd en zal blijven voldoen aan de eisen van artikel 31.
4.
De betrokken conformiteitsbeoordelingsinstantie mag de activiteiten van een aangemelde instantie alleen verrichten als de Commissie en de andere lidstaten binnen twee weken na aanmelding door een aanmeldende autoriteit indien een accreditatiecertificaat bedoeld in artikel 29, lid 2, wordt gebruikt en binnen twee maanden na aanmelding door de aanmeldende autoriteit indien de in artikel 29, lid 3, bedoelde bewijsstukken worden gebruikt, geen bezwaren hebben ingediend.
5.
Indien er bezwaar wordt ingediend, treedt de Commissie onverwijld in overleg met de betrokken lidstaten en de conformiteitsbeoordelingsinstantie. Met het oog daarop besluit de Commissie of de toelating gerechtvaardigd is. De Commissie richt haar besluit aan de betrokken lidstaat en aan de relevante conformiteitsbeoordelingsinstantie.
```

### eu-ai-act-regulation-2024-1689 p-6b52b31c48c2a0d7505bf20b (cited by lk-102370fb-8323-43c7-8b89-b60d57e888dd, lk-86fa04f3-e09f-4ae1-b0fa-8b29d923078e)

```text
Artikel 31
Voorschriften in verband met aangemelde instanties
1.
Een aangemelde instantie wordt naar het recht van een lidstaat opgericht en bezit rechtspersoonlijkheid.
2.
Aangemelde instanties voldoen aan de eisen inzake organisatie, kwaliteitsbeheer, personeel en processen die nodig zijn voor het vervullen van hun taken, alsook aan de passende cyberbeveiligingseisen.
3.
De organisatiestructuur, de toewijzing van verantwoordelijkheden, de rapportagelijnen en het functioneren van aangemelde instanties moeten ervoor zorgen dat er vertrouwen is in hun uitvoering en de resultaten van de conformiteitsbeoordelingsactiviteiten die de aangemelde instanties verrichten.
4.
Aangemelde instanties zijn onafhankelijk van de aanbieder van een AI-systeem met een hoog risico met betrekking waartoe de aanbieder conformiteitsbeoordelingsactiviteiten verricht. Aangemelde instanties zijn ook onafhankelijk van andere operatoren die een economisch belang hebben in beoordeelde AI-systemen met een hoog risico, alsook van concurrenten van de aanbieder. Dit belet echter niet dat beoordeelde AI-systemen met een hoog risico die nodig zijn voor activiteiten van de conformiteitsbeoordelingsinstantie worden gebruikt of dat dergelijke AI-systemen met een hoog risico voor persoonlijke doeleinden worden gebruikt.
5.
Een conformiteitsbeoordelingsinstantie, haar hoogste leidinggevenden en het personeel dat de conformiteitsbeoordelingstaken verricht, zijn niet rechtstreeks of als vertegenwoordiger van de betrokken partijen betrokken bij het ontwerpen, ontwikkelen, verhandelen of gebruiken van de AI-systemen met een hoog risico. Zij oefent geen activiteiten uit die de onafhankelijkheid van haar oordeel of haar integriteit met betrekking tot de conformiteitsbeoordelingsactiviteiten waarvoor zij is aangemeld in het gedrang kunnen brengen. Dit geldt met name voor adviesdiensten.
6.
Aangemelde instanties worden zodanig georganiseerd en functioneren zodanig dat de onafhankelijkheid, objectiviteit en onpartijdigheid van hun activiteiten gewaarborgd zijn. Aangemelde instanties documenteren en implementeren een structuur en procedures voor het waarborgen van de onpartijdigheid en voor het bevorderen en toepassen van de onpartijdigheidsbeginselen in hun gehele organisatie, onder het personeel en in de beoordelingsactiviteiten.
7.
Aangemelde instanties beschikken over gedocumenteerde procedures die waarborgen dat hun personeel, comités, dochterondernemingen, onderaannemers, geassocieerde instanties of personeel van externe instanties overeenkomstig artikel 78 de informatie die zij tijdens conformiteitsbeoordelingsactiviteiten in hun bezit krijgen vertrouwelijk houden, behalve wanneer de openbaarmaking ervan wettelijk vereist is. Het personeel van aangemelde instanties is gebonden aan het beroepsgeheim ten aanzien van alle informatie waarvan het kennisneemt bij de uitoefening van de taken uit hoofde van deze verordening, behalve ten opzichte van de aanmeldende autoriteiten van de lidstaat waar de activiteiten plaatsvinden.
8.
Aangemelde instanties beschikken over de nodige procedures voor de uitoefening van hun activiteiten, waarin voldoende rekening wordt gehouden met de omvang van een aanbieder, de sector waarin deze actief is, de structuur en de relatieve complexiteit van het betreffende AI-systeem.
9.
Aangemelde instanties sluiten voor hun conformiteitsbeoordelingsactiviteiten een passende aansprakelĳkheidsverzekering af, tenzij de wettelijke aansprakelijkheid krachtens het nationale recht door de lidstaat van vestiging wordt gedekt of die lidstaat zelf rechtstreeks verantwoordelijk is voor de conformiteitsbeoordeling.
```

### eu-ai-act-regulation-2024-1689 p-5e099be8c2acf813e1fe29b7 (context by lk-102370fb-8323-43c7-8b89-b60d57e888dd, lk-86fa04f3-e09f-4ae1-b0fa-8b29d923078e)

```text
10.
Aangemelde instanties zijn in staat al hun taken uit hoofde van deze verordening te verrichten met de grootste mate van beroepsintegriteit en met de vereiste bekwaamheid op het specifieke gebied, ongeacht of deze taken door de aangemelde instanties zelf dan wel namens hen en onder hun verantwoordelijkheid worden verricht.
11.
Aangemelde instanties beschikken over voldoende interne deskundigheid om de namens hen door externe partijen verrichte taken doeltreffend te kunnen evalueren. De aangemelde instantie moet permanent beschikken over voldoende administratief, technisch, juridisch en wetenschappelijk personeel dat ervaring heeft met en kennis over de relevante soorten AI-systemen, gegevens en gegevensverwerking en de voorschriften van afdeling 2.
12.
Aangemelde instanties nemen deel aan coördinatieactiviteiten als bedoeld in artikel 38. Zij nemen ook rechtstreeks deel aan of worden vertegenwoordigd in Europese normalisatie-instellingen of zorgen ervoor op de hoogte te zijn van actuele relevante normen.
```

### eu-ai-act-regulation-2024-1689 p-ecb5862e9a4b8ff6916d8d9b (cited by lk-2ddde947-71e2-4c7f-9f2b-152efb399388, lk-772d24cb-39c4-42a8-93a4-21de704c7a6a, lk-a84479d9-f4a4-4db4-b4b5-c42086ea1bf9, lk-c14026fc-4498-4e31-b35f-8bf7bf933662)

```text
Artikel 36
Wijzigingen in de aanmelding
1.
De aanmeldende autoriteit stelt de Commissie en de andere lidstaten via het in artikel 30, lid 2, bedoelde elektronische aanmeldingssysteem in kennis van alle relevante wijzigingen in de aanmelding van een aangemelde instantie.
2.
De in artikel 29 en artikel 30 vastgelegde procedures zijn van toepassing op uitbreidingen van de reikwijdte van de aanmelding.
Voor andere wijzigingen met betrekking tot de aanmelding dan uitbreidingen van de reikwijdte, zijn de procedures van de leden 3 tot en met 9 van toepassing.
3.
Indien een aangemelde instantie besluit haar conformiteitsbeoordelingsactiviteiten stop te zetten, brengt zij de aanmeldende autoriteit en de betrokken aanbieders zo snel mogelijk, en in het geval van een geplande stopzetting minstens één jaar voor de stopzetting van haar activiteiten, daarvan op de hoogte. De certificaten van de aangemelde instantie kunnen gedurende een periode van negen maanden na de stopzetting van de activiteiten van de aangemelde instantie geldig blijven, op voorwaarde dat een andere aangemelde instantie schriftelijk heeft bevestigd dat zij de verantwoordelijkheid voor de AI-systemen met een hoog risico waarop die certificaten betrekking hebben, op zich zal nemen. Die laatste aangemelde instantie verricht vóór het einde van die periode van negen maanden een volledige beoordeling van de betrokken AI-systemen met een hoog risico, alvorens er nieuwe certificaten voor af te leveren. Ingeval de aangemelde instantie haar activiteiten heeft gestaakt, trekt de aanmeldende autoriteit de aanwijzing in.
4.
Wanneer een aanmeldende autoriteit voldoende reden heeft om van mening te zijn dat een aangemelde instantie niet meer aan de eisen van artikel 31 voldoet of haar verplichtingen niet nakomt, moet de aanmeldende autoriteit de kwestie onverwijld zo zorgvuldig mogelijk onderzoeken. In die context stelt zij de betrokken aangemelde instantie in kennis van de geopperde bezwaren en biedt zij haar de mogelijkheid haar standpunten kenbaar te maken. Als de aanmeldende autoriteit tot de conclusie komt dat de aangemelde instantie niet meer aan de eisen van artikel 31 voldoet of haar verplichtingen niet nakomt, wordt de aanwijzing door haar beperkt, geschorst of ingetrokken, als passend, afhankelijk van de ernst van het niet naleven van die eisen of verplichtingen. Zij brengt de Commissie en de andere lidstaten daar onmiddellijk van op de hoogte.
5.
Indien de aanwijzing van een aangemelde instantie wordt geschorst, beperkt of geheel of gedeeltelijk wordt ingetrokken, stelt die aangemelde instantie de betrokken aanbieders binnen tien dagen hiervan in kennis.
6.
Indien een aanwijzing wordt beperkt, geschorst of ingetrokken, onderneemt de aanmeldende autoriteit de nodige stappen om ervoor te zorgen dat de dossiers van de betrokken aangemelde instantie worden bewaard en op verzoek ter beschikking worden gesteld van aanmeldende autoriteiten in andere lidstaten en van markttoezichtautoriteiten.
7.
In geval van beperking, schorsing of intrekking van een aanwijzing:
a)
beoordeelt de aanmeldende autoriteit het gevolg voor de door de aangemelde instantie afgegeven certificaten;
b)
```

### eu-ai-act-regulation-2024-1689 p-722943dfb4d8355b6b283d48 (cited by lk-2ddde947-71e2-4c7f-9f2b-152efb399388, lk-772d24cb-39c4-42a8-93a4-21de704c7a6a, lk-a84479d9-f4a4-4db4-b4b5-c42086ea1bf9, lk-c14026fc-4498-4e31-b35f-8bf7bf933662)

```text
dient de aanmeldende autoriteit binnen drie maanden na mededeling van de wijzigingen in de aanwijzing een verslag over haar bevindingen in bij de Commissie en de overige lidstaten;
c)
schrijft de aanmeldende autoriteit voor dat de aangemelde instantie binnen een redelijke, door de autoriteit bepaalde termijn, onterecht afgegeven certificaten schorst of intrekt, zulks om de voortdurende conformiteit van de in de handel gebrachte AI-systemen met een hoog risico te waarborgen;
d)
stelt de aanmeldende autoriteit de Commissie en de lidstaten in kennis van certificaten die moeten worden geschorst of ingetrokken;
e)
verstrekt de aanmeldende autoriteit de nationale bevoegde autoriteiten van de lidstaat waar de aanbieder zijn geregistreerde vestigingsplaats heeft, alle relevante informatie over de certificaten waarvan zij de schorsing of intrekking heeft gelast; die autoriteit neemt de gepaste maatregelen die nodig zijn om een mogelijk risico voor de gezondheid, veiligheid of grondrechten af te wenden.
8.
Met uitzondering van onterecht afgegeven certificaten en indien een aanwijzing is geschorst of beperkt, blijven de certificaten geldig in een van de volgende omstandigheden:
a)
de aanmeldende autoriteit heeft binnen één maand na de schorsing of beperking bevestigd dat er met betrekking tot de certificaten waarop de schorsing of beperking van toepassing is, geen risico’s voor de gezondheid, veiligheid of grondrechten bestaan, en de aanmeldende autoriteit heeft voorzien in een termijn voor maatregelen om de schorsing of beperking te ondervangen, of
b)
de aanmeldende autoriteit heeft bevestigd dat er geen certificaten in verband met de schorsing zullen worden afgegeven, gewijzigd, of opnieuw afgegeven gedurende de schorsing of beperking en geeft aan of de aangemelde instantie het vermogen heeft om de bestaande, voor de periode van schorsing of beperking afgegeven certificaten te blijven monitoren en daarvoor verantwoordelijk te blijven; indien de aanmeldende autoriteit vaststelt dat de aangemelde instantie niet in staat is bestaande afgegeven certificaten te ondersteunen, bevestigt de aanbieder van het systeem waarop het certificaat betrekking heeft binnen drie maanden na de schorsing of beperking aan de nationale bevoegde autoriteiten van de lidstaat waar hij zijn geregistreerde vestigingsplaats heeft via schriftelijke weg dat in plaats van de aangemelde instantie een andere gekwalificeerde aangemelde instantie tijdelijk de certificaten tijdens de periode van schorsing of beperking zal monitoren en er de verantwoordelijkheid voor zal dragen.
9.
Met uitzondering van onterecht afgegeven certificaten en indien een aanwijzing is ingetrokken, blijven de certificaten in de volgende omstandigheden negen maanden geldig:
a)
de nationale bevoegde autoriteit van de lidstaat waar de aanbieder van het onder het certificaat vallende AI-systeem met een hoog risico zijn geregistreerde vestigingsplaats heeft, bevestigd heeft dat de betreffende AI-systemen met een hoog risico geen risico voor de gezondheid, veiligheid of grondrechten inhouden, en
b)
een andere aangemelde instantie schriftelijk heeft bevestigd dat zij de onmiddellijke verantwoordelijkheid voor deze AI-systemen op zich neemt en haar beoordeling binnen twaalf maanden na intrekking van de aanwijzing afrondt.
Onder de in de eerste alinea bedoelde omstandigheden kan de nationale bevoegde autoriteit van de lidstaat waarin de aanbieder van het systeem waarop het certificaat betrekking heeft, zijn vestigingsplaats heeft, de voorlopige geldigheidsduur van de certificaten verlengen met perioden van drie maanden, die samen niet meer dan twaalf maanden mogen bedragen.
```

### eu-ai-act-regulation-2024-1689 p-ee9d87bf72d1d1d95170c9cd (context by lk-2ddde947-71e2-4c7f-9f2b-152efb399388, lk-772d24cb-39c4-42a8-93a4-21de704c7a6a)

```text
De nationale bevoegde autoriteit of de aangemelde instantie die de functies van de door de wijziging van de aanwijzing getroffen aangemelde instantie vervult, stelt de Commissie, de andere lidstaten en de andere aangemelde instanties hiervan onmiddellijk in kennis.
```

### eu-ai-act-regulation-2024-1689 p-0b06aeb979ac79432954cb22 (cited by lk-52e03f80-81eb-4adc-821f-c6b3216c494b, lk-585359bd-3389-4275-9dba-6d3e0132eb13, lk-794265fe-3a4b-49ac-b097-2f38ff22d953, lk-b974373d-f36c-4c27-a199-13ee2161d335)

```text
Een conformiteitsbeoordelingsinstantie die is aangewezen uit hoofde van meer dan één onderdeel van de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie, moet slechts eenmaal een aanvraag indienen om uit hoofde van deze verordening te worden aangewezen. Een aanwijzing op grond van deze verordening is van toepassing op alle in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie waarvoor de conformiteitsbeoordelingsinstantie is aangewezen.
De procedure voor één enkele aanvraag en één uniforme beoordeling voorkomt onnodig dubbel werk bouwt voort op de bestaande procedures voor aanwijzing overeenkomstig de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie en waarborgt de naleving van de eisen met betrekking tot aangemelde instanties uit hoofde van zowel deze verordening als de relevante harmonisatiewetgeving van de Unie.
9.
Een aanmeldende autoriteit die is aangewezen uit hoofde van de in afdeling A van bijlage I bedoelde harmonisatiewetgeving van de Unie, is ook de aanmeldende autoriteit voor de toepassing van de in lid 8 bedoelde procedure voor één enkele aanvraag en één uniforme beoordeling, tenzij de lidstaat voor deze verordening een andere aanmeldende autoriteit aanwijst.
▼B
```

### eu-ai-act-regulation-2024-1689 p-feffa2146a459a7f2b601d06 (cited by lk-52e03f80-81eb-4adc-821f-c6b3216c494b, lk-585359bd-3389-4275-9dba-6d3e0132eb13, lk-794265fe-3a4b-49ac-b097-2f38ff22d953, lk-b974373d-f36c-4c27-a199-13ee2161d335)

```text
Artikel 29
Verzoek om aanmelding van een conformiteitsbeoordelingsinstantie
1.
Conformiteitsbeoordelingsinstanties dienen een verzoek om aanmelding in bij de aanmeldende autoriteit van de lidstaat waar zij zijn gevestigd.
2.
Het verzoek om aanmelding gaat vergezeld van een beschrijving van de conformiteitsbeoordelingsactiviteiten, de conformiteitsbeoordelingsmodule(s) en de soorten AI-systemen waarvoor de conformiteitsbeoordelingsinstantie verklaart bekwaam te zijn en, indien dit bestaat, van een accreditatiecertificaat dat is afgegeven door een nationale accreditatie-instantie, waarin wordt verklaard dat de conformiteitsbeoordelingsinstantie voldoet aan de eisen van artikel 31.
Geldige documenten met betrekking tot bestaande aanwijzingen van de verzoekende aangemelde instantie uit hoofde van andere harmonisatiewetgeving van de Unie worden bijgevoegd.
3.
Wanneer de betrokken conformiteitsbeoordelingsinstantie geen accreditatiecertificaat kan overleggen, verschaft zij de aanmeldende autoriteit alle bewijsstukken die nodig zijn om haar overeenstemming met de eisen van artikel 31 te verifiëren en te erkennen en om daar geregeld toezicht op te houden.
▼M1
4.
Voor aangemelde instanties die uit hoofde van andere harmonisatiewetgeving van de Unie zijn aangewezen, kunnen waar passend alle documenten en certificaten met betrekking tot die aanwijzingen worden gebruikt om hun aanwijzingsprocedure krachtens deze verordening te ondersteunen en te bespoedigen.
Aangemelde instanties die hoofde van de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie zijn aangewezen en de in artikel 28, lid 8, bedoelde procedure voor één uniforme beoordeling ondergaan, dienen de enkele aanvraag voor beoordeling in bij de aanmeldende autoriteit die uit hoofde van die harmonisatiewetgeving van de Unie is aangewezen.
Om de voor aangemelde instanties verantwoordelijke autoriteit in staat te stellen de continue naleving van alle eisen van artikel 31 te monitoren en te verifiëren, werkt de aangemelde instantie de in de leden 2 en 3 bij dit artikel bedoelde documentatie telkens bij wanneer relevante veranderingen plaatsvinden.
▼B
```

### eu-ai-act-regulation-2024-1689 p-8626d14396ff64b24c30c090 (context by lk-585359bd-3389-4275-9dba-6d3e0132eb13)

```text
Artikel 28
Aanmeldende autoriteiten
1.
Elke lidstaat wijst ten minste één aanmeldende autoriteit aan of richt een aanmeldende autoriteit op die verantwoordelijk is voor het opzetten en uitvoeren van de nodige procedures voor de beoordeling, aanwijzing en aanmelding van conformiteitsbeoordelingsinstanties en voor het toezicht erop. Deze procedures worden ontwikkeld in samenwerking tussen de aanmeldende autoriteiten van alle lidstaten.
2.
De lidstaten kunnen besluiten de beoordeling en het toezicht als bedoeld in lid 1 overeenkomstig Verordening (EG) nr. 765/2008 te laten uitvoeren door een nationale accreditatie-instantie in de zin van die verordening.
3.
Aanmeldende autoriteiten worden zodanig opgericht en georganiseerd en functioneren zodanig dat zich geen belangenconflicten met conformiteitsbeoordelingsinstanties voordoen en dat de objectiviteit en onpartijdigheid van hun activiteiten gewaarborgd zijn.
4.
Aanmeldende autoriteiten worden zodanig georganiseerd dat besluiten in verband met de aanmelding van conformiteitsbeoordelingsinstanties worden genomen door bekwame personen die niet de beoordeling van die instanties hebben verricht.
5.
Aanmeldende autoriteiten bieden of verrichten geen activiteiten die worden uitgevoerd door conformiteitsbeoordelingsinstanties en verlenen geen adviezen op commerciële of concurrentiële basis.
6.
Aanmeldende autoriteiten waarborgen dat de door hen verkregen informatie overeenkomstig artikel 78 vertrouwelijk wordt behandeld.
7.
Aanmeldende autoriteiten beschikken over een toereikend aantal bekwame personeelsleden om hun taken naar behoren uit te voeren. Bekwame personeelsleden beschikken, indien van toepassing, over de nodige deskundigheid voor hun functies op gebieden als informatietechnologie, AI en recht, met inbegrip van het toezicht op de grondrechten.
▼M1
8.
De uit hoofde van deze verordening aanmeldende autoriteiten, die verantwoordelijk zijn voor AI-systemen die onder de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie vallen, zorgen ervoor dat een conformiteitsbeoordelingsinstantie die een aanvraag tot aanwijzing indient op grond van zowel deze verordening als de in afdeling A van bijlage I bedoelde harmonisatiewetgeving van de Unie, de mogelijkheid krijgt om één enkele aanvraag in te dienen en een procedure voor één uniforme beoordeling ondergaat om te worden aangewezen uit hoofde van deze verordening en de in afdeling A van bijlage I bedoelde harmonisatiewetgeving van de Unie, indien de relevante harmonisatiewetgeving van de Unie voorziet in een dergelijke procedure voor één enkele aanvraag en één uniforme beoordeling. Daartoe werken de op grond van deze verordening aangewezen aanmeldende autoriteiten en de op grond van de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie aangewezen autoriteiten samen bij hun beoordelingen.
De in dit lid bedoelde procedure voor één enkele aanvraag en één uniforme beoordeling wordt ook ter beschikking gesteld aan aangemelde instanties die reeds uit hoofde van de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie zijn aangewezen, wanneer die aangemelde instanties uit hoofde van deze verordening een aanvraag voor aanwijzing indienen, mits de relevante harmonisatiewetgeving van de Unie in een dergelijke procedure voorziet.
```

### eu-ai-act-regulation-2024-1689 p-e2935ff078a33eb0a7fa26a0 (context by lk-624931e5-0cb1-44b4-a8e3-dc4f5da576d1, lk-b685e735-2aa7-44bb-8e92-f249565beabc)

```text
AI-systemen die onder bijlage I, afdeling A, punt 3, vallen.
AIP 0104
AI-systemen die onder bijlage I, afdeling A, punt 4, vallen.
AIP 0105
AI-systemen die onder bijlage I, afdeling A, punt 5, vallen.
AIP 0106
AI-systemen die onder bijlage I, afdeling A, punt 6, vallen.
AIP 0107
AI-systemen die onder bijlage I, afdeling A, punt 7, vallen.
AIP 0108
AI-systemen die onder bijlage I, afdeling A, punt 8, vallen.
AIP 0109
AI-systemen die onder bijlage I, afdeling A, punt 9, vallen.
AIP 0110
AI-systemen die onder bijlage I, afdeling A, punt 10, vallen.
AIP 0111
AI-systemen die onder bijlage I, afdeling A, punt 11, vallen.
AIP 0112
AI-systemen die onder bijlage I, afdeling A, punt 12, vallen.
b. AI-systemen die onder bijlage III, punt 1, vallen
```

### eu-ai-act-regulation-2024-1689 p-841bafb5c4bf97c0101e641f (cited by lk-624931e5-0cb1-44b4-a8e3-dc4f5da576d1, lk-8f42c5f9-d7f5-4b9e-bf6e-e0570836463d)

```text
Code AI-verordening
AIB 0201
Systemen voor biometrische identificatie op afstand
AIB 0202
AI-systemen voor biometrische categorisering
AIB 0203
AI-systemen voor het herkennen van emoties
3. AI-technologiespecifieke codes
a. Symbolische AI- en expertsystemen
Code AI-verordening
AIH 0101
AI-systemen op basis van symbolische AI, expert- en op kennis gebaseerde systemen, en AI-systemen op basis van zoekopdrachten en optimalisatie
b. Machinaal leren, met uitzondering van generatieve AI en AI-systemen voor algemene doeleinden
Code AI-verordening
AIH 0201
AI-systemen voor de verwerking van gestructureerde gegevens
AIH 0202
AI-systemen voor de verwerking van signaal- en audiogegevens
AIH 0203
AI-systemen voor de verwerking van tekstgegevens
```

### eu-ai-act-regulation-2024-1689 p-685424168ecb3d45d48f3775 (cited by lk-624931e5-0cb1-44b4-a8e3-dc4f5da576d1, lk-8f42c5f9-d7f5-4b9e-bf6e-e0570836463d)

```text
AIH 0204
AI-systemen voor de verwerking van beelden en video’s
AIH 0205
AI-systemen die van hun omgeving leren, met uitzondering van AI-systemen die onder AIH 0401 vallen
c. AI-systemen op basis van AI-modellen voor algemene doeleinden of generatieve AI
Code AI-verordening
AIH 0301
Generatieve AI-systemen, met inbegrip van AI-systemen die zijn gebaseerd op AI-modellen voor algemene doeleinden
d. Opkomende AI-technologieën
Code AI-verordening
AIH 0401
AI-systemen op basis van andere opkomende AI-technologieën die niet onder andere codes vallen, met inbegrip van agentische AI
4. Verzoek om aanwijzing
De conformiteitsbeoordelingsinstanties maken gebruik van de lijsten met codes, categorieën en overeenkomstige soorten AI-systemen in deze bijlage bij het specificeren van de soorten AI-systemen in het in artikel 29 bedoelde verzoek om aanwijzing.
( 1 ) Verordening (EU) nr. 1025/2012 van het Europees Parlement en de Raad van 25 oktober 2012 betreffende Europese normalisatie, tot wijziging van de Richtlijnen 89/686/EEG en 93/15/EEG van de Raad alsmede de Richtlijnen 94/9/EG, 94/25/EG, 95/16/EG, 97/23/EG, 98/34/EG, 2004/22/EG, 2007/23/EG, 2009/23/EG en 2009/105/EG van het Europees Parlement en de Raad en tot intrekking van Beschikking 87/95/EEG van de Raad en Besluit nr. 1673/2006/EG van het Europees Parlement en de Raad (PB L 316 van 14.11.2012, blz. 12, ELI: http://data.europa.eu/eli/reg/2012/1025/oj).
( 1 ) Richtlijn (EU) 2016/943 van het Europees Parlement en de Raad van 8 juni 2016 betreffende de bescherming van niet-openbaar gemaakte knowhow en bedrijfsinformatie (bedrijfsgeheimen) tegen het onrechtmatig verkrijgen, gebruiken en openbaar maken daarvan (PB L 157 van 15.6.2016, blz. 1).
( *1 ) Verordening (EU) 2024/1689 van het Europees Parlement en de Raad van 13 juni 2024 tot vaststelling van geharmoniseerde regels betreffende artificiële intelligentie en tot wijziging van de Verordeningen (EG) nr. 300/2008, (EU) nr. 167/2013, (EU) nr. 168/2013, (EU) 2018/858, (EU) 2018/1139 en (EU) 2019/2144 en de Richtlijnen 2014/90/EU, (EU) 2016/797 en (EU) 2020/1828 (verordening artificiële intelligentie) (PB L, 2024/1689, 12.7.2024, ELI: http://data.europa.eu/eli/reg/2024/1689/oj).”.
( *2 ) Verordening (EU) 2024/1689 van het Europees Parlement en de Raad van 13 juni 2024 tot vaststelling van geharmoniseerde regels betreffende artificiële intelligentie en tot wijziging van de Verordeningen (EG) nr. 300/2008, (EU) nr. 167/2013, (EU) nr. 168/2013, (EU) 2018/858, (EU) 2018/1139 en (EU) 2019/2144 en de Richtlijnen 2014/90/EU, (EU) 2016/797 en (EU) 2020/1828 (verordening artificiële intelligentie) (PB L, 2024/1689, 12.7.2024, ELI: http://data.europa.eu/eli/reg/2024/1689/oj).”.
( *3 ) Verordening (EU) 2024/1689 van het Europees Parlement en de Raad van 13 juni 2024 tot vaststelling van geharmoniseerde regels betreffende artificiële intelligentie en tot wijziging van de Verordeningen (EG) nr. 300/2008, (EU) nr. 167/2013, (EU) nr. 168/2013, (EU) 2018/858, (EU) 2018/1139 en (EU) 2019/2144 en de Richtlijnen 2014/90/EU, (EU) 2016/797 en (EU) 2020/1828 (verordening artificiële intelligentie) (PB L, 2024/1689, 12.7.2024, ELI: http://data.europa.eu/eli/reg/2024/1689/oj).”.
( *4 ) Verordening (EU) 2024/1689 van het Europees Parlement en de Raad van 13 juni 2024 tot vaststelling van geharmoniseerde regels betreffende artificiële intelligentie en tot wijziging van de Verordeningen (EG) nr. 300/2008, (EU) nr. 167/2013, (EU) nr. 168/2013, (EU) 2018/858, (EU) 2018/1139 en (EU) 2019/2144 en de Richtlijnen 2014/90/EU, (EU) 2016/797 en (EU) 2020/1828 (verordening artificiële intelligentie) (PB L, 2024/1689, 12.7.2024, ELI: http://data.europa.eu/eli/reg/2024/1689/oj).”.
```

### eu-ai-act-regulation-2024-1689 p-e8bfce60a789c0026b06db99 (context by lk-769fa1eb-4138-4daa-9adf-7d342e52f7ff)

```text
a)
de naam en het adres van de aanbieder en, indien de aanvraag wordt ingediend door een gemachtigde, ook diens naam en adres;
b)
de lijst met AI-systemen die vallen onder hetzelfde kwaliteitsbeheersysteem;
c)
de technische documentatie voor elk AI-systeem dat valt onder hetzelfde kwaliteitsbeheersysteem;
d)
de documentatie betreffende het kwaliteitsbeheersysteem, dat alle in artikel 17 vermelde aspecten beslaat;
e)
een beschrijving van de ingestelde procedures om te zorgen dat het kwaliteitsbeheersysteem adequaat en doeltreffend blijft;
f)
een schriftelijke verklaring dat er geen gelijkluidende aanvraag bij een andere aangemelde instantie is ingediend.
3.2. Het kwaliteitsbeheersysteem wordt beoordeeld door de aangemelde instantie, die bepaalt of wordt voldaan aan de in artikel 17 bedoelde eisen.
Het besluit wordt meegedeeld aan de aanbieder of diens gemachtigde.
In deze kennisgeving zijn de conclusies van de beoordeling van het kwaliteitsbeheersysteem opgenomen, evenals de met redenen omklede beoordelingsbeslissing.
3.3. Het goedgekeurde kwaliteitsbeheersysteem wordt zodanig uitgevoerd en onderhouden door de aanbieder dat het toereikend en efficiënt blijft.
3.4. Voorgenomen wijzigingen in het goedgekeurde kwaliteitsbeheersysteem of de lijst met AI-systemen waarop het beheersysteem van toepassing is, worden door de aanbieder meegedeeld aan de aangemelde instantie.
De voorgestelde wijzigingen worden beoordeeld door de aangemelde instantie, die beslist of het gewijzigde kwaliteitsbeheersysteem blijft voldoen aan de in punt 3.2 bedoelde eisen dan wel of een nieuwe beoordeling noodzakelijk is.
De aangemelde instantie stelt de aanbieder in kennis van haar beslissing. In deze kennisgeving zijn de conclusies van de beoordeling van de wijzigingen opgenomen, evenals de met redenen omklede beoordelingsbeslissing.
4. Controle van de technische documentatie.
```

### eu-ai-act-regulation-2024-1689 p-b18c6179fe6bcc6cecd89fe6 (cited by lk-769fa1eb-4138-4daa-9adf-7d342e52f7ff)

```text
4.1. In aanvulling op de in punt 3 bedoelde aanvraag, wordt een aanvraag bij een aangemelde instantie naar keuze ingediend door de aanbieder voor de beoordeling van de technische documentatie die betrekking heeft op het AI-systeem dat de aanbieder voornemens is in de handel te brengen of in gebruik te stellen en waarop het in punt 3 bedoelde kwaliteitsbeheersysteem van toepassing is.
4.2. De aanvraag omvat:
a)
de naam en het adres van de aanbieder;
b)
een schriftelijke verklaring dat er geen gelijkluidende aanvraag bij een andere aangemelde instantie is ingediend;
c)
de in bijlage IV bedoelde technische documentatie.
4.3. De technische documentatie wordt beoordeeld door de aangemelde instantie. Indien relevant en beperkt tot wat nodig is om haar taken uit te voeren, wordt aan de aangemelde instantie volledige toegang verleend tot de gebruikte reeksen trainings-, validatie- en testdata, onder meer, indien passend en met inachtneming van beveiligingswaarborgen, via API’s of andere relevante technische middelen en instrumenten die toegang op afstand mogelijk maken.
4.4. Bij de beoordeling van de technische documentatie kan de aangemelde instantie eisen dat de aanbieder nader bewijs overlegt of nadere tests uitvoert, zodat een passende conformiteitsbeoordeling kan worden uitgevoerd om te controleren of het AI-systeem voldoet aan de eisen van hoofdstuk III, afdeling 2. Indien de aangemelde instantie niet tevreden is met de door de aanbieder uitgevoerde tests, voert de aangemelde instantie zelf toereikende tests uit, voor zover passend.
4.5. Indien dat noodzakelijk is om te beoordelen of het AI-systeem met een hoog risico voldoet aan de eisen van hoofdstuk III, afdeling 2, nadat alle andere redelijke manieren om de conformiteit te verifiëren, zijn uitgeput of ontoereikend zijn gebleken, en na een met redenen omkleed verzoek, krijgt de aangemelde instantie eveneens toegang tot de trainings- en getrainde modellen van het AI-systeem, met inbegrip van de relevante parameters ervan. Die toegang is onderworpen aan het bestaande Unierecht inzake de bescherming van intellectuele eigendom en bedrijfsgeheimen.
4.6. Het besluit van de aangemelde instantie wordt meegedeeld aan de aanbieder of diens gemachtigde. In deze kennisgeving zijn de conclusies van de beoordeling van de technische documentatie opgenomen, evenals de met redenen omklede beoordelingsbeslissing.
Indien het AI-systeem voldoet aan de eisen van hoofdstuk III, afdeling 2, geeft de aangemelde instantie een beoordelingscertificaat technische documentatie van de Unie af. Het certificaat bevat naam en adres van de aanbieder, de controlebevindingen, de eventuele voorwaarden voor de geldigheid van het certificaat en de noodzakelijke gegevens voor de identificatie van het AI-systeem.
Het certificaat en de bijlagen daarbij bevatten alle relevante informatie voor de evaluatie van de conformiteit van het AI-systeem en maken het mogelijk het in gebruik zijnde AI-systeem te controleren, indien van toepassing.
Indien het AI-systeem niet voldoet aan de eisen van hoofdstuk III, afdeling 2, weigert de aangemelde instantie een beoordelingscertificaat technische documentatie van de Unie te verstrekken en brengt zij de aanvrager hiervan op de hoogte met vermelding van de precieze redenen voor de weigering.
Indien het AI-systeem niet voldoet aan de eis met betrekking tot de gebruikte trainingsdata, moet het AI-systeem opnieuw worden getraind voorafgaand aan de aanvraag voor een nieuwe conformiteitsbeoordeling. In dit geval bevat de met redenen omklede beoordelingsbeslissing van de aangemelde instantie waarin het beoordelingscertificaat technische documentatie van de Unie wordt geweigerd de specifieke overwegingen ten aanzien van de kwaliteitsdata die worden gebruikt voor de training van het AI-systeem, met name over de redenen waarom deze niet voldoen.
4.7. Eventuele wijzigingen in het AI-systeem die van invloed kunnen zijn op de naleving door het AI-systeem van de eisen of het beoogde doel, worden beoordeeld door de aangemelde instantie die het beoordelingscertificaat technische documentatie van de Unie heeft verstrekt. De aanbieder informeert die aangemelde instantie over zijn voornemen om een van voornoemde wijzigingen door te voeren of wanneer hij zich anderszins bewust wordt van het bestaan van dergelijke wijzigingen. De aangemelde instantie beoordeelt de voorgenomen wijzigingen en beslist of deze een nieuwe conformiteitsbeoordeling vereisen overeenkomstig artikel 43, lid 4, dan wel of een aanvulling op het beoordelingscertificaat technische documentatie van de Unie volstaat. In het laatste geval beoordeelt de aangemelde instantie de wijzigingen, stelt zij de aanbieder in kennis van haar besluit en verstrekt hem, indien de wijzigingen worden goedgekeurd, een aanvulling op het beoordelingscertificaat technische documentatie van de Unie.
5. Toezicht op het goedgekeurde kwaliteitsbeheersysteem.
5.1. Het doel van het door de aangemelde instantie in punt 3 bedoelde uitgevoerde toezicht is te waarborgen dat de aanbieder naar behoren voldoet aan de algemene voorwaarden van het goedgekeurde kwaliteitsbeheersysteem.
5.2. De aanbieder stelt de aangemelde instantie in staat om voor beoordelingsdoeleinden toegang te krijgen tot de locatie waar het ontwerp, de ontwikkeling en het testen van de AI-systemen plaatsvindt. De aanbieder deelt voorts alle nodige informatie met de aangemelde instantie.
```

### eu-ai-act-regulation-2024-1689 p-4503db820b44041184bcc409 (context by lk-769fa1eb-4138-4daa-9adf-7d342e52f7ff)

```text
5.3. De aangemelde instantie verricht periodieke audits om te controleren of de aanbieder het kwaliteitsbeheersysteem onderhoudt en toepast en verstrekt de aanbieder een auditverslag. In het kader van deze audits kan de aangemelde instantie aanvullende tests uitvoeren van de AI-systemen waarvoor een beoordelingscertificaat technische documentatie van de Unie is verstrekt.
BIJLAGE VIII
Informatie die moet worden verstrekt bij de registratie van AI-systemen met een hoog risico in overeenstemming met artikel 49
Afdeling A — Informatie die moet worden ingediend door aanbieders van AI-systemen met een hoog risico overeenkomstig artikel 49, lid 1
Voor wat betreft AI-systemen met een hoog risico die moeten worden geregistreerd in overeenstemming met artikel 49, lid 1, wordt de volgende informatie verstrekt en daarna actueel gehouden:
1.
de naam, het adres en de contactgegevens van de aanbieder;
2.
indien de informatie wordt ingediend door een andere persoon namens de aanbieder, de naam, het adres en de contactgegevens van die persoon;
3.
de naam, het adres en de contactgegevens van de gemachtigde, indien van toepassing;
4.
de handelsnaam van het AI-systeem, evenals eventuele aanvullende ondubbelzinnige verwijzingen waarmee het AI-systeem kan worden geïdentificeerd en getraceerd;
5.
een beschrijving van het beoogde doel van het AI-systeem en van de componenten en functies die door dit AI-systeem worden ondersteund;
6.
een basale en beknopte beschrijving van de door het systeem gebruikte informatie (data, input) en de operationele logica ervan;
7.
de status van het AI-systeem (in de handel, in gebruik, niet langer in de handel/in gebruik, teruggeroepen);
8.
```

### eu-ai-act-regulation-2024-1689 p-974be1a877bafdf1d6760808 (context by lk-8f42c5f9-d7f5-4b9e-bf6e-e0570836463d)

```text
( *5 ) Verordening (EU) 2024/1689 van het Europees Parlement en de Raad van 13 juni 2024 tot vaststelling van geharmoniseerde regels betreffende artificiële intelligentie en tot wijziging van de Verordeningen (EG) nr. 300/2008, (EU) nr. 167/2013, (EU) nr. 168/2013, (EU) 2018/858, (EU) 2018/1139 en (EU) 2019/2144 en de Richtlijnen 2014/90/EU, (EU) 2016/797 en (EU) 2020/1828 (verordening artificiële intelligentie) (PB L, 2024/1689, 12.7.2024, ELI: http://data.europa.eu/eli/reg/2024/1689/oj).”.
( *6 ) Verordening (EU) 2024/1689 van het Europees Parlement en de Raad van 13 juni 2024 tot vaststelling van geharmoniseerde regels betreffende artificiële intelligentie en tot wijziging van de Verordeningen (EG) nr. 300/2008, (EU) nr. 167/2013, (EU) nr. 168/2013, (EU) 2018/858, (EU) 2018/1139 en (EU) 2019/2144 en de Richtlijnen 2014/90/EU, (EU) 2016/797 en (EU) 2020/1828 (verordening artificiële intelligentie) (PB L, 2024/1689, 12.7.2024, ELI: http://data.europa.eu/eli/reg/2024/1689/oj).”.
( *7 ) Verordening (EU) 2024/1689 van het Europees Parlement en de Raad van 13 juni 2024 tot vaststelling van geharmoniseerde regels betreffende artificiële intelligentie en tot wijziging van de Verordeningen (EG) nr. 300/2008, (EU) nr. 167/2013, (EU) nr. 168/2013, (EU) 2018/858, (EU) 2018/1139 en (EU) 2019/2144 en de Richtlijnen 2014/90/EU, (EU) 2016/797 en (EU) 2020/1828 (verordening artificiële intelligentie) (PB L, 2024/1689, 12.7.2024, ELI: http://data.europa.eu/eli/reg/2024/1689/oj).”.
( *8 ) Verordening (EU) 2024/1689 van het Europees Parlement en de Raad van 13 juni 2024 tot vaststelling van geharmoniseerde regels betreffende artificiële intelligentie en tot wijziging van de Verordeningen (EG) nr. 300/2008, (EU) nr. 167/2013, (EU) nr. 168/2013, (EU) 2018/858, (EU) 2018/1139 en (EU) 2019/2144 en de Richtlijnen 2014/90/EU, (EU) 2016/797 en (EU) 2020/1828 (verordening artificiële intelligentie) (PB L, 2024/1689, 12.7.2024, ELI: http://data.europa.eu/eli/reg/2024/1689/oj).”.
( 1 ) Richtlijn (EU) 2020/1828 van het Europees Parlement en de Raad van 25 november 2020 betreffende representatieve vorderingen ter bescherming van de collectieve belangen van consumenten en tot intrekking van Richtlijn 2009/22/EG (PB L 409 van 4.12.2020, blz. 1).
```

### eu-ai-act-regulation-2024-1689 p-d7dbf2e7a732c1667fcc3544 (context by lk-a84479d9-f4a4-4db4-b4b5-c42086ea1bf9, lk-c14026fc-4498-4e31-b35f-8bf7bf933662)

```text
Artikel 35
Identificatienummers en lijsten van aangemelde instanties
1.
De Commissie kent elke aangemelde instantie één enkel identificatienummer toe, zelfs wanneer een instantie op grond van meer dan één handeling van de Unie is aangemeld.
2.
De Commissie maakt de lijst van krachtens deze verordening aangemelde instanties openbaar, onder vermelding van hun identificatienummers en de activiteiten waarvoor zij zijn aangemeld. De Commissie zorgt ervoor dat de lijst actueel blijft.
```

### eu-ai-act-regulation-2024-1689 p-79d56bc0bc0cb184b8fa71f4 (context by lk-b685e735-2aa7-44bb-8e92-f249565beabc)

```text
g)
de modaliteit (bv. tekst, afbeelding) en het formaat van de input en output;
h)
de licentie voor het model.
2.
Een beschrijving van de elementen van het model en van het proces voor de ontwikkeling ervan, waaronder:
a)
de technische middelen (bv. gebruiksinstructies, infrastructuur, instrumenten) die nodig zijn voor de integratie van het AI-model voor algemene doeleinden in AI-systemen;
b)
de modaliteit (bv. tekst, afbeelding enz.) en het formaat van de input en output en de maximale omvang ervan (bv. lengte van het contextvenster enz.);
c)
informatie over de data die worden gebruikt voor training, tests en validatie, indien van toepassing, met inbegrip van het type en de herkomst van de data en curatiemethoden.
BIJLAGE XIII
In artikel 51 bedoelde criteria voor de aanwijzing van AI-modellen voor algemene doeleinden met een systeemrisico
Om te bepalen of een AI-model voor algemene doeleinden capaciteiten of een impact heeft die vergelijkbaar zijn met die welke zijn vermeld in artikel 51, lid 1, punt a), houdt de Commissie rekening met de volgende criteria:
a)
het aantal parameters van het model;
b)
de kwaliteit of omvang van de dataset, bijvoorbeeld gemeten aan de hand van tokens;
c)
```

### eu-ai-act-regulation-2024-1689 p-116ddde568cb353d37df5cca (cited by lk-b685e735-2aa7-44bb-8e92-f249565beabc)

```text
de hoeveelheid rekenhulpmiddelen die is gebruikt om het model te trainen, gemeten in zwevendekommabewerkingen, of uitgedrukt door een combinatie van andere variabelen, zoals de geraamde kosten, tijd of energieverbruik voor de opleiding;
d)
de input- en outputmodaliteiten van het model, zoals tekst-naar-tekst (grote taalmodellen), tekst-naar-beeld, multimodaliteit, en de geavanceerde drempels voor het bepalen van capaciteiten met een grote impact voor elke modaliteit, en het specifieke type input en output (bv. biologische sequenties);
e)
de benchmarks en evaluaties van de capaciteiten van het model, met inbegrip van het aantal taken zonder aanvullende training, het aanpassingsvermogen om nieuwe, afzonderlijke taken te leren, de mate van autonomie en schaalbaarheid en de instrumenten waartoe het toegang heeft;
f)
of het een grote impact heeft op de interne markt vanwege het bereik ervan, wat verondersteld wordt wanneer het beschikbaar is gesteld aan ten minste 10 000 geregistreerde zakelijke gebruikers die in de Unie zijn gevestigd;
g)
het aantal geregistreerde eindgebruikers.
▼M1
BIJLAGE XIV
De lijst met codes, categorieën en overeenkomstige soorten AI-systemen ten behoeve van de in artikel 30 bedoelde aanmeldingsprocedure ter omschrijving van de reikwijdte van de aanwijzing van de aangemelde instanties
1. Inleiding
Voor de conformiteitsbeoordeling van AI-systemen met een hoog risico uit hoofde van deze verordening kan de betrokkenheid van conformiteitsbeoordelingsinstanties vereist zijn. Alleen conformiteitsbeoordelingsinstanties die uit hoofde van deze verordening zijn aangewezen, mogen conformiteitsbeoordelingen uitvoeren, en dan alleen voor de activiteiten in verband met de betrokken soorten AI-systemen. De lijst met codes, categorieën en overeenkomstige soorten AI-systemen bepaalt de reikwijdte van de aanwijzing van conformiteitsbeoordelingsinstanties die krachtens artikel 30 zijn aangemeld.
2. Lijst met codes, categorieën en overeenkomstige soorten AI-systemen
a. AI-systemen die onder bijlage I, punt 1, vallen
Code AI-verordening
AIP 0102
AI-systemen die onder bijlage I, afdeling A, punt 2, vallen.
AIP 0103
```

