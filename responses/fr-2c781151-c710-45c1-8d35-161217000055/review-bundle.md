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
  "seconds": 9.1,
  "detail": "run by the remote factory executor at 41d6192caf668b87d2aef58d8a2210aed1e79879"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.6,
  "detail": "run by the remote factory executor at 41d6192caf668b87d2aef58d8a2210aed1e79879"
 }
]
```

## lk-38fc2d97-61ae-4a2d-b176-3e027b4c0006

- inputSha256: `7fd678dd7e90e044e55e0c48a5ea2044b3a5d0e6a6ca5bac867077449154f1b0`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-01ca3867c222a590725e8d6c (context), eu-regulation-2017-1151/p-d7289a14241e41518a45bab6 (cited), eu-regulation-2017-1151/p-22bf4d8e578f353eae712587 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-38fc2d97-61ae-4a2d-b176-3e027b4c0006","kind":"exception","title":"Alternative calibration gas dilution method","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-d7289a14241e41518a45bab6","quote":"Met goedkeuring door de goedkeuringsinstantie zijn alternatieve methoden toegestaan voor het verdunnen van het CO2- en NO-ijkgas en het kwantificeren van de concentratie ervan, bijvoorbeeld dynamisch mengen."}],"actor":{"text":"RDE analyser operator","evidenceIds":["e1"]},"action":{"text":"Alternative dilution and concentration quantification methods for CO2 and NO calibration gas, such as dynamic mixing, are permitted subject to approval authority consent.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE testing and analyser verification, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable equipment and test scope, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-38fc2d97-61ae-4a2d-b176-3e027b4c000b

- inputSha256: `dc47b3e059310c6eea2749b046f29461bfe838530723674dd9db12353292ffa6`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-e46574446a7f172b37a4fbf5 (context), eu-regulation-2017-1151/p-7fd06f37d0c512a2598be551 (cited), eu-regulation-2017-1151/p-ad4d0d636350d943696a64fd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-38fc2d97-61ae-4a2d-b176-3e027b4c000b","kind":"obligation","title":"Calibration gas shelf life and standards","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-7fd06f37d0c512a2598be551","quote":"De bewaartijd van de kalibratie- en ijkgassen moet worden gerespecteerd. Zuivere en gemengde kalibratie- en ijkgassen moeten voldoen aan de specificaties van bijlage B5 bij VN-Reglement nr. 154."}],"actor":{"text":"RDE analyser calibration operator","evidenceIds":["e1"]},"action":{"text":"Respect calibration and span gas shelf life; pure and mixed gases must meet UN Regulation 154 Annex B5 specifications.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE testing and analyser verification, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable equipment and test scope, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6a1eae84-117c-4aeb-a773-3d507bf50005

- inputSha256: `a64e9923551d361662a49036961e432362c5c6ea35cdd869545dc1bc222064dd`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-cbc43670140a62f83e6357ac (context), eu-regulation-2017-1151/p-30125e113b34aa1e9b9b3ef1 (cited), eu-regulation-2017-1151/p-45d320e7ba7c16be1869252c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6a1eae84-117c-4aeb-a773-3d507bf50005","kind":"obligation","title":"Linearity of RDE measurement instrumentation","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-30125e113b34aa1e9b9b3ef1","quote":"Alle analysatoren, debietmeetinstrumenten, sensoren en signalen moeten voldoen aan de lineariteitsvoorschriften van tabel A5/1. Indien het luchtdebiet, het brandstofdebiet, de lucht-brandstofverhouding of het uitlaatgasmassadebiet wordt gemeten door de ECU, moet het berekende uitlaatgasmassadebiet voldoen aan de lineariteitsvoorschriften van tabel A5/1."}],"actor":{"text":"RDE test measurement instruments and signals","evidenceIds":["e1"]},"action":{"text":"Satisfy Table A5/1 linearity criteria, including computed exhaust mass flow when the ECU measures airflow, fuel flow, air-fuel ratio or exhaust mass flow.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Manufacturer, approval or testing provision, not a direct routine duty for a construction company operating a vehicle. Verify exact annex, authentic amendments, scope, referenced tables, procedures and transitional provisions.","Research only; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6a1eae84-117c-4aeb-a773-3d507bf50006

- inputSha256: `c39a84b443e067211fb3407a6849e2fe0161474da32ab893c32ae1c25608cc69`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-45d320e7ba7c16be1869252c (context), eu-regulation-2017-1151/p-85596a944399e48a942542a5 (cited), eu-regulation-2017-1151/p-d7850e9fdce69134518dfc1a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6a1eae84-117c-4aeb-a773-3d507bf50006","kind":"deadline","title":"Gas analyser linearity verification","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-85596a944399e48a942542a5","quote":"voor elke gasanalysator ten minste om de twaalf maanden, en na iedere systeemreparatie, onderdeelvervanging of wijziging die de kalibratie zou kunnen beïnvloeden;"}],"actor":{"text":"RDE gas analyser operator","evidenceIds":["e1"]},"action":{"text":"Check linearity at least every twelve months and after any repair, component replacement or change that could affect calibration.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Manufacturer, approval or testing provision, not a direct routine duty for a construction company operating a vehicle. Verify exact annex, authentic amendments, scope, referenced tables, procedures and transitional provisions.","Research only; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6a1eae84-117c-4aeb-a773-3d507bf50008

- inputSha256: `dcdfa2b648b78431cc4e31d77c1ab238bc107da262d8a6090974e491aa9582cd`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-ff291e2501dae38ec6048bca (context), eu-regulation-2017-1151/p-dfdace1507fa445cc1e9d761 (cited), eu-regulation-2017-1151/p-fe7a0a3fc7a2ed79ee3c27db (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6a1eae84-117c-4aeb-a773-3d507bf50008","kind":"obligation","title":"Repeat failed PEMS validation","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-dfdace1507fa445cc1e9d761","quote":"De resultaten van de PEMS-validering moeten voldoen aan de voorschriften van tabel A6/1. Indien een toegestane tolerantie wordt overschreden, wordt een corrigerende maatregel genomen en wordt de PEMS-validering herhaald."}],"actor":{"text":"PEMS validation test operator","evidenceIds":["e1"]},"action":{"text":"Ensure results comply with Table A6/1; take corrective action and repeat validation when an allowed tolerance is exceeded.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Manufacturer, approval or testing provision, not a direct routine duty for a construction company operating a vehicle. Verify exact annex, authentic amendments, scope, referenced tables, procedures and transitional provisions.","Research only; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6a1eae84-117c-4aeb-a773-3d507bf50009

- inputSha256: `af9a231cbc9d91c2cc37aaac42715300c1e6a57cdf6877140e8e4b165cf66d2c`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-fe7a0a3fc7a2ed79ee3c27db (context), eu-regulation-2017-1151/p-5a018f86d9be1cc544310768 (cited), eu-regulation-2017-1151/p-731f45ce06b4fbeb59e4acc7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6a1eae84-117c-4aeb-a773-3d507bf50009","kind":"obligation","title":"Dynamic validation of non-traceable exhaust flow measurements","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-5a018f86d9be1cc544310768","quote":"De lineariteit van niet-traceerbare uitlaatgasmassadebietmeters of het uitlaatgasmassadebiet die is berekend aan de hand van niet-traceerbare sensoren of ECU-signalen moet niet alleen voldoen aan de lineariteitsvoorschriften van punt 3 van aanhangsel 5 onder stationaire omstandigheden, maar moet ook worden gevalideerd onder veranderende omstandigheden voor elk testvoertuig met behulp van een gekalibreerde uitlaatgasmassadebietmeter of het CVS."}],"actor":{"text":"PEMS validation test operator","evidenceIds":["e1"]},"action":{"text":"In addition to stationary linearity requirements, validate non-traceable exhaust mass flow meters or calculated exhaust flow under changing conditions for each test vehicle using a calibrated exhaust mass flow meter or CVS.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Manufacturer, approval or testing provision, not a direct routine duty for a construction company operating a vehicle. Verify exact annex, authentic amendments, scope, referenced tables, procedures and transitional provisions.","Research only; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6ac863fc-875e-4e72-a1c9-30ca9e48000c

- inputSha256: `c01b25e14f378bd2c9998953589a4f6640d583abdb08e1feee21412714315b84`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-297dc6cb4c43de65e2e27423 (context), eu-regulation-2017-1151/p-df2ccfb111077476f6f326e0 (cited), eu-regulation-2017-1151/p-3e866a8894e4cec444d4a54a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6ac863fc-875e-4e72-a1c9-30ca9e48000c","kind":"threshold","title":"RDE parameter measurement and recording frequency","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-df2ccfb111077476f6f326e0","quote":"De in tabel A4/1 vastgestelde parameters worden gemeten bij een constante frequentie van 1,0 Hz of hoger en geregistreerd en gerapporteerd overeenkomstig de voorschriften van punt 10 van aanhangsel 7 bij een bemonsteringsfrequentie van 1,0 Hz. Indien ECU-parameters verkregen zijn, kunnen deze worden verkregen met aanzienlijk hogere frequentie, maar moet de registratiefrequentie 1,0 Hz zijn."}],"actor":{"text":"PEMS test data acquisition operator","evidenceIds":["e1"]},"action":{"text":"Measure parameters specified in Table A4/1 at a constant frequency of at least 1 Hz and record and report at a sampling frequency of 1 Hz under Appendix 7 point 10; higher ECU acquisition frequency is permitted but recording remains at 1 Hz.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0006

- inputSha256: `18e9af290c7ef88dec9fccaa41c2e47290adbf5dfd3b1ddb3db9c0ff7c502f57`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-ba7e0e48265d3d28b05a742d (context), eu-regulation-2017-1151/p-08a12801b0401fb0fc0d79a5 (cited), eu-regulation-2017-1151/p-0aa58b5cec77e8d379f4544c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0006","kind":"obligation","title":"Evidence of RDE instrument conformity","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-08a12801b0401fb0fc0d79a5","quote":"De instrumenten die worden gebruikt voor RDE-tests moeten voldoen aan de voorschriften in aanhangsel 5. Op verzoek van de instanties toont de tester aan dat de gebruikte instrumenten voldoen aan de voorschriften van aanhangsel 5."}],"actor":{"text":"RDE tester","evidenceIds":["e1"]},"action":{"text":"Use instruments satisfying Appendix 5 and demonstrate compliance upon request of the authorities.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0007

- inputSha256: `bd5d89c6dd49c63cb62b7216574f6c832870fa235f844040eb54bcece8fbb2d5`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-85596a944399e48a942542a5 (context), eu-regulation-2017-1151/p-d7850e9fdce69134518dfc1a (cited), eu-regulation-2017-1151/p-3a1798405243001e563838ed (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0007","kind":"obligation","title":"RDE instrument operating conditions","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-d7850e9fdce69134518dfc1a","quote":"De relevante analysatoren, instrumenten en sensoren moeten worden teruggebracht tot hun normale rijklare toestand volgens de aanbevelingen van de fabrikant. De analysatoren, instrumenten en sensoren moeten worden gebruikt bij de voor hen vastgestelde temperatuur, druk en stroom."}],"actor":{"text":"RDE instrument calibration operator","evidenceIds":["e1"]},"action":{"text":"Return relevant analysers, instruments and sensors to normal operating condition in accordance with manufacturer recommendations and operate them at specified temperature, pressure and flow.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0008

- inputSha256: `fa2d5120a903773f7c3f23db263b998e92a02cc441a3c00dd2034efff7b55d4a`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-d7850e9fdce69134518dfc1a (context), eu-regulation-2017-1151/p-3a1798405243001e563838ed (cited), eu-regulation-2017-1151/p-75220963131c53002bbdbe12 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0008","kind":"obligation","title":"Non-traceable instrument calibration location","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-3a1798405243001e563838ed","quote":"Niet-traceerbare debietmeetinstrumenten, sensoren en ECU-signalen die niet rechtstreeks kunnen worden gekalibreerd volgens traceerbare normen, worden gekalibreerd op een rollenbank."}],"actor":{"text":"Calibration operator","evidenceIds":["e1"]},"action":{"text":"Calibrate non-traceable flow instruments, sensors and ECU signals that cannot be directly calibrated against traceable standards on a chassis dynamometer.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000a

- inputSha256: `fbe2060dd9df0d20a4e667fa8fd9fea7d61af7ab628ddd5e4f2aacfc26aea51d`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-5a018f86d9be1cc544310768 (context), eu-regulation-2017-1151/p-731f45ce06b4fbeb59e4acc7 (cited), eu-regulation-2017-1151/p-3b486b5dd9e647e4fe5821d4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000a","kind":"obligation","title":"Exhaust flow linearity validation repeat","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-731f45ce06b4fbeb59e4acc7","quote":"Er moet aan de lineariteitsvoorschriften van tabel A6/2 worden voldaan. Indien een toegestane tolerantie wordt overschreden, wordt een corrigerende maatregel genomen en wordt de validering herhaald."}],"actor":{"text":"PEMS validation test operator","evidenceIds":["e1"]},"action":{"text":"Meet Table A6/2 linearity requirements; take corrective action and repeat validation if permitted tolerance is exceeded.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000b

- inputSha256: `b43a98f9bab478e0aa9fa1a81a4a6dcc3369be858258f9423be30633e14a63c1`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-9e90bed2caff4c7836af3070 (context), eu-regulation-2017-1151/p-5c4221d6f38a98f779221889 (cited), eu-regulation-2017-1151/p-a7206639b90f7b1f654a9710 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000b","kind":"obligation","title":"Time alignment of measured component concentrations","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-5c4221d6f38a98f779221889","quote":"De geregistreerde sporen van concentraties van componenten worden in de tijd gecorrigeerd door een inverse schuifbewerking overeenkomstig de omzettingstijden van de respectieve analysatoren. De omzettingstijd van de analysatoren wordt bepaald overeenkomstig punt 4.4 van aanhangsel 5:"}],"actor":{"text":"RDE emissions calculation procedure","evidenceIds":["e1"]},"action":{"text":"Correct recorded component concentration traces in time through an inverse shift corresponding to the relevant analyser transformation time determined under Appendix 5 point 4.4.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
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

## lk-8b5a471d-6cf2-4e09-a2db-714e9fc30009

- inputSha256: `42d833b36463138d441edd9dda4d4c5b151b312adb010de5d7e9aa0c6fb0b8e8`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-8c554936146da07485609c93 (context), eu-regulation-2017-1151/p-b5cc34b9e3b711f22560ab59 (cited), eu-regulation-2017-1151/p-cdc7147672ded02131be51bd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b5a471d-6cf2-4e09-a2db-714e9fc30009","kind":"obligation","title":"Direct or calculated exhaust mass flow for instantaneous emissions","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-b5cc34b9e3b711f22560ab59","quote":"Voor de berekening van de momentane massa-emissies overeenkomstig de punten 8 en 9 moet het uitlaatmassadebiet worden bepaald. Het uitlaatgasmassadebiet wordt bepaald aan de hand van een van de directe meetmethoden zoals vastgesteld in punt 7.2 van aanhangsel 5. Als alternatief is het toegestaan om het uitlaatgasmassadebiet te berekenen zoals beschreven in de punten 7.2 tot en met 7.4 van dit aanhangsel."}],"actor":{"text":"RDE emissions calculation operator","evidenceIds":["e1"]},"action":{"text":"Determine exhaust mass flow for instantaneous mass emissions under points 8 and 9 using an Appendix 5 point 7.2 direct measurement method or calculation under points 7.2 to 7.4 of this appendix.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE measurement and data-evaluation requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicable equipment and test scope, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000a

- inputSha256: `d66c1ec167f371cf34f25545e9cc3c4fbd62e2e48314f7e3d2cbbe37429b5a2b`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-b5cc34b9e3b711f22560ab59 (context), eu-regulation-2017-1151/p-cdc7147672ded02131be51bd (cited), eu-regulation-2017-1151/p-20eca37a657d694a0a3b8983 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000a","kind":"obligation","title":"Dry-to-wet correction before emissions calculations","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-cdc7147672ded02131be51bd","quote":"Indien op droge basis is gemeten, moet op de momentane concentraties van componenten een droog-natcorrectie overeenkomstig punt 5.2 worden toegepast voordat andere berekeningen worden uitgevoerd."}],"actor":{"text":"RDE data evaluation operator","evidenceIds":["e1"]},"action":{"text":"When measurements are on a dry basis, apply the point 5.2 dry-to-wet correction to instantaneous component concentrations before other calculations.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE measurement and data-evaluation requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicable equipment and test scope, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-ba93c8fd-e15b-4ce7-b0a2-673d95f8a14c

- inputSha256: `f480d6ed778e40ebf9762b1dd4ca3f51fe26373a43d7932db93a2ce9b91145b4`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-183fbd5d4551f51a4347a54c (context), eu-regulation-2017-1151/p-fecc66f6415b6a0d6da11f8e (cited), eu-regulation-2017-1151/p-bb3b46568a43e02c23a96f80 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ba93c8fd-e15b-4ce7-b0a2-673d95f8a14c","kind":"threshold","title":"Exhaust flow meter rise time","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-fecc66f6415b6a0d6da11f8e","quote":"De stijgtijd van de uitlaatgasdebietmeetinstrumenten en -methoden moet zo veel mogelijk overeenstemmen met de stijgtijd van de gasanalysator, zoals bepaald in punt 4.2.7, maar mag niet meer bedragen dan 1 seconde."}],"actor":{"text":"Exhaust gas flow measurement instruments and methods","evidenceIds":["e1"]},"action":{"text":"Match the gas analyser rise time as far as possible without exceeding the specified ceiling.","evidenceIds":["e1"]},"quantities":[{"text":"Maximum rise time one second.","evidenceIds":["e1"]}],"limitations":["Technical type-approval/test requirement, not a routine construction fleet operator obligation. Check the actual annex and referenced provisions, vehicle category, transitional dates and authentic amending texts. Mechanical article labels are not annex identifiers.","Unreviewed research; no effective period or final applicability decision asserted."]}
```

## lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba05

- inputSha256: `a35b90185f5ddcc53fa4dd4db9b64c8f3bc2ac42040b5d3d5f885acbb4955539`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-fecc66f6415b6a0d6da11f8e (context), eu-regulation-2017-1151/p-bb3b46568a43e02c23a96f80 (cited), eu-regulation-2017-1151/p-ff291e2501dae38ec6048bca (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba05","kind":"threshold","title":"Accuracy for fuel-flow-derived airflow and exhaust mass flow","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-bb3b46568a43e02c23a96f80","quote":"De nauwkeurigheid moet 0,02 % van de afgelezen waarde bedragen indien gebruikt om het luchtdebiet en het uitlaatgasmassadebiet te berekenen op basis van het brandstofdebiet overeenkomstig punt 7 van aanhangsel 7."}],"actor":{"text":"Measurement parameters used for the Appendix 7 point 7 calculation","evidenceIds":["e1"]},"action":{"text":"Apply the specified 0.02% reading accuracy when used to calculate airflow and exhaust mass flow from fuel flow.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval or laboratory procedure, not a routine construction fleet obligation. Verify precise annex, tables, vehicle category, cited instruments, exceptions, transitional measures and authentic publications before applying.","No final applicability or effective period established; not executable. Empty claim arrays are not proof that no conditions or exceptions exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-regulation-2017-1151 p-01ca3867c222a590725e8d6c (context by lk-38fc2d97-61ae-4a2d-b176-3e027b4c0006)

```text
Het methaankalibratiegas wordt door de FID geleid, waarbij het wel en niet via een omloopleiding langs de NMC stroomt; in beide gevallen wordt de concentratie geregistreerd. De methaanomzettingsefficiëntie wordt bepaald met de volgende formule:
waarbij
c HC(w/NMC)
de HC-concentratie is als CH4 door de NMC stroomt [ppmC1];
c HC(w/o NMC)
de HC-concentratie is waarbij CH4 via een omloopleiding langs de NMC stroomt [ppmC1].
b)
Ethaanomzettingsefficiëntie
Het ethaankalibratiegas wordt door de FID geleid, waarbij het wel en niet via een omloopleiding langs de NMC stroomt; in beide gevallen wordt de concentratie geregistreerd. De ethaanomzettingsefficiëntie wordt bepaald met de volgende formule:
waarbij
c HC(w/NMC)
de HC-concentratie is als C2H6 door de NMC stroomt [ppmC1];
c HC(w/o NMC)
de HC-concentratie is waarbij C2H6 via een omloopleiding langs de NMC stroomt [ppmC1].
4.3.5. Interferentie-effecten
a)
Algemeen
Gassen die niet worden geanalyseerd, kunnen van invloed zijn op de afgelezen waarde van de analysator. De fabrikant verricht een controle op interferentie-effecten en op de correcte werking van de analysatoren voordat deze op de markt wordt gebracht, en wel ten minste eenmaal per type analysator of voorziening zoals genoemd in punt 4.3.5, b) tot en met f).
b)
Interferentiecontrole van de CO-analysator
```

### eu-regulation-2017-1151 p-d7289a14241e41518a45bab6 (cited by lk-38fc2d97-61ae-4a2d-b176-3e027b4c0006)

```text
Water en CO2 kunnen interfereren met de metingen van de CO-analysator. Daarom wordt een CO2-ijkgas met een concentratie van 80 tot 100 % van de volledige schaal in het maximumwerkingsgebied van de CO2-analysator die bij de test wordt gebruikt, door water op kamertemperatuur geleid en wordt de respons van de analysator genoteerd. De analysatorrespons mag niet meer dan 2 % van de tijdens de normale test op de weg verwachte gemiddelde CO-concentratie bedragen, of ± 50 ppm (de grootste waarde is van toepassing). De interferentiecontroles op H2O en CO2 kunnen in afzonderlijke procedures worden verricht. Indien de voor de interferentiecontroles gebruikte H2O en CO2-niveaus hoger zijn dan de tijdens de test verwachte maximumniveaus, moet elke waargenomen interferentiewaarde worden verlaagd door deze waarde te vermenigvuldigen met het quotiënt van de verwachte maximumconcentratie tijdens de test en de bij deze test daadwerkelijk gebruikte concentratie. Bij de afzonderlijke interferentiecontroles mogen H2O-concentraties worden gebruikt die lager zijn dan de tijdens de test verwachte maximumconcentratie, mits de waargenomen H2O-interferentie wordt verhoogd door deze waarde te vermenigvuldigen met het quotiënt van de verwachte maximumconcentratie aan H2O tijdens de test en de bij deze test daadwerkelijk gebruikte concentratie. De som van de twee bijgestelde interferentiewaarden moet voldoen aan de in dit punt gespecificeerde tolerantie.
c)
Dempingscontrole van de NOX-analysator
De twee relevante gassen voor CLD- en HCLD-analysatoren zijn CO2 en waterdamp. De dempingsreactie op deze gassen is evenredig met de concentratie. Een test bepaalt de demping bij de hoogste verwachte concentraties tijdens de test. Als de CLD- en HCLD-analysatoren gebruikmaken van compensatiealgoritmen voor demping waarvoor meetinstrumenten voor H2O en/of CO2 worden gebruikt, wordt de demping beoordeeld terwijl deze analysatoren zijn ingeschakeld en de compensatiealgoritmen worden toegepast.
i)
Dempingscontrole voor CO2
Een CO2-ijkgas met een concentratie van 80 tot 100 % van het maximumwerkingsgebied wordt door de NDIR-analysator gevoerd; de CO2-waarde wordt geregistreerd als A. Het CO2-ijkgas wordt vervolgens verdund met ongeveer 50 % NO-ijkgas en door de NDIR en de CLD of HCLD gevoerd; de CO2- en NO-waarden worden respectievelijk geregistreerd als B en C. De CO2-gasstroom wordt vervolgens afgesloten en alleen het NO-ijkgas wordt door de CLD of HCLD gevoerd; de NO-waarde wordt geregistreerd als D. Het dempingspercentage wordt als volgt berekend:
waarbij
A
de met de NDIR gemeten onverdunde CO2-concentratie is [%];
B
de met de NDIR gemeten verdunde CO2-concentratie is [%];
C
de met de (H)CLD gemeten verdunde NO-concentratie is [ppm];
D
de met de (H)CLD gemeten onverdunde NO-concentratie is [ppm]
Met goedkeuring door de goedkeuringsinstantie zijn alternatieve methoden toegestaan voor het verdunnen van het CO2- en NO-ijkgas en het kwantificeren van de concentratie ervan, bijvoorbeeld dynamisch mengen.
ii)
Controle van de waterdemping
Deze controle is uitsluitend van toepassing op de meting van natte gasconcentraties. Voor de berekening van de waterdemping moet het NO-ijkgas met waterdamp worden verdund en moet de waterdampconcentratie van het gasmengsel stapsgewijs worden gebracht op de concentraties die tijdens een emissietest te verwachten zijn. Een NO-ijkgas met een concentratie van 80 tot 100 % van de volledige schaal in het normale werkingsgebied wordt door de (H)CLD gevoerd; de NO-waarde wordt geregistreerd als D. Het NO-ijkgas wordt door water op kamertemperatuur geleid en door de CLD of HCLD gevoerd; de NO-waarde wordt geregistreerd als Cb . De absolute werkdruk van de analysator en de watertemperatuur moeten worden bepaald en worden genoteerd als respectievelijk E en F. De verzadigde dampdruk van het mengsel bij de watertemperatuur van de bubbler (F) moet worden vastgesteld en als G worden genoteerd. De waterdampconcentratie van het mengsel H (in %) moet op de volgende wijze worden berekend:
```

### eu-regulation-2017-1151 p-22bf4d8e578f353eae712587 (context by lk-38fc2d97-61ae-4a2d-b176-3e027b4c0006)

```text
De verwachte concentratie van het verdunde NO-waterdamp-ijkgas wordt genoteerd als D e na als volgt te zijn berekend:
Voor dieseluitlaatgas moet de maximale tijdens de test te verwachten waterdampconcentratie in het uitlaatgas (in %) worden genoteerd als H m na te zijn geschat, uitgaande van een verhouding H/C in de brandstof van 1,8/1, op grond van de maximale CO2-concentratie in het uitlaatgas A met de volgende formule:
Het waterdempingspercentage wordt als volgt berekend:
waarbij
D e
de verwachte verdunde NO-concentratie is [ppm];
Cb
de gemeten verdunde NO-concentratie is [ppm];
H m
de maximumwaterdampconcentratie is [%];
H
de werkelijke waterdampconcentratie is [%]
iii)
Maximaal toelaatbare demping
De gecombineerde CO2- en waterdemping mag niet meer dan 2 % van de volledige schaal bedragen.
d)
Dempingscontrole voor NDUV-analysatoren
Koolwaterstoffen en water kunnen positief interfereren met NDUV-analysatoren door een soortgelijke respons als die van NOX te veroorzaken. De fabrikant van de NDUV-analysator gebruikt de volgende procedure om te controleren dat de dempingseffecten beperkt zijn:
i)
De analysator en de chiller moeten worden opgesteld overeenkomstig de gebruiksaanwijzingen van de fabrikant; aanpassingen moeten worden aangebracht om de prestaties van de analysator en de chiller te optimaliseren.
```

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

### eu-regulation-2017-1151 p-7fd06f37d0c512a2598be551 (cited by lk-38fc2d97-61ae-4a2d-b176-3e027b4c000b)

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

### eu-regulation-2017-1151 p-ad4d0d636350d943696a64fd (context by lk-38fc2d97-61ae-4a2d-b176-3e027b4c000b)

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

### eu-regulation-2017-1151 p-cbc43670140a62f83e6357ac (context by lk-6a1eae84-117c-4aeb-a773-3d507bf50005)

```text
—
tijdstip van omschakeling van het gasdebiet [s]
t10
—
tijdstip van 10 %-respons van de eindwaarde
t50
—
tijdstip van 50 %-respons van de eindwaarde
t90
—
tijdstip van 90 %-respons van de eindwaarde
Nog te bepalen
—
nog te bepalen
X
—
onafhankelijke variabele of referentiewaarde
x min
—
minimumwaarde
```

### eu-regulation-2017-1151 p-30125e113b34aa1e9b9b3ef1 (cited by lk-6a1eae84-117c-4aeb-a773-3d507bf50005)

```text
Y
—
afhankelijke variabele of gemeten waarde
3. LINEARITEITSVERIFICATIE
3.1. Algemeen
De nauwkeurigheid en lineariteit van de analysatoren, debietmeetinstrumenten, sensoren en signalen moeten voldoen aan internationale of nationale normen. Eventuele sensoren en signalen die niet rechtstreeks traceerbaar zijn, bv. vereenvoudigde debietmeetinstrumenten, worden bij wijze van alternatief gekalibreerd met behulp van rollenbank-laboratoriumapparatuur die is gekalibreerd aan de hand van internationale of nationale normen.
3.2. Lineariteitsvoorschriften
Alle analysatoren, debietmeetinstrumenten, sensoren en signalen moeten voldoen aan de lineariteitsvoorschriften van tabel A5/1. Indien het luchtdebiet, het brandstofdebiet, de lucht-brandstofverhouding of het uitlaatgasmassadebiet wordt gemeten door de ECU, moet het berekende uitlaatgasmassadebiet voldoen aan de lineariteitsvoorschriften van tabel A5/1.
Tabel A5/1
Lineariteitsvoorschriften voor meetparameters en meetsystemen
Meetparameter/meetsysteem
Helling
a 1
Standaardfout van de schatting
SEE
Determinatiecoëfficiënt r 2
Brandstofdebiet (1)
≤ 1 % xmax
0,98 – 1,02
≤ 2 % van xmax
```

### eu-regulation-2017-1151 p-45d320e7ba7c16be1869252c (context by lk-6a1eae84-117c-4aeb-a773-3d507bf50005, lk-6a1eae84-117c-4aeb-a773-3d507bf50006)

```text
≥ 0,990
Luchtdebiet15
≤ 1 % xmax
0,98 – 1,02
≤ 2 % van xmax
≥ 0,990
Uitlaatgasmassadebiet
≤ 2 % xmax
0,97 – 1,03
≤ 3 % van xmax
≥ 0,990
Gasanalysatoren
≤ 0,5 % max
0,99 – 1,01
≤ 1 % van xmax
≥ 0,998
Koppel (2)
≤ 1 % xmax
0,98 – 1,02
≤ 2 % van xmax
```

### eu-regulation-2017-1151 p-85596a944399e48a942542a5 (cited by lk-6a1eae84-117c-4aeb-a773-3d507bf50006, lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0007)

```text
≥ 0,990
PN-analysatoren (3)
≤ 5 % xmax
0,85 – 1,15 (4)
≤ 10 % van xmax
≥ 0,950
(1)
Facultatief om het uitlaatgasmassadebiet te bepalen.
(2)
Optionele parameter.
(3)
De lineariteitscontrole wordt geverifieerd met roetachtige deeltjes, zoals gedefinieerd in punt 6.2. van dit aanhangsel.
(4)
Te actualiseren op basis van overzichten van foutvoortplanting en -traceerbaarheid.
3.3. Frequentie van de lineariteitscontrole
Naleving van de lineariteitsvoorschriften van punt 3.2 moet worden gecontroleerd:
a)
voor elke gasanalysator ten minste om de twaalf maanden, en na iedere systeemreparatie, onderdeelvervanging of wijziging die de kalibratie zou kunnen beïnvloeden;
b)
voor andere relevante instrumenten zoals PN-analysatoren, uitlaatgasmassadebietmeters en traceerbaar gekalibreerde sensoren, telkens wanneer schade wordt vastgesteld overeenkomstig de interne inspectieprocedures of door de fabrikant van de apparatuur, maar niet meer dan één jaar vóór de eigenlijke test.
```

### eu-regulation-2017-1151 p-d7850e9fdce69134518dfc1a (cited by lk-6a1eae84-117c-4aeb-a773-3d507bf50006, lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0007, lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0008)

```text
De lineariteitvoorschriften van punt 3.2 voor sensoren of ECU-signalen die niet rechtstreeks traceerbaar zijn, worden voor elke PEMS-voertuigopstelling met een traceerbaar gekalibreerde meetvoorziening op de rollenbank uitgevoerd.
3.4. Procedure voor lineariteitscontrole
3.4.1. Algemene voorschriften
De relevante analysatoren, instrumenten en sensoren moeten worden teruggebracht tot hun normale rijklare toestand volgens de aanbevelingen van de fabrikant. De analysatoren, instrumenten en sensoren moeten worden gebruikt bij de voor hen vastgestelde temperatuur, druk en stroom.
3.4.2. Algemene werkwijze
De lineariteit wordt gecontroleerd voor elk normaal werkingsgebied door middel van de volgende stappen:
a)
de analysator, het debietmeetinstrument of de sensor wordt op nul gezet door middel van een nulsignaal. Voor gasanalysatoren wordt gezuiverde synthetische lucht of stikstof in de analysatorpoort geleid via een gastraject dat zo rechtstreeks en kort mogelijk is;
b)
de analysator, het debietmeetinstrument of de sensor wordt geijkt door middel van een ijksignaal. Voor gasanalysatoren wordt een passend ijkgas in de analysatorpoort geleid via een gastraject dat zo rechtstreeks en kort mogelijk is;
c)
de nulprocedure van stap a) wordt herhaald;
d)
de lineariteit wordt gecontroleerd door ten minste tien ongeveer gelijkmatig verdeelde en geldige referentiewaarden (waaronder nul) in te voeren. De referentiewaarden voor de concentratie van componenten, het uitlaatgasmassadebiet en andere relevante parameters worden zodanig gekozen dat zij voldoen aan de tijdens de emissietests verwachte waarden. Voor metingen van het uitlaatgasmassadebiet mogen referentiepunten van minder dan 5 % van de maximale kalibratiewaarde worden uitgesloten van de lineariteitscontrole;
e)
Voor gasanalysatoren worden bekende gasconcentraties overeenkomstig punt 5 in de analysatorpoort geleid. Er moet voldoende tijd worden gegeven voor stabilisatie van het signaal. Voor deeltjesaantalanalysatoren moet de deeltjesaantalconcentratie ten minste twee keer de aantoonbaarheidsgrens bedragen (gedefinieerd in punt 6.2).
f)
de waarden die worden beoordeeld, en, indien nodig, de referentiewaarden, moeten worden geregistreerd met een constante frequentie van een meervoud van 1,0 Hz gedurende 30 seconden (60 seconden voor deeltjesaantalanalysatoren).
g)
aan de hand van de rekenkundige gemiddelden tijdens die 30 seconden (of 60 s) worden de parameters van de lineaire regressie volgens de kleinste-kwadratenmethode berekend, met de best passende formule, namelijk:
```

### eu-regulation-2017-1151 p-ff291e2501dae38ec6048bca (context by lk-6a1eae84-117c-4aeb-a773-3d507bf50008, lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba05)

```text
Facultatief om het uitlaatgasmassadebiet te bepalen
(4)
Het voorschrift is alleen van toepassing op de snelheidssensor; indien de voertuigsnelheid wordt gebruikt om parameters als de versnelling, het product van snelheid en positieve versnelling, of de relatieve positieve versnelling (RPA, relative positive acceleration) te bepalen, moet het snelheidssignaal een nauwkeurigheid van 0,1 % boven de 3 km/h en een bemonsteringsfrequentie van 1 Hz hebben. Aan dit nauwkeurigheidsvoorschrift kan worden voldaan door gebruik te maken van een signaal voor de draaisnelheid van de wielen.
Aanhangsel 6
Validering van het PEMS en niet-traceerbaar uitlaatgasmassadebiet
1. INLEIDING
Dit aanhangsel bevat de voorschriften om onder veranderende omstandigheden de functionaliteit van het geïnstalleerde PEMS te valideren, alsmede de juistheid van het uitlaatgasmassadebiet verkregen van niet-traceerbare uitlaatgasmassadebietmeters of berekend aan de hand van ECU-signalen.
2. SYMBOLEN, PARAMETERS EN EENHEDEN
a 0
—
y-intercept van de regressielijn
a 1
—
helling van de regressielijn
r 2
—
determinatiecoëfficiënt
x
—
werkelijke waarde van het referentiesignaal
```

### eu-regulation-2017-1151 p-dfdace1507fa445cc1e9d761 (cited by lk-6a1eae84-117c-4aeb-a773-3d507bf50008)

```text
y
—
werkelijke waarde van het te valideren signaal
3. VALIDERINGSPROCEDURE VOOR HET PEMS
3.1. Frequentie van de PEMS-validering
Aanbevolen wordt de correcte installatie van een PEMS op een voertuig te valideren via vergelijking met in het laboratorium geïnstalleerde uitrusting bij een rollenbanktest, hetzij vóór de RDE-test, hetzij, als alternatief, na de voltooiing van een test. Voor tests die worden uitgevoerd tijdens de typegoedkeuring is de valideringstest verplicht.
3.2. PEMS-valideringsprocedure
3.2.1. Installatie van het PEMS
Het PEMS wordt geïnstalleerd en voorbereid overeenkomstig de voorschriften van aanhangsel 4. De installatie van het PEMS mag niet worden gewijzigd in de periode tussen de validering en de RDE-test.
3.2.2. Testomstandigheden
De valideringstest wordt verricht op een rollenbank en dit gebeurt, voor zover mogelijk, onder typegoedkeuringsomstandigheden overeenkomstig de voorschriften van VN-Reglement nr. 154. Aanbevolen wordt om de uitlaatgasstroom die tijdens de valideringstest door het PEMS wordt onttrokken, terug te leiden naar de CVS. Indien dit niet mogelijk is, worden de CVS-uitslagen gecorrigeerd voor de onttrokken uitlaatgasmassa. Indien het uitlaatgasmassadebiet is gevalideerd met een uitlaatgasmassadebietmeter, wordt een kruiscontrole aanbevolen van de massadebietmetingen met gegevens afkomstig van een sensor of de ECU.
3.2.3. Gegevensanalyse
De totale emissies per afstand [g/km] gemeten met laboratoriumapparatuur worden berekend overeenkomstig VN-Reglement nr. 154. De emissies zoals gemeten met het PEMS worden berekend overeenkomstig aanhangsel 7, bij elkaar opgeteld om de totale massa van de verontreinigende stoffen [g] te verkrijgen, en vervolgens gedeeld door de testafstand [km] zoals verkregen van de rollenbank. De totale massa aan verontreinigende stoffen per afstand [g/km], zoals bepaald door het PEMS en door het referentielaboratoriumsysteem, wordt geëvalueerd aan de hand van de voorschriften van punt 3.3. Voor de validatie van metingen van NOX-emissies wordt een vochtigheidscorrectie toegepast overeenkomstig VN-Reglement nr. 154.
3.3. Toegestane toleranties voor de PEMS-validering
De resultaten van de PEMS-validering moeten voldoen aan de voorschriften van tabel A6/1. Indien een toegestane tolerantie wordt overschreden, wordt een corrigerende maatregel genomen en wordt de PEMS-validering herhaald.
Tabel A6/1
Toegestane toleranties
Parameter [eenheid]
Toegestane absolute tolerantie
Afstand [km] (1)
```

### eu-regulation-2017-1151 p-fe7a0a3fc7a2ed79ee3c27db (context by lk-6a1eae84-117c-4aeb-a773-3d507bf50008, lk-6a1eae84-117c-4aeb-a773-3d507bf50009)

```text
250 m van de laboratoriumstandaard
THC (2) [mg/km]
15 mg/km of 15 % van de laboratoriumstandaard, waarbij de grootste waarde van toepassing is
CH4 (3) [mg/km]
15 mg/km of 15 % van de laboratoriumstandaard, waarbij de grootste waarde van toepassing is
NMHC (3) [mg/km]
20 mg/km of 20 % van de laboratoriumstandaard, waarbij de grootste waarde van toepassing is
PN (3) [#/km]
8•1010 p/km of 42 % van de laboratoriumstandaard (3), waarbij de grootste waarde van toepassing is
CO (3) [mg/km]
100 mg/km of 15 % van de laboratoriumstandaard, waarbij de grootste waarde van toepassing is
CO2 [g/km]
10 g/km of 7,5 % van de laboratoriumstandaard, waarbij de grootste waarde van toepassing is
NOX (3) [mg/km]
10 mg/km of 12,5 % van de laboratoriumstandaard, waarbij de grootste waarde van toepassing is
(1)
Alleen van toepassing als de voertuigsnelheid door de ECU wordt bepaald; om aan de toegestane tolerantie te voldoen, is het toegestaan de ECU-snelheidsmetingen van het voertuig op basis van de resultaten van de valideringstest aan te passen
(2)
Parameter alleen verplicht indien meting vereist voor naleving van de grenswaarden.
(3)
```

### eu-regulation-2017-1151 p-5a018f86d9be1cc544310768 (cited by lk-6a1eae84-117c-4aeb-a773-3d507bf50009, lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000a)

```text
PMP-systeem
4. VALIDERINGSPROCEDURE VOOR HET UITLAATGASMASSADEBIET BEPAALD DOOR NIET-TRACEERBARE INSTRUMENTEN EN SENSOREN
4.1. Frequentie van de validering
De lineariteit van niet-traceerbare uitlaatgasmassadebietmeters of het uitlaatgasmassadebiet die is berekend aan de hand van niet-traceerbare sensoren of ECU-signalen moet niet alleen voldoen aan de lineariteitsvoorschriften van punt 3 van aanhangsel 5 onder stationaire omstandigheden, maar moet ook worden gevalideerd onder veranderende omstandigheden voor elk testvoertuig met behulp van een gekalibreerde uitlaatgasmassadebietmeter of het CVS.
4.2. Valideringsprocedure
De validering moet worden uitgevoerd op een rollenbank onder typegoedkeuringsomstandigheden, voor zover van toepassing op hetzelfde voertuig dat wordt gebruikt voor de RDE-test. Als referentie wordt een traceerbaar gekalibreerde debietmeter gebruikt. De omgevingstemperatuur moet vallen binnen de waarden die zijn vastgesteld in punt 5.1 van deze bijlage. De installatie van de uitlaatgasmassadebietmeter en de uitvoering van de test moeten voldoen aan de voorschriften van punt 3.4.3 van aanhangsel 4.
De volgende berekeningsstappen moeten worden genomen om de lineariteit te valideren:
a)
Het te valideren signaal en het referentiesignaal moeten in de tijd worden gecorrigeerd door, voor zover van toepassing, te voldoen aan de voorschriften van punt 3 van aanhangsel 7.
b)
Punten onder 10 % van de maximale debietwaarde worden uitgesloten van de verdere analyse.
c)
Bij een constante frequentie van ten minste 1,0 Hz moeten het te valideren signaal en het referentiesignaal met elkaar in verband worden gebracht met behulp van de best passende vergelijking die luidt als volgt:
waarbij
y
de werkelijke waarde van het te valideren signaal
a 1
de helling van de regressielijn is;
x
de werkelijke waarde van het referentiesignaal
```

### eu-regulation-2017-1151 p-731f45ce06b4fbeb59e4acc7 (cited by lk-6a1eae84-117c-4aeb-a773-3d507bf50009, lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000a)

```text
a 0
het y-afsnijpunt van de regressierechte is;
Voor elke meetparameter en elk meetsysteem moet de standaardfout van de schatting (SEE) van y over x en de determinatiecoëfficiënt (r 2) worden berekend.
d)
de parameters van de lineaire regressie moeten voldoen aan de voorschriften van tabel A6/2.
4.3. Voorschriften
Er moet aan de lineariteitsvoorschriften van tabel A6/2 worden voldaan. Indien een toegestane tolerantie wordt overschreden, wordt een corrigerende maatregel genomen en wordt de validering herhaald.
Tabel A6/2
Lineariteitsvoorschriften voor berekend en gemeten uitlaatgasmassadebiet
Meetparameter/ meetsysteem
a 0
Helling a 1
Standaardfout van de schatting SEE
Determinatiecoëfficiënt
r 2
Uitlaatgasmassadebiet
0,0 ± 3,0 kg/h
1,00 ± 0,075
≤ 10 % max
≥ 0,90
```

### eu-regulation-2017-1151 p-297dc6cb4c43de65e2e27423 (context by lk-6ac863fc-875e-4e72-a1c9-30ca9e48000c)

```text
Op verzoek stelt de typegoedkeuringsinstantie de in de punten 7.7.2.1 en 7.7.2.2 genoemde informatie binnen 10 dagen kosteloos ter beschikking aan derden of aan de Commissie. De typegoedkeuringsinstantie stelt op verzoek eveneens de in de punten 7.7.2.1 en 7.7.2.2 genoemde informatie ter beschikking aan anderen tegen een redelijke en evenredige vergoeding, die een verzoeker met een gerechtvaardigd belang er niet van weerhoudt om de informatie in kwestie op te vragen en die niet meer bedraagt dan de interne kosten van de instantie om de gevraagde informatie beschikbaar te stellen.
▼M6
Aanhangsel 1
Wanneer naar “draagbaar emissiemeetsysteem” of “PEMS” wordt verwezen, zijn de voorschriften van bijlage 4 bij VN-Reglement nr. 168 ( 28 ) van toepassing.
▼M5
Aanhangsel 2
Voorbehouden
Aanhangsel 3
Voorbehouden
Aanhangsel 4
Testprocedure voor het testen van voertuigemissies met een draagbaar emissiemeetsysteem (PEMS)
Testprocedure voor het testen van voertuigemissies met een draagbaar emissiemeetsysteem (PEMS)
1. INLEIDING
Dit aanhangsel geeft een beschrijving van de testprocedure ter bepaling van de verontreinigende emissies van lichte personen- en bedrijfsvoertuigen met behulp van een draagbaar emissiemeetsysteem.
2. SYMBOLEN, PARAMETERS EN EENHEDEN
p e
—
druk na leegpompen [kPa]
qvs
—
```

### eu-regulation-2017-1151 p-df2ccfb111077476f6f326e0 (cited by lk-6ac863fc-875e-4e72-a1c9-30ca9e48000c)

```text
volumedebiet van het systeem [l/min]
ppmC1
—
delen per miljoen koolstofequivalent
V s
—
systeemvolume [l]
3. ALGEMENE VOORSCHRIFTEN
3.1. PEMS
De test moet worden uitgevoerd met een PEMS dat bestaat uit de in de punten 3.1.1 tot en met 3.1.5 vastgestelde onderdelen. Indien van toepassing kan een verbinding met de ECU van het voertuig worden gemaakt voor het bepalen van de relevante parameters van de motor en van het voertuig zoals vastgesteld in punt 3.2.
3.1.1. Analysatoren voor het bepalen van de concentratie van verontreinigende stoffen in het uitlaatgas.
3.1.2. Een of meerdere instrumenten of sensoren om het uitlaatgasmassadebiet te meten of te bepalen.
3.1.3. Een GNSS-ontvanger om de positie, de hoogte en de snelheid van het voertuig te bepalen.
3.1.4. Eventuele sensoren en andere apparaten die geen deel uitmaken van het voertuig, bv. voor het meten van de omgevingstemperatuur, relatieve vochtigheid en luchtdruk.
3.1.5. Een van het voertuig onafhankelijke energiebron voor de aandrijving van het PEMS.
3.2. Testparameters
De in tabel A4/1 vastgestelde parameters worden gemeten bij een constante frequentie van 1,0 Hz of hoger en geregistreerd en gerapporteerd overeenkomstig de voorschriften van punt 10 van aanhangsel 7 bij een bemonsteringsfrequentie van 1,0 Hz. Indien ECU-parameters verkregen zijn, kunnen deze worden verkregen met aanzienlijk hogere frequentie, maar moet de registratiefrequentie 1,0 Hz zijn. De PEMS-analysatoren, debietmeetinstrumenten en sensoren moeten voldoen aan de voorschriften van de aanhangsels 5 en 6.
Tabel A4/1
Testparameters
Parameter
```

### eu-regulation-2017-1151 p-3e866a8894e4cec444d4a54a (context by lk-6ac863fc-875e-4e72-a1c9-30ca9e48000c)

```text
Aanbevolen eenheid
Bron (1)
THC-concentratie (2) (3) (indien van toepassing)
ppm C1
Analysator
CH4-concentratie (1), (2), (3) (indien van toepassing)
ppm C1
Analysator
NMHC-concentratie (1), (2), (3) (indien van toepassing)
ppm C1
Analysator (4)
CO-concentratie (1), (2), (3)
MRI
Analysator
CO2-concentratie (2)
MRI
Analysator
NOX-concentratie (2), (3)
MRI
Analysator (5)
```

### eu-regulation-2017-1151 p-ba7e0e48265d3d28b05a742d (context by lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0006)

```text
3
1
van 8 tot en met 10
4
1
van 11 tot en met 49
NT = 3 + 0,1 × N (2)
2
meer dan 49
NT = 0,15 × N (2)
3
(1)
NT wordt afgerond tot op het eerstvolgende hogere gehele getal
(2)
Wanneer een PEMS-testfamilie uit slechts een voertuigemissietype bestaat, beslist de typegoedkeuringsinstantie of het voertuig wordt getest met warme of koude start.
3.5. Rapportage voor typegoedkeuring
3.5.1. De voertuigfabrikant geeft een volledige beschrijving van de PEMS-testfamilie, die de technische criteria als beschreven in punt 3.3.1.2 omvat, en dient deze in bij de typegoedkeuringsinstantie.
3.5.2. De fabrikant verleent een uniek identificatienummer van het formaat MS-OEM-X-Y aan de PEMS-testfamilie en deelt dit mee aan de typegoedkeuringsinstantie. Hierbij staat MS voor het nummer van de lidstaat die de EG-typegoedkeuring heeft verleend ( 24 ), OEM voor de fabrikant (drie letters), X voor het volgnummer van de oorspronkelijke PEMS-testfamilie en Y voor de variabele van de verlengingen (beginnend met 0 voor een PEMS-testfamilie die nog niet is uitgebreid).
3.5.3. De typegoedkeuringsinstantie en de voertuigfabrikant houden op basis van emissietypegoedkeuringsnummers een lijst bij van voertuigemissietypen die deel uitmaken van een PEMS-testfamilie. Voor elk emissietype moeten ook alle overeenkomstige combinaties van voertuigtypegoedkeuringsnummers, typen, varianten en uitvoeringen zoals omschreven in de delen 0.10 en 0.2 van het EG-conformiteitscertificaat van het voertuig worden verstrekt.
3.5.4. De typegoedkeuringsinstantie en de voertuigfabrikant houden een lijst bij van voertuigemissietypen die zijn gekozen voor PEMS-tests teneinde een PEMS-testfamilie te valideren overeenkomstig punt 3.4, die ook de nodige informatie bevat over de wijze waarop aan de selectiecriteria van punt 3.4.3 is voldaan. In deze lijst wordt ook vermeld of de bepalingen van punt 3.4.1.3 voor een bepaalde PEMS-test zijn toegepast.
```

### eu-regulation-2017-1151 p-08a12801b0401fb0fc0d79a5 (cited by lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0006)

```text
3.6. Afrondingsvoorschriften:
Afronding van de gegevens in het gegevensuitwisselingsdossier zoals gedefinieerd in aanhangsel 7, deel 10, is niet toegestaan. In het voorbewerkingsdossier mogen de gegevens worden afgerond tot dezelfde grootteorde als de nauwkeurigheid van de meting van een respectieve parameter.
De tussentijdse en eindresultaten van de emissietest zoals berekend in aanhangsel 11 moeten in één stap worden afgerond op het aantal cijfers achter de komma dat is vermeld in de toepasselijke emissienorm plus één extra significant cijfer. Eerdere stappen in de berekeningen mogen niet worden afgerond.
4. PRESTATIEVOORSCHRIFTEN VOOR INSTRUMENTEN
De instrumenten die worden gebruikt voor RDE-tests moeten voldoen aan de voorschriften in aanhangsel 5. Op verzoek van de instanties toont de tester aan dat de gebruikte instrumenten voldoen aan de voorschriften van aanhangsel 5.
5. TESTOMSTANDIGHEDEN
Alleen RDE-tests die aan de voorschriften van dit deel voldoen, worden als geldig aanvaard. Tests die worden verricht buiten de in dit deel gespecificeerde testomstandigheden worden als ongeldig beschouwd, tenzij anders vermeld.
5.1. Omgevingsomstandigheden
De test wordt uitgevoerd onder de in dit deel vastgestelde omgevingsomstandigheden. De omgevingsomstandigheden worden „uitgebreid” wanneer ten minste een van de omstandigheden ten aanzien van de temperatuur of hoogte wordt uitgebreid. De factor voor uitgebreide omstandigheden zoals gedefinieerd in punt 7.5 wordt slechts éénmaal toegepast, zelfs indien beide omstandigheden in dezelfde periode worden uitgebreid. Onverminderd de inleidende alinea van dit deel, geldt dat indien een deel van de test of de gehele test buiten de uitgebreide omstandigheden is verricht, de test slechts ongeldig is indien de definitieve emissies zoals berekend in aanhangsel 11 hoger zijn dan de toepasselijke emissiegrenswaarden. Deze voorwaarden luiden als volgt:
Voor typegoedkeuringen met de letters EA in bijlage I, aanhangsel 6, tabel 1:
Gematigde hoogteomstandigheden:
hoogte van niet meer dan 700 meter boven de zeespiegel.
Uitgebreide hoogteomstandigheden:
hoogte van meer dan 700 meter boven de zeespiegel en niet meer dan 1300 meter boven de zeespiegel.
Gematigde temperatuursomstandigheden:
minstens 273,15 K (0 °C) en hoogstens 303,15 K (30 °C).
Uitgebreide temperatuursomstandigheden:
minstens 266,15 K (–7 °C) en minder dan 273,15 K (0 °C) of meer dan 303,15 K (30 °C) en hoogstens 308,15 K (35 °C).
Voor typegoedkeuringen met de letters EB en EC in bijlage I, aanhangsel 6, tabel 1:
Gematigde hoogteomstandigheden:
```

### eu-regulation-2017-1151 p-0aa58b5cec77e8d379f4544c (context by lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0006)

```text
hoogte van niet meer dan 700 meter boven de zeespiegel.
Uitgebreide hoogteomstandigheden:
hoogte van meer dan 700 meter boven de zeespiegel en niet meer dan 1300 meter boven de zeespiegel.
Gematigde temperatuursomstandigheden:
minstens 273,15 K (0 °C) en hoogstens 308,15 K (35 °C).
Uitgebreide temperatuursomstandigheden:
minstens 266,15 K (–7 °C) en minder dan 273,15 K (0 °C) of meer dan 308,15 K (35 °C) en hoogstens 311,15 K (38 °C).
5.2. Dynamische omstandigheden van de rit
De dynamische omstandigheden omvatten de werking van de weghelling, tegenwind en het dynamisch rijgedrag (acceleraties, vertragingen) en ondersteunende systemen op het energieverbruik en de emissies van het testvoertuig. De validatie van de rit voor de dynamische omstandigheden wordt gecontroleerd nadat de test is voltooid, met gebruikmaking van de geregistreerde gegevens. Deze controle wordt in twee stappen uitgevoerd:
STAP i: het overschot of tekort aan dynamisch rijgedrag tijdens de rit wordt gecontroleerd met behulp van de in aanhangsel 9 beschreven methoden;
STAP ii: Indien de rit op grond van de controles van STAP ii als geldig worden aangemerkt, worden de in de aanhangsels 8 en 10 vastgelegde methoden toegepast om de geldigheid van de rit te toetsen.
5.3. Toestand van het voertuig en werking
5.3.1. Toestand van het voertuig
Het voertuig, met inbegrip van de emissiegerelateerde componenten, moet zich in goede mechanische staat bevinden, ingereden zijn en vóór de test ten minste 3 000 km hebben afgelegd. De kilometerstand en de ouderdom van het voor RDE-tests gebruikte voertuig moeten worden geregistreerd.
Alle voertuigen, in het bijzonder OVC-HEV’s, kunnen worden getest in eender welke selecteerbare modus, inclusief de modus voor het opladen van de accu. Op basis van de door de fabrikant verstrekte technische bewijzen en met het akkoord van de verantwoordelijke instantie hoeven de specifieke door de bestuurder selecteerbare modi voor heel bijzondere beperkte doeleinden niet in aanmerking te worden genomen (bv. onderhoudsmodus, racen, kruipmodus). Alle overige modi die voor het rijden worden gebruikt, worden in aanmerking genomen en in al deze modi moet voldaan worden aan de grenswaarden voor de gereguleerde emissies.
Wijzigingen die gevolgen hebben voor de aerodynamische eigenschappen van het voertuig zijn niet toegestaan, met uitzondering van de installatie van het PEMS. De bandentypen en -spanning moeten overeenstemmen met de aanbevelingen van de fabrikant van het voertuig. De bandenspanning wordt gecontroleerd vóór het voorconditioneren en indien nodig gecorrigeerd naar de aanbevolen waarden. Rijden met sneeuwkettingen is niet toegestaan.
Voertuigen mogen niet worden getest met een lege startaccu. Indien het voertuig problemen heeft om te starten, wordt de accu vervangen overeenkomstig de aanbevelingen van de voertuigfabrikant.
De testmassa van het voertuig bestaat uit de bestuurder, een getuige van de test (indien van toepassing), de testapparatuur, met inbegrip van de hulpmiddelen voor montage en energievoorziening en een eventuele kunstmatige lading. Zij ligt tussen de feitelijke massa van het voertuig en de toelaatbare maximummassa van het voertuig aan het begin van de test en mag niet toenemen tijdens de test.
Er mag niet met testvoertuigen worden gereden met de bedoeling om een positief of negatief resultaat voor een test te produceren door extreme rijpatronen die niet representatief zijn voor de normale gebruiksomstandigheden. Indien nodig mag de controle van het normale rijpatroon worden gebaseerd op deskundig inzicht of namens de typegoedkeuringsinstantie die goedkeuring verleent, door middel van kruiscorrelatie van signalen als temperatuur en debiet van het uitlaatgas en metingen van CO2, O2 enz. in combinatie met de voertuigsnelheid en -acceleratie, GNSS-gegevens en mogelijk nog andere voertuiggegevensparameters zoals het motortoerental, versnelling, of positie van het gaspedaal.
5.3.2. Conditionering van het voertuig voor PEMS-rit met koude start
```

### eu-regulation-2017-1151 p-3a1798405243001e563838ed (cited by lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0007, lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0008)

```text
waarbij
y de werkelijke waarde van het meetsysteem is;
a 1 de helling van de regressielijn is;
x de referentiewaarde is;
a 0 het y-afsnijpunt van de regressierechte is.
Voor elke meetparameter en elk meetsysteem moet de standaardfout van de schatting (SEE) van y over x en de determinatiecoëfficiënt (r 2) worden berekend.
h)
de parameters van de lineaire regressie moeten voldoen aan de voorschriften van tabel A5/1.
3.4.3. Voorschriften voor lineariteitscontrole op een rollenbank
Niet-traceerbare debietmeetinstrumenten, sensoren en ECU-signalen die niet rechtstreeks kunnen worden gekalibreerd volgens traceerbare normen, worden gekalibreerd op een rollenbank. De procedure voldoet, voor zover van toepassing, aan de voorschriften van VN-Reglement nr. 154. Indien nodig wordt het te kalibreren instrument of de te kalibreren sensor op het testvoertuig geïnstalleerd en gebruikt overeenkomstig de voorschriften van aanhangsel 4. De kalibratieprocedure voldoet waar mogelijk aan de voorschriften van punt 3.4.2 Er worden ten minste tien passende referentiewaarden gekozen zodat ten minste 90 % van de te verwachten maximumwaarde in de RDE-test wordt bestreken.
Indien een niet traceerba(a)r(e) debietmeetinstrument, sensor of ECU-signaal voor de bepaling van het uitlaatgasdebiet moet worden gekalibreerd, wordt een traceerbaar gekalibreerde referentie-uitlaatgasmassadebietmeter of de CVS aangesloten op de uitlaat van het voertuig. Er wordt voor gezorgd dat de uitlaatgassen van het voertuig nauwkeurig worden gemeten met de uitlaatgasmassadebietmeter overeenkomstig punt 3.4.3 van aanhangsel 4. De bediening van het voertuig bestaat eruit dat de gasklep constant in dezelfde stand blijft, bij een constante versnelling en een constante belasting van de rollenbank.
4. ANALYSATOREN VOOR HET METEN VAN GASVORMIGE COMPONENTEN
4.1. Toelaatbare soorten analysatoren
4.1.1. Standaardanalysatoren
De gasvormige componenten worden gemeten met analysatoren zoals vastgesteld in punt 4.1.4, bijlage B5 bij VN-Reglement nr. 154. Indien een NDUV-analysator zowel NO als NO2 meet, is een NO2/NO-omzetter niet vereist.
4.1.2. Alternatieve analysatoren
Analysatoren die niet aan de ontwerpspecificaties van punt 4.1.1 voldoen, zijn toelaatbaar, mits zij voldoen aan de voorwaarden van punt 4.2. De fabrikant zorgt ervoor dat de alternatieve analysator gelijkwaardige of betere meetprestaties heeft vergeleken met een standaardanalysator bij de hele bandbreedte van concentraties van verontreinigende stoffen en bijkomende gassen die te verwachten zijn van voertuigen die worden gebruikt met toelaatbare brandstoffen onder matige en uitgebreide omstandigheden van geldige RDE-tests zoals omschreven in de punten 5, 6 en 7 van dit aanhangsel. Op verzoek verschaft de fabrikant van de analysator schriftelijk aanvullende informatie, waaruit blijkt dat de meetprestaties van de alternatieve analysator op een consistente en betrouwbare wijze overeenstemmen met de meetprestaties van de standaardanalysatoren. De aanvullende informatie omvat:
a)
een beschrijving van de theoretische basis en de technische componenten van de alternatieve analysator;
b)
```

### eu-regulation-2017-1151 p-75220963131c53002bbdbe12 (context by lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0008)

```text
een bewijs van de gelijkwaardigheid met de desbetreffende standaardanalysator zoals omschreven in punt 4.1.1 in de verwachte bandbreedte van de concentraties van verontreinigende stoffen en de omgevingsomstandigheden van de typegoedkeuringstest zoals gedefinieerd in VN-Reglement nr. 154 alsook een valideringstest zoals beschreven in punt 3 van aanhangsel 6 voor een voertuig met een elektrische-ontstekingsmotor en een compressieontstekingsmotor; de fabrikant van de analysator verstrekt een bewijs van de significantie van de gelijkwaardigheid binnen de toegestane toleranties die zijn vastgesteld in punt 3.3 van aanhangsel 6;
c)
een bewijs van de gelijkwaardigheid met de desbetreffende standaardanalysator zoals omschreven in punt 4.1.1, wat de invloed van de atmosferische druk op de meetprestaties van de analysator betreft; de demonstratietest bepaalt de respons op een ijkgas met een concentratie binnen het bereik van de analysator, teneinde de invloed te controleren van de atmosferische druk op matige en op uitgebreide hoogte als gedefinieerd in punt 5.2. Deze test kan worden uitgevoerd in een klimaatkamer met hoogteregeling;
d)
een bewijs van de gelijkwaardigheid met de respectieve standaardanalysatoren bedoeld in punt 4.1.1 tijdens ten minste drie tests op de weg die voldoen aan de voorschriften van dit aanhangsel;
e)
een bewijs dat de invloed van trillingen, versnellingen en omgevingstemperatuur op de afgelezen waarde van de analysator niet hoger is dan de geluidseisen voor analysatoren zoals beschreven in punt 4.2.4.
De goedkeuringsinstanties kunnen verzoeken om aanvullende informatie om de gelijkwaardigheid aan te tonen of goedkeuring te weigeren wanneer uit metingen blijkt dat de alternatieve analysator niet gelijkwaardig is aan een standaardanalysator.
4.2. Specificaties van de analysator
4.2.1. Algemeen
In aanvulling op de lineariteitsvoorschriften die voor elke analysator zijn vastgesteld in punt 3, moet de conformiteit van de typen analysatoren met de specificaties in de punten 4.2.2 tot en met 4.2.8 worden aangetoond door de fabrikant van de analysator. De analysatoren moeten een meetbereik en een responstijd hebben die het mogelijk maken om met voldoende nauwkeurigheid metingen te verrichten van de concentraties van de uitlaatgascomponenten volgens de toepasselijke emissienorm onder veranderende en stabiele omstandigheden. De gevoeligheid van de analysatoren voor schokken, trillingen, veroudering, variaties in temperatuur en luchtdruk, elektromagnetische storingen en andere effecten in verband met de werking van het voertuig en de analysator moet zo veel mogelijk worden beperkt.
4.2.2. Nauwkeurigheid
De nauwkeurigheid, gedefinieerd als de mate waarin de afgelezen waarde van de analysator afwijkt van de referentiewaarde, mag niet meer bedragen dan 2 % van de afgelezen waarde of 0,3 % van het volledige schaalbereik (de grootste waarde is van toepassing).
4.2.3. Precisie
De precisie, gedefinieerd als 2,5 maal de standaardafwijking van tien herhaalde responsen op een bepaald kalibratie- of ijkgas, mag niet groter zijn dan 1 % van de concentratie op de volledige schaal voor een meetbereik gelijk aan of meer dan 155 ppm (of ppmC1) en 2 % van de concentratie op de volledige schaal voor een meetbereik van minder dan 155 ppm (of ppmC1).
4.2.4. Ruis
De ruis mag niet meer bedragen dan 2 % van de volledige schaal. Elk van de tien meetperioden wordt onderbroken door een interval van 30 seconden, waarin de analysator wordt blootgesteld aan een geschikt ijkgas. Vóór elke bemonsteringsperiode en vóór elke ijkingsperiode moet voldoende tijd worden geboden om de analysator en de bemonsteringsleidingen door te blazen.
4.2.5. Nulresponsverloop
Het nulresponsverloop – gedefinieerd als de gemiddelde respons op een nulgas gedurende een periode van ten minste 30 seconden– moet voldoen aan de specificaties in tabel A5/2.
4.2.6. IJkresponsverloop
```

### eu-regulation-2017-1151 p-3b486b5dd9e647e4fe5821d4 (context by lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000a)

```text
Aanhangsel 7
Bepaling van de momentane verdampingsemissies
1. INLEIDING
In dit aanhangsel wordt de procedure beschreven voor het bepalen van de momentane massa en de deeltjesaantalemissies [g/s; #/s], na toepassing van de regels voor gegevensconsistentie van aanhangsel 4. De momentane massa en de deeltjesaantalemissies zullen vervolgens worden gebruikt voor de evaluatie van een RDE-testrit en de berekening van het definitieve emissieresultaat zoals beschreven in aanhangsel 11.
2. SYMBOLEN, PARAMETERS EN EENHEDEN
α
—
molaire waterstofverhouding (H/C)
β
—
molaire koolstofverhouding (C/C)
γ
—
molaire zwavelverhouding (S/C)
δ
—
molaire stikstofverhouding (N/C)
Δtt,i
—
omzettingstijd t van de analysator [s]
```

### eu-regulation-2017-1151 p-9e90bed2caff4c7836af3070 (context by lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000b)

```text
momentaan uitlaatgasmassadebiet [kg/s]
q mf,i
—
momentaan brandstofmassadebiet [kg/s]
q m,r
—
ruw-uitlaatgasmassadebiet [kg/s]
r
—
kruiscorrelatiecoëfficiënt
r2
—
determinatiecoëfficiënt
r h
—
koolwaterstofresponsfactor
u gas
—
u-waarde van de uitlaatgascomponent „gas”
3. TIJDSCORRECTIE VAN PARAMETERS
```

### eu-regulation-2017-1151 p-5c4221d6f38a98f779221889 (cited by lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000b)

```text
Voor de correcte berekening van emissies per afstand worden de geregistreerde sporen van concentraties van componenten, het uitlaatgasmassadebiet, de voertuigsnelheid en andere voertuiggegevens in de tijd gecorrigeerd. Om de tijdscorrectie te vergemakkelijken, gebeurt de registratie van de gegevens die aan de tijdsalignering worden onderworpen hetzij in een enkele gegevensregistratievoorziening, hetzij met een gesynchroniseerde tijdstempel overeenkomstig punt 5.1 van aanhangsel 4. De tijdscorrectie en de tijdsalignering van de parameters worden uitgevoerd in de volgorde beschreven in de punten 3.1 tot en met 3.3.
3.1. Tijdscorrectie van concentraties van componenten
De geregistreerde sporen van concentraties van componenten worden in de tijd gecorrigeerd door een inverse schuifbewerking overeenkomstig de omzettingstijden van de respectieve analysatoren. De omzettingstijd van de analysatoren wordt bepaald overeenkomstig punt 4.4 van aanhangsel 5:
waarbij
c i,c
de in de tijd gecorrigeerde concentratie van bestanddeel i als functie van tijd t is;
c i,r
de ruwe concentratie van bestanddeel i als functie van tijd t is;
Δtt,i
de omzettingstijd t van de analysator die bestanddeel i meet, is.
3.2. Tijdscorrectie van het uitlaatgasmassadebiet
Het uitlaatgasmassadebiet dat wordt gemeten met een uitlaatgasdebietmeter wordt in de tijd gecorrigeerd door een inverse schuifbewerking overeenkomstig de omzettingstijd van de uitlaatgasmassadebietmeter. De omzettingstijd van de massadebietmeter wordt bepaald overeenkomstig punt 4.4 van aanhangsel 5:
waarbij
q m,c
het in de tijd gecorrigeerde uitlaatgasmassadebiet als functie van tijd t is;
q m,r
het rauwe uitlaatgasmassadebiet als functie van tijd t is;
Δtt,m
de omzettingstijd t van de uitlaatgasmassadebietmeter is.
Indien het uitlaatgasmassadebiet wordt vastgesteld op basis van de gegevens van de ECU of een sensor, moet een extra omzettingstijd in overweging worden genomen en verkregen door kruiscorrelatie tussen het berekende uitlaatgasmassadebiet en het uitlaatgasmassadebiet dat is gemeten overeenkomstig punt 4 van aanhangsel 6.
```

### eu-regulation-2017-1151 p-a7206639b90f7b1f654a9710 (context by lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000b)

```text
3.3. Tijdsalignering van voertuiggegevens
Andere gegevens verkregen van een sensor of de ECU moeten in de tijd worden gealigneerd door kruiscorrelatie met geschikte emissiegegevens (bv. concentraties van componenten).
3.3.1. Voertuigsnelheid uit verschillende bronnen
Om de voertuigsnelheid in de tijd te aligneren met het uitlaatgasmassadebiet, is het in de eerste plaats noodzakelijk om één geldig snelheidsspoor vast te stellen. Wanneer de voertuigsnelheid wordt verkregen uit verschillende bronnen (bv. GNSS, een sensor of de ECU) moeten de snelheidswaarden in de tijd worden gealigneerd door kruiscorrelatie.
3.3.2. Voertuigsnelheid met het uitlaatgasmassadebiet
De voertuigsnelheid moet worden gealigneerd met het uitlaatgasmassadebiet door middel van kruiscorrelatie tussen het uitlaatgasmassadebiet en het product van de voertuigsnelheid en de positieve versnelling.
3.3.3. Overige signalen
De tijdsalignering van de signalen waarvan de waarden langzaam veranderen binnen een kleine bandbreedte, bv. omgevingstemperatuur, mag worden weggelaten.
4. EMISSIEMETINGEN BIJ STILSTAANDE VERBRANDINGSMOTOR
Eventuele metingen van momentane emissies of het uitlaatgasdebiet die zijn verkregen terwijl de verbrandingsmotor is uitgeschakeld, worden geregistreerd in het gegevensuitwisselingsdossier.
5. CORRECTIE VAN GEMETEN WAARDEN
▼M6
5.1. Verloopcorrectie
De verloopcorrectie wordt berekend overeenkomstig punt 5.0 van bijlage 7 bij VN-Reglement nr. 168.
▼M5
5.2. Droog-natcorrectie
Bij metingen op droge basis worden de gemeten concentraties omgezet naar een natte basis met de volgende formule:
waarbij
c wet
de natte concentratie van een verontreinigende stof is, in ppm of vol.-%;
```

### eu-regulation-2017-1151 p-cf783eca0fc37be9a8ee0521 (context by lk-8b5a471d-6cf2-4e09-a2db-714e9fc30006, lk-8b5a471d-6cf2-4e09-a2db-714e9fc30007)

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

### eu-regulation-2017-1151 p-183fbd5d4551f51a4347a54c (cited by lk-8b5a471d-6cf2-4e09-a2db-714e9fc30006, lk-8b5a471d-6cf2-4e09-a2db-714e9fc30007, lk-ba93c8fd-e15b-4ce7-b0a2-673d95f8a14c)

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

### eu-regulation-2017-1151 p-fecc66f6415b6a0d6da11f8e (cited by lk-8b5a471d-6cf2-4e09-a2db-714e9fc30006, lk-8b5a471d-6cf2-4e09-a2db-714e9fc30007, lk-ba93c8fd-e15b-4ce7-b0a2-673d95f8a14c, lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba05)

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

### eu-regulation-2017-1151 p-8c554936146da07485609c93 (context by lk-8b5a471d-6cf2-4e09-a2db-714e9fc30009)

```text
6.1. Inleiding
De componenten van het ruwe uitlaatgas worden gemeten met de meet- en bemonsteringsanalysatoren zoals beschreven in aanhangsel 5. De ruwe concentraties van de relevante componenten worden gemeten overeenkomstig aanhangsel 4. De gegevens moeten in de tijd worden gecorrigeerd en gealigneerd overeenkomstig punt 3.
6.2. De berekening van NMHC- en CH4-concentraties
Voor methaanmetingen met een NMC-FID hangt de berekening van NMHC af van het gebruikte kalibratiegas of de gebruikte methode voor de nul-/ijkkalibreringsaanpassing. Indien een FID wordt gebruikt voor THC-metingen zonder NMC, wordt deze op de normale wijze gekalibreerd met propaan/lucht of propaan/N2. Voor de kalibrering van de FID in reeksen met een NMC mogen de volgende methoden worden gebruikt:
a)
het kalibratiegas, bestaande uit propaan/lucht, stroomt via een omloopleiding langs de NMC;
b)
het kalibratiegas, bestaande uit methaan/lucht, stroomt door de NMC.
Het wordt sterk aanbevolen de methaan-FID te kalibreren met methaan/lucht die door de NMC stroomt.
Met methode a) wordt de concentratie van CH4 en NMHC als volgt berekend:
Met methode b) wordt de concentratie van CH4 en NMHC als volgt berekend:
waarbij
c HC(w/oNMC)
de HC-concentratie is met CH4 of C2H6 dat via een omloopleiding langs de NMC stroomt [ppmC1];
c HC(w/NMC)
de HC-concentratie is met CH4 of C2H6 dat door de NMC stroomt [ppmC1];
r h
de koolwaterstofresponsfactor zoals bepaald in punt 4.3.3, b) van aanhangsel 5 is;
E M
de methaanomzettingsefficiëntie zoals bepaald in punt 4.3.4, a), van aanhangsel 5 is;
```

### eu-regulation-2017-1151 p-b5cc34b9e3b711f22560ab59 (cited by lk-8b5a471d-6cf2-4e09-a2db-714e9fc30009, lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000a)

```text
E E
de ethaanomzettingsefficiëntie zoals bepaald in punt 4.3.4, b), van aanhangsel 5 is.
Indien de methaan-FID wordt gekalibreerd door de NMC (methode b), is de methaanomzettingsefficiëntie zoals bepaald in punt 4.3.4, a), van aanhangsel 5 gelijk aan nul. De gebruikte dichtheid voor NMHC-massaberekeningen is gelijk aan die van de totale koolwaterstoffen bij 273,15 K en 101,325 kPa en is afhankelijk van de brandstof.
7. BEPALING VAN HET UITLAATGASMASSADEBIET
7.1. Inleiding
Voor de berekening van de momentane massa-emissies overeenkomstig de punten 8 en 9 moet het uitlaatmassadebiet worden bepaald. Het uitlaatgasmassadebiet wordt bepaald aan de hand van een van de directe meetmethoden zoals vastgesteld in punt 7.2 van aanhangsel 5. Als alternatief is het toegestaan om het uitlaatgasmassadebiet te berekenen zoals beschreven in de punten 7.2 tot en met 7.4 van dit aanhangsel.
7.2. Berekeningsmethode op basis van het luchtmassadebiet en het brandstofmassadebiet
Het momentane uitlaatgasmassadebiet kan worden berekend aan de hand van het luchtmassadebiet en het brandstofmassadebiet, met de volgende formule:
waarbij
q mew,i
het momentane uitlaatgasmassadebiet is [kg/s];
q maw,i
het momentane inlaatluchtmassadebiet is [kg/s];
q mf,i
het momentane brandstofmassadebiet is [kg/s].
Indien het luchtmassadebiet en het brandstofmassadebiet of het uitlaatgasmassadebiet worden vastgesteld aan de hand van de ECU-registratie, moet het berekende momentane uitlaatgasmassadebiet voldoen aan de lineariteitsvoorschriften voor het uitlaatgasmassadebiet in punt 3 van aanhangsel 5 en de valideringsvoorschriften van punt 4.3 van aanhangsel 6.
▼M6
7.3. Berekeningsmethode op basis van het luchtmassadebiet en de lucht-brandstofverhouding
Het momentane massadebiet kan worden berekend overeenkomstig punt 7.3 van bijlage 7 bij VN-Reglement nr. 168.
▼M5
```

### eu-regulation-2017-1151 p-cdc7147672ded02131be51bd (cited by lk-8b5a471d-6cf2-4e09-a2db-714e9fc30009, lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000a)

```text
7.4. Berekeningsmethode op basis van het brandstofmassadebiet en de lucht-brandstofverhouding
Het momentane uitlaatgasmassadebiet kan rechtstreeks worden berekend aan de hand van het brandstofdebiet en de lucht-brandstofverhouding (berekend met A/Fst en λ i, overeenkomstig punt 7.3), met de volgende formule:
Het berekende momentane uitlaatgasmassadebiet moet voldoen aan de lineariteitsvoorschriften voor het uitlaatgasmassadebiet in punt 3 van aanhangsel 5 en de valideringsvoorschriften van punt 4.3 van aanhangsel 6.
8. BEREKENING VAN DE MOMENTANE MASSA-EMISSIES VAN GASVORMIGE COMPONENTEN
▼M6
De momentane massa-emissies [g/s] worden bepaald door het vermenigvuldigen van de momentane concentratie van de verontreinigende stof in kwestie [ppm] met het momentane uitlaatgasmassadebiet [kg/s], beide gecorrigeerd en gealigneerd voor de omzettingstijd, en de respectieve u-waarde van tabel A7/1. Indien op droge basis is gemeten, moet op de momentane concentraties van componenten een droog-natcorrectie overeenkomstig punt 5.2 worden toegepast voordat andere berekeningen worden uitgevoerd. Indien van toepassing moeten in alle verdere gegevensevaluaties negatieve momentane emissiewaarden worden gebruikt. Parameterwaarden moeten worden gebruikt voor de berekening van de momentane emissies [g/s] zoals gerapporteerd door de analysator, het debietmeetinstrument, de sensor of de ECU. Daarbij wordt de volgende formule gebruikt:
▼M5
waarbij
m gas,i
de massa van de uitlaatgascomponent „gas” is [g/s];
u gas
de verhouding tussen de dichtheid van de uitlaatgascomponent „gas” en de totale dichtheid van het uitlaatgas zoals vermeld in tabel A7/1 is;
c gas,i
de gemeten concentratie van de uitlaatgascomponent „gas” in het uitlaatgas is [ppm];
q mew,i
het gemeten uitlaatgasmassadebiet is [kg/s];
gas
de desbetreffende component is;
i
het metingnummer is.
```

### eu-regulation-2017-1151 p-20eca37a657d694a0a3b8983 (context by lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000a)

```text
Tabel A7/1
u-Waarden van het ruwe uitlaatgas als weergave van de verhouding tussen de dichtheid van de uitlaatgascomponent of verontreinigende stof i [kg/m3] en de dichtheid van het uitlaatgas [kg/m3]
Brandstof
ρ e [kg/m3]
Component of verontreinigende stof i
NOX
CO
HC
CO2
O2
CH4
ρ gas [kg/m3]
2,052
1,249
(1)
1,9630
1,4276
0,715
u gas (2) (3)
Diesel (B0)
```

### eu-regulation-2017-1151 p-bb3b46568a43e02c23a96f80 (cited by lk-ba93c8fd-e15b-4ce7-b0a2-673d95f8a14c, lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba05)

```text
± 1 % van de afgelezen waarde (2)
Luchtdebiet (3)
± 2 % van de afgelezen waarde
Voertuigsnelheid (4)
± 1,0 km/h absoluut
Temperaturen ≤ 600 K
± 2 K absoluut
Temperaturen > 600 K
± 0,4 % van de afgelezen waarde in Kelvin
Omgevingsdruk
± 0,2 kPa absoluut
Relatieve vochtigheid
± 5 % absoluut
Absolute vochtigheid
≤ 10 % van de afgelezen waarde of 1 gH2O/kg per kilo droge lucht, waarbij de grootste waarde van toepassing is
(1)
Facultatief om het uitlaatgasmassadebiet te bepalen
(2)
De nauwkeurigheid moet 0,02 % van de afgelezen waarde bedragen indien gebruikt om het luchtdebiet en het uitlaatgasmassadebiet te berekenen op basis van het brandstofdebiet overeenkomstig punt 7 van aanhangsel 7.
(3)
```

