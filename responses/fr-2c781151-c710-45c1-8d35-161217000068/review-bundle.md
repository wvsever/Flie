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
  "detail": "run by the remote factory executor at 44a5830c384a38e63331717cba7123fcd7f07254"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.8,
  "detail": "run by the remote factory executor at 44a5830c384a38e63331717cba7123fcd7f07254"
 }
]
```

## lk-3d1a6e9c-9b41-48df-a07b-62ce5f9a1834

- inputSha256: `4ac5d2a835aa04e66c8947bb5d281f31323a6ed3381c52070657215152c077f3`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-183fbd5d4551f51a4347a54c (context), eu-regulation-2017-1151/p-fecc66f6415b6a0d6da11f8e (cited), eu-regulation-2017-1151/p-bb3b46568a43e02c23a96f80 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3d1a6e9c-9b41-48df-a07b-62ce5f9a1834","kind":"prohibition","title":"Measurement equipment must not affect vehicle performance","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-fecc66f6415b6a0d6da11f8e","quote":"Sensoren of hulpapparatuur die worden gebruikt voor het bepalen van bv. temperatuur, luchtdruk, vochtigheid van de omgevingslucht, voertuigsnelheid, brandstofdebiet of inlaatluchtdebiet mogen de prestaties van de motor en het uitlaatgasnabehandelingssysteem van het voertuig niet veranderen of onnodig beïnvloeden."}],"actor":{"text":"Sensors and auxiliary equipment used in emissions measurements","evidenceIds":["e1"]},"action":{"text":"Do not alter or unnecessarily influence engine or exhaust after-treatment system performance.","evidenceIds":["e1"]},"limitations":["Technical type-approval/test requirement, not a routine construction fleet operator obligation. Check the actual annex and referenced provisions, vehicle category, transitional dates and authentic amending texts. Mechanical article labels are not annex identifiers.","Unreviewed research; no effective period or final applicability decision asserted."]}
```

## lk-6a1eae84-117c-4aeb-a773-3d507bf50007

- inputSha256: `596b0bddbb8f052c782f118d6e93537ea86543cb6d3e0b603907bcb52e4e9879`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-ff291e2501dae38ec6048bca (context), eu-regulation-2017-1151/p-dfdace1507fa445cc1e9d761 (cited), eu-regulation-2017-1151/p-fe7a0a3fc7a2ed79ee3c27db (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6a1eae84-117c-4aeb-a773-3d507bf50007","kind":"prohibition","title":"PEMS installation change between validation and test","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-dfdace1507fa445cc1e9d761","quote":"Het PEMS wordt geïnstalleerd en voorbereid overeenkomstig de voorschriften van aanhangsel 4. De installatie van het PEMS mag niet worden gewijzigd in de periode tussen de validering en de RDE-test."}],"actor":{"text":"PEMS test operator","evidenceIds":["e1"]},"action":{"text":"Do not change PEMS installation between validation and RDE testing; prepare and install it in accordance with Appendix 4.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Manufacturer, approval or testing provision, not a direct routine duty for a construction company operating a vehicle. Verify exact annex, authentic amendments, scope, referenced tables, procedures and transitional provisions.","Research only; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6ac863fc-875e-4e72-a1c9-30ca9e480001

- inputSha256: `3aca44156db735513d8e92efb11e99985041c74bf01a27c858f9af152dfe99cb`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-08a12801b0401fb0fc0d79a5 (context), eu-regulation-2017-1151/p-0aa58b5cec77e8d379f4544c (cited), eu-regulation-2017-1151/p-478c6cded2971035ffef104b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6ac863fc-875e-4e72-a1c9-30ca9e480001","kind":"obligation","title":"RDE test vehicle mechanical condition and mileage","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-0aa58b5cec77e8d379f4544c","quote":"Het voertuig, met inbegrip van de emissiegerelateerde componenten, moet zich in goede mechanische staat bevinden, ingereden zijn en vóór de test ten minste 3 000 km hebben afgelegd. De kilometerstand en de ouderdom van het voor RDE-tests gebruikte voertuig moeten worden geregistreerd."}],"actor":{"text":"RDE test operator","evidenceIds":["e1"]},"action":{"text":"Use an appropriately run-in vehicle in good mechanical condition including emissions components, with at least 3,000 km travelled before testing; record mileage and age.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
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

## lk-6ac863fc-875e-4e72-a1c9-30ca9e480008

- inputSha256: `0588ac3966481c6b92971ab946844da8c3a224da292cea9d40fea38e97cb295d`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-b0d67ac378babe032b69c7f1 (context), eu-regulation-2017-1151/p-a2498edb6bd3f27f5bbcad55 (cited), eu-regulation-2017-1151/p-087b5777ebbd67a9ef9eb17a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6ac863fc-875e-4e72-a1c9-30ca9e480008","kind":"obligation","title":"RDE uninterrupted sampling following engine stall","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-a2498edb6bd3f27f5bbcad55","quote":"Als de motor tijdens de test afslaat, mag deze opnieuw worden gestart, maar de bemonstering en gegevensregistratie mogen niet worden onderbroken."}],"actor":{"text":"RDE test operator","evidenceIds":["e1"]},"action":{"text":"The engine may be restarted after a stall, but sampling and data recording must not be interrupted.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6ac863fc-875e-4e72-a1c9-30ca9e48000d

- inputSha256: `b9fab3985adb81048f22d55ed81b0cc628ce3c7604cce380edaa9ed5b8db8dde`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-6c122993cd06223786dcb588 (context), eu-regulation-2017-1151/p-1bc7dbe3f64cb4a530763bc6 (cited), eu-regulation-2017-1151/p-8f72f4028c1742644319880f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6ac863fc-875e-4e72-a1c9-30ca9e48000d","kind":"obligation","title":"PEMS in-vehicle hazardous gas protection","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-1bc7dbe3f64cb4a530763bc6","quote":"Het PEMS wordt geïnstalleerd volgens de instructies van de PEMS-fabrikant en de plaatselijke veiligheids- en gezondheidsvoorschriften. Wanneer het PEMS wordt geïnstalleerd in het voertuig, moet het voertuig zijn uitgerust met gasmelders of waarschuwingssystemen voor gevaarlijke gassen (bv. CO)."}],"actor":{"text":"PEMS installer","evidenceIds":["e1"]},"action":{"text":"Follow PEMS manufacturer instructions and local safety and health regulations; if PEMS is installed inside the vehicle, equip it with gas detectors or hazardous gas warning systems.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6ac863fc-875e-4e72-a1c9-30ca9e48000e

- inputSha256: `9015b1c15c8a3305b224158319b8e4ba0278d0663602baa71bda38ed5fd787b7`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-1bc7dbe3f64cb4a530763bc6 (context), eu-regulation-2017-1151/p-8f72f4028c1742644319880f (cited), eu-regulation-2017-1151/p-f6519a17cfdea3fd33793d29 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6ac863fc-875e-4e72-a1c9-30ca9e48000e","kind":"obligation","title":"Independent power supply for RDE auxiliary sensors","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-8f72f4028c1742644319880f","quote":"Sensoren en hulpapparatuur worden onafhankelijk van het voertuig van energie voorzien. Eventuele veiligheidsgerelateerde verlichting van bevestigingen en toebehoren van PEMS-onderdelen buiten de cabine van het voertuig mag door de accu van het voertuig van energie worden voorzien."}],"actor":{"text":"PEMS installer","evidenceIds":["e1"]},"action":{"text":"Supply sensors and auxiliary equipment independently of the vehicle; safety-related lighting for external PEMS fixings and accessories may be powered by the vehicle battery.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6ac863fc-875e-4e72-a1c9-30ca9e48000f

- inputSha256: `d7c7b510760552a2f6020cbffe8df2e8a50d9cf31721e34e141a3e1a1f4c87c4`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-8f72f4028c1742644319880f (context), eu-regulation-2017-1151/p-f6519a17cfdea3fd33793d29 (cited), eu-regulation-2017-1151/p-b32f06a56dc2f1015e39adb6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6ac863fc-875e-4e72-a1c9-30ca9e48000f","kind":"obligation","title":"PEMS sampling system preparation","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-f6519a17cfdea3fd33793d29","quote":"Het bemonsteringssysteem, bestaande uit de bemonsteringssonde en bemonsteringsleidingen, wordt voorbereid voor de test volgens de instructies van de PEMS-fabrikant. Er wordt voor gezorgd dat het bemonsteringssysteem schoon is en vrij van vochtcondensatie."}],"actor":{"text":"PEMS test operator","evidenceIds":["e1"]},"action":{"text":"Prepare the sampling probe and sampling lines according to manufacturer instructions and ensure the system is clean and free from moisture condensation.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-8f3cdb02-46ac-4cb7-b19e-5d06f7219ab8

- inputSha256: `bb00acbbd6c0fc7a1a565bd48a3cc77a8e0b65279a44a848bbd0e8d36ba6161d`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-f6519a17cfdea3fd33793d29 (context), eu-regulation-2017-1151/p-b32f06a56dc2f1015e39adb6 (cited), eu-regulation-2017-1151/p-a282be547202b6cc496da32d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8f3cdb02-46ac-4cb7-b19e-5d06f7219ab8","kind":"obligation","title":"PEMS fault and warning treatment","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-b32f06a56dc2f1015e39adb6","quote":"Eventuele waarschuwingssignalen die wijzen op een slechte werking van het PEMS, worden gedocumenteerd en geverifieerd."},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-b32f06a56dc2f1015e39adb6","quote":"Bij een of meerdere foutsignalen wordt de test ongeldig verklaard."}],"actor":{"text":"RDE test procedure","evidenceIds":["e1","e2"]},"action":{"text":"Document and verify PEMS malfunction warnings; invalidate the test on one or more error signals.","evidenceIds":["e1","e2"]},"limitations":["Technical type-approval/test requirement, not a routine construction fleet operator obligation. Check the actual annex and referenced provisions, vehicle category, transitional dates and authentic amending texts. Mechanical article labels are not annex identifiers.","Unreviewed research; no effective period or final applicability decision asserted."]}
```

## lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba01

- inputSha256: `b2b471b637676b9f3f029564d11639cec44d3a18df7db2174010531372b49537`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-72f7d3a37f53e90162d34a75 (context), eu-regulation-2017-1151/p-277c3a2a972ad1e8480da581 (cited), eu-regulation-2017-1151/p-9f970190d49df625b4eed39b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba01","kind":"definition","title":"Warm-start PEMS trip","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-277c3a2a972ad1e8480da581","quote":"„PEMS-rit met warme start”: een rit waarbij het voertuig vóór de test niet wordt geconditioneerd zoals beschreven in punt 5.3.2., maar met een warme motor met een koelmiddeltemperatuur van meer dan 70 °C. Als de koelmiddeltemperatuur niet kan worden gemeten, mag op verzoek van de fabrikant en met goedkeuring van de goedkeuringsinstantie de motorolietemperatuur worden gebruikt in plaats van de koelmiddeltemperatuur;"}],"actor":{"text":"PEMS warm-start test procedure","evidenceIds":["e1"]},"action":{"text":"Conduct without point 5.3.2 preconditioning and with a warm engine, coolant above 70°C; approved oil temperature substitution if coolant temperature cannot be measured.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval or laboratory procedure, not a routine construction fleet obligation. Verify precise annex, tables, vehicle category, cited instruments, exceptions, transitional measures and authentic publications before applying.","No final applicability or effective period established; not executable. Empty claim arrays are not proof that no conditions or exceptions exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### eu-regulation-2017-1151 p-08a12801b0401fb0fc0d79a5 (context by lk-6ac863fc-875e-4e72-a1c9-30ca9e480001, lk-6ac863fc-875e-4e72-a1c9-30ca9e480002)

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

### eu-regulation-2017-1151 p-0aa58b5cec77e8d379f4544c (cited by lk-6ac863fc-875e-4e72-a1c9-30ca9e480001, lk-6ac863fc-875e-4e72-a1c9-30ca9e480002, lk-6ac863fc-875e-4e72-a1c9-30ca9e480003, lk-6ac863fc-875e-4e72-a1c9-30ca9e480004)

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

### eu-regulation-2017-1151 p-478c6cded2971035ffef104b (cited by lk-6ac863fc-875e-4e72-a1c9-30ca9e480001, lk-6ac863fc-875e-4e72-a1c9-30ca9e480002, lk-6ac863fc-875e-4e72-a1c9-30ca9e480003, lk-6ac863fc-875e-4e72-a1c9-30ca9e480004)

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

### eu-regulation-2017-1151 p-b0d67ac378babe032b69c7f1 (context by lk-6ac863fc-875e-4e72-a1c9-30ca9e480003, lk-6ac863fc-875e-4e72-a1c9-30ca9e480004, lk-6ac863fc-875e-4e72-a1c9-30ca9e480008)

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

### eu-regulation-2017-1151 p-a2498edb6bd3f27f5bbcad55 (cited by lk-6ac863fc-875e-4e72-a1c9-30ca9e480008)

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

### eu-regulation-2017-1151 p-087b5777ebbd67a9ef9eb17a (context by lk-6ac863fc-875e-4e72-a1c9-30ca9e480008)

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

### eu-regulation-2017-1151 p-1bc7dbe3f64cb4a530763bc6 (cited by lk-6ac863fc-875e-4e72-a1c9-30ca9e48000d, lk-6ac863fc-875e-4e72-a1c9-30ca9e48000e)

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

### eu-regulation-2017-1151 p-8f72f4028c1742644319880f (cited by lk-6ac863fc-875e-4e72-a1c9-30ca9e48000d, lk-6ac863fc-875e-4e72-a1c9-30ca9e48000e, lk-6ac863fc-875e-4e72-a1c9-30ca9e48000f; excerpt; retrieve the complete passage with source.passages)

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

### eu-regulation-2017-1151 p-f6519a17cfdea3fd33793d29 (cited by lk-6ac863fc-875e-4e72-a1c9-30ca9e48000e, lk-6ac863fc-875e-4e72-a1c9-30ca9e48000f, lk-8f3cdb02-46ac-4cb7-b19e-5d06f7219ab8)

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

### eu-regulation-2017-1151 p-b32f06a56dc2f1015e39adb6 (cited by lk-6ac863fc-875e-4e72-a1c9-30ca9e48000f, lk-8f3cdb02-46ac-4cb7-b19e-5d06f7219ab8)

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

### eu-regulation-2017-1151 p-a282be547202b6cc496da32d (context by lk-8f3cdb02-46ac-4cb7-b19e-5d06f7219ab8)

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

### eu-regulation-2017-1151 p-72f7d3a37f53e90162d34a75 (context by lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba01)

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

### eu-regulation-2017-1151 p-277c3a2a972ad1e8480da581 (cited by lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba01)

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

### eu-regulation-2017-1151 p-9f970190d49df625b4eed39b (context by lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba01)

```text
hetzij wanneer de verbrandingsmotor voor het laatst wordt gestopt;
—
het voertuig stopt en de snelheid is lager dan of gelijk aan 1 km/h voor OVC-HEV’s en NOVC-HEV’s die de test beëindigen met een uitgeschakelde verbrandingsmotor;
Figuur 5
Definitie einde test
2.6.7.
„validering van het PEMS”: het proces ter beoordeling op een rollenbank van de correcte installatie en werking binnen de opgegeven nauwkeurigheidsgrenzen van een draagbaar emissiemeetsysteem en de juistheid van de uitlaatgasmassadebietmetingen die zijn verkregen met een of meer niet-traceerbare uitlaatgasmassadebietmeters of berekend aan de hand van sensoren of ECU-signalen.
3. ALGEMENE VOORSCHRIFTEN
3.1. Nalevingsvoorschriften
Voor voertuigtypen waarvoor typegoedkeuring is verleend overeenkomstig deze bijlage mogen de volgens deze bijlage berekende definitieve RDE-emissieresultaten in eender welke in overeenstemming met de voorschriften van deze bijlage verrichte RDE-test niet hoger zijn dan eender welke van de relevante Euro 6-emissiegrenswaarden in tabel 2 van bijlage I bij Verordening (EG) nr. 715/2007. De fabrikant bevestigt de naleving van deze verordening door het invullen van het in aanhangsel 12 vermelde RDE-certificaat.
De fabrikant kan verklaren dat aan lagere emissiegrenswaarden wordt voldaan door hetzij voor NOX, hetzij voor PN, hetzij voor beide lagere waarden, de zogeheten „aangegeven maximale RDE-waarden”, aan te geven in het RDE-certificaat van de fabrikant in aanhangsel 12 en in het certificaat van overeenstemming van elk voertuig. Deze aangegeven maximale RDE-waarden worden gebruikt om te controleren of auto’s de voorschriften naleven waar van toepassing, bijvoorbeeld voor tests die worden verricht tijdens controles van de conformiteit tijdens het gebruik en het markttoezicht.
De RDE-prestaties worden aangetoond door de PEMS-testfamilie op de weg aan de nodige tests te onderwerpen met haar normale rijpatronen, onder normale omstandigheden en met een normale lading. De nodige tests moet representatief zijn voor voertuigen die worden gebruikt op hun echte routes en met hun normale lading. Aan de voorschriften inzake emissiegrenswaarden moet worden voldaan voor de stadscyclus en de volledige PEMS-rit.
De bij deze bijlage voorgeschreven RDE-tests vestigen een vermoeden van conformiteit. Het vermoeden van conformiteit kan opnieuw worden beoordeeld door aanvullende RDE-tests. De nalevingscontrole wordt verricht overeenkomstig de voorschriften voor de conformiteit tijdens het gebruik.
3.2. Facilitering van PEMS-tests
De lidstaten zorgen ervoor dat voertuigen met een PEMS kunnen worden getest op de openbare weg, met inachtneming van de procedures van hun eigen nationale recht en van de plaatselijke verkeerswetgeving en veiligheidsvoorschriften.
De fabrikanten zorgen ervoor dat voertuigen door met een PEMS kunnen worden getest Dit betekent onder meer:
a)
de uitlaatpijp zo bouwen dat bemonstering van de uitlaat wordt vergemakkelijkt, of geschikte adapters voor uitlaatpijpen beschikbaar stellen voor tests door de instanties;
b)
indien de bouw van de uitlaatpijp de bemonstering van de uitlaat niet vergemakkelijkt, bieden fabrikanten onafhankelijke partijen ook de mogelijkheid om adapters te kopen of te huren via hun netwerk voor reserveonderdelen of onderhoudsapparaten (bv. RMI-portaal), via erkende dealers of via een contactpunt op de vermelde openbaar toegankelijke website;
```

