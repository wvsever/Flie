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
  "seconds": 8.9,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.4,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 }
]
```

## lk-52d7f63b-13ac-49e2-b1e4-8cf053a90006

- inputSha256: `105827c8a2219906a35ca4815294dd143465b583af6a25c024d017d376e29b3d`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context), eu-tachograph-regulation-165-2014/p-294cc9dde5960e177f8ab085 (cited), eu-tachograph-regulation-165-2014/p-5370006b89063032d3dc151c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-52d7f63b-13ac-49e2-b1e4-8cf053a90006","kind":"obligation","title":"Analogue tachograph mandatory visual indicators","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-294cc9dde5960e177f8ab085","quote":"de afgelegde afstand (totaalteller),"},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-294cc9dde5960e177f8ab085","quote":"de snelheid (snelheidsmeter),"},{"id":"e3","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-294cc9dde5960e177f8ab085","quote":"de tijd (uurwerk)."}],"actor":{"text":"Analogue tachograph equipment designer","evidenceIds":["e1","e2","e3"]},"action":{"text":"Provide visual indicators for distance travelled, speed and time.","evidenceIds":["e1","e2","e3"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, applicable equipment, vehicle scope, transitional provisions, national procedures and referenced sections. Technical equipment and authority duties are not automatically fleet-operator obligations.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-52d7f63b-13ac-49e2-b1e4-8cf053a90007

- inputSha256: `08bb9173b6fd4bc9a4494d5072fec4c4ce1d37f5381300efd20d604a18f7e907`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-294cc9dde5960e177f8ab085 (context), eu-tachograph-regulation-165-2014/p-5370006b89063032d3dc151c (cited), eu-tachograph-regulation-165-2014/p-3f4fc145e5a4d6808a09f5ed (context)

```json
{"schemaVersion":"1.1.0","id":"lk-52d7f63b-13ac-49e2-b1e4-8cf053a90007","kind":"obligation","title":"Optional analogue tachograph equipment noninterference","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-5370006b89063032d3dc151c","quote":"2. Indien in het apparaat andere inrichtingen dan die in punt 1 aanwezig zijn, mogen deze de juiste werking der verplichte inrichtingen niet schaden en het aflezen daarvan niet bemoeilijken."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-5370006b89063032d3dc151c","quote":"Wanneer het apparaat ter goedkeuring wordt aangeboden, dienen deze eventuele andere inrichtingen te zijn aangebracht."}],"actor":{"text":"Analogue tachograph equipment designer","evidenceIds":["e1","e2"]},"action":{"text":"Ensure optional equipment does not impair operation or readability of mandatory instruments; install optional equipment when submitting the device for approval.","evidenceIds":["e1","e2"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, applicable equipment, vehicle scope, transitional provisions, national procedures and referenced sections. Technical equipment and authority duties are not automatically fleet-operator obligations.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-52d7f63b-13ac-49e2-b1e4-8cf053a90009

- inputSha256: `601dd3644d40b88b6ce85ef14ced242864cb45f4bfd46fe4b8d54d4373b98373`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-249f004f92c56e3f3503cf34 (context), eu-tachograph-regulation-165-2014/p-b26c64a474dab8838f07de7d (cited), eu-tachograph-regulation-165-2014/p-ccee1979471a010b08fd3667 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-52d7f63b-13ac-49e2-b1e4-8cf053a90009","kind":"threshold","title":"Analogue tachograph pre-installation bench error limits","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b26c64a474dab8838f07de7d","quote":"1. Op de proefbank voor de installatie"},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b26c64a474dab8838f07de7d","quote":"1 % meer of minder van de werkelijke afstand die ten minste 1 km moet bedragen;"},{"id":"e3","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b26c64a474dab8838f07de7d","quote":"3 km/h of minder ten opzichte van de werkelijke snelheid;"},{"id":"e4","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b26c64a474dab8838f07de7d","quote":"± 2 minuten per dag, met een maximum van 10 minuten per zeven dagen indien de looptijd van het uurwerk na opwinden niet minder bedraagt dan deze periode."}],"actor":{"text":"Analogue tachograph verification operator","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"On the test bench before installation, distance error is at most 1% of actual distance of at least 1 km; speed error is at most 3 km/h; clock error is at most 2 minutes per day with the stated seven-day maximum condition.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, applicable equipment, vehicle scope, transitional provisions, national procedures and referenced sections. Technical equipment and authority duties are not automatically fleet-operator obligations.","Read temperature and testing conditions in Annex I III(f)(4)-(5).","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000f

- inputSha256: `1222669d27d3b387beca76ec6b9193528505c127b4f462d38e6cdc6e4073ab8d`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-45522c1f0b3bde9c5fcead37 (context), eu-tachograph-regulation-165-2014/p-90dd84d4cc11028c794cfc7b (cited), eu-tachograph-regulation-165-2014/p-c28070a60165f2185fac6272 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000f","kind":"obligation","title":"Digital tachograph approval certificate issuance","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-90dd84d4cc11028c794cfc7b","quote":"Een lidstaat die de goedkeuring heeft afgegeven, verleent de aanvrager een goedkeuringscertificaat volgens onderstaand model. Voor de mededeling aan de overige lidstaten van afgegeven goedkeuringen of eventuele intrekkingen gebruikt elke lidstaat kopieën van dat certificaat."}],"actor":{"text":"Approving Member State","evidenceIds":["e1"]},"action":{"text":"Issue a digital tachograph approval certificate to the applicant using the Annex II model and use copies of that certificate to notify other Member States of grants or withdrawals.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, applicable equipment, vehicle scope, transitional provisions, national procedures and referenced sections. Technical equipment and authority duties are not automatically fleet-operator obligations.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890001

- inputSha256: `cda0a3a842e4e9f7efa7f55780d5d063891f6f9390ff617a7558e5e5b89e5ac8`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-167903e1d69a36a3181d4aac (context), eu-tachograph-regulation-165-2014/p-49e61812548c0d5b686a8832 (cited), eu-tachograph-regulation-165-2014/p-86c9fb5414a30ab39e7ff152 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890001","kind":"obligation","title":"Minimise delay during tachograph data downloads","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-49e61812548c0d5b686a8832","quote":"Het downloaden van gegevens moet gebeuren met minimale vertraging voor vervoersondernemingen of bestuurders."}],"actor":{"text":"Tachograph data download procedure","evidenceIds":["e1"]},"action":{"text":"Download data with minimal delay for transport undertakings or drivers.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Equipment/manufacturer/authority duties are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890002

- inputSha256: `dc00bb7b06d0668144a1040d36ca83428f5a8dbf2555bdeb84764a30ffaadc33`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-167903e1d69a36a3181d4aac (context), eu-tachograph-regulation-165-2014/p-49e61812548c0d5b686a8832 (cited), eu-tachograph-regulation-165-2014/p-86c9fb5414a30ab39e7ff152 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890002","kind":"obligation","title":"Open tachograph data transmission protocols","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-49e61812548c0d5b686a8832","quote":"Door de tachograaf vastgelegde gegevens die draadloos of elektronisch in of uit de tachograaf kunnen worden doorgegeven, hebben de vorm van openbaar beschikbare protocollen zoals omschreven in open normen."}],"actor":{"text":"Tachograph equipment and protocol designers","evidenceIds":["e1"]},"action":{"text":"Use publicly available protocols as specified in open standards for tachograph-recorded data transferable wirelessly or electronically into or out of the tachograph.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Equipment/manufacturer/authority duties are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890003

- inputSha256: `96388e6c0d3ea7406dbbcf44e104fb318d305e7f96c8a1a071772d40aa67e06f`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-30f12b0b1af3e777525c8464 (context), eu-tachograph-regulation-165-2014/p-39bd6166a100db00c25fe823 (cited), eu-tachograph-regulation-165-2014/p-52564da67d5d14c6b05fa5e6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890003","kind":"obligation","title":"Digital tachograph driver warnings","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-39bd6166a100db00c25fe823","quote":"Wanneer de digitale tachografen een voorval en/of fout detecteren, en voorafgaand aan en op het tijdstip van overschrijding van de maximaal toegestane rijtijdperiode, wordt de bestuurder gewaarschuwd zodat hij de toepasselijke wetgeving beter kan naleven."}],"actor":{"text":"Digital tachograph equipment","evidenceIds":["e1"]},"action":{"text":"Warn the driver on detecting events or faults and before and when exceeding the maximum permitted driving period.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Equipment/manufacturer/authority duties are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f89000c

- inputSha256: `a30e879c2ff3213a5236b94240171def99ba07aaeddcea7396dff0279b09d0db`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-4b98d25b4a6a092ebf6d8ce8 (context), eu-tachograph-regulation-165-2014/p-794a0325051288fede525700 (cited), eu-tachograph-regulation-165-2014/p-0ea0fb9729258b33f787ddd2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f89000c","kind":"deadline","title":"Approved tachograph workshop procedural audits","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-794a0325051288fede525700","quote":"Ten minste om de twee jaar worden de procedures die de erkende installateurs of werkplaatsen toepassen om met de tachografen om te gaan, aan een audit onderworpen. De audit betreft voornamelijk de genomen beveiligingsmaatregelen en het gebruik van de werkplaatskaarten. Voor de uitvoering van de audit is een bezoek ter plaatse niet vereist."}],"actor":{"text":"Approved tachograph installers and workshops","evidenceIds":["e1"]},"action":{"text":"Undergo a procedural audit at least every two years, mainly covering security measures and workshop cards; an on-site visit is not mandatory.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Equipment/manufacturer/authority duties are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6a1eae84-117c-4aeb-a773-3d507bf5000d

- inputSha256: `1d8b410384a065d16682f2b434b45c4d8d54e66609d7d49f82d8875359a54dcf`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-3f4fc145e5a4d6808a09f5ed (context), eu-tachograph-regulation-165-2014/p-c5fff6a4ec557434e0bd7d15 (cited), eu-tachograph-regulation-165-2014/p-249f004f92c56e3f3503cf34 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6a1eae84-117c-4aeb-a773-3d507bf5000d","kind":"obligation","title":"Automatic recording of analogue tachograph housing openings","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-c5fff6a4ec557434e0bd7d15","quote":"1. De kast die het registratieblad of de registratiebladen en het bedieningsorgaan van de bijstelinrichting bevat, moet van een slot zijn voorzien."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-c5fff6a4ec557434e0bd7d15","quote":"2. Ieder openen van de kast die het registratieblad of de registratiebladen en het bedieningsorgaan van de bijstelinrichting bevat, moet automatisch op het registratieblad of de bladen worden aangegeven."}],"actor":{"text":"Analogue tachograph manufacturer","evidenceIds":["e1","e2"]},"action":{"text":"Provide a lock for the housing containing the sheets and adjustment control and automatically indicate each opening on the sheet or sheets.","evidenceIds":["e1","e2"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Analogue equipment technical specifications, not general digital tachograph or fleet-operation duties. Verify applicable equipment generation, vehicle scope, transitional provisions, referenced sections and authentic amendments.","Research only; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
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

### eu-tachograph-regulation-165-2014 p-6aabadef603f58ecdcb8b14c (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90006)

```text
de afstand, afgelegd door het voertuig,
2.
de snelheid van het voertuig,
3.
de rijtijd,
4.
de overige werktijden en perioden van beschikbaarheid van de bestuurder(s),
5.
de arbeidsonderbrekingen en dagelijkse rusttijden,
6.
het openen van de kast die het registratieblad bevat,
7.
voor elektronische controleapparaten, zijnde apparaten die functioneren via signalen die vanaf de afstands- en snelheidsopnemer elektronisch worden overgebracht, elke onderbreking van meer dan 100 milliseconden in de stroomvoorziening van een controleapparaat (verlichting uitgezonderd) en in de stroomvoorziening van de afstands- en snelheidsopnemer, en elke onderbreking van de signaalverbinding naar de afstands- en snelheidsopnemer.
Bij voertuigen die worden gebruikt door twee bestuurders, moeten de onder 3, 4 en 5 van de eerste alinea genoemde gegevens voor twee bestuurders gelijktijdig en onderscheidbaar op twee aparte registratiebladen door het apparaat kunnen worden geregistreerd.
III. CONSTRUCTIE-EISEN VAN HET CONTROLEAPPARAAT
a) Algemeen
1. De volgende inrichtingen zijn voor het controleapparaat voorgeschreven:
1.1.
Afleesinstrumenten die het volgende aangeven:
—
```

### eu-tachograph-regulation-165-2014 p-294cc9dde5960e177f8ab085 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90006, lk-52d7f63b-13ac-49e2-b1e4-8cf053a90007)

```text
de afgelegde afstand (totaalteller),
—
de snelheid (snelheidsmeter),
—
de tijd (uurwerk).
1.2.
Registreerinrichtingen, te weten:
—
een registreerorgaan voor de afgelegde afstand,
—
een registreerorgaan voor de snelheid,
—
een of meer registreerorganen voor de tijd, die voldoen aan de in punt c), 4, gestelde eisen.
1.3.
Een merkorgaan dat afzonderlijk op het registratieblad aangeeft:
—
ieder openen van de kast die het registratieblad bevat;
—
voor de in deel II, eerste paragraaf, punt 7, bedoelde elektronische controleapparaten: elke onderbreking van meer dan 100 milliseconden van de stroomvoorziening van het controleapparaat (verlichting uitgezonderd), uiterlijk bij het opnieuw inschakelen van de stroomvoorziening;
—
```

### eu-tachograph-regulation-165-2014 p-5370006b89063032d3dc151c (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90006, lk-52d7f63b-13ac-49e2-b1e4-8cf053a90007)

```text
voor de in deel II, eerste paragraaf, punt 7, bedoelde elektronische controleapparaten: elke onderbreking van meer dan 100 milliseconden van de stroomvoorziening van de afstands- en snelheidsopnemer en elke onderbreking van de signaalverbinding naar de afstands- en snelheidsopnemer.
2. Indien in het apparaat andere inrichtingen dan die in punt 1 aanwezig zijn, mogen deze de juiste werking der verplichte inrichtingen niet schaden en het aflezen daarvan niet bemoeilijken.
Wanneer het apparaat ter goedkeuring wordt aangeboden, dienen deze eventuele andere inrichtingen te zijn aangebracht.
3. Materialen
3.1. Alle samenstellende delen van het controleapparaat moeten zijn uitgevoerd in materiaal van voldoende stabiliteit en mechanische sterkte en met onveranderlijke elektrische en magnetische eigenschappen.
3.2. Elke wijziging van een samenstellend deel van het apparaat of in de aard van het materiaal dat voor de vervaardiging ervan is gebruikt, moet vóór het gebruik worden goedgekeurd door de autoriteit die het apparaat heeft goedgekeurd.
4. Meting van de afgelegde afstand
De afgelegde afstanden kunnen worden opgeteld en geregistreerd:
—
hetzij bij vooruitrijden en achteruitrijden,
—
hetzij uitsluitend bij vooruitrijden.
Het eventueel registreren der achteruitrijmanoeuvres mag beslist geen invloed uitoefenen op de duidelijkheid en de nauwkeurigheid der overige registraties.
5. Meting van de snelheid
5.1. Het meetbereik van de snelheidsmeter is vastgelegd in het typegoedkeuringscertificaat.
5.2. De eigen frequentie en de demping van het meetinstrument moeten zodanig zijn dat de aanwijs- en registreerinrichtingen van de snelheid in het meetbereik, binnen de maximaal toelaatbare fouten, versnellingen kunnen volgen tot 2 m/s2.
6. Tijdmeting (uurwerk)
6.1. Het bedieningsorgaan voor de bijstelinrichting voor de klok moet in een kast zitten waarin het registratieblad zit; en elk openen van de kast moet automatisch worden opgetekend op het registratieblad.
6.2. Indien het voortbewegingsmechanisme van het registratieblad door het uurwerk wordt aangedreven, moet de tijd gedurende welke het geheel opgewonden uurwerk juist aanwijst ten minste 10 % langer zijn dan de tijd waarin geregistreerd kan worden op het grootste aantal bladen dat het apparaat kan bevatten.
7. Verlichting en bescherming
```

### eu-tachograph-regulation-165-2014 p-3f4fc145e5a4d6808a09f5ed (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90007, lk-6a1eae84-117c-4aeb-a773-3d507bf5000d)

```text
7.1. De afleesschermen van het apparaat moeten zijn voorzien van een afdoende, niet-verblindende verlichting.
7.2. Alle inwendige delen van het apparaat moeten voor normale gebruiksomstandigheden beschermd zijn tegen vocht en stof. Verder moeten zij door middel van omhulsels die kunnen worden verzegeld, beschermd zijn tegen ingrepen van buitenaf.
b) Afleesinstrumenten
1. Afleesinstrument voor de afgelegde afstand (totaalteller)
1.1. De afleeseenheid van de aanwijsinrichting voor de afgelegde afstand moet 0,1 km zijn. De cijfers die het aantal hectometers aangeven moeten duidelijk kunnen worden onderscheiden van de cijfers die het aantal hele kilometers aangeven.
1.2. De cijfers van de totaalteller moeten duidelijk leesbaar zijn en een zichtbare hoogte van ten minste 4 mm hebben.
1.3. De totaalteller moet kunnen aanwijzen tot ten minste 99 999,9 km.
2. Snelheidsaanduiders (snelheidsmeters)
2.1. Binnen het meetbereik moet de snelheidsschaal gelijkelijk zijn ingedeeld in 1, 2, 5 of 10 km/h. De snelheidswaarde van een onderverdeling (tussenruimte tussen twee achtereenvolgende deelstreepjes) mag niet meer bedragen dan 10 % van de hoogste snelheid die op het eind van de schaal is aangegeven.
2.2. Het aanwijsbereik boven het meetbereik mag niet zijn becijferd.
2.3. De afstand tussen twee achtereenvolgende deelstreepjes overeenkomend met een snelheidsverschil van 10 km/h, mag niet minder bedragen dan 10 mm.
2.4. Op een afleesinstrument met een wijzer mag de afstand tussen de wijzer en de wijzerplaat niet groter zijn dan 3 mm.
3. Tijdsindicator (klok)
De tijdsindicator moet van buiten het apparaat af zichtbaar zijn en moet juist, gemakkelijk en zonder gevaar voor vergissingen kunnen worden afgelezen.
c) Registreerinstrumenten
1. Algemeen
1.1. In ieder apparaat, ongeacht de vorm van het registratieblad (band of schijf), moet een merkteken aanwezig zijn waardoor het registratieblad op de juiste wijze kan worden ingebracht zodat er overeenstemming bestaat tussen de door de klok aangegeven tijd en de tijdsaanduiding op het registratieblad.
1.2. Het mechanisme dat het registratieblad aandrijft, moet zo zijn uitgevoerd dat de aandrijving zonder speling geschiedt en dat het blad vrijelijk kan worden ingebracht en verwijderd.
1.3. Het voortbewegingsorgaan van het registratieblad wordt, indien dit schijfvormig is, aangedreven door het uurwerkmechanisme. In dat geval moet de draaiende beweging van het registratieblad continu en gelijkmatig zijn, met een minimumsnelheid van 7 mm/h, gemeten aan de binnenkant van de ronde strook die de snelheidsregistratiezone begrenst. Bij apparaten van het bandtype waarbij het voortbewegingsorgaan der registratiebladen wordt aangedreven door het uurwerkmechanisme, moet de rechtlijnige voortbewegingssnelheid ten minste 10 mm/h bedragen.
1.4. Het registreren van de afgelegde afstand, de snelheid van het voertuig en het openen van de kast die het (de) blad(en) bevat, dient automatisch te geschieden.
```

### eu-tachograph-regulation-165-2014 p-249f004f92c56e3f3503cf34 (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90009, lk-6a1eae84-117c-4aeb-a773-3d507bf5000d)

```text
1. Op de wijzerplaat van het apparaat moeten onderstaande opschriften voorkomen:
—
in de buurt van het door de totaalteller aangegeven getal, de meeteenheid der afstanden, die door het symbool „km” wordt aangegeven;
—
in de nabijheid van de snelheidsschaal, de aanduiding „km/h”;
—
het meetbereik van de snelheidsmeter, in de vorm „Vmin … km/h, Vmax … km/h”. Deze aanduiding is niet noodzakelijk wanneer zij voorkomt op de opschriftenplaat van het apparaat.
Deze voorschriften zijn evenwel niet van toepassing op controleapparaten die zijn goedgekeurd vóór 10 augustus 1970.
2. Op de opschriftenplaat die met het apparaat één geheel vormt, moeten op het geïnstalleerde apparaat de volgende vermeldingen zichtbaar voorkomen:
—
naam en adres van de fabrikant van het apparaat;
—
fabricagenummer en bouwjaar;
—
goedkeuringsmerk van het type apparaat;
—
de constante van het apparaat in de vorm „k = … omw/km” of „k = … imp/km”;
—
eventueel het snelheidsmeetbereik in de vorm, aangegeven onder 1;
—
```

### eu-tachograph-regulation-165-2014 p-b26c64a474dab8838f07de7d (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90009)

```text
indien de inclinatiehoekgevoeligheid van het instrument tot gevolg kan hebben dat de toegestane toleranties worden overschreden: de toelaatbare standhoek, in de vorm:
waarbij α de hoek is gemeten vanuit de horizontale positie van de naar boven gerichte voorzijde van het apparaat waarop het instrument is afgesteld, terwijl β en γ respectievelijk de toelaatbare grensafwijkingen naar boven en naar beneden ten opzichte van de hoek α vormen.
f) Maximaal toelaatbare fouten (aflees- en registreerinstrumenten)
1. Op de proefbank voor de installatie
a)
afgelegde afstand:
1 % meer of minder van de werkelijke afstand die ten minste 1 km moet bedragen;
b)
snelheid:
3 km/h of minder ten opzichte van de werkelijke snelheid;
c)
tijd:
± 2 minuten per dag, met een maximum van 10 minuten per zeven dagen indien de looptijd van het uurwerk na opwinden niet minder bedraagt dan deze periode.
2. Bij installatie
a)
afgelegde afstand:
2 % meer of minder van de werkelijke afstand die ten minste 1 km moet bedragen;
b)
snelheid:
4 km/h of minder ten opzichte van de werkelijke snelheid;
```

### eu-tachograph-regulation-165-2014 p-ccee1979471a010b08fd3667 (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90009)

```text
c)
tijd:
± 2 minuten per dag, of
± 10 minuten per zeven dagen.
3. In gebruik
a)
afgelegde afstand:
4 % meer of minder van de werkelijke afstand die ten minste 1 km moet bedragen;
b)
snelheid:
6 km/h of minder ten opzichte van de werkelijke snelheid;
c)
tijd:
± 2 minuten per dag, of
± 10 minuten per zeven dagen.
4. De sub 1, 2 en 3 aangegeven maximaal toelaatbare fouten gelden voor temperaturen tussen 0 °C en 40 °C, gemeten in de onmiddellijke nabijheid van het apparaat.
5. De sub 2 en 3 aangegeven maximaal toelaatbare fouten gelden wanneer zij zijn gemeten volgens deel VI.
IV. REGISTRATIEBLADEN
a) Algemeen
1. De registratiebladen moeten van zodanige kwaliteit zijn dat zij de normale werking van het apparaat niet verhinderen en dat de daarop opgetekende registraties onuitwisbaar, duidelijk leesbaar en herkenbaar zijn.
```

### eu-tachograph-regulation-165-2014 p-45522c1f0b3bde9c5fcead37 (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000f)

```text
b)
een goedkeuringsnummer, dat overeenstemt met het nummer op het goedkeuringscertificaat dat is opgesteld voor het model van het controleapparaat of van het registratieblad of van het nummer van een tachograafkaart, en aangebracht in een willekeurige stand in de nabijheid van die rechthoek.
2. Het goedkeuringsmerk wordt op de opschriftenplaat van elk apparaat, op elk registratieblad en op elke tachograafkaart aangebracht. Het moet onuitwisbaar zijn en steeds goed leesbaar blijven.
3. De afmetingen van het hierna weergegeven goedkeuringsmerk worden in millimeters uitgedrukt; deze afmetingen zijn minimumafmetingen. De verhoudingen tussen de afmetingen moeten in acht worden genomen ( 13 )
II. GOEDKEURINGSCERTIFICAAT VOOR ANALOGE TACHOGRAFEN
Een lidstaat die de goedkeuring heeft afgegeven, verleent de aanvrager een goedkeuringsformulier volgens onderstaand model. Voor de mededeling aan de overige lidstaten van afgegeven goedkeuringen of eventuele intrekkingen gebruikt elke lidstaat kopieën van dat certificaat.
GOEDKEURINGSCERTIFICAAT
Naam van de bevoegde instantie …
Kennisgeving inzake ( 14 )
—
goedkeuring van een type controleapparaat
—
intrekking van de goedkeuring van een type controleapparaat
—
goedkeuring van een modelregistratieblad
—
intrekking van de goedkeuring van een modelregistratieblad
…
Goedkeuringsnr. …
1. Fabrieks- of handelsmerk …
```

### eu-tachograph-regulation-165-2014 p-90dd84d4cc11028c794cfc7b (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000f)

```text
2. Benaming van een type of model …
3. Naam van de fabrikant …
4. Adres van de fabrikant …
5. Ter goedkeuring aangeboden op …
6. Getest in …
7. Datum en nummer van de test(en) …
8. Datum van de goedkeuring …
9. Datum van de intrekking der goedkeuring …
10. Types van het controleapparaat of de controleapparaten waarop het blad moet worden gebruikt …
11. Plaats …
12. Datum …
13. Bijgevoegde beschrijvende documenten …
14. Opmerkingen (inclusief de plaats van de verzegelingen indien van toepassing)
…
(Handtekening)
III. GOEDKEURINGSCERTIFICAAT VOOR DIGITALE TACHOGRAFEN
Een lidstaat die de goedkeuring heeft afgegeven, verleent de aanvrager een goedkeuringscertificaat volgens onderstaand model. Voor de mededeling aan de overige lidstaten van afgegeven goedkeuringen of eventuele intrekkingen gebruikt elke lidstaat kopieën van dat certificaat.
GOEDKEURINGSCERTIFICAAT VOOR DIGITALE TACHOGRAFEN
Naam van de bevoegde instantie …
Kennisgeving inzake ( 15 )
```

### eu-tachograph-regulation-165-2014 p-c28070a60165f2185fac6272 (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000f)

```text
□ goedkeuring van:
□ intrekking van goedkeuring van:
□ type controleapparaat
□ onderdeel controleapparaat ( 16 )
□ bestuurderskaart
□ werkplaatskaart
□ bedrijfskaart
□ controleurskaart
…
Goedkeuringsnr …
1. Fabrieksmerk of handelsmerk …
2. Naam van type …
3. Naam van de fabrikant …
4. Adres van de fabrikant …
5. Ter goedkeuring aangeboden op …
6. Laboratori(um)(a) …
7. Datum en nummer van het testverslag …
8. Datum van de goedkeuring …
9. Datum van de intrekking der goedkeuring …
10. Type(s) van het controleapparaat of de controleapparaten waarmee het onderdeel moet worden gebruikt …
```

### eu-tachograph-regulation-165-2014 p-167903e1d69a36a3181d4aac (context by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890001, lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890002)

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

### eu-tachograph-regulation-165-2014 p-49e61812548c0d5b686a8832 (cited by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890001, lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890002)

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

### eu-tachograph-regulation-165-2014 p-86c9fb5414a30ab39e7ff152 (context by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890001, lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890002)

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

### eu-tachograph-regulation-165-2014 p-30f12b0b1af3e777525c8464 (context by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890003)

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

### eu-tachograph-regulation-165-2014 p-39bd6166a100db00c25fe823 (cited by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890003)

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

### eu-tachograph-regulation-165-2014 p-52564da67d5d14c6b05fa5e6 (context by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890003)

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

### eu-tachograph-regulation-165-2014 p-4b98d25b4a6a092ebf6d8ce8 (cited by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f89000c, lk-f9011f22-d116-4de8-b33a-c13dc73441b3)

```text
3.
De werkplaats stelt een inspectierapport op ingeval onregelmatigheden in de werking van de tachograaf moesten worden verholpen, onafhankelijk of dit plaatsvond als gevolg van een periodieke inspectie of van een inspectie op specifiek verzoek van de bevoegde nationale autoriteit. Zij houden een lijst van alle inspectierapporten bij.
4.
Inspectierapporten worden minstens twee jaar nadat ze zijn opgesteld, bewaard. De lidstaten besluiten of tijdens die periode inspectierapporten moeten worden bewaard of aan de bevoegde autoriteit worden gestuurd. In het eerste geval worden de rapporten van de gedurende de bewaartermijn uitgevoerde inspecties en ijkingen op verzoek ter inzage gegeven aan de bevoegde instantie.
```

### eu-tachograph-regulation-165-2014 p-794a0325051288fede525700 (cited by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f89000c, lk-f9011f22-d116-4de8-b33a-c13dc73441b3)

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

### eu-tachograph-regulation-165-2014 p-0ea0fb9729258b33f787ddd2 (context by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f89000c)

```text
▼M2
5.
De bevoegde autoriteiten van de lidstaten publiceren de lijsten van erkende werkplaatsen en de aan hen afgegeven kaarten op een voor het publiek toegankelijke website, en zorgen ervoor dat die lijsten waar nodig worden geactualiseerd.
De Commissie publiceert de lijst van die nationale websites ook op haar website.
▼B
6.
De bevoegde autoriteiten trekken, tijdelijk of definitief, de erkenning in van installateurs, werkplaatsen en voertuigfabrikanten die niet voldoen aan de hun bij deze verordening opgelegde verplichtingen.
```

### eu-tachograph-regulation-165-2014 p-c5fff6a4ec557434e0bd7d15 (cited by lk-6a1eae84-117c-4aeb-a773-3d507bf5000d)

```text
2. Registratie van de afgelegde afstand
2.1. Iedere afgelegde afstand van 1 km moet op het diagram worden weergegeven door een verandering van ten minste 1 mm op de desbetreffende coördinaat.
2.2. Zelfs bij snelheden die dicht bij het maximale meetbereik zijn gelegen, moet het diagram van de afgelegde afstand duidelijk afleesbaar zijn.
3. Registratie van de snelheid
3.1. De registratiestift voor de snelheid moet zich in principe rechtlijnig verplaatsen, loodrecht op de bewegingsinrichting van het registratieblad, ongeacht de vorm daarvan. Evenwel kan een kromlijnige beweging van de stift worden toegelaten op de volgende voorwaarden:
—
het door de stift beschreven tracé staat loodrecht op de gemiddelde omtrek (bij schijfvormige registratiebladen) of op de as van de zone, bestemd voor het registreren van de snelheid (bij bandvormige registratiebladen);
—
de verhouding tussen de kromtestraal van het door de stift beschreven tracé en de breedte van de zone, bestemd voor het registreren van de snelheid, bedraagt niet minder dan 2,4 op 1, ongeacht de vorm van het registratieblad;
—
de onderscheiden lijnen van de tijdschaal moeten door de voor het registreren bestemde zone lopen in een kromme met gelijke straal als het door de stift beschreven tracé. De afstand tussen de lijnen mag ten hoogste overeenkomen met één uur op de tijdschaal.
3.2. Iedere verandering van 10 km/h van de snelheid moet op het diagram worden weergegeven door een verandering van ten minste 1,5 mm op de desbetreffende coördinaat.
4. Registratie van de tijden
4.1. Het controleapparaat dient zodanig te zijn gebouwd dat de rijtijd altijd automatisch wordt geregistreerd en dat door eventuele bediening van een schakelorgaan de overige in artikel 34, lid 5, onder b), punten ii), iii) en iv), van de verordening aangegeven tijdgroepen onderscheidbaar kunnen worden geregistreerd.
4.2. Aan de hand van de kenmerken van de tracés, hun stand ten opzichte van elkaar en eventueel de in artikel 34 van deze verordening genoemde tekens, moet men duidelijk de aard der verschillende tijden kunnen onderkennen. De aard der verschillende tijdgroepen wordt op het diagram weergegeven door verschillende dikten der desbetreffende merkstrepen of door enig ander systeem dat tenminste even doelmatig is ten aanzien van de afleesbaarheid en de interpretatie van het diagram.
4.3. Bij voertuigen die door een uit meer dan één bestuurder bestaande bemanning worden gebruikt, moet de registrering van de onder 4.1 genoemde gegevens op twee afzonderlijke registratiebladen geschieden, waarbij ieder registratieblad voor één bestuurder is bestemd. In dit geval moeten de verschillende registratiebladen of wel door hetzelfde mechanisme, of wel door gesynchroniseerde mechanismen worden voortbewogen.
d) Afsluitingen
1. De kast die het registratieblad of de registratiebladen en het bedieningsorgaan van de bijstelinrichting bevat, moet van een slot zijn voorzien.
2. Ieder openen van de kast die het registratieblad of de registratiebladen en het bedieningsorgaan van de bijstelinrichting bevat, moet automatisch op het registratieblad of de bladen worden aangegeven.
e) Opschriften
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

