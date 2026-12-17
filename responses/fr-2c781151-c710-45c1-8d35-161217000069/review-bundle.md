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
  "seconds": 11.6,
  "detail": "run by the remote factory executor at 44a5830c384a38e63331717cba7123fcd7f07254"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.6,
  "detail": "run by the remote factory executor at 44a5830c384a38e63331717cba7123fcd7f07254"
 }
]
```

## lk-2c7d4be1-7f28-45ca-9c31-8736ebc1549a

- inputSha256: `d83150a3db63b15a3f4c8266945a4966a3522b368b71865029424618bd704126`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-bfdbec90e3b9695dfadd2bf3 (context), eu-regulation-2017-1151/p-72f7d3a37f53e90162d34a75 (cited), eu-regulation-2017-1151/p-277c3a2a972ad1e8480da581 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2c7d4be1-7f28-45ca-9c31-8736ebc1549a","kind":"definition","title":"Cold-start period in RDE testing","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-72f7d3a37f53e90162d34a75","quote":"„koudestartperiode”: de periode vanaf het begin van de test zoals gedefinieerd in punt 2.6.5 tot het moment dat het voertuig gedurende vijf minuten heeft gedraaid."},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-72f7d3a37f53e90162d34a75","quote":"Indien de temperatuur van de koelvloeistof is vastgesteld, eindigt de koudestartperiode zodra de koelvloeistof voor de eerste keer is opgelopen tot ten minste 70 °C, maar niet later dan vijf minuten na het starten van de motor."},{"id":"e3","sourceId":"eu-regulation-2017-1151","passageId":"p-72f7d3a37f53e90162d34a75","quote":"Als de koelmiddeltemperatuur niet kan worden gemeten, mag op verzoek van de fabrikant en met goedkeuring van de goedkeuringsinstantie de motorolietemperatuur worden gebruikt in plaats van de koelmiddeltemperatuur;"}],"actor":{"text":"Emission test procedure","evidenceIds":["e1","e2","e3"]},"action":{"text":"End the cold-start period at the specified time or coolant threshold.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"If coolant temperature is determined, the first attainment of 70°C ends the period, capped at five minutes.","evidenceIds":["e2"]}],"exceptions":[{"text":"Oil temperature may substitute when coolant cannot be measured, at manufacturer request and approval-authority consent.","evidenceIds":["e3"]}],"timing":[{"text":"Five-minute limit.","evidenceIds":["e1","e2"]}],"limitations":["Technical type-approval/test requirement, not a routine construction fleet operator obligation. Check the actual annex and referenced provisions, vehicle category, transitional dates and authentic amending texts. Mechanical article labels are not annex identifiers.","Unreviewed research; no effective period or final applicability decision asserted."]}
```

## lk-6ac863fc-875e-4e72-a1c9-30ca9e480005

- inputSha256: `365ab2cac2fb8a1ceb2a45a511ccd80beaccb388fa4c6bffcbf178d8c5f80401`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-478c6cded2971035ffef104b (context), eu-regulation-2017-1151/p-b0d67ac378babe032b69c7f1 (cited), eu-regulation-2017-1151/p-a2498edb6bd3f27f5bbcad55 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6ac863fc-875e-4e72-a1c9-30ca9e480005","kind":"threshold","title":"RDE urban speed class average","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-b0d67ac378babe032b69c7f1","quote":"De gemiddelde snelheid (inclusief perioden van stilstand) in de snelheidsklasse „stad” moet tussen 15 en 40 km/h bedragen."}],"actor":{"text":"RDE trip planner and test operator","evidenceIds":["e1"]},"action":{"text":"Ensure mean speed including stationary periods in the urban speed class is between 15 and 40 km/h.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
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

## lk-6ac863fc-875e-4e72-a1c9-30ca9e480009

- inputSha256: `3b6e87feccb3f389e466119a403703b88c734285ae84a13d9db8e4799dda38e2`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-a2498edb6bd3f27f5bbcad55 (context), eu-regulation-2017-1151/p-087b5777ebbd67a9ef9eb17a (cited), eu-regulation-2017-1151/p-adf506ba81d24b0a035b9945 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6ac863fc-875e-4e72-a1c9-30ca9e480009","kind":"prohibition","title":"RDE trip data integrity","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-087b5777ebbd67a9ef9eb17a","quote":"Om de gegevensintegriteit te bewaren, is het niet toegestaan om gegevens van verschillende RDE-ritten te combineren in één gegevensreeks of om gegevens van een RDE-rit te wijzigen of te verwijderen, behalve in uitdrukkelijk in deze bijlage genoemde gevallen."}],"actor":{"text":"RDE data processor","evidenceIds":["e1"]},"action":{"text":"Do not combine data from different RDE trips into a single series, or modify or delete trip data, except where expressly permitted in the annex.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6ac863fc-875e-4e72-a1c9-30ca9e48000a

- inputSha256: `15a25ee44dc0a5e697ba38770224dcf8cbc1d4fc0869c6d221cb77ec50110481`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-a2498edb6bd3f27f5bbcad55 (context), eu-regulation-2017-1151/p-087b5777ebbd67a9ef9eb17a (cited), eu-regulation-2017-1151/p-adf506ba81d24b0a035b9945 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6ac863fc-875e-4e72-a1c9-30ca9e48000a","kind":"obligation","title":"Include cold-start pollutant emissions","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-087b5777ebbd67a9ef9eb17a","quote":"Emissies van verontreinigende gassen en deeltjesaantalemissies tijdens de koude start, zoals gedefinieerd in punt 2.6.1, moeten worden opgenomen in de normale beoordeling volgens de aanhangsels 7 en 11."}],"actor":{"text":"RDE emissions calculation operator","evidenceIds":["e1"]},"action":{"text":"Include pollutant gas and particle-number emissions during cold start as defined in point 2.6.1 in the normal assessment under Appendices 7 and 11.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6c50e9b3-2d48-4ef7-a3f1-89b7cde6210a

- inputSha256: `745e5f9e800dc551d8ccc05e7a176dade040bf4bb32ff07bb627338c495a3ff9`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-b2471563ba346e3545e0b719 (context), eu-regulation-2017-1151/p-b96a17ccb5038e3e55b5c733 (cited), eu-regulation-2017-1151/p-c58b31d4628b84f4fc5db0ac (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6c50e9b3-2d48-4ef7-a3f1-89b7cde6210a","kind":"obligation","title":"RDE urban test distance calculation","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-b96a17ccb5038e3e55b5c733","quote":"Het aantal routepunten van 1 m die overeenstemmen met de stedelijke gegevensreeksen moet worden geïntegreerd en omgezet in km"}],"actor":{"text":"RDE elevation and urban-distance calculation procedure","evidenceIds":["e1"]},"action":{"text":"Integrate the corresponding one-metre urban route points and convert them into kilometres.","evidenceIds":["e1"]},"quantities":[{"text":"Route-point spacing 1 m; output km.","evidenceIds":["e1"]}],"limitations":["Technical type-approval/test requirement, not a routine construction fleet operator obligation. Check the actual annex and referenced provisions, vehicle category, transitional dates and authentic amending texts. Mechanical article labels are not annex identifiers.","Unreviewed research; no effective period or final applicability decision asserted."]}
```

## lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0005

- inputSha256: `d1ebf1c03b34aa4293fff2c615ab7722b254df0c8dc765098f4b9136b3d28b6d`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-ba7e0e48265d3d28b05a742d (context), eu-regulation-2017-1151/p-08a12801b0401fb0fc0d79a5 (cited), eu-regulation-2017-1151/p-0aa58b5cec77e8d379f4544c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0005","kind":"obligation","title":"RDE numerical rounding","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-08a12801b0401fb0fc0d79a5","quote":"De tussentijdse en eindresultaten van de emissietest zoals berekend in aanhangsel 11 moeten in één stap worden afgerond op het aantal cijfers achter de komma dat is vermeld in de toepasselijke emissienorm plus één extra significant cijfer. Eerdere stappen in de berekeningen mogen niet worden afgerond."}],"actor":{"text":"RDE emissions calculation procedure","evidenceIds":["e1"]},"action":{"text":"Round intermediate and final Appendix 11 results in one step to the applicable emissions standard's decimal precision plus one additional significant digit; do not round earlier calculation steps.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000c

- inputSha256: `58344c3fdd503a315dd2428e657c5ef517264410468725780817a3d09d5f6480`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-5c4221d6f38a98f779221889 (context), eu-regulation-2017-1151/p-a7206639b90f7b1f654a9710 (cited), eu-regulation-2017-1151/p-162f7435aa26d49ec978acbe (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000c","kind":"obligation","title":"Recording engine-off instantaneous measurements","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-a7206639b90f7b1f654a9710","quote":"Eventuele metingen van momentane emissies of het uitlaatgasdebiet die zijn verkregen terwijl de verbrandingsmotor is uitgeschakeld, worden geregistreerd in het gegevensuitwisselingsdossier."}],"actor":{"text":"RDE data recording procedure","evidenceIds":["e1"]},"action":{"text":"Record any instantaneous emissions or exhaust flow measurements obtained while the combustion engine is switched off in the data exchange file.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000b

- inputSha256: `c74ad5ab6c02af0484a6fa6b9ff0e5b08342f36f81076d93890fa60bac88a092`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-b5cc34b9e3b711f22560ab59 (context), eu-regulation-2017-1151/p-cdc7147672ded02131be51bd (cited), eu-regulation-2017-1151/p-20eca37a657d694a0a3b8983 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000b","kind":"obligation","title":"Use negative instantaneous gaseous emissions when applicable","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-cdc7147672ded02131be51bd","quote":"Indien van toepassing moeten in alle verdere gegevensevaluaties negatieve momentane emissiewaarden worden gebruikt."}],"actor":{"text":"RDE data evaluation operator","evidenceIds":["e1"]},"action":{"text":"Use negative instantaneous emissions values in all subsequent data evaluations where applicable.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE measurement and data-evaluation requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicable equipment and test scope, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000d

- inputSha256: `07e380edf12f23bd035d7829838a4c0963123e4089ad032fb0b5daf549d5c602`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-a65c75f281309557bb3dd4d3 (context), eu-regulation-2017-1151/p-3f496516555d31698927bc3f (cited), eu-regulation-2017-1151/p-07d5cbb764c6d236a2ad40c3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000d","kind":"threshold","title":"Moving-average window calculation starting speed","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-3f496516555d31698927bc3f","quote":"De berekening begint wanneer de grondsnelheid van het voertuig hoger dan of gelijk aan 1 km/h is en omvat perioden waarin wordt gereden, maar geen CO2 wordt uitgestoten en waarin de grondsnelheid van het voertuig hoger dan of gelijk aan 1 km/h is."}],"actor":{"text":"RDE moving-average calculation operator","evidenceIds":["e1"]},"action":{"text":"Start calculation when ground speed reaches at least 1 km/h and include driving intervals with no CO2 emissions when ground speed remains at least 1 km/h.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE measurement and data-evaluation requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicable equipment and test scope, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-b19c3a84-527e-4e31-bf65-1408eac20001

- inputSha256: `e099b22540eaac55c3541a6cdf5def171fca6d915021f19a321d338da55fd966`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-c3b5f421baf49c3dbfe10e47 (context), eu-regulation-2017-1151/p-c77afc608430cce4126839cf (cited), eu-regulation-2017-1151/p-73584568c633066142573aaa (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b19c3a84-527e-4e31-bf65-1408eac20001","kind":"threshold","title":"RDE moving-average window validity criterion","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-c77afc608430cce4126839cf","quote":"De test is geldig wanneer ten minste 50 % van de vensters met lage, gemiddelde en hoge snelheid zich binnen de voor de karakteristieke CO2-curve gedefinieerde primaire tolerantie bevindt."}],"actor":{"text":"RDE test evaluator","evidenceIds":["e1"]},"action":{"text":"Under the stated primary tolerance criterion, at least 50% of windows in the low, medium and high speed categories must be within the primary tolerance for the characteristic CO2 curve.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE testing, data evaluation or type approval requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicability, referenced standards and transitional provisions.","Read the adjacent tolerance-adjustment and plug-in hybrid exceptions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-b19c3a84-527e-4e31-bf65-1408eac20002

- inputSha256: `0276176702c4a6cee9151e5892ed33261ab3856911b1f91360c9d0d90aa15f0c`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-96104057898c0ef9f9e2b0b1 (context), eu-regulation-2017-1151/p-c3b5f421baf49c3dbfe10e47 (cited), eu-regulation-2017-1151/p-c77afc608430cce4126839cf (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b19c3a84-527e-4e31-bf65-1408eac20002","kind":"obligation","title":"Moving-average window speed classification","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-c3b5f421baf49c3dbfe10e47","quote":"De vensters worden ingedeeld in snelheidsklassen „laag”, „gemiddeld” en „hoog” naargelang van hun gemiddelde snelheid."}],"actor":{"text":"RDE test evaluator","evidenceIds":["e1"]},"action":{"text":"Classify windows into low, medium and high speed categories according to average speed.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE testing, data evaluation or type approval requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicability, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-b19c3a84-527e-4e31-bf65-1408eac20004

- inputSha256: `1d45bd2cbed981741580ed959d9a08cddd7511bb0e460997c494392019a66dc5`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-c3550ecc8edaa41a70bbcf4b (context), eu-regulation-2017-1151/p-6e89d9f56e0d05dfbfd1fd47 (cited), eu-regulation-2017-1151/p-180bb7182327cc9ce1a7ce8b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b19c3a84-527e-4e31-bf65-1408eac20004","kind":"obligation","title":"RDE dynamic evaluation of entire speed trace","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-6e89d9f56e0d05dfbfd1fd47","quote":"De volgende berekeningen worden uitgevoerd over de hele op tijd gebaseerde snelheidscurve van het begin tot het einde van de testgegevens."}],"actor":{"text":"RDE dynamic data evaluator","evidenceIds":["e1"]},"action":{"text":"Perform the described calculations over the entire time-based speed trace from the start to the end of the test data.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE testing, data evaluation or type approval requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicability, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-b19c3a84-527e-4e31-bf65-1408eac20005

- inputSha256: `fa83de8ac4f0804b74f673299fe27b252512496ad83d4c20a96a220b8a8a7e6c`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-1d16a86fcf81ec4a6cf5bc48 (context), eu-regulation-2017-1151/p-1b28234f8350d5ca7b8ee892 (cited), eu-regulation-2017-1151/p-d52754db51d1de3d73f92a55 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b19c3a84-527e-4e31-bf65-1408eac20005","kind":"reference","title":"Combustion engine operating determination for RDE calculation","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-1b28234f8350d5ca7b8ee892","quote":"De werking van de verbrandingsmotor wordt bepaald overeenkomstig punt 2.5.2. van dit aanhangsel."}],"actor":{"text":"RDE result evaluator","evidenceIds":["e1"]},"action":{"text":"Determine combustion engine operation under point 2.5.2 of the appendix.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE testing, data evaluation or type approval requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicability, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-b19c3a84-527e-4e31-bf65-1408eac20006

- inputSha256: `fa37385d289279f14653098b7d98f41fb58e2ef53e5e052e44a9bb054832fbd8`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-d77c078929f11a0a086645a5 (context), eu-regulation-2017-1151/p-6f739fd99cb977094a291c37 (cited), eu-regulation-2017-1151/p-0f13dbcb148a3ed0cd7b802f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b19c3a84-527e-4e31-bf65-1408eac20006","kind":"obligation","title":"Two-step calculation of cumulative positive elevation gain","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-6f739fd99cb977094a291c37","quote":"Het aantal tijdens een RDE-rit overwonnen positieve hoogtemeters wordt berekend in een procedure met twee stappen, bestaande in i) de correctie van de gegevens over de momentane hoogtepositie van het voertuig en ii) de berekening van de overwonnen hoogtemeters."}],"actor":{"text":"RDE elevation data evaluator","evidenceIds":["e1"]},"action":{"text":"Determine cumulative positive elevation gain by correcting instantaneous altitude data and then calculating elevation gain.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE testing, data evaluation or type approval requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicability, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-b19c3a84-527e-4e31-bf65-1408eac20007

- inputSha256: `52a1bbff702eebf84390bf3796307b85076c371453a3be188f1c90eea6b2dad6`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-1b28234f8350d5ca7b8ee892 (context), eu-regulation-2017-1151/p-d52754db51d1de3d73f92a55 (cited), eu-regulation-2017-1151/p-34d2528ee7e90f7e4eaf6c74 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b19c3a84-527e-4e31-bf65-1408eac20007","kind":"obligation","title":"Applicable regeneration factors in final RDE results","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-d52754db51d1de3d73f92a55","quote":"Eventuele Ki-factoren die van toepassing zijn overeenkomstig punt 5.3.4. van deze bijlage moeten worden toegepast."}],"actor":{"text":"RDE result evaluator","evidenceIds":["e1"]},"action":{"text":"Apply applicable Ki factors in accordance with point 5.3.4 of the annex.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE testing, data evaluation or type approval requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicability, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba04

- inputSha256: `0209ee2187d75fac5e946b91a6600c45e0d0d28461af8cb31a0106b4296c1ec6`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-a282be547202b6cc496da32d (context), eu-regulation-2017-1151/p-d2707f26376a4ac5a9525ff7 (cited), eu-regulation-2017-1151/p-74a2b7d17e5f3841e980d960 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba04","kind":"obligation","title":"GNSS altitude correction provenance","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-d2707f26376a4ac5a9525ff7","quote":"Indien de hoogte slechts is gemeten met een GNSS, worden de hoogtegegevens van de GNSS gecontroleerd op consistentie en eventueel gecorrigeerd."},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-d2707f26376a4ac5a9525ff7","quote":"Metingen die meer dan 40 m afwijken van de hoogte die wordt weergegeven op de topografische kaart, worden handmatig gecorrigeerd. De oorspronkelijke en niet-gecorrigeerde gegevens worden bewaard en de gecorrigeerde gegevens worden gemarkeerd."}],"actor":{"text":"RDE procedure using only GNSS altitude","evidenceIds":["e1","e2"]},"action":{"text":"Check GNSS altitude against suitable terrain model or topographic map, correct readings diverging by more than 40 m from the map, retain uncorrected originals and mark corrections.","evidenceIds":["e1","e2"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval or laboratory procedure, not a routine construction fleet obligation. Verify precise annex, tables, vehicle category, cited instruments, exceptions, transitional measures and authentic publications before applying.","No final applicability or effective period established; not executable. Empty claim arrays are not proof that no conditions or exceptions exist."]}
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

### eu-regulation-2017-1151 p-bfdbec90e3b9695dfadd2bf3 (context by lk-2c7d4be1-7f28-45ca-9c31-8736ebc1549a)

```text
de gemeten of berekende waarde is;
n
het aantal waarden is;
2.4.4.
„helling” van een lineaire regressie (a 1):
waarbij
xi
de werkelijke waarde van de referentieparameter is;
yi
de werkelijke waarde van de te controleren parameter is;
de gemiddelde waarde van de referentieparameter is;
de gemiddelde waarde van de te controleren parameter is;
n
het aantal waarden is;
2.4.5.
„standaardfout van de schatting” (SEE) :
waarbij
ý
de geschatte waarde van de te controleren parameter is;
yi
```

### eu-regulation-2017-1151 p-72f7d3a37f53e90162d34a75 (cited by lk-2c7d4be1-7f28-45ca-9c31-8736ebc1549a)

```text
de werkelijke waarde van de te controleren parameter is;
n
het aantal waarden is.
2.5.
Voor de toepassing van deze bijlage wordt met betrekking tot andere items verstaan onder:
2.5.1.
„koudestartperiode”: de periode vanaf het begin van de test zoals gedefinieerd in punt 2.6.5 tot het moment dat het voertuig gedurende vijf minuten heeft gedraaid. Indien de temperatuur van de koelvloeistof is vastgesteld, eindigt de koudestartperiode zodra de koelvloeistof voor de eerste keer is opgelopen tot ten minste 70 °C, maar niet later dan vijf minuten na het starten van de motor. Als de koelmiddeltemperatuur niet kan worden gemeten, mag op verzoek van de fabrikant en met goedkeuring van de goedkeuringsinstantie de motorolietemperatuur worden gebruikt in plaats van de koelmiddeltemperatuur;
2.5.2.
„uitgeschakelde verbrandingsmotor”: een verbrandingsmotor waarvoor een van de volgende criteria gelden:
—
het gemeten motortoerental is < 50 omw./min;
—
of wanneer het motortoerental niet worden gemeten, het gemeten uitlaatgasmassadebiet is < 3 kg/h;
2.5.3.
„motorregeleenheid”: de elektronische eenheid die verschillende actuatoren controleert met het oog op een optimale prestatie van de aandrijflijn;
2.5.4.
„uitgebreide factor”: een factor die rekening houdt met het effect van uitgebreide temperatuur- en hoogteomstandigheden op verontreinigende emissies;
2.5.5.
„deeltjesaantalemissies” (PN, „Particle number”): het totale aantal door de uitlaat van het voertuig uitgestoten vaste deeltjes ( 23 ), gekwantificeerd volgens de verdunnings-, bemonsterings- en meetmethoden zoals beschreven in deze bijlage.
2.6.
```

### eu-regulation-2017-1151 p-277c3a2a972ad1e8480da581 (context by lk-2c7d4be1-7f28-45ca-9c31-8736ebc1549a)

```text
Voor de toepassing van deze bijlage wordt met betrekking tot de testprocedure verstaan onder:
2.6.1.
„PEMS-rit met koude start”: een rit waarbij het voertuig vóór de test wordt geconditioneerd zoals beschreven in punt 5.3.2;
2.6.2.
„PEMS-rit met warme start”: een rit waarbij het voertuig vóór de test niet wordt geconditioneerd zoals beschreven in punt 5.3.2., maar met een warme motor met een koelmiddeltemperatuur van meer dan 70 °C. Als de koelmiddeltemperatuur niet kan worden gemeten, mag op verzoek van de fabrikant en met goedkeuring van de goedkeuringsinstantie de motorolietemperatuur worden gebruikt in plaats van de koelmiddeltemperatuur;
2.6.3.
„periodiek regenererend systeem”: een voorziening voor verontreinigende-emissiebeheersing (bv. katalysator, deeltjesvanger) die een periodieke regeneratie vergt;
2.6.4.
„reagens”: elk ander product dan brandstof dat aan boord van het voertuig is opgeslagen en op vraag van het systeem voor emissiebeheersing aan het uitlaatgasnabehandelingssysteem wordt verstrekt;
2.6.5.
„begin test”: (figuur 4) wat zich het eerste voordoet van de volgende situaties:
—
hetzij wanneer de verbrandingsmotor voor het eerst wordt gestart;
—
hetzij wanneer het voertuig voor het eerst in beweging komt met een snelheid van meer dan 1 km/h voor OVC-HEV’s en NOVC-HEV’s;
Figuur 4
Definitie begin test
2.6.6.
„einde test”: (figuur 5) het voertuig heeft de rit voltooid, en wat zich het laatste voordoet van de volgende situaties:
—
```

### eu-regulation-2017-1151 p-478c6cded2971035ffef104b (context by lk-6ac863fc-875e-4e72-a1c9-30ca9e480005)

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

### eu-regulation-2017-1151 p-b0d67ac378babe032b69c7f1 (cited by lk-6ac863fc-875e-4e72-a1c9-30ca9e480005, lk-6ac863fc-875e-4e72-a1c9-30ca9e480006, lk-6ac863fc-875e-4e72-a1c9-30ca9e480007)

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

### eu-regulation-2017-1151 p-a2498edb6bd3f27f5bbcad55 (cited by lk-6ac863fc-875e-4e72-a1c9-30ca9e480005, lk-6ac863fc-875e-4e72-a1c9-30ca9e480006, lk-6ac863fc-875e-4e72-a1c9-30ca9e480007, lk-6ac863fc-875e-4e72-a1c9-30ca9e480009, lk-6ac863fc-875e-4e72-a1c9-30ca9e48000a)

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

### eu-regulation-2017-1151 p-087b5777ebbd67a9ef9eb17a (cited by lk-6ac863fc-875e-4e72-a1c9-30ca9e480006, lk-6ac863fc-875e-4e72-a1c9-30ca9e480007, lk-6ac863fc-875e-4e72-a1c9-30ca9e480009, lk-6ac863fc-875e-4e72-a1c9-30ca9e48000a)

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

### eu-regulation-2017-1151 p-adf506ba81d24b0a035b9945 (context by lk-6ac863fc-875e-4e72-a1c9-30ca9e480009, lk-6ac863fc-875e-4e72-a1c9-30ca9e48000a)

```text
Alle gegevens van een RDE-test worden geregistreerd overeenkomstig de door de Commissie verstrekte gegevensuitwisselings- en gegevensrapportagedossiers ( 27 ).
7.7.2. Rapportering en verspreiding van informatie over RDE-typegoedkeuringstests
7.7.2.1. De fabrikant verschaft de goedkeuringsinstantie een technisch rapport. Het technische rapport bestaat uit 4 items:
i)
het gegevensuitwisselingsdossier;
ii)
het rapportagedossier;
iii)
de beschrijving van het voertuig en de motor zoals beschreven in aanhangsel 4 van bijlage I bij Verordening (EU) 2017/1151;
iv)
beeldmateriaal (foto’s en/of video’s) van de installatie van het PEMS in het geteste voertuig. Het aantal afbeeldingen en de kwaliteit ervan de moeten voldoende zijn om het voertuig te kunnen identificeren en om te beoordelen of bij de installatie van de hoofdeenheid van het PEMS, de EFM, de GNSS-antenne en het weerstation de aanbevelingen van de instrumentenfabrikanten en de algemene goede praktijken van PEMS-tests zijn gevolgd.
7.7.2.2. De fabrikant zorgt ervoor dat de in punt 7.7.2.2.1 vermelde informatie kosteloos beschikbaar is op een openbaar toegankelijke website waarbij de gebruiker zich niet hoeft te identificeren of registreren. De fabrikant stelt de Commissie en de typegoedkeuringsinstanties in kennis van het adres van de website.
7.7.2.2.1. Op de website moet het mogelijk zijn in de onderliggende databank een zoekopdracht met joker te verrichten op basis van een of meer van de volgende elementen:
merkt, type, variant, uitvoering, handelsbenaming of typegoedkeuringsnummer zoals vermeld in het conformiteitscertificaat overeenkomstig bijlage IX bij Richtlijn 2007/46/EG of bijlage VIII bij Uitvoeringsverordening (EU) 2020/683 van de Commissie.
Onderstaande informatie moet voor elk voertuig via een zoekopdracht te vinden zijn:
—
het identificatiekenmerk van de PEMS-familie waartoe dat voertuig behoort, overeenkomstig transparantielijst 2 in bijlage II, aanhangsel 5, tabel 1;
—
de aangegeven maximale RDE-waarden zoals vermeld in punt 48.2 van het certificaat van overeenstemming, zoals beschreven in bijlage VIII bij Uitvoeringsverordening (EU) 2020/683 van de Commissie.
7.7.2.3. Op verzoek stelt de fabrikant aan elke derde en aan de Commissie het in punt 7.7.2.1 bedoelde technische rapport kosteloos binnen 10 dagen ter beschikking. Op verzoek stelt de fabrikant het in punt 7.7.2.1 bedoelde technische verslag eveneens ter beschikking aan anderen tegen een redelijke en evenredige vergoeding, die een verzoeker met een gerechtvaardigd belang er niet van weerhoudt om de informatie in kwestie op te vragen en die niet meer bedraagt dan de interne kosten van de instantie om de gevraagde informatie beschikbaar te stellen.
```

### eu-regulation-2017-1151 p-b2471563ba346e3545e0b719 (context by lk-6c50e9b3-2d48-4ef7-a3f1-89b7cde6210a)

```text
de afgevlakte weghelling op het afzonderlijke routepunt in kwestie na de eerste afvlakkingsstap is [m/m];
hint(d)
—
de geïnterpoleerde hoogtepositie van het voertuig op het afzonderlijke routepunt in kwestie d is [m boven zeeniveau];
hint,sm,1(d)
—
de afgevlakte geïnterpoleerde hoogtepositie, na de eerste afvlakkingsstap, op het afzonderlijke routepunt in kwestie d is [m boven zeeniveau];
d
—
de cumulatieve afgelegde afstand op het afzonderlijke routepunt in kwestie is [m];
da
—
referentieroutepunt op d(0) [m]
de
—
cumulatieve afgelegde afstand tot het laatste afzonderlijke routepunt [m].
De tweede afvlakkingsstap wordt als volgt uitgevoerd:
Waarbij:
roadgrade,2(d)
—
```

### eu-regulation-2017-1151 p-b96a17ccb5038e3e55b5c733 (cited by lk-6c50e9b3-2d48-4ef7-a3f1-89b7cde6210a)

```text
de afgevlakte weghelling op het afzonderlijke routepunt in kwestie na de tweede afvlakkingsstap is [m/m];
hint,sm,1(d)
—
de afgevlakte geïnterpoleerde hoogtepositie, na de eerste afvlakkingsstap, op het afzonderlijke routepunt in kwestie d is [m boven zeeniveau];
d
—
de cumulatieve afgelegde afstand op het afzonderlijke routepunt in kwestie is [m];
da
—
referentieroutepunt op d(0) [m]
de
—
cumulatieve afgelegde afstand tot het laatste afzonderlijke routepunt [m].
Figuur A10/1
Illustratie van de procedure voor het afvlakken van de geïnterpoleerde hoogtesignalen
4.3.3. Berekening van het eindresultaat
Het aantal tijdens een totale rit overwonnen positieve hoogtemeters wordt berekend door het integreren van alle positieve geïnterpoleerde en afgevlakte weghellingen, d.w.z. roadgrade,2(d) Het resultaat moet worden genormaliseerd aan de hand van de totale testafstand d tot en worden uitgedrukt in hoogtemeters per afstand van honderd kilometer.
De voertuigsnelheid op het routepunt vw wordt dan berekend over elk afzonderlijk routepunt van 1 m:
Het aantal tijdens het stadsgedeelte van de rit overwonnen positieve hoogtemeters wordt dan berekend op basis van de voertuigsnelheid over elk afzonderlijk routepunt. Alle gegevensreeksen waarbij vw ≤ 60 km/h behoren tot het stadsgedeelte van de rit. Alle positieve alle positieve geïnterpoleerde en afgevlakte weghellingen die overeenstemmen met de stedelijke gegevensreeksen moeten worden geïntegreerd.
Het aantal routepunten van 1 m die overeenstemmen met de stedelijke gegevensreeksen moet worden geïntegreerd en omgezet in km om de testafstand in de stad d urban te berekenen [km].
```

### eu-regulation-2017-1151 p-c58b31d4628b84f4fc5db0ac (context by lk-6c50e9b3-2d48-4ef7-a3f1-89b7cde6210a)

```text
Het aantal tijdens het stadsgedeelte van de rit overwonnen positieve hoogtemeters wordt dan berekend door de overwonnen hoogtemeters in de stad te delen door de testafstand in de stad, en wordt uitgedrukt in hoogtemeters per afstand van honderd kilometer.
Aanhangsel 11
Berekening van de definitieve RDE-emissieresultaten
1. In dit aanhangsel wordt de procedure beschreven voor het berekenen van de definitieve verontreinigende emissies voor de volledige RDE-rit en het stedelijke deel daarvan.
2. Symbolen, parameters en eenheden
Index (k) verwijst naar de categorie (t = totaal, u = stedelijk, 1-2 = eerste twee fasen van de WLTP-test)
ICk
is het aandeel van de afstand waarbij de verbrandingsmotor van een OVC-HEV tijdens de RDE-rit is gebruikt
dICE,k
is de gereden afstand [km] waarbij de verbrandingsmotor van een OVC-HEV tijdens de RDE-rit is ingeschakeld
dEV,k
is de gereden afstand [km] waarbij de verbrandingsmotor van een OVC-HEV tijdens de RDE-rit is uitgeschakeld
MRDE,k
is de definitieve afstandsspecifieke massa van de verontreinigende gassen [mg/km] of het deeltjesaantal [#/km] van RDE
mRDE,k
is de afstandsspecifieke massa van de verontreinigende gassen [mg/km] of het deeltjesaantal [#/km] uitgestoten tijdens de volledige RDE-rit en voorafgaand aan eventuele correctie overeenkomstig dit aanhangsel
is de afstandsspecifieke massa van het tijdens de RDE-rit uitgestoten CO2 [g/km]
is de afstandsspecifieke massa van het tijdens de WLTC-cyclus uitgestoten CO2 [g/km]
is de afstandsspecifieke massa van het tijdens de WLTC-cyclus uitgestoten CO2 [g/km] voor een OVC-HEV tijdens een test in bedrijfsomstandigheden met ladingbehoud
rk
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

### eu-regulation-2017-1151 p-08a12801b0401fb0fc0d79a5 (cited by lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0005)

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

### eu-regulation-2017-1151 p-0aa58b5cec77e8d379f4544c (context by lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0005)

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

### eu-regulation-2017-1151 p-5c4221d6f38a98f779221889 (context by lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000c)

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

### eu-regulation-2017-1151 p-a7206639b90f7b1f654a9710 (cited by lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000c)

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

### eu-regulation-2017-1151 p-162f7435aa26d49ec978acbe (context by lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000c)

```text
c dry
de droge concentratie van een verontreinigende stof is, in ppm of vol.-%;
k w
de droog-natcorrectiefactor is.
De volgende formule moet worden gebruikt om k w te berekenen:
waarbij
waarbij
H a
de vochtigheidsgraad van de inlaatlucht [g water per kg droge lucht] is;
c CO2
de droge CO2-concentratie [%] is;
c CO
de droge CO-concentratie [%] is;
α
de molaire waterstofverhouding van de brandstof (H/C) is.
5.3. Correctie van NOX voor de omgevingsvochtigheid en -temperatuur
De NOX-emissies mogen niet worden gecorrigeerd voor de omgevingstemperatuur en –vochtigheid.
5.4. Correctie van negatieve emissieresultaten
Negatieve momentane resultaten worden niet gecorrigeerd.
6. BEPALING VAN DE MOMENTANE GASVORMIGE COMPONENTEN VAN HET UITLAATGAS
```

### eu-regulation-2017-1151 p-b5cc34b9e3b711f22560ab59 (context by lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000b)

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

### eu-regulation-2017-1151 p-cdc7147672ded02131be51bd (cited by lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000b)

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

### eu-regulation-2017-1151 p-20eca37a657d694a0a3b8983 (context by lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000b)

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

### eu-regulation-2017-1151 p-a65c75f281309557bb3dd4d3 (context by lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000d)

```text
CO2-massa in venster j, [g]
t i
-
totale tijd in stap i [s]
t t
-
duur van een test [s]
v i
-
werkelijke voertuigsnelheid in tijdstap i [km/h]
-
gemiddelde voertuigsnelheid in venster j [km/h]
tol 1H
-
bovenste tolerantie voor de karakteristieke CO2-curve van het voertuig [%]
tol 1L
-
onderste tolerantie voor de karakteristieke CO2-curve van het voertuig [%]
3. VOORTSCHRIJDENDE GEMIDDELDENVENSTERS („MOVING AVERAGE WINDOWS”)
3.1. Definitie van gemiddeldenvensters
```

### eu-regulation-2017-1151 p-3f496516555d31698927bc3f (cited by lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000d)

```text
De momentane CO2-emissies die worden berekend overeenkomstig aanhangsel 7 worden geïntegreerd met behulp van een methode met een voortschrijdend gemiddeldenvenster, gebaseerd op de CO2-referentiemassa.
Het gebruik van de CO2-massa wordt geïllustreerd in figuur A8/2. Het berekeningsprincipe is als volgt: de afstandsspecifieke CO2-massa-emissies van de RDE worden niet berekend voor de volledige gegevensreeks, maar voor subreeksen van de volledige gegevensreeks. De lengte van deze subreeksen wordt zo bepaald dat zij altijd overeenkomt met dezelfde fractie CO2-massa die wordt uitgestoten door het voertuig tijdens de toepasselijke WLTC-test (in voorkomend geval nadat alle nodige correcties, bv. ATCT, zijn toegepast). De berekeningen van de voortschrijdende gemiddelden worden uitgevoerd met een tijdsinterval Δt dat overeenstemt met de gegevensbemonsteringsfrequentie. Die subreeksen die worden gebruikt om de CO2-emissies op de weg en de gemiddelde snelheid van het voertuig te berekenen worden in de volgende punten „gemiddeldenvensters” genoemd. De in dit punt beschreven berekening moet worden gebruikt vanaf het eerste gegevenspunt (vooruit), zoals te zien in figuur A8/1.
De volgende gegevens worden niet in aanmerking genomen bij de berekening van de CO2-massa, de afstand en de gemiddelde voertuigsnelheid in elk gemiddeldenvenster:
de periodieke controle van de instrumenten en/of na controles van het nulpuntsverloop;
grondsnelheid van het voertuig < 1 km/h.
De berekening begint wanneer de grondsnelheid van het voertuig hoger dan of gelijk aan 1 km/h is en omvat perioden waarin wordt gereden, maar geen CO2 wordt uitgestoten en waarin de grondsnelheid van het voertuig hoger dan of gelijk aan 1 km/h is.
De massa-emissies MCO2,j worden bepaald door de overeenkomstig aanhangsel 7 berekende momentane emissies te integreren in g/s.
Figuur A8/1
Voertuigsnelheid als functie van de tijd — Gemiddelde voertuigemissies als functie van de tijd, vanaf het eerste gemiddeldenvenster
Figuur A8/2
Definitie van op CO2-massa gebaseerde gemiddeldenvensters
De duur (t 2,j – t 1,j ) van het je gemiddeldenvenster wordt berekend met de formule:
M CO2 (t 2,j ) – M CO2 (t 1,j ) ≥ M CO2,ref
Waarbij:
M CO 2(t i,j ) de CO2-massa is, gemeten tussen de start van de test en tijdstip t i,j , [g];
M CO2,ref de CO2-referentiemassa is (de helft van de gedurende de toepasselijke WLTC-test door het voertuig uitgestoten CO2-massa).
Tijdens de typegoedkeuring worden de CO2-waarden van de WLTP-test van het individuele voertuig, die zijn verkregen in overeenstemming met VN-Reglement nr. 154, met inbegrip van alle nodige correcties, als CO2-referentiewaarde genomen.
Voor ISC-tests of markttoezichttests wordt de CO2-referentiemassa verkregen van het certificaat van overeenstemming ( 29 ) voor het individuele voertuig. Voor OVC-HEV-voertuigen wordt de waarde verkregen van de WLTP-test met ladingbehoud.
t 2,j zodanig wordt gekozen dat:
M CO 2 (t 2,j – Δt) – M CO 2 (t 1,j ) < M CO2,ref ≤ M CO 2 (t 2,j ) – M CO 2 (t 1,j )
```

### eu-regulation-2017-1151 p-07d5cbb764c6d236a2ad40c3 (context by lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000d)

```text
Daarbij is Δt de gegevensbemonsteringsperiode.
De CO2-massa’s
in de vensters worden berekend door de overeenkomstig aanhangsel 7 berekende momentane emissies te integreren.
3.2. Berekening van vensterparameters
—
De volgende gegevens moeten worden berekend voor elk venster dat is vastgesteld overeenkomstig punt 3.1: de voor de afstand specifieke CO2-emissies MCO2,d,j;
—
de gemiddelde voertuigsnelheid
4. EVALUATIE VAN DE VENSTERS
4.1. Inleiding
De dynamische referentieomstandigheden van het testvoertuig worden gebaseerd op de CO2-emissies van het voertuig en de gemiddelde snelheid gemeten tijdens de typegoedkeuring bij de WLTP-test en aangeduid als „karakteristieke CO2-curve van het voertuig”.
4.2.
Referentiepunten voor karakteristieke CO2-curve
Tijdens de typegoedkeuring worden de waarden ontleend aan de CO2-waarden tijdens de WLTP-test van het individuele voertuig, die zijn verkregen in overeenstemming met VN-Reglement nr. 154, met inbegrip van alle nodige correcties.
Voor ISC-tests of markttoezichttests worden de afstandsspecifieke CO2-emissies waarmee in dit punt rekening moet worden gehouden om de referentiecurve te bepalen, verkregen van het certificaat van overeenstemming voor het individuele voertuig.
De referentiepunten P1, P2 en P3 die vereist zijn om de karakteristieke CO2-curve vast te stellen, worden als volgt vastgesteld:
4.2.1.
Punt P1
(gemiddelde snelheid van de lagesnelheidsfase van de WLTP-cyclus)
= CO2-emissies van het voertuig gedurende de lagesnelheidsfase van de WLTP-test [g/km]
```

### eu-regulation-2017-1151 p-c3b5f421baf49c3dbfe10e47 (cited by lk-b19c3a84-527e-4e31-bf65-1408eac20001, lk-b19c3a84-527e-4e31-bf65-1408eac20002)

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

### eu-regulation-2017-1151 p-c77afc608430cce4126839cf (cited by lk-b19c3a84-527e-4e31-bf65-1408eac20001, lk-b19c3a84-527e-4e31-bf65-1408eac20002)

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

### eu-regulation-2017-1151 p-96104057898c0ef9f9e2b0b1 (context by lk-b19c3a84-527e-4e31-bf65-1408eac20002)

```text
4.2.2.
Punt P2
(gemiddelde snelheid van de hogesnelheidsfase van de WLTP-cyclus)
= CO2-emissies van het voertuig gedurende de hogesnelheidsfase van de WLTP-test [g/km]
4.2.3.
Punt P3
(gemiddelde snelheid van de fase „extra hoog toerental” van de WLTP-cyclus)
= CO2-emissies van het voertuig gedurende de extra-hogesnelheidsfase van de WLTP-test [g/km]
4.3.
Definitie karakteristieke CO2-curve
Met behulp van de in punt 4.2 gedefinieerde referentiepunten worden de emissies van de karakteristieke CO2-curve berekend als een functie van de gemiddelde snelheid met gebruikmaking van twee lineaire secties (P1, P2) en (P2, P3). Sectie (P2, P3) is beperkt tot 145 km/h op de as „voertuigsnelheid”. De karakteristieke curve wordt gedefinieerd door de volgende formules:
Voor sectie (P 1,P 2:
waarbij:
en:
Voor sectie (P 2,P 3:
waarbij:
en:
Figuur A8/3
Karakteristieke CO2-curve van het voertuig en toleranties voor ICE-voertuigen en NOVC-HEV’s
Figuur A8/4:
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

### eu-regulation-2017-1151 p-1d16a86fcf81ec4a6cf5bc48 (context by lk-b19c3a84-527e-4e31-bf65-1408eac20005)

```text
is de verhouding tussen de CO2-emissies gemeten tijdens de RDE-test en tijdens de WLTP-test
RFk
is de resultaatevaluatiefactor die voor de RDE-rit is berekend
RFL1
is de eerste parameter van de functie die is gebruikt om de resultaatevaluatiefactor te berekenen
RFL2
de tweede parameter van de functie die is gebruikt om de resultaatevaluatiefactor te berekenen
3. Berekening van de tussentijdse RDE-emissieresultaten
Voor de geldige ritten worden de tussentijdse RDE-resultaten als volgt berekend voor ICE-voertuigen, NOVC-HEV’s en OVC-HEV’s.
Eventuele metingen van momentane emissies of het uitlaatgasdebiet die zijn verkregen terwijl de verbrandingsmotor is uitgeschakeld, zoals gedefinieerd in punt 2.5.2 van deze bijlage, worden op nul gesteld.
Eventuele correcties van de momentane verontreinigende emissies voor uitgebreide omstandigheden overeenkomstig de punten 5.1, 7.5 en 7.6 van deze bijlage worden toegepast.
Voor de volledige RDE-rit en voor het stadsgedeelte van de RDE-rit (k=t=totaal, k=u=stad):
De waarden van de parameter RFL1 en RFL2 van de functie die is gebruikt om de resultaatevaluatiefactor te berekenen, zijn als volgt:
RFL1 =1.30 en RFL2 =1.50;
De RDE-resultaatevaluatiefactoren RFk (k=t=totaal, k=u=stad) worden verkregen met de functies die in punt 3.1 zijn vastgesteld voor ICE-voertuigen en NOVC-HEV’s en in punt 3.2 voor OVC-HEV’s. Figuur A11/1 toont een illustratie van de methode, en de wiskundige formules zijn opgenomen in tabel A11/1:
Figuur A11/1
Functie voor de berekening van de resultaatevaluatiefactor
Tabel A11/1
Berekening resultaatevaluatiefactoren
Wanneer:
```

### eu-regulation-2017-1151 p-1b28234f8350d5ca7b8ee892 (cited by lk-b19c3a84-527e-4e31-bf65-1408eac20005, lk-b19c3a84-527e-4e31-bf65-1408eac20007)

```text
dan is de resultaatevaluatiefactor RFk:
Waarbij:
3.1. RDE-resultaatevaluatiefactor voor ICE-voertuigen en NOVC-HEV’s
De waarde van de RDE-resultaatevaluatiefactor hangt af van de verhouding rk tussen de afstandspecifieke CO2-emissies die tijdens de RDE-test zijn gemeten en de afstandsspecifieke CO2-emissies die zijn uitgestoten door het voertuig tijdens de WLTP-valideringstest op dit voertuig, met inbegrip van alle nodige correcties.
Voor de stadsemissies zijn de relevante fasen van de WLTP-test:
a)
voor ICE-voertuigen de eerste twee WLTC-fasen, d.w.z. de fasen met lage snelheid en middelhoge snelheid;
b)
voor NOVC-HEV’s, alle fasen van de WLTC-rijcyclus.
3.2. RDE-resultaatevaluatiefactor voor OVC-HEV’s
De waarde van de RDE-resultaatevaluatiefactor hangt af van de verhouding rk tussen de afstandspecifieke CO2-emissies die tijdens de RDE-test zijn gemeten en de afstandsspecifieke CO2-emissies die zijn uitgestoten door het voertuig tijdens de toepasselijke WLTP-test in bedrijfsomstandigheden met ladingbehoud, met inbegrip van alle nodige correcties. De verhouding rk wordt gecorrigeerd door een verhouding die het respectieve gebruik weergeeft van de verbrandingsmotor tijdens de RDE-rit en tijdens de WLTP-test, die moet worden verricht in bedrijfsomstandigheden met ladingbehoud.
Voor de stadsrit of de totale rit:
waarbij ICk de verhouding is van de afgelegde afstand in de stadsrit of in de totale rit waarbij de verbrandingsmotor was ingeschakeld, gedeeld door de totale afstand van de stadsrit of de totale rit:
De werking van de verbrandingsmotor wordt bepaald overeenkomstig punt 2.5.2. van dit aanhangsel.
4. Definitieve RDE-emissieresultaten met inachtneming van de PEMS-marge
Om rekening te houden met de onzekerheid van de PEMS-metingen in vergelijking met de metingen die in het laboratorium zijn verricht met de toepasselijke WLTP-test, worden de tussentijds berekende emissiewaarden MRDE,k gedeeld door 1+margeverontr. stof, waarbij margeverontr. stof gedefinieerd is in tabel A11/2:
De PEMS-marge voor elke verontreinigende stof is als volgt:
Tabel A11/2
Verontreinigende stof
Massa stikstofoxiden (NOX)
```

### eu-regulation-2017-1151 p-d52754db51d1de3d73f92a55 (cited by lk-b19c3a84-527e-4e31-bf65-1408eac20005, lk-b19c3a84-527e-4e31-bf65-1408eac20007)

```text
Deeltjesaantal (PN)
Massa koolmonoxide (CO)
Massa totale koolwaterstoffen (THC)
Gecombineerde massa totale koolwaterstoffen en stikstofoxiden (THC + NOX)
Margeverontr. stof
0,10
0,34
nog niet gespecificeerd
nog niet gespecificeerd
nog niet gespecificeerd
Eventuele negatieve eindresultaten moeten op nul worden vastgesteld.
Eventuele Ki-factoren die van toepassing zijn overeenkomstig punt 5.3.4. van deze bijlage moeten worden toegepast.
Deze waarden worden beschouwd als de definitieve RDE-emissieresultaten voor NOX en PN.
Aanhangsel 12
RDE-nalevingscertificaat van de fabrikant
CERTIFICAAT VAN DE FABRIKANT BETREFFENDE NALEVING VAN DE VOORSCHRIFTEN BETREFFENDE EMISSIES ONDER REËLE RIJOMSTANDIGHEDEN
(Fabrikant): …………………………………………………………………..
(Adres van de fabrikant): …………………………………………………………..
certificeert dat:
de voertuigtypen die worden genoemd in de bijlage bij dit certificaat voldoen aan de voorschriften van punt 3.1 van bijlage IIIA bij Verordening (EU) 2017/1151 voor alle geldige RDE-tests, die overeenstemmen met de voorschriften van voornoemde bijlage.
```

### eu-regulation-2017-1151 p-d77c078929f11a0a086645a5 (context by lk-b19c3a84-527e-4e31-bf65-1408eac20006)

```text
h int,sm,1 (d)
—
afgevlakte en geïnterpoleerde hoogtepositie, na de eerste afvlakkingsstap, op het afzonderlijke routepunt in kwestie d [m boven zeeniveau]
h map (t)
—
de met behulp van een topografische kaart bepaalde hoogtepositie van het voertuig op gegevenspunt t is [m boven zeeniveau].
roadgrade,1(d)
—
afgevlakte weghelling op het afzonderlijke routepunt in kwestie d na de eerste afvlakkingsstap [m/m]
roadgrade,2(d)
—
afgevlakte weghelling op het afzonderlijke routepunt in kwestie d na de tweede afvlakkingsstap [m/m]
sin
—
trigonometrische sinusfunctie
t
—
verstreken tijd sinds het begin van de test [s]
t0
—
```

### eu-regulation-2017-1151 p-6f739fd99cb977094a291c37 (cited by lk-b19c3a84-527e-4e31-bf65-1408eac20006)

```text
verstreken tijd bij de meting die zich direct vóór het desbetreffende routepunt d bevindt [s]
vi
—
momentane voertuigsnelheid [km/h]
v(t)
—
voertuigsnelheid op gegevenspunt t [km/h]
3. ALGEMENE VOORSCHRIFTEN
Het aantal tijdens een RDE-rit overwonnen positieve hoogtemeters wordt bepaald aan de hand van drie parameters: de momentane hoogtepositie van het voertuig hGNSS,i [m boven zeeniveau] zoals gemeten met behulp van de GNSS, de momentane voertuigsnelheid v i [km/h] die bij een frequentie van 1 Hz is geregistreerd, en de overeenkomstige tijd t [s] die is verstreken sinds het begin van de test.
4. BEREKENING VAN DE OVERWONNEN HOOGTEMETERS
4.1. Algemeen
Het aantal tijdens een RDE-rit overwonnen positieve hoogtemeters wordt berekend in een procedure met twee stappen, bestaande in i) de correctie van de gegevens over de momentane hoogtepositie van het voertuig en ii) de berekening van de overwonnen hoogtemeters.
4.2. Correctie van gegevens over de momentane hoogtepositie van het voertuig
De hoogtepositie h(0) aan het begin van een rit bij d(0) wordt met behulp van GNSS vastgesteld en de juistheid ervan wordt geverifieerd met behulp van een topografische kaart. De afwijking mag niet meer dan 40 m bedragen. Alle gegevens over de momentane hoogtepositie h(t) moeten worden gecorrigeerd indien de volgende voorwaarde van toepassing is:
De hoogtecorrectie wordt zodanig toegepast dat:
waarbij
h(t)
—
de hoogtepositie van het voertuig na screening en beginseltoetsing van de gegevenskwaliteit op gegevenspunt t is [m boven zeeniveau];
h(t-1)
```

### eu-regulation-2017-1151 p-0f13dbcb148a3ed0cd7b802f (context by lk-b19c3a84-527e-4e31-bf65-1408eac20006)

```text
—
de hoogtepositie van het voertuig na screening en beginseltoetsing van de gegevenskwaliteit op gegevenspunt t-1 is [m boven zeeniveau];
v(t)
—
de voertuigsnelheid op gegevenspunt t is [km/h];
hcorr(t)
—
gecorrigeerde momentane hoogtepositie van het voertuig op gegevenspunt t [m boven zeeniveau];
hcorr(t-1)
—
gecorrigeerde momentane hoogtepositie van het voertuig op gegevenspunt t-1 [m boven zeeniveau].
Na afronding van de correctieprocedure wordt een geldige gegevensreeks over de hoogtepositie vastgesteld. Deze gegevensreeks wordt gebruikt voor de berekening van de overwonnen hoogtemeters zoals hierna beschreven.
4.3. Definitieve berekening van de overwonnen hoogtemeters
4.3.1. Vaststellen van een homogene ruimtelijke resolutie
De overwonnen hoogtemeters worden berekend op basis van gegevens met een constante ruimtelijke resolutie van 1 m, beginnend met de eerste meting aan het begin van een rit d(0). De afzonderlijke gegevenspunten bij een resolutie van 1 m worden aangeduid als routepunten, die worden gekenmerkt door een specifieke afstandswaarde d (bv. 0, 1, 2, 3 m…) en hun overeenkomstige hoogtepositie h(d) [m boven zeeniveau].
De hoogtepositie van elk afzonderlijk routepunt d wordt als volgt berekend door middel van interpolatie van de momentane hoogtepositie hcorr(t):
Waarbij:
hint(d)
—
de geïnterpoleerde hoogtepositie van het voertuig op het afzonderlijke routepunt in kwestie d is [m boven zeeniveau];
```

### eu-regulation-2017-1151 p-34d2528ee7e90f7e4eaf6c74 (context by lk-b19c3a84-527e-4e31-bf65-1408eac20007)

```text
Gedaan te [......................... (plaats)]
Op [........................ (datum)]
[…].........................................................[…]
..………………………………………
(Stempel en handtekening van de vertegenwoordiger van de fabrikant)
Bijlage:
—
Lijst van voertuigtypen waarop dit certificaat betrekking heeft.
—
Lijst van aangegeven maximale RDE-waarden voor elk voertuigtype uitgedrukt als mg/km of deeltjesaantallen/km, naargelang van het geval.
▼B
BIJLAGE IV
EMISSIEGEGEVENS DIE BIJ DE TYPEGOEDKEURING VEREIST ZIJN IN VERBAND MET DE TECHNISCHE KEURING VAN VOERTUIGEN
Aanhangsel 1
METEN VAN DE KOOLMONOXIDE-EMISSIE BIJ STATIONAIR DRAAIEN VAN DE MOTOR
(TEST VAN TYPE 2)
1. INLEIDING
1.1. Dit aanhangsel geeft een beschrijving van de procedure voor de test van type 2, waarbij de koolmonoxide-emissies bij (normaal en hoog) stationair draaien van de motor worden gemeten.
2. ALGEMENE VOORSCHRIFTEN
2.1. De algemene voorschriften zijn die van punt 5.3.2 en van de punten 5.3.7.1 tot en met 5.3.7.6 van VN/ECE-Reglement nr. 83, met de in punt 2.2 beschreven uitzondering.
```

### eu-regulation-2017-1151 p-a282be547202b6cc496da32d (context by lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba04, lk-e9a1d6b8-f32e-4e79-a2b7-1645c3a9d084)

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

### eu-regulation-2017-1151 p-d2707f26376a4ac5a9525ff7 (cited by lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba04)

```text
De concentratie van het ijkgas die is gebruikt voor de kalibratie van de analysatoren overeenkomstig punt 4.5 aan het begin van de test, moet ten minste overeenkomen met 90 % van de concentratiewaarden die zijn verkregen uit 99 % van de metingen van de geldige delen van de emissietest. Het is toegestaan dat 1 % van het totale aantal metingen die zijn gebruikt voor evaluatie de concentratie van het gebruikte ijkgas overschrijdt met hoogstens factor 2. Indien niet aan deze voorwaarden is voldaan, is de test ongeldig.
6.4. Consistentiecontrole van de hoogte van het voertuig
Indien de hoogte slechts is gemeten met een GNSS, worden de hoogtegegevens van de GNSS gecontroleerd op consistentie en eventueel gecorrigeerd. De consistentie van de gegevens moet worden gecontroleerd door de uit de GNSS verkregen gegevens over de breedtegraad, de lengtegraad en de hoogte te vergelijken met de hoogte volgens een digitaal terreinmodel of een topografische kaart met een passende schaal. Metingen die meer dan 40 m afwijken van de hoogte die wordt weergegeven op de topografische kaart, worden handmatig gecorrigeerd. De oorspronkelijke en niet-gecorrigeerde gegevens worden bewaard en de gecorrigeerde gegevens worden gemarkeerd.
De gegevens over de momentane hoogtepositie van het voertuig worden gecontroleerd op volledigheid. Lacunes in de gegevens moeten worden aangevuld door middel van gegevensinterpolatie. De juistheid van de geïnterpoleerde gegevens wordt geverifieerd met behulp van een topografische kaart. Het verdient aanbeveling geïnterpoleerde gegevens te corrigeren indien de volgende voorwaarde van toepassing is:
De hoogtecorrectie wordt zodanig toegepast dat:
waarbij
h(t)
—
de hoogtepositie van het voertuig na screening en beginseltoetsing van de gegevenskwaliteit op gegevenspunt t is [m boven zeeniveau];
hGNSS(t)
—
de met behulp van GNSS gemeten hoogtepositie van het voertuig op gegevenspunt t is [m boven zeeniveau];
hmap(t)
—
de met behulp van een topografische kaart bepaalde hoogtepositie van het voertuig op gegevenspunt t is [m boven zeeniveau].
6.5. De consistentiecontrole van de voertuigsnelheid volgens de GNSS
De voertuigsnelheid volgens de GNSS wordt op consistentie gecontroleerd door berekening en vergelijking van de totale ritafstand met referentiemetingen die zijn verkregen met een sensor, met de gevalideerde ECU of, bij wijze van alternatief, uit een digitale wegenkaart of topografische kaart. Het is verplicht om GNSS-gegevens te corrigeren op kennelijke fouten, bijvoorbeeld door voorafgaand aan de consistentiecontrole een sensor voor „dead reckoning” (gegist bestek) te gebruiken. De oorspronkelijke en niet-gecorrigeerde gegevens worden bewaard en de gecorrigeerde gegevens worden gemarkeerd. De gecorrigeerde gegevens mogen niet meer dan een ononderbroken periode van 120 s of in totaal 300 s bedragen. De totale met de gecorrigeerde GNSS-gegevens bepaalde afstand van de rit mag niet meer dan 4 % van de referentieafstand afwijken. Indien de GNSS-gegevens niet aan deze eisen voldoen en geen andere betrouwbare snelheidsbron beschikbaar is, is de test ongeldig.
6.6. Consistentiecontrole van de omgevingstemperatuur
De gegevens over de omgevingstemperatuur worden gecontroleerd op consistentie en inconsistente waarden worden gecorrigeerd door uitschieters te vervangen door het gemiddelde van de omliggende waarden. De oorspronkelijke en niet-gecorrigeerde gegevens worden bewaard en de gecorrigeerde gegevens worden gemarkeerd.
Aanhangsel 5
```

### eu-regulation-2017-1151 p-74a2b7d17e5f3841e980d960 (context by lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba04)

```text
Specificaties en kalibratie van PEMS-onderdelen en -signalen
1. INLEIDING
Dit aanhangsel bevat de specificaties en beschrijft de kalibratie van de PEMS-onderdelen en-signalen.
2. SYMBOLEN, PARAMETERS EN EENHEDEN
A
—
onverdunde CO2-concentratie [%]
a 0
—
het snijpunt van de y-as met de lineaire-regressielijn
a 1
—
de helling van de lineaire-regressielijn
B
—
verdunde CO2-concentratie [%]
C
—
verdunde NO-concentratie [ppm]
c
```

### eu-regulation-2017-1151 p-f6519a17cfdea3fd33793d29 (context by lk-e9a1d6b8-f32e-4e79-a2b7-1645c3a9d084)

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

### eu-regulation-2017-1151 p-b32f06a56dc2f1015e39adb6 (cited by lk-e9a1d6b8-f32e-4e79-a2b7-1645c3a9d084)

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

