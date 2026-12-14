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
  "seconds": 10.8,
  "detail": "run by the remote factory executor at 0a18e46e886925aaea29efdfad387af7dbdee122"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.4,
  "detail": "run by the remote factory executor at 0a18e46e886925aaea29efdfad387af7dbdee122"
 }
]
```

## lk-01771a42-fcc9-46d1-9ba7-5a7153d732f2

- inputSha256: `1c67c28a589947098594b56e3f0790c1ddb4e83fbb5cdf38c846faef16d0164d`
- dependencyDigests: `{}`
- passages: p-c365593bfe7aae58948ea4f0 (context), p-d546517aea8fa571e25eedca (cited), p-36899770fff8194f9e5f44dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-01771a42-fcc9-46d1-9ba7-5a7153d732f2","kind":"prohibition","title":"Research premium work must await commitment of premium","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d546517aea8fa571e25eedca","versionId":"1413711","versionStart":"2020-12-15","quote":"De werken of diensten waarvoor een onderzoekspremie wordt gevraagd, mogen pas worden gestart na de vastlegging van de premie."}],"actor":{"text":"Party seeking a research premium","evidenceIds":["e1"]},"action":{"text":"Do not start the relevant work or services before the premium is committed.","evidenceIds":["e1"]},"limitations":["Unreviewed research from archived Art. 11.3.7/1; version 1413711 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-20c98630f5e8c42b5c9dd62109c0a5ff. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-0390e07c-5232-4cca-9e3f-e27be4a882da

- inputSha256: `319a1a68c16060afb1b407bc9ac3c7dd002c06a8dd98881520bdd20eb39c4af0`
- dependencyDigests: `{}`
- passages: p-78768a8689465dd99a200a69 (context), p-fa4777b5085532e6885425d3 (cited), p-1ec706e0c4d6ad30dbc56401 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0390e07c-5232-4cca-9e3f-e27be4a882da","kind":"obligation","title":"Intrusive archaeological preliminary investigation: approved method","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-fa4777b5085532e6885425d3","versionId":"1349472","versionStart":"2019-04-01","quote":"Het archeologisch vooronderzoek met ingreep in de bodem moet worden uitgevoerd overeenkomstig de voorgestelde uitvoeringswijze in de aanvraag tot toelating, de eventuele voorwaarden van het agentschap of de erkende onroerenderfgoedgemeente en de code van goede praktijk."}],"actor":{"text":"Person carrying out intrusive archaeological preliminary investigation","evidenceIds":["e1"]},"action":{"text":"Follow the proposed execution method in the authorisation application, applicable agency or recognised municipality conditions and code of good practice.","evidenceIds":["e1"]},"limitations":["Unreviewed research from archived Art. 5.4.7; version 1349472 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-48fa3b47-2d7b-48cf-835a-8be8b71e26a4

- inputSha256: `e93805a854cdffe7af36efde92e1af51fc382fa367275feb1ac1cb75f270aa7b`
- dependencyDigests: `{}`
- passages: p-59d8f5a76b1ccc8e8ee6c2ca (context), p-969d98eb88b14458c4603427 (cited), p-c346ea6f00868d0223edb87c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-48fa3b47-2d7b-48cf-835a-8be8b71e26a4","kind":"prohibition","title":"Archaeological investigation or artefact recovery authorisation","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-969d98eb88b14458c4603427","versionId":"1349464","versionStart":"2019-04-01","quote":"Het is verboden zonder toelating van het agentschap of in voorkomend geval van de erkende onroerenderfgoedgemeente een archeologisch vooronderzoek met ingreep in de bodem, een archeologische opgraving of graafwerken uit te voeren met de bedoeling archeologische sites op te sporen en vrij te leggen of archeologische artefacten uit hun originele context te verwijderen."}],"actor":{"text":"Person carrying out intrusive archaeological investigation, excavation or specified digging","evidenceIds":["e1"]},"action":{"text":"Obtain authorisation from the agency or recognised heritage municipality as applicable.","evidenceIds":["e1"]},"conditions":[{"text":"Archaeological purpose described in the provision; not a blanket rule for all construction digging.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Art. 5.1.3; version 1349464 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-4baedb0c-4cdc-44a7-a8c0-112f40c34b72

- inputSha256: `5d4ad55aa8a1b8bd11246ae2091cb4ba05776552e6b000287e9087eaadeea500`
- dependencyDigests: `{}`
- passages: p-5851df158ca50db84d3e2603 (context), p-5f334df279dbd3f3f7469f33 (cited), p-c935197ffa0a20ffb6494412 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4baedb0c-4cdc-44a7-a8c0-112f40c34b72","kind":"obligation","title":"Deferred intrusive preliminary investigation: note notification","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-5f334df279dbd3f3f7469f33","versionId":"1349480","versionStart":"2019-04-01","quote":"Na het beëindigen van het archeologisch vooronderzoek met ingreep in de bodem meldt de erkende archeoloog een nota aan het agentschap of in voorkomend geval aan de erkende onroerenderfgoedgemeente."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-5f334df279dbd3f3f7469f33","versionId":"1349480","versionStart":"2019-04-01","quote":"Als de nota betrekking heeft op percelen die op het grondgebied van meerdere gemeenten liggen, meldt de erkende archeoloog de nota aan het agentschap."}],"actor":{"text":"Recognised archaeologist","evidenceIds":["e1","e2"]},"action":{"text":"Notify agency or recognised heritage municipality of the note after completion of intrusive preliminary investigation.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"For parcels in multiple municipalities notify agency.","evidenceIds":["e1","e2"]}],"timing":[{"text":"After completion.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Art. 5.4.16; version 1349480 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-662d19409f7ba5adf5b9fa4c7367f369. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-4dcaf8f3-00f4-4a9d-a577-6c301d05ef60

- inputSha256: `5f9157453e70419c2e03cf98608a4f68760ef9b95ad0298a1354a4aa5779dea9`
- dependencyDigests: `{}`
- passages: p-8adbc43841ce8955c9f547bb (context), p-dc1d6867b9b90ea6cfc3be94 (cited), p-210c28dc13f3e14060729692 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4dcaf8f3-00f4-4a9d-a577-6c301d05ef60","kind":"obligation","title":"World heritage and buffer-zone prior municipal authorisation","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-dc1d6867b9b90ea6cfc3be94","versionId":"1510796","versionStart":"2024-07-20","quote":"Bepaalde handelingen aan of in werelderfgoederen of onroerende goederen geheel of gedeeltelijk in de bufferzone ervan waarvoor geen omgevingsvergunning is vereist, kunnen niet worden aangevat zonder een voorafgaande toelating van het college van burgemeester en schepenen van de gemeente waar het werelderfgoed of het onroerend goed in de bufferzone ervan ligt tenzij zij zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 is goedgekeurd."}],"actor":{"text":"Persons proposing the specified works in world heritage or its buffer zone","evidenceIds":["e1"]},"action":{"text":"Obtain prior authorisation from the municipality's college of mayor and aldermen for specified acts not requiring an environmental permit.","evidenceIds":["e1"]},"exceptions":[{"text":"Exemption in an approved management plan under article 8.1.1; also examine the overlapping regimes in paragraphs 2 and 3.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Art. 6.6.1; version 1510796 (2024-07-20T00:00:00 to ?); batch P1-015 package rq-b393637ee9b3060dd9c6dd5e9594f0bd. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-519ad82b-347a-4eb1-9c5e-e2c31aa89fa0

- inputSha256: `9c3ac254af072beaeee5def00a5a88b0736a386e426dde00b05ab9b5d1a7eb69`
- dependencyDigests: `{}`
- passages: p-2c18e5a136f8c1ae1f1cf73a (context), p-5851df158ca50db84d3e2603 (cited), p-5f334df279dbd3f3f7469f33 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-519ad82b-347a-4eb1-9c5e-e2c31aa89fa0","kind":"obligation","title":"Deferred intrusive preliminary investigation execution method","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-5851df158ca50db84d3e2603","versionId":"1349479","versionStart":"2019-04-01","quote":"Het archeologisch vooronderzoek met ingreep in de bodem moet worden uitgevoerd overeenkomstig de uitvoeringswijze in de archeologienota waarvan akte is genomen, de eventuele voorwaarden van het agentschap of de erkende onroerenderfgoedgemeente in de aktename en de code van goede praktijk."}],"actor":{"text":"Party carrying out intrusive archaeological preliminary investigation","evidenceIds":["e1"]},"action":{"text":"Follow method in acknowledged archaeology note, applicable agency or recognised municipality conditions in the acknowledgement, and code of good practice.","evidenceIds":["e1"]},"limitations":["Unreviewed research from archived Art. 5.4.15; version 1349479 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-7999e7e1-9a5c-414c-a6d2-caf083e25c46

- inputSha256: `d10b29f6b48d00a2f1cfd8e9a04a2cd88d3dc45cdc851ee7037a0d1f65cbf10b`
- dependencyDigests: `{}`
- passages: p-5f334df279dbd3f3f7469f33 (context), p-c935197ffa0a20ffb6494412 (cited), p-9041a7f8773f3425b1fdf8e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7999e7e1-9a5c-414c-a6d2-caf083e25c46","kind":"obligation","title":"Deferred archaeology procedure: excavation extent and conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-c935197ffa0a20ffb6494412","versionId":"1349482","versionStart":"2019-04-01","quote":"De archeologische opgraving, beperkt tot de zone die daadwerkelijk verstoord wordt door de geplande ingreep in de bodem, moet worden uitgevoerd overeenkomstig de voorwaarden van de aktename en de code van goede praktijk."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-c935197ffa0a20ffb6494412","versionId":"1349482","versionStart":"2019-04-01","quote":"Bij verkavelingsdossiers heeft de opgraving in voorkomend geval betrekking op de volledige zone die voor ontwikkeling in aanmerking komt en op het volledige projectgebied."}],"actor":{"text":"Party carrying out archaeological excavation","evidenceIds":["e1","e2"]},"action":{"text":"Limit excavation to actually disturbed zone and comply with acknowledgement conditions and code of good practice.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Subdivision dossiers may concern entire developable zone and project area.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Art. 5.4.19; version 1349482 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-662d19409f7ba5adf5b9fa4c7367f369. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-7d214b18-f2c3-4f7f-9f35-1dab2381c4ef

- inputSha256: `9b9986894cb0852896471ba4a80dd546ad7b8b9a6a2b40b803cce6c7b7d9a9a7`
- dependencyDigests: `{}`
- passages: p-1ec706e0c4d6ad30dbc56401 (context), p-935a8ae7415825bc013c553e (cited), p-b00934c8434ed57c31128115 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7d214b18-f2c3-4f7f-9f35-1dab2381c4ef","kind":"obligation","title":"Archaeological excavation extent and execution conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-935a8ae7415825bc013c553e","versionId":"1349475","versionStart":"2019-04-01","quote":"De archeologische opgraving, die beperkt is tot de zone die daadwerkelijk verstoord wordt door de geplande ingreep in de bodem, moet worden uitgevoerd overeenkomstig de voorwaarden van de aktename en de code van goede praktijk."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-935a8ae7415825bc013c553e","versionId":"1349475","versionStart":"2019-04-01","quote":"Bij verkavelingsdossiers heeft de opgraving in voorkomend geval betrekking op de volledige zone die voor ontwikkeling in aanmerking komt en op het volledige projectgebied."}],"actor":{"text":"Party executing archaeological excavation","evidenceIds":["e1","e2"]},"action":{"text":"Limit excavation to zone actually disturbed by planned ground intervention; follow acknowledgement conditions and code of good practice.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"For subdivision dossiers excavation may concern entire developable zone and project area.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Art. 5.4.11; version 1349475 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-85ce3acf-8760-4d5f-b1f7-de4657d2e271

- inputSha256: `e9c6f56e56104e485d02d67a6477a02d8437c724423a93bb916e1fd0d86fc26c`
- dependencyDigests: `{}`
- passages: p-649ffaad829a831d3891eec7 (context), p-c38b2194f8ce1e183fd7d163 (cited), p-3e257246b7147a04ba309cef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-85ce3acf-8760-4d5f-b1f7-de4657d2e271","kind":"prohibition","title":"Protected property: prohibition of harm to heritage value","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-c38b2194f8ce1e183fd7d163","versionId":"1223573","versionStart":"2015-01-01","quote":"Het is verboden beschermde goederen te ontsieren, te beschadigen, te vernielen of andere handelingen te stellen die de erfgoedwaarde ervan aantasten."}],"actor":{"text":"Persons carrying out acts affecting protected property","evidenceIds":["e1"]},"action":{"text":"Do not disfigure, damage, destroy or otherwise impair heritage value.","evidenceIds":["e1"]},"limitations":["Unreviewed research from archived Art. 6.4.3; version 1223573 (2015-01-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-9dec417a-8125-43d4-aeb9-42388115784a

- inputSha256: `97e296f0f83b8dc13bb6d3bb3fee75372a814ea5bef4f02bbe8f1cdcfc333eaf`
- dependencyDigests: `{}`
- passages: p-aa34c82f470db31d95918690 (context), p-599a55e7444aeb15099e0677 (cited), p-f41e4ae7704834e9f958d4db (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9dec417a-8125-43d4-aeb9-42388115784a","kind":"obligation","title":"Archaeological ensemble preservation and scientific access","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-599a55e7444aeb15099e0677","versionId":"1298296","versionStart":"2017-01-01","quote":"De zakelijkrechthouders en de gebruikers van een archeologisch ensemble moeten het :"},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-599a55e7444aeb15099e0677","versionId":"1298296","versionStart":"2017-01-01","quote":"als een geheel bewaren;"},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-599a55e7444aeb15099e0677","versionId":"1298296","versionStart":"2017-01-01","quote":"in goede staat behouden;"},{"id":"e4","sourceId":"flemish-heritage-decree-2013","passageId":"p-599a55e7444aeb15099e0677","versionId":"1298296","versionStart":"2017-01-01","quote":"beschikbaar houden voor wetenschappelijk onderzoek."},{"id":"e5","sourceId":"flemish-heritage-decree-2013","passageId":"p-599a55e7444aeb15099e0677","versionId":"1298296","versionStart":"2017-01-01","quote":"In afwijking van het eerste lid, 1°, mogen onderdelen van een archeologisch ensemble gedurende een periode van maximaal vijf jaar uit het archeologisch ensemble worden gelicht voor educatieve, wetenschappelijke of conservatiedoeleinden als daarvoor een schriftelijke overeenkomst is gesloten."},{"id":"e6","sourceId":"flemish-heritage-decree-2013","passageId":"p-599a55e7444aeb15099e0677","versionId":"1298296","versionStart":"2017-01-01","quote":"De schriftelijke overeenkomst kan meermaals voor een periode van maximaal vijf jaar hernieuwd worden."},{"id":"e7","sourceId":"flemish-heritage-decree-2013","passageId":"p-599a55e7444aeb15099e0677","versionId":"1298296","versionStart":"2017-01-01","quote":"De zakelijkrechthouder die het beheer van een archeologisch ensemble toevertrouwt aan een erkend onroerenderfgoeddepot voldoet aan de verplichtingen, vermeld in het eerste lid."}],"actor":{"text":"Rights holders and users of an archaeological ensemble","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Preserve the ensemble as a whole, maintain it in good condition and make it available for scientific research.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"exceptions":[{"text":"Parts can be temporarily removed for educational, scientific or conservation purposes under a written agreement of at most five years, renewable repeatedly for at most five years. A rights holder entrusting management to a recognised heritage depot meets the first-paragraph obligations.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"limitations":["Unreviewed research from archived Art. 5.2.1; version 1298296 (2017-01-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-heritage-government-decree-2014 p-c365593bfe7aae58948ea4f0 (context by lk-01771a42)

```text
De premienemer voert de werken of diensten volledig en volgens het goedgekeurde dossier uit. Eventuele wijzigingen moeten vooraf voorgelegd worden aan en goedgekeurd worden door het agentschap.
```

### flemish-heritage-government-decree-2014 p-d546517aea8fa571e25eedca (cited by lk-01771a42)

```text
De werken of diensten waarvoor een onderzoekspremie wordt gevraagd, mogen pas worden gestart na de vastlegging van de premie.
```

### flemish-heritage-government-decree-2014 p-36899770fff8194f9e5f44dc (context by lk-01771a42)

```text
Bij de uitbetaling van de onderzoekspremie wordt alleen rekening gehouden met de werken of diensten die werkelijk en volgens de regels van de kunst uitgevoerd zijn, die goedgekeurd zijn door het agentschap, en, die bewezen kunnen worden aan de hand van betalingsbewijzen.
```

### flemish-heritage-decree-2013 p-78768a8689465dd99a200a69 (context by lk-0390e07c)

```text
Als het onmogelijk of juridisch, economisch of maatschappelijk onwenselijk is om voorafgaand aan het aanvragen van de omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden een archeologisch vooronderzoek met ingreep in de bodem uit te voeren, meldt de erkende archeoloog de resultaten van het archeologisch vooronderzoek zonder ingreep in de bodem bij het agentschap of in voorkomend geval bij de erkende onroerenderfgoedgemeente in de vorm van een archeologienota overeenkomstig onderafdeling 7 en volgt verder de procedure omschreven in die onderafdeling.
Als de archeologienota betrekking heeft op percelen die op het grondgebied van meerdere gemeenten liggen, meldt de erkende archeoloog de archeologienota aan het agentschap.
```

### flemish-heritage-decree-2013 p-fa4777b5085532e6885425d3 (cited by lk-0390e07c)

```text
Het archeologisch vooronderzoek met ingreep in de bodem moet worden uitgevoerd overeenkomstig de voorgestelde uitvoeringswijze in de aanvraag tot toelating, de eventuele voorwaarden van het agentschap of de erkende onroerenderfgoedgemeente en de code van goede praktijk.
```

### flemish-heritage-decree-2013 p-1ec706e0c4d6ad30dbc56401 (context by lk-0390e07c, lk-7d214b18)

```text
Na het beëindigen van het archeologisch vooronderzoek meldt de door de initiatiefnemer gemachtigde archeoloog een archeologienota aan het agentschap of in voorkomend geval aan de erkende onroerenderfgoedgemeente via het digitale platform dat het agentschap daarvoor beschikbaar stelt. Als de archeologienota betrekking heeft op percelen die op het grondgebied van meerdere gemeenten liggen, meldt de erkende archeoloog de archeologienota aan het agentschap.
Die archeologienota bevat minstens de volgende gegevens:
1° een plan waarop de betrokken percelen, de precieze plaats van het archeologisch vooronderzoek en de geplande werken nauwkeurig worden afgelijnd;
2° de resultaten van het archeologisch vooronderzoek;
3° een gemotiveerd advies over het al dan niet moeten nemen van maatregelen met in voorkomend geval een programma hierover;
4° in voorkomend geval de noodzakelijke competenties die de uitvoerders van de voorgestelde maatregelen moeten bezitten;
5° in voorkomend geval een kostenraming en de geschatte duur van de voorgestelde maatregelen;
6° in voorkomend geval een gemotiveerd voorstel over het bewaren of deponeren van het archeologisch ensemble dat het resultaat is van het archeologisch vooronderzoek en de archeologische opgraving.
De archeologienota kan:
1° voorzien in een fasering van de in voorkomend geval uit te voeren archeologische opgravingen;
2° voorzien dat delen van de kadastrale percelen waar de ingreep in de bodem is gepland van archeologische opgraving worden vrijgesteld.
De Vlaamse Regering kan de in de archeologienota op te nemen gegevens nader omschrijven of uitbreiden.
```

### flemish-heritage-decree-2013 p-59d8f5a76b1ccc8e8ee6c2ca (context by lk-48fa3b47)

```text
Iedereen die voor eigen rekening of als tussenpersoon een geïnventariseerd goed, overeenkomstig artikel 4.1.1, verkoopt, verhuurt voor meer dan negen jaar, inbrengt in een vennootschap, een erfpacht of een opstalrecht vestigt of overdraagt of op andere wijze de eigendomsoverdracht met een vergeldend karakter van het goed bewerkstelligt, vermeldt in de onderhandse of authentieke akte dat het onroerend goed opgenomen is in een van de vastgestelde inventarissen, vermeld in artikel 4.1.1, en de rechtsgevolgen die aan de opname verbonden zijn door een verwijzing naar hoofdstuk 4 van dit decreet in de akte op te nemen.
Als de instrumenterend ambtenaar een onderhandse akte in een authentieke akte dient op te nemen, waarbij de eerste niet beantwoordt aan de voorschriften van het eerste lid, dan wijst hij de partijen bij de opmaak van de akte op het eerste lid.
De Vlaamse Regering kan de nadere regels voor de informatieplicht bepalen.
```

### flemish-heritage-decree-2013 p-969d98eb88b14458c4603427 (cited by lk-48fa3b47)

```text
Het is verboden zonder toelating van het agentschap of in voorkomend geval van de erkende onroerenderfgoedgemeente een archeologisch vooronderzoek met ingreep in de bodem, een archeologische opgraving of graafwerken uit te voeren met de bedoeling archeologische sites op te sporen en vrij te leggen of archeologische artefacten uit hun originele context te verwijderen.
```

### flemish-heritage-decree-2013 p-c346ea6f00868d0223edb87c (context by lk-48fa3b47)

```text
De aanvrager van een omgevingsvergunning voor stedenbouwkundige handelingen met ingreep in de bodem of van een omgevingsvergunning voor het verkavelen van gronden stelt een erkend archeoloog aan in de gevallen, vermeld in artikel 5.4.1 en 5.4.2 om een archeologienota waarvan akte is genomen te verkrijgen.
De archeologienota waarvan akte is genomen of de gemelde archeologienota wordt toegevoegd bij de aanvraag van omgevingsvergunning voor stedenbouwkundige handelingen of de omgevingsvergunning voor het verkavelen van gronden.
Als bij de aanvraag een gemelde archeologienota is toegevoegd, bezorgt de aanvrager de archeologienota waarvan akte is genomen aan de vergunningverlenende overheid voor het verstrijken van de vervaltermijnen, vermeld in artikel 32, § 1, § 2 en § 3, artikel 46, § 1, en artikel 66, § 1, § 2, § 2/1 en § 3, van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
```

### flemish-heritage-decree-2013 p-5851df158ca50db84d3e2603 (cited by lk-4baedb0c, lk-519ad82b)

```text
Het archeologisch vooronderzoek met ingreep in de bodem moet worden uitgevoerd overeenkomstig de uitvoeringswijze in de archeologienota waarvan akte is genomen, de eventuele voorwaarden van het agentschap of de erkende onroerenderfgoedgemeente in de aktename en de code van goede praktijk.
```

### flemish-heritage-decree-2013 p-5f334df279dbd3f3f7469f33 (cited by lk-4baedb0c, lk-519ad82b, lk-7999e7e1)

```text
Na het beëindigen van het archeologisch vooronderzoek met ingreep in de bodem meldt de erkende archeoloog een nota aan het agentschap of in voorkomend geval aan de erkende onroerenderfgoedgemeente. Als de nota betrekking heeft op percelen die op het grondgebied van meerdere gemeenten liggen, meldt de erkende archeoloog de nota aan het agentschap.
Die nota bevat minstens de volgende gegevens:
1° de resultaten van het archeologisch vooronderzoek met ingreep in de bodem;
2° een gemotiveerd advies over het al dan niet moeten nemen van maatregelen met in voorkomend geval een programma hierover;
3° in voorkomend geval de noodzakelijke competenties die de uitvoerders van de voorgestelde maatregelen moeten bezitten;
4° in voorkomend geval een kostenraming en de geschatte duur van de voorgestelde maatregelen;
5° in voorkomend geval een gemotiveerd voorstel over het bewaren of deponeren van het archeologisch ensemble dat het resultaat is van het archeologisch vooronderzoek met ingreep in de bodem en de archeologische opgraving.
De nota kan:
1° voorzien in een fasering van de in voorkomend geval uit te voeren archeologische opgravingen;
2° voorzien dat delen van de kadastrale percelen waar de ingreep in de bodem is gepland van archeologische opgraving worden vrijgesteld.
De Vlaamse Regering kan de in de nota op te nemen gegevens nader omschrijven of uitbreiden.
```

### flemish-heritage-decree-2013 p-c935197ffa0a20ffb6494412 (cited by lk-4baedb0c, lk-7999e7e1)

```text
De archeologische opgraving, beperkt tot de zone die daadwerkelijk verstoord wordt door de geplande ingreep in de bodem, moet worden uitgevoerd overeenkomstig de voorwaarden van de aktename en de code van goede praktijk.
Bij verkavelingsdossiers heeft de opgraving in voorkomend geval betrekking op de volledige zone die voor ontwikkeling in aanmerking komt en op het volledige projectgebied.
```

### flemish-heritage-decree-2013 p-8adbc43841ce8955c9f547bb (context by lk-4dcaf8f3)

```text
De personen die vóór de datum van de inwerkingtreding van artikel 90 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 zijn aangesteld als inspecteurs Onroerend Erfgoed, behouden deze hoedanigheid zolang ze voldoen aan de voorwaarden om in die functie te worden aangesteld, en dit voor de lopende duurtijd van hun aanstelling tot aan de opheffing ervan.
De personeelsleden van het agentschap die voor de datum van inwerkingtre-ding van artikel 90 van het decreet van [...] tot wijziging van diverse decreten, wat betreft de implementatie van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, bevoegd waren voor het geven van raadgevingen, verkrijgen van rechtswege de hoedanigheid van toezichthouder, niet zijnde agent van gerechtelij-ke politie, zolang zij voldoen aan de voorwaarden van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 om in die functie te worden aangesteld en voor de lopende duurtijd van hun aanstelling tot aan de opheffing ervan.
```

### flemish-heritage-decree-2013 p-dc1d6867b9b90ea6cfc3be94 (cited by lk-4dcaf8f3)

```text
§1. Bepaalde handelingen aan of in werelderfgoederen of onroerende goederen geheel of gedeeltelijk in de bufferzone ervan waarvoor geen omgevingsvergunning is vereist, kunnen niet worden aangevat zonder een voorafgaande toelating van het college van burgemeester en schepenen van de gemeente waar het werelderfgoed of het onroerend goed in de bufferzone ervan ligt tenzij zij zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 is goedgekeurd.
Het college van burgemeester en schepenen gaat in voorkomend geval na of de aangevraagde handelingen rekening houden met de uitzonderlijke universele waarde van het werelderfgoed in kwestie.
De Vlaamse Regering bepaalt de toelatingsplichtige handelingen en de nadere regels voor het aanvragen en afleveren van de toelating.
```

### flemish-heritage-decree-2013 p-210c28dc13f3e14060729692 (context by lk-4dcaf8f3)

```text
§2. Als voor de in paragraaf 1 vermelde toelatingsplichtige handelingen aan of in werelderfgoederen of onroerende goederen in de bufferzone ervan ook een omgevingsvergunning, een vergunning, een toelating, een machtiging, een ontheffing of een afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, gaat de vergunningverlenende overheid na of de aangevraagde handelingen rekening houden met de uitzonderlijke universele waarde van het werelderfgoed in kwestie.
De Vlaamse Regering kan de nadere regels over de betrokkenheid van de gemeente als die niet de vergunningverlenende overheid, vermeld in het eerste lid, is, bepalen.
```

### flemish-heritage-decree-2013 p-2c18e5a136f8c1ae1f1cf73a (context by lk-519ad82b)

```text
De erkende archeoloog aangesteld door de initiatiefnemer, meldt de aanvang van het archeologisch vooronderzoek met ingreep in de bodem, opgenomen in de archeologienota waarvan akte is genomen, aan het agentschap en in voorkomend geval aan de erkende onroerenderfgoedgemeente. De Vlaamse Regering kan de nadere regels daarvoor bepalen.
```

### flemish-heritage-decree-2013 p-9041a7f8773f3425b1fdf8e0 (context by lk-7999e7e1)

```text
De erkende archeoloog bezorgt binnen zestig dagen na het beëindigen van de opgraving een archeologierapport aan het agentschap via het digitale platform dat het agentschap daarvoor beschikbaar stelt. Het agentschap stelt het archeologierapport in voorkomend geval ter beschikking van de erkende onroerenderfgoedgemeente. Dat archeologierapport omvat minstens de volgende gegevens :
1° een beknopte beschrijving van de uitgevoerde werken en de resultaten;
2° een beschrijving van de verdere aanpak;
3° een gemotiveerd voorstel over het bewaren of deponeren van het archeologisch ensemble als dat de voorstellen die erover geformuleerd zijn in de archeologienota, wijzigt of aanvult.
```

### flemish-heritage-decree-2013 p-935a8ae7415825bc013c553e (cited by lk-7d214b18)

```text
De archeologische opgraving, die beperkt is tot de zone die daadwerkelijk verstoord wordt door de geplande ingreep in de bodem, moet worden uitgevoerd overeenkomstig de voorwaarden van de aktename en de code van goede praktijk. Bij verkavelingsdossiers heeft de opgraving in voorkomend geval betrekking op de volledige zone die voor ontwikkeling in aanmerking komt en op het volledige projectgebied.
```

### flemish-heritage-decree-2013 p-b00934c8434ed57c31128115 (context by lk-7d214b18)

```text
In het geval dat er alleen een archeologisch vooronderzoek zonder ingreep in de bodem plaatsvond omdat een archeologisch vooronderzoek met ingreep in de bodem onmogelijk of juridisch, economisch of maatschappelijk onwenselijk was voorafgaand aan het aanvragen van de omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden, meldt de door de initiatiefnemer aangestelde erkende archeoloog een archeologienota aan het agentschap of in voorkomend geval aan de erkende onroerenderfgoedgemeente via het digitale platform dat het agentschap daarvoor beschikbaar stelt. Als de archeologienota betrekking heeft op percelen die op het grondgebied van meerdere gemeenten liggen, meldt de erkende archeoloog de archeologienota bij het agentschap.
Die archeologienota bevat minstens de volgende gegevens:
1° de naam en het adres van de initiatiefnemer;
2° het erkenningsnummer van de erkende archeoloog;
3° de woonplaats of maatschappelijke zetel van de erkende archeoloog;
4° de locatie van het archeologisch vooronderzoek met in voorkomend geval de kadastrale gegevens van de betrokken percelen;
5° de redenen en motivering waarom het vooronderzoek voor het indienen van de vergunning beperkt wordt tot een vooronderzoek zonder ingreep in de bodem;
6° de resultaten van het archeologisch vooronderzoek zonder ingreep in de bodem;
7° een plan waarop de betrokken percelen, de precieze plaats van het archeologisch vooronderzoek en de geplande werken nauwkeuring worden afgelijnd;
8° de voorgestelde uitvoeringswijze van het archeologisch vooronderzoek met ingreep in de bodem.
De Vlaamse Regering kan de in de archeologienota op te nemen gegevens nader omschrijven of uitbreiden.
```

### flemish-heritage-decree-2013 p-649ffaad829a831d3891eec7 (context by lk-85ce3acf)

```text
De Vlaamse Regering stelt de algemene voorschriften voor instandhouding en onderhoud vast. Deze zijn slechts van toepassing voor zover zij niet afwijken van de bijzondere voorschriften voor de instandhouding en het onderhoud opgenomen in het beschermingsbesluit.
```

### flemish-heritage-decree-2013 p-c38b2194f8ce1e183fd7d163 (cited by lk-85ce3acf)

```text
Het is verboden beschermde goederen te ontsieren, te beschadigen, te vernielen of andere handelingen te stellen die de erfgoedwaarde ervan aantasten.
```

### flemish-heritage-decree-2013 p-3e257246b7147a04ba309cef (context by lk-85ce3acf)

```text
Op basis van de onroerenderfgoedrichtplannen, vermeld in artikel 7.1.1, of van een vastgestelde inventaris, vermeld in artikel 4.1.1, kunnen in ruimtelijke uitvoeringsplannen erfgoedlandschappen worden afgebakend.
```

### flemish-heritage-decree-2013 p-aa34c82f470db31d95918690 (context by lk-9dec417a)

```text
Iedereen die, op een ander moment dan bij het uitvoeren van een archeologisch vooronderzoek, een archeologische opgraving of het gebruik van een metaaldetector, een roerend of onroerend goed vindt waarvan hij weet of redelijkerwijs moet vermoeden dat het archeologische erfgoedwaarde heeft, is verplicht daarvan binnen drie dagen aangifte te doen bij het agentschap. De Vlaamse Regering kan de nadere regels daarvoor bepalen.
In voorkomend geval brengt het agentschap de zakelijkrechthouder en de gebruiker van de betrokken percelen, als ze niet de vinder zijn, en de gemeenten waar de vondsten worden gedaan ervan op de hoogte dat er vondsten zijn gedaan die vermoedelijk archeologische erfgoedwaarde hebben en wat de rechtsgevolgen daarvan zijn.
De zakelijkrechthouder, de gebruiker en de vinder moeten tot de tiende dag na de aangifte de gevonden goederen, vermeld in het eerste lid, en hun context:
1° in onveranderde toestand bewaren;
2° tegen beschadiging of vernieling beschermen;
3° toegankelijk maken voor archeologisch onderzoek door het agentschap..
De Vlaamse Regering kan de nadere regels daarvoor bepalen.
In functie van het onderzoek, vermeld in het derde lid, 3°, kan het agentschap de termijn van tien dagen inkorten of verlengen. Het agentschap brengt de zakelijkrechthouder en de gebruiker daarvan per beveiligde zending op de hoogte. Na het verstrijken van de termijn zijn de zakelijkrechthouder, de gebruiker en de vinder niet langer onderworpen aan het passief-behoudsbeginsel voor archeologisch erfgoed voor wat betreft de gemelde vondst.
```

### flemish-heritage-decree-2013 p-599a55e7444aeb15099e0677 (cited by lk-9dec417a)

```text
De zakelijkrechthouders en de gebruikers van een archeologisch ensemble moeten het :
1° als een geheel bewaren;
2° in goede staat behouden;
3° beschikbaar houden voor wetenschappelijk onderzoek.
In afwijking van het eerste lid, 1°, mogen onderdelen van een archeologisch ensemble gedurende een periode van maximaal vijf jaar uit het archeologisch ensemble worden gelicht voor educatieve, wetenschappelijke of conservatiedoeleinden als daarvoor een schriftelijke overeenkomst is gesloten. De schriftelijke overeenkomst kan meermaals voor een periode van maximaal vijf jaar hernieuwd worden.
De zakelijkrechthouder die het beheer van een archeologisch ensemble toevertrouwt aan een erkend onroerenderfgoeddepot voldoet aan de verplichtingen, vermeld in het eerste lid.
De Vlaamse Regering kan de nadere regels daarvoor bepalen.
```

### flemish-heritage-decree-2013 p-f41e4ae7704834e9f958d4db (context by lk-9dec417a)

```text
De zakelijkrechthouder of de gebruiker van een archeologisch artefact of van een archeologisch ensemble, dat afkomstig is uit het Vlaamse Gewest, meldt binnen dertig dagen elke wijziging van bewaarplaats of zakelijkrechthouder aan het agentschap. De Vlaamse Regering kan daarvoor de nadere regels bepalen.
De zakelijkrechthouder of de gebruiker van een archeologisch artefact of een archeologisch ensemble wordt vrijgesteld van de melding van de wijziging van bewaarplaats, vermeld in het eerste lid, als de wijziging van bewaarplaats maximaal vijf jaar duurt en gebeurt wegens educatieve, wetenschappelijke of conservatiedoeleinden en als daarvoor een schriftelijke overeenkomst wordt gesloten. De schriftelijke overeenkomst kan meermaals voor een periode van maximaal vijf jaar worden hernieuwd. Bij hernieuwing van de overeenkomst is evenmin een melding nodig.
```

