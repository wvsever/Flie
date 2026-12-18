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
  "seconds": 13.3,
  "detail": "run by the remote factory executor at 3ce33f540742b1e297bcdb072d7b47d0ec2aed40"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.3,
  "detail": "run by the remote factory executor at 3ce33f540742b1e297bcdb072d7b47d0ec2aed40"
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

## lk-38fc2d97-61ae-4a2d-b176-3e027b4c0006

- inputSha256: `7fd678dd7e90e044e55e0c48a5ea2044b3a5d0e6a6ca5bac867077449154f1b0`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-01ca3867c222a590725e8d6c (context), eu-regulation-2017-1151/p-d7289a14241e41518a45bab6 (cited), eu-regulation-2017-1151/p-22bf4d8e578f353eae712587 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-38fc2d97-61ae-4a2d-b176-3e027b4c0006","kind":"exception","title":"Alternative calibration gas dilution method","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-d7289a14241e41518a45bab6","quote":"Met goedkeuring door de goedkeuringsinstantie zijn alternatieve methoden toegestaan voor het verdunnen van het CO2- en NO-ijkgas en het kwantificeren van de concentratie ervan, bijvoorbeeld dynamisch mengen."}],"actor":{"text":"RDE analyser operator","evidenceIds":["e1"]},"action":{"text":"Alternative dilution and concentration quantification methods for CO2 and NO calibration gas, such as dynamic mixing, are permitted subject to approval authority consent.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE testing and analyser verification, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable equipment and test scope, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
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

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-regulation-2017-1151 p-1768a0de0a98431b46e66c9e (context by lk-38fc2d97-61ae-4a2d-b176-3e027b4c0001, lk-38fc2d97-61ae-4a2d-b176-3e027b4c0002)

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

### eu-regulation-2017-1151 p-01ca3867c222a590725e8d6c (context by lk-38fc2d97-61ae-4a2d-b176-3e027b4c0005, lk-38fc2d97-61ae-4a2d-b176-3e027b4c0006)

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

### eu-regulation-2017-1151 p-d7289a14241e41518a45bab6 (cited by lk-38fc2d97-61ae-4a2d-b176-3e027b4c0006, lk-38fc2d97-61ae-4a2d-b176-3e027b4c0007, lk-38fc2d97-61ae-4a2d-b176-3e027b4c0008)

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

### eu-regulation-2017-1151 p-22bf4d8e578f353eae712587 (cited by lk-38fc2d97-61ae-4a2d-b176-3e027b4c0006, lk-38fc2d97-61ae-4a2d-b176-3e027b4c0007, lk-38fc2d97-61ae-4a2d-b176-3e027b4c0008, lk-38fc2d97-61ae-4a2d-b176-3e027b4c0009)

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

