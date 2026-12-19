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
  "seconds": 12.0,
  "detail": "run by the remote factory executor at 593c1a2157b5bd278aa2e423653ee62005c3ff3d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.6,
  "detail": "run by the remote factory executor at 593c1a2157b5bd278aa2e423653ee62005c3ff3d"
 }
]
```

## lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000d

- inputSha256: `2d7fe6fb793d686a0323e0dfe22afc5ca7be182401efdc2172d952005698888c`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-9fc0ba07788400debe2d6fb0 (context), eu-tachograph-regulation-165-2014/p-8ffa119d9a968ce37c238e3c (cited), eu-tachograph-regulation-165-2014/p-e8627aa1fc6d1f47fd89eb40 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000d","kind":"obligation","title":"Tachograph infringement penalty framework","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-8ffa119d9a968ce37c238e3c","quote":"De lidstaten stellen overeenkomstig hun nationale grondwettelijke bepalingen voorschriften vast betreffende de sancties die aan inbreuken op deze verordening worden verbonden, en nemen alle nodige maatregelen om te waarborgen dat deze sancties worden toegepast. De sancties moeten doeltreffend, evenredig, afschrikkend en niet-discriminerend zijn, en moeten beantwoorden aan de bij Richtlijn 2006/22/EG bepaalde classificatie van inbreuken."}],"actor":{"text":"Member States","evidenceIds":["e1"]},"action":{"text":"Establish and enforce penalties that are effective, proportionate, dissuasive, nondiscriminatory and conform to the infringement classification of Directive 2006/22/EC.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Definitions and manufacturer/authority requirements are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890001

- inputSha256: `cda0a3a842e4e9f7efa7f55780d5d063891f6f9390ff617a7558e5e5b89e5ac8`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-167903e1d69a36a3181d4aac (context), eu-tachograph-regulation-165-2014/p-49e61812548c0d5b686a8832 (cited), eu-tachograph-regulation-165-2014/p-86c9fb5414a30ab39e7ff152 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890001","kind":"obligation","title":"Minimise delay during tachograph data downloads","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-49e61812548c0d5b686a8832","quote":"Het downloaden van gegevens moet gebeuren met minimale vertraging voor vervoersondernemingen of bestuurders."}],"actor":{"text":"Tachograph data download procedure","evidenceIds":["e1"]},"action":{"text":"Download data with minimal delay for transport undertakings or drivers.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Equipment/manufacturer/authority duties are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890003

- inputSha256: `96388e6c0d3ea7406dbbcf44e104fb318d305e7f96c8a1a071772d40aa67e06f`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-30f12b0b1af3e777525c8464 (context), eu-tachograph-regulation-165-2014/p-39bd6166a100db00c25fe823 (cited), eu-tachograph-regulation-165-2014/p-52564da67d5d14c6b05fa5e6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890003","kind":"obligation","title":"Digital tachograph driver warnings","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-39bd6166a100db00c25fe823","quote":"Wanneer de digitale tachografen een voorval en/of fout detecteren, en voorafgaand aan en op het tijdstip van overschrijding van de maximaal toegestane rijtijdperiode, wordt de bestuurder gewaarschuwd zodat hij de toepasselijke wetgeving beter kan naleven."}],"actor":{"text":"Digital tachograph equipment","evidenceIds":["e1"]},"action":{"text":"Warn the driver on detecting events or faults and before and when exceeding the maximum permitted driving period.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Equipment/manufacturer/authority duties are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890004

- inputSha256: `cd755e6b1deb809664318a678651fe50dde0bdfdddb09e6c13b6813b5383cf98`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-30f12b0b1af3e777525c8464 (context), eu-tachograph-regulation-165-2014/p-39bd6166a100db00c25fe823 (cited), eu-tachograph-regulation-165-2014/p-52564da67d5d14c6b05fa5e6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890004","kind":"threshold","title":"Tachograph warning duration and acknowledgement","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-39bd6166a100db00c25fe823","quote":"Waarschuwingssignalen zijn visueel en kunnen ook akoestisch zijn. De waarschuwingssignalen moeten ten minste 30 seconden duren, tenzij de bestuurder op het signaal reageert door op een willekeurige toets van de tachograaf te drukken. De reden van de waarschuwing moet worden weergegeven en zichtbaar blijven totdat de gebruiker deze beantwoordt door op een specifieke toets van de tachograaf te drukken of door een opdracht te geven."}],"actor":{"text":"Digital tachograph equipment","evidenceIds":["e1"]},"action":{"text":"Provide visual warnings, optionally audible, lasting at least 30 seconds unless the driver presses any key. Display the reason until acknowledged through a specific key or command.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Equipment/manufacturer/authority duties are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890006

- inputSha256: `af9e8efdfd830e89fe621221992d046a9a3abafcb388022b979b5a1273f2d9ea`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-d7d68972740e6f35d537b5ca (context), eu-tachograph-regulation-165-2014/p-be308ffb30f4cdad8ff852ce (cited), eu-tachograph-regulation-165-2014/p-8e08b05015801ad6f558a902 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890006","kind":"prohibition","title":"Tachograph permanent location data limitation","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-be308ffb30f4cdad8ff852ce","quote":"In de tachograaf worden geen andere positiegegevens permanent opgeslagen dan die, voor zover mogelijk, zijn uitgedrukt in de geografische coördinaten van de plaatsen zoals bedoeld in lid 1."}],"actor":{"text":"Tachograph equipment","evidenceIds":["e1"]},"action":{"text":"Do not permanently retain other position data than the positions specified in Article 8(1), expressed where possible as geographic coordinates.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Equipment/manufacturer/authority duties are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0002

- inputSha256: `d73f26b5b0a8f7b1a68e018fbcd0185099b94cd59c290a842a1b1851f60e7e63`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-88d6af229c06efae5dd03e33 (context), eu-tachograph-regulation-165-2014/p-93c49f6942fd4bcef9ac5fa6 (cited), eu-tachograph-regulation-165-2014/p-37ce49504010cb6081c1cbc4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0002","kind":"deadline","title":"Driver card issue deadline","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-93c49f6942fd4bcef9ac5fa6","quote":"De bestuurderskaart wordt op verzoek van de bestuurder afgegeven door de bevoegde autoriteit van de lidstaat waar de bestuurder zijn gewone verblijfplaats heeft. Zij wordt binnen één maand na ontvangst van het verzoek en mits alle nodige documenten binnengekomen zijn, door de bevoegde autoriteit afgegeven."}],"actor":{"text":"Competent authority of Member State of ordinary residence","evidenceIds":["e1"]},"action":{"text":"Issue the driver card on request within one month when all necessary documents have been received.","evidenceIds":["e1"]},"timing":[{"text":"Within one month of receipt of request, provided all necessary documents received.","evidenceIds":["e1"]}],"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, derogations, amendments and cross-references; this proposition does not establish that a specific construction journey is in scope.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0008

- inputSha256: `d9fc333c1bed1b97566ea50750a80236d9a65058990a8b8ad21c3598b2bef819`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-8d39a9e7e6dbd788df7ba00c (context), eu-tachograph-regulation-165-2014/p-0af81d151156b3b8cc50725d (cited), eu-tachograph-regulation-165-2014/p-9f04403be525c3644a10137e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0008","kind":"deadline","title":"Replacement driver card issue deadline","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-0af81d151156b3b8cc50725d","quote":"Door die autoriteiten wordt binnen acht werkdagen na ontvangst van het gemotiveerde verzoek een vervangende kaart verstrekt."}],"actor":{"text":"Competent authorities","evidenceIds":["e1"]},"action":{"text":"Issue a replacement driver card within eight working days of receipt of the reasoned request.","evidenceIds":["e1"]},"timing":[{"text":"Within eight working days after reasoned request.","evidenceIds":["e1"]}],"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, derogations, amendments and cross-references; this proposition does not establish that a specific construction journey is in scope.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0013

- inputSha256: `a79a2bc249440531f81e892616fca8b5ab36eb50c53f7275770ca847582083ec`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-9d59b55bd15f713238df5fbe (context), eu-tachograph-regulation-165-2014/p-8d39a9e7e6dbd788df7ba00c (cited), eu-tachograph-regulation-165-2014/p-0af81d151156b3b8cc50725d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0013","kind":"deadline","title":"Timely issue of renewed driver card","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-8d39a9e7e6dbd788df7ba00c","quote":"Bij verzoek om vernieuwing van een bijna verlopen kaart verstrekt de bevoegde autoriteit vóór de vervaldatum een nieuwe kaart, op voorwaarde dat het verzoek haar binnen de in lid 1 gestelde termijn is toegezonden."}],"actor":{"text":"Competent authority","evidenceIds":["e1"]},"action":{"text":"Issue a new card before the existing card expires when a renewal request is received within the Article 28(1) deadline.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, derogations and cross-references; does not establish a specific construction journey is in scope.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."]}
```

## lk-f9011f22-d116-4de8-b33a-c13dc73441b2

- inputSha256: `15dad574a382bc07e66e7b7be603f589b3ffed98bdc3a8943ce76f638642b95a`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-ca2b0c2de7b28806bce44ce4 (context), eu-tachograph-regulation-165-2014/p-239834d85500a9b5e18005e3 (cited), eu-tachograph-regulation-165-2014/p-1bdee9ecbb511e02af69bfd2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f9011f22-d116-4de8-b33a-c13dc73441b2","kind":"prohibition","title":"No automatic penalties from remote screening","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-239834d85500a9b5e18005e3","quote":"In geen geval zal communicatie over vroegtijdige detectie op afstand van het in dit artikel beschreven type leiden tot automatische boeten of sancties voor de bestuurder of de vervoersonderneming."}],"actor":{"text":"Competent control authorities","evidenceIds":["e1"]},"action":{"text":"Do not impose automatic fines or penalties based solely on the described early-detection remote communication.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify Regulation 561/2006 scope, national exemptions, amending acts and relevant cross-references before applying to specific transport operations. Workshop duties and authority powers are distinct from fleet-operator obligations.","Unreviewed research; no effective period established. Empty exception list is not proof of no exceptions."]}
```

## lk-f9011f22-d116-4de8-b33a-c13dc73441b3

- inputSha256: `f8e3f67462b701d884e3a1a3b60b07a5cf688550f8d90cac8319144a2a10ed27`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-ee7f2c6c4a41ff368f9c2f45 (context), eu-tachograph-regulation-165-2014/p-4b98d25b4a6a092ebf6d8ce8 (cited), eu-tachograph-regulation-165-2014/p-794a0325051288fede525700 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f9011f22-d116-4de8-b33a-c13dc73441b3","kind":"obligation","title":"Inspection report after tachograph irregularities","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-4b98d25b4a6a092ebf6d8ce8","quote":"De werkplaats stelt een inspectierapport op ingeval onregelmatigheden in de werking van de tachograaf moesten worden verholpen, onafhankelijk of dit plaatsvond als gevolg van een periodieke inspectie of van een inspectie op specifiek verzoek van de bevoegde nationale autoriteit. Zij houden een lijst van alle inspectierapporten bij."}],"actor":{"text":"Workshop","evidenceIds":["e1"]},"action":{"text":"Prepare an inspection report where irregularities have had to be corrected, whether after a periodic inspection or an authority-requested inspection; maintain a list of reports.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify Regulation 561/2006 scope, national exemptions, amending acts and relevant cross-references before applying to specific transport operations. Workshop duties and authority powers are distinct from fleet-operator obligations.","Unreviewed research; no effective period established. Empty exception list is not proof of no exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-tachograph-regulation-165-2014 p-9fc0ba07788400debe2d6fb0 (context by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000d)

```text
Artikel 40
Wederzijdse bijstand
De lidstaten verlenen elkaar medewerking bij de toepassing van deze verordening en bij de controle op de naleving ervan.
De bevoegde autoriteiten van de lidstaten sturen, in het bijzonder, elkaar regelmatig in het kader van die wederzijdse bijstand alle beschikbare informatie met betrekking tot inbreuken op deze verordening door installateurs en werkplaatsen, de soorten manipulatie en de sancties die voor dergelijke inbreuken worden opgelegd.
```

### eu-tachograph-regulation-165-2014 p-8ffa119d9a968ce37c238e3c (cited by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000d)

```text
Artikel 41
Sancties
1.
De lidstaten stellen overeenkomstig hun nationale grondwettelijke bepalingen voorschriften vast betreffende de sancties die aan inbreuken op deze verordening worden verbonden, en nemen alle nodige maatregelen om te waarborgen dat deze sancties worden toegepast. De sancties moeten doeltreffend, evenredig, afschrikkend en niet-discriminerend zijn, en moeten beantwoorden aan de bij Richtlijn 2006/22/EG bepaalde classificatie van inbreuken.
2.
De lidstaten stellen de Commissie uiterlijk op 2 maart 2016 in kennis van deze maatregelen en de voorgeschreven sancties. Zij stellen de Commissie in kennis van alle daaropvolgende wijzigingen van die maatregelen.
HOOFDSTUK VIII
SLOTBEPALINGEN
```

### eu-tachograph-regulation-165-2014 p-e8627aa1fc6d1f47fd89eb40 (context by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000d)

```text
Artikel 42
Comité
1.
De Commissie wordt bijgestaan door een comité. Dit comité is een comité in de zin van Verordening (EU) nr. 182/2011.
2.
Wanneer naar dit lid wordt verwezen, is artikel 4 van Verordening (EU) nr. 182/2011 van toepassing.
3.
Wanneer naar dit lid wordt verwezen, is artikel 5 van Verordening (EU) nr. 182/2011 van toepassing.
Wanneer het comité geen advies uitbrengt, stelt de Commissie de ontwerpuitvoeringshandeling niet vast en is artikel 5, lid 4, derde alinea, van Verordening (EU) nr. 182/2011 van toepassing.
Wanneer het advies van het comité via een schriftelijke procedure dient te worden verkregen, wordt die procedure zonder gevolg beëindigd indien, binnen de termijn voor het uitbrengen van het advies, de voorzitter van het comité daartoe besluit of een gewone meerderheid van de leden van het comité daarom verzoekt.
```

### eu-tachograph-regulation-165-2014 p-167903e1d69a36a3181d4aac (context by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890001)

```text
3.
Digitale tachografen registreren de volgende gegevens:
a)
de afgelegde afstand, en de snelheid van het voertuig;
b)
tijd;
c)
positioneringspunten zoals bedoeld in artikel 8, lid 1;
d)
de identiteit van de bestuurder;
e)
de activiteit van de bestuurder;
f)
gegevens over controle, kalibratie en reparatie van de tachograaf, onder meer de identiteit van de werkplaats;
g)
voorvallen en fouten.
4.
Analoge tachografen registreren ten minste de gegevens bedoeld in lid 3, punten a), b) en e).
5.
Toegang tot de op de tachograaf en de tachograaf opgeslagen gegevens mag te allen tijde worden verleend aan:
```

### eu-tachograph-regulation-165-2014 p-49e61812548c0d5b686a8832 (cited by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890001)

```text
a)
de bevoegde controleautoriteiten;
b)
de betreffende vervoersonderneming zodat zij kan voldoen aan haar wettelijke verplichtingen, in het bijzonder als vastgesteld in de artikelen 32 en 33.
6.
Het downloaden van gegevens moet gebeuren met minimale vertraging voor vervoersondernemingen of bestuurders.
7.
Door de tachograaf vastgelegde gegevens die draadloos of elektronisch in of uit de tachograaf kunnen worden doorgegeven, hebben de vorm van openbaar beschikbare protocollen zoals omschreven in open normen.
8.
Om te waarborgen dat tachografen en tachograafkaarten voldoen aan de beginselen en vereisten van deze verordening, en in het bijzonder van dit artikel, stelt de Commissie, via uitvoeringshandelingen, gedetailleerde bepalingen vast die nodig zijn voor de eenvormige uitvoering van dit artikel, in het bijzonder bepalingen die de technische middelen bieden inzake hoe aan de vereisten moet worden voldaan. Die uitvoeringshandelingen worden volgens de in artikel 42, lid 3, bedoelde onderzoeksprocedure vastgesteld.
9.
Die gedetailleerde bepalingen bedoeld in lid 8 zijn, in voorkomend geval, gebaseerd op normen en waarborgen de interoperabiliteit en compatibiliteit tussen de verschillende generaties van voertuigunits en alle tachograafkaarten.
```

### eu-tachograph-regulation-165-2014 p-86c9fb5414a30ab39e7ff152 (context by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890001)

```text
Artikel 5
Functies van de digitale tachograaf
Digitale tachografen moeten onderstaande functies kunnen uitvoeren:
—
opnemen van snelheid en afstand;
—
bewaking van bestuurdersactiviteiten en -status;
—
bewaking van het inbrengen en uitnemen van tachograafkaarten;
—
registratie van handmatige invoer door de bestuurders;
—
kalibrering;
—
automatische vastlegging van positioneringspunten zoals bedoeld in artikel 8, lid 1;
—
bewaken van controleactiviteiten;
—
detecteren en vastleggen van voorvallen en fouten;
—
```

### eu-tachograph-regulation-165-2014 p-30f12b0b1af3e777525c8464 (context by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890003, lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890004)

```text
Artikel 6
Gegevens tonen en waarschuwen
1.
Informatie in digitale tachografen en tachograafkaarten betreffende voertuigactiviteiten en betreffende de bestuurder en de bijrijder worden op een duidelijke, ondubbelzinnig en ergonomische wijze getoond.
2.
De volgende informatie wordt getoond:
a)
tijd;
b)
werkwijze;
c)
bestuurdersactiviteit:
—
indien zijn lopende activiteit rijden is: de bestuurder zijn lopende rijtijdperiode en zijn lopende cumulatieve rusttijd;
—
indien zijn lopende activiteit beschikbaarheid/ander werk/rustpauze is: de lopende duur van deze activiteit (sinds deze geselecteerd werd) en de lopende cumulatieve rusttijd;
d)
gegevens met betrekking tot waarschuwingssignalen;
e)
gegevens met betrekking tot de toegang tot het menu.
```

### eu-tachograph-regulation-165-2014 p-39bd6166a100db00c25fe823 (cited by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890003, lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890004)

```text
Aanvullende informatie kan worden weergegeven, mits deze duidelijk is te onderscheiden van de in dit lid vermelde vereiste informatie.
3.
Wanneer de digitale tachografen een voorval en/of fout detecteren, en voorafgaand aan en op het tijdstip van overschrijding van de maximaal toegestane rijtijdperiode, wordt de bestuurder gewaarschuwd zodat hij de toepasselijke wetgeving beter kan naleven.
4.
Waarschuwingssignalen zijn visueel en kunnen ook akoestisch zijn. De waarschuwingssignalen moeten ten minste 30 seconden duren, tenzij de bestuurder op het signaal reageert door op een willekeurige toets van de tachograaf te drukken. De reden van de waarschuwing moet worden weergegeven en zichtbaar blijven totdat de gebruiker deze beantwoordt door op een specifieke toets van de tachograaf te drukken of door een opdracht te geven.
5.
Om zeker te stellen dat tachografen voldoen aan de vereisten in dit artikel inzake het tonen en het waarschuwen, stelt de Commissie, via uitvoeringshandelingen, gedetailleerde bepalingen voor de eenvormige toepassing van dit artikel vast. De uitvoeringshandelingen worden volgens de in artikel 42, lid 3, bedoelde onderzoeksprocedure vastgesteld.
▼M1
```

### eu-tachograph-regulation-165-2014 p-52564da67d5d14c6b05fa5e6 (context by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890003, lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890004)

```text
Artikel 7
Gegevensbescherming
1.
De lidstaten zien erop toe dat persoonsgegevens in het kader van deze verordening alleen worden verwerkt om te controleren of voldaan wordt aan deze verordening en aan Verordeningen (EG) nr. 561/2006, (EG) nr. 1071/2009, (EG) nr. 1072/2009, (EG) nr. 1073/2009, Richtlijnen 2002/15/EG, 92/6/EEG en 92/106/EEG en voor wat de detachering van werknemers in het wegvervoer betreft, Richtlijnen 96/71/EG, 2014/67/EU en (EU) 2020/1057.
2.
De lidstaten zien er met name op toe dat persoonsgegevens worden beschermd tegen ander gebruik dan het gebruik dat strikt verbonden is met de in lid 1 vermelde Unierechtshandelingen met betrekking tot:
a)
het gebruik van een wereldwijd navigatiesatellietsysteem (GNSS) voor de registratie van locatiegegevens, als bedoeld in artikel 8;
b)
het gebruik van telecommunicatie voor controledoeleinden, als bedoeld in artikel 9; het gebruik van tachografen met een interface, als bedoeld in artikel 10, de elektronische uitwisseling van informatie over bestuurderskaarten, als bedoeld in artikel 31, en in het bijzonder grensoverschrijdende uitwisseling van die gegevens met derde landen, en
c)
de registratie van gegevens door vervoersondernemingen zoals bedoeld in artikel 33.
3.
Digitale tachografen worden zodanig ontworpen dat de privacy wordt gegarandeerd. Alleen de gegevens die nodig zijn voor de in lid 1 vermelde doeleinden worden verwerkt.
4.
Eigenaren van voertuigen, vervoersondernemingen en elke andere betrokken entiteit nemen, indien van toepassing, de toepasselijke voorschriften inzake de bescherming van persoonsgegevens in acht.
▼B
HOOFDSTUK II
SLIMME TACHOGRAAF
```

### eu-tachograph-regulation-165-2014 p-d7d68972740e6f35d537b5ca (context by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890006)

```text
Artikel 8
Registratie van de positie van het voertuig op bepaalde momenten tijdens de dagelijkse werktijd
▼M1
1.
Ten behoeve van de controle op de naleving van de wetgeving in kwestie wordt de positie van het voertuig automatisch geregistreerd op onderstaande plaatsen of op de dichtstbijzijnde plaats waar er een satellietsignaal is:
—
de plaats van het begin van de dagelijkse werktijd;
—
telkens wanneer het voertuig de grens van een lidstaat overschrijdt;
—
telkens wanneer laad- of losactiviteiten met betrekking tot het voertuig worden verricht;
—
om de drie uur bij elkaar opgetelde rijtijd, en
—
de plaats van het einde van de dagelijkse werktijd.
Om de controle op de naleving door de controleautoriteiten te vergemakkelijken, registreert de slimme tachograaf ook of het voertuig voor goederen- of personenvervoer is gebruikt, overeenkomstig Verordening (EG) nr. 561/2006.
Daartoe worden voertuigen die voor het eerst worden geregistreerd 36 maanden na de inwerkingtreding van de gedetailleerde bepalingen als bedoeld in lid 1, uitgerust met een tachograaf die verbonden is met een positioneringsysteem op basis van satellietnavigatie.
De in de eerste alinea, tweede en derde streepje, en in de tweede alinea bedoelde registratie van de grensoverschrijding en extra activiteiten geldt echter voor voertuigen die in een lidstaat voor het eerst werden ingeschreven meer dan twee jaar na de inwerkingtreding van de in artikel 11, eerste alinea, tweede zin, bedoelde gedetailleerde bepalingen, onverminderd de verplichting bepaalde voertuigen overeenkomstig artikel 3, lid 4, achteraf van een tachograaf te voorzien.
▼B
2.
```

### eu-tachograph-regulation-165-2014 p-be308ffb30f4cdad8ff852ce (cited by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890006)

```text
De aansluiting van de tachograaf op een positioneringssysteem op basis van satellietnavigatie als bedoeld in lid 1, geschiedt alleen op systemen die kosteloos positionering aanbieden. In de tachograaf worden geen andere positiegegevens permanent opgeslagen dan die, voor zover mogelijk, zijn uitgedrukt in de geografische coördinaten van de plaatsen zoals bedoeld in lid 1. Positiegegevens die tijdelijk moeten worden opgeslagen ten behoeve van de automatische registratie van de punten, bedoeld in lid 1, of die de informatie van de bewegingssensor moeten bevestigen, zijn voor geen enkele gebruiker toegankelijk en worden automatisch gewist zodra zijn niet meer voor die doelen nodig zijn.
```

### eu-tachograph-regulation-165-2014 p-8e08b05015801ad6f558a902 (context by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890006)

```text
Artikel 9
Vroegtijdige detectie op afstand van manipulatie of misbruik
1.
Met het oog op gerichte controles langs de weg door de bevoegde controleautoriteiten, kunnen tachografen die worden geïnstalleerd in voertuigen die voor het eerst worden geregistreerd 36 maanden na de inwerkingtreding van de gedetailleerde bepalingen, bedoeld in artikel 11, gegevens uitwisselen met die autoriteiten terwijl het voertuig aan het rijden is.
▼M1
2.
Drie jaar na de inwerkingtreding van de in artikel 11, eerste alinea, bedoelde gedetailleerde bepalingen, rusten de lidstaten hun controleautoriteiten in passende mate uit met apparatuur voor vroegtijdige detectie op afstand die noodzakelijk is om de in dit artikel bedoelde gegevensoverdracht mogelijk te maken, met inachtneming van hun specifieke handhavingsvoorschriften en -strategieën. Tot die tijd mogen de lidstaten beslissen of zij hun controleautoriteiten met dergelijke apparatuur voor vroegtijdige detectie op afstand uitrusten.
3.
De in lid 1 bedoelde communicatieverbinding met de tachograaf wordt uitsluitend tot stand gebracht door toedoen van het apparaat van de controleautoriteiten. Het apparaat wordt beveiligd om de gegevensintegriteit en de legitimatie van het registratie- en controleapparaat te garanderen. De toegang tot de uitgewisselde gegevens wordt beperkt tot controleautoriteiten die gemachtigd zijn inbreuken op de in artikel 7, lid 1, vermelde rechtshandelingen van de Unie en deze verordening te controleren, en tot werkplaatsen voor zover het noodzakelijk is te controleren of de tachograaf goed functioneert.
▼B
4.
Tijdens de communicatie worden uitsluitend gegevens uitgewisseld die nodig zijn voor gerichte wegcontrole van voertuigen met een tachograaf ten aanzien waarvan het vermoeden van manipulatie of misbruik bestaat. Die gegevens hebben betrekking op de volgende voorvallen of gegevens die door de tachograaf zijn geregistreerd:
—
de meest recente inbreuk op de beveiliging,
—
de langste stroomstoring,
—
fout in de sensor,
—
fout in de bewegingsgegevens,
```

### eu-tachograph-regulation-165-2014 p-88d6af229c06efae5dd03e33 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0002)

```text
Artikel 25
Werkplaatskaarten
1.
De geldigheidsduur van de werkplaatskaart is ten hoogste één jaar. In geval van verlenging ziet de bevoegde autoriteit erop toe dat de installateur, werkplaats of voertuigfabrikant voldoet aan de in artikel 24, lid 2, bepaalde criteria.
2.
De bevoegde autoriteit vernieuwt de werkplaatskaart binnen 15 werkdagen na ontvangst van een geldig verzoek daartoe en van alle noodzakelijke documentatie. In geval van beschadiging, defect, verlies of diefstal van de werkplaatskaart wordt door de bevoegde autoriteit, binnen vijf werkdagen na ontvangst van een gemotiveerd verzoek, een nieuwe kaart verstrekt. De bevoegde autoriteiten die de kaart uitreiken, houden een register bij van de verloren, gestolen of defecte kaarten.
3.
Indien een lidstaat de in artikel 24 bedoelde erkenning van een installateur, werkplaats of voertuigfabrikant intrekt, trekt hij tevens de daarna uitgegeven werkplaatskaarten in.
4.
De lidstaten nemen alle noodzakelijke maatregelen om te voorkomen dat de aan de erkende installateur, werkplaats en voertuigfabrikanten verstrekte werkplaatskaarten worden vervalst.
HOOFDSTUK V
BESTUURDERSKAART
```

### eu-tachograph-regulation-165-2014 p-93c49f6942fd4bcef9ac5fa6 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0002)

```text
Artikel 26
Afgifte van de bestuurderskaart
1.
De bestuurderskaart wordt op verzoek van de bestuurder afgegeven door de bevoegde autoriteit van de lidstaat waar de bestuurder zijn gewone verblijfplaats heeft. Zij wordt binnen één maand na ontvangst van het verzoek en mits alle nodige documenten binnengekomen zijn, door de bevoegde autoriteit afgegeven.
2.
In dit artikel wordt onder „gewone verblijfplaats” verstaan, de plaats waar een natuurlijke persoon gewoonlijk, dat wil zeggen ten minste 185 dagen per kalenderjaar, verblijft omdat hij daar persoonlijk en beroepsmatig mee verbonden is, of omdat hij er niet beroepsmatig mee verbonden is, doch wel in persoonlijk opzicht kennelijk sterke banden mee heeft.
De gewone verblijfplaats van een natuurlijke persoon die beroepsmatig verbonden is met een andere plaats dan die waar hij in persoonlijk opzicht mee verbonden is en die dientengevolge afwisselend in twee of meer lidstaten verblijft, wordt geacht de plaats te zijn waarmee hij in persoonlijk opzicht verbonden is, op voorwaarde dat hij er regelmatig terugkeert. Deze laatste voorwaarde vervalt ingeval de betrokkene in een lidstaat verblijft om een opdracht van bepaalde duur te vervullen.
3.
De gewone verblijfplaats van de bestuurder wordt aangetoond met passende middelen, met name zijn identiteitskaart of een andere legitimatie. De bevoegde autoriteiten van de lidstaat waar de bestuurderskaart is afgegeven, kunnen, in geval van twijfel aangaande de juistheid van een verklaring inzake de gewone verblijfplaats, of met het oog op specifieke controles, om aanvullende inlichtingen of bewijsstukken verzoeken.
4.
De lidstaten kunnen op goede gronden en in uitzonderlijke gevallen een tijdelijke, niet-vernieuwbare bestuurderskaart afgeven voor een termijn van ten hoogste 185 dagen aan een bestuurder die niet zijn gewone verblijfplaats heeft in een lidstaat of een staat die partij is bij AETR-overeenkomst, op voorwaarde dat tussen de bestuurder en een in de lidstaat van afgifte gevestigde vervoersonderneming een arbeidsrechtelijke verhouding bestaat, en, voor zover Verordening (EG) nr. 1072/2009 van het Europees Parlement en de Raad ( 11 ) van toepassing is, over een bestuurdersattest in de zin van die verordening voorlegt.
Op basis van door de lidstaten verstrekte gegevens ziet de Commissie nauwlettend toe op de toepassing van dit lid. De Commissie doet iedere twee jaar verslag van haar bevindingen aan het Europees Parlement en de Raad en gaat met name na of de tijdelijke bestuurderskaarten negatieve effecten hebben op de arbeidsmarkt en of de tijdelijke kaarten gewoonlijk worden uitgegeven aan genoemde bestuurders bij meer dan één gelegenheid. De Commissie kan een passend wetgevingsvoorstel maken om dit lid te herzien.
5.
De bevoegde autoriteiten van de lidstaat van afgifte nemen passende maatregelen om zich ervan te vergewissen dat een aanvrager niet reeds houder is van een geldige bestuurderskaart en personaliseren de bestuurderskaart en zorgen ervoor dat de gegevens zichtbaar en nauwkeurig zijn.
6.
De bestuurderskaart is ten hoogste vijf jaar geldig.
7.
Een geldige bestuurderskaart wordt uitsluitend ingetrokken of geschorst als de bevoegde autoriteiten van een lidstaat vaststellen dat de kaart is vervalst of de bestuurder een kaart gebruikt waarvan hij niet de houder is, of dat de kaart is verkregen aan de hand van valse verklaringen en/of vervalste documenten. Indien de kaart door een andere lidstaat dan de lidstaat van afgifte wordt geschorst of ingetrokken, zendt de lidstaat die de kaart schorst of intrekt deze met opgave van redenen zo spoedig mogelijk terug naar de autoriteiten van de lidstaat van afgifte. Indien terugzending van de kaart vermoedelijk meer dan twee weken in beslag neemt, deelt de lidstaat die de kaart schorst of intrekt de lidstaat van afgifte binnen die termijn de redenen voor de schorsing of de intrekking mee.
▼M1
7 bis.
```

### eu-tachograph-regulation-165-2014 p-37ce49504010cb6081c1cbc4 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0002)

```text
De bevoegde autoriteiten van de lidstaat van afgifte kunnen een bestuurder ertoe verplichten de bestuurderskaart door een nieuwe te vervangen indien dit noodzakelijk is om aan de toepasselijke technische specificaties te voldoen.
▼B
8.
De lidstaten nemen alle nodige maatregelen om te voorkomen dat bestuurderskaarten worden vervalst.
9.
Dit artikel staat er niet aan in de weg dat een lidstaat een bestuurderskaart afgeeft aan een bestuurder die zijn gewone verblijfplaats heeft in een deel van het grondgebied van die lidstaat waar het Verdrag betreffende de Europese Unie en het Verdrag betreffende de werking van de Europese Unie niet van toepassing zijn, op voorwaarde dat desbetreffende bepalingen van deze verordening in dergelijke gevallen worden toegepast.
```

### eu-tachograph-regulation-165-2014 p-8d39a9e7e6dbd788df7ba00c (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0008, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0013)

```text
Artikel 28
Vernieuwing van de bestuurderskaart
1.
De bestuurder die zijn bestuurderskaart wenst te vernieuwen richt daartoe een verzoek aan de bevoegde autoriteiten van de lidstaat waar hij zijn gewone verblijfplaats heeft, uiterlijk 15 werkdagen vóór de datum waarop de kaart verstrijkt.
2.
Ingeval van vernieuwingen, de autoriteiten van de lidstaat waar de bestuurder zijn gewone verblijfplaats heeft, verschillen van de autoriteiten die de bestaande kaart hebben afgegeven, en wanneer de autoriteiten van de lidstaat wordt verzocht een door andere autoriteiten afgegeven kaart te vernieuwen, brengen zij de autoriteiten die de bestaande kaart hebben afgegeven op de hoogte van de redenen voor vernieuwing.
3.
Bij verzoek om vernieuwing van een bijna verlopen kaart verstrekt de bevoegde autoriteit vóór de vervaldatum een nieuwe kaart, op voorwaarde dat het verzoek haar binnen de in lid 1 gestelde termijn is toegezonden.
```

### eu-tachograph-regulation-165-2014 p-0af81d151156b3b8cc50725d (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0008, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0013)

```text
Artikel 29
Gestolen, verloren of defecte bestuurderskaart
1.
De autoriteit die de kaart afgeeft, houdt een register bij waarin afgegeven, gestolen, verloren en defecte kaarten worden opgetekend, gedurende ten minste de geldigheidstermijn van de kaarten.
2.
Beschadigde of defecte bestuurderskaarten worden door de bestuurder teruggezonden naar de bevoegde autoriteit van de lidstaat waar hij zijn gewone verblijfplaats heeft. Van diefstal van de kaart wordt aangifte gedaan bij de bevoegde autoriteiten van het land waar de diefstal heeft plaatsgevonden.
3.
Van elk verlies van de bestuurderskaart wordt formeel aangifte gedaan bij de bevoegde autoriteiten van de lidstaat van afgifte, en bij die van de lidstaat waar de bestuurder zijn gewone verblijfplaats heeft, als het verschillende lidstaten betreft.
4.
Bij beschadiging, defect, verlies of diefstal van de bestuurderskaart verzoekt de bestuurder de bevoegde autoriteiten van de lidstaat van zijn gewone verblijfplaats binnen zeven kalenderdagen om vervanging van de kaart. Door die autoriteiten wordt binnen acht werkdagen na ontvangst van het gemotiveerde verzoek een vervangende kaart verstrekt.
5.
Onder de in lid 4 genoemde omstandigheden kan de bestuurder gedurende ten hoogste 15 kalenderdagen, of gedurende een langere termijn als dit noodzakelijk is om het voertuig naar het bedrijf terug te rijden, zonder kaart blijven rijden, mits de bestuurder kan aantonen dat hij binnen die termijn de kaart niet kan overleggen of gebruiken.
```

### eu-tachograph-regulation-165-2014 p-9f04403be525c3644a10137e (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0008)

```text
Artikel 30
Wederzijdse erkenning en omwisseling van bestuurderskaarten
1.
De door de lidstaten afgegeven bestuurderskaarten worden onderling erkend.
2.
Ingeval de houder van een door een lidstaat afgegeven geldige bestuurderskaart zijn gewone verblijfplaats in een andere lidstaat vestigt, kan hij verzoeken zijn kaart om te wisselen tegen een gelijkwaardige bestuurderskaart. De lidstaat die de kaart omwisselt, heeft tot taak na te gaan of de ter omwisseling aangeboden kaart nog geldig is.
3.
De lidstaat die de kaart omwisselt, zendt de oude kaart met opgave van redenen terug aan de autoriteiten van de lidstaat die de kaart hebben afgegeven.
4.
Wanneer een lidstaat de bestuurderskaart vervangt of omwisselt, wordt die vervanging of omwisseling, en elke latere vervanging of omwisseling geregistreerd in die lidstaat waar de bestuurderskaart voor het eerst is vervangen of omgewisseld.
```

### eu-tachograph-regulation-165-2014 p-9d59b55bd15f713238df5fbe (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0013)

```text
Artikel 27
Gebruik van bestuurderskaarten
1.
De bestuurderskaart is persoonlijk.
2.
Een bestuurder mag niet meer dan één geldige bestuurderskaart bezitten en mag uitsluitend zijn eigen gepersonaliseerde bestuurderskaart gebruiken. Hij mag geen defecte of verlopen kaart gebruiken.
```

### eu-tachograph-regulation-165-2014 p-ca2b0c2de7b28806bce44ce4 (context by lk-f9011f22-d116-4de8-b33a-c13dc73441b2)

```text
—
tegenstrijdige bewegingsgegevens,
—
rijden zonder geldige kaart,
—
invoeren van kaart tijdens het rijden,
—
tijdafstellingsgegevens,
—
ijkgegevens, daaronder begrepen de gegevens van de jongste twee ijkingen,
—
kenteken,
—
de door de tachograaf geregistreerde snelheid,
▼M1
—
overschrijding van de maximale rijtijd.
▼B
5.
De uitgewisselde gegevens worden uitsluitend gebruikt om te verifiëren of deze verordening is nageleefd. Zij worden niet doorgezonden aan andere entiteiten dan de instanties die de rij- en rusttijden controleren en rechterlijke instanties in het kader van een lopende gerechtelijke procedure.
```

### eu-tachograph-regulation-165-2014 p-239834d85500a9b5e18005e3 (cited by lk-f9011f22-d116-4de8-b33a-c13dc73441b2)

```text
6.
De controleautoriteiten mogen de gegevens enkel bewaren voor de duur van de wegcontrole en dienen deze ten laatste drie uur nadat ze zijn medegedeeld te wissen, tenzij de gegevens wijzen op mogelijke manipulatie of misbruik van de tachograaf. Indien bij de wegcontrole die volgt de manipulatie of het misbruik niet wordt bevestigd, worden de gegevens gewist.
7.
Vervoersondernemingen die voertuigen gebruiken, moeten de bestuurders ervan in kennis stellen dat communicatie op afstand voor vroegtijdige detectie van vermoedelijke manipulatie of vermoedelijk misbruik van tachografen mogelijk is.
8.
In geen geval zal communicatie over vroegtijdige detectie op afstand van het in dit artikel beschreven type leiden tot automatische boeten of sancties voor de bestuurder of de vervoersonderneming. De bevoegde controleautoriteit kan, op basis van de uitgewisselde gegevens, beslissen het voertuig en de tachograaf te controleren. Het resultaat van de communicatie op afstand mag de controleautoriteiten er niet van weerhouden willekeurige controles langs de weg uit te voeren, gebaseerd op het in artikel 9 van Richtlijn 2006/22/EG geïntroduceerde risicoclassificatiesysteem.
```

### eu-tachograph-regulation-165-2014 p-1bdee9ecbb511e02af69bfd2 (context by lk-f9011f22-d116-4de8-b33a-c13dc73441b2)

```text
Artikel 10
Interface met intelligente vervoerssystemen
Tachografen van voertuigen die voor het eerst worden geregistreerd 36 maanden na de inwerkingtreding van de gedetailleerde bepalingen, bedoeld in artikel 11, mogen worden uitgerust met een gestandaardiseerde interface die gebruik in operationele modus van de door de tachograaf geregistreerde of verstrekte gegevens door een extern apparaat mogelijk maakt, mits aan de volgende voorwaarden is voldaan:
a)
de interface doet geen afbreuk aan de authenticiteit en de integriteit van de gegevens van de tachograaf;
b)
de interface voldoet aan de gedetailleerde bepalingen in artikel 11;
c)
het externe apparaat dat is aangesloten op de interface krijgt alleen toegang tot de persoonsgegevens, inclusief positioneringsgegevens, na verifieerbare toestemming van de bestuurder op wie de gegevens betrekking hebben.
▼M1
Tachografen van voertuigen die voor het eerst in een lidstaat worden ingeschreven meer dan twee jaar na de inwerkingtreding van de in artikel 11, tweede alinea, bedoelde gedetailleerde bepalingen, worden uitgerust met de in lid 1 bedoelde interface.
▼B
```

### eu-tachograph-regulation-165-2014 p-ee7f2c6c4a41ff368f9c2f45 (context by lk-f9011f22-d116-4de8-b33a-c13dc73441b3)

```text
Artikel 23
Inspectie van tachografen
1.
Tachografen worden regelmatig door een erkende werkplaats geïnspecteerd. Ten minste om de twee jaar wordt een routine-inspectie uitgevoerd.
2.
De inspecties als bedoeld in lid 1 omvatten minstens het volgende:
—
of de tachograaf correct is geïnstalleerd en geschikt is voor het voertuig;
—
of de tachograaf correct werkt;
—
of de tachograaf het typegoedkeuringsmerk draagt;
—
of er een installatieplaatje aanwezig is;
—
of alle verzegelingen intact en effectief zijn;
—
of er manipulatieapparaten aan de tachograaf zijn bevestigd en of er sporen zijn van het gebruik van dergelijke apparaten;
—
de bandenmaat en de effectieve omtrek van de banden.
```

### eu-tachograph-regulation-165-2014 p-4b98d25b4a6a092ebf6d8ce8 (cited by lk-f9011f22-d116-4de8-b33a-c13dc73441b3)

```text
3.
De werkplaats stelt een inspectierapport op ingeval onregelmatigheden in de werking van de tachograaf moesten worden verholpen, onafhankelijk of dit plaatsvond als gevolg van een periodieke inspectie of van een inspectie op specifiek verzoek van de bevoegde nationale autoriteit. Zij houden een lijst van alle inspectierapporten bij.
4.
Inspectierapporten worden minstens twee jaar nadat ze zijn opgesteld, bewaard. De lidstaten besluiten of tijdens die periode inspectierapporten moeten worden bewaard of aan de bevoegde autoriteit worden gestuurd. In het eerste geval worden de rapporten van de gedurende de bewaartermijn uitgevoerde inspecties en ijkingen op verzoek ter inzage gegeven aan de bevoegde instantie.
```

### eu-tachograph-regulation-165-2014 p-794a0325051288fede525700 (context by lk-f9011f22-d116-4de8-b33a-c13dc73441b3)

```text
Artikel 24
Erkenning van installateurs, werkplaatsen en voertuigfabrikanten
1.
Installateurs, werkplaatsen en voertuigfabrikanten die tachografen installeren, controleren, inspecteren en repareren, worden door de lidstaten erkend, regelmatig gecontroleerd, en gecertificeerd.
2.
Om de bevoegdheid en betrouwbaarheid van de installateurs, werkplaatsen en voertuigfabrikanten te waarborgen, bepalen en publiceren de lidstaten een aantal duidelijke nationale procedures en zorgen zij ervoor dat aan de volgende minimumcriteria wordt voldaan:
a)
het personeel is goed opgeleid;
b)
de apparatuur om de testen en taken uit te voeren is beschikbaar;
c)
de installateurs, werkplaatsen en voertuigfabrikanten hebben een goede reputatie.
3.
Erkende installateurs of werkplaatsen worden als volgt aan een audit onderworpen:
a)
Ten minste om de twee jaar worden de procedures die de erkende installateurs of werkplaatsen toepassen om met de tachografen om te gaan, aan een audit onderworpen. De audit betreft voornamelijk de genomen beveiligingsmaatregelen en het gebruik van de werkplaatskaarten. Voor de uitvoering van de audit is een bezoek ter plaatse niet vereist.
b)
Erkende installateurs en werkplaatsen worden voorts onderworpen aan onaangekondigde technische audits, met het oog op controle van de ijkingen, inspecties en installaties. Die controles vinden jaarlijks in ten minste 10 % van de erkende installateurs en werkplaatsen plaats.
4.
De lidstaten en hun bevoegde autoriteiten nemen passende maatregelen om belangenconflicten tussen installateurs of werkplaatsen en vervoersondernemingen te voorkomen. In het bijzonder, wanneer sprake is van ernstig risico op belangenconflict, worden aanvullende specifieke maatregelen genomen om ervoor te zorgen dat de installateur of de werkplaats aan de bepalingen van deze verordening voldoet.
```

