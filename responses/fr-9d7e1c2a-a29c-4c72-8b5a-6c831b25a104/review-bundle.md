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
  "detail": "run by the remote factory executor at 5903ab46e39c3525a36e51c2aeb2434a19d3eefb"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.7,
  "detail": "run by the remote factory executor at 5903ab46e39c3525a36e51c2aeb2434a19d3eefb"
 }
]
```

## lk-52d7f63b-13ac-49e2-b1e4-8cf053a90008

- inputSha256: `d2ab005bf0e3829935a5ccf570e8deb34275632e2d2e632d3b533354919652e8`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-c5fff6a4ec557434e0bd7d15 (context), eu-tachograph-regulation-165-2014/p-249f004f92c56e3f3503cf34 (cited), eu-tachograph-regulation-165-2014/p-b26c64a474dab8838f07de7d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-52d7f63b-13ac-49e2-b1e4-8cf053a90008","kind":"obligation","title":"Analogue tachograph identification plate particulars","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-249f004f92c56e3f3503cf34","quote":"2. Op de opschriftenplaat die met het apparaat één geheel vormt, moeten op het geïnstalleerde apparaat de volgende vermeldingen zichtbaar voorkomen:"},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-249f004f92c56e3f3503cf34","quote":"naam en adres van de fabrikant van het apparaat;"},{"id":"e3","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-249f004f92c56e3f3503cf34","quote":"fabricagenummer en bouwjaar;"},{"id":"e4","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-249f004f92c56e3f3503cf34","quote":"goedkeuringsmerk van het type apparaat;"},{"id":"e5","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-249f004f92c56e3f3503cf34","quote":"de constante van het apparaat in de vorm „k = … omw/km” of „k = … imp/km”;"}],"actor":{"text":"Analogue tachograph equipment manufacturer","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Display manufacturer name and address, serial number and manufacture year, type approval mark and device constant on the installed device identification plate; consult remaining requirements for the complete list.","evidenceIds":["e1","e2","e3","e4","e5"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, applicable equipment, vehicle scope, transitional provisions, national procedures and referenced sections. Technical equipment and authority duties are not automatically fleet-operator obligations.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000a

- inputSha256: `3c3f643de5c9ca1a4f81275b812a1ac32a307395d34d81c3e193a8ae1031fff0`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-b26c64a474dab8838f07de7d (context), eu-tachograph-regulation-165-2014/p-ccee1979471a010b08fd3667 (cited), eu-tachograph-regulation-165-2014/p-dd31aa3db76246e6a229950e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000a","kind":"threshold","title":"Analogue tachograph in-use error limits","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-ccee1979471a010b08fd3667","quote":"3. In gebruik"},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-ccee1979471a010b08fd3667","quote":"4 % meer of minder van de werkelijke afstand die ten minste 1 km moet bedragen;"},{"id":"e3","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-ccee1979471a010b08fd3667","quote":"6 km/h of minder ten opzichte van de werkelijke snelheid;"},{"id":"e4","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-ccee1979471a010b08fd3667","quote":"± 2 minuten per dag, of"},{"id":"e5","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-ccee1979471a010b08fd3667","quote":"± 10 minuten per zeven dagen."}],"actor":{"text":"Analogue tachograph verification operator","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"In use, distance error is at most 4% of actual distance of at least 1 km, speed error at most 6 km/h, time error within 2 minutes per day or 10 minutes per seven days.","evidenceIds":["e1","e2","e3","e4","e5"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, applicable equipment, vehicle scope, transitional provisions, national procedures and referenced sections. Technical equipment and authority duties are not automatically fleet-operator obligations.","Apply stated temperature range and Annex I part VI testing conditions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890009

- inputSha256: `f0c64ec7e982914b12712715db8603162fef7cc8ef39f5f0d7146e1fc706e2a2`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-a091f9c9a16c30be37ce30f1 (context), eu-tachograph-regulation-165-2014/p-2b5c6d64d51da012905618e7 (cited), eu-tachograph-regulation-165-2014/p-7ae4503d3c6854be283c5139 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890009","kind":"obligation","title":"Analogue chart type approval compatibility","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-2b5c6d64d51da012905618e7","quote":"De aanvrager van een typegoedkeuring voor een model van registratieblad vermeldt op de aanvraag op welke types analoge tachograaf het registratieblad zal worden gebruikt, en moet voor het testen van het registratieblad een adequaat apparaat van die types beschikbaar stellen."}],"actor":{"text":"Applicant for record sheet model type approval","evidenceIds":["e1"]},"action":{"text":"State which analogue tachograph types the sheet is intended for and provide adequate equipment of those types for testing.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Equipment/manufacturer/authority duties are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6a1eae84-117c-4aeb-a773-3d507bf5000b

- inputSha256: `51ffea479c3400de15c9c4663b2aa16da67db2ade421c9ea94cc18f7ac49b9db`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-3f4fc145e5a4d6808a09f5ed (context), eu-tachograph-regulation-165-2014/p-c5fff6a4ec557434e0bd7d15 (cited), eu-tachograph-regulation-165-2014/p-249f004f92c56e3f3503cf34 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6a1eae84-117c-4aeb-a773-3d507bf5000b","kind":"threshold","title":"Analogue distance recording scale","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-c5fff6a4ec557434e0bd7d15","quote":"2.1. Iedere afgelegde afstand van 1 km moet op het diagram worden weergegeven door een verandering van ten minste 1 mm op de desbetreffende coördinaat."}],"actor":{"text":"Analogue tachograph recording mechanism","evidenceIds":["e1"]},"action":{"text":"Represent each kilometre travelled by a change of at least one millimetre on the relevant chart coordinate.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Analogue equipment technical specifications, not general digital tachograph or fleet-operation duties. Verify applicable equipment generation, vehicle scope, transitional provisions, referenced sections and authentic amendments.","Research only; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6a1eae84-117c-4aeb-a773-3d507bf5000c

- inputSha256: `51c4e19c736ad612ac34274f9c889cc4858a898fddf45078c5e9eff8a921339a`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-3f4fc145e5a4d6808a09f5ed (context), eu-tachograph-regulation-165-2014/p-c5fff6a4ec557434e0bd7d15 (cited), eu-tachograph-regulation-165-2014/p-249f004f92c56e3f3503cf34 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6a1eae84-117c-4aeb-a773-3d507bf5000c","kind":"threshold","title":"Analogue speed recording scale","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-c5fff6a4ec557434e0bd7d15","quote":"3.2. Iedere verandering van 10 km/h van de snelheid moet op het diagram worden weergegeven door een verandering van ten minste 1,5 mm op de desbetreffende coördinaat."}],"actor":{"text":"Analogue tachograph recording mechanism","evidenceIds":["e1"]},"action":{"text":"Represent each 10 km/h speed change by at least 1.5 mm on the relevant chart coordinate.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Analogue equipment technical specifications, not general digital tachograph or fleet-operation duties. Verify applicable equipment generation, vehicle scope, transitional provisions, referenced sections and authentic amendments.","Research only; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6a1eae84-117c-4aeb-a773-3d507bf5000e

- inputSha256: `a4ef46f1cff09a9cd255494fb4739bb7d7e2bfab2399a4095a5529af8cb844a1`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-ccee1979471a010b08fd3667 (context), eu-tachograph-regulation-165-2014/p-dd31aa3db76246e6a229950e (cited), eu-tachograph-regulation-165-2014/p-98d6c015799f22555c2c5870 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6a1eae84-117c-4aeb-a773-3d507bf5000e","kind":"threshold","title":"Analogue chart readability and recording capacity","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-dd31aa3db76246e6a229950e","quote":"De registraties moeten, onder normale omstandigheden bewaard, gedurende ten minste één jaar goed leesbaar blijven."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-dd31aa3db76246e6a229950e","quote":"2. De minimale registreercapaciteit der registratiebladen moet, ongeacht hun vorm, 24 uur bedragen."}],"actor":{"text":"Analogue tachograph record sheets","evidenceIds":["e1","e2"]},"action":{"text":"Remain legible for at least one year when stored under normal conditions, and have a minimum recording capacity of 24 hours regardless of form.","evidenceIds":["e1","e2"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Analogue equipment technical specifications, not general digital tachograph or fleet-operation duties. Verify applicable equipment generation, vehicle scope, transitional provisions, referenced sections and authentic amendments.","Research only; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6a1eae84-117c-4aeb-a773-3d507bf5000f

- inputSha256: `5abaeb7a80543e5d728b187ce40155fdfe8eb0ee431379049dd56749f3d6b814`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-dd31aa3db76246e6a229950e (context), eu-tachograph-regulation-165-2014/p-98d6c015799f22555c2c5870 (cited), eu-tachograph-regulation-165-2014/p-566c3ddd1951db5170d8a415 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6a1eae84-117c-4aeb-a773-3d507bf5000f","kind":"obligation","title":"Analogue chart printed time scale","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-98d6c015799f22555c2c5870","quote":"Elk registratieblad moet bovendien ten minste één onderverdeelde, gedrukte tijdschaal bevatten, ten einde de tijd direct te kunnen aflezen met tussenruimten van 15 minuten, alsmede de mogelijkheid om op eenvoudige wijze perioden van 5 minuten te bepalen."}],"actor":{"text":"Analogue tachograph record sheet manufacturer","evidenceIds":["e1"]},"action":{"text":"Provide at least one subdivided printed time scale permitting direct reading at 15-minute intervals and easy determination of five-minute periods.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Analogue equipment technical specifications, not general digital tachograph or fleet-operation duties. Verify applicable equipment generation, vehicle scope, transitional provisions, referenced sections and authentic amendments.","Research only; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6a1eae84-117c-4aeb-a773-3d507bf50010

- inputSha256: `7b8e4b19a36f9d3c3f31caf5c02b5062bc5c70fa16e4b2edf5fa03a5daa2fda5`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-98d6c015799f22555c2c5870 (context), eu-tachograph-regulation-165-2014/p-566c3ddd1951db5170d8a415 (cited), eu-tachograph-regulation-165-2014/p-3d8d67315d948140dcccb9e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6a1eae84-117c-4aeb-a773-3d507bf50010","kind":"obligation","title":"Analogue tachograph installation visibility and protection","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-566c3ddd1951db5170d8a415","quote":"De controleapparaten moeten zodanig in de voertuigen worden geïnstalleerd dat enerzijds de bestuurder gemakkelijk vanaf zijn zitplaats de aanwijsinrichting voor de snelheid, de totaalteller en het uurwerk kan controleren en anderzijds alle elementen ervan, met inbegrip van de overbrengingsorganen, zijn beschermd tegen toevallige beschadiging."}],"actor":{"text":"Analogue tachograph installer","evidenceIds":["e1"]},"action":{"text":"Install equipment so the driver can easily check speed indicator, total distance counter and clock from the seat, and all components including transmission parts are protected against accidental damage.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Analogue equipment technical specifications, not general digital tachograph or fleet-operation duties. Verify applicable equipment generation, vehicle scope, transitional provisions, referenced sections and authentic amendments.","Research only; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6a1eae84-117c-4aeb-a773-3d507bf50011

- inputSha256: `6ebfe623096e4f070dd973d30dcac3ca5b33e9d7a9ae28c8e37016c09349a3f7`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-98d6c015799f22555c2c5870 (context), eu-tachograph-regulation-165-2014/p-566c3ddd1951db5170d8a415 (cited), eu-tachograph-regulation-165-2014/p-3d8d67315d948140dcccb9e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6a1eae84-117c-4aeb-a773-3d507bf50011","kind":"obligation","title":"Analogue tachograph installation plate replacement","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-566c3ddd1951db5170d8a415","quote":"Na de eerste ijking moet op het voertuig, in de nabijheid van of op het apparaat, een goed zichtbaar installatieplaatje worden bevestigd. Na elke door een erkende installateur of erkende werkplaats verrichte werkzaamheid, waarbij de regeling van de installatie als zodanig moet worden gewijzigd, dient een nieuw installatieplaatje te worden aangebracht, dat het oude vervangt."}],"actor":{"text":"Authorised tachograph installer or workshop","evidenceIds":["e1"]},"action":{"text":"Affix a visible installation plate after first calibration and replace it following work that changes the installation adjustment.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Analogue equipment technical specifications, not general digital tachograph or fleet-operation duties. Verify applicable equipment generation, vehicle scope, transitional provisions, referenced sections and authentic amendments.","Research only; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-a1e8f653-4c72-4b9d-9e06-25f3c8ad147b

- inputSha256: `b0471350a806cf6127275fb4c172544a2a9668439d6f493422d4f46323b4a687`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-5370006b89063032d3dc151c (context), eu-tachograph-regulation-165-2014/p-3f4fc145e5a4d6808a09f5ed (cited), eu-tachograph-regulation-165-2014/p-c5fff6a4ec557434e0bd7d15 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a1e8f653-4c72-4b9d-9e06-25f3c8ad147b","kind":"obligation","title":"Analogue tachograph display lighting","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-3f4fc145e5a4d6808a09f5ed","quote":"De afleesschermen van het apparaat moeten zijn voorzien van een afdoende, niet-verblindende verlichting."}],"actor":{"text":"Analogue tachograph equipment","evidenceIds":["e1"]},"action":{"text":"Provide adequate non-dazzling illumination of the instrument displays.","evidenceIds":["e1"]},"limitations":["Archived consolidation dated 31 December 2024. Verify current scope, Regulation 561/2006, Belgian derogations and amendments before applying to a particular vehicle or journey. Annex I equipment requirements are not driver duties.","Unreviewed research; no effective period or final applicability decision asserted."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-tachograph-regulation-165-2014 p-c5fff6a4ec557434e0bd7d15 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90008, lk-6a1eae84-117c-4aeb-a773-3d507bf5000b, lk-6a1eae84-117c-4aeb-a773-3d507bf5000c, lk-a1e8f653-4c72-4b9d-9e06-25f3c8ad147b)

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

### eu-tachograph-regulation-165-2014 p-249f004f92c56e3f3503cf34 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90008, lk-6a1eae84-117c-4aeb-a773-3d507bf5000b, lk-6a1eae84-117c-4aeb-a773-3d507bf5000c)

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

### eu-tachograph-regulation-165-2014 p-b26c64a474dab8838f07de7d (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90008, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000a)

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

### eu-tachograph-regulation-165-2014 p-ccee1979471a010b08fd3667 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000a, lk-6a1eae84-117c-4aeb-a773-3d507bf5000e)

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

### eu-tachograph-regulation-165-2014 p-dd31aa3db76246e6a229950e (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000a, lk-6a1eae84-117c-4aeb-a773-3d507bf5000e, lk-6a1eae84-117c-4aeb-a773-3d507bf5000f)

```text
De afmetingen van en de registraties in de registratiebladen mogen bij normale vochtigheid en temperatuur niet aan veranderingen onderhevig zijn.
Bovendien moet men, zonder de registratiebladen te beschadigen of de afleesbaarheid van de registraties te schaden, de in artikel 34 van deze verordening genoemde gegevens erop kunnen aantekenen.
De registraties moeten, onder normale omstandigheden bewaard, gedurende ten minste één jaar goed leesbaar blijven.
2. De minimale registreercapaciteit der registratiebladen moet, ongeacht hun vorm, 24 uur bedragen.
Indien meerdere schijven met elkaar zijn verbonden ter verhoging van de zonder tussenkomst van het personeel bereikbare registreercapaciteit, moeten de verbindingen tussen de verschillende schijven zodanig zijn uitgevoerd dat de registratie op de overgangspunten van de ene schijf naar de volgende geen onderbrekingen of overlappingen vertonen.
b) Registratiezones en verdeling
1. De registratiebladen bevatten de volgende registratiezones:
—
zone waarop uitsluitend snelheidsaanduidingen mogen worden opgetekend,
—
zone waarop uitsluitend aanduidingen inzake de afgelegde afstanden mogen worden opgetekend,
—
zone of zones voor de aanduidingen inzake de rijtijd, de andere werktijden, de beschikbaarheid, de arbeidsonderbrekingen en de rusttijden der bestuurders.
2. De zone, bestemd voor het optekenen van de snelheid moet een onderverdeling bezitten van 20 km/h of kleiner. Op elke streep van deze onderverdeling moet in cijfers de overeenkomstige snelheid zijn aangegeven. Het symbool km/h moet ten minste één keer voorkomen binnen deze zone. De laatste streep van deze zone moet samenvallen met de bovengrens van het meetbereik.
3. De zone, bestemd voor het optekenen der afgelegde afstanden moet zodanig zijn bedrukt dat het aantal afgelegde kilometers gemakkelijk kan worden afgelezen.
4. In de zone(s), bestemd voor het optekenen van de onder 1 bedoelde tijden, dienen gegevens vermeld te zijn, waardoor men ondubbelzinnig de verschillende tijdgroepen kan onderkennen.
c) Gedrukte opschriften op de registratiebladen
Elk registratieblad moet in drukletters de volgende gegevens bevatten:
—
naam en adres of merk van de fabrikant,
```

### eu-tachograph-regulation-165-2014 p-a091f9c9a16c30be37ce30f1 (context by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890009)

```text
Artikel 16
Overeenstemming van apparatuur met typegoedkeuring
1.
Indien de lidstaat die de in artikel 13 bedoelde typegoedkeuring heeft verleend, vaststelt dat voertuigunits, bewegingssensoren, registratiebladen of tachograafkaarten, voorzien van het door hem toegekende goedkeuringsmerk, niet overeenstemmen met het door hem goedgekeurde type, neemt hij de nodige maatregelen teneinde te bewerkstelligen dat de productie overeenstemt met het goedgekeurde type. Deze maatregelen omvatten, in voorkomend geval, tevens de intrekking van de typegoedkeuring.
2.
Een lidstaat die de typegoedkeuring heeft verleend, moet deze intrekken indien de goedgekeurde voertuigunit, de bewegingssensor, het registratieblad of de tachograafkaart niet overeenstemt met deze verordening, of indien deze bij het gebruik een gebrek van algemene aard vertoont, met de ongeschiktheid voor het beoogde doel als gevolg.
3.
Indien een lidstaat die de typegoedkeuring heeft verleend, door een andere lidstaat ervan in kennis wordt gesteld dat een van de in de leden 1 of 2 bedoelde gevallen zich voordoet, neemt hij, onverminderd lid 5, na overleg met de in kennis stellende lidstaat de in die leden bedoelde maatregelen.
4.
Een lidstaat die heeft vastgesteld dat een van de in lid 2 bedoelde gevallen zich voordoet, kan het in de handel brengen en het in gebruik nemen van de voertuigunits, de bewegingssensoren, de registratieblad of de betreffende tachograafkaart tot nader order opschorten. Hetzelfde geldt in de in lid 1 bedoelde gevallen voor voertuigunits, bewegingssensoren, registratiebladen of tachograafkaarten die van de eerste EU-ijking zijn vrijgesteld, indien de fabrikant na ontvangen waarschuwing deze niet in overeenstemming brengt met het goedgekeurde type of met de voorschriften van deze verordening.
In alle gevallen stellen de bevoegde autoriteiten van de lidstaten elkaar en de Commissie binnen één maand vanaf dergelijke intrekking, met opgave van redenen, ervan in kennis dat de verleende typegoedkeuring of een andere overeenkomstig de leden 1, 2 of 3 getroffen maatregel is ingetrokken.
5.
Indien een lidstaat die de typegoedkeuring heeft verleend, betwist dat een van de gevallen, bedoeld in de leden 1 en 2, zich voordoet, trachten de betrokken lidstaten het geschil bij te leggen. De Commissie wordt op de hoogte gehouden.
Indien de betrokken lidstaten er niet in zijn geslaagd tot overeenstemming te komen binnen een termijn van vier maanden te rekenen vanaf de datum van de in lid 3 bedoelde kennisgeving, neemt de Commissie, na raadpleging van de deskundigen van alle lidstaten en na bestudering van alle desbetreffende, onder meer economische en technische; factoren, binnen een termijn van zes maanden na het verstrijken van die termijn van vier maanden een besluit, dat ter kennis wordt gebracht van de betrokken lidstaten en dat tegelijkertijd aan de andere lidstaten wordt medegedeeld. De Commissie stelt per geval de termijn voor het toepassen van haar besluit vast.
```

### eu-tachograph-regulation-165-2014 p-2b5c6d64d51da012905618e7 (cited by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890009)

```text
Artikel 17
Goedkeuring van registratiebladen
1.
De aanvrager van een typegoedkeuring voor een model van registratieblad vermeldt op de aanvraag op welke types analoge tachograaf het registratieblad zal worden gebruikt, en moet voor het testen van het registratieblad een adequaat apparaat van die types beschikbaar stellen.
2.
De bevoegde autoriteiten van elke lidstaat vermelden op het goedkeuringscertificaat van het model van een registratieblad op welke types van de analoge tachografen het model van registratieblad kan worden gebruikt.
```

### eu-tachograph-regulation-165-2014 p-7ae4503d3c6854be283c5139 (context by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890009)

```text
Artikel 18
Motivering van besluiten tot weigering
Ieder besluit op grond van deze verordening, tot weigering of intrekking van de goedkeuring van een type van een voertuigunit, een bewegingssensor, een modelregistratieblad of een tachograafkaart, wordt nauwkeurig gemotiveerd. Het besluit wordt ter kennis van de betrokkene gebracht, onder vermelding van de rechtsmiddelen volgens de in de relevante lidstaat geldende wetgeving, en van de termijnen waarbinnen zij kunnen worden aangewend.
```

### eu-tachograph-regulation-165-2014 p-3f4fc145e5a4d6808a09f5ed (cited by lk-6a1eae84-117c-4aeb-a773-3d507bf5000b, lk-6a1eae84-117c-4aeb-a773-3d507bf5000c, lk-a1e8f653-4c72-4b9d-9e06-25f3c8ad147b)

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

### eu-tachograph-regulation-165-2014 p-98d6c015799f22555c2c5870 (cited by lk-6a1eae84-117c-4aeb-a773-3d507bf5000e, lk-6a1eae84-117c-4aeb-a773-3d507bf5000f, lk-6a1eae84-117c-4aeb-a773-3d507bf50010, lk-6a1eae84-117c-4aeb-a773-3d507bf50011)

```text
—
goedkeuringsmerk van het model van het registratieblad,
—
goedkeuringsmerk van het model of de modellen van de apparaten waarbij het registratieblad mag worden gebruikt,
—
bovengrens van de registreerbare snelheid in km/h.
Elk registratieblad moet bovendien ten minste één onderverdeelde, gedrukte tijdschaal bevatten, ten einde de tijd direct te kunnen aflezen met tussenruimten van 15 minuten, alsmede de mogelijkheid om op eenvoudige wijze perioden van 5 minuten te bepalen.
d) Open ruimte voor geschreven aantekeningen
De registratiebladen moeten een open ruimte bevatten waarop de bestuurder ten minste de volgende aantekeningen kan schrijven:
—
naam en voornaam van de bestuurder,
—
datum en plaats van begin en einde van het gebruik van het registratieblad,
—
nummers van de kentekenplaat van het (de) voertuig(en) waarop de bestuurder tijdens het gebruik van het registratieblad werkt,
—
de stand van de kilometerteller van het (de) voertuig(en) waarop de bestuurder tijdens het gebruik van het registratieblad werkt,
—
tijd waarop van voertuig werd gewisseld.
V. INSTALLATIE VAN HET CONTROLEAPPARAAT
```

### eu-tachograph-regulation-165-2014 p-566c3ddd1951db5170d8a415 (cited by lk-6a1eae84-117c-4aeb-a773-3d507bf5000f, lk-6a1eae84-117c-4aeb-a773-3d507bf50010, lk-6a1eae84-117c-4aeb-a773-3d507bf50011)

```text
1.
De controleapparaten moeten zodanig in de voertuigen worden geïnstalleerd dat enerzijds de bestuurder gemakkelijk vanaf zijn zitplaats de aanwijsinrichting voor de snelheid, de totaalteller en het uurwerk kan controleren en anderzijds alle elementen ervan, met inbegrip van de overbrengingsorganen, zijn beschermd tegen toevallige beschadiging.
2.
De constante van het controleapparaat moet kunnen worden aangepast aan de kenmerkende coëfficiënt van het voertuig door middel van een daartoe geschikte inrichting, de adapter.
Voertuigen met verschillende brugoverbrenging moeten zijn voorzien van een schakelorgaan om deze verschillende overbrengingen automatisch terug te brengen tot de overbrenging waarop het toestel door de adapter op het voertuig is ingesteld.
3.
Na de eerste ijking moet op het voertuig, in de nabijheid van of op het apparaat, een goed zichtbaar installatieplaatje worden bevestigd. Na elke door een erkende installateur of erkende werkplaats verrichte werkzaamheid, waarbij de regeling van de installatie als zodanig moet worden gewijzigd, dient een nieuw installatieplaatje te worden aangebracht, dat het oude vervangt.
Op het installatieplaatje moeten ten minste de volgende gegevens zijn aangebracht:
—
naam, adres of handelsnaam van de erkende installateur, werkplaats of voertuigfabrikant,
—
kenmerkende coëfficiënt van het voertuig in de vorm „w = … omw/km” of „w = … imp/km”,
—
de effectieve omtrek der wielbanden, in de vorm „1 = … mm”,
—
datum waarop de kenmerkende coëfficiënt van het voertuig is vastgesteld en de effectieve cirkelomtrek van de wielbanden is gemeten.
4.
Verzegeling
De volgende onderdelen moeten worden verzegeld:
a)
```

### eu-tachograph-regulation-165-2014 p-3d8d67315d948140dcccb9e4 (context by lk-6a1eae84-117c-4aeb-a773-3d507bf50010, lk-6a1eae84-117c-4aeb-a773-3d507bf50011)

```text
het installatieplaatje, tenzij het zodanig is aangebracht dat het niet kan worden verwijderd zonder de daarop aangebrachte aanduidingen te vernietigen;
b)
de uiteinden van de verbinding tussen het eigenlijke controleapparaat en het voertuig;
c)
de adapter zelf en de aansluiting ervan op het circuit;
d)
het schakelorgaan voor voertuigen met verschillende brugoverbrengingen;
e)
de verbindingen van de adapter en het schakelorgaan met de overige delen van de installatie;
f)
de in deel III, onder a), punt 7.2, genoemde omhulsels;
g)
ieder omhulsel dat toegang verschaft tot de middelen om de constante van het controleapparaat aan de kenmerkende coëfficiënt van het voertuig aan te passen.
In bijzondere gevallen kunnen andere verzegelingen worden geëist bij de goedkeuring van het model van het apparaat en de plaats van deze verzegelingen moet op het goedkeuringscertificaat worden vermeld.
De onder b), c) en e) van de eerste alinea genoemde verzegelingen mogen worden verwijderd:
—
in noodgevallen;
—
voor het plaatsen, afstellen of repareren van een snelheidsbegrenzer of om het even welke andere tot de verkeersveiligheid bijdragende inrichting;
op voorwaarde dat het controleapparaat op betrouwbare en juiste wijze blijft functioneren en door een erkende installateur of werkplaats onmiddellijk na het plaatsen van de snelheidsbegrenzer dan wel om het even welke andere tot de verkeersveiligheid bijdragende inrichting of in andere gevallen binnen zeven dagen opnieuw wordt verzegeld. Iedere verbreking van deze zegels moet schriftelijk worden gemotiveerd; deze motivering dient ter beschikking van het bevoegde gezag te worden gehouden.
```

### eu-tachograph-regulation-165-2014 p-5370006b89063032d3dc151c (context by lk-a1e8f653-4c72-4b9d-9e06-25f3c8ad147b)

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

