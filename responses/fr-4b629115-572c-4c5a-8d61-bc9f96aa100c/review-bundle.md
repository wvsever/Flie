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
  "seconds": 11.3,
  "detail": "run by the remote factory executor at 420d6840b5cee2d2f263b84964037e1c9d5747ca"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.5,
  "detail": "run by the remote factory executor at 420d6840b5cee2d2f263b84964037e1c9d5747ca"
 }
]
```

## lk-38fc2d97-61ae-4a2d-b176-3e027b4c000b

- inputSha256: `dc47b3e059310c6eea2749b046f29461bfe838530723674dd9db12353292ffa6`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-e46574446a7f172b37a4fbf5 (context), eu-regulation-2017-1151/p-7fd06f37d0c512a2598be551 (cited), eu-regulation-2017-1151/p-ad4d0d636350d943696a64fd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-38fc2d97-61ae-4a2d-b176-3e027b4c000b","kind":"obligation","title":"Calibration gas shelf life and standards","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-7fd06f37d0c512a2598be551","quote":"De bewaartijd van de kalibratie- en ijkgassen moet worden gerespecteerd. Zuivere en gemengde kalibratie- en ijkgassen moeten voldoen aan de specificaties van bijlage B5 bij VN-Reglement nr. 154."}],"actor":{"text":"RDE analyser calibration operator","evidenceIds":["e1"]},"action":{"text":"Respect calibration and span gas shelf life; pure and mixed gases must meet UN Regulation 154 Annex B5 specifications.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE testing and analyser verification, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable equipment and test scope, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-38fc2d97-61ae-4a2d-b176-3e027b4c000c

- inputSha256: `c504a957e2504ac86e1ad8238e52dc085ccddcc51d14fb0bc3ba2fec79ad04d7`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-7fd06f37d0c512a2598be551 (context), eu-regulation-2017-1151/p-ad4d0d636350d943696a64fd (cited), eu-regulation-2017-1151/p-9abec233979a52d9987d9e0f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-38fc2d97-61ae-4a2d-b176-3e027b4c000c","kind":"obligation","title":"PN analyser operating parameters","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-ad4d0d636350d943696a64fd","quote":"De PN-analysator mag alleen binnen de door de fabrikant opgegeven werkingsparameters worden gebruikt."}],"actor":{"text":"Particle number analyser operator","evidenceIds":["e1"]},"action":{"text":"Use the PN analyser only within the operating parameters specified by its manufacturer.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE testing and analyser verification, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable equipment and test scope, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-38fc2d97-61ae-4a2d-b176-3e027b4c000d

- inputSha256: `c7a919fcf8861f5293cd803986fe7820123af2642008231c68146eff11620ef0`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-7fd06f37d0c512a2598be551 (context), eu-regulation-2017-1151/p-ad4d0d636350d943696a64fd (cited), eu-regulation-2017-1151/p-9abec233979a52d9987d9e0f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-38fc2d97-61ae-4a2d-b176-3e027b4c000d","kind":"threshold","title":"Undiluted particle sampling line conditions","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-ad4d0d636350d943696a64fd","quote":"Indien deeltjes niet in de uitlaatpijp worden verdund, wordt de bemonsteringsleiding, zoals vermeld in punt 3.5 van aanhangsel 4, verwarmd tot een minimumtemperatuur van 373 K (100 °C) tot het eerste verdunningspunt van de PN-analysator of de deeltjesdetector van de analysator. De retentietijd in de bemonsteringsleiding moet minder dan 3 s bedragen."}],"actor":{"text":"Particle number analyser operator when particles are not diluted in the exhaust pipe","evidenceIds":["e1"]},"action":{"text":"Heat the sampling line to at least 373 K (100 °C) up to the first dilution point or detector; residence time in the sampling line must be below three seconds.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE testing and analyser verification, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable equipment and test scope, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-8b5a471d-6cf2-4e09-a2db-714e9fc30001

- inputSha256: `599bd442037cec235504aa2f8de8d2cf77d1be3ac3253a137651658fdf0b07ce`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-ad4d0d636350d943696a64fd (context), eu-regulation-2017-1151/p-9abec233979a52d9987d9e0f (cited), eu-regulation-2017-1151/p-cf783eca0fc37be9a8ee0521 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b5a471d-6cf2-4e09-a2db-714e9fc30001","kind":"obligation","title":"Particle number analyser malfunction warnings","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-9abec233979a52d9987d9e0f","quote":"De druk-, temperatuur- en andere sensoren houden toezicht op de correcte werking van het instrument tijdens het bedrijf en geven een waarschuwing of melding in geval van een storing."}],"actor":{"text":"PN analyser equipment","evidenceIds":["e1"]},"action":{"text":"Monitor correct operation using pressure, temperature and other sensors, and give a warning or notification upon malfunction.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE measurement and data-evaluation requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicable equipment and test scope, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-8b5a471d-6cf2-4e09-a2db-714e9fc30002

- inputSha256: `e7d7cec60b9be4a9e8e203f25f1e0da09eb5c2b26ca7ed0bee6f0cd2c03bedbb`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-ad4d0d636350d943696a64fd (context), eu-regulation-2017-1151/p-9abec233979a52d9987d9e0f (cited), eu-regulation-2017-1151/p-cf783eca0fc37be9a8ee0521 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b5a471d-6cf2-4e09-a2db-714e9fc30002","kind":"threshold","title":"Particle concentration reporting normalisation","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-9abec233979a52d9987d9e0f","quote":"De rapportage van deeltjesconcentratiemetingen moet worden genormaliseerd tot 273 K en 101,3 kPa. Indien nodig moeten de druk en/of temperatuur bij de inlaat van de detector worden gemeten en gerapporteerd voor de normalisering van de deeltjesconcentratie."}],"actor":{"text":"PN analyser measurement reporting operator","evidenceIds":["e1"]},"action":{"text":"Normalise particle concentration measurements to 273 K and 101.3 kPa; measure and report detector inlet pressure or temperature when needed for normalisation.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE measurement and data-evaluation requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicable equipment and test scope, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-8b5a471d-6cf2-4e09-a2db-714e9fc30003

- inputSha256: `c1e09a266b663acb5cba433640f0f268b46e08226174cc364f19cde3143d8f9e`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-ad4d0d636350d943696a64fd (context), eu-regulation-2017-1151/p-9abec233979a52d9987d9e0f (cited), eu-regulation-2017-1151/p-cf783eca0fc37be9a8ee0521 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b5a471d-6cf2-4e09-a2db-714e9fc30003","kind":"exception","title":"PN calibration equivalence under UN Regulation 154","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-9abec233979a52d9987d9e0f","quote":"PN-systemen die voldoen aan de kalibratievoorschriften van VN-Reglement nr. 154 voldoen automatisch aan de kalibratievoorschriften van dit aanhangsel."}],"actor":{"text":"PN analyser calibration operator","evidenceIds":["e1"]},"action":{"text":"Treat systems meeting the calibration requirements of UN Regulation 154 as meeting the calibration requirements of this appendix.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE measurement and data-evaluation requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicable equipment and test scope, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-8b5a471d-6cf2-4e09-a2db-714e9fc30004

- inputSha256: `f56d853736947ae8d38e7def633621e7408268c27239e100a0ccd5c9bb534512`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-9abec233979a52d9987d9e0f (context), eu-regulation-2017-1151/p-cf783eca0fc37be9a8ee0521 (cited), eu-regulation-2017-1151/p-183fbd5d4551f51a4347a54c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b5a471d-6cf2-4e09-a2db-714e9fc30004","kind":"threshold","title":"PN calibration agreement with reference instrument","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-cf783eca0fc37be9a8ee0521","quote":"Daarnaast mag de PN-analysator op alle gecontroleerde punten (behalve het nulpunt) met niet meer dan 15 % van de gemiddelde waarden voor die punten verschillen ten opzichte van het referentie-instrument. Er moeten ten minste 5 gelijkmatig verdeelde punten (plus het nulpunt) worden gecontroleerd."}],"actor":{"text":"PN analyser calibration operator","evidenceIds":["e1"]},"action":{"text":"At all verified nonzero points limit deviation from the reference instrument to 15% of the mean values for those points; verify at least five equally spaced points plus zero.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE measurement and data-evaluation requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicable equipment and test scope, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-8b5a471d-6cf2-4e09-a2db-714e9fc30005

- inputSha256: `d6931cd0f9da93838c061578395b96e55014cfd2c44818acad7506826572fdbe`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-9abec233979a52d9987d9e0f (context), eu-regulation-2017-1151/p-cf783eca0fc37be9a8ee0521 (cited), eu-regulation-2017-1151/p-183fbd5d4551f51a4347a54c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b5a471d-6cf2-4e09-a2db-714e9fc30005","kind":"exception","title":"Separate calibration of PN analyser components","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-cf783eca0fc37be9a8ee0521","quote":"Indien de PN-analysator in delen wordt gekalibreerd mag de lineariteit alleen voor de PN-detector worden gecontroleerd, maar de doelmatigheden van de overige onderdelen en de bemonsteringsleiding moeten bij het berekenen van de helling in beschouwing worden genomen."}],"actor":{"text":"PN analyser calibration operator","evidenceIds":["e1"]},"action":{"text":"When calibrating the analyser in parts, linearity may be checked for the detector alone, but other component and sampling-line efficiencies must be included in the slope calculation.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE measurement and data-evaluation requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicable equipment and test scope, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-8b5a471d-6cf2-4e09-a2db-714e9fc30006

- inputSha256: `3bc64adab5df2e17fe9b128c50c4b9d0f6cc9fad6432785949d52918924cef1b`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-cf783eca0fc37be9a8ee0521 (context), eu-regulation-2017-1151/p-183fbd5d4551f51a4347a54c (cited), eu-regulation-2017-1151/p-fecc66f6415b6a0d6da11f8e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b5a471d-6cf2-4e09-a2db-714e9fc30006","kind":"obligation","title":"Exhaust mass flow meter performance conformity","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-183fbd5d4551f51a4347a54c","quote":"Elke afzonderlijke uitlaatgasmassadebietmeter moet voldoen aan de lineariteitsvoorschriften in punt 3. Bovendien moet de fabrikant van elk type uitlaatgasmassadebietmeter aantonen dat het aan de specificaties van de punten 7.2.3 tot en met 7.2.9 voldoet."}],"actor":{"text":"Exhaust mass flow meter manufacturer","evidenceIds":["e1"]},"action":{"text":"Ensure each meter meets point 3 linearity requirements and demonstrate conformity of each meter type with points 7.2.3 through 7.2.9.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE measurement and data-evaluation requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicable equipment and test scope, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-8b5a471d-6cf2-4e09-a2db-714e9fc30007

- inputSha256: `45ba55f3f3a2dcbcda86072d599a57a8fd83090391a209b103cabf082ec0bab0`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-cf783eca0fc37be9a8ee0521 (context), eu-regulation-2017-1151/p-183fbd5d4551f51a4347a54c (cited), eu-regulation-2017-1151/p-fecc66f6415b6a0d6da11f8e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b5a471d-6cf2-4e09-a2db-714e9fc30007","kind":"deadline","title":"Exhaust mass flow meter conformity verification interval","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-183fbd5d4551f51a4347a54c","quote":"De conformiteit van de uitlaatgasmassadebietmeters van de punten 7.2.3 tot en met 7.2.9 moet maximaal een jaar vóór de eigenlijke test worden geverifieerd."}],"actor":{"text":"RDE instrument verification operator","evidenceIds":["e1"]},"action":{"text":"Verify conformity of the exhaust mass flow meters under points 7.2.3 to 7.2.9 no more than one year before the actual test.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE measurement and data-evaluation requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicable equipment and test scope, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-regulation-2017-1151 p-e46574446a7f172b37a4fbf5 (context by lk-38fc2d97-61ae-4a2d-b176-3e027b4c000b)

```text
ii)
Op de analysator moet een nulkalibratie en een ijkkalibratie op de tijdens de emissietests te verwachten concentratiewaarden worden verricht.
iii)
Er moet een NO2-kalibratiegas worden geselecteerd dat zo veel mogelijk overeenkomt met de maximale tijdens de emissietests te verwachten NO2-concentratie.
iv)
Het NO2-kalibratiegas moet overstromen bij de sonde van het bemonsteringssysteem totdat de NOX-respons van de analysator is gestabiliseerd.
v)
De gemiddelde concentratie van de gestabiliseerde NOX-opnamen gedurende 30 s worden berekend en geregistreerd als NOX,ref.
vi)
De NO2-kalibratiegasstroom moet worden stopgezet en het bemonsteringssysteem worden verzadigd door overstroming met een dauwpuntgenerator die op een dauwpunt van 50 °C is ingesteld. De output van de dauwpuntgenerator moet gedurende minstens tien minuten via het bemonsteringssysteem en de chiller worden bemonsterd totdat de chiller naar verwachting een constante hoeveelheid water verwijdert.
vii)
Na voltooiing van punt iv) wordt het bemonsteringssysteem opnieuw overstroomd door het NO2-kalibratiegas dat is gebruikt om NOX,ref vast te stellen totdat de totale NOX-respons is gestabiliseerd.
viii)
De gemiddelde concentratie van de gestabiliseerde NOX-opnamen gedurende 30 s worden berekend en geregistreerd als NOX,m.
ix)
NOX,m moet naar NOX,dry worden gecorrigeerd op basis van de resterende waterdamp die bij de uitlaattemperatuur en –druk van de chiller door de chiller is gegaan.
De berekende NOX,dry moet ten minste 95 % van NOX,ref bedragen.
e)
Monsterdroger
Met een monsterdroger wordt water verwijderd dat de NOX-meting kan beïnvloeden. Voor droge CLD-analysatoren moet worden aangetoond dat, bij de hoogste verwachte waterdampconcentratie H m, de monsterdroger de vochtigheid van de CLD handhaaft op ≤ 5 g water/kg droge lucht (of ongeveer 0,8 % H2O), oftewel 100 % relatieve vochtigheid bij 3,9 °C en 101,3 kPa of ongeveer 25 % relatieve vochtigheid bij 25 °C en 101,3 kPa. De conformiteit kan worden aangetoond door de temperatuur bij de uitlaat van een thermische monsterdroger te meten of door de vochtigheid vlak vóór de CLD te meten. Het is ook mogelijk de vochtigheid van de CLD-uitlaat te meten, zolang de enige stroom die de CLD binnengaat, afkomstig is van de monsterdroger.
```

### eu-regulation-2017-1151 p-7fd06f37d0c512a2598be551 (cited by lk-38fc2d97-61ae-4a2d-b176-3e027b4c000b, lk-38fc2d97-61ae-4a2d-b176-3e027b4c000c, lk-38fc2d97-61ae-4a2d-b176-3e027b4c000d)

```text
f)
NO2-opname door monsterdroger
Door vloeibaar water dat in een verkeerd ontworpen monsterdroger achterblijft, kan NO2 uit het monster worden verwijderd. Als een monsterdroger in combinatie met een NDUV-analysator wordt gebruikt, zonder dat voor de droger een NO2/NO-omzetter is geplaatst, kan NO2 derhalve door water uit het monster worden verwijderd vóór de NOX-meting. De monsterdroger moet de meting mogelijk maken van ten minste 95 % van het NO2 in een gas dat verzadigd is met waterdamp en bestaat uit de maximale NO2-concentratie die tijdens een emissietest is te verwachten.
4.4. Controle van de responstijd van het analysesysteem
Voor de controle van de responstijd moeten de instellingen van het analysesysteem precies dezelfde zijn als tijdens de test (d.w.z. druk, debiet, filterinstellingen in de analysatoren en alle overige parameters die de responstijd beïnvloeden). De responstijd wordt bepaald met de gasomschakeling direct aan de inlaat van de bemonsteringssonde. De gasomschakeling moet binnen 0,1 seconde plaatsvinden. De voor de test gebruikte gassen moeten een concentratiewijziging van ten minste 60 % van de volledige schaaluitslag (FS) veroorzaken.
Het concentratieverloop van elk gasbestanddeel moet worden geregistreerd.
Voor de tijdsalignering van de analysatoren en de signalen van het uitlaatgasdebiet wordt de omzettingstijd gedefinieerd als de tijd vanaf de wijziging (t 0) totdat de respons 50 % van de eindwaarde bedraagt (t 50).
De systeemresponstijd moet ≤ 12 s bedragen, met een stijgtijd van ≤ 3 s, voor alle onderdelen en alle gebruikte bandbreedtes. Bij gebruik van een NMC voor het meten van de NMHC mag de systeemresponstijd groter zijn dan 12 seconden.
5. GASSEN
5.1. Kalibratie- en ijkgassen voor RDE-tests
5.1.1. Algemeen
De bewaartijd van de kalibratie- en ijkgassen moet worden gerespecteerd. Zuivere en gemengde kalibratie- en ijkgassen moeten voldoen aan de specificaties van bijlage B5 bij VN-Reglement nr. 154.
5.1.2. NO2-kalibratiegas
Bovendien is NO2-kalibratiegas toegestaan. De concentratie van het NO2-kalibratiegas moet zich bevinden binnen 2 % van de aangegeven concentratie. De hoeveelheid in dit NO2-kalibratiegas aanwezige NO mag niet meer dan 5 % van het NO2-gehalte bedragen.
5.1.3. Multicomponente mengsels
Alleen multicomponente mengsels die voldoen aan punt 5.1.1 mogen worden gebruikt. Die mengsels kunnen twee of meer van de componenten bevatten. Multicomponente mengsels die zowel NO als NO2 bevatten, zijn vrijgesteld van de NO2-zuiverheidsvoorschriften van de punten 5.1.1 en 5.1.2.
5.2. Gasverdelers
Er mag gebruik worden gemaakt van gasverdelers, d.w.z. precisiemengapparaten die gassen verdunnen met gezuiverde N2 of synthetische lucht, om kalibratie- en ijkgassen te verkrijgen. De nauwkeurigheid van de gasverdeler moet zodanig zijn dat de concentratie van de gemengde kalibratiegassen op ± 2 % na kan worden bepaald. De controle wordt verricht door meting tussen 15 en 50 % van de volledige schaal voor iedere kalibratie waarbij een gasverdeler wordt gebruikt. Er mag nog een extra controle worden uitgevoerd met behulp van een ander kalibratiegas, indien de eerste controle is mislukt.
Eventueel mag de gasverdeler worden gecontroleerd met behulp van een instrument dat van nature lineair is, bv. door middel van NO-gas in combinatie met een CLD. De ijkwaarde van het instrument moet worden bijgesteld met het ijkgas direct aangesloten op het instrument. De gasverdeler moet bij de doorgaans gebruikte instellingen worden gecontroleerd en de nominale waarde moet met de gemeten concentratie van het instrument worden vergeleken. Het verschil moet op elk punt binnen ± 1 % van de nominale concentratie liggen.
5.3. Gassen voor zuurstofinterferentiecontrole
```

### eu-regulation-2017-1151 p-ad4d0d636350d943696a64fd (cited by lk-38fc2d97-61ae-4a2d-b176-3e027b4c000b, lk-38fc2d97-61ae-4a2d-b176-3e027b4c000c, lk-38fc2d97-61ae-4a2d-b176-3e027b4c000d, lk-8b5a471d-6cf2-4e09-a2db-714e9fc30001, lk-8b5a471d-6cf2-4e09-a2db-714e9fc30002, lk-8b5a471d-6cf2-4e09-a2db-714e9fc30003)

```text
Gassen voor de zuurstofinterferentiecontrole bestaan uit een mengsel van propaan, zuurstof en stikstof en moeten propaan bevatten in een concentratie van 350 ± 75 ppmC1. De concentratie moet worden bepaald door middel van gravimetrische methoden, dynamisch mengen of de chromatografische analyse van het totaal aan koolwaterstoffen plus onzuiverheden. De zuurstofconcentraties van de gassen voor de zuurstofinterferentiecontrole moeten voldoen aan de voorschriften die vermeld zijn in tabel A5/3; de rest van de gassen voor zuurstofinterferentiecontrole bestaat uit gezuiverde stikstof.
Tabel A5/3
Gassen voor zuurstofinterferentiecontrole
Motortype
Compressie-ontsteking
Elektrische ontsteking
O2-concentratie
21 ± 1 %
10 ± 1 %
10 ± 1 %
5 ± 1 %
5 ± 1 %
0,5 ± 0,5 %
6. ANALYSATOREN VOOR HET METEN VAN (VASTE)DEELTJESEMISSIES
In dit hoofdstuk zullen toekomstige voorschriften voor analysatoren voor de meting van deeltjesaantalemissies worden vastgesteld, zodra de meting verplicht wordt gesteld.
6.1. Algemeen
De PN-analysator moet bestaan uit een voorconditioneringseenheid en een deeltjesdetector die telt met een rendement van 50 % vanaf ongeveer 23 nm. De deeltjesdetector mag eveneens de aerosol voorconditioneren. De gevoeligheid van de analysatoren voor schokken, trillingen, veroudering, variaties in temperatuur en luchtdruk, elektromagnetische storingen en andere effecten in verband met de werking van het voertuig en de analysator moet zoveel mogelijk worden beperkt en duidelijk door de apparatuurfabrikant in de ondersteunende documentatie worden vermeld. De PN-analysator mag alleen binnen de door de fabrikant opgegeven werkingsparameters worden gebruikt. Figuur A5/1 toont een voorbeeld van de opstelling van een PN-analysator.
Figuur A5/1
Voorbeeld van de opstelling van een PN-analysator: Stippellijnen duiden optionele onderdelen aan. EFM= uitlaatgasmassadebietmeter, d = binnendiameter, PND = deeltjesaantalverdunner.
De PN-analysator wordt verbonden met het bemonsteringspunt via een bemonsteringssonde die een monster neemt bij de middellijn van de uitlaatpijp. Indien deeltjes niet in de uitlaatpijp worden verdund, wordt de bemonsteringsleiding, zoals vermeld in punt 3.5 van aanhangsel 4, verwarmd tot een minimumtemperatuur van 373 K (100 °C) tot het eerste verdunningspunt van de PN-analysator of de deeltjesdetector van de analysator. De retentietijd in de bemonsteringsleiding moet minder dan 3 s bedragen.
```

### eu-regulation-2017-1151 p-9abec233979a52d9987d9e0f (cited by lk-38fc2d97-61ae-4a2d-b176-3e027b4c000c, lk-38fc2d97-61ae-4a2d-b176-3e027b4c000d, lk-8b5a471d-6cf2-4e09-a2db-714e9fc30001, lk-8b5a471d-6cf2-4e09-a2db-714e9fc30002, lk-8b5a471d-6cf2-4e09-a2db-714e9fc30003, lk-8b5a471d-6cf2-4e09-a2db-714e9fc30004, lk-8b5a471d-6cf2-4e09-a2db-714e9fc30005)

```text
Alle onderdelen die in contact komen met het uitlaatgasmonster, moeten te allen tijde op een temperatuur worden gehouden waarbij condensatie van een van de verbindingen in de voorziening wordt voorkomen. Dit kan bv. worden bereikt door het monster bij een hogere temperatuur te verwarmen en te verdunnen of door de (semi)vluchtige deeltjessoorten te oxideren.
De PN-analysator moet een verwarmd gedeelte omvatten met een wandtemperatuur van ≥ 573 K. De eenheid handhaaft een constante nominale bedrijfstemperatuur in de verwarmde fasen, binnen een tolerantie van ± 10 K, en geeft aan of de verwarmde fasen al dan niet de correcte bedrijfstemperatuur hebben. Lagere temperaturen zijn aanvaardbaar zolang de doelmatigheid van de verwijdering van vluchtige deeltjes voldoet aan de specificaties van punt 6.4.
De druk-, temperatuur- en andere sensoren houden toezicht op de correcte werking van het instrument tijdens het bedrijf en geven een waarschuwing of melding in geval van een storing.
De reactietijd van de PN-analysator moet ≤ 5 s zijn.
De PN-analysator (en/of deeltjesdetector) moet een stijgtijd hebben van ≤ 3,5 s.
De rapportage van deeltjesconcentratiemetingen moet worden genormaliseerd tot 273 K en 101,3 kPa. Indien nodig moeten de druk en/of temperatuur bij de inlaat van de detector worden gemeten en gerapporteerd voor de normalisering van de deeltjesconcentratie.
PN-systemen die voldoen aan de kalibratievoorschriften van VN-Reglement nr. 154 voldoen automatisch aan de kalibratievoorschriften van dit aanhangsel.
6.2. Doelmatigheidsvoorschriften
Het volledige PN-analysatorsysteem met inbegrip van de bemonsteringsleiding moet voldoen aan de doelmatigheidsvoorschriften van tabel A5/3a.
Tabel A5/3a
Doelmatigheidsvoorschriften voor het PN-analysatorsysteem (met inbegrip van de bemonsteringsleiding)
dp [nm]
Sub-23
23
30
50
70
100
200
E(dp) PN-analysator
```

### eu-regulation-2017-1151 p-cf783eca0fc37be9a8ee0521 (cited by lk-8b5a471d-6cf2-4e09-a2db-714e9fc30001, lk-8b5a471d-6cf2-4e09-a2db-714e9fc30002, lk-8b5a471d-6cf2-4e09-a2db-714e9fc30003, lk-8b5a471d-6cf2-4e09-a2db-714e9fc30004, lk-8b5a471d-6cf2-4e09-a2db-714e9fc30005, lk-8b5a471d-6cf2-4e09-a2db-714e9fc30006, lk-8b5a471d-6cf2-4e09-a2db-714e9fc30007)

```text
Nog te bepalen
0,2 – 0,6
0,3 – 1,2
0,6 – 1,3
0,7 – 1,3
0,7 – 1,3
0,5 – 2,0
Doelmatigheid E(dp) is de verhouding van de metingen van het PN-analysatorsysteem tot de metingen van een referentiecondensatiedeeltjesteller (CPC) (d50 % = 10 nm of minder, met lineariteitscontrole en kalibratie met een elektrometer) of de parallelle meting van de deeltjesaantalconcentratie door een elektrometer in een monodisperse aerosol, met een mobiliteitsdiameter dp en genormaliseerd bij dezelfde temperatuurs- en drukomstandigheden.
Het materiaal moet thermisch stabiel en roetachtig zijn (bv. grafiet van vonkontlading of roet van een diffusievlam met thermische voorbehandeling). Indien de doelmatigheidscurve met een andere aerosol wordt gemeten (bv. NaCl) moet een overzicht worden verstrekt van de correlatie met de roetachtige curve, waarin de door het gebruik van de twee verschillende testaerosols verkregen doelmatigheden met elkaar worden vergeleken. Om de doelmatigheid van de roetachtige aerosol te verkrijgen, moeten de verschillen in telrendement in aanmerking worden genomen door de gemeten doelmatigheden aan te passen op basis van het verstrekte overzicht. De correctie voor meervoudig geladen deeltjes moet worden toegepast en gedocumenteerd maar mag niet meer dan 10 % bedragen. Die doelmatigheden verwijzen naar de PN-analysatoren met de bemonsteringsleiding. De PN-analysator kan ook in delen worden gekalibreerd (d.w.z. de voorconditioneringseenheid en de deeltjesdetector worden afzonderlijk gekalibreerd), op voorwaarde dat wordt aangetoond dat de PN-analysator en de bemonsteringsleiding samen voldoen aan de voorschriften van tabel A5/3a. Het gemeten signaal van de detector moet > 2-maal de aantoonbaarheidsgrens bedragen (hier gedefinieerd als de nulwaarde plus 3 standaardafwijkingen).
6.3. Lineariteitsvoorschriften
De PN-analysator, met inbegrip van de bemonsteringsleiding, moet voldoen aan de lineariteitsvoorschriften van punt 3.2 van aanhangsel 5 bij gebruik van monodisperse of polydisperse roetachtige deeltjes. De deeltjesgrootte (de mobiliteitsdiameter of de op deeltjesaantal gebaseerde mediane diameter) moet meer dan 45 nm bedragen. Het referentie-instrument moet een elektrometer of een condensatiedeeltjesteller zijn met d50 = 10 nm of minder, met lineariteitscontrole. Als alternatief kan een deeltjesaantalsysteem dat voldoet aan VN-Reglement nr. 154 worden gebruikt.
Daarnaast mag de PN-analysator op alle gecontroleerde punten (behalve het nulpunt) met niet meer dan 15 % van de gemiddelde waarden voor die punten verschillen ten opzichte van het referentie-instrument. Er moeten ten minste 5 gelijkmatig verdeelde punten (plus het nulpunt) worden gecontroleerd. De maximale gecontroleerde concentratie bedraagt > 90 % van het nominale meetbereik van de PN-analysator.
Indien de PN-analysator in delen wordt gekalibreerd mag de lineariteit alleen voor de PN-detector worden gecontroleerd, maar de doelmatigheden van de overige onderdelen en de bemonsteringsleiding moeten bij het berekenen van de helling in beschouwing worden genomen.
6.4. Doelmatigheid van de vluchtigedeeltjesverwijderaar
Het systeem moet meer dan 99 % van tetracontaandeeltjes (CH3(CH2)38CH3) van ≥ 30 nm verwijderen bij een inlaatconcentratie van ≥ 10000 deeltjes per cm3 bij de minimumverdunning.
De doelmatigheid van het verwijderen van tetracontaandeeltjes met op deeltjesaantal gebaseerde mediane diameter ≥ 50 nm en massa > 1 mg/m3 moet eveneens > 99 % bedragen.
De doelmatigheid van het verwijderen van vluchtige deeltjes moet jaarlijks voor elk instrument worden gecontroleerd. De fabrikant van het instrument moet evenwel zorgen voor een onderhouds- of vervangingsfrequentie die waarborgt dat de doelmatigheid van de verwijdering niet tot onder de technische voorschriften daalt. Indien die informatie niet wordt verstrekt, moet de doelmatigheid van het verwijderen van vluchtige deeltjes jaarlijks voor elk instrument worden gecontroleerd.
7. INSTRUMENTEN VOOR HET METEN VAN HET UITLAATGASMASSADEBIET
7.1. Algemeen
De instrumenten en signalen voor het meten van het uitlaatgasmassadebiet moeten een zodanig(e) meetbereik en responstijd hebben dat zij met de vereiste nauwkeurigheid het uitlaatgasmassadebiet kunnen meten onder veranderende en stabiele omstandigheden. De gevoeligheid van de instrumenten en signalen voor schokken, trillingen, veroudering, variaties in temperatuur en luchtdruk, elektromagnetische storingen en andere effecten in verband met de werking van het voertuig en de analysator moet zodanig zijn dat bijkomende fouten worden vermeden.
```

### eu-regulation-2017-1151 p-183fbd5d4551f51a4347a54c (cited by lk-8b5a471d-6cf2-4e09-a2db-714e9fc30004, lk-8b5a471d-6cf2-4e09-a2db-714e9fc30005, lk-8b5a471d-6cf2-4e09-a2db-714e9fc30006, lk-8b5a471d-6cf2-4e09-a2db-714e9fc30007)

```text
7.2. Specificaties van de instrumenten
Het uitlaatgasmassadebiet wordt bepaald door middel van een directe metingsmethode die wordt toegepast in een van de volgende instrumenten:
a)
op een pitotbuis gebaseerde debietapparaten;
b)
apparaten die op basis van drukverschil werken, zoals een stroomkop (zie verder ISO 5167);
c)
ultrasone debietmeter;
d)
vortex-debietmeter.
Elke afzonderlijke uitlaatgasmassadebietmeter moet voldoen aan de lineariteitsvoorschriften in punt 3. Bovendien moet de fabrikant van elk type uitlaatgasmassadebietmeter aantonen dat het aan de specificaties van de punten 7.2.3 tot en met 7.2.9 voldoet.
Het is toegestaan om het uitlaatgasmassadebiet te berekenen op basis van de lucht- en brandstofdebietmetingen verkregen uit traceerbaar gekalibreerde sensoren, indien deze voldoen aan de lineariteitsvoorschriften van punt 3 en de nauwkeurigheidsvoorschriften van punt 8 en indien het daaruit voortvloeiende uitlaatgasmassadebiet is gevalideerd overeenkomstig punt 4 van aanhangsel 6.
Bovendien zijn andere methoden ter bepaling van het uitlaatgasmassadebiet, die zijn gebaseerd op niet traceerbare instrumenten en signalen — zoals vereenvoudigde uitlaatgasmassadebietmeters of ECU-signalen — toegestaan indien het resulterende uitlaatgasmassadebiet voldoet aan de lineariteitsvoorschriften van punt 3 en wordt gevalideerd overeenkomstig punt 4 van aanhangsel 6.
7.2.1. Kalibratie- en verificatienormen
De meetprestatie van de uitlaatgasmassadebietmeters wordt gecontroleerd met lucht of uitlaatgas aan de hand van een traceerbare norm, zoals een gekalibreerde uitlaatgasmassadebietmeter of een volledige stroomverdunningstunnel.
7.2.2. Verificatiefrequentie
▼C5
De conformiteit van de uitlaatgasmassadebietmeters van de punten 7.2.3 tot en met 7.2.9 moet maximaal een jaar vóór de eigenlijke test worden geverifieerd.
▼M5
7.2.3. Nauwkeurigheid
```

### eu-regulation-2017-1151 p-fecc66f6415b6a0d6da11f8e (context by lk-8b5a471d-6cf2-4e09-a2db-714e9fc30006, lk-8b5a471d-6cf2-4e09-a2db-714e9fc30007)

```text
De nauwkeurigheid, gedefinieerd als de mate waarin de afgelezen waarde van de analysator afwijkt van de referentiewaarde, mag niet meer bedragen dan 2 % van de afgelezen waarde of 0,3 % van de volledige schaal (de grootste waarde is van toepassing).
7.2.4. Precisie
De precisie, gedefinieerd als 2,5 maal de standaardafwijking van tien herhaalde responsen op een bepaalde nominale stroom, ongeveer in het midden van de ijkreeks, mag niet meer bedragen dan 1 % van het maximumdebiet aan de hand waarvan de EFM is gekalibreerd.
7.2.5. Ruis
De ruis mag niet meer bedragen dan 2 % van de maximale gekalibreerde debietwaarde. Elk van de tien meetperioden wordt onderbroken door een interval van 30 seconden, waarin de EFM wordt blootgesteld aan de maximale gekalibreerde debietwaarde.
7.2.6. Nulresponsverloop
Het nulresponsverloop wordt gedefinieerd als de gemiddelde respons op de nulgasstroom gedurende een periode van ten minste 30 seconden. Het nulresponsverloop kan worden geverifieerd op basis van de gemelde primaire signalen, zoals druk. Het verloop van de primaire signalen over een periode van 4 uur mag niet meer bedragen dan ± 2 % van de maximumwaarde van het primaire signaal dat is geregistreerd bij het debiet op basis waarvan de EFM is gekalibreerd.
7.2.7. IJkresponsverloop
Het ijkresponsverloop wordt gedefinieerd als de gemiddelde respons op een ijkgasstroom gedurende een periode van ten minste 30 seconden. Het verloop van de ijkrespons kan worden geverifieerd op basis van de gemelde primaire signalen, zoals druk. Het verloop van de primaire signalen over een periode van 4 uur mag niet meer bedragen dan ± 2 % van de maximumwaarde van het primaire signaal dat is geregistreerd bij het debiet op basis waarvan de EFM is gekalibreerd.
7.2.8. Stijgtijd
De stijgtijd van de uitlaatgasdebietmeetinstrumenten en -methoden moet zo veel mogelijk overeenstemmen met de stijgtijd van de gasanalysator, zoals bepaald in punt 4.2.7, maar mag niet meer bedragen dan 1 seconde.
7.2.9. Controle van responstijd
De responstijd van uitlaatgasmassadebietmeters wordt bepaald aan de hand van vergelijkbare parameters als die welke worden toegepast voor de emissietest (d.w.z. druk, debiet, filterinstellingen en alle andere factoren die de responstijd beïnvloeden). De responstijd wordt bepaald met de gasomschakeling direct aan de inlaat van de uitlaatgasmassadebietmeter. De omschakeling van het gasdebiet moet zo snel mogelijk plaatsvinden, en het wordt nadrukkelijk aanbevolen dat dit in minder dan 0,1 s gebeurt. Het voor de test gebruikte gasdebiet moet een debietwijziging van ten minste 60 % van de volledige schaaluitslag (FS) van de uitlaatgasmassadebietmeter veroorzaken. Het gasdebiet wordt geregistreerd. De reactietijd wordt gedefinieerd als de tijd vanaf de omschakeling van het gasdebiet (t 0) totdat de respons 10 % (t 10) van de eindwaarde bedraagt. De stijgtijd wordt gedefinieerd als de tijd tussen de 10 %-respons en de 90 %-respons (t 10 – t 90) van de eindwaarde. De responstijd (t 90) wordt gedefinieerd als de som van de reactietijd en de stijgtijd. De responstijd van de uitlaatgasmassadebietmeter (t90 ) bedraagt ≤ 3 s met een stijgtijd (t 10 – t 90) van ≤ 1 s overeenkomstig punt 7.2.8.
8. SENSOREN EN HULPAPPARATUUR
Sensoren of hulpapparatuur die worden gebruikt voor het bepalen van bv. temperatuur, luchtdruk, vochtigheid van de omgevingslucht, voertuigsnelheid, brandstofdebiet of inlaatluchtdebiet mogen de prestaties van de motor en het uitlaatgasnabehandelingssysteem van het voertuig niet veranderen of onnodig beïnvloeden. De nauwkeurigheid van sensoren en bijbehorende apparatuur moet voldoen aan de voorschriften van tabel A5/4. De naleving van de eisen van tabel A5/4 wordt aangetoond met tussenpozen zoals gespecificeerd door de fabrikant van het instrument, overeenkomstig de interne controleprocedures of overeenkomstig ISO 9000.
Tabel A5/4
Nauwkeurigheidsvoorschriften voor meetparameters
Meetparameter
Nauwkeurigheid
Brandstofstroom (1)
```

