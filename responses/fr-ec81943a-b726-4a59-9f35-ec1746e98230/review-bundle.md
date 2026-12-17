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
  "detail": "run by the remote factory executor at 067f3f23d36323452820746a1f7c5063b7d03034"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.5,
  "detail": "run by the remote factory executor at 067f3f23d36323452820746a1f7c5063b7d03034"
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

## lk-3d1a6e9c-9b41-48df-a07b-62ce5f9a1834

- inputSha256: `4ac5d2a835aa04e66c8947bb5d281f31323a6ed3381c52070657215152c077f3`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-183fbd5d4551f51a4347a54c (context), eu-regulation-2017-1151/p-fecc66f6415b6a0d6da11f8e (cited), eu-regulation-2017-1151/p-bb3b46568a43e02c23a96f80 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3d1a6e9c-9b41-48df-a07b-62ce5f9a1834","kind":"prohibition","title":"Measurement equipment must not affect vehicle performance","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-fecc66f6415b6a0d6da11f8e","quote":"Sensoren of hulpapparatuur die worden gebruikt voor het bepalen van bv. temperatuur, luchtdruk, vochtigheid van de omgevingslucht, voertuigsnelheid, brandstofdebiet of inlaatluchtdebiet mogen de prestaties van de motor en het uitlaatgasnabehandelingssysteem van het voertuig niet veranderen of onnodig beïnvloeden."}],"actor":{"text":"Sensors and auxiliary equipment used in emissions measurements","evidenceIds":["e1"]},"action":{"text":"Do not alter or unnecessarily influence engine or exhaust after-treatment system performance.","evidenceIds":["e1"]},"limitations":["Technical type-approval/test requirement, not a routine construction fleet operator obligation. Check the actual annex and referenced provisions, vehicle category, transitional dates and authentic amending texts. Mechanical article labels are not annex identifiers.","Unreviewed research; no effective period or final applicability decision asserted."]}
```

## lk-4ab61e92-3f84-4b2d-97fe-1c583a06bd49

- inputSha256: `7533a4b42e053cc211201866b9d45e56d408af27913be5f76a2f572f1482abcf`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-d283c5e1623d48fc31d621e1 (context), eu-regulation-2017-1151/p-5d1ab803b3499661b95c90ec (cited), eu-regulation-2017-1151/p-9881aa60b01e719ecb956658 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4ab61e92-3f84-4b2d-97fe-1c583a06bd49","kind":"obligation","title":"Annex XX test fuel selection","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-5d1ab803b3499661b95c90ec","quote":"wordt de brandstof gebruikt die in de handel verkrijgbaar is. In geval van betwisting wordt gebruikgemaakt van de geschikte referentiebrandstof die is gespecificeerd in bijlage IX bij deze verordening."}],"actor":{"text":"Annex XX power measurement testing procedure","evidenceIds":["e1"]},"action":{"text":"Use commercially available fuel and the specified reference fuel in case of dispute.","evidenceIds":["e1"]},"exceptions":[{"text":"Use the appropriate Annex IX reference fuel in case of dispute.","evidenceIds":["e1"]}],"limitations":["Technical type-approval/test requirement, not a routine construction fleet operator obligation. Check the actual annex and referenced provisions, vehicle category, transitional dates and authentic amending texts. Mechanical article labels are not annex identifiers.","Unreviewed research; no effective period or final applicability decision asserted."]}
```

## lk-6ac863fc-875e-4e72-a1c9-30ca9e48000a

- inputSha256: `15a25ee44dc0a5e697ba38770224dcf8cbc1d4fc0869c6d221cb77ec50110481`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-a2498edb6bd3f27f5bbcad55 (context), eu-regulation-2017-1151/p-087b5777ebbd67a9ef9eb17a (cited), eu-regulation-2017-1151/p-adf506ba81d24b0a035b9945 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6ac863fc-875e-4e72-a1c9-30ca9e48000a","kind":"obligation","title":"Include cold-start pollutant emissions","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-087b5777ebbd67a9ef9eb17a","quote":"Emissies van verontreinigende gassen en deeltjesaantalemissies tijdens de koude start, zoals gedefinieerd in punt 2.6.1, moeten worden opgenomen in de normale beoordeling volgens de aanhangsels 7 en 11."}],"actor":{"text":"RDE emissions calculation operator","evidenceIds":["e1"]},"action":{"text":"Include pollutant gas and particle-number emissions during cold start as defined in point 2.6.1 in the normal assessment under Appendices 7 and 11.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6ac863fc-875e-4e72-a1c9-30ca9e48000e

- inputSha256: `9015b1c15c8a3305b224158319b8e4ba0278d0663602baa71bda38ed5fd787b7`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-1bc7dbe3f64cb4a530763bc6 (context), eu-regulation-2017-1151/p-8f72f4028c1742644319880f (cited), eu-regulation-2017-1151/p-f6519a17cfdea3fd33793d29 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6ac863fc-875e-4e72-a1c9-30ca9e48000e","kind":"obligation","title":"Independent power supply for RDE auxiliary sensors","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-8f72f4028c1742644319880f","quote":"Sensoren en hulpapparatuur worden onafhankelijk van het voertuig van energie voorzien. Eventuele veiligheidsgerelateerde verlichting van bevestigingen en toebehoren van PEMS-onderdelen buiten de cabine van het voertuig mag door de accu van het voertuig van energie worden voorzien."}],"actor":{"text":"PEMS installer","evidenceIds":["e1"]},"action":{"text":"Supply sensors and auxiliary equipment independently of the vehicle; safety-related lighting for external PEMS fixings and accessories may be powered by the vehicle battery.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000d

- inputSha256: `07e380edf12f23bd035d7829838a4c0963123e4089ad032fb0b5daf549d5c602`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-a65c75f281309557bb3dd4d3 (context), eu-regulation-2017-1151/p-3f496516555d31698927bc3f (cited), eu-regulation-2017-1151/p-07d5cbb764c6d236a2ad40c3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000d","kind":"threshold","title":"Moving-average window calculation starting speed","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-3f496516555d31698927bc3f","quote":"De berekening begint wanneer de grondsnelheid van het voertuig hoger dan of gelijk aan 1 km/h is en omvat perioden waarin wordt gereden, maar geen CO2 wordt uitgestoten en waarin de grondsnelheid van het voertuig hoger dan of gelijk aan 1 km/h is."}],"actor":{"text":"RDE moving-average calculation operator","evidenceIds":["e1"]},"action":{"text":"Start calculation when ground speed reaches at least 1 km/h and include driving intervals with no CO2 emissions when ground speed remains at least 1 km/h.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE measurement and data-evaluation requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicable equipment and test scope, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-b19c3a84-527e-4e31-bf65-1408eac20002

- inputSha256: `0276176702c4a6cee9151e5892ed33261ab3856911b1f91360c9d0d90aa15f0c`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-96104057898c0ef9f9e2b0b1 (context), eu-regulation-2017-1151/p-c3b5f421baf49c3dbfe10e47 (cited), eu-regulation-2017-1151/p-c77afc608430cce4126839cf (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b19c3a84-527e-4e31-bf65-1408eac20002","kind":"obligation","title":"Moving-average window speed classification","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-c3b5f421baf49c3dbfe10e47","quote":"De vensters worden ingedeeld in snelheidsklassen „laag”, „gemiddeld” en „hoog” naargelang van hun gemiddelde snelheid."}],"actor":{"text":"RDE test evaluator","evidenceIds":["e1"]},"action":{"text":"Classify windows into low, medium and high speed categories according to average speed.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE testing, data evaluation or type approval requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicability, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-b19c3a84-527e-4e31-bf65-1408eac20005

- inputSha256: `fa83de8ac4f0804b74f673299fe27b252512496ad83d4c20a96a220b8a8a7e6c`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-1d16a86fcf81ec4a6cf5bc48 (context), eu-regulation-2017-1151/p-1b28234f8350d5ca7b8ee892 (cited), eu-regulation-2017-1151/p-d52754db51d1de3d73f92a55 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b19c3a84-527e-4e31-bf65-1408eac20005","kind":"reference","title":"Combustion engine operating determination for RDE calculation","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-1b28234f8350d5ca7b8ee892","quote":"De werking van de verbrandingsmotor wordt bepaald overeenkomstig punt 2.5.2. van dit aanhangsel."}],"actor":{"text":"RDE result evaluator","evidenceIds":["e1"]},"action":{"text":"Determine combustion engine operation under point 2.5.2 of the appendix.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE testing, data evaluation or type approval requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicability, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-b19c3a84-527e-4e31-bf65-1408eac20007

- inputSha256: `52a1bbff702eebf84390bf3796307b85076c371453a3be188f1c90eea6b2dad6`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-1b28234f8350d5ca7b8ee892 (context), eu-regulation-2017-1151/p-d52754db51d1de3d73f92a55 (cited), eu-regulation-2017-1151/p-34d2528ee7e90f7e4eaf6c74 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b19c3a84-527e-4e31-bf65-1408eac20007","kind":"obligation","title":"Applicable regeneration factors in final RDE results","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-d52754db51d1de3d73f92a55","quote":"Eventuele Ki-factoren die van toepassing zijn overeenkomstig punt 5.3.4. van deze bijlage moeten worden toegepast."}],"actor":{"text":"RDE result evaluator","evidenceIds":["e1"]},"action":{"text":"Apply applicable Ki factors in accordance with point 5.3.4 of the annex.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE testing, data evaluation or type approval requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicability, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-b19c3a84-527e-4e31-bf65-1408eac20008

- inputSha256: `3db52885e4eebd83c1ebac1470b103e7fa6f79f6272c0f450a1d0706c0cf014e`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-5433c4055fd4040f999746a0 (context), eu-regulation-2017-1151/p-77cbb56a262879d2f4c8f24b (cited), eu-regulation-2017-1151/p-28e183a692fbad0281cc5457 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b19c3a84-527e-4e31-bf65-1408eac20008","kind":"reference","title":"Low-temperature test emissions limit cross-reference","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-77cbb56a262879d2f4c8f24b","quote":"De in punt 5.3.5.2 van VN/ECE-Reglement nr. 83 bedoelde grenswaarden hebben betrekking op de grenswaarden in tabel 4 van bijlage I bij Verordening (EG) nr. 715/2007."}],"actor":{"text":"Type 6 emissions test evaluator","evidenceIds":["e1"]},"action":{"text":"Use the limits in Table 4 of Annex I to Regulation 715/2007 for the limits referenced in UN/ECE Regulation 83 point 5.3.5.2.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE testing, data evaluation or type approval requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicability, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba04

- inputSha256: `0209ee2187d75fac5e946b91a6600c45e0d0d28461af8cb31a0106b4296c1ec6`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-a282be547202b6cc496da32d (context), eu-regulation-2017-1151/p-d2707f26376a4ac5a9525ff7 (cited), eu-regulation-2017-1151/p-74a2b7d17e5f3841e980d960 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba04","kind":"obligation","title":"GNSS altitude correction provenance","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-d2707f26376a4ac5a9525ff7","quote":"Indien de hoogte slechts is gemeten met een GNSS, worden de hoogtegegevens van de GNSS gecontroleerd op consistentie en eventueel gecorrigeerd."},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-d2707f26376a4ac5a9525ff7","quote":"Metingen die meer dan 40 m afwijken van de hoogte die wordt weergegeven op de topografische kaart, worden handmatig gecorrigeerd. De oorspronkelijke en niet-gecorrigeerde gegevens worden bewaard en de gecorrigeerde gegevens worden gemarkeerd."}],"actor":{"text":"RDE procedure using only GNSS altitude","evidenceIds":["e1","e2"]},"action":{"text":"Check GNSS altitude against suitable terrain model or topographic map, correct readings diverging by more than 40 m from the map, retain uncorrected originals and mark corrections.","evidenceIds":["e1","e2"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval or laboratory procedure, not a routine construction fleet obligation. Verify precise annex, tables, vehicle category, cited instruments, exceptions, transitional measures and authentic publications before applying.","No final applicability or effective period established; not executable. Empty claim arrays are not proof that no conditions or exceptions exist."]}
```

## lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba06

- inputSha256: `7d3a86482b4a9f32bbb719f94c90e0c2f1c8221b2f4bbe7dd460358db8e83a9a`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-34d2528ee7e90f7e4eaf6c74 (context), eu-regulation-2017-1151/p-ae808f1859dd69fc30cf91c9 (cited), eu-regulation-2017-1151/p-e48f2a53b22ae8e96fd43db2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba06","kind":"obligation","title":"Opacity correction coefficient marking","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-ae808f1859dd69fc30cf91c9","quote":"2.1. Op elk voertuig dat in conformiteit is met een voertuigtype waarop deze test van toepassing is, wordt een symbool van de gecorrigeerde absorptiecoëfficiënt aangebracht."},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-ae808f1859dd69fc30cf91c9","quote":"2.2. Het symbool moet goed leesbaar en onuitwisbaar zijn. Het moet op een opvallende en gemakkelijk toegankelijke plaats worden aangebracht, zoals gespecificeerd in het addendum bij het typegoedkeuringscertificaat in aanhangsel 4 van bijlage I."}],"actor":{"text":"Vehicles conforming to a type subject to the opacity test","evidenceIds":["e1","e2"]},"action":{"text":"Affix the corrected absorption coefficient symbol to each conforming vehicle where the test applies; ensure it is legible, indelible and conspicuous and accessible as specified in the approval certificate addendum.","evidenceIds":["e1","e2"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval or laboratory procedure, not a routine construction fleet obligation. Verify precise annex, tables, vehicle category, cited instruments, exceptions, transitional measures and authentic publications before applying.","No final applicability or effective period established; not executable. Empty claim arrays are not proof that no conditions or exceptions exist."]}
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

### eu-regulation-2017-1151 p-183fbd5d4551f51a4347a54c (context by lk-3d1a6e9c-9b41-48df-a07b-62ce5f9a1834)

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

### eu-regulation-2017-1151 p-fecc66f6415b6a0d6da11f8e (cited by lk-3d1a6e9c-9b41-48df-a07b-62ce5f9a1834)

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

### eu-regulation-2017-1151 p-bb3b46568a43e02c23a96f80 (context by lk-3d1a6e9c-9b41-48df-a07b-62ce5f9a1834)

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

### eu-regulation-2017-1151 p-d283c5e1623d48fc31d621e1 (context by lk-4ab61e92-3f84-4b2d-97fe-1c583a06bd49)

```text
52. Opmerkingen (82) : …
Toelichting bij bijlage IX
— —
(p) Eco-innovaties.
BIJLAGE XIX
WIJZIGING VAN VERORDENING (EU) Nr. 1230/2012
Verordening (EU) nr. 1230/2012 wordt als volgt gewijzigd:
1.
```

### eu-regulation-2017-1151 p-5d1ab803b3499661b95c90ec (cited by lk-4ab61e92-3f84-4b2d-97fe-1c583a06bd49)

```text
Artikel 2, punt 5, wordt vervangen door:
„„massa van de optionele uitrusting”: de maximummassa van de combinaties van optionele uitrustingen die op het voertuig kunnen worden aangebracht als aanvulling op de standaarduitrusting, volgens de specificaties van de fabrikant;”.
BIJLAGE XX
METING VAN HET NETTOVERMOGEN EN HET MAXIMUMVERMOGEN GEDURENDE 30 MINUTEN VAN ELEKTRISCHE AANDRIJVINGEN
▼M6
1. INLEIDING
Deze bijlage bevat de voorschriften voor het meten van:
a)
het nettomotorvermogen;
b)
het nettovermogen en het maximumvermogen gedurende 30 minuten van elektrische aandrijvingen.
Voor elektrische aandrijvingen die bestaan uit besturingseenheden en motoren die een gedeelte van de tijd als enige aandrijvingstype worden gebruikt, zijn de voorschriften voor het meten van het nettovermogen en het maximumvermogen gedurende 30 minuten van elektrische aandrijvingen ook van toepassing naast de voorschriften voor het meten van het nettomotorvermogen.
▼B
2. ALGEMENE SPECIFICATIES
2.1.
De algemene specificaties voor het uitvoeren van de tests en het interpreteren van de resultaten zijn vastgesteld in punt 5 van VN/ECE-Reglement nr. 85 ( 85 ), behoudens de in deze bijlage gespecificeerde uitzonderingen.
2.2.
Testbrandstof
De punten 5.2.3.1, 5.2.3.2.1, 5.2.3.3.1 en 5.2.3.4 van VN/ECE-Reglement nr. 85 worden als volgt gelezen:
wordt de brandstof gebruikt die in de handel verkrijgbaar is. In geval van betwisting wordt gebruikgemaakt van de geschikte referentiebrandstof die is gespecificeerd in bijlage IX bij deze verordening.
```

### eu-regulation-2017-1151 p-9881aa60b01e719ecb956658 (context by lk-4ab61e92-3f84-4b2d-97fe-1c583a06bd49)

```text
2.3.
Vermogenscorrectiefactoren
In afwijking van punt 5.1 van bijlage 5 bij VN/ECE-Reglement nr. 85 kunnen de correctiefactoren αa of αd op verzoek van de fabrikant de waarde 1 aannemen wanneer een turbomotor is uitgerust met een systeem waarbij compensatie voor de omgevingsomstandigheden temperatuur en hoogte mogelijk is.
▼M5
BIJLAGE XXI
Procedure voor emissietests van type 1
1. INLEIDING
In deze bijlage wordt de procedure beschreven om de emissieniveaus van gasvormige verbindingen, de deeltjesmassa, het deeltjesaantal, de CO2-emissies, het brandstofverbruik, het elektriciteitsverbruik en de elektrische actieradius van lichte voertuigen te bepalen.
2. ALGEMENE VOORSCHRIFTEN
2.1. De algemene voorschriften voor de uitvoering van de test van type 1 zijn die van VN-Reglement nr. 154.
2.2. De in tabel 1A van punt 6.3.10 van VN-Reglement nr. 154 bedoelde grenswaarden worden vervangen door de grenswaarden in tabel 2 van bijlage I bij Verordening (EG) nr. 715/2007.
3. TECHNISCHE VOORSCHRIFTEN
De technische voorschriften voor het uitvoeren van de test van type 1 zijn die van punt 6.3 en de bijlagen, deel B, van VN-Reglement nr. 154, met de in onderstaande punten beschreven uitzonderingen.
3.1. Tabel A4/2 in punt 4.2.2.1. van bijlage B4 bij VN-Reglement nr. 154 wordt vervangen door:
Energie-efficiëntieklasse
RRC-bereik voor C1-banden
RRC-bereik voor C2-banden
RRC-bereik voor C3-banden
A
RRC ≤ 6,5
```

### eu-regulation-2017-1151 p-a2498edb6bd3f27f5bbcad55 (context by lk-6ac863fc-875e-4e72-a1c9-30ca9e48000a)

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

### eu-regulation-2017-1151 p-087b5777ebbd67a9ef9eb17a (cited by lk-6ac863fc-875e-4e72-a1c9-30ca9e48000a)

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

### eu-regulation-2017-1151 p-adf506ba81d24b0a035b9945 (context by lk-6ac863fc-875e-4e72-a1c9-30ca9e48000a)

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

### eu-regulation-2017-1151 p-1bc7dbe3f64cb4a530763bc6 (context by lk-6ac863fc-875e-4e72-a1c9-30ca9e48000e)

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

### eu-regulation-2017-1151 p-8f72f4028c1742644319880f (cited by lk-6ac863fc-875e-4e72-a1c9-30ca9e48000e; excerpt; retrieve the complete passage with source.passages)

```text
Desgewenst kunnen de in tabel A4/1 opgenomen relevante voertuig- en motorparameters worden geregistreerd met een datalogsysteem dat is verbonden met de ECU of het netwerk van het voertuig volgens nationale of internationale normen zoals ISO 15031-5 of SAE J1979, OBD-II, EOBD of WWH-OBD. Indien van toepassing maken de fabrikanten etiketten bekend om de identificatie van voorgeschreven parameters mogelijk te maken.
3.4.6. Sensoren en hulpapparatuur
Voertuigsnelheidssensoren, temperatuursensoren, thermokoppels voor koelvloeistoffen en andere meetvoorzieningen die geen deel uitmaken van het voertuig, worden geïnstalleerd om de desbetreffende parameter op een representatieve, betrouwbare en nauwkeurige wijze te meten, zonder onnodige interferentie met de werking van het voertuig en van andere analysatoren, debietmeetinstrumenten, sensoren en signalen. Sensoren en hulpapparatuur worden onafhankelijk van het voertuig van energie voorzien. Eventuele veiligheidsgerelateerde verlichting van bevestigingen en toebehoren van PEMS-onderdelen buiten de cabine van het voertuig mag door de accu van het voertuig van energie worden voorzien.
3.5. De bemonstering van emissies
De bemonstering van emissies moet representatief zijn en worden verricht op plaatsen met voldoende heterogene uitlaatgassen waar de invloed van de omgevingslucht na het bemonsteringspunt minimaal is. Indien van toepassing, worden de emissies bemonsterd na de EFM, op een afstand van ten minste 150 mm van het debietdetectie-element. De bemonsteringssondes moeten worden aangebracht op ten minste 200 mm of driemaal de binnendiameter van de uitlaatpijp (grootste waarde is van toepassing) vóór het punt waar het uitlaatgas de PEMS-bemonsteringsinstallatie verlaat en in de omgeving wordt uitgestoten.
Indien het PEMS een deel van het monster terugvoert naar de uitlaatpijp, gebeurt dit na de bemonsteringssonde op een wijze die geen afbreuk doet aan de aard van het uitlaatgas op het/de bemonsteringspunt(en). Indien de lengte van de bemonsteringsleiding wordt gewijzigd, wordt de overbrengingstijd van het systeem gecontroleerd en indien nodig gecorrigeerd. Indien het voertuig is uitgerust met meer dan één uitlaatpijp moeten alle werkende uitlaatpijpen worden verbonden vóór de bemonstering en het meten van de uitlaatgasstroom.
Indien de motor met een uitlaatgasnabehandelingssysteem is uitgerust, moet het uitlaatgasmonster na dat systeem worden genomen. Bij het testen van een voertuig met een vertakt uitlaatspruitstuk moet de inlaat van de sonde ver genoeg in de uitlaat worden geplaatst, zodat het monster representatief is voor de gemiddelde uitlaatemissie
[... 3643 characters after]
```

### eu-regulation-2017-1151 p-f6519a17cfdea3fd33793d29 (context by lk-6ac863fc-875e-4e72-a1c9-30ca9e48000e)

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

### eu-regulation-2017-1151 p-c3b5f421baf49c3dbfe10e47 (cited by lk-b19c3a84-527e-4e31-bf65-1408eac20002)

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

### eu-regulation-2017-1151 p-c77afc608430cce4126839cf (context by lk-b19c3a84-527e-4e31-bf65-1408eac20002)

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

### eu-regulation-2017-1151 p-34d2528ee7e90f7e4eaf6c74 (context by lk-b19c3a84-527e-4e31-bf65-1408eac20007, lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba06)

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

### eu-regulation-2017-1151 p-5433c4055fd4040f999746a0 (context by lk-b19c3a84-527e-4e31-bf65-1408eac20008)

```text
CONTROLE VAN DE DUURZAAMHEID VAN VOORZIENINGEN VOOR VERONTREINIGINGSBEHEERSING
(TEST VAN TYPE 5)
1. INLEIDING
▼M5
1.1. In deze bijlage worden de tests ter controle van de duurzaamheid van voorzieningen voor verontreinigingsbeheersing beschreven, zoals beschreven in bijlage C4 bij VN-Reglement nr. 154.
▼B
2. ALGEMENE VOORSCHRIFTEN
▼M5
2.1. De algemene voorschriften voor de uitvoering van de test van type 5 zijn die van punt 6.7 van VN-Reglement nr. 154.
▼M5 —————
▼M5
3.
De technische voorschriften voor de uitvoering van de test van type 5 zijn die van bijlage C4 bij VN-Reglement nr. 154.
▼B
BIJLAGE VIII
CONTROLE VAN DE GEMIDDELDE EMISSIES BIJ LAGE OMGEVINGSTEMPERATUREN
(TEST VAN TYPE 6)
1. INLEIDING
1.1. In deze bijlage worden de vereiste apparatuur en de procedure voor de test van type 6 ter controle van de emissies bij lage temperaturen beschreven.
2. ALGEMENE VOORSCHRIFTEN
```

### eu-regulation-2017-1151 p-77cbb56a262879d2f4c8f24b (cited by lk-b19c3a84-527e-4e31-bf65-1408eac20008)

```text
▼M5
2.1. De algemene voorschriften voor de test van type 6 zijn die van punt 5.3.5 van VN/ECE-Reglement nr. 83, met de in de punten 2.2 en 2.3 vermelde uitzondering.
▼B
2.2. De in punt 5.3.5.2 van VN/ECE-Reglement nr. 83 bedoelde grenswaarden hebben betrekking op de grenswaarden in tabel 4 van bijlage I bij Verordening (EG) nr. 715/2007.
▼M5
2.3. In VN/ECE-Reglement nr. 83 wordt punt 5.3.5.1 vervangen door: „5.3.5.1. Deze test wordt uitgevoerd op alle voertuigen die zijn vermeld in punt 1, met uitzondering van die met compressieontstekingsmotoren.”
▼B
3. TECHNISCHE VOORSCHRIFTEN
3.1. De technische voorschriften en specificaties zijn die van de punten 2 tot en met 6 van bijlage 8 bij VN/ECE-Reglement nr. 83, met de in punt 3.2 beschreven uitzondering.
3.2. De verwijzing naar punt 2 van bijlage 10 in punt 3.4.1 van bijlage 8 bij VN/ECE-Reglement nr. 83 wordt gelezen als een verwijzing naar deel B van bijlage IX bij deze verordening.
▼M5
3.3. De te gebruiken wegbelastingcoëfficiënten zijn die voor voertuig Low (VL). Indien VL niet bestaat, wordt de wegbelasting voertuig High (VH) gebruikt. In dat geval wordt VH gespecificeerd overeenkomstig punt 4.2.1.1.1 van bijlage B4 bij VN-Reglement nr. 154. Indien de interpolatiemethode wordt gebruikt, worden VL en VH gespecificeerd overeenkomstig punt 4.2.1.1.2 van bijlage B4 bij VN-Reglement nr. 154. De rollenbank wordt zo afgesteld dat het gedrag van het voertuig op de weg bij – 7 °C wordt gesimuleerd. Deze afstelling kan op een bepaling van het wegbelastingsprofiel bij – 7 °C worden gebaseerd. Als alternatief mag de bepaalde rijweerstand worden aangepast voor een afname van de uitroltijd met 10 %. De technische dienst mag toestaan dat andere methoden worden toegepast om de rijweerstand te meten.
▼B
BIJLAGE IX
SPECIFICATIES VAN REFERENTIEBRANDSTOFFEN
▼M5
A. REFERENTIEBRANDSTOFFEN
De specificatie voor de te gebruiken referentiebrandstoffen is die van bijlage B3 bij VN-Reglement nr. 154.
▼B
B. REFERENTIEBRANDSTOFFEN VOOR HET TESTEN VAN EMISSIES BIJ LAGE OMGEVINGSTEMPERATUREN — TEST VAN TYPE 6
```

### eu-regulation-2017-1151 p-28e183a692fbad0281cc5457 (context by lk-b19c3a84-527e-4e31-bf65-1408eac20008)

```text
Soort: benzine (E10)
Parameter
Eenheid
Grenswaarden (1)
Testmethode
Minimaal
Maximaal
Research-octaangetal, RON (2)
95,0
98,0
EN ISO 5164
Motoroctaangetal, MON (3)
85,0
89,0
EN ISO 5163
Dichtheid bij 15 °C
kg/m3
743,0
756,0
EN ISO 12185
```

### eu-regulation-2017-1151 p-a282be547202b6cc496da32d (context by lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba04)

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

### eu-regulation-2017-1151 p-ae808f1859dd69fc30cf91c9 (cited by lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba06)

```text
2.2. De in punt 5.3.7.5 van VN/ECE-Reglement nr. 83 vermelde tabel wordt gelezen als de tabel voor de test van type 2 in bijlage I, aanhangsel 4, addendum, punt 2.1, bij deze verordening.
3. TECHNISCHE VOORSCHRIFTEN
3.1. De technische voorschriften zijn die van bijlage 5 bij VN/ECE-Reglement nr. 83, met de in de punten 3.2 en 3.3 beschreven uitzonderingen.
3.2. De in punt 2.1 van bijlage 5 bij VN/ECE-Reglement nr. 83 vermelde specificaties voor referentiebrandstoffen worden gelezen als een verwijzing naar de overeenkomstige referentiebrandstofspecificaties in bijlage IX bij deze verordening.
3.3. De verwijzing naar de test van type I in punt 2.2.1 van bijlage 5 bij VN/ECE-Reglement nr. 83 wordt gelezen als een verwijzing naar de test van type 1 in bijlage XXI bij deze verordening.
Aanhangsel 2
METING VAN DE ROOKOPACITEIT
1. INLEIDING
1.1. In dit aanhangsel worden de voorschriften voor het meten van de opaciteit van uitlaatemissies beschreven.
2. SYMBOOL VAN DE GECORRIGEERDE ABSORPTIECOËFFICIËNT
2.1. Op elk voertuig dat in conformiteit is met een voertuigtype waarop deze test van toepassing is, wordt een symbool van de gecorrigeerde absorptiecoëfficiënt aangebracht. Het symbool is een rechthoek met daarin de in m–1 uitgedrukte gecorrigeerde absorptiecoëfficiënt die ten tijde van de goedkeuring is verkregen bij de vrije acceleratietest. De testmethode is beschreven in punt 4.
2.2. Het symbool moet goed leesbaar en onuitwisbaar zijn. Het moet op een opvallende en gemakkelijk toegankelijke plaats worden aangebracht, zoals gespecificeerd in het addendum bij het typegoedkeuringscertificaat in aanhangsel 4 van bijlage I.
2.3. Figuur IV.2.1 geeft een voorbeeld van het symbool.
Figuur IV.2.1
Bovenstaand symbool geeft aan dat de gecorrigeerde absorptiecoëfficiënt 1,30 m-1 bedraagt.
3. SPECIFICATIES EN TESTS
3.1. De specificaties en tests zijn die van deel III, punt 24, van VN/ECE-Reglement nr. 24 ( 30 ), met de in punt 3.2 beschreven uitzondering.
3.2. De verwijzing naar bijlage 2 in punt 24.1 van VN/ECE-Reglement nr. 24 wordt gelezen als een verwijzing naar aanhangsel 4 van bijlage I bij deze verordening.
4. TECHNISCHE VOORSCHRIFTEN
4.1.
```

### eu-regulation-2017-1151 p-e48f2a53b22ae8e96fd43db2 (context by lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba06)

```text
De technische voorschriften zijn die van de bijlagen 4, 5, 7, 8, 9 en 10 bij VN/ECE-Reglement nr. 24, met de in de punten 4.2, 4.3 en 4.4 beschreven uitzonderingen.
4.2.
Test bij constante motortoerentallen volgens de volle belastingcurve
4.2.1. De verwijzingen naar bijlage 1 in punt 3.1 van bijlage 4 bij VN/ECE-Reglement nr. 24 worden gelezen als verwijzingen naar aanhangsel 3 van bijlage I bij deze verordening.
4.2.2. De referentiebrandstof in punt 3.2 van bijlage 4 bij VN/ECE-Reglement nr. 24 wordt gelezen als een verwijzing naar de referentiebrandstof in bijlage IX bij deze verordening die geschikt is voor de emissiegrenswaarden op basis waarvan typegoedkeuring voor het voertuig wordt verleend.
4.3.
Test bij vrije acceleratie
4.3.1. De verwijzingen naar tabel 2 van bijlage 2 in punt 2.2 van bijlage 5 bij VN/ECE-Reglement nr. 24 worden gelezen als verwijzingen naar de tabel van bijlage I, aanhangsel 4, punt 2.4.2.1, bij deze verordening.
4.3.2. De verwijzingen naar punt 7.3 van bijlage 1 in punt 2.3 van bijlage 5 bij VN/ECE-Reglement nr. 24 worden gelezen als verwijzingen naar aanhangsel 3 van bijlage I bij deze verordening.
4.4.
„ECE”-methode om het nettovermogen van compressieontstekingsmotoren te bepalen
4.4.1. De verwijzingen in punt 7 van bijlage 10 bij VN/ECE-Reglement nr. 24 naar het „aanhangsel van deze bijlage” en in de punten 7 en 8 van bijlage 10 bij VN/ECE-Reglement nr. 24 naar „bijlage 1” worden gelezen als verwijzingen naar aanhangsel 3 van bijlage I bij deze verordening.
BIJLAGE V
CONTROLE VAN DE EMISSES VAN CARTERGASSEN
(TEST VAN TYPE 3)
1. INLEIDING
1.1. In deze bijlage wordt de procedure voor de test van type 3 ter controle van de cartergasemissies beschreven, zoals beschreven in punt 5.3.3 van VN/ECE-Reglement nr. 83.
2. ALGEMENE VOORSCHRIFTEN
2.1. De algemene voorschriften voor het uitvoeren van de test van type 3 zijn die van de punten 1 en 2 van bijlage 6 bij VN/ECE-Reglement nr. 83, met de in de punten 2.2 en 2.3 beschreven uitzonderingen.
2.2. De verwijzing naar de test van type I in punt 2.1 van bijlage 6 bij VN/ECE-Reglement nr. 83 wordt gelezen als een verwijzing naar de test van type 1 in bijlage XXI bij deze verordening.
```

