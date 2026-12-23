# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written. Digest-bearing claims and limitations remain intact and may contain prior reviewer commentary; never attest blindness after seeing such conclusions.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 10.5,
  "detail": "run by the remote factory executor at 27db7f5e97e0e4426c665560bf2b433a3f11fdfe"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.3,
  "detail": "run by the remote factory executor at 27db7f5e97e0e4426c665560bf2b433a3f11fdfe"
 }
]
```

## lk-b388b265-a2f5-4add-a6f2-dd11d49f546d

- inputSha256: `b2167e3dc480de3c28ac36caff91997663631dd40d3372433168111c9f1a6ae1`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-078f045e024698a1f0044d62 (context), flemish-heritage-government-decree-2014/p-e1721cecfcdfce2c634b8190 (cited), flemish-heritage-government-decree-2014/p-ad4bc4e97ba54c7fbfa8d03f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b388b265-a2f5-4add-a6f2-dd11d49f546d","kind":"deadline","title":"Heritage authorisation expiry for delayed or interrupted work","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e1721cecfcdfce2c634b8190","versionId":"1361021","versionStart":"2019-01-01","quote":"De toelating vervalt als de werken twee jaar na het verlenen van de toelating niet gestart zijn of gedurende meer dan drie opeenvolgende jaren onderbroken worden."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e1721cecfcdfce2c634b8190","versionId":"1361021","versionStart":"2019-01-01","quote":"De termijn van twee jaar vangt aan op de dag na de datum van de kennisgeving van de beslissing"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e1721cecfcdfce2c634b8190","versionId":"1361021","versionStart":"2019-01-01","quote":"Als voor de werken een premie is aangevraagd, wordt de vervaltermijn geschorst zolang de premie niet is toegekend."}],"actor":{"text":"Holder of heritage authorisation","evidenceIds":["e1","e2","e3"]},"action":{"text":"Track expiry if works do not start within two years or are interrupted for over three consecutive years.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"If a premium was requested for the works, the expiry period is suspended pending award.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Two-year period starts the day after notification; interruption exceeding three consecutive years.","evidenceIds":["e1","e2","e3"]}],"limitations":["Unreviewed research from archived Art. 6.3.11; version 1361021 (2019-01-01T00:00:00 to ?); batch P1-015 package rq-970ceca8982c51b05d3463c37bb52ab4. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-b3ec5558-3ee1-4de7-89c3-73431c92e0a8

- inputSha256: `202c2aa1b0944096ed07799b2e9384f3c113c42cb7fd3c3e386288e063dc9e99`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-6e68750678e83e6e09b72a20 (context), flemish-heritage-government-decree-2014/p-1b1c23c70f605c9738c01671 (cited), flemish-heritage-government-decree-2014/p-e28d4a398788ec2d5d37b1d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b3ec5558-3ee1-4de7-89c3-73431c92e0a8","kind":"deadline","title":"Integrated heritage management plan reporting and maintenance log","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1b1c23c70f605c9738c01671","versionId":"1361371","versionStart":"2019-01-01","quote":"De zakelijkrechthouder, de gebruiker of hun gevolmachtigde volgt de uitvoering van het geïntegreerde beheersplan op en rapporteert daarover om de zes jaar aan het behandelende agentschap, te rekenen vanaf de datum van de goedkeuring van het geïntegreerde beheersplan."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1b1c23c70f605c9738c01671","versionId":"1361371","versionStart":"2019-01-01","quote":"Het rapport bevat minstens een onderhoudslogboek."}],"actor":{"text":"Rights holder, user or authorised representative","evidenceIds":["e1","e2"]},"action":{"text":"Monitor implementation and report to the handling agency with at least a maintenance log.","evidenceIds":["e1","e2"]},"timing":[{"text":"Every six years from integrated plan approval.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Art. 8.3.8; version 1361371 (2019-01-01T00:00:00 to ?); batch P1-015 package rq-863df514f9d08060dba2fefe8e62f0eb. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-b6b84d1f-40b7-40e0-b1e0-d8501684c712

- inputSha256: `a2de8783dc0957b65339fab158e0a8ef9b3ad09656e445d0d702a4376f26c585`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-b9ff0c2fda25ee176a8890ea (context), flemish-heritage-government-decree-2014/p-da82019de8efe7b13f5c36e0 (cited), flemish-heritage-government-decree-2014/p-d30d097e1e11ce7d3a2d0d07 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b6b84d1f-40b7-40e0-b1e0-d8501684c712","kind":"obligation","title":"Heritage premium works must follow approved dossier","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-da82019de8efe7b13f5c36e0","versionId":"1255613","versionStart":"2015-01-01","quote":"De premienemer voert de aangevraagde werken volledig en volgens het goedgekeurde dossier uit. Eventuele wijzigingen moeten vooraf voorgelegd worden aan en goedgekeurd worden door het agentschap."}],"actor":{"text":"Premium beneficiary","evidenceIds":["e1"]},"action":{"text":"Complete the requested works according to the approved dossier; submit any changes for prior agency approval.","evidenceIds":["e1"]},"limitations":["Unreviewed research from archived Art. 11.2.16; version 1255613 (2015-01-01T00:00:00 to ?); batch P1-015 package rq-8766507e9e0a627984330a6992bdca08. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-b8da3f17-0a74-4b7f-b200-91d7041a3812

- inputSha256: `f4f13bbb39805f9227edf90176a756bfdd607c435261d6c763d46a3f63e47c2c`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-20eeee870f79c3af01914d7e (context), flemish-heritage-government-decree-2014/p-6fb5d991a06f3a0e0451095f (cited), flemish-heritage-government-decree-2014/p-05a3d3bf92be270be885e6b8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b8da3f17-0a74-4b7f-b200-91d7041a3812","kind":"deadline","title":"Heritage depot subsidy application deadline","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-6fb5d991a06f3a0e0451095f","versionId":"1455990","versionStart":"2023-01-01","quote":"De aanvrager dient de subsidieaanvraag schriftelijk in bij het agentschap uiterlijk 15 januari van elk jaar."}],"actor":{"text":"Heritage depot subsidy applicant","evidenceIds":["e1"]},"action":{"text":"Submit a written application to the agency by 15 January annually; it may be submitted with a recognition application.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 10.1.18. (Codex version 1455990; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-b9860b27-f1e4-4416-8fd2-b0bdcedacb95

- inputSha256: `3cbd5fe1779f1890ddb7ae410e28d0356604553dce344e1fcdd4d7978b717d0b`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-2cfd0e8b0c92fd3ee7f5a1f6 (context), flemish-heritage-government-decree-2014/p-3c0796130eaae9329b26b044 (cited), flemish-heritage-government-decree-2014/p-87004910a82fcf2a1e863270 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b9860b27-f1e4-4416-8fd2-b0bdcedacb95","kind":"obligation","title":"Subsidised heritage project publicity","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3c0796130eaae9329b26b044","versionId":"1255596","versionStart":"2015-01-01","quote":"Bij de uitvoering van elke activiteit die aansluit bij het project, moet de steun van de Vlaamse overheid duidelijk worden vermeld."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3c0796130eaae9329b26b044","versionId":"1255596","versionStart":"2015-01-01","quote":"Op elke publicatie die in het kader van het project wordt verspreid, moet ook het logo `Met steun van de Vlaamse overheid' duidelijk en in redelijke verhouding tot de logo's van eventuele andere ondersteunende instanties worden aangebracht."}],"actor":{"text":"Party carrying out the subsidised project","evidenceIds":["e1","e2"]},"action":{"text":"Clearly mention Flemish government support for each project-related activity and display the government support logo on project publications in reasonable proportion to other supporters' logos.","evidenceIds":["e1","e2"]},"limitations":["Unreviewed research from archived Art. 10.3.18; version 1255596 (2015-01-01T00:00:00 to ?); batch P1-015 package rq-8766507e9e0a627984330a6992bdca08. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-c55228af-8353-42b3-85a0-8de8bf50d620

- inputSha256: `cc621e3990d4533432a321e6bfaf4f1e4f384d7869547a0ebf3f17ca24c31068`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-23f7b6b1cba91cf89d82053b (context), flemish-heritage-government-decree-2014/p-d9c2c16004c48336cd251d0d (cited), flemish-heritage-government-decree-2014/p-3641d4eee29f1692eb6fa4f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c55228af-8353-42b3-85a0-8de8bf50d620","kind":"obligation","title":"Heritage premium standard procedure payment evidence","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d9c2c16004c48336cd251d0d","versionId":"1456017","versionStart":"2023-01-01","quote":"Na afloop van de werken of diensten bezorgt de premienemer het agentschap een gedocumenteerd overzicht van de uitgevoerde werken of diensten en vraagt hij schriftelijk of via het daarvoor voorziene digitale platform de uitbetaling van de premie. De premienemer voegt bij de aanvraag in voorkomend geval de nodige betalingsbewijzen die aantonen dat de werken of diensten die in aanmerking komen voor de premie, volledig betaald zijn."}],"actor":{"text":"Premium beneficiary","evidenceIds":["e1"]},"action":{"text":"After completion send a documented overview of works or services and request payment; where applicable include evidence that eligible works or services are fully paid.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 11.2.23. (Codex version 1456017; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-c6f284f3-f5f6-4d47-bd83-be86e8ea91fb

- inputSha256: `1f6737572f5d2bd9086b578ca7aad35a84308a0345f1e89ab819a13d87c955d1`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-74b10038dce24cfd9db04557 (context), flemish-heritage-government-decree-2014/p-798bdbf3d81c48168e9818bb (cited), flemish-heritage-government-decree-2014/p-703e5af54f6932e46926809c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c6f284f3-f5f6-4d47-bd83-be86e8ea91fb","kind":"deadline","title":"Intermunicipal heritage cooperation signature","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798bdbf3d81c48168e9818bb","versionId":"1455984","versionStart":"2026-01-01","quote":"Uiterlijk op 1 november van het jaar waarin de subsidieaanvraag is goedgekeurd, ondertekenen het agentschap en de erkende intergemeentelijke onroerenderfgoeddienst waaraan de subsidie is toegekend een samenwerkingsovereenkomst."}],"actor":{"text":"Agency and recognized intermunicipal heritage service","evidenceIds":["e1"]},"action":{"text":"Sign agreement by 1 November of approval year.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 10.1.9. (Codex version 1455984; publisher start 2026-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-c7a8b27b-5dcd-42e5-b10d-285c86ed75db

- inputSha256: `7edc893fdfe2b6406e11210d1763b66bc9494975ec7e896d448d8960f490f901`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-4bfb23d3c2d746b86d67265e (context), flemish-heritage-government-decree-2014/p-0ac0c9d5859e2ebfe4c8210b (cited), flemish-heritage-government-decree-2014/p-3528b61912dac75c02e06467 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c7a8b27b-5dcd-42e5-b10d-285c86ed75db","kind":"deadline","title":"Heritage premium call dossier deadline","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0ac0c9d5859e2ebfe4c8210b","versionId":"1553518","versionStart":"2026-12-03","quote":"De premienemer dient een premiedossier voor de erfgoedpremie via oproep schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap voor de uiterste indieningsdatum vermeld in de oproep."}],"actor":{"text":"Premium applicant under the call procedure","evidenceIds":["e1"]},"action":{"text":"Submit the premium dossier before the deadline in the call in writing or through the designated digital platform.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 11.2.28. (Codex version 1553518; publisher start 2026-12-03T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-c8256029-bab7-4d1c-959c-d17ef2f3e2ac

- inputSha256: `6c325fb48a3a8560ed68d4a5aba87003498a17fc1149203c419a2c698e80e9c6`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-5c5171548188f49d7b1cf2f9 (context), flemish-heritage-government-decree-2014/p-6a9b4efaee3e326644b3af5f (cited), flemish-heritage-government-decree-2014/p-ede71d81db053b0529393fd1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c8256029-bab7-4d1c-959c-d17ef2f3e2ac","kind":"deadline","title":"Recognised archaeologist: publish final report under article 5.4.21","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-6a9b4efaee3e326644b3af5f","versionId":"1361332","versionStart":"2019-04-01","quote":"De erkende archeoloog publiceert het eindverslag, vermeld in artikel 5.4.21 van het Onroerenderfgoeddecreet van 12 juli 2013, binnen een termijn van 180 dagen, die ingaat op de dag na de bezorging van het eindverslag aan het agentschap."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-6a9b4efaee3e326644b3af5f","versionId":"1361332","versionStart":"2019-04-01","quote":"Het eindverslag dat de erkende archeoloog publiceert, is identiek aan het eindverslag dat hij aan het agentschap heeft bezorgd, met uitzondering van de privacy- en bedrijfsgevoelige informatie."}],"actor":{"text":"Recognised archaeologist","evidenceIds":["e1","e2"]},"action":{"text":"Publish the final report; the published report must match the one submitted to the agency except privacy- or business-sensitive information.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Exclude privacy- and business-sensitive information.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Within 180 days beginning the day after submission to agency.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Art. 5.4.14; version 1361332 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-ff7569b0c3070ca2a53f228a8d9f35c9. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-d1543d87-ced5-4a05-ae7e-bf4b22288e39

- inputSha256: `dfab02d2370b79fde219060b2af4c5f52b89a02cd729c2b792c20a4b8c054946`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-05a3d3bf92be270be885e6b8 (context), flemish-heritage-government-decree-2014/p-88d1ea528aeab3aa6e4a394b (cited), flemish-heritage-government-decree-2014/p-09a3ae04210ae970cfde3361 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d1543d87-ced5-4a05-ae7e-bf4b22288e39","kind":"deadline","title":"Heritage depot cooperation signature","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-88d1ea528aeab3aa6e4a394b","versionId":"1455992","versionStart":"2023-01-01","quote":"Uiterlijk op 1 november van het jaar waarin de subsidieaanvraag is goedgekeurd, ondertekenen het agentschap en het erkende onroerenderfgoeddepot waaraan de subsidie is toegekend een samenwerkingsovereenkomst."}],"actor":{"text":"Agency and recognized heritage depot","evidenceIds":["e1"]},"action":{"text":"Sign agreement by 1 November of approval year.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 10.1.23. (Codex version 1455992; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-d231b7e9-9643-422f-b246-e4b31a0b4164

- inputSha256: `a53b83adae1d4e091c832e395e3c4fd352bbff336231f72d926b19635525a803`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-8b83b95e7963ac2c938c4ffa (context), flemish-heritage-government-decree-2014/p-e48568e1fc3795054c9f1cbb (cited), flemish-heritage-government-decree-2014/p-d8de9272c119e2af27b3cfbc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d231b7e9-9643-422f-b246-e4b31a0b4164","kind":"deadline","title":"Heritage municipality subsidy decision","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e48568e1fc3795054c9f1cbb","versionId":"1456004","versionStart":"2023-01-01","quote":"Uiterlijk op 30 april van het jaar waarin de ontvankelijke subsidieaanvraag is ingediend, beslist de minister over de toekenning van de subsidie."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e48568e1fc3795054c9f1cbb","versionId":"1456004","versionStart":"2023-01-01","quote":"Het agentschap brengt de erkende onroerenderfgoedgemeente schriftelijk op de hoogte van de beslissing, vermeld in het eerste lid."}],"actor":{"text":"Minister and agency","evidenceIds":["e1","e2"]},"action":{"text":"Minister decides by 30 April of admissible application year; agency provides written notice.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived Article 10.1.36. (Codex version 1456004; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-d3702778-5526-4513-b5be-9372d30c352a

- inputSha256: `57df610c9f7757fbb409a268099adc27e1aa3421371e9268bfbcf52445c193fb`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-6fb5d991a06f3a0e0451095f (context), flemish-heritage-government-decree-2014/p-05a3d3bf92be270be885e6b8 (cited), flemish-heritage-government-decree-2014/p-88d1ea528aeab3aa6e4a394b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d3702778-5526-4513-b5be-9372d30c352a","kind":"deadline","title":"Heritage depot subsidy decision","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-05a3d3bf92be270be885e6b8","versionId":"1455991","versionStart":"2023-01-01","quote":"Uiterlijk op 30 april van het jaar waarin de ontvankelijke subsidieaanvraag is ingediend, beslist de minister over de toekenning en het bedrag van de subsidie."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-05a3d3bf92be270be885e6b8","versionId":"1455991","versionStart":"2023-01-01","quote":"Het agentschap brengt het erkende onroerenderfgoeddepot schriftelijk op de hoogte van de beslissing, vermeld in het eerste lid."}],"actor":{"text":"Minister and agency","evidenceIds":["e1","e2"]},"action":{"text":"Minister decides award and amount by 30 April of admissible application year; agency notifies depot in writing.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived Article 10.1.22. (Codex version 1455991; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-d834f2a6-17e0-4623-90e7-124a3cdadfc5

- inputSha256: `8f86f79740c6ff3aa7be7d8a3704acae8ca65799f223e7e09fff5d88ae99811c`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-bdd17017c1f2f5d86bccb926 (context), flemish-heritage-government-decree-2014/p-4ae70e6a17960a6029a6dd71 (cited), flemish-heritage-government-decree-2014/p-805fbfb4f46c6145ebb86833 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d834f2a6-17e0-4623-90e7-124a3cdadfc5","kind":"obligation","title":"Protected works authorisation minimum dossier contents","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ae70e6a17960a6029a6dd71","versionId":"1413695","versionStart":"2020-12-15","quote":"De aanvraag bevat minstens al de volgende elementen:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ae70e6a17960a6029a6dd71","versionId":"1413695","versionStart":"2020-12-15","quote":"een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ae70e6a17960a6029a6dd71","versionId":"1413695","versionStart":"2020-12-15","quote":"een beschrijving van de huidige staat van het goed;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ae70e6a17960a6029a6dd71","versionId":"1413695","versionStart":"2020-12-15","quote":"een beschrijving van de geplande handelingen;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ae70e6a17960a6029a6dd71","versionId":"1413695","versionStart":"2020-12-15","quote":"een motivering van de geplande handelingen, die in voorkomend geval uitlegt hoe die handelingen voortbouwen op het goedgekeurde beheersplan;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ae70e6a17960a6029a6dd71","versionId":"1413695","versionStart":"2020-12-15","quote":"de vermelding van de vermoedelijke datum van het begin en het einde van de handelingen."}],"actor":{"text":"Applicant for authorisation of acts on protected goods","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Provide signed complete form, current condition description, planned acts description and justification, and expected start and end dates; justify alignment with approved management plan when applicable.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"limitations":["Unreviewed research from archived Art. 6.3.2; version 1413695 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-dc985dbce79ae57f42da44e361a8c919. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-d89b9b77-59d6-4b76-bafc-5b9423ab9d2d

- inputSha256: `9d14b7f5f303e6c30ad9e95669e2e56ffe1a28499faac0cb1d6f062ad7e322d8`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-e852d30840138a812c833e22 (context), flemish-heritage-government-decree-2014/p-c8860d0190905c1e2f89a303 (cited), flemish-heritage-government-decree-2014/p-1c5fe1719a41a30b19368126 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d89b9b77-59d6-4b76-bafc-5b9423ab9d2d","kind":"threshold","title":"Research premium annual category limit","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-c8860d0190905c1e2f89a303","versionId":"1497986","versionStart":"2025-01-01","quote":"Een premienemer kan in hetzelfde kalenderjaar voor hetzelfde beschermde goed, een erfgoedlandschap, of een deel ervan dat een opzichzelfstaand geheel vormt in aanmerking komen voor hoogstens één onderzoekspremie binnen elk van de volgende categorieën:"}],"actor":{"text":"Premium applicant","evidenceIds":["e1"]},"action":{"text":"At most one research premium per category per calendar year for the same protected property, heritage landscape or self-contained part thereof.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 11.3.5. (Codex version 1497986; publisher start 2025-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-db025104-4dc2-417c-93c0-69111e7fc95d

- inputSha256: `a163f5581c75c463445ad3236b23839f8786dceeecd8b18e4b0c4d89f3a6e6a5`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-d77919e2dd92b0c4e63bd22f (context), flemish-heritage-government-decree-2014/p-e852d30840138a812c833e22 (cited), flemish-heritage-government-decree-2014/p-c8860d0190905c1e2f89a303 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-db025104-4dc2-417c-93c0-69111e7fc95d","kind":"obligation","title":"Standard heritage premium application dossier","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"De premienemer dient de aanvraag voor de erfgoedpremie volgens de standaardprocedure schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"Het premiedossier bevat de volgende elementen, als die van toepassing zijn:"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"2° een beschrijving van de huidige staat van het goed;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"3° een beschrijving van de geplande handelingen;"}],"actor":{"text":"Premium applicant","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Submit application to the agency in writing or via designated digital platform; dossier includes applicable signed form, current condition, intended actions and motivation.","evidenceIds":["e1","e2","e3","e4","e5"]},"limitations":["Draft reading of archived Article 11.2.18. (Codex version 1497984; publisher start 2025-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6

- inputSha256: `ba8391bbaf5159fe710ddf8c6231647a7f7aca52f8b16b731331342c577e7ee2`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-d5d00cf930189d65e9caa435 (context), flemish-heritage-government-decree-2014/p-3ff5b0d8b5b23158c49edce9 (cited), flemish-heritage-government-decree-2014/p-e0b4caf58b19318f49cd0a8f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6","kind":"deadline","title":"Human inhumation remains research premium application window","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3ff5b0d8b5b23158c49edce9","versionId":"1456031","versionStart":"2023-01-01","quote":"De premie voor archeologisch onderzoek van menselijke inhumatieresten kan aangevraagd worden vanaf de indiening van het eindverslag tot 120 dagen erna."}],"actor":{"text":"Premium applicant","evidenceIds":["e1"]},"action":{"text":"Apply from submission of the final report until 120 days thereafter.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 11.11.7. (Codex version 1456031; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-de4332ca-e6a5-4fcb-909c-f8d335bb6214

- inputSha256: `edb2d213488fb03baee51c3fd5a2315eb6d3c5111bb0756580bc813f74158856`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-9c48b2235859a31d683b88d8 (context), flemish-heritage-government-decree-2014/p-292410884955fab14f0c7f0c (cited), flemish-heritage-government-decree-2014/p-8206755bd00c21209306e2af (context)

```json
{"schemaVersion":"1.2.0","id":"lk-de4332ca-e6a5-4fcb-909c-f8d335bb6214","kind":"financial","title":"Recognized heritage municipality subsidy authority","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-292410884955fab14f0c7f0c","versionId":"1455997","versionStart":"2023-01-01","quote":"De minister kan overeenkomstig de bepalingen van dit besluit en binnen de perken van de daarvoor bestemde kredieten op de begroting van de Vlaamse Gemeenschap een subsidie toekennen aan een erkende onroerenderfgoedgemeente in het kader van een samenwerkingsovereenkomst."}],"actor":{"text":"Minister","evidenceIds":["e1"]},"action":{"text":"May award subsidy within budget credits to recognized heritage municipality under cooperation agreement.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 10.1.29. (Codex version 1455997; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-df599afe-dc3c-4d02-bbcd-d88683037285

- inputSha256: `560d56625b8addb9bbbad635fe99af2fb7b0860aa700f6b89d4b0db3e614e8d3`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-8b57fbc51dc9ede74e036a45 (context), flemish-heritage-government-decree-2014/p-65e93c7f5b1092360d61f2f0 (cited), flemish-heritage-government-decree-2014/p-09e529ee3ec0e2e28b53ae70 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-df599afe-dc3c-4d02-bbcd-d88683037285","kind":"obligation","title":"Multi-year heritage premium phase dossier","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-65e93c7f5b1092360d61f2f0","versionId":"1413766","versionStart":"2020-12-15","quote":"Voor de premienemer start met de werken of diensten die aan een bepaalde fase verbonden zijn, dient hij een dossier in overeenkomstig de voorwaarden, vermeld in de meerjarenpremieovereenkomst."}],"actor":{"text":"Premium beneficiary","evidenceIds":["e1"]},"action":{"text":"Submit a dossier compliant with the agreement before beginning the works or services for a phase.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 11.4.8. (Codex version 1413766; publisher start 2020-12-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-e081d3b5-40e6-41b6-a46b-54bb6ff9adda

- inputSha256: `6885d209f75f97136cd0c5f26e4c0c1152faf52c064c2b8d702a813fc155d6e1`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-24554707c56825446098b599 (context), flemish-heritage-government-decree-2014/p-c365593bfe7aae58948ea4f0 (cited), flemish-heritage-government-decree-2014/p-d546517aea8fa571e25eedca (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e081d3b5-40e6-41b6-a46b-54bb6ff9adda","kind":"obligation","title":"Research premium works and services: prior approval of changes","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-c365593bfe7aae58948ea4f0","versionId":"1413710","versionStart":"2020-12-15","quote":"De premienemer voert de werken of diensten volledig en volgens het goedgekeurde dossier uit. Eventuele wijzigingen moeten vooraf voorgelegd worden aan en goedgekeurd worden door het agentschap."}],"actor":{"text":"Premium beneficiary","evidenceIds":["e1"]},"action":{"text":"Execute works or services completely and as approved; obtain agency approval of changes in advance.","evidenceIds":["e1"]},"limitations":["Unreviewed research from archived Art. 11.3.7; version 1413710 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-20c98630f5e8c42b5c9dd62109c0a5ff. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b

- inputSha256: `398c1fcaeccd54f725cc528b046088a8f7abd619a8c5e9a07edcede195483321`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-9ddc6951825e94bc7e019cdb (context), flemish-heritage-government-decree-2014/p-c287c84370d725990e92141d (cited), flemish-heritage-government-decree-2014/p-b31cb4cab469d51deb5f5793 (cited), flemish-heritage-government-decree-2014/p-9c82bf749c3857115034677b (context), flemish-heritage-government-decree-2014/p-77f01e3be6e73ec8d363d6ec (context), flemish-heritage-government-decree-2014/p-e4e7c7b945e986d367a33cf4 (cited), flemish-heritage-government-decree-2014/p-f111b6cde5f7ee1fe48ea4be (context), flemish-heritage-decree-2013/p-7e283504d6da9fccb48f70a7 (context), flemish-heritage-decree-2013/p-c8a4a3d264a87226098f1907 (cited), flemish-heritage-decree-2013/p-17d70a887ea9bba5ba202708 (context), flemish-heritage-decree-2013/p-42aa173faa968871440d7e45 (context), flemish-heritage-decree-2013/p-22bf7b174dcee510fb97a0a9 (cited), flemish-heritage-decree-2013/p-1b566d6c40db3b1ec5fca8f6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b","kind":"reference","title":"Protected townscape structural work notification procedure","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-c287c84370d725990e92141d","versionId":"1455974","versionStart":"2023-01-01","quote":"Voor de volgende handelingen aan of in beschermde stads- en dorpsgezichten geldt de procedure van artikel 6.3.12 van dit besluit:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-c287c84370d725990e92141d","versionId":"1455974","versionStart":"2023-01-01","quote":"2° het verwijderen, vervangen, wijzigen of verstevigen van constructieve elementen;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b31cb4cab469d51deb5f5793","versionId":"1455974","versionStart":"2023-01-01","quote":"Als voor de handelingen, vermeld in het eerste lid, ook een toelating vereist is omwille van een bescherming als monument, cultuurhistorisch landschap of archeologische site, geldt de meldingsprocedure, vermeld in artikel 6.3.12, niet."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e4e7c7b945e986d367a33cf4","versionId":"1455978","versionStart":"2023-01-01","quote":"Voor handelingen aan of in beschermde stads- of dorpsgezichten, als vermeld in artikel 6.2.5 of het beschermingsbesluit die zichtbaar zijn vanaf de openbare weg en niet zijn vrijgesteld van toelating of melding in een goedgekeurd beheersplan als vermeld in artikel 8.1.4, § 1, eerste lid, 9° wordt schriftelijk of via het daartoe voorziene digitale platform een melding ingediend bij het college van burgemeester en schepenen."},{"id":"e5","sourceId":"flemish-heritage-decree-2013","passageId":"p-c8a4a3d264a87226098f1907","versionId":"1546587","versionStart":"2026-07-23","quote":"Handelingen aan of in beschermde goederen die door de Vlaamse Regering opgelijst zijn of die zijn opgenomen in het beschermingsbesluit waarvoor geen omgevingsvergunning of geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, kunnen niet worden aangevat:"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e4e7c7b945e986d367a33cf4","versionId":"1455978","versionStart":"2023-01-01","quote":"Om een gebouw of een constructie in een beschermd stads- of dorpsgezicht volledig of gedeeltelijk te slopen, op te trekken, te plaatsen of te herbouwen wordt een toelating gevraagd conform artikel 6.3.2 tot en met 6.3.11."},{"id":"e7","sourceId":"flemish-heritage-decree-2013","passageId":"p-22bf7b174dcee510fb97a0a9","versionId":"1349502","versionStart":"2018-09-06","quote":"De Vlaamse Regering kan een toelating verlenen voor de gedeeltelijke sloop van een beschermd monument en voor de gehele of gedeeltelijke sloop of voor het optrekken, plaatsen of herbouwen van een gebouw of constructie in een beschermd stads- en dorpsgezicht als dat de erfgoedwaarde ervan niet wezenlijk aantast."}],"actor":{"text":"Person planning structural works in a protected townscape or village view","evidenceIds":["e1","e2"]},"action":{"text":"Apply the Article 6.3.12 notification procedure to the listed structural-element works only where its scope conditions hold.","evidenceIds":["e1","e2","e4","e5"]},"conditions":[{"text":"Removal, replacement, alteration or strengthening of structural elements in a protected townscape or village view is visible from the public road.","evidenceIds":["e1","e2","e4"]},{"text":"No other permit or authorization listed in Heritage Decree Article 6.4.4 paragraph 1 is required.","evidenceIds":["e5"]}],"exceptions":[{"text":"The works are exempt from authorization or notification under the approved management plan specified in Article 6.3.12.","evidenceIds":["e4"]},{"text":"The notification procedure does not apply when authorization is also required because of protection as a monument, cultural-historical landscape or archaeological site.","evidenceIds":["e3"]},{"text":"If the intervention constitutes full or partial demolition, erection, placement or rebuilding of a building or construction, use the separate Article 6.3.12 authorization procedure, subject to the statutory heritage-value condition in Article 6.4.7; not every removal or replacement of a structural element necessarily constitutes demolition.","evidenceIds":["e2","e6","e7"]}],"limitations":["Draft reading of archived Article 6.2.5. (Codex version 1455974; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","Consult Article 6.3.12 for the procedure and the separate authorization route for demolition, erection, placement or rebuilding; do not infer a general exemption from other permits."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-heritage-government-decree-2014 p-078f045e024698a1f0044d62 (context by lk-b388b265-a2f5-4add-a6f2-dd11d49f546d)

```text
Als een erkend onroerenderfgoeddepot ophoudt te bestaan of als een erkend onroerenderfgoeddepot zelf te kennen geeft dat het niet meer erkend wil zijn, kan het agentschap een voorstel van beslissing formuleren over de intrekking van de erkenning zonder dat het onroerenderfgoeddepot eerst wordt geschorst. De minister beslist binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van het voorstel van beslissing over de intrekking van de erkenning.
```

### flemish-heritage-government-decree-2014 p-e1721cecfcdfce2c634b8190 (cited by lk-b388b265-a2f5-4add-a6f2-dd11d49f546d)

```text
De toelating vervalt als de werken twee jaar na het verlenen van de toelating niet gestart zijn of gedurende meer dan drie opeenvolgende jaren onderbroken worden. De termijn van twee jaar vangt aan op de dag na de datum van de kennisgeving van de beslissing vermeld in artikel 6.3.6, 1°.
Als voor de werken een premie is aangevraagd, wordt de vervaltermijn geschorst zolang de premie niet is toegekend.
```

### flemish-heritage-government-decree-2014 p-ad4bc4e97ba54c7fbfa8d03f (context by lk-b388b265-a2f5-4add-a6f2-dd11d49f546d)

```text
Het beroep schorst de uitvoering van de bestreden beslissing tot de dag na de datum van de kennisgeving van de beslissing in beroep aan de aanvrager.
```

### flemish-heritage-government-decree-2014 p-6e68750678e83e6e09b72a20 (context by lk-b3ec5558-3ee1-4de7-89c3-73431c92e0a8)

```text
§ 8. Als het geïntegreerd beheersplan een gebied betreft dat een natuurdomein omvat, of een gebied betreft met enerzijds natuurdomein en anderzijds één of meer openbare of private terreinen die beheerd worden ten behoeve van het natuurbehoud, dan is de goedkeuringsprocedure, vermeld in paragraaf 2 tot en met 7 van overeenkomstige toepassing, evenwel met dien verstande dat beslissingen genomen worden door het agentschap en de minister, bevoegd voor het natuurbehoud.
```

### flemish-heritage-government-decree-2014 p-1b1c23c70f605c9738c01671 (cited by lk-b3ec5558-3ee1-4de7-89c3-73431c92e0a8)

```text
De zakelijkrechthouder, de gebruiker of hun gevolmachtigde volgt de uitvoering van het geïntegreerde beheersplan op en rapporteert daarover om de zes jaar aan het behandelende agentschap, te rekenen vanaf de datum van de goedkeuring van het geïntegreerde beheersplan. Het rapport bevat minstens een onderhoudslogboek.
Te rekenen vanaf de datum van de goedkeuring van het geïntegreerde beheersplan voor een terrein van type twee, type drie of type vier, als vermeld in artikel 16ter, § 1, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, evalueert het Agentschap voor Natuur en Bos de uitvoering van het geïntegreerde beheersplan om de zes jaar, op basis van het rapport, vermeld in het eerste lid.
Als uit de evaluatie blijkt dat de beheersmaatregelen die in het goedgekeurde beheersplan zijn opgenomen, onvoldoende uitgevoerd zijn of niet geschikt zijn om de beheersdoelstellingen te halen, nemen het agentschap en het Agentschap voor Natuur en Bos daarover samen een beslissing binnen zestig dagen, te rekenen vanaf de dag na de ontvangst van het rapport.
Het behandelende agentschap brengt de zakelijkrechthouder, de gebruiker of hun gevolmachtigde schriftelijk op de hoogte van de beslissing, vermeld in het derde lid, met de vermelding van de redenen waarom en de manier waarop het beheer moet worden aangepast.
Het behandelende agentschap brengt ook de gemeente of gemeenten waarin het onroerend goed ligt en/of de intergemeentelijke onroerenderfgoeddienst of -diensten van die gemeente of gemeenten, op de hoogte van die beslissing.
```

### flemish-heritage-government-decree-2014 p-e28d4a398788ec2d5d37b1d9 (context by lk-b3ec5558-3ee1-4de7-89c3-73431c92e0a8)

```text
§ 1. Een goedgekeurd geïntegreerd beheersplan kan op gemotiveerde vraag van de zakelijkrechthouder, de gebruiker of de gevolmachtigde aangepast worden.
```

### flemish-heritage-government-decree-2014 p-b9ff0c2fda25ee176a8890ea (context by lk-b6b84d1f-40b7-40e0-b1e0-d8501684c712)

```text
De erfgoedpremie bedraagt 40 % van de aanvaarde kostenraming, exclusief btw.
```

### flemish-heritage-government-decree-2014 p-da82019de8efe7b13f5c36e0 (cited by lk-b6b84d1f-40b7-40e0-b1e0-d8501684c712)

```text
De premienemer voert de aangevraagde werken volledig en volgens het goedgekeurde dossier uit. Eventuele wijzigingen moeten vooraf voorgelegd worden aan en goedgekeurd worden door het agentschap.
```

### flemish-heritage-government-decree-2014 p-d30d097e1e11ce7d3a2d0d07 (context by lk-b6b84d1f-40b7-40e0-b1e0-d8501684c712)

```text
Een premienemer is verplicht om op de werf aan te geven dat een erfgoedpremie is toegekend. De minister kan daarover nadere richtlijnen bepalen.
```

### flemish-heritage-government-decree-2014 p-20eeee870f79c3af01914d7e (context by lk-b8da3f17-0a74-4b7f-b200-91d7041a3812)

```text
Om gesubsidieerd te worden in het kader van een samenwerkingsovereenkomst moet een onroerenderfgoeddepot voldoen aan de volgende voorwaarden:
1° het depot is erkend overeenkomstig artikel 3.4.7;
2° het depot vervult een receptieve functie van gemeentegrensoverschrijdend belang;
3° het depot voldoet aan minstens een van de volgende voorwaarden:
a) het depot beschikt over een calamiteitennetwerk;
b) het depot heeft een interdisciplinaire werking;
c) het depot heeft een specifieke thematische werking.
Als de erkenning van een onroerenderfgoeddepot gedurende de looptijd van de samenwerkingsovereenkomst is ingetrokken overeenkomstig artikel 3.4.15 of 3.4.16, heeft het geen recht op een subsidie voor het jaar waarin de erkenning wordt ingetrokken en is het gehouden tot de onmiddellijke terugbetaling van de reeds uitbetaalde subsidie van het lopende jaar, overeenkomstig artikel 13, eerste lid, 1° , van de wet van 16 mei 2003 tot vaststelling van de algemene bepalingen die gelden voor de begrotingen, de controle op de subsidies en voor de boekhouding van de gemeenschappen en de gewesten, alsook voor de organisatie van de controle door het Rekenhof.
Als gedurende de looptijd van de samenwerkingsovereenkomst de receptieve functie van gemeentegrensoverschrijdend belang, vermeld in het eerste lid, 2°, vervalt door een fusie van de gemeente waar het erkende onroerenderfgoeddepot zich bevindt met een of meer gemeenten waarvoor het erkende onroerenderfgoeddepot een receptieve functie vervult, blijft de lopende samenwerkingsovereenkomst ongewijzigd gelden.
```

### flemish-heritage-government-decree-2014 p-6fb5d991a06f3a0e0451095f (cited by lk-b8da3f17-0a74-4b7f-b200-91d7041a3812, lk-d3702778-5526-4513-b5be-9372d30c352a)

```text
De aanvrager dient de subsidieaanvraag schriftelijk in bij het agentschap uiterlijk 15 januari van elk jaar.
De aanvrager kan de subsidieaanvraag gelijktijdig indienen met de aanvraag tot erkenning als onroerenderfgoeddepot, vermeld in artikel 3.4.3.
```

### flemish-heritage-government-decree-2014 p-05a3d3bf92be270be885e6b8 (cited by lk-b8da3f17-0a74-4b7f-b200-91d7041a3812, lk-d1543d87-ced5-4a05-ae7e-bf4b22288e39, lk-d3702778-5526-4513-b5be-9372d30c352a)

```text
Uiterlijk op 30 april van het jaar waarin de ontvankelijke subsidieaanvraag is ingediend, beslist de minister over de toekenning en het bedrag van de subsidie.
Het agentschap brengt het erkende onroerenderfgoeddepot schriftelijk op de hoogte van de beslissing, vermeld in het eerste lid.
```

### flemish-heritage-government-decree-2014 p-2cfd0e8b0c92fd3ee7f5a1f6 (context by lk-b9860b27-f1e4-4416-8fd2-b0bdcedacb95)

```text
Met behoud van de toepassing van de bevoegdheden van de Inspectie van Financiën en het Rekenhof is het agentschap belast met het toezicht op de aanwending door de begunstigde van de subsidie die krachtens dit besluit wordt toegekend.
Gemachtigde personeelsleden van de Vlaamse overheid of van het Rekenhof kunnen een controle ter plaatse uitvoeren.
```

### flemish-heritage-government-decree-2014 p-3c0796130eaae9329b26b044 (cited by lk-b9860b27-f1e4-4416-8fd2-b0bdcedacb95)

```text
Bij de uitvoering van elke activiteit die aansluit bij het project, moet de steun van de Vlaamse overheid duidelijk worden vermeld. Op elke publicatie die in het kader van het project wordt verspreid, moet ook het logo `Met steun van de Vlaamse overheid' duidelijk en in redelijke verhouding tot de logo's van eventuele andere ondersteunende instanties worden aangebracht.
```

### flemish-heritage-government-decree-2014 p-87004910a82fcf2a1e863270 (context by lk-b9860b27-f1e4-4416-8fd2-b0bdcedacb95)

```text
Er kan voor cultuurgoederen alleen een erfgoedpremie worden toegekend voor het behoud en het beheer ervan en voor werkzaamheden eraan als ze integrerend deel uitmaken van een beschermd monument en uitdrukkelijk zijn opgenomen in een besluit tot definitieve bescherming of in een goedgekeurd beheersplan.
```

### flemish-heritage-government-decree-2014 p-23f7b6b1cba91cf89d82053b (context by lk-c55228af-8353-42b3-85a0-8de8bf50d620)

```text
Er worden geen premies toegekend voor:
1° werken of diensten aan of in een onroerend goed waarvan de Belgische staat, federale instellingen, andere deelstaten dan de deelstaten, vermeld in punt 2°, andere staten of hun deelgebieden zakelijkrechthouder zijn;
2° werken of diensten aan of in een onroerend goed, eigendom van de Vlaamse overheid;
3° werken of diensten aan of in een onroerend goed, eigendom van een provincie of een autonoom provinciebedrijf.
In afwijking van het eerste lid kunnen wel premies worden toegekend voor werken of diensten aan of in:
1° kathedralen, bisschoppelijke of aartsbisschoppelijke paleizen en seminaries;
2° onderwijsgebouwen;
3° onroerende goederen, in erfpacht gegeven aan de nv Participatiemaatschappij Vlaanderen of in eigendom van de nv Participatiemaatschappij Vlaanderen op voorwaarde dat de geraamde kosten van de beheerswerkzaamheden die voor de toekenning van een premie in aanmerking komen, niet meer bedragen dan een derde van de totale investeringskosten;
4° onroerende goederen, in erfpacht gegeven aan Herita vzw;
5° onroerende goederen, in erfpacht gegeven aan gemeenten;
6° onroerende goederen in het domein Bokrijk;
7° onroerende goederen of erfgoedlandschappen, die uitgevoerd worden door of in opdracht van verenigingen die het herstel en het beheer van een beschermd goed of erfgoedlandschap tot doel hebben, als het beheer over de onroerende goederen in kwestie voor een periode van minstens vijf jaar schriftelijk eraan is toegewezen.
```

### flemish-heritage-government-decree-2014 p-d9c2c16004c48336cd251d0d (cited by lk-c55228af-8353-42b3-85a0-8de8bf50d620)

```text
Na afloop van de werken of diensten bezorgt de premienemer het agentschap een gedocumenteerd overzicht van de uitgevoerde werken of diensten en vraagt hij schriftelijk of via het daarvoor voorziene digitale platform de uitbetaling van de premie. De premienemer voegt bij de aanvraag in voorkomend geval de nodige betalingsbewijzen die aantonen dat de werken of diensten die in aanmerking komen voor de premie, volledig betaald zijn.
Na controle van de ingediende stukken en van de uitgevoerde werken of diensten door het agentschap wordt de erfgoedpremie uitbetaald.
Als de aanvraag tot uitbetaling onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag tot uitbetaling is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als de uitgevoerde werken of diensten niet worden aanvaard, wordt gemeld waarom de uitbetaling wordt geweigerd. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-3641d4eee29f1692eb6fa4f5 (context by lk-c55228af-8353-42b3-85a0-8de8bf50d620)

```text
De minister kan een erfgoedpremie via oproep toekennen. Projecten worden geselecteerd via een preselectieronde met een jury waarna de geselecteerden een premiedossier kunnen indienen.
Enkel onroerend erfgoed dat in zijn totaliteit beschermd is, komt hiervoor in aanmerking.
De erfgoedpremie via oproep wordt berekend op de aanvaardbare kostenraming met toepassing van de premiepercentages, vermeld in onderafdeling 5.
In afwijking van artikel 11.2.1, eerste lid, kunnen energiebesparende maatregelen, beveiligingswerkzaamheden en werken of diensten die opgelegd zijn door andere regelgeving of bijdragen aan de doelstelling, vermeld in de oproep ook in aanmerking komen voor een erfgoedpremie via oproep als dit bepaald is in de oproep en als voldaan is aan de voorwaarden daarin.
```

### flemish-heritage-government-decree-2014 p-74b10038dce24cfd9db04557 (context by lk-c6f284f3-f5f6-4d47-bd83-be86e8ea91fb)

```text
Uiterlijk op 30 april van het jaar waarin de ontvankelijke subsidieaanvraag is ingediend, beslist de minister over de toekenning van de subsidie.
Het agentschap brengt de erkende intergemeentelijke onroerenderfgoeddienst schriftelijk op de hoogte van de beslissing, vermeld in het eerste lid.
```

### flemish-heritage-government-decree-2014 p-798bdbf3d81c48168e9818bb (cited by lk-c6f284f3-f5f6-4d47-bd83-be86e8ea91fb)

```text
Uiterlijk op 1 november van het jaar waarin de subsidieaanvraag is goedgekeurd, ondertekenen het agentschap en de erkende intergemeentelijke onroerenderfgoeddienst waaraan de subsidie is toegekend een samenwerkingsovereenkomst.
De samenwerkingsovereenkomst bevat minstens de volgende elementen:
1° het bedrag van de jaarlijkse subsidie;
2° de looptijd;
3° de rapporteringsverplichtingen met het oog op het jaarlijkse toezicht, vermeld in artikel 10.1.12;
4° de rapporteringsverplichtingen met het oog op de driejaarlijkse evaluatie, vermeld in artikel 10.1.13;
5° een afsprakennota met de te bereiken doelstellingen;
6° de uiterste indieningsdata voor het tussentijds inhoudelijk rapport en het inhoudelijk eindrapport vermeld in artikel 10.1.13.
```

### flemish-heritage-government-decree-2014 p-703e5af54f6932e46926809c (context by lk-c6f284f3-f5f6-4d47-bd83-be86e8ea91fb)

```text
De jaarlijkse subsidie bedraagt 120.000 euro en omvat personeelsmiddelen voor eigen personeel.
```

### flemish-heritage-government-decree-2014 p-4bfb23d3c2d746b86d67265e (context by lk-c7a8b27b-5dcd-42e5-b10d-285c86ed75db)

```text
§12. Toezichthouders, met inbegrip van de toezichthouders vermeld in artikel 107, eerste lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, volgen bijscholing voor de onderwerpen, vermeld in paragraaf 2, eerste lid, 1° tot en met 6°, als ze daarvoor worden opgeroepen door het Agentschap Justitie en Handhaving of het agentschap.
Deze paragraaf is niet van toepassing op de personeelsleden van het operationele kader van de politiediensten, vermeld in artikel 2 van de wet op het politieambt van 5 augustus 1992.
```

### flemish-heritage-government-decree-2014 p-0ac0c9d5859e2ebfe4c8210b (cited by lk-c7a8b27b-5dcd-42e5-b10d-285c86ed75db)

```text
De premienemer dient een premiedossier voor de erfgoedpremie via oproep schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap voor de uiterste indieningsdatum vermeld in de oproep.
Het premiedossier bevat de volgende elementen, als die van toepassing zijn:
1° een volledig ingevuld en ondertekend aanvraagformulier, dat ter beschikking wordt gesteld op de website van het agentschap;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen, in voorkomend geval met duidelijke verwijzing naar de relevante bepalingen van het goedgekeurde beheersplan;
5° een kostenraming met uitsplitsing per post of een gedetailleerde verwijzing naar de door de minister vastgestelde lijst met forfaitaire werken;
6° bij beschermde monumenten die bestemd zijn voor de rooms-katholieke eredienst: het actuele kerkenbeleidsplan van de gemeente in kwestie;
7° in voorkomend geval, een uittreksel van het onderhoudslogboek, vermeld in artikel 11.2.12, § 1, tweede lid;
8° in het geval vermeld in artikel 11.2.12, § 2, de statuten van de stichting of de vereniging, een bewijs dat het beheer van het onroerend goed in kwestie schriftelijk eraan is toegewezen voor een periode van minstens vijf jaar en een overzicht van de onroerende goederen in het beheer van de stichting of de vereniging;
9° alle relevante documenten over de aanstelling van de ontwerper, of de motivatie waarom er geen ontwerper hoeft te worden aangesteld;
10° in voorkomend geval, de bijkomende documenten die zijn opgesomd in de dossiersamenstelling in de oproep;
In de oproep bepaalt de minister de nadere regels voor de inhoud en de uiterste indieningsdatum voor het premiedossier.
```

### flemish-heritage-government-decree-2014 p-3528b61912dac75c02e06467 (context by lk-c7a8b27b-5dcd-42e5-b10d-285c86ed75db)

```text
Binnen de perken van de kredieten die daarvoor ingeschreven zijn op de begroting van de Vlaamse Gemeenschap, kan de minister op eigen initiatief een werkingssubsidie toekennen aan een stichting of vereniging met rechtspersoonlijkheid waarvan de structurele werking onder meer tot doel heeft om bij te dragen aan het Vlaamse onroerenderfgoedbeleid.
De volgende rechtspersonen komen ongeacht hun rechtsvorm niet in aanmerking:
1° de Belgische staat, federale instellingen en andere deelstaten dan de Vlaamse overheid;
2° de Vlaamse overheid;
3° een provincie of een autonoom provinciebedrijf;
4° een gemeente;
5° de erkende Vlaamse Erfgoednetwerken die zijn erkend conform het decreet van 23 november 2023 over Vlaamse erfgoednetwerken;
6° de erkende onroerenderfgoedgemeenten, de erkende intergemeentelijke onroerenderfgoeddiensten en de erkende onroerenderfgoeddepots, die zijn erkend conform het Onroerenderfgoeddecreet van 12 juli 2013.
```

### flemish-heritage-government-decree-2014 p-5c5171548188f49d7b1cf2f9 (context by lk-c8256029-bab7-4d1c-959c-d17ef2f3e2ac)

```text
De erkende onroerenderfgoedgemeente bezorgt de archeologienota's en nota's waar ze akte van neemt aan het agentschap en in voorkomend geval aan de erkende intergemeentelijke onroerenderfgoeddienst waar ze deel van uitmaakt.
Het agentschap bezorgt de archeologienota's en nota's waar het akte van neemt in voorkomend geval aan de erkende intergemeentelijke onroerenderfgoeddienst.
Als de archeologienota of de nota betrekking heeft op percelen die op het grondgebied van verschillende gemeenten liggen, bezorgt het agentschap de archeologienota of nota waarvan akte is genomen aan de erkende onroerenderfgoedgemeente.
Het agentschap stelt de resultaten van het archeologisch vooronderzoek publiek beschikbaar op zijn website.
```

### flemish-heritage-government-decree-2014 p-6a9b4efaee3e326644b3af5f (cited by lk-c8256029-bab7-4d1c-959c-d17ef2f3e2ac)

```text
De erkende archeoloog publiceert het eindverslag, vermeld in artikel 5.4.21 van het Onroerenderfgoeddecreet van 12 juli 2013, binnen een termijn van 180 dagen, die ingaat op de dag na de bezorging van het eindverslag aan het agentschap. Het eindverslag dat de erkende archeoloog publiceert, is identiek aan het eindverslag dat hij aan het agentschap heeft bezorgd, met uitzondering van de privacy- en bedrijfsgevoelige informatie.
```

### flemish-heritage-government-decree-2014 p-ede71d81db053b0529393fd1 (context by lk-c8256029-bab7-4d1c-959c-d17ef2f3e2ac)

```text
De erkende archeoloog bezorgt de aanvraag tot toelating om een archeologisch vooronderzoek met ingreep in de bodem of een archeologische opgraving met het oog op wetenschappelijke vraagstellingen uit te voeren via het digitale platform dat het agentschap daarvoor beschikbaar stelt.
```

### flemish-heritage-government-decree-2014 p-88d1ea528aeab3aa6e4a394b (cited by lk-d1543d87-ced5-4a05-ae7e-bf4b22288e39, lk-d3702778-5526-4513-b5be-9372d30c352a)

```text
Uiterlijk op 1 november van het jaar waarin de subsidieaanvraag is goedgekeurd, ondertekenen het agentschap en het erkende onroerenderfgoeddepot waaraan de subsidie is toegekend een samenwerkingsovereenkomst.
De samenwerkingsovereenkomst bevat minstens de volgende elementen:
1° het bedrag van de jaarlijkse subsidie;
2° de looptijd;
3° de rapporteringsverplichtingen met het oog op het jaarlijkse toezicht, vermeld in artikel 10.1.26;
4° de rapporteringsverplichtingen met het oog op de driejaarlijkse evaluatie, vermeld in artikel 10.1.27;
5° een afsprakennota met de te bereiken doelstellingen.
```

### flemish-heritage-government-decree-2014 p-09a3ae04210ae970cfde3361 (context by lk-d1543d87-ced5-4a05-ae7e-bf4b22288e39)

```text
De subsidie bevat personeelsmiddelen voor eigen personeel.
De jaarlijkse basissubsidie bedraagt minstens 85.000 euro en wordt vermeerderd met een bedrag dat is gekoppeld aan de volgende criteria, met als referentiedatum 1 januari van het jaar waarin de ontvankelijke subsidieaanvraag is goedgekeurd:
1° het aantal inwoners, ingeschreven in het bevolkingsregister van de gemeenten die deel uitmaken van het gebied waar het onroerenderfgoeddepot zijn receptieve diensten verleent;
2° de oppervlakte van het gebied waar het onroerenderfgoeddepot zijn receptieve diensten verleent;
3° de grootte van de collectie.
De minister stelt de eenheidsprijzen per criterium vast.
```

### flemish-heritage-government-decree-2014 p-8b83b95e7963ac2c938c4ffa (context by lk-d231b7e9-9643-422f-b246-e4b31a0b4164)

```text
Het agentschap beoordeelt de ontvankelijke subsidieaanvraag van de erkende onroerenderfgoedgemeente en brengt daarover advies uit aan de minister.
```

### flemish-heritage-government-decree-2014 p-e48568e1fc3795054c9f1cbb (cited by lk-d231b7e9-9643-422f-b246-e4b31a0b4164)

```text
Uiterlijk op 30 april van het jaar waarin de ontvankelijke subsidieaanvraag is ingediend, beslist de minister over de toekenning van de subsidie.
Het agentschap brengt de erkende onroerenderfgoedgemeente schriftelijk op de hoogte van de beslissing, vermeld in het eerste lid.
```

### flemish-heritage-government-decree-2014 p-d8de9272c119e2af27b3cfbc (context by lk-d231b7e9-9643-422f-b246-e4b31a0b4164)

```text
Uiterlijk op 1 november van het jaar waarin de subsidieaanvraag is goedgekeurd, ondertekenen het agentschap en de erkende onroerenderfgoedgemeente waaraan de subsidie is toegekend een samenwerkingsovereenkomst.
De samenwerkingsovereenkomst bevat minstens de volgende elementen:
1° het bedrag van de jaarlijkse subsidie;
2° de looptijd;
3° de rapporteringsverplichtingen met het oog op het jaarlijkse toezicht, vermeld in artikel 10.1.40;
4° de rapporteringsverplichtingen met het oog op de jaarlijkse evaluatie, vermeld in artikel 10.1.41;
5° een afsprakennota met de te bereiken doelstellingen.
```

### flemish-heritage-government-decree-2014 p-bdd17017c1f2f5d86bccb926 (context by lk-d834f2a6-17e0-4623-90e7-124a3cdadfc5)

```text
...
```

### flemish-heritage-government-decree-2014 p-4ae70e6a17960a6029a6dd71 (cited by lk-d834f2a6-17e0-4623-90e7-124a3cdadfc5)

```text
De aanvraag van een toelating voor handelingen aan of in beschermde goederen, vermeld in artikel 6.3.1, tweede lid, wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het agentschap of, in voorkomend geval, bij het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente waar het beschermde goed ligt.
Als de aanvraag, vermeld in het eerste lid, betrekking heeft op handelingen aan of in beschermde goederen op percelen die op het grondgebied van verschillende gemeenten liggen, dient de aanvrager ze in bij het agentschap.
De aanvraag bevat minstens al de volgende elementen:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen, die in voorkomend geval uitlegt hoe die handelingen voortbouwen op het goedgekeurde beheersplan;
5° de vermelding van de vermoedelijke datum van het begin en het einde van de handelingen.
```

### flemish-heritage-government-decree-2014 p-805fbfb4f46c6145ebb86833 (context by lk-d834f2a6-17e0-4623-90e7-124a3cdadfc5)

```text
Het agentschap of, in voorkomend geval, de erkende onroerenderfgoedgemeente gaat na of voldaan is aan alle voorwaarden, vermeld in artikel 6.3.2, en of de dossiergegevens een onderzoek ten gronde toelaten.
Als de aanvraag onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap of, in voorkomend geval, de erkende onroerenderfgoedgemeente binnen een termijn van twintig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de toelating geacht te zijn geweigerd. Het agentschap of, in voorkomend geval, de erkende onroerenderfgoedgemeente brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
```

### flemish-heritage-government-decree-2014 p-e852d30840138a812c833e22 (cited by lk-d89b9b77-59d6-4b76-bafc-5b9423ab9d2d, lk-db025104-4dc2-417c-93c0-69111e7fc95d)

```text
De premienemer dient de aanvraag voor de erfgoedpremie volgens de standaardprocedure schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap.
Het premiedossier bevat de volgende elementen, als die van toepassing zijn:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen, in voorkomend geval met duidelijke verwijzing naar de relevante bepalingen van het goedgekeurde beheersplan of de motivatie waarom een beheersplan niet nodig is;
5° een kostenraming met uitsplitsing per post of een gedetailleerde verwijzing naar de door de minister vastgestelde lijst met forfaitaire werken;
6° bij beschermde monumenten die bestemd zijn voor de rooms-katholieke eredienst: het actuele kerkenbeleidsplan van de gemeente in kwestie;
7° in voorkomend geval, een uittreksel van het onderhoudslogboek, vermeld in artikel 11.2.12, § 1, tweede lid;
8° in het geval, vermeld in artikel 11.2.12, § 2, de statuten van de stichting of de vereniging, een bewijs dat het beheer van het onroerend goed in kwestie schriftelijk eraan is toegewezen voor een periode van minstens vijf jaar en een overzicht van de onroerende goederen in het beheer van de stichting of vereniging.
De minister kan de nadere regels voor de inhoud van het premiedossier bepalen.
```

### flemish-heritage-government-decree-2014 p-c8860d0190905c1e2f89a303 (cited by lk-d89b9b77-59d6-4b76-bafc-5b9423ab9d2d, lk-db025104-4dc2-417c-93c0-69111e7fc95d)

```text
Een premienemer kan in hetzelfde kalenderjaar voor hetzelfde beschermde goed, een erfgoedlandschap, of een deel ervan dat een opzichzelfstaand geheel vormt in aanmerking komen voor hoogstens één onderzoekspremie binnen elk van de volgende categorieën:
1° ...
2° historisch en historisch-archivalisch, bouwtechnisch, materiaaltechnisch, of stabiliteitstechnisch voorafgaand onderzoek, of archeologisch vooronderzoek;
3° voorafgaand onderzoek naar de kwaliteit van houtige beplanting met erfgoedwaarde en de groeiplaats ervan, met inbegrip van de analyse van de impact van geplande ingrepen;
4° bestemmings- en herbestemmingsonderzoek. Voor gebouwen van de rooms-katholieke eredienst, met uitzondering van de kathedralen, kan alleen een onderzoekspremie toegekend worden als ze in een actueel kerkenbeleidsplan aangewezen zijn voor ander gebruik dan de eredienst in de vorm van neven- of herbestemming;
5° het laten uitvoeren van een energieaudit van een beschermd monument.
De minister kan de nadere regels daarvoor bepalen.
```

### flemish-heritage-government-decree-2014 p-1c5fe1719a41a30b19368126 (context by lk-d89b9b77-59d6-4b76-bafc-5b9423ab9d2d)

```text
De premienemer dient de aanvraag van de onderzoekspremie in bij het agentschap. Het aanvraagdossier bevat minstens al de volgende elementen:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een beschrijving van de geplande handelingen;
3° een motivering van de geplande handelingen;
4° een kostenraming;
5° een voorstel van toewijzing van de opdracht, dat rekening houdt met de maatregelen ter bevordering van de kwaliteit, vermeld in afdeling 5;
6° bij gebouwen van de rooms-katholieke eredienst, met uitzondering van de kathedralen: het actuele kerkenbeleidsplan van de gemeente in kwestie.
De minister kan de nadere regels voor de inhoud van het aanvraagdossier bepalen.
```

### flemish-heritage-government-decree-2014 p-d77919e2dd92b0c4e63bd22f (context by lk-db025104-4dc2-417c-93c0-69111e7fc95d)

```text
Een verhoogde erfgoedpremie van 60% van de aanvaarde kostenraming, exclusief btw, wordt toegekend voor het beheer van of voor werkzaamheden of diensten aan of in:
1° beschermde monumenten die voor een erkende eredienst zijn bestemd. Voor gebouwen van de rooms-katholieke eredienst, met uitzondering van de kathedralen, kan alleen een verhoogde premie toegekend worden als ze in een actueel kerkenbeleidsplan aangewezen zijn voor ander gebruik dan de eredienst in de vorm van valorisatie, medegebruik, neven- of herbestemming;
2° beschermde goederen die eigendom zijn van een gemeente, autonoom gemeentebedrijf, OCMW, welzijnsvereniging of een woonmaatschappij, die een publieksfunctie hebben, tenzij ze in hoofdzaak een commerciële of andere bestemming hebben die economische opbrengsten genereert. Als het gebouw bestemd is voor de eredienst, moet ook voldaan worden aan de voorwaarden, vermeld in punt 1° ;
3° onderwijsgebouwen;
4° als monument beschermde, maalvaardige en voor het publiek ontsloten molens;
5° ZEN-erfgoed als vermeld in een goedgekeurd beheersplan;
6° erkend open erfgoed of onroerend erfgoed dat ontwikkeld wordt tot open erfgoed volgens het ontwikkelingstraject in het beheersplan, vermeld in artikel 8.1.4.
In het eerste lid, 2° wordt verstaan onder publieksfunctie: openstaan voor het publiek of bedoeld zijn voor gemeenschappelijk gebruik, ook al is de toegang beperkt tot een of meer welbepaalde categorieën van personen, met uitzondering van de zones die alleen toegankelijk zijn voor werknemers.
```

### flemish-heritage-government-decree-2014 p-d5d00cf930189d65e9caa435 (context by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
Een premienemer dient de aanvraag voor een premie voor archeologisch onderzoek van menselijke inhumatieresten in bij het agentschap.
Het aanvraagdossier bevat een volledig ingevuld en ondertekend aanvraagformulier. Het agentschap stelt hiervoor een modelformulier ter beschikking op zijn website.
De minister kan de nadere regels voor de inhoud van het aanvraagdossier bepalen.
```

### flemish-heritage-government-decree-2014 p-3ff5b0d8b5b23158c49edce9 (cited by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
De premie voor archeologisch onderzoek van menselijke inhumatieresten kan aangevraagd worden vanaf de indiening van het eindverslag tot 120 dagen erna.
```

### flemish-heritage-government-decree-2014 p-e0b4caf58b19318f49cd0a8f (context by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
Het agentschap gaat na of de aanvraag voldoet aan de voorwaarden, vermeld in artikel 11.11.6. Als de aanvraag onvolledig is, kan het agentschap binnen een termijn van dertig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarin dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk op de hoogte.
Het agentschap beslist over de aanvraag binnen een termijn van negentig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ontvangen. De aanvrager wordt van de beslissing schriftelijk op de hoogte gesteld.
In geval van akkoord wordt de premie voor archeologisch onderzoek van menselijke inhumatieresten vastgelegd, waarna een afschrift van dit besluit schriftelijk aan de aanvrager wordt bezorgd en het agentschap overgaat tot de uitbetaling van de premie.
```

### flemish-heritage-government-decree-2014 p-9c48b2235859a31d683b88d8 (context by lk-de4332ca-e6a5-4fcb-909c-f8d335bb6214)

```text
Het agentschap evalueert driejaarlijks de naleving van de samenwerkingsoverkomst op basis van:
1° een tussentijdse evaluatie;
2° een eindevaluatie.
Het erkend onroerenderfgoeddepot bezorgt de volgende documenten aan het agentschap voor de evaluaties, vermeld in het eerste lid:
1° een tussentijds inhoudelijk rapport;
2° een inhoudelijk eindrapport.
Het agentschap kan voor de evaluatie, vermeld in het eerste lid, alle initiatieven nemen die het nodig acht.
Het agentschap brengt het erkende onroerenderfgoeddepot schriftelijk op de hoogte van de resultaten van de tussentijdse evaluatie, vermeld in het eerste lid, 1°, en van de eindevaluatie, vermeld in het eerste lid, 2°.
Als er bij de tussentijdse evaluatie ernstige tekortkomingen worden vastgesteld, kan de minister op voorstel van het agentschap beslissen om de samenwerkingsovereenkomst vervroegd te beëindigen. Die beslissing heeft dezelfde gevolgen als de beslissing over de intrekking van de erkenning.
```

### flemish-heritage-government-decree-2014 p-292410884955fab14f0c7f0c (cited by lk-de4332ca-e6a5-4fcb-909c-f8d335bb6214)

```text
De minister kan overeenkomstig de bepalingen van dit besluit en binnen de perken van de daarvoor bestemde kredieten op de begroting van de Vlaamse Gemeenschap een subsidie toekennen aan een erkende onroerenderfgoedgemeente in het kader van een samenwerkingsovereenkomst.
```

### flemish-heritage-government-decree-2014 p-8206755bd00c21209306e2af (context by lk-de4332ca-e6a5-4fcb-909c-f8d335bb6214)

```text
De samenwerkingsovereenkomst heeft een looptijd van drie jaar of zes jaar.
De aanvrager dient de subsidieaanvraag schriftelijk in bij het agentschap uiterlijk op 15 januari van het eerste of het vierde jaar van de lokale beleidscyclus. In het eerste geval heeft de samenwerkingsovereenkomst een looptijd van zes jaar. In het tweede geval heeft de samenwerkingsovereenkomst een looptijd van drie jaar. De samenwerkingsovereenkomst vangt aan op 1 januari van het jaar dat volgt op het jaar waarin de subsidieaanvraag is goedgekeurd.
```

### flemish-heritage-government-decree-2014 p-8b57fbc51dc9ede74e036a45 (context by lk-df599afe-dc3c-4d02-bbcd-d88683037285)

```text
De financiële bijdrage van het Vlaamse Gewest in het kader van een meerjarenpremieovereenkomst wordt berekend overeenkomstig de bepalingen van de erfgoedpremie via oproep met toepassing van de premiepercentages vermeld in afdeling 2, onderafdeling 5 van dit hoofdstuk, eventueel rekening houdend met het bedrag dat in de meerjarenpremieovereenkomst voor een jaarlijkse fase als maximale berekeningsbasis vermeld wordt.
```

### flemish-heritage-government-decree-2014 p-65e93c7f5b1092360d61f2f0 (cited by lk-df599afe-dc3c-4d02-bbcd-d88683037285)

```text
Voor de premienemer start met de werken of diensten die aan een bepaalde fase verbonden zijn, dient hij een dossier in overeenkomstig de voorwaarden, vermeld in de meerjarenpremieovereenkomst.
Als het dossier onvolledig wordt bevonden of als de waarborgen voor een vakkundige uitvoering onvoldoende worden geacht, meldt het agentschap schriftelijk of via het daarvoor voorziene digitale platform in welke zin het dossier moet worden aangepast of aangevuld om voor goedkeuring in aanmerking te komen. Een nieuwe aanvraag moet aan die opmerkingen tegemoetkomen.
```

### flemish-heritage-government-decree-2014 p-09e529ee3ec0e2e28b53ae70 (context by lk-df599afe-dc3c-4d02-bbcd-d88683037285)

```text
Het dossier vermeld in artikel 11.4.8 kan gelijktijdig ingediend worden met de aanvraag van de toelating voor de geplande handelingen. Het agentschap stelt hiervoor op de website een gecombineerd aanvraagformulier ter beschikking. Een dergelijke gecombineerde aanvraag wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het agentschap.
In afwijking van artikel 6.3.5, eerste lid, wordt de behandelingstermijn verlengd tot de datum van de beslissing vermeld in het vierde lid.
In voorkomend geval stuurt het agentschap een kopie van de aanvraag en de bijhorende documenten door naar de onroerenderfgoedgemeente binnen een termijn van vijf dagen, die ingaat op de dag na de indiening van de aanvraag.
Als het agentschap akkoord gaat met het ingediende dossier, wordt dat schriftelijk of via het daarvoor voorziene digitale platform meegedeeld aan de premienemer, in voorkomend geval, samen met de beslissing van het agentschap over de toelating voor de aangevraagde werken of diensten.
```

### flemish-heritage-government-decree-2014 p-24554707c56825446098b599 (context by lk-e081d3b5-40e6-41b6-a46b-54bb6ff9adda)

```text
§ 3. Een premie van 20% van de aanvaarde kostenraming, exclusief btw, wordt toegekend voor werken of diensten die gericht zijn op een verbeterde inhoudelijke of fysieke ontsluiting van het erkende open erfgoed of het onroerend erfgoed dat ontwikkeld wordt tot open erfgoed, op voorwaarde dat het gaat om ingrepen aan de locatie zelf en in de mate dat het eindproduct een fysiek en permanent karakter heeft.
```

### flemish-heritage-government-decree-2014 p-c365593bfe7aae58948ea4f0 (cited by lk-e081d3b5-40e6-41b6-a46b-54bb6ff9adda)

```text
De premienemer voert de werken of diensten volledig en volgens het goedgekeurde dossier uit. Eventuele wijzigingen moeten vooraf voorgelegd worden aan en goedgekeurd worden door het agentschap.
```

### flemish-heritage-government-decree-2014 p-d546517aea8fa571e25eedca (context by lk-e081d3b5-40e6-41b6-a46b-54bb6ff9adda)

```text
De werken of diensten waarvoor een onderzoekspremie wordt gevraagd, mogen pas worden gestart na de vastlegging van de premie.
```

### flemish-heritage-government-decree-2014 p-9ddc6951825e94bc7e019cdb (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
In het eerste lid wordt verstaan onder aard- en nagelvast: duurzaam met de grond of met gebouwen of constructies verenigd.
```

### flemish-heritage-government-decree-2014 p-c287c84370d725990e92141d (cited by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
Voor de volgende handelingen aan of in beschermde stads- en dorpsgezichten geldt de procedure van artikel 6.3.12 van dit besluit:
1° ...;
2° het verwijderen, vervangen, wijzigen of verstevigen van constructieve elementen;
3° het uitvoeren van de volgende werken aan het dak en de buitenmuren van constructies:
a) het verwijderen, vervangen of wijzigen van dakbedekking en gootconstructies;
b) het aanbrengen, verwijderen, vervangen of wijzigen van de kleur, textuur of samenstelling van de afwerkingslagen;
c) het aanbrengen, verwijderen, vervangen of wijzigen van buitenschrijnwerken, deuren, ramen, luiken, poorten, inclusief de al dan niet figuratieve beglazing, beslag, hang- en sluitwerk;
d) het aanbrengen, verwijderen, vervangen of wijzigen van aard- en nagelvaste elementen, smeedijzer en beeldhouwwerk, inclusief nieuwe toevoegingen;
e) het aanbrengen, vervangen of wijzigen van opschriften, publiciteitsinrichtingen of uithangborden, met uitzondering van verkiezingspubliciteit en met uitzondering van publiciteitsinrichtingen, waarbij wordt bekendgemaakt dat het goed te koop of te huur is, op voorwaarde dat de totale maximale oppervlakte niet meer bedraagt dan 4 m²;
4° het uitvoeren van de volgende omgevingswerken:
a) het plaatsen of wijzigen van bovengrondse nutsvoorzieningen en leidingen;
b) het plaatsen of wijzigen van afsluitingen, met uitzondering van gladde schrikdraad en prikkeldraad ten behoeve van veekering;
c) het aanleggen, wijzigen of verwijderen van wegen en paden;
d) het vellen of beschadigen van bomen en struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan, en elke handeling die een wijziging van de groeiplaats en groeivorm van de bomen en de struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan tot gevolg kan hebben;
e) het aanleggen of wijzigen van verharding met een minimale gezamenlijke grondoppervlakte van 30 m² of het uitbreiden van bestaande verhardingen met minimaal 30 m², met uitzondering van verhardingen geplaatst binnen een straal van 30 meter rond een vergund of een vergund geacht gebouw;
f) het plaatsen of wijzigen van straatmeubilair, met uitzondering van niet-aard- en niet-nagelvaste elementen en verkeersborden vermeld in artikel 65 van het Koninklijk Besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg;
g) het aanleggen van sport- en spelinfrastructuur of parkeerplaatsen;
h) het fundamenteel en structureel wijzigen van de aanleg van tuinen of parken met erfgoedwaarde en begraafplaatsen;
5° de aanmerkelijke reliëfwijziging van de bodem;
6° elke handeling die een aanzienlijke wijziging van de landschapskenmerken tot gevolg heeft, met uitzondering van cultuurgewassen, onder meer voor de landbouw, en tuinbeplanting.
```

### flemish-heritage-government-decree-2014 p-b31cb4cab469d51deb5f5793 (cited by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
In het eerste lid wordt verstaan onder aard- en nagelvast: duurzaam met de grond of met gebouwen of constructies verenigd.
Als voor de handelingen, vermeld in het eerste lid, ook een toelating vereist is omwille van een bescherming als monument, cultuurhistorisch landschap of archeologische site, geldt de meldingsprocedure, vermeld in artikel 6.3.12, niet.
```

### flemish-heritage-government-decree-2014 p-9c82bf749c3857115034677b (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
De volgende handelingen aan of in beschermde cultuurhistorische landschappen kunnen niet worden aangevat zonder toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente:
1° het plaatsen van constructies met een minimale grondoppervlakte van 6 m² en een minimale hoogte van 4 meter, met uitzondering van niet-permanente en verplaatsbare constructies binnen een straal van 30 meter rond een vergund of vergund geacht gebouw;
2° het slopen, verbouwen of heropbouwen van constructies die als erfgoedelement zijn opgenomen of als karakteristiek gebouw zijn aangegeven in beschermingsbesluit;
3° het aanbrengen, vervangen of wijzigen van opschriften, publiciteitsinrichtingen of uithangborden, met uitzondering van verkiezingspubliciteit en met uitzondering van publiciteitsinrichtingen, waarbij wordt bekendgemaakt dat het goed te koop of te huur is, op voorwaarde dat de totale maximale oppervlakte niet meer bedraagt dan 4 m²;
4° het plaatsen of wijzigen van bovengrondse nutsvoorzieningen en leidingen;
5° het plaatsen of wijzigen van afsluitingen, met uitzondering van gladde schrikdraad en prikkeldraad ten behoeve van veekering;
6° het aanleggen, structureel en fundamenteel wijzigen of verwijderen van wegen en paden;
7° het vellen of beschadigen van bomen en struiken of kleine landschapselementen die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan, en elke handeling die een wijziging van de groeiplaats en groeivorm van de bomen en de struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan tot gevolg kan hebben;
8° het aanleggen of wijzigen van verharding met een minimale gezamenlijke grondoppervlakte van 30 m² of het uitbreiden van bestaande verhardingen met minimaal 30 m²;
9° het plaatsen of wijzigen van straatmeubilair, met uitzondering van niet-aard- en niet-nagelvaste elementen en verkeersborden vermeld in artikel 65 van het Koninklijk Besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg;
10° het aanleggen van sport- en spelinfrastructuur of parkeerplaatsen;
11° het fundamenteel en structureel wijzigen van de aanleg van tuinen of parken met erfgoedwaarde en begraafplaatsen;
12° het organiseren van grote evenementen, die het normaal gebruik van het beschermd cultuurhistorisch landschap overstijgen;
13° het scheuren van grasland of het omzetten van grasland in akkerland van:
1) historisch permanent grasland: een halfnatuurlijke vegetatie die bestaat uit grasland dat gekenmerkt wordt door het langdurig grondgebruik als graasweide, hooiland of wisselweide met cultuurhistorische waarde of met een soortenrijke vegetatie van kruiden en grassoorten waarbij het milieu meestal wordt gekenmerkt door de aanwezigheid van sloten, greppels, poelen, uitgesproken microreliëf, bronnen of kwelzones;
2) overig grasland in de groengebieden, parkgebieden, buffergebieden, bosgebieden, valleigebieden, brongebieden, agrarische gebieden met ecologisch belang, agrarische gebieden met bijzondere waarde, natuurontwikkelingsgebieden, gebieden voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen met als overdruk overstromingsgebied, wachtbekkens en militaire domeinen, ontginningsgebieden die een van de bestemmingen, vermeld in dit artikel, als nabestemming hebben, op de plannen van aanleg en de ruimtelijke uitvoeringsplannen met toepassing van de VCRO;
3) overig grasland in de beschermde duingebieden, aangewezen met toepassing van het decreet van 14 juli 1993 houdende maatregelen tot bescherming van de kustduinen;
14° het plaatsen of wijzigen van oeverbeschoeiing.
```

### flemish-heritage-government-decree-2014 p-77f01e3be6e73ec8d363d6ec (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
Binnen een ordetermijn van tien dagen, die ingaat op de dag na de datum van de beslissing of de dag na het verstrijken van de termijn, vermeld in artikel 6.3.20, bezorgt de minister een afschrift van de beslissing per beveiligde zending aan de indiener van het beroep en aan de aanvrager, als het beroep niet door hem is ingesteld, en neemt die beslissing op in de databank van toelatingen en adviezen, vermeld in artikel 6.5.1.
```

### flemish-heritage-government-decree-2014 p-e4e7c7b945e986d367a33cf4 (cited by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
Voor handelingen aan of in beschermde stads- of dorpsgezichten, als vermeld in artikel 6.2.5 of het beschermingsbesluit die zichtbaar zijn vanaf de openbare weg en niet zijn vrijgesteld van toelating of melding in een goedgekeurd beheersplan als vermeld in artikel 8.1.4, § 1, eerste lid, 9° wordt schriftelijk of via het daartoe voorziene digitale platform een melding ingediend bij het college van burgemeester en schepenen.
Die handelingen mogen worden aangevat vanaf de dertigste dag na de datum van de melding in het eerste lid, behalve als het college van burgemeester en schepenen de aanmelder voordien per beveiligde zending of via het daartoe voorziene digitale platform op de hoogte brengt dat de aangemelde handelingen van die aard zijn dat ze de wezenlijke eigenschappen van het beschermde stads- of dorpsgezicht verstoren.
Tenzij het gaat om een erkende onroerenderfgoedgemeente, bezorgt het college van burgemeester en schepenen onverwijld na de kennisgeving vermeld in het tweede lid de melding aan het agentschap. Het agentschap of de erkende onroerenderfgoedgemeente behandelt de melding als een toelating overeenkomstig artikel 6.3.2 tot en met 6.3.11. De termijn van behandeling vermeld in artikel 6.3.5, eerste lid gaat in op de dag waarop de melding, vermeld in het eerste lid, is doorgestuurd naar het agentschap, of in voorkomend geval, vanaf de dag waarop het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente de kennisgeving vermeld in het tweede lid heeft verstuurd aan de aanmelder. De handelingen kunnen slechts worden aangevat nadat het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente een toelating heeft verleend.
De melding, vermeld in het eerste lid, bestaat minstens uit al de volgende elementen:
1° een volledig ingevuld en ondertekend meldingsformulier dat ter beschikking wordt gesteld op de website van het agentschap of via het daartoe voorziene digitale platform;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen, die in voorkomend geval uitlegt hoe die handelingen voortbouwen op het goedgekeurde beheersplan;
5° de vermelding van de vermoedelijke datum van het begin en het einde van de handelingen.
De melding, vermeld in het eerste lid, wordt in voorkomend geval geïntegreerd in de stedenbouwkundige melding, vermeld in artikel 4.2.2 van de VCRO.
Om een gebouw of een constructie in een beschermd stads- of dorpsgezicht volledig of gedeeltelijk te slopen, op te trekken, te plaatsen of te herbouwen wordt een toelating gevraagd conform artikel 6.3.2 tot en met 6.3.11.
```

### flemish-heritage-government-decree-2014 p-f111b6cde5f7ee1fe48ea4be (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
Het agentschap stelt een databank van adviezen en beslissingen over aanvragen tot het verkrijgen van een toelating digitaal beschikbaar. Die databank bevat:
1° de adviezen van het agentschap over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen, waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu ook een vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd, verleend in eerste administratieve aanleg;
2° de adviezen van de Commissie over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen, waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu geen vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd, in voorkomend geval verleend in beroep;
3° de adviezen van de Commissie over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen, waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu ook een vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd, in voorkomend geval verleend in beroep;
4° de beslissingen over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu geen vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd;
5° de in beroep genomen beslissingen over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu geen vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd;
6° de beslissingen over aanvragen tot het verkrijgen van een toelating voor handelingen aan een onroerend goed dat is opgenomen in een vastgestelde inventaris als vermeld in artikel 4.1.1, eerste lid, 3° of 4°, van het Onroerenderfgoeddecreet van 12 juli 2013;
7° de adviezen vermeld in artikel 4.2.14 van dit besluit over handelingen aan een onroerend goed dat is opgenomen in een vastgestelde inventaris als vermeld in artikel 4.1.1, eerste lid, 3° of 4°, van het Onroerenderfgoeddecreet van 12 juli 2013.
```

### flemish-heritage-decree-2013 p-7e283504d6da9fccb48f70a7 (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
De Vlaamse Regering kan binnen de perken van de daartoe op de begroting van de Vlaamse Gemeenschap beschikbare kredieten :
1° subsidies toekennen aan erkende onroerenderfgoedgemeenten, erkende intergemeentelijke onroerenderfgoeddiensten, erkende onroerenderfgoeddepots en andere actoren die bijdragen aan het onroerenderfgoedbeleid;
2° beheersovereenkomsten sluiten met de zakelijkrechthouder of de beheerder van een archeologische site, monument, een of meer percelen in een cultuurhistorisch landschap, stads- of dorpsgezicht of erfgoedlandschap en in het kader van de beheersovereenkomst subsidies toekennen;
3° projectsubsidies toekennen.
De Vlaamse Regering bepaalt de nadere regels daarvoor.
```

### flemish-heritage-decree-2013 p-c8a4a3d264a87226098f1907 (cited by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
§ 1. Handelingen aan of in beschermde goederen die door de Vlaamse Regering opgelijst zijn of die zijn opgenomen in het beschermingsbesluit waarvoor geen omgevingsvergunning of geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, kunnen niet worden aangevat:
1° zonder toelating van het agentschap of, in voorkomend geval, van de erkende onroerenderfgoedgemeente waar het beschermde goed ligt, tenzij ze zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 van dit decreet is goedgekeurd;
2° in geval van handelingen aan of in beschermde stads- of dorpsgezichten, zonder een voorafgaande melding bij het college van burgemeester en schepenen van de gemeente waar het beschermde goed ligt tenzij zij zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 van dit decreet is goedgekeurd.
De Vlaamse Regering bepaalt de nadere regels voor het aanvragen en afleveren van de toelating en melding.
```

### flemish-heritage-decree-2013 p-17d70a887ea9bba5ba202708 (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
§ 2. Als voor handelingen aan of in beschermde goederen een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden vereist is, wint de vergunningverlenende overheid in eerste aanleg advies in bij het agentschap overeenkomstig de procedurebepalingen van het decreet van 25 april 2014 betreffende de omgevingsvergunning. Dit advies heeft de gevolgen als omschreven in artikel 4.3.3 en 4.3.4 van de VCRO. Het advies toetst de voorliggende handelingen aan het actief- en passiefbehoudsbeginsel alsook aan de bepalingen van het individuele beschermingsbesluit van het betrokken onroerend erfgoed en in voorkomend geval aan de beheersdoelstellingen die zijn opgenomen in het goedgekeurde beheersplan van het onroerend erfgoed in kwestie.
```

### flemish-heritage-decree-2013 p-42aa173faa968871440d7e45 (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
§ 2. Het besluit tot voorlopige wijziging vervalt van rechtswege als:
1° er geen toelating of vergunning voor de ontmanteling, de verplaatsing en de heroprichting van het onroerend goed verleend is binnen de termijn, vermeld in artikel 6.1.9 en eventueel verlengd overeenkomstig paragraaf 1, tweede lid;
2° de verwezenlijking van de toegelaten of vergunde handelingen niet wordt gestart binnen de twee jaar na het verlenen van de toelating of vergunning.
De termijn van twee jaar, vermeld in het eerste lid, 2°, wordt geschorst in de gevallen, vermeld in artikel 101 van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
```

### flemish-heritage-decree-2013 p-22bf7b174dcee510fb97a0a9 (cited by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
De sloop van een beschermd monument is verboden.
De Vlaamse Regering kan een toelating verlenen voor de gedeeltelijke sloop van een beschermd monument en voor de gehele of gedeeltelijke sloop of voor het optrekken, plaatsen of herbouwen van een gebouw of constructie in een beschermd stads- en dorpsgezicht als dat de erfgoedwaarde ervan niet wezenlijk aantast. De toelating vermeldt de voorwaarden waaronder de sloop en het optrekken, plaatsen of herbouwen van het gebouw of de constructie worden toegelaten.
De Vlaamse Regering kan bij een wijziging van het besluit tot definitieve bescherming wegens een verplaatsing als vermeld in artikel 6.2.1, 2°, na de vaststelling van het besluit tot voorlopige wijziging een toelating verlenen voor de gehele sloop van een beschermd goed. De toelating vermeldt de voorwaarden waaronder de ontmanteling, de verplaatsing en de heroprichting worden toegelaten.
De Vlaamse Regering kan de nadere regels daarvoor bepalen.
```

### flemish-heritage-decree-2013 p-1b566d6c40db3b1ec5fca8f6 (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
Iedereen die voor eigen rekening of als tussenpersoon een beschermd goed verkoopt, verhuurt voor meer dan negen jaar, inbrengt in een vennootschap, een erfpacht of een opstalrecht vestigt of overdraagt of op andere wijze de eigendomsoverdracht met een vergeldend karakter van het goed bewerkstelligt, vermeldt in de hieraan verbonden publiciteit dat het onroerend goed beschermd is en de rechtsgevolgen die aan de bescherming verbonden zijn.
De Vlaamse Regering kan de nadere regels vaststellen voor de vorm en de modaliteiten van de vermeldingen in de publiciteit en voor de vrijstelling van deze bepalingen voor bepaalde vormen van publiciteit.
```

