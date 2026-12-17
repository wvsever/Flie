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
  "detail": "run by the remote factory executor at 39b51a047e99e7ee868ce9ef1e4a9b10374c2ca1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.5,
  "detail": "run by the remote factory executor at 39b51a047e99e7ee868ce9ef1e4a9b10374c2ca1"
 }
]
```

## lk-38fc2d97-61ae-4a2d-b176-3e027b4c0001

- inputSha256: `369dcb2468f4f97dd9377ff157e4e559df07a5463824fc3f0cc0145bc6bf8c17`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-1768a0de0a98431b46e66c9e (context), eu-regulation-2017-1151/p-3981803eabdf3b5b09785786 (cited), eu-regulation-2017-1151/p-2dd2aa44ce5ad36ad33a85de (context)

```json
{"schemaVersion":"1.1.0","id":"lk-38fc2d97-61ae-4a2d-b176-3e027b4c0001","kind":"prohibition","title":"Chemical drying of RDE exhaust samples","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-3981803eabdf3b5b09785786","quote":"Uitlaatgassen mogen op natte of droge basis worden gemeten. Bij gebruik van een gasdroogapparaat moet dit een minimale invloed hebben op de samenstelling van de gemeten gassen. Chemische drogers zijn niet toegestaan."}],"actor":{"text":"RDE analyser operator","evidenceIds":["e1"]},"action":{"text":"Exhaust gases may be measured wet or dry; a gas dryer must minimise effects on measured gas composition and chemical dryers are prohibited.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE testing and analyser verification, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable equipment and test scope, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-38fc2d97-61ae-4a2d-b176-3e027b4c0002

- inputSha256: `19bdc43cd402cd1a14e8cec535c9fe40e4e4c6b3fa986fc1a0aedafc8d01a3ba`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-1768a0de0a98431b46e66c9e (context), eu-regulation-2017-1151/p-3981803eabdf3b5b09785786 (cited), eu-regulation-2017-1151/p-2dd2aa44ce5ad36ad33a85de (context)

```json
{"schemaVersion":"1.1.0","id":"lk-38fc2d97-61ae-4a2d-b176-3e027b4c0002","kind":"deadline","title":"NOx converter efficiency check","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-3981803eabdf3b5b09785786","quote":"Indien een NOX-omzetter wordt toegepast, bijvoorbeeld voor de omzetting van NO2 in NO voor analyse met een chemiluminescentieanalysator, wordt de doelmatigheid ervan getest volgens de voorschriften van punt 5.5 van bijlage B5 bij VN-Reglement nr. 154. De doelmatigheid van de NOX-omzetter moet uiterlijk een maand vóór de emissietest worden gecontroleerd."}],"actor":{"text":"RDE analyser operator using NOx converter","evidenceIds":["e1"]},"action":{"text":"Test converter efficiency under UN Regulation 154 Annex B5 point 5.5 and check efficiency no later than one month before emissions testing.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE testing and analyser verification, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable equipment and test scope, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-38fc2d97-61ae-4a2d-b176-3e027b4c0003

- inputSha256: `80402b63114a3531b6edbeff1ac22db2f5c1b6149db1364ab704d44b51331076`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-3981803eabdf3b5b09785786 (context), eu-regulation-2017-1151/p-2dd2aa44ce5ad36ad33a85de (cited), eu-regulation-2017-1151/p-7927dcdf5838f544cf330259 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-38fc2d97-61ae-4a2d-b176-3e027b4c0003","kind":"obligation","title":"Oxygen interference test zero response repeat","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-2dd2aa44ce5ad36ad33a85de","quote":"de nulrespons wordt opnieuw gecontroleerd. Indien deze meer dan 0,5 % van de volledige schaal is verschoven, worden de stappen i) en ii) herhaald;"}],"actor":{"text":"RDE analyser operator conducting the specified oxygen interference procedure","evidenceIds":["e1"]},"action":{"text":"Repeat steps i and ii if the rechecked zero response has shifted by more than 0.5% of full scale.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE testing and analyser verification, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable equipment and test scope, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-38fc2d97-61ae-4a2d-b176-3e027b4c0004

- inputSha256: `a6a047c2b6aa05932bc6c83c1d95be00eaf7414708c0ece8e422cd4ec262a46b`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-3981803eabdf3b5b09785786 (context), eu-regulation-2017-1151/p-2dd2aa44ce5ad36ad33a85de (cited), eu-regulation-2017-1151/p-7927dcdf5838f544cf330259 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-38fc2d97-61ae-4a2d-b176-3e027b4c0004","kind":"obligation","title":"Oxygen interference test repeat threshold","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-2dd2aa44ce5ad36ad33a85de","quote":"de nulrespons wordt opnieuw gecontroleerd. Indien deze meer dan ± 1 % van de volledige schaal is veranderd, wordt de test herhaald;"}],"actor":{"text":"RDE analyser operator conducting the specified oxygen interference procedure","evidenceIds":["e1"]},"action":{"text":"Repeat the test if the rechecked zero response has changed beyond the specified plus or minus 1% of full scale limit.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE testing and analyser verification, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable equipment and test scope, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-38fc2d97-61ae-4a2d-b176-3e027b4c0005

- inputSha256: `43db9e236d3881c9bd93e038b342d6459c145484c83357c2c074fb317d140d71`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-2dd2aa44ce5ad36ad33a85de (context), eu-regulation-2017-1151/p-7927dcdf5838f544cf330259 (cited), eu-regulation-2017-1151/p-01ca3867c222a590725e8d6c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-38fc2d97-61ae-4a2d-b176-3e027b4c0005","kind":"obligation","title":"Repeat oxygen interference check after readjustment","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-7927dcdf5838f544cf330259","quote":"bij elke nieuwe afstelling moet de zuurstofinterferentiecontrole worden herhaald."}],"actor":{"text":"RDE analyser operator conducting oxygen interference checks","evidenceIds":["e1"]},"action":{"text":"Repeat the oxygen interference check after each new adjustment.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE testing and analyser verification, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable equipment and test scope, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-38fc2d97-61ae-4a2d-b176-3e027b4c0007

- inputSha256: `5e0d0c187a039d7d9902aa6397ec20191b8f32c1ebd0a556cd5688f99202f377`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-d7289a14241e41518a45bab6 (context), eu-regulation-2017-1151/p-22bf4d8e578f353eae712587 (cited), eu-regulation-2017-1151/p-e46574446a7f172b37a4fbf5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-38fc2d97-61ae-4a2d-b176-3e027b4c0007","kind":"threshold","title":"Combined carbon dioxide and water quenching limit","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-22bf4d8e578f353eae712587","quote":"De gecombineerde CO2- en waterdemping mag niet meer dan 2 % van de volledige schaal bedragen."}],"actor":{"text":"CLD/HCLD analyser test operator","evidenceIds":["e1"]},"action":{"text":"Keep combined CO2 and water quenching at or below 2% of full scale.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE testing and analyser verification, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable equipment and test scope, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-38fc2d97-61ae-4a2d-b176-3e027b4c0008

- inputSha256: `c64e125a337512ec097d0fd1d82ea7763d8906a6e72210701ae762d1ee3e5edb`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-d7289a14241e41518a45bab6 (context), eu-regulation-2017-1151/p-22bf4d8e578f353eae712587 (cited), eu-regulation-2017-1151/p-e46574446a7f172b37a4fbf5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-38fc2d97-61ae-4a2d-b176-3e027b4c0008","kind":"obligation","title":"Analyser and chiller setup for quenching test","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-22bf4d8e578f353eae712587","quote":"De analysator en de chiller moeten worden opgesteld overeenkomstig de gebruiksaanwijzingen van de fabrikant; aanpassingen moeten worden aangebracht om de prestaties van de analysator en de chiller te optimaliseren."}],"actor":{"text":"NDUV analyser manufacturer or test operator","evidenceIds":["e1"]},"action":{"text":"Set up analyser and chiller according to manufacturer instructions and adjust to optimise both devices' performance.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE testing and analyser verification, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable equipment and test scope, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-38fc2d97-61ae-4a2d-b176-3e027b4c0009

- inputSha256: `98b298de1137475f210ff7e21764e57b23dc08e9a13aa15630ffcfc092622c3a`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-22bf4d8e578f353eae712587 (context), eu-regulation-2017-1151/p-e46574446a7f172b37a4fbf5 (cited), eu-regulation-2017-1151/p-7fd06f37d0c512a2598be551 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-38fc2d97-61ae-4a2d-b176-3e027b4c0009","kind":"obligation","title":"NO2 calibration gas selection","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-e46574446a7f172b37a4fbf5","quote":"Er moet een NO2-kalibratiegas worden geselecteerd dat zo veel mogelijk overeenkomt met de maximale tijdens de emissietests te verwachten NO2-concentratie."}],"actor":{"text":"RDE analyser test operator performing the specified verification","evidenceIds":["e1"]},"action":{"text":"Choose NO2 calibration gas approximating as closely as possible the maximum NO2 concentration expected during emissions testing.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE testing and analyser verification, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable equipment and test scope, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-38fc2d97-61ae-4a2d-b176-3e027b4c000a

- inputSha256: `aec397d52d328b2db1ae370a0bc6c6549ed6770d34564d6646da4047217fc4ce`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-e46574446a7f172b37a4fbf5 (context), eu-regulation-2017-1151/p-7fd06f37d0c512a2598be551 (cited), eu-regulation-2017-1151/p-ad4d0d636350d943696a64fd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-38fc2d97-61ae-4a2d-b176-3e027b4c000a","kind":"obligation","title":"Response time test settings and gas switching","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-7fd06f37d0c512a2598be551","quote":"Voor de controle van de responstijd moeten de instellingen van het analysesysteem precies dezelfde zijn als tijdens de test (d.w.z. druk, debiet, filterinstellingen in de analysatoren en alle overige parameters die de responstijd beïnvloeden). De responstijd wordt bepaald met de gasomschakeling direct aan de inlaat van de bemonsteringssonde. De gasomschakeling moet binnen 0,1 seconde plaatsvinden. De voor de test gebruikte gassen moeten een concentratiewijziging van ten minste 60 % van de volledige schaaluitslag (FS) veroorzaken."}],"actor":{"text":"RDE analyser response time test operator","evidenceIds":["e1"]},"action":{"text":"Use the same analysis system settings as during testing; perform gas switching directly at the sampling probe inlet within 0.1 seconds and use gases causing at least 60% full-scale concentration change.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE testing and analyser verification, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable equipment and test scope, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0009

- inputSha256: `3137f6d95880144bdc3dd4e75d7544b06d997c7abfe5b51b4f5d160845055467`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-3a1798405243001e563838ed (context), eu-regulation-2017-1151/p-75220963131c53002bbdbe12 (cited), eu-regulation-2017-1151/p-1768a0de0a98431b46e66c9e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0009","kind":"obligation","title":"Alternative analyser equivalence evidence","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-75220963131c53002bbdbe12","quote":"een bewijs van de gelijkwaardigheid met de respectieve standaardanalysatoren bedoeld in punt 4.1.1 tijdens ten minste drie tests op de weg die voldoen aan de voorschriften van dit aanhangsel;"}],"actor":{"text":"Alternative analyser manufacturer","evidenceIds":["e1"]},"action":{"text":"Provide evidence of equivalence to the respective standard analysers in at least three compliant on-road tests.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-8b5a471d-6cf2-4e09-a2db-714e9fc30008

- inputSha256: `c27eb36cd222289ce54137da56c405de22fb1722267e1f85ada848be43b2a259`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-162f7435aa26d49ec978acbe (context), eu-regulation-2017-1151/p-8c554936146da07485609c93 (cited), eu-regulation-2017-1151/p-b5cc34b9e3b711f22560ab59 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b5a471d-6cf2-4e09-a2db-714e9fc30008","kind":"obligation","title":"FID calibration without non-methane cutter","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-8c554936146da07485609c93","quote":"Indien een FID wordt gebruikt voor THC-metingen zonder NMC, wordt deze op de normale wijze gekalibreerd met propaan/lucht of propaan/N2."}],"actor":{"text":"RDE THC analyser operator","evidenceIds":["e1"]},"action":{"text":"When using a flame ionisation detector for total hydrocarbon measurements without a non-methane cutter, calibrate normally using propane/air or propane/nitrogen.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE measurement and data-evaluation requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicable equipment and test scope, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba03

- inputSha256: `0945a095778c6138767a2f57c403f04c3bf3ed0c82072b585096f1e1710e60f5`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-b32f06a56dc2f1015e39adb6 (context), eu-regulation-2017-1151/p-a282be547202b6cc496da32d (cited), eu-regulation-2017-1151/p-d2707f26376a4ac5a9525ff7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba03","kind":"obligation","title":"Invalidate excessive analyser drift","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-a282be547202b6cc496da32d","quote":"Indien het verschil tussen de controleresultaten vóór en na de test van het nulresponsverloop en het ijkresponsverloop groter is dan toegestaan, zijn alle testresultaten ongeldig en moet de test worden herhaald."}],"actor":{"text":"RDE test procedure","evidenceIds":["e1"]},"action":{"text":"Invalidate all results and repeat the test when pre/post-test zero or span response drift exceeds the permitted range.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval or laboratory procedure, not a routine construction fleet obligation. Verify precise annex, tables, vehicle category, cited instruments, exceptions, transitional measures and authentic publications before applying.","No final applicability or effective period established; not executable. Empty claim arrays are not proof that no conditions or exceptions exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-regulation-2017-1151 p-1768a0de0a98431b46e66c9e (context by lk-38fc2d97-61ae-4a2d-b176-3e027b4c0001, lk-38fc2d97-61ae-4a2d-b176-3e027b4c0002, lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0009)

```text
Het ijkresponsverloop — gedefinieerd als de gemiddelde respons op een ijkgas gedurende een periode van ten minste 30 seconden — moet voldoen aan de specificaties in tabel A5/2.
Tabel A5/2
Toelaatbaar verloop van de nul- en de ijkrespons van de analysatoren voor het meten van gasvormige componenten onder laboratoriumomstandigheden
Verontreinigende stof
Absoluut nulresponsverloop
Absoluut ijkresponsverloop
CO2
≤ 1000 ppm gedurende 4 uur
≤ 2 % van de afgelezen waarde of ≤ 1000 ppm gedurende 4 uur, waarbij de grootste waarde van toepassing is
CO
≤ 50 ppm gedurende 4 uur
≤ 2 % van de afgelezen waarde of ≤ 50 ppm gedurende 4 uur, waarbij de grootste waarde van toepassing is
PN
5 000 deeltjes per kubieke centimeter gedurende 4 uur
volgens de specificaties van de fabrikant.
NOX
≤ 3 ppm gedurende 4 uur
≤ 2 % van de afgelezen waarde of 3 ppm gedurende 4 uur, waarbij de grootste waarde van toepassing is
CH4
≤ 10 ppm C1
```

### eu-regulation-2017-1151 p-3981803eabdf3b5b09785786 (cited by lk-38fc2d97-61ae-4a2d-b176-3e027b4c0001, lk-38fc2d97-61ae-4a2d-b176-3e027b4c0002, lk-38fc2d97-61ae-4a2d-b176-3e027b4c0003, lk-38fc2d97-61ae-4a2d-b176-3e027b4c0004)

```text
≤ 2 % van de afgelezen waarde of ≤ 10 ppm C1 gedurende 4 uur, waarbij de grootste waarde van toepassing is
THC
≤ 10 ppm C1
≤ 2 % van de afgelezen waarde of ≤ 10 ppm C1 gedurende 4 uur, waarbij de grootste waarde van toepassing is
4.2.7. Stijgtijd
De stijgtijd, gedefinieerd als de tijd tussen de 10 %- en de 90 %-respons van de eindwaarde (t 10 – t 90; zie punt 4.4), mag niet meer dan 3 seconden bedragen.
4.2.8. Gasdroging
Uitlaatgassen mogen op natte of droge basis worden gemeten. Bij gebruik van een gasdroogapparaat moet dit een minimale invloed hebben op de samenstelling van de gemeten gassen. Chemische drogers zijn niet toegestaan.
4.3. Aanvullende voorschriften
4.3.1. Algemeen
De bepalingen in de punten 4.3.2 tot en met 4.3.5 stellen aanvullende voorschriften voor specifieke typen analysatoren vast en zijn alleen van toepassing op gevallen waarin de analysator in kwestie wordt gebruikt voor RDE-emissiemetingen.
4.3.2. Doelmatigheidstest voor NOX-omzetters
Indien een NOX-omzetter wordt toegepast, bijvoorbeeld voor de omzetting van NO2 in NO voor analyse met een chemiluminescentieanalysator, wordt de doelmatigheid ervan getest volgens de voorschriften van punt 5.5 van bijlage B5 bij VN-Reglement nr. 154. De doelmatigheid van de NOX-omzetter moet uiterlijk een maand vóór de emissietest worden gecontroleerd.
4.3.3. Bijstelling van de vlamionisatiedetector (FID)
a)
Optimalisering van de detectorrespons
Indien koolwaterstoffen worden gemeten, wordt de FID afgesteld volgens de instructies van de fabrikant van het toestel. Er wordt een ijkgas van propaan-in-lucht of propaan-in-stikstof gebruikt voor de optimalisering van de respons in het meest gebruikte werkingsgebied.
b)
Responsfactoren voor koolwaterstof
Indien koolwaterstoffen worden gemeten, wordt de koolwaterstofresponsfactor van de FID gecontroleerd overeenkomstig de bepalingen van punt 5.4.3 van bijlage B5 bij VN-Reglement nr. 154, waarbij respectievelijk propaan-in-lucht of propaan-in-stikstof als ijkgas en gezuiverde synthetische lucht of stikstof als nulgas worden gebruikt.
```

### eu-regulation-2017-1151 p-2dd2aa44ce5ad36ad33a85de (cited by lk-38fc2d97-61ae-4a2d-b176-3e027b4c0001, lk-38fc2d97-61ae-4a2d-b176-3e027b4c0002, lk-38fc2d97-61ae-4a2d-b176-3e027b4c0003, lk-38fc2d97-61ae-4a2d-b176-3e027b4c0004, lk-38fc2d97-61ae-4a2d-b176-3e027b4c0005)

```text
c)
Zuurstofinterferentiecontrole
De zuurstofinterferentie moet worden gecontroleerd wanneer een FID in gebruik wordt genomen en na groot onderhoud. Het meetbereik wordt zodanig gekozen dat de gassen voor zuurstofinterferentiecontrole in de bovenste 50 % vallen. De test wordt uitgevoerd met de voorgeschreven oventemperatuur. De specificaties van de gassen voor zuurstofinterferentiecontrole zijn opgenomen in punt 5.3.
De volgende procedure is van toepassing:
i)
de analysator wordt op nul gezet;
ii)
de analysator wordt geijkt met een mengsel met 0 % zuurstof voor elektrische-ontstekingsmotoren en 21 % zuurstof voor compressieontstekingsmotoren;
iii)
de nulrespons wordt opnieuw gecontroleerd. Indien deze meer dan 0,5 % van de volledige schaal is verschoven, worden de stappen i) en ii) herhaald;
iv)
de gassen voor zuurstofinterferentiecontrole (5 % en 10 %) worden in de analysator gevoerd;
v)
de nulrespons wordt opnieuw gecontroleerd. Indien deze meer dan ± 1 % van de volledige schaal is veranderd, wordt de test herhaald;
vi)
de zuurstofinterferentie E O2 [%] wordt berekend voor elk gas voor zuurstofinterferentiecontrole in stap iv) met de volgende formule:
Daarbij is de respons van de analysator:
waarbij
c ref,b
de referentieconcentratie van HC in stap ii) is [ppmC1];
```

### eu-regulation-2017-1151 p-7927dcdf5838f544cf330259 (cited by lk-38fc2d97-61ae-4a2d-b176-3e027b4c0003, lk-38fc2d97-61ae-4a2d-b176-3e027b4c0004, lk-38fc2d97-61ae-4a2d-b176-3e027b4c0005)

```text
c ref,d
de referentieconcentratie van HC in stap iv) is [ppmC1];
c FS,b
de concentratie van HC op de volledige schaal in stap ii) is [ppmC1];
c FS,d
de concentratie van HC op de volledige schaal in stap iv) is [ppmC1];
c m,b
de gemeten concentratie van HC in stap ii) is [ppmC1];
c m,d
de gemeten concentratie van HC in stap iv) is [ppmC1];
vii)
de interferentie door zuurstof E O2 moet bij alle vereiste gassen voor zuurstofinterferentiecontrole minder bedragen dan ± 1,5 %;
viii)
indien de zuurstofinterferentie E O2 meer dan ± 1,5 % bedraagt, mogen corrigerende maatregelen worden genomen door stapsgewijs het luchtdebiet onder en boven de specificaties van de fabrikant, het brandstofdebiet en het monsterdebiet bij te stellen;
ix)
bij elke nieuwe afstelling moet de zuurstofinterferentiecontrole worden herhaald.
4.3.4. Omzettingsefficiëntie van de niet-methaancutter (NMC)
Indien koolwaterstoffen worden geanalyseerd, kan een NMC worden gebruikt voor het verwijderen van andere koolwaterstoffen dan methaan uit het gasmonster, namelijk door oxidering van alle koolwaterstoffen behalve methaan. In het ideale geval bedraagt de omzetting voor methaan 0 % en bedraagt zij voor de andere, door ethaan vertegenwoordigde koolwaterstoffen 100 %. Voor de nauwkeurige meting van de NMHC worden beide rendementen bepaald en gebruikt voor de berekening van de NMHC-emissies (zie punt 6.2 van bijlage 7). Het is niet nodig om de methaanomzettingsefficiëntie te bepalen in het geval dat de NMC-FID wordt gekalibreerd volgens methode b) in punt 6.2 van aanhangsel 7, door het methaan/lucht-kalibratiegas door de NMC te voeren.
a)
Methaanomzettingsefficiëntie
```

### eu-regulation-2017-1151 p-01ca3867c222a590725e8d6c (context by lk-38fc2d97-61ae-4a2d-b176-3e027b4c0005)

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

### eu-regulation-2017-1151 p-d7289a14241e41518a45bab6 (context by lk-38fc2d97-61ae-4a2d-b176-3e027b4c0007, lk-38fc2d97-61ae-4a2d-b176-3e027b4c0008)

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

### eu-regulation-2017-1151 p-22bf4d8e578f353eae712587 (cited by lk-38fc2d97-61ae-4a2d-b176-3e027b4c0007, lk-38fc2d97-61ae-4a2d-b176-3e027b4c0008, lk-38fc2d97-61ae-4a2d-b176-3e027b4c0009)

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

### eu-regulation-2017-1151 p-e46574446a7f172b37a4fbf5 (cited by lk-38fc2d97-61ae-4a2d-b176-3e027b4c0007, lk-38fc2d97-61ae-4a2d-b176-3e027b4c0008, lk-38fc2d97-61ae-4a2d-b176-3e027b4c0009, lk-38fc2d97-61ae-4a2d-b176-3e027b4c000a)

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

### eu-regulation-2017-1151 p-7fd06f37d0c512a2598be551 (cited by lk-38fc2d97-61ae-4a2d-b176-3e027b4c0009, lk-38fc2d97-61ae-4a2d-b176-3e027b4c000a)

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

### eu-regulation-2017-1151 p-ad4d0d636350d943696a64fd (context by lk-38fc2d97-61ae-4a2d-b176-3e027b4c000a)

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

### eu-regulation-2017-1151 p-3a1798405243001e563838ed (context by lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0009)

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

### eu-regulation-2017-1151 p-75220963131c53002bbdbe12 (cited by lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0009)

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

### eu-regulation-2017-1151 p-162f7435aa26d49ec978acbe (context by lk-8b5a471d-6cf2-4e09-a2db-714e9fc30008)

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

### eu-regulation-2017-1151 p-8c554936146da07485609c93 (cited by lk-8b5a471d-6cf2-4e09-a2db-714e9fc30008)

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

### eu-regulation-2017-1151 p-b5cc34b9e3b711f22560ab59 (context by lk-8b5a471d-6cf2-4e09-a2db-714e9fc30008)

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

### eu-regulation-2017-1151 p-b32f06a56dc2f1015e39adb6 (context by lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba03)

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

### eu-regulation-2017-1151 p-a282be547202b6cc496da32d (cited by lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba03)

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

### eu-regulation-2017-1151 p-d2707f26376a4ac5a9525ff7 (context by lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba03)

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

