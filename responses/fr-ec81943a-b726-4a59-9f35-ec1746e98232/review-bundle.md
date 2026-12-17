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
  "detail": "run by the remote factory executor at 067f3f23d36323452820746a1f7c5063b7d03034"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.4,
  "detail": "run by the remote factory executor at 067f3f23d36323452820746a1f7c5063b7d03034"
 }
]
```

## lk-6a1eae84-117c-4aeb-a773-3d507bf50007

- inputSha256: `596b0bddbb8f052c782f118d6e93537ea86543cb6d3e0b603907bcb52e4e9879`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-ff291e2501dae38ec6048bca (context), eu-regulation-2017-1151/p-dfdace1507fa445cc1e9d761 (cited), eu-regulation-2017-1151/p-fe7a0a3fc7a2ed79ee3c27db (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6a1eae84-117c-4aeb-a773-3d507bf50007","kind":"prohibition","title":"PEMS installation change between validation and test","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-dfdace1507fa445cc1e9d761","quote":"Het PEMS wordt geïnstalleerd en voorbereid overeenkomstig de voorschriften van aanhangsel 4. De installatie van het PEMS mag niet worden gewijzigd in de periode tussen de validering en de RDE-test."}],"actor":{"text":"PEMS test operator","evidenceIds":["e1"]},"action":{"text":"Do not change PEMS installation between validation and RDE testing; prepare and install it in accordance with Appendix 4.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Manufacturer, approval or testing provision, not a direct routine duty for a construction company operating a vehicle. Verify exact annex, authentic amendments, scope, referenced tables, procedures and transitional provisions.","Research only; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6ac863fc-875e-4e72-a1c9-30ca9e480002

- inputSha256: `6844310f0af89b91a19fd45358558e6273ebde718721350428ccccd9ac3a4725`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-08a12801b0401fb0fc0d79a5 (context), eu-regulation-2017-1151/p-0aa58b5cec77e8d379f4544c (cited), eu-regulation-2017-1151/p-478c6cded2971035ffef104b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6ac863fc-875e-4e72-a1c9-30ca9e480002","kind":"prohibition","title":"RDE test starting battery condition","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-0aa58b5cec77e8d379f4544c","quote":"Voertuigen mogen niet worden getest met een lege startaccu. Indien het voertuig problemen heeft om te starten, wordt de accu vervangen overeenkomstig de aanbevelingen van de voertuigfabrikant."}],"actor":{"text":"RDE test operator","evidenceIds":["e1"]},"action":{"text":"Do not test with a discharged starting battery; replace the battery according to manufacturer recommendations if starting problems occur.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6ac863fc-875e-4e72-a1c9-30ca9e480003

- inputSha256: `ff08d5f5368b661f43ac40842a13e2cf5ef9bfbbd7572466ebdcdaa5a0b3c4aa`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-0aa58b5cec77e8d379f4544c (context), eu-regulation-2017-1151/p-478c6cded2971035ffef104b (cited), eu-regulation-2017-1151/p-b0d67ac378babe032b69c7f1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6ac863fc-875e-4e72-a1c9-30ca9e480003","kind":"obligation","title":"RDE pre-test defect inspection","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-478c6cded2971035ffef104b","quote":"Vóór het begin van de test moeten het voertuig en de uitrusting worden gecontroleerd op schade en de aanwezigheid van waarschuwingssignalen die kunnen wijzen op een defect. Bij een storing moet de bron van de storing worden geïdentificeerd en verholpen, zo niet wordt het voertuig afgewezen."}],"actor":{"text":"RDE test operator","evidenceIds":["e1"]},"action":{"text":"Check vehicle and equipment for damage and defect warnings before testing; identify and rectify malfunctions or reject the vehicle.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6ac863fc-875e-4e72-a1c9-30ca9e480004

- inputSha256: `d5eb6171b7ea623f4f6d3cf869d8fb193927f2a9c6a1ed3a4645239535bc400f`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-0aa58b5cec77e8d379f4544c (context), eu-regulation-2017-1151/p-478c6cded2971035ffef104b (cited), eu-regulation-2017-1151/p-b0d67ac378babe032b69c7f1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6ac863fc-875e-4e72-a1c9-30ca9e480004","kind":"obligation","title":"RDE auxiliary equipment usage documentation","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-478c6cded2971035ffef104b","quote":"Het airconditioningsysteem en andere hulpvoorzieningen moeten worden gebruikt op een wijze die overeenstemt met het kenmerkende bestemde gebruik ervan door een consument tijdens het rijden op de weg. Elk gebruik moet worden gedocumenteerd. Wanneer de airconditioning of de verwarming van het voertuig werken, moeten de vensters van het voertuig gesloten zijn."}],"actor":{"text":"RDE test operator","evidenceIds":["e1"]},"action":{"text":"Operate air conditioning and other auxiliaries consistently with typical intended consumer road use, document each use, and close windows while air conditioning or heating is operating.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6ac863fc-875e-4e72-a1c9-30ca9e480006

- inputSha256: `5a0c383598b6e5344919f8a0da96d011c930c2b74d886443f4ec36d066fc9b85`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-b0d67ac378babe032b69c7f1 (context), eu-regulation-2017-1151/p-a2498edb6bd3f27f5bbcad55 (cited), eu-regulation-2017-1151/p-087b5777ebbd67a9ef9eb17a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6ac863fc-875e-4e72-a1c9-30ca9e480006","kind":"threshold","title":"RDE journey elevation limits","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-a2498edb6bd3f27f5bbcad55","quote":"Het begin- en het eindpunt van een rit verschillen qua hoogte boven de zeespiegel niet meer dan 100 m van elkaar. Daarnaast moet het relatieve aantal overwonnen positieve hoogtemeters over de gehele rit en over de stadscyclus minder bedragen dan 1200 m/100 km, vastgesteld overeenkomstig aanhangsel 10."}],"actor":{"text":"RDE trip planner","evidenceIds":["e1"]},"action":{"text":"Keep starting and ending elevations within 100 m of one another and cumulative positive elevation gain below 1,200 m per 100 km over both entire trip and urban cycle, determined under Appendix 10.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6ac863fc-875e-4e72-a1c9-30ca9e480007

- inputSha256: `aad8daa70856d1e4ab4877c60cb74b75ef03b1ae921ef8fb88ef8f32146c747f`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-b0d67ac378babe032b69c7f1 (context), eu-regulation-2017-1151/p-a2498edb6bd3f27f5bbcad55 (cited), eu-regulation-2017-1151/p-087b5777ebbd67a9ef9eb17a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6ac863fc-875e-4e72-a1c9-30ca9e480007","kind":"threshold","title":"RDE cold-start speed limits","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-a2498edb6bd3f27f5bbcad55","quote":"De gemiddelde snelheid (inclusief perioden van stilstand) tijdens de koudestartperiode moet tussen 15 en 40 km/h bedragen. De maximumsnelheid tijdens de koudestartperiode mag niet meer dan 60 km/h bedragen."}],"actor":{"text":"RDE test operator","evidenceIds":["e1"]},"action":{"text":"During the cold-start period maintain an average speed including stops between 15 and 40 km/h and maximum speed no greater than 60 km/h.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6ac863fc-875e-4e72-a1c9-30ca9e48000d

- inputSha256: `b9fab3985adb81048f22d55ed81b0cc628ce3c7604cce380edaa9ed5b8db8dde`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-6c122993cd06223786dcb588 (context), eu-regulation-2017-1151/p-1bc7dbe3f64cb4a530763bc6 (cited), eu-regulation-2017-1151/p-8f72f4028c1742644319880f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6ac863fc-875e-4e72-a1c9-30ca9e48000d","kind":"obligation","title":"PEMS in-vehicle hazardous gas protection","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-1bc7dbe3f64cb4a530763bc6","quote":"Het PEMS wordt geïnstalleerd volgens de instructies van de PEMS-fabrikant en de plaatselijke veiligheids- en gezondheidsvoorschriften. Wanneer het PEMS wordt geïnstalleerd in het voertuig, moet het voertuig zijn uitgerust met gasmelders of waarschuwingssystemen voor gevaarlijke gassen (bv. CO)."}],"actor":{"text":"PEMS installer","evidenceIds":["e1"]},"action":{"text":"Follow PEMS manufacturer instructions and local safety and health regulations; if PEMS is installed inside the vehicle, equip it with gas detectors or hazardous gas warning systems.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6ac863fc-875e-4e72-a1c9-30ca9e48000f

- inputSha256: `d7c7b510760552a2f6020cbffe8df2e8a50d9cf31721e34e141a3e1a1f4c87c4`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-8f72f4028c1742644319880f (context), eu-regulation-2017-1151/p-f6519a17cfdea3fd33793d29 (cited), eu-regulation-2017-1151/p-b32f06a56dc2f1015e39adb6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6ac863fc-875e-4e72-a1c9-30ca9e48000f","kind":"obligation","title":"PEMS sampling system preparation","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-f6519a17cfdea3fd33793d29","quote":"Het bemonsteringssysteem, bestaande uit de bemonsteringssonde en bemonsteringsleidingen, wordt voorbereid voor de test volgens de instructies van de PEMS-fabrikant. Er wordt voor gezorgd dat het bemonsteringssysteem schoon is en vrij van vochtcondensatie."}],"actor":{"text":"PEMS test operator","evidenceIds":["e1"]},"action":{"text":"Prepare the sampling probe and sampling lines according to manufacturer instructions and ensure the system is clean and free from moisture condensation.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0005

- inputSha256: `d1ebf1c03b34aa4293fff2c615ab7722b254df0c8dc765098f4b9136b3d28b6d`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-ba7e0e48265d3d28b05a742d (context), eu-regulation-2017-1151/p-08a12801b0401fb0fc0d79a5 (cited), eu-regulation-2017-1151/p-0aa58b5cec77e8d379f4544c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0005","kind":"obligation","title":"RDE numerical rounding","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-08a12801b0401fb0fc0d79a5","quote":"De tussentijdse en eindresultaten van de emissietest zoals berekend in aanhangsel 11 moeten in één stap worden afgerond op het aantal cijfers achter de komma dat is vermeld in de toepasselijke emissienorm plus één extra significant cijfer. Eerdere stappen in de berekeningen mogen niet worden afgerond."}],"actor":{"text":"RDE emissions calculation procedure","evidenceIds":["e1"]},"action":{"text":"Round intermediate and final Appendix 11 results in one step to the applicable emissions standard's decimal precision plus one additional significant digit; do not round earlier calculation steps.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-8f3cdb02-46ac-4cb7-b19e-5d06f7219ab8

- inputSha256: `bb00acbbd6c0fc7a1a565bd48a3cc77a8e0b65279a44a848bbd0e8d36ba6161d`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-f6519a17cfdea3fd33793d29 (context), eu-regulation-2017-1151/p-b32f06a56dc2f1015e39adb6 (cited), eu-regulation-2017-1151/p-a282be547202b6cc496da32d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8f3cdb02-46ac-4cb7-b19e-5d06f7219ab8","kind":"obligation","title":"PEMS fault and warning treatment","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-b32f06a56dc2f1015e39adb6","quote":"Eventuele waarschuwingssignalen die wijzen op een slechte werking van het PEMS, worden gedocumenteerd en geverifieerd."},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-b32f06a56dc2f1015e39adb6","quote":"Bij een of meerdere foutsignalen wordt de test ongeldig verklaard."}],"actor":{"text":"RDE test procedure","evidenceIds":["e1","e2"]},"action":{"text":"Document and verify PEMS malfunction warnings; invalidate the test on one or more error signals.","evidenceIds":["e1","e2"]},"limitations":["Technical type-approval/test requirement, not a routine construction fleet operator obligation. Check the actual annex and referenced provisions, vehicle category, transitional dates and authentic amending texts. Mechanical article labels are not annex identifiers.","Unreviewed research; no effective period or final applicability decision asserted."]}
```

## lk-b19c3a84-527e-4e31-bf65-1408eac20001

- inputSha256: `e099b22540eaac55c3541a6cdf5def171fca6d915021f19a321d338da55fd966`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-c3b5f421baf49c3dbfe10e47 (context), eu-regulation-2017-1151/p-c77afc608430cce4126839cf (cited), eu-regulation-2017-1151/p-73584568c633066142573aaa (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b19c3a84-527e-4e31-bf65-1408eac20001","kind":"threshold","title":"RDE moving-average window validity criterion","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-c77afc608430cce4126839cf","quote":"De test is geldig wanneer ten minste 50 % van de vensters met lage, gemiddelde en hoge snelheid zich binnen de voor de karakteristieke CO2-curve gedefinieerde primaire tolerantie bevindt."}],"actor":{"text":"RDE test evaluator","evidenceIds":["e1"]},"action":{"text":"Under the stated primary tolerance criterion, at least 50% of windows in the low, medium and high speed categories must be within the primary tolerance for the characteristic CO2 curve.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE testing, data evaluation or type approval requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicability, referenced standards and transitional provisions.","Read the adjacent tolerance-adjustment and plug-in hybrid exceptions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-b19c3a84-527e-4e31-bf65-1408eac20004

- inputSha256: `1d45bd2cbed981741580ed959d9a08cddd7511bb0e460997c494392019a66dc5`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-c3550ecc8edaa41a70bbcf4b (context), eu-regulation-2017-1151/p-6e89d9f56e0d05dfbfd1fd47 (cited), eu-regulation-2017-1151/p-180bb7182327cc9ce1a7ce8b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b19c3a84-527e-4e31-bf65-1408eac20004","kind":"obligation","title":"RDE dynamic evaluation of entire speed trace","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-6e89d9f56e0d05dfbfd1fd47","quote":"De volgende berekeningen worden uitgevoerd over de hele op tijd gebaseerde snelheidscurve van het begin tot het einde van de testgegevens."}],"actor":{"text":"RDE dynamic data evaluator","evidenceIds":["e1"]},"action":{"text":"Perform the described calculations over the entire time-based speed trace from the start to the end of the test data.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE testing, data evaluation or type approval requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicability, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-e9a1d6b8-f32e-4e79-a2b7-1645c3a9d084

- inputSha256: `903356d5424ade052547e4e532cc4cf05b19a6d084e36608fe48fd1baf16515b`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-f6519a17cfdea3fd33793d29 (context), eu-regulation-2017-1151/p-b32f06a56dc2f1015e39adb6 (cited), eu-regulation-2017-1151/p-a282be547202b6cc496da32d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e9a1d6b8-f32e-4e79-a2b7-1645c3a9d084","kind":"obligation","title":"RDE test recording completeness","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-b32f06a56dc2f1015e39adb6","quote":"De bemonstering, meting en registratie van parameters wordt voortgezet gedurende de gehele test van het voertuig op de weg."},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-b32f06a56dc2f1015e39adb6","quote":"Bij de registratie van de parameters moeten de gegevens voor meer dan 99 % compleet zijn."},{"id":"e3","sourceId":"eu-regulation-2017-1151","passageId":"p-b32f06a56dc2f1015e39adb6","quote":"De meting en de registratie van gegevens mogen worden onderbroken gedurende minder dan 1 % van de totale duur van de rit, maar niet langer dan een aaneengesloten duur van 30 s, en uitsluitend in het geval van onbedoeld signaalverlies of voor onderhoud van het PEMS."}],"actor":{"text":"RDE testing procedure","evidenceIds":["e1","e2","e3"]},"action":{"text":"Maintain sufficiently complete measurement data during the road test.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Only unintended signal loss or PEMS maintenance; total interruptions below 1% of journey duration and no continuous interruption exceeding 30 seconds.","evidenceIds":["e3"]}],"quantities":[{"text":"Data completeness strictly greater than 99%.","evidenceIds":["e2"]}],"limitations":["Technical type-approval/test requirement, not a routine construction fleet operator obligation. Check the actual annex and referenced provisions, vehicle category, transitional dates and authentic amending texts. Mechanical article labels are not annex identifiers.","Unreviewed research; no effective period or final applicability decision asserted."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-regulation-2017-1151 p-ff291e2501dae38ec6048bca (context by lk-6a1eae84-117c-4aeb-a773-3d507bf50007)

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

### eu-regulation-2017-1151 p-dfdace1507fa445cc1e9d761 (cited by lk-6a1eae84-117c-4aeb-a773-3d507bf50007)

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

### eu-regulation-2017-1151 p-fe7a0a3fc7a2ed79ee3c27db (context by lk-6a1eae84-117c-4aeb-a773-3d507bf50007)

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

### eu-regulation-2017-1151 p-08a12801b0401fb0fc0d79a5 (cited by lk-6ac863fc-875e-4e72-a1c9-30ca9e480002, lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0005)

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

### eu-regulation-2017-1151 p-0aa58b5cec77e8d379f4544c (cited by lk-6ac863fc-875e-4e72-a1c9-30ca9e480002, lk-6ac863fc-875e-4e72-a1c9-30ca9e480003, lk-6ac863fc-875e-4e72-a1c9-30ca9e480004, lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0005)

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

### eu-regulation-2017-1151 p-478c6cded2971035ffef104b (cited by lk-6ac863fc-875e-4e72-a1c9-30ca9e480002, lk-6ac863fc-875e-4e72-a1c9-30ca9e480003, lk-6ac863fc-875e-4e72-a1c9-30ca9e480004)

```text
Vóór de RDE-tests moet het voertuig als volgt worden voorgeconditioneerd:
er wordt met het voertuig op de openbare weg gereden, bij voorkeur op dezelfde route als de geplande RDE-tests of gedurende ten minste 10 min per type cyclus (bv. stad, buitenweg, snelweg) of 30 minuten met een gemiddelde snelheid van 30 km/h. De validatietest in het laboratorium, zoals beschreven in aanhangsel 6 van deze bijlage, geldt ook als voorconditionering. Vervolgens wordt het voertuig gedurende 6 tot 72 uur met gesloten deuren en motorkap en met de motor uitgeschakeld geparkeerd onder gematigde of uitgebreide omstandigheden voor hoogte en temperatuur overeenkomstig punt 5.1. Blootstelling aan extreme atmosferische omstandigheden (zoals zware sneeuwval, storm, hagel) en buitensporige hoeveelheden stof of rook moet worden vermeden.
Vóór het begin van de test moeten het voertuig en de uitrusting worden gecontroleerd op schade en de aanwezigheid van waarschuwingssignalen die kunnen wijzen op een defect. Bij een storing moet de bron van de storing worden geïdentificeerd en verholpen, zo niet wordt het voertuig afgewezen.
5.3.3. Hulpvoorzieningen
Het airconditioningsysteem en andere hulpvoorzieningen moeten worden gebruikt op een wijze die overeenstemt met het kenmerkende bestemde gebruik ervan door een consument tijdens het rijden op de weg. Elk gebruik moet worden gedocumenteerd. Wanneer de airconditioning of de verwarming van het voertuig werken, moeten de vensters van het voertuig gesloten zijn.
5.3.4. Voertuigen met een periodiek regenererend systeem
5.3.4.1. Alle resultaten worden gecorrigeerd met de Ki-factoren of met de Ki-offsets die zijn ontwikkeld volgens de procedures in aanhangsel 1 bij bijlage B6 van VN-Reglement nr. 154 ( 25 ), voor de typegoedkeuring van een voertuigtype met periodiek regenererend systeem. De Ki-factor of de Ki-offset moeten na evaluatie op de eindresultaten worden toegepast overeenkomstig aanhangsel 11.
5.3.4.2. Indien de definitieve emissies zoals berekend in aanhangsel 11 hoger zijn dan de toepasselijke emissiegrenswaarden, wordt nagegaan of er sprake is van regeneratie. De controle van regeneratie mag worden gebaseerd op deskundig inzicht, door middel van kruiscorrelatie van signalen als de temperatuur van het uitlaatgas en metingen van PN, CO2 of O2 in combinatie met de voertuigsnelheid en -acceleratie. Indien het voertuig over een herkenningsfunctie voor regeneratie beschikt, wordt die gebruikt om na te gaan of er sprake is van regeneratie. Indien een dergelijk signaal niet beschikbaar is, kan de fabrikant advies geven over hoe kan worden herkend of regeneratie heeft plaatsgevonden.
5.3.4.3. Indien tijdens de test regeneratie is opgetreden, moet worden gecontroleerd of het definitieve emissieresultaat voldoet aan de toepasselijke emissiegrenswaarden, zonder toepassing van de Ki-factor of Ki-offset. Indien de definitieve emissies de grenswaarden overschrijden, is de test ongeldig en wordt hij eenmalig herhaald. Voordat de tweede test mag worden begonnen, moet ervoor worden gezorgd dat de regeneratie is voltooid en moet gedurende ongeveer 1 uur rijden worden gezorgd voor stabilisatie. De tweede test wordt ook geacht geldig te zijn indien regeneratie optreedt tijdens de test.
Zelfs indien de definitieve emissieresultaten onder de toepasselijke emissiegrenswaarden liggen, kan worden nagegaan of er regeneratie is opgetreden, zoals beschreven in punt 5.3.4.2. Indien kan worden bewezen dat een regeneratie-event is opgetreden, en met instemming van de typegoedkeuringsinstantie, worden de eindresultaten berekend zonder toepassing van de Ki-factor of de Ki-offset.
5.4. Operationele voorschriften voor het PEMS
De rit wordt dusdanig geselecteerd dat de test niet wordt onderbroken en de gegevens continu worden geregistreerd, zodat de in punt 6.3 gedefinieerde minimale testduur wordt bereikt.
De stroomtoevoer naar het PEMS wordt verzorgd door een externe stroombron en is niet afkomstig van een bron die haar energie direct of indirect uit de motor van het geteste voertuig put.
De PEMS-apparatuur wordt zodanig geïnstalleerd dat invloed van de emissies en/of de prestaties van het voertuig zo veel mogelijk wordt beperkt. Er wordt naar gestreefd de massa van de geïnstalleerde apparatuur en de mogelijke aerodynamische veranderingen aan het testvoertuig tot een minimum te beperken.
Tijdens de typegoedkeuring wordt een validatietest in het laboratorium verricht voordat een RDE-test wordt verricht overeenkomstig aanhangsel 6. Voor OVC-HEV wordt de test verricht in bedrijfsomstandigheden met ladingbehoud van het voertuig.
5.5. Smeerolie, brandstof en reagens
Voor de test die wordt verricht tijdens de typegoedkeuring is de brandstof die wordt gebruikt voor RDE-tests hetzij de referentiebrandstof zoals gedefinieerd in bijlage B3 bij VN-Reglement nr. 154, hetzij een brandstof die voldoet aan de specificaties die de fabrikant voor het gebruik van het voertuig door de klant heeft voorgeschreven. Het gebruikte reagens (waar van toepassing) en smeermiddel voldoen aan de specificaties die de fabrikant heeft aanbevolen of voorgeschreven.
Voor tests die worden verricht tijdens ISC of markttoezicht mag voor RDE-tests eender welke legaal op de markt verkrijgbare brandstof worden gebruikt ( 26 ) die voldoet aan de specificaties die de fabrikant voor het gebruik van het voertuig door de klant heeft voorgeschreven.
Bij een RDE-test met negatief resultaat moeten monsters van de brandstof, het smeermiddel en het reagens (indien van toepassing) worden genomen en gedurende ten minste een jaar bewaard onder omstandigheden die de integriteit van het monster waarborgen. Na analyse kunnen de monsters worden weggegooid.
6. TESTPROCEDURE
```

### eu-regulation-2017-1151 p-b0d67ac378babe032b69c7f1 (context by lk-6ac863fc-875e-4e72-a1c9-30ca9e480003, lk-6ac863fc-875e-4e72-a1c9-30ca9e480004, lk-6ac863fc-875e-4e72-a1c9-30ca9e480006, lk-6ac863fc-875e-4e72-a1c9-30ca9e480007)

```text
6.1. Typen van snelheidsklassen
De snelheidsklasse „stad” wordt gekenmerkt door een voertuigsnelheid van hoogstens 60 km/h.
De snelheidsklasse „buitenweg” wordt gekenmerkt door een voertuigsnelheid van hoger dan 60 km/h en hoogstens 90 km/h. Voor voertuigen die zijn voorzien van een snelheidsbegrenzer die de snelheid permanent beperkt tot 90 km/h, wordt de snelheidsklasse „buitenweg” gekenmerkt door een voertuigsnelheid van hoger dan 60 km/h en hoogstens 80 km/h.
De snelheidsklasse „snelweg” wordt gekenmerkt door een voertuigsnelheid van hoger dan 90 km/h.
Voor voertuigen die zijn voorzien van een snelheidsbegrenzer die de snelheid permanent beperkt tot 100 km/h, wordt de snelheidsklasse „snelweg” gekenmerkt door voertuigsnelheid van hoger dan 90 km/h.
Voor voertuigen die zijn voorzien van een snelheidsbegrenzer die de snelheid permanent beperkt tot 90 km/h, wordt de snelheidsklasse „snelweg” gekenmerkt door voertuigsnelheid van hoger dan 80 km/h.
6.1.1. Andere voorschriften
De gemiddelde snelheid (inclusief perioden van stilstand) in de snelheidsklasse „stad” moet tussen 15 en 40 km/h bedragen.
Tijdens de snelwegcyclus varieert de snelheid naar behoren binnen een bandbreedte tussen 90 en ten minste 110 km/h. De voertuigsnelheid bedraagt ten minste vijf minuten lang meer dan 100 km/h.
Voor voertuigen die zijn voorzien van een snelheidsbegrenzer die de snelheid permanent beperkt tot 100 km/h, varieert de snelheid in de snelheidsklasse „snelweg” naar behoren binnen een bandbreedte tussen 90 en 100 km/h. De voertuigsnelheid bedraagt ten minste vijf minuten lang meer dan 90 km/h.
Voor voertuigen die zijn voorzien van een snelheidsbegrenzer die de snelheid beperkt tot 90 km/h, varieert de snelheid in de snelheidsklasse „snelweg” naar behoren binnen een bandbreedte tussen 80 en 90 km/h. De voertuigsnelheid bedraagt ten minste vijf minuten lang meer dan 80 km/h.
Indien wegens de plaatselijke snelheidslimiet voor het specifieke voertuig dat wordt getest niet aan de voorschriften van dit punt kan worden voldaan, gelden de voorschriften van het volgende punt:
Tijdens de snelwegcyclus varieert de snelheid naar behoren binnen een bandbreedte tussen X – 10 en X km/h. De voertuigsnelheid bedraagt ten minste vijf minuten lang meer dan X – 10 km/h. Waarbij X = de plaatselijke snelheidslimiet voor het geteste voertuig.
6.2. Voorgeschreven afstandaandelen van snelheidsklassen voor ritten
De spreiding van de snelheidsklassen binnen een RDE-rit die vereist zijn om aan de evaluatiebehoeften te voldoen, is de volgende: De rit bestaat uit ongeveer 34 % stads-, 33 % buitenweg- en 33 % snelwegsnelheidsklassen. „Ongeveer” staat voor een bandbreedte van ± 10 procentpunten rond de vermelde percentages. De snelheidsklasse „stad” mag echter nooit minder bedragen dan 29 % van de totale rit.
De aandelen van het rijden in de snelheidsklassen „stad”, „buitenweg” en „snelweg” worden uitgedrukt als percentage van de totale lengte van de rit.
De snelheidsklassen „stad”, „buitenweg” en „snelweg” omvatten elk ten minste 16 km.
6.3. Uit te voeren RDE-test
De RDE-prestaties worden aangetoond door voertuigen op de weg te testen met hun normale rijpatronen, onder normale omstandigheden en met een normale lading. Een RDE-test moet worden uitgevoerd op verharde wegen; gebruik in het terrein is bijvoorbeeld niet toegestaan. Een RDE-rit wordt gereden om de naleving van de emissievoorschriften aan te tonen.
6.3.1. De rit wordt zo opgezet dat zij rijgedrag omvat dat in beginsel alle vereiste aandelen van snelheidsklassen in punt 6.2 behelst en voldoet aan alle andere voorschriften zoals beschreven in de punten 6.1.1, 6.3 en 4.5.1 van aanhangsel 8 en deel 4 van aanhangsel 9.
```

### eu-regulation-2017-1151 p-a2498edb6bd3f27f5bbcad55 (cited by lk-6ac863fc-875e-4e72-a1c9-30ca9e480006, lk-6ac863fc-875e-4e72-a1c9-30ca9e480007)

```text
6.3.2. De geplande RDE-rit begint altijd met een stadscyclus, gevolgd door een buitenwegcyclus en snelwegcyclus in de in punt 6.2 vastgestelde verhoudingen voor snelheidsklassen. De stadscyclus, de buitenwegcyclus en de snelwegcyclus worden achtereenvolgens afgewerkt, maar mogen ook een rit omvatten die op hetzelfde punt begint en eindigt. De buitenwegcyclus mag worden onderbroken door korte perioden van snelheidsklasse „stad” wanneer door stedelijke gebieden wordt gereden. De snelwegcyclus mag worden onderbroken door korte perioden van de snelheidsklassen „stad” of „buitenweg”, bijvoorbeeld bij tolstations of wegwerkzaamheden.
6.3.3. De voertuigsnelheid mag normaal gesproken de 145 km/h niet overschrijden. Deze maximumsnelheid mag gedurende niet meer dan 3 % van de tijdsduur van de snelwegcyclus worden overschreden met 15 km/h. De plaatselijke snelheidsbeperkingen blijven van kracht tijdens een PEMS-test, onverminderd andere juridische gevolgen. Overtredingen van plaatselijke snelheidsbeperkingen maken de resultaten van een PEMS-test niet per definitie ongeldig.
De tijdsduur van de stadscyclus moet voor 6 tot 30 % bestaan uit perioden van stilstand, gedefinieerd als een voertuigsnelheid van minder dan 1 km/h. Een rit in de stadscyclus mag meerdere perioden van stilstand van ten minste tien seconden omvatten. Indien de perioden van stilstand in de stadscyclus meer dan 30 % bedragen of er individuele perioden van stilstand van meer dan 300 opeenvolgende seconden zijn, is de test slechts ongeldig als niet aan de emissiegrenswaarden is voldaan.
De duur van de rit bedraagt tussen 90 en 120 minuten.
Het begin- en het eindpunt van een rit verschillen qua hoogte boven de zeespiegel niet meer dan 100 m van elkaar. Daarnaast moet het relatieve aantal overwonnen positieve hoogtemeters over de gehele rit en over de stadscyclus minder bedragen dan 1200 m/100 km, vastgesteld overeenkomstig aanhangsel 10.
6.3.4. De gemiddelde snelheid (inclusief perioden van stilstand) tijdens de koudestartperiode moet tussen 15 en 40 km/h bedragen. De maximumsnelheid tijdens de koudestartperiode mag niet meer dan 60 km/h bedragen.
Bij het begin van de test moet het voertuig binnen 15 seconden in beweging komen. Tijdens de gehele koudestartperiode zoals gedefinieerd in punt 2.5.1, moeten de perioden van stilstand van het voertuig tot een minimum worden beperkt en mogen deze in het totaal niet langer dan 90 s duren.
6.4. Andere voorschriften voor de rit
Als de motor tijdens de test afslaat, mag deze opnieuw worden gestart, maar de bemonstering en gegevensregistratie mogen niet worden onderbroken. Als de motor tijdens de test afslaat, mogen de bemonstering en de gegevensregistratie niet worden onderbroken.
Het uitlaatgasmassadebiet wordt in het algemeen bepaald door middel van meetapparatuur die onafhankelijk van het voertuig functioneert. Met de instemming van de instantie mogen in dit verband ECU-gegevens van het voertuig worden gebruikt tijdens de eerste typegoedkeuring.
Indien de goedkeuringsinstantie niet tevreden is over de controle van de gegevenskwaliteit en de validatieresultaten van een overeenkomstig aanhangsel 4 uitgevoerde PEMS-test, kan zij de test ongeldig verklaren. In dat geval worden de testgegevens en de redenen voor de ongeldigverklaring van de test geregistreerd door de goedkeuringsinstantie.
De fabrikant toont tegenover de goedkeuringsinstantie aan dat het voertuig, de rijpatronen, de omstandigheden en de ladingen die hij heeft gekozen, representatief zijn voor de PEMS-testfamilie. De voorschriften inzake de omgevingsomstandigheden en de lading, zoals vastgesteld in respectievelijk de punten 5.1 en 5.3.1, worden vooraf gebruikt om na te gaan of de voorwaarden aanvaardbaar zijn voor de RDE-test.
De goedkeuringsinstantie stelt een testrit in stadscyclus, buitenwegcyclus en snelwegcyclus voor, die aan de voorschriften van punt 6.2 voldoet. Indien van toepassing worden bij het plannen van de rit de gedeelten in de stad, op de buitenwegen en op de snelwegen geselecteerd op basis van een topografische kaart. Indien de emissies of de prestaties van een voertuig worden beïnvloed door de verzameling van ECU-gegevens, wordt de volledige PEMS-testfamilie waartoe het voertuig behoort, aangemerkt als niet-conform.
Voor tijdens de typegoedkeuring uitgevoerde RDE-tests kan de typegoedkeuringsinstantie controleren of de testopstelling en gebruikte testapparatuur voldoet aan de voorschriften van de aanhangsels 4 en 5, door inspectie ter plaatse of via een analyse van de ondersteunende documentatie (bv. foto’s, registers).
6.5. Conformiteit van de software
Software die wordt gebruikt om de geldigheid van de rit te valideren en te berekenen of de emissies voldoen aan de bepalingen van de punten 5 en 6 van de aanhangsels 7, 8, 9, 10 en 11, wordt gevalideerd door een door de lidstaat aangeduide entiteit. Indien die software in een PEMS-instrument is geïntegreerd, moet bewijs van die validering samen met het instrument worden overlegd.
7. ANALYSE VAN TESTGEGEVENS
7.1. Emissies en evaluatie van de rit
De evaluatie wordt uitgevoerd overeenkomstig aanhangsel 4.
7.2.
```

### eu-regulation-2017-1151 p-087b5777ebbd67a9ef9eb17a (context by lk-6ac863fc-875e-4e72-a1c9-30ca9e480006, lk-6ac863fc-875e-4e72-a1c9-30ca9e480007)

```text
De geldigheid van de rit wordt als volgt in een procedure van drie stappen beoordeeld:
STAP A: de rit voldoet aan de algemene voorschriften, randvoorwaarden, voorschriften voor de rit en het bedrijf en de specificaties voor smeerolie, brandstof en reagentia zoals gedefinieerd in de delen 5 en 6 van aanhangsel 10;
STAP B: de rit voldoet aan de voorschriften van aanhangsel 9.
STAP C: de rit voldoet aan de voorschriften van aanhangsel 8.
De stappen van de procedure worden weergegeven in figuur 6.
Indien aan een of meer van bovenstaande voorschriften niet is voldaan, wordt de rit ongeldig verklaard.
Figuur 6
Beoordeling van de geldigheid van de rit — Schema (d.w.z. niet alle gegevens zijn opgenomen in de stappen in de figuur, zie de relevante aanhangsels voor die gegevens)
7.3.
Om de gegevensintegriteit te bewaren, is het niet toegestaan om gegevens van verschillende RDE-ritten te combineren in één gegevensreeks of om gegevens van een RDE-rit te wijzigen of te verwijderen, behalve in uitdrukkelijk in deze bijlage genoemde gevallen.
7.4.
De emissieresultaten worden berekend met behulp van de methoden beschreven in de aanhangsels 7 en 11. De emissieberekeningen worden gemaakt tussen het begin van de test en het einde van de test.
7.5.
De uitgebreide factor voor deze bijlage wordt ingesteld op 1.6. Als gedurende een bepaald tijdsinterval de omgevingsomstandigheden zijn uitgebreid in de zin van punt 5.1, worden voor het betrokken tijdsinterval de overeenkomstig aanhangsel 7 berekende verontreinigende emissies gedeeld door een uitbreidingsfactor. Deze bepaling is niet van toepassing op CO2-emissies.
7.6.
Emissies van verontreinigende gassen en deeltjesaantalemissies tijdens de koude start, zoals gedefinieerd in punt 2.6.1, moeten worden opgenomen in de normale beoordeling volgens de aanhangsels 7 en 11.
Indien het voertuig gedurende de laatste drie uren vóór de test was geconditioneerd bij een gemiddelde temperatuur die binnen de uitgebreide bandbreedte valt overeenkomstig punt 5.1, dan zijn de bepalingen van punt 7.5 van toepassing op gegevens die zijn verzameld tijdens de koudestartperiode, zelfs indien de omgevingsomstandigheden van de test niet binnen de uitgebreide temperatuurbandbreedte vallen.
7.7.
Rapportage van gegevens
7.7.1. Algemeen
```

### eu-regulation-2017-1151 p-6c122993cd06223786dcb588 (context by lk-6ac863fc-875e-4e72-a1c9-30ca9e48000d)

```text
Temperatuur van de motorolie (6)
K
Sensor of ECU
Eigenlijke versnelling (6)
#
ECU
Gewenste versnelling (bv. schakelindicator) (6)
#
ECU
Andere voertuiggegevens (6)
niet gespecificeerd
ECU
(1)
Er kunnen meerdere bronnen voor parameters worden gebruikt.
(2)
Te meten op natte basis of te corrigeren zoals beschreven in punt 5.1 van aanhangsel 7.
(3)
Parameter alleen verplicht indien meting vereist voor naleving van de grenswaarden.
(4)
Kan worden berekend aan de hand van THC- en CH4-concentraties volgens punt 6.2 van aanhangsel 7.
```

### eu-regulation-2017-1151 p-1bc7dbe3f64cb4a530763bc6 (cited by lk-6ac863fc-875e-4e72-a1c9-30ca9e48000d)

```text
(5)
Kan worden berekend aan de hand van de gemeten NO- en NO2-concentraties.
(6)
Methode wordt gekozen overeenkomstig punt 4.7. van dit aanhangsel.
(7)
Slechts te bepalen indien nodig voor het controleren van de voertuigstatus en de rijomstandigheden.
(8)
De beste bron is de omgevingsdruksensor.
(9)
AQlleen te bepalen indien indirecte methoden worden gebruikt voor de berekening van het uitlaatgasmassadebiet zoals beschreven in de punten 7.2 en 7.4 van aanhangsel 7.
3.4. De installatie van het PEMS
3.4.1. Algemeen:
Het PEMS wordt geïnstalleerd volgens de instructies van de PEMS-fabrikant en de plaatselijke veiligheids- en gezondheidsvoorschriften. Wanneer het PEMS wordt geïnstalleerd in het voertuig, moet het voertuig zijn uitgerust met gasmelders of waarschuwingssystemen voor gevaarlijke gassen (bv. CO). Het PEMS wordt zodanig geïnstalleerd dat elektromagnetische interferentie, blootstelling aan schokken, trillingen, stof en temperatuurschommelingen tijdens de test tot een minimum worden beperkt. De installatie en de werking van het PEMS moeten lekvrij en met zo weinig mogelijk warmteverlies zijn. De installatie en de werking van het PEMS moeten zodanig zijn dat de aard van de uitlaatgassen niet verandert en de uitlaat niet onnodig wordt verlengd. Om het genereren van deeltjes te voorkomen, moeten de verbindingsstukken bestendig zijn tegen de tijdens de test te verwachten uitlaatgastemperatuur. Afgeraden worden verbindingsstukken van elastomeer om de uitlaatopening en de verbindingsslang te verbinden. Indien verbindingsstukken van elastomeer worden gebruikt, mogen zij geen contact hebben met uitlaatgassen om beïnvloeding van de resultaten te voorkomen. Indien de test met gebruik van verbindingsstukken van elastomeer faalt, moet de test worden herhaald zonder verbindingsstukken van elastomeer.
3.4.2. Toelaatbare tegendruk
De installatie en werking van de PEMS-bemonsteringssonden mogen de druk aan de uitlaatopening niet onnodig verhogen op een manier die gevolgen kan hebben voor de representativiteit van de metingen. Het wordt derhalve aanbevolen in elk vlak slechts één bemonsteringssonde te installeren. Indien technisch haalbaar, heeft elk verlengstuk dat de bemonstering of de verbinding met de uitlaatgasmassadebietmeter mogelijk moet maken, een dwarsdoorsnede die minstens gelijk is aan die van de uitlaatpijp.
3.4.3. Uitlaatgasmassadebietmeter (EFM)
Telkens wanneer de EFM wordt gebruikt, wordt deze aan de uitlaat of uitlaten van het voertuig bevestigd volgens de aanbevelingen van de EFM-fabrikant. Het meetbereik van de EFM moet overeenkomen met het bereik van het bij de test te verwachten uitlaatgasmassadebiet. Het wordt aanbevolen de EFM zo te selecteren dat het maximale te verwachten debiet tijdens de test overeenkomt met ten minste 75 % van het volledige bereik van de EFM, maar het volledige bereik van de EFM niet overschrijdt. De installatie van de EFM en eventuele adapters of aansluitingen van de uitlaatpijp mogen de werking van de motor of het uitlaatgasnabehandelingssysteem niet belemmeren. Aan weerszijden van het debietdetectie-element wordt een rechte buis van ten minste viermaal de pijpdiameter of 150 mm (grootste waarde is van toepassing) geplaatst. Bij het testen van een motor met meerdere cilinders met een vertakt uitlaatspruitstuk wordt aanbevolen de uitlaatgasmassadebietmeter na het combinatiepunt van de uitlaatspruitstukken te plaatsen en de dwarsdoorsnede van de leidingen te vergroten, zodat er een gelijkwaardig of groter bemonsteringsgebied beschikbaar is. Indien dit niet mogelijk is, kan een meting van het uitlaatgasdebiet met verschillende EFM’s worden verricht. Door de grote verscheidenheid aan vormen, afmetingen en uitlaatgasmassadebiet kunnen compromissen nodig zijn – op basis van goede technische inzichten — bij de keuze en de installatie van de EFM(’s). Indien de nauwkeurigheid van de metingen dit vereist, mag een EFM met een diameter van minder dan de uitlaatopening of de totale doorsnede van meerdere openingen worden geïnstalleerd, mits dit de werking of de uitlaatgasnabehandeling niet belemmert, zoals vastgesteld in punt 3.4.2. Het wordt aanbevolen de opstelling van de EFM met foto’s te documenteren.
3.4.4. Satellietplaatsbepalingssysteem (GNSS)
De GNSS-antenne moet zo dicht mogelijk bij de hoogst mogelijke plaats op het voertuig worden aangebracht zodat een goede ontvangst van het satellietsignaal wordt gegarandeerd. De aangebrachte gps-antenne moet zo weinig mogelijk interfereren met de werking van het voertuig.
3.4.5. Verbinding met de elektronische regeleenheid van de motor (ECU)
```

### eu-regulation-2017-1151 p-8f72f4028c1742644319880f (context by lk-6ac863fc-875e-4e72-a1c9-30ca9e48000d, lk-6ac863fc-875e-4e72-a1c9-30ca9e48000f; excerpt; retrieve the complete passage with source.passages)

```text
Desgewenst kunnen de in tabel A4/1 opgenomen relevante voertuig- en motorparameters worden geregistreerd met een datalogsysteem dat is verbonden met de ECU of het netwerk van het voertuig volgens nationale of internationale normen zoals ISO 15031-5 of SAE J1979, OBD-II, EOBD of WWH-OBD. Indien van toepassing maken de fabrikanten etiketten bekend om de identificatie van voorgeschreven parameters mogelijk te maken.
3.4.6. Sensoren en hulpapparatuur
Voertuigsnelheidssensoren, temperatuursensoren, thermokoppels voor koelvloeistoffen en andere meetvoorzieningen die geen deel uitmaken van het voertuig, worden geïnstalleerd om de desbetreffende parameter op een representatieve, betrouwbare en nauwkeurige wijze te meten, zonder onnodige interferentie met de werking van het voertuig en van andere analysatoren, debietmeetinstrumenten, sensoren en signalen. Sensoren en hulpapparatuur worden onafhankelijk van het voertuig van energie voorzien. Eventuele veiligheidsgerelateerde verlichting van bevestigingen en toebehoren van PEMS-onderdelen buiten de cabine van het voertuig mag door de accu van het voertuig van energie worden voorzien.
3.5. De bemonstering van emissies
De bemonstering van emissies moet representatief zijn en worden verricht op plaatsen met voldoende heterogene uitlaatgassen waar de invloed van de omgevingslucht na het bemonsteringspunt minimaal is. Indien van toepassing, worden de emissies bemonsterd na de EFM, op een afstand van ten minste 150 mm van het debietdetectie-element. De bemonsteringssondes moeten worden aangebracht op ten minste 200 mm of driemaal de binnendiameter van de uitlaatpijp (grootste waarde is van toepassing) vóór het punt waar het uitlaatgas de PEMS-bemonsteringsinstallatie verlaat en in de omgeving wordt uitgestoten.
Indien het PEMS een deel van het monster terugvoert naar de uitlaatpijp, gebeurt dit na de bemonsteringssonde op een wijze die geen afbreuk doet aan de aard van het uitlaatgas op het/de bemonsteringspunt(en). Indien de lengte van de bemonsteringsleiding wordt gewijzigd, wordt de overbrengingstijd van het systeem gecontroleerd en indien nodig gecorrigeerd. Indien het voertuig is uitgerust met meer dan één uitlaatpijp moeten alle werkende uitlaatpijpen worden verbonden vóór de bemonstering en het meten van de uitlaatgasstroom.
Indien de motor met een uitlaatgasnabehandelingssysteem is uitgerust, moet het uitlaatgasmonster na dat systeem worden genomen. Bij het testen van een voertuig met een vertakt uitlaatspruitstuk moet de inlaat van de sonde ver genoeg in de uitlaat worden geplaatst, zodat het monster representatief is voor de gemiddelde uitlaatemissies van alle cilinders. Bij motoren met meerdere cilinders die afzonderlijke spruitstukken hebben, zoals V-motoren, moet de bemonsteringssonde na het combinatiepunt van de spruitstukken worden geplaatst. Indien dit technisch niet haalbaar is, kan bemonstering op meerdere plaatsen met voldoende heterogene uitlaatgassen zonder omgevingslucht worden verricht. In dat geval moeten het aantal en de plaats van de bemonsteringssondes zo veel mogelijk worden afgestemd op die van de EFM’s. In geval van ongelijke uitlaatgasstromen moet een evenredige bemonstering of een bemonstering met meerdere analysatoren worden overwogen.
Indien deeltjes worden gemeten, moeten zij worden bemonsterd uit het midden van de uitlaatgasstroom. Als meerdere sonden voor de bemonstering van emissies worden gebruikt, wordt de deeltjesbemonsteringssonde vóór de andere bemonsteringssonden geplaatst. De bemonsteringssonde mag niet interfereren met de bemonstering van verontreinigende gassen. Het type en de specificaties van de sonde en de montage ervan worden in detail gedocumenteerd (bv. L-type of snede van 45°, binnendiameter, met of zonder afdekkap enz.).
Indien koolwaterstoffen worden gemeten, wordt de bemonsteringsleiding verwarmd tot 463 ± 10 K (190 ± 10 °C). Voor de meting van andere gasvormige componenten met of zonder koeler wordt de temperatuur van de bemonsteringsleiding gehandhaafd op minimaal 333 K (60 °C) om condensatie te voorkomen en om te zorgen voor een passend penetratierendement van de verschillende gassen. Voor lagedrukbemonsteringssystemen kan de temperatuur worden verlaagd overeenkomstig de daling van de druk, mits het bemonsteringssysteem garant staat voor een penetratierendement van 95 % voor alle gereguleerde verontreinigende gassen. Indien deeltjes worden bemonsterd en niet verdund aan de uitlaatpijp, wordt de bemonsteringsleiding vanaf het bemonsteringspunt voor ruw uitlaatgas tot het verdunningspunt of de deeltjesdetector verwarmd tot een minimumtemperatuur van 373 K (100 °C). De retentietijd van het monster in de bemonsteringsleiding bedraagt minder dan 3 s tot het bereiken van de eerste verdunning of de deeltjesdetector.
Alle delen van het bemonsteringssysteem vanaf de uitlaatpijp tot en met de deeltjesdetector die in contact zijn met ruw of verdund uitlaatgas, moeten zodanig zijn ontworpen dat afzetting van deeltjes zoveel mogelijk wordt beperkt. Alle delen moeten gemaakt zijn van antistatisch materiaal om elektrostatische effecten te voorkomen.
4. VÓÓR DE TEST TE VOLGEN PROCEDURES
4.1. Controle op lekken van het PEMS
Nadat het PEMS is geïnstalleerd, moet voor elke PEMS-voertuiginstallatie minstens één controle op lekken worden verricht, volgens de instructies van de PEMS-fabrikant, of als volgt. De sonde wordt losgekoppeld van het uitlaatsysteem en het uiteinde wordt voorzien van een stop. De analysatorpomp wordt ingeschakeld. Indien er geen lek is, wijzen alle debietmeters na een stabiliseringsperiode ongeveer nul aan. Indien dat niet het geval is, worden de bemonsteringsleidingen gecontroleerd en de gebreken hersteld.
De leksnelheid aan de vacuümzijde mag niet meer dan 0,5 % van de snelheid bij normaal gebruik bedragen voor het gedeelte van het systeem dat wordt gecontroleerd. De stroom door de analyseapparatuur en de stroom in de omloopleiding mogen worden gebruikt om de stroomwaarde bij normaal gebrui
[... 283 more characters]
```

### eu-regulation-2017-1151 p-f6519a17cfdea3fd33793d29 (cited by lk-6ac863fc-875e-4e72-a1c9-30ca9e48000f, lk-8f3cdb02-46ac-4cb7-b19e-5d06f7219ab8, lk-e9a1d6b8-f32e-4e79-a2b7-1645c3a9d084)

```text
qvs
het volumedebiet van het systeem [l/min].
Als alternatief kan de concentratie aan het begin van de bemonsteringsleiding abrupt worden veranderd door van het nulgas op het ijkgas over te schakelen, waarbij de druk op hetzelfde niveau wordt gehouden als in normaal bedrijf. Indien de afgelezen waarde van een correct gekalibreerde analysator na een toereikende tijdsduur ≤ 99 % van de toegevoerde concentratie is, moet het lekprobleem worden opgelost.
4.2. Starten en stabiliseren van het PEMS
Het PEMS wordt ingeschakeld, opgewarmd en gestabiliseerd volgens de specificaties van de PEMS-fabrikant tot de belangrijkste functionele parameters, zoals druk, temperatuur en debiet, de juiste werkingsinstellingen hebben bereikt. Om te zorgen voor een juiste werking, kan het PEMS tijdens de conditionering van het voertuig worden opgewarmd en gestabiliseerd of ingeschakeld blijven. Er mogen zich in het systeem geen fouten of cruciale waarschuwingen voordoen.
4.3. Voorbereiding van het bemonsteringssysteem
Het bemonsteringssysteem, bestaande uit de bemonsteringssonde en bemonsteringsleidingen, wordt voorbereid voor de test volgens de instructies van de PEMS-fabrikant. Er wordt voor gezorgd dat het bemonsteringssysteem schoon is en vrij van vochtcondensatie.
4.4. Voorbereiding van de uitlaatgasmassadebietmeter (EFM)
Indien de EFM wordt gebruikt voor het meten van het uitlaatgasmassadebiet, wordt deze doorgeblazen en voorbereid voor gebruik volgens de specificaties van de EFM-fabrikant. Hierdoor worden de eventuele condensatie en afzettingen uit de leidingen en de bijbehorende meetpoorten verwijderd.
4.5. Controle en kalibratie van de analysatoren voor het meten van gasvormige emissies
De nul- en de ijkkalibratie van de analysatoren worden uitgevoerd met kalibratiegassen die voldoen aan punt 5 van aanhangsel 5. De kalibratiegassen worden gekozen aan de hand van de bandbreedte van de bij de RDE-tests te verwachten concentraties van verontreinigende stoffen. Om het verloop van de analysator zo veel mogelijk te beperken, is het aanbevolen om de nul- en ijkkalibratie van analysatoren te verrichten bij een omgevingstemperatuur die zo goed mogelijk overeenkomt met de temperatuur waaraan de testapparatuur tijdens de rit wordt blootgesteld.
4.6. Controle van de analysator voor het meten van deeltjesemissies
De nulwaarde van de analysator wordt geregistreerd door omgevingslucht die met een HEPA-filter is gereinigd, te bemonsteren op een geschikt bemonsteringspunt, idealiter bij de inlaat van de bemonsteringsleiding. Het signaal wordt geregistreerd bij een constante frequentie van een meervoud van 1,0 Hz gedurende twee minuten, en hiervan wordt het gemiddelde genomen; de uiteindelijke concentratie moet binnen de specificaties van de fabrikant vallen, maar mag niet hoger zijn dan 5000 deeltjes per kubieke centimeter.
4.7. Bepaling van de voertuigsnelheid
De voertuigsnelheid wordt bepaald met ten minste een van de onderstaande methoden:
a)
een sensor (bv. optische of microgolfsensor); indien de voertuigsnelheid wordt bepaald met een sensor, moeten de snelheidsmetingen voldoen aan de voorschriften van punt 8 van aanhangsel 5, ofwel wordt de afstand van de totale rit die door de sensor is bepaald, vergeleken met een referentieafstand die is verkregen uit een digitale wegenkaart of topografische kaart. De totale met de sensor bepaalde afstand van de rit mag niet meer dan 4 % afwijken van de referentieafstand;
b)
de ECU; indien de voertuigsnelheid wordt bepaald met de ECU, wordt de totale afstand van de rit gevalideerd overeenkomstig punt 3 van aanhangsel 6, en wordt het ECU-snelheidssignaal zo nodig bijgesteld om te voldoen aan punt 3 van aanhangsel 6. Als alternatief kan de afstand van de totale rit zoals bepaald met de ECU worden vergeleken met een referentieafstand die is verkregen uit een digitale wegenkaart of topografische kaart. De totale met de ECU bepaalde afstand van de rit mag niet meer dan 4 % afwijken van de referentieafstand;
c)
```

### eu-regulation-2017-1151 p-b32f06a56dc2f1015e39adb6 (cited by lk-6ac863fc-875e-4e72-a1c9-30ca9e48000f, lk-8f3cdb02-46ac-4cb7-b19e-5d06f7219ab8, lk-e9a1d6b8-f32e-4e79-a2b7-1645c3a9d084)

```text
een GNSS; indien de voertuigsnelheid wordt bepaald met een GNSS, wordt de afstand van de totale rit vergeleken met de metingen van een andere methode overeenkomstig punt 6.5 van aanhangsel 4.
4.8. Controle van de PEMS-opstelling
De juistheid van verbindingen met alle sensoren en, indien van toepassing, de ECU wordt gecontroleerd. Indien motorparameters worden ingewonnen, moet worden gewaarborgd dat de ECU de waarden correct weergeeft (bv. motortoerental van nul [omw./min] met de verbrandingsmotor in de stand contact aan/motor uit). Er mogen zich in het PEMS-systeem geen fouten of cruciale waarschuwingen voordoen.
5. EMISSIETEST
5.1. Begin test
De bemonstering, meting en registratie van parameters begint vóór het begin van de test (zoals gedefinieerd in punt 2.6.5 van deze bijlage). Vóór het begin van de test moet worden nagegaan of alle nodige parameters worden geregistreerd door het datalogsysteem.
Om de tijdsalignering te vergemakkelijken, is het aan te bevelen de aan de tijdsalignering onderworpen parameters te registreren, hetzij door een enkele gegevensregistratievoorziening, hetzij met een gesynchroniseerde tijdstempel.
5.2. Test
De bemonstering, meting en registratie van parameters wordt voortgezet gedurende de gehele test van het voertuig op de weg. De motor mag worden stopgezet en gestart, maar de bemonstering van de emissies en de registratie van de parameters worden voortgezet. Herhaaldelijk afslaan van de motor (d.w.z. onbedoeld stoppen van de motor) moet worden vermeden tijdens een RDE-rit. Eventuele waarschuwingssignalen die wijzen op een slechte werking van het PEMS, worden gedocumenteerd en geverifieerd. Bij een of meerdere foutsignalen wordt de test ongeldig verklaard. Bij de registratie van de parameters moeten de gegevens voor meer dan 99 % compleet zijn. De meting en de registratie van gegevens mogen worden onderbroken gedurende minder dan 1 % van de totale duur van de rit, maar niet langer dan een aaneengesloten duur van 30 s, en uitsluitend in het geval van onbedoeld signaalverlies of voor onderhoud van het PEMS. Onderbrekingen kunnen rechtstreeks door het PEMS worden geregistreerd, maar het is niet toegestaan om onderbrekingen in de geregistreerde parameter aan te brengen via de voorbehandeling, uitwisseling of nabehandeling van gegevens. Indien automatische nulstelling wordt toegepast, gebeurt dit aan de hand van een soortgelijke traceerbare nulnorm als die waarmee de analysator op nul wordt gesteld. Het wordt sterk aanbevolen het PEMS-systeemonderhoud te beginnen tijdens perioden waarin de voertuigsnelheid nul bedraagt.
5.3. Einde test
Buitensporig langdurig stationair draaien van de motor na het beëindigen van de rit moet worden vermeden. De gegevensregistratie wordt voortgezet na het einde van de test (zoals gedefinieerd in punt 2.6.6 van deze bijlage) en tot de responstijd van de bemonsteringssystemen is verstreken. Voor voertuigen met een signaal dat regeneratie aangeeft, wordt de OBD-controle direct na de gegevensregistratie verricht en gedocumenteerd, voordat er verder met het voertuig wordt gereden.
6. PROCEDURES NA DE TEST
6.1. Controle van de analysatoren voor het meten van de gasvormige emissies
Het nulpunt en het meetbereik van de analysatoren van gasvormige componenten worden gecontroleerd met behulp van kalibratiegassen die identiek zijn aan de gassen die op grond van punt 4.5 worden gebruikt om het nul- en responsverloop van de analysator te beoordelen in vergelijking met de kalibratie vóór de test. Het is toegestaan om de analysator op nul te stellen alvorens het ijkresponsverloop te controleren, indien is vastgesteld dat het nulresponsverloop binnen het toegestane bereik viel. De controle van het verloop na de test moet zo snel mogelijk na de test worden voltooid, en voordat het PEMS of de individuele analysatoren of sensoren zijn uitgeschakeld of zijn omgeschakeld naar een niet-actieve modus. Het verschil tussen de resultaten vóór en na de test moet voldoen aan de eisen van tabel A4/2.
Tabel A4/2
Toegestaan verloop van de analysator tijdens een PEMS-test
Verontreinigende stof
Absoluut nulresponsverloop
Absoluut ijkresponsverloop (1)
CO2
```

### eu-regulation-2017-1151 p-ba7e0e48265d3d28b05a742d (context by lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0005)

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

### eu-regulation-2017-1151 p-a282be547202b6cc496da32d (context by lk-8f3cdb02-46ac-4cb7-b19e-5d06f7219ab8, lk-e9a1d6b8-f32e-4e79-a2b7-1645c3a9d084)

```text
≤ 2 000 ppm, per test
≤ 2 % van de afgelezen waarde of ≤ 2 000 ppm per test, waarbij de grootste waarde van toepassing is
CO
≤ 75 ppm per test
≤ 2 % van de afgelezen waarde of ≤ 75 ppm per test, waarbij de grootste waarde van toepassing is
NOX
≤ 3 ppm per test
≤ 2 % van de afgelezen waarde of ≤ 3 ppm per test, waarbij de grootste waarde van toepassing is
CH4
≤ 10 ppm C1 per test
≤ 2 % van de afgelezen waarde of ≤ 10 ppm C1 per test, waarbij de grootste waarde van toepassing is
THC:
≤ 10 ppm C1 per test
≤ 2 % van de afgelezen waarde of ≤ 10 ppm C1 per test, waarbij de grootste waarde van toepassing is
(1)
Indien het nulresponsverloop binnen het toelaatbare bereik blijft, is het toegestaan de analysator op nul te stellen alvorens het ijkresponsverloop te controleren.
Indien het verschil tussen de controleresultaten vóór en na de test van het nulresponsverloop en het ijkresponsverloop groter is dan toegestaan, zijn alle testresultaten ongeldig en moet de test worden herhaald.
6.2. Controle van de analysator voor het meten van deeltjesemissies
De nulwaarde van de analysator wordt geregistreerd volgens punt 4.6.
6.3. Controle van de metingen van emissies op de weg
```

### eu-regulation-2017-1151 p-c3b5f421baf49c3dbfe10e47 (context by lk-b19c3a84-527e-4e31-bf65-1408eac20001)

```text
Karakteristieke CO2-curve van het voertuig en toleranties voor OVC-HEV’s
4.4.
Vensters met lage, gemiddelde en hoge snelheid
4.4.1. De vensters worden ingedeeld in snelheidsklassen „laag”, „gemiddeld” en „hoog” naargelang van hun gemiddelde snelheid.
4.4.1.1 Vensters met een lage snelheid
Vensters met een lage snelheid worden gekenmerkt door een gemiddelde grondsnelheid van het voertuig
van minder dan 45 km/h.
4.4.1.2 Vensters met een gemiddelde snelheid
Vensters met een gemiddelde snelheid worden gekenmerkt door een gemiddelde grondsnelheid van het voertuig
van minstens 45 km/h en minder dan 80 km/h.Voor voertuigen die zijn voorzien van een snelheidsbegrenzer die de snelheid van het voertuig beperkt tot 90 km/h, worden vensters met een gemiddelde snelheid gekenmerkt door een voertuigsnelheid
lager dan 70 km/h.
4.4.1.3 Vensters met hoge snelheid
Vensters met een hoge snelheid worden gekenmerkt door een gemiddelde grondsnelheid van het voertuig
van minstens 80 km/h en minder dan 145 km/h.Voor voertuigen die zijn voorzien van een snelheidsbegrenzer die de snelheid van het voertuig beperkt tot 90 km/h, worden vensters met een hoge snelheid gekenmerkt door een gemiddelde voertuigsnelheid
van minstens 70 km/h en minder dan 90 km/h.
Figuur A8/5
Karakteristieke CO2-curve van het voertuig: definities voor lage, gemiddelde en hoge snelheid (geïllustreerd voor ICE-voertuigen en NOVC-HEV’s), met uitzondering van voertuigen van categorie N2 die zijn uitgerust met een snelheidsbegrenzer die de snelheid van het voertuig tot 90 km/h beperkt
Figuur A8/6
Karakteristieke CO2-curve van het voertuig: definities voor lage, gemiddelde en hoge snelheid (geïllustreerd voor OVC-HEV’s), met uitzondering van voertuigen die zijn uitgerust met een snelheidsbegrenzer die de snelheid van het voertuig tot 90 km/h beperkt
4.5.1. Beoordeling van de geldigheid van de rit
```

### eu-regulation-2017-1151 p-c77afc608430cce4126839cf (cited by lk-b19c3a84-527e-4e31-bf65-1408eac20001)

```text
4.5.1.1 Toleranties rond de karakteristieke CO2-curve van het voertuig
De boventolerantie van de karakteristieke CO2-curve van het voertuig is tol 1H = 45 % voor rijden met lage snelheid en tol 1H = 40 % voor rijden met gemiddelde en hoge snelheid.
De benedentolerantie van de karakteristieke CO2-curve van het voertuig is tol 1L = 25 % voor ICE-voertuigen en NOVC-HEV’s en tol 1L = 100 % voor OVC-HEV’s.
4.5.1.2 Beoordeling van de geldigheid van de test
De test is geldig wanneer ten minste 50 % van de vensters met lage, gemiddelde en hoge snelheid zich binnen de voor de karakteristieke CO2-curve gedefinieerde primaire tolerantie bevindt.
Voor NOVC-HEV’s en OVC-HEV’s, kan, indien niet aan het voorgeschreven minimum van 50 % tussen tol 1H en tol 1L wordt voldaan, de hoogste positieve tolerantie tol 1H worden verhoogd totdat de waarde tol 1H van 50 % is bereikt.
Voor OVC-HEV’s is de test nog steeds geldig wanneer er geen MAW’s worden berekend doordat de verbrandingsmotor niet inschakelt.
Aanhangsel 9
Beoordeling van het overschot of gebrek aan dynamiek van de rit
1. Inleiding
In dit aanhangsel worden de procedures beschreven voor het verifiëren van de dynamiek van de rit, door het overschot of gebrek aan dynamiek tijdens een RDE-rit te bepalen.
2. Symbolen, parameters en eenheden
a
—
versnelling [m/s2]
ai
—
versnelling in tijdstap i [m/s2]
apos
—
```

### eu-regulation-2017-1151 p-73584568c633066142573aaa (context by lk-b19c3a84-527e-4e31-bf65-1408eac20001)

```text
positieve versnelling groter dan 0,1 m/s2 [m/s2]
apos,i,k
—
positieve versnelling groter dan 0,1 m/s2 in tijdstap i, rekening houdend met de aandelen stad, buitenweg en snelweg [m/s2]
ares
—
versnellingsresolutie [m/s2]
di
—
afgelegde afstand in tijdstap i [m]
di,k
—
afgelegde afstand in tijdstap i, rekening houdend met de aandelen stad, buitenweg en snelweg [m]
Index (i)
—
afzonderlijke tijdstap
Index (j)
—
afzonderlijke tijdstap van gegevensreeksen met positieve versnelling
Index (k)
```

### eu-regulation-2017-1151 p-c3550ecc8edaa41a70bbcf4b (context by lk-b19c3a84-527e-4e31-bf65-1408eac20004)

```text
—
verwijst naar de desbetreffende categorie (t = totaal, u = stedelijk, r = buitenweg, m = snelweg)
Mk
—
aantal steekproeven voor de aandelen stad, buitenweg en snelweg met een positieve versnelling groter dan 0,1 m/s2
Nk
—
totaal aantal steekproeven voor de aandelen stad, buitenweg en snelweg en de volledige rit
RPAk
—
relatieve positieve versnelling voor de aandelen stad, buitenweg en snelweg [m/s2 of kWs/(kg*km)]
tk
—
duur van de aandelen stad, buitenweg en snelweg en de volledige rit [s]
v
—
voertuigsnelheid [km/h]
vi
—
werkelijke voertuigsnelheid in tijdstap i [km/h]
```

### eu-regulation-2017-1151 p-6e89d9f56e0d05dfbfd1fd47 (cited by lk-b19c3a84-527e-4e31-bf65-1408eac20004)

```text
vi,k
—
werkelijke voertuigsnelheid in tijdstap i, rekening houdend met de aandelen stad, buitenweg en snelweg [km/h]
(v × a)i
—
werkelijke voertuigsnelheid per versnelling in tijdstap i [m2/s3 of W/kg]
(v × a)j,k
—
werkelijke voertuigsnelheid per positieve versnelling groter dan 0,1 m/s2 in tijdstap j, rekening houdend met de aandelen stad, buitenweg en snelweg [m2/s3 of W/kg]
(v × apos)k-[95]
—
95e percentiel van het product van de voertuigsnelheid per positieve versnelling groter dan 0,1 m/s2 voor de aandelen stad, buitenweg en snelweg [m2/s3 of W/kg]
—
gemiddelde voertuigsnelheid voor de aandelen stad, buitenweg en snelweg [km/h]
3. Ritindicatoren
3.1. Berekeningen
3.1.1. Voorbewerking van gegevens
Dynamische parameters zoals versnelling, v × aapos of RPA worden bepaald met een snelheidssignaal met een nauwkeurigheid van 0,1 % boven de 3 km/h en een bemonsteringsfrequentie van 1 Hz. Als alternatief kan de acceleratie worden bepaald met een nauwkeurigheid van 0,01 m/s2 en een bemonsteringsfrequentie van 1 Hz. In dat geval is een afzonderlijk snelheidssignaal nodig voor v × aapos , dat een nauwkeurigheid moet hebben van ten minste 0,1 km/h. De juiste snelheidscurve vormt de basis voor verdere berekeningen en voor de indeling in klassen (binning), zoals beschreven in de punten 3.1.2 en 3.1.3.
3.1.2. Berekening van afstand, versnelling en (v × a)
De volgende berekeningen worden uitgevoerd over de hele op tijd gebaseerde snelheidscurve van het begin tot het einde van de testgegevens.
```

### eu-regulation-2017-1151 p-180bb7182327cc9ce1a7ce8b (context by lk-b19c3a84-527e-4e31-bf65-1408eac20004)

```text
De toename van de afstand per steekproef wordt als volgt berekend:
waarbij
di
de afgelegde afstand in tijdstap i is [m];
ν i
de werkelijke voertuigsnelheid in tijdstap i is [km/h];
N t
het totale aantal steekproeven is.
De versnelling wordt als volgt berekend:
waarbij
ai
de versnelling in tijdstap i is [m/s2].
Voor i = 1: vi–1 = 0,
voor i = Nt: vi+ 1 =0.
Het product van de voertuigsnelheid per versnelling wordt als volgt berekend:
▼M6
▼M5
waarbij
(v × a)i
het product van de werkelijke voertuigsnelheid per versnelling in tijdstap i is [m2/s3 of W/kg].
```

