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
  "seconds": 11.0,
  "detail": "run by the remote factory executor at c6f7fc42a832ff8096e95e82a9a1faf4139b1d11"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.5,
  "detail": "run by the remote factory executor at c6f7fc42a832ff8096e95e82a9a1faf4139b1d11"
 }
]
```

## lk-8b5a471d-6cf2-4e09-a2db-714e9fc30008

- inputSha256: `c27eb36cd222289ce54137da56c405de22fb1722267e1f85ada848be43b2a259`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-162f7435aa26d49ec978acbe (context), eu-regulation-2017-1151/p-8c554936146da07485609c93 (cited), eu-regulation-2017-1151/p-b5cc34b9e3b711f22560ab59 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b5a471d-6cf2-4e09-a2db-714e9fc30008","kind":"obligation","title":"FID calibration without non-methane cutter","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-8c554936146da07485609c93","quote":"Indien een FID wordt gebruikt voor THC-metingen zonder NMC, wordt deze op de normale wijze gekalibreerd met propaan/lucht of propaan/N2."}],"actor":{"text":"RDE THC analyser operator","evidenceIds":["e1"]},"action":{"text":"When using a flame ionisation detector for total hydrocarbon measurements without a non-methane cutter, calibrate normally using propane/air or propane/nitrogen.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE measurement and data-evaluation requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicable equipment and test scope, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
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

## lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000b

- inputSha256: `c74ad5ab6c02af0484a6fa6b9ff0e5b08342f36f81076d93890fa60bac88a092`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-b5cc34b9e3b711f22560ab59 (context), eu-regulation-2017-1151/p-cdc7147672ded02131be51bd (cited), eu-regulation-2017-1151/p-20eca37a657d694a0a3b8983 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000b","kind":"obligation","title":"Use negative instantaneous gaseous emissions when applicable","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-cdc7147672ded02131be51bd","quote":"Indien van toepassing moeten in alle verdere gegevensevaluaties negatieve momentane emissiewaarden worden gebruikt."}],"actor":{"text":"RDE data evaluation operator","evidenceIds":["e1"]},"action":{"text":"Use negative instantaneous emissions values in all subsequent data evaluations where applicable.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE measurement and data-evaluation requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicable equipment and test scope, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000c

- inputSha256: `477b2dcfada01ef9419c70f4603c8268e5a7bc78d40088cc192b31e09872b7dc`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-6348f3e5f0ab93967437d633 (context), eu-regulation-2017-1151/p-6973b495b4c76a2a8a51b3b2 (cited), eu-regulation-2017-1151/p-23344f97db339a9be238e1fb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000c","kind":"obligation","title":"Preserve significant digits in instantaneous particle emissions","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-6973b495b4c76a2a8a51b3b2","quote":"Bij de berekening van de momentane emissies moeten alle significante cijfers van de voorgaande resultaten worden gebruikt."}],"actor":{"text":"RDE particle emission calculation operator","evidenceIds":["e1"]},"action":{"text":"Use all significant digits from preceding results when calculating instantaneous emissions.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE measurement and data-evaluation requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicable equipment and test scope, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000d

- inputSha256: `07e380edf12f23bd035d7829838a4c0963123e4089ad032fb0b5daf549d5c602`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-a65c75f281309557bb3dd4d3 (context), eu-regulation-2017-1151/p-3f496516555d31698927bc3f (cited), eu-regulation-2017-1151/p-07d5cbb764c6d236a2ad40c3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000d","kind":"threshold","title":"Moving-average window calculation starting speed","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-3f496516555d31698927bc3f","quote":"De berekening begint wanneer de grondsnelheid van het voertuig hoger dan of gelijk aan 1 km/h is en omvat perioden waarin wordt gereden, maar geen CO2 wordt uitgestoten en waarin de grondsnelheid van het voertuig hoger dan of gelijk aan 1 km/h is."}],"actor":{"text":"RDE moving-average calculation operator","evidenceIds":["e1"]},"action":{"text":"Start calculation when ground speed reaches at least 1 km/h and include driving intervals with no CO2 emissions when ground speed remains at least 1 km/h.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE measurement and data-evaluation requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicable equipment and test scope, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba03

- inputSha256: `0945a095778c6138767a2f57c403f04c3bf3ed0c82072b585096f1e1710e60f5`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-b32f06a56dc2f1015e39adb6 (context), eu-regulation-2017-1151/p-a282be547202b6cc496da32d (cited), eu-regulation-2017-1151/p-d2707f26376a4ac5a9525ff7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba03","kind":"obligation","title":"Invalidate excessive analyser drift","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-a282be547202b6cc496da32d","quote":"Indien het verschil tussen de controleresultaten vóór en na de test van het nulresponsverloop en het ijkresponsverloop groter is dan toegestaan, zijn alle testresultaten ongeldig en moet de test worden herhaald."}],"actor":{"text":"RDE test procedure","evidenceIds":["e1"]},"action":{"text":"Invalidate all results and repeat the test when pre/post-test zero or span response drift exceeds the permitted range.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval or laboratory procedure, not a routine construction fleet obligation. Verify precise annex, tables, vehicle category, cited instruments, exceptions, transitional measures and authentic publications before applying.","No final applicability or effective period established; not executable. Empty claim arrays are not proof that no conditions or exceptions exist."]}
```

## lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba04

- inputSha256: `0209ee2187d75fac5e946b91a6600c45e0d0d28461af8cb31a0106b4296c1ec6`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-a282be547202b6cc496da32d (context), eu-regulation-2017-1151/p-d2707f26376a4ac5a9525ff7 (cited), eu-regulation-2017-1151/p-74a2b7d17e5f3841e980d960 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba04","kind":"obligation","title":"GNSS altitude correction provenance","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-d2707f26376a4ac5a9525ff7","quote":"Indien de hoogte slechts is gemeten met een GNSS, worden de hoogtegegevens van de GNSS gecontroleerd op consistentie en eventueel gecorrigeerd."},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-d2707f26376a4ac5a9525ff7","quote":"Metingen die meer dan 40 m afwijken van de hoogte die wordt weergegeven op de topografische kaart, worden handmatig gecorrigeerd. De oorspronkelijke en niet-gecorrigeerde gegevens worden bewaard en de gecorrigeerde gegevens worden gemarkeerd."}],"actor":{"text":"RDE procedure using only GNSS altitude","evidenceIds":["e1","e2"]},"action":{"text":"Check GNSS altitude against suitable terrain model or topographic map, correct readings diverging by more than 40 m from the map, retain uncorrected originals and mark corrections.","evidenceIds":["e1","e2"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval or laboratory procedure, not a routine construction fleet obligation. Verify precise annex, tables, vehicle category, cited instruments, exceptions, transitional measures and authentic publications before applying.","No final applicability or effective period established; not executable. Empty claim arrays are not proof that no conditions or exceptions exist."]}
```

## lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba05

- inputSha256: `a35b90185f5ddcc53fa4dd4db9b64c8f3bc2ac42040b5d3d5f885acbb4955539`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-fecc66f6415b6a0d6da11f8e (context), eu-regulation-2017-1151/p-bb3b46568a43e02c23a96f80 (cited), eu-regulation-2017-1151/p-ff291e2501dae38ec6048bca (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba05","kind":"threshold","title":"Accuracy for fuel-flow-derived airflow and exhaust mass flow","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-bb3b46568a43e02c23a96f80","quote":"De nauwkeurigheid moet 0,02 % van de afgelezen waarde bedragen indien gebruikt om het luchtdebiet en het uitlaatgasmassadebiet te berekenen op basis van het brandstofdebiet overeenkomstig punt 7 van aanhangsel 7."}],"actor":{"text":"Measurement parameters used for the Appendix 7 point 7 calculation","evidenceIds":["e1"]},"action":{"text":"Apply the specified 0.02% reading accuracy when used to calculate airflow and exhaust mass flow from fuel flow.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval or laboratory procedure, not a routine construction fleet obligation. Verify precise annex, tables, vehicle category, cited instruments, exceptions, transitional measures and authentic publications before applying.","No final applicability or effective period established; not executable. Empty claim arrays are not proof that no conditions or exceptions exist."]}
```

## lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000b

- inputSha256: `b43a98f9bab478e0aa9fa1a81a4a6dcc3369be858258f9423be30633e14a63c1`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-9e90bed2caff4c7836af3070 (context), eu-regulation-2017-1151/p-5c4221d6f38a98f779221889 (cited), eu-regulation-2017-1151/p-a7206639b90f7b1f654a9710 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000b","kind":"obligation","title":"Time alignment of measured component concentrations","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-5c4221d6f38a98f779221889","quote":"De geregistreerde sporen van concentraties van componenten worden in de tijd gecorrigeerd door een inverse schuifbewerking overeenkomstig de omzettingstijden van de respectieve analysatoren. De omzettingstijd van de analysatoren wordt bepaald overeenkomstig punt 4.4 van aanhangsel 5:"}],"actor":{"text":"RDE emissions calculation procedure","evidenceIds":["e1"]},"action":{"text":"Correct recorded component concentration traces in time through an inverse shift corresponding to the relevant analyser transformation time determined under Appendix 5 point 4.4.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### eu-regulation-2017-1151 p-8c554936146da07485609c93 (cited by lk-8b5a471d-6cf2-4e09-a2db-714e9fc30008, lk-8b5a471d-6cf2-4e09-a2db-714e9fc30009)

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

### eu-regulation-2017-1151 p-b5cc34b9e3b711f22560ab59 (cited by lk-8b5a471d-6cf2-4e09-a2db-714e9fc30008, lk-8b5a471d-6cf2-4e09-a2db-714e9fc30009, lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000a, lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000b)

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

### eu-regulation-2017-1151 p-cdc7147672ded02131be51bd (cited by lk-8b5a471d-6cf2-4e09-a2db-714e9fc30009, lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000a, lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000b)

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

### eu-regulation-2017-1151 p-20eca37a657d694a0a3b8983 (context by lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000a, lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000b)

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

### eu-regulation-2017-1151 p-6348f3e5f0ab93967437d633 (context by lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000c)

```text
1,2883
0,001594
0,000970
0,000481
0,001524
0,001109
0,000555
Ethanol (E85)
1,2797
0,001604
0,000977
0,000730
0,001534
0,001116
0,000559
(1)
afhankelijk van de brandstof
(2)
met λ = 2, droge lucht, 273 K, 101,3 kPa
(3)
```

### eu-regulation-2017-1151 p-6973b495b4c76a2a8a51b3b2 (cited by lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000c)

```text
nauwkeurigheid van de u-waarden binnen 0,2 % bij een massasamenstelling van: C=66-76 %; H=22-25 %; N=0-12 %
(4)
NMHC op basis van CH2,93 (gebruik de u gas-coëfficiënt van CH4 voor THC)
(5)
nauwkeurigheid van u binnen 0,2 % bij een massasamenstelling van: C3=70-90 %; C4=10-30 %
(6)
ugas is een parameter zonder eenheid; de u gas-waarden omvatten omrekeningen van eenheden om ervoor te zorgen dat de momentane emissies worden weergegeven in de aangegeven fysieke eenheid, te weten g/s
9. BEREKENING VAN DE MOMENTANE DEELTJESAANTALEMISSIES
De momentane deeltjesaantalemissies [deeltjes/s] worden bepaald door het vermenigvuldigen van de momentane concentratie van de verontreinigende stof in kwestie [deeltjes/cm3] met het momentane uitlaatgasmassadebiet [kg/s], beide gecorrigeerd en gealigneerd voor de omzettingstijd en door het delen door de dichtheid [kg/m3] overeenkomstig tabel A7/1. Indien van toepassing, moeten in alle verdere gegevensevaluaties negatieve momentane emissiewaarden worden gebruikt. Bij de berekening van de momentane emissies moeten alle significante cijfers van de voorgaande resultaten worden gebruikt. Daarbij wordt de volgende formule gebruikt:
waarbij
PNi
de deeltjesaantalflux is [deeltjes/s];
cPN,i
de gemeten deeltjesaantalconcentratie [#/m3], genormaliseerd bij 0 °C, is;
qmew,i
het gemeten uitlaatgasmassadebiet is [kg/s];
ρe
de dichtheid van het uitlaatgas [kg/m3] bij 0 °C (zie tabel A7/1) is.
10. GEGEVENSUITWISSELING
Gegevensuitwisseling: De gegevens worden uitgewisseld tussen de meetsystemen en de gegevensevaluatiesoftware door middel van een door de Commissie verstrekt gestandaardiseerd gegevensuitwisselingsdossier6.
```

### eu-regulation-2017-1151 p-23344f97db339a9be238e1fb (context by lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000c)

```text
De voorbewerking van gegevens (bv. de tijdscorrectie overeenkomstig punt 3, de correctie van de voertuigsnelheid overeenkomstig punt 4.7 van aanhangsel 4 of de correctie van het GNSS-signaal voor de voertuigsnelheid overeenkomstig punt 6.5 van aanhangsel 4) wordt verricht met de besturingssoftware van de meetsystemen en wordt voltooid voordat het gegevensuitwisselingsdossier wordt gegenereerd.
Aanhangsel 8
Beoordeling van de geldigheid van de totale rit met de methode met een voortschrijdend gemiddeldenvenster
1. INLEIDING
De methode met een voortschrijdend gemiddeldenvenster wordt gebruikt voor de beoordeling van de dynamische omstandigheden van de totale rit. De test wordt verdeeld in subsecties (vensters) en de daaropvolgende statistische analyse heeft als doel te bepalen of de rit geschikt is voor de RDE-doeleinden. De „normaliteit” van de vensters wordt beoordeeld door de voor de afstand specifieke CO2-emissies te vergelijken met een referentiecurve, die is verkregen uit de overeenkomstig de WLTP-test gemeten CO2-emissies van het voertuig.
2. SYMBOLEN, PARAMETERS EN EENHEDEN
Index (i) verwijst naar de tijdstap
Index (j) verwijst naar het venster
Index (k) verwijst naar de categorie (t = totaal, ls = lage snelheid, ms = gemiddelde snelheid, hs = hoge snelheid) of de karakteristieke CO2-curve
a 1,b 1
-
coëfficiënten van de karakteristieke CO2-curve
a 2,b 2
-
coëfficiënten van de karakteristieke CO2-curve
M CO2
-
CO2-massa, [g]
M CO2j
-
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

### eu-regulation-2017-1151 p-a282be547202b6cc496da32d (cited by lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba03, lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba04)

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

### eu-regulation-2017-1151 p-d2707f26376a4ac5a9525ff7 (cited by lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba03, lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba04)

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

### eu-regulation-2017-1151 p-fecc66f6415b6a0d6da11f8e (context by lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba05)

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

### eu-regulation-2017-1151 p-bb3b46568a43e02c23a96f80 (cited by lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba05)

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

### eu-regulation-2017-1151 p-ff291e2501dae38ec6048bca (context by lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba05)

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

