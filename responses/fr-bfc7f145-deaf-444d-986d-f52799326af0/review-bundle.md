# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written. Digest-bearing claims and limitations remain intact and may contain prior reviewer commentary; never attest blindness after seeing such conclusions.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 13.2,
  "detail": "run by the remote factory executor at bd9c6cbda859ee4ecb764148af068e4b39305cd0"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.5,
  "detail": "run by the remote factory executor at bd9c6cbda859ee4ecb764148af068e4b39305cd0"
 }
]
```

## lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3

- inputSha256: `3d34c20e4555e9e5675587a16a53860bc74844a4a42c861e74a00ab21dca3ad0`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-7eb5932ddcbf0dae8a0629f9 (context), eu-machinery-directive-2006-42/p-34ccaa1c6d3a6e580c6718e7 (cited), eu-machinery-directive-2006-42/p-e3a40ed350dc690956c1f770 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3","kind":"obligation","title":"Directive: pesticide machinery application rate adjustment","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-34ccaa1c6d3a6e580c6718e7","quote":"De machines moeten uitgerust zijn met een voorziening waarmee de dosering gemakkelijk, precies en betrouwbaar kan worden ingesteld."}],"actor":{"text":"Manufacturer of pesticide application machinery.","evidenceIds":["e1"]},"action":{"text":"Equip machinery with a device for easy, precise and reliable adjustment of the dose.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role and applicable version; empty exceptions does not establish that none exist.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule."]}
```

## lk-d847f682-d00d-4c44-849b-4b89ef732c61

- inputSha256: `5d05963a2c04b589044aba89b2b3ad8c563c60c8c4861fac66aacda4e1d3c674`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-30cec0516e9f0e7000be71c8 (context), eu-machinery-directive-2006-42/p-b22e0002183a0e61222d75ab (cited), eu-machinery-directive-2006-42/p-5ce1c2c4c0402e201ec1f653 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d847f682-d00d-4c44-849b-4b89ef732c61","kind":"obligation","title":"Fixed landing machinery: stationary carrier during access","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b22e0002183a0e61222d75ab","quote":"Wanneer personen toegang tot de drager hebben, moet de machine zodanig ontworpen en gebouwd zijn dat de drager stationair blijft gedurende de tijd dat personen toegang tot de drager hebben, in het bijzonder tijdens het laden en lossen."}],"actor":{"text":"Manufacturer designing fixed-landing machinery.","evidenceIds":["e1"]},"action":{"text":"Design the machinery so that its carrier stays stationary while people have access, particularly during loading and unloading.","evidenceIds":["e1"]},"conditions":[{"text":"People have access to the carrier.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from selected archived passages of P1-006; not exhaustive. Empty exceptions does not establish that none exist. Verify surrounding provisions, scope, role, applicable version and Belgian implementation before use.","Directive product/design or conformity obligations; do not infer a general employer inspection obligation. Check the transition to Regulation (EU) 2023/1230, generally applicable 20 January 2027, and transitional provisions."]}
```

## lk-e095b416-c2d8-41cd-a41e-40f393291799

- inputSha256: `e3272ece1c2db6b7c1fa43fe9d3e4b564419ff4ddd51ac9a88102b0373da0071`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-cbc1b5ad6526b973ee4cc019 (context), eu-machinery-directive-2006-42/p-165a0960e5787b5dfc9dbb52 (cited), eu-machinery-directive-2006-42/p-d072b41dd7eb81ac3a8e47cf (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e095b416-c2d8-41cd-a41e-40f393291799","kind":"deadline","title":"Directive: technical file availability","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-165a0960e5787b5dfc9dbb52","quote":"Het in punt 1 bedoelde technische dossier moet ten minste tot tien jaar na de bouwdatum van de machine of, bij serieproductie, van de laatst geproduceerde eenheid daarvan, ter beschikking blijven van de bevoegde autoriteiten van de lidstaten."}],"actor":{"text":"Manufacturer responsible for the Annex VII technical file.","evidenceIds":["e1"]},"action":{"text":"Keep the technical file available to competent Member State authorities for at least ten years after manufacture or, for series production, the last unit produced.","evidenceIds":["e1"]},"timing":[{"text":"At least ten years after manufacture or the last unit produced in a series.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule."]}
```

## lk-e269a1ac-f9cb-4b6c-a821-35b8068c891a

- inputSha256: `924aeb2904f6d4bd8a55d8a24a62b3b869be5675d9a643893c27e47dad584d3b`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-a27051d422b400d1e9eb18f8 (context), eu-machinery-directive-2006-42/p-bffae9e99e94336ffb6b10ff (cited), eu-machinery-directive-2006-42/p-7a4cb4eabc0aa291ee667153 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e269a1ac-f9cb-4b6c-a821-35b8068c891a","kind":"obligation","title":"Directive: safe travel position of projecting equipment","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-bffae9e99e94336ffb6b10ff","quote":"Wanneer een machine voor het uit te voeren werk is uitgerust met inrichtingen die uitsteken buiten haar gabarit (bijvoorbeeld stabilisatoren, giek enz.), moet de bestuurder vóór het verplaatsen van de machine gemakkelijk kunnen nagaan of die inrichtingen in een bepaalde stand zijn die een veilige verplaatsing mogelijk maken."}],"actor":{"text":"Manufacturer of mobile machinery with projecting equipment such as stabilisers or booms.","evidenceIds":["e1"]},"action":{"text":"Enable the driver to easily verify safe positioning before travel.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule."]}
```

## lk-e34af287-c91e-49db-8572-e6e8d1b72bc8

- inputSha256: `fb4964cca802d83c4a3f12da7d70ed20af216facc91323f3f1c4bdd0d89d1436`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-59600590ae86543e3ea22cbb (cited), eu-machinery-directive-2006-42/p-a27051d422b400d1e9eb18f8 (cited), eu-machinery-directive-2006-42/p-bffae9e99e94336ffb6b10ff (context), eu-machinery-directive-2006-42/p-e3a40ed350dc690956c1f770 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e34af287-c91e-49db-8572-e6e8d1b72bc8","kind":"obligation","title":"Directive: return hazardous controls to neutral","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a27051d422b400d1e9eb18f8","quote":"Wanneer de bediening van de bedieningsorganen, met uitzondering van de organen met vaste standen, risico's kan veroorzaken, met name voor gevaarlijke bewegingen, moeten zij in de neutrale stand terugkeren zodra de bediener deze loslaat."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-59600590ae86543e3ea22cbb","quote":"Machines waaraan gevaren in verband met de mobiliteit zijn verbonden, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen"}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Ensure controls that can create risks, particularly dangerous movements, return to neutral upon release, except controls with fixed positions.","evidenceIds":["e1"]},"conditions":[{"text":"Operation of control can create risks.","evidenceIds":["e1"]},{"text":"The provision is in Annex I part 3, which applies to machinery presenting hazards due to mobility.","evidenceIds":["e2"]}],"exceptions":[{"text":"Controls with fixed positions excluded.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with applicable national transposition and transition to Regulation (EU) 2023/1230. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule."]}
```

## lk-e6d123af-b0a2-42de-9a65-c52e7c89d51b

- inputSha256: `10f4acc64b888a6cee04355727a16408d0c9ee6768190ff88907a77d02381b16`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-70d911b07c1b2c4e88260444 (context), eu-machinery-directive-2006-42/p-241683d68744746965522f25 (cited), eu-machinery-directive-2006-42/p-4d4234b5a2521172750695ef (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e6d123af-b0a2-42de-9a65-c52e7c89d51b","kind":"obligation","title":"Directive: EC declaration identifies technical file compiler","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-241683d68744746965522f25","quote":"naam en adres van degene die gemachtigd is het technisch dossier samen te stellen; deze persoon moet in de Gemeenschap gevestigd zijn;"}],"actor":{"text":"Manufacturer preparing EC declaration of conformity","evidenceIds":["e1"]},"action":{"text":"Include name and address of person authorised to compile technical file; that person must be established in the Community.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule."]}
```

## lk-e87132dc-5295-4211-8674-9c2fe451b7af

- inputSha256: `b5d9e35df740be60ca04aa983f4bed35c14dce4c5ccd89f30be878b3f4b3e17d`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-71d07508087de5c8675431d7 (context), eu-machinery-directive-2006-42/p-a8cf2320dd6bf00fd05b0266 (cited), eu-machinery-directive-2006-42/p-8eac84e920379f74701b5735 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e87132dc-5295-4211-8674-9c2fe451b7af","kind":"obligation","title":"Directive: sound emission measurement uncertainty","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a8cf2320dd6bf00fd05b0266","quote":"Indien geluidsemissiewaarden worden vermeld, moeten de onzekerheidsfactoren in verband met deze waarden worden gespecificeerd. De bedrijfsomstandigheden van de machine tijdens de metingen en de voor de metingen gebruikte methoden, moeten worden beschreven."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a8cf2320dd6bf00fd05b0266","quote":"Als specifieke richtlijnen van de Gemeenschap andere voorschriften geven voor het meten van het geluidsdruk- of geluidsvermogenniveau, moeten deze richtlijnen worden toegepast en zijn de desbetreffende bepalingen van dit punt niet van toepassing"}],"actor":{"text":"Manufacturer documenting machine noise emissions.","evidenceIds":["e1"]},"action":{"text":"Specify uncertainty factors when reporting sound emission values; describe operating conditions and measurement methods.","evidenceIds":["e1"]},"exceptions":[{"text":"Where specific Community directives lay down other requirements for measuring sound pressure or sound power levels, those directives apply and the corresponding provisions of this point do not.","evidenceIds":["e2"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role and applicable version; empty exceptions does not establish that none exist.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule."]}
```

## lk-ea8a7c63-ec21-426a-b6e8-90d8f4ea6131

- inputSha256: `629b8ee4747664ac19c313e878c050fe633be0e093c74515f45aa5abc8c91f1d`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-a431b80d0c0a20805d0e8622 (context), eu-machinery-directive-2006-42/p-71d07508087de5c8675431d7 (cited), eu-machinery-directive-2006-42/p-a8cf2320dd6bf00fd05b0266 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ea8a7c63-ec21-426a-b6e8-90d8f4ea6131","kind":"threshold","title":"Machinery instructions: A-weighted sound emission pressure","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-71d07508087de5c8675431d7","quote":"de A-gewogen geluidsemissiedruk op de werkplekken, voorzover deze hoger is dan 70 dB(A); als het niveau lager of gelijk is aan 70 dB(A), dan moet dit worden vermeld,"}],"actor":{"text":"Manufacturer responsible for machinery instructions.","evidenceIds":["e1"]},"action":{"text":"State the workplace A-weighted emission sound pressure when above 70 dB(A), and state when it is at or below that level.","evidenceIds":["e1"]},"quantities":[{"text":"70 dB(A), emission sound pressure at workplaces; not a worker exposure limit.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from selected archived passages of P1-006; not exhaustive. Empty exceptions does not establish that none exist. Verify surrounding provisions, scope, role, applicable version and Belgian implementation before use.","Directive product/design or conformity obligations; do not infer a general employer inspection obligation. Check the transition to Regulation (EU) 2023/1230, generally applicable 20 January 2027, and transitional provisions."]}
```

## lk-ec121e96-ec45-4df8-92c7-aa9e2ca53801

- inputSha256: `807ceefcdc3167e25842dafae45b4582d6dc9ddd7c122dc64176858d8f38a16c`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-8d72dc514ad8421b5ebc8f12 (context), eu-machinery-directive-2006-42/p-755e353b8734af93a09a6378 (cited), eu-machinery-directive-2006-42/p-cbc1b5ad6526b973ee4cc019 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ec121e96-ec45-4df8-92c7-aa9e2ca53801","kind":"obligation","title":"Directive: safe assembly instructions for partly completed machinery","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-755e353b8734af93a09a6378","quote":"De montagehandleiding voor een niet voltooide machine moet een beschrijving bevatten van de voorwaarden waaraan moet worden voldaan om een correcte assemblage met de uiteindelijke machine mogelijk te maken zonder dat de veiligheid en gezondheid in gevaar worden gebracht."}],"actor":{"text":"Manufacturer of partly completed machinery.","evidenceIds":["e1"]},"action":{"text":"Include the conditions for correct assembly into the final machine without compromising health and safety.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule."]}
```

## lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3

- inputSha256: `8cefff7652f8c7a3045e0ea650796f3e6ab1b251926a67ee627765b7b15de05b`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-34ccaa1c6d3a6e580c6718e7 (context), eu-machinery-directive-2006-42/p-e3a40ed350dc690956c1f770 (cited), eu-machinery-directive-2006-42/p-59600590ae86543e3ea22cbb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3","kind":"obligation","title":"Directive: pesticide machinery calibration and maintenance instructions","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-e3a40ed350dc690956c1f770","quote":"specificatie van de kalibratie, het dagelijks onderhoud, de winterse voorbereidingswerkzaamheden en andere controles die nodig zijn om de correcte werking van de machine te garanderen;"}],"actor":{"text":"Manufacturer of pesticide application machinery","evidenceIds":["e1"]},"action":{"text":"Specify calibration, daily maintenance, winter preparation and other checks necessary for correct operation in the instructions.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-directive-2006-42 p-7eb5932ddcbf0dae8a0629f9 (context by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3)

```text
a)
de machine moet zodanig zijn ontworpen, gebouwd of uitgerust dat het te bewerken stuk veilig kan worden geplaatst en geleid; indien het werkstuk met de hand op een werkbank wordt gehouden, moet deze gedurende de bewerking voldoende stabiliteit voor het werkstuk bieden en mag zij de verplaatsing van het werkstuk niet hinderen;
b)
indien de machine gebruikt zou kunnen worden in omstandigheden waarin het gevaar van uitgeworpen werkstukken of delen daarvan bestaat, moet zij zodanig zijn ontworpen, gebouwd of uitgerust dat het uitwerpen wordt voorkomen of, indien dit niet mogelijk is, dat het uitgeworpen materiaal geen gevaar voor de bediener en/of de blootgestelde personen oplevert;
c)
de machine moet zijn uitgerust met automatische remmen die het werktuig binnen voldoende korte tijd tot stilstand brengen, wanneer gevaar voor contact met het werktuig bestaat terwijl dit vertraagt;
d)
wanneer het werktuig deel uitmaakt van een niet geheel automatische machine, moet deze zodanig zijn ontworpen en gebouwd dat het risico van ongewilde verwondingen wordt voorkomen of verminderd.
▼M2
2.4. MACHINES VOOR DE TOEPASSING VAN PESTICIDEN
2.4.1. Definitie
„Machines voor de toepassing van pesticiden”: machines die specifiek bedoeld zijn voor de toepassing van gewasbeschermingsmiddelen in de zin van artikel 2, lid 1, van Verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen ( 10 ).
2.4.2. Algemeen
De fabrikant van machines voor de toepassing van pesticiden of diens gemachtigde garandeert dat er een beoordeling wordt uitgevoerd van de risico’s van onopzettelijke blootstelling van het milieu aan pesticiden, in overeenstemming met de risicobeoordelings- en risicobeperkingsprocedure waarnaar wordt verwezen in punt 1 van de algemene beginselen.
Bij het ontwerp en de bouw van machines voor de toepassing van pesticiden moet rekening worden gehouden met de resultaten van de in de eerste alinea bedoelde risicobeoordeling, zodat de machines kunnen worden bediend, afgesteld en onderhouden zonder dat het milieu onopzettelijk wordt blootgesteld aan pesticiden.
Lekken moeten te allen tijde worden voorkomen.
2.4.3. Controles en monitoring
Het moet mogelijk zijn de toepassing van pesticiden vanaf de bedieningsplaats op een gemakkelijke en nauwkeurige manier te controleren, te monitoren en onmiddellijk stop te zetten.
2.4.4. Vullen en leegmaken
De machines moeten zodanig ontworpen en gebouwd zijn dat het nauwkeurig vullen met de noodzakelijke hoeveelheid pesticiden wordt vergemakkelijkt en gemakkelijk en volledig leegmaken is gewaarborgd, terwijl morsen van pesticide en verontreiniging van de waterbron tijdens deze handelingen worden voorkomen.
```

### eu-machinery-directive-2006-42 p-34ccaa1c6d3a6e580c6718e7 (cited by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
2.4.5. Toepassing van pesticiden
2.4.5.1. Dosering
De machines moeten uitgerust zijn met een voorziening waarmee de dosering gemakkelijk, precies en betrouwbaar kan worden ingesteld.
2.4.5.2. Verspreiding, afzetting en drift van pesticiden
De machines moeten zodanig ontworpen en gebouwd zijn dat de pesticiden worden verspreid over de doelgebieden, zodat verliezen op andere gebieden tot een minimum worden beperkt en drift van pesticiden in het milieu voorkomen wordt. In voorkomend geval moet worden gezorgd voor een gelijkmatige verspreiding en homogene afzetting.
2.4.5.3. Tests
Om na te gaan of de relevante onderdelen van de machines beantwoorden aan de in de punten 2.4.5.1 en 2.4.5.2 vermelde vereisten, moet de fabrikant of diens gemachtigde voor elk betrokken type machine passende tests uitvoeren of laten uitvoeren.
2.4.5.4. Verliezen tijdens stilstand
De machines moeten zodanig zijn ontworpen en gebouwd dat verlies van pesticide bij uitgeschakelde spuitfunctie wordt voorkomen.
2.4.6. Onderhoud
2.4.6.1. Schoonmaken
De machines moeten zodanig zijn ontworpen en gebouwd dat zij eenvoudig en grondig kunnen worden schoongemaakt zonder het milieu te verontreinigen.
2.4.6.2. Onderhoudsbeurten
De machines moeten zodanig zijn ontworpen en gebouwd dat de vervanging van versleten onderdelen wordt vergemakkelijkt, zonder het milieu te verontreinigen.
2.4.7. Controles
De nodige meetinstrumenten moeten op eenvoudige wijze op de machines kunnen worden bevestigd om de goede werking van de machine te kunnen controleren.
2.4.8. Markering van spuitdoppen, zeven en filters
Spuitdoppen, zeven en filters moeten gemarkeerd worden zodat het type en de maat ervan duidelijk kunnen worden vastgesteld.
2.4.9. Aanduiding van gebruikt pesticide
In voorkomend geval moeten de machines uitgerust zijn met een specifieke plaats waar de bediener de naam van het pesticide dat op dat moment in de machine zit, kan bevestigen.
```

### eu-machinery-directive-2006-42 p-e3a40ed350dc690956c1f770 (cited by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3, lk-e34af287-c91e-49db-8572-e6e8d1b72bc8, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
2.4.10. Gebruiksaanwijzing
De gebruiksaanwijzing moet de volgende informatie verschaffen:
a)
voorzorgsmaatregelen die bij het mengen, laden, toedienen, leegmaken, schoonmaken en bij onderhouds- en transportwerkzaamheden moeten worden genomen om verontreiniging van het milieu te voorkomen;
b)
gedetailleerde gebruiksomstandigheden voor de verschillende beoogde gebruiksomgevingen, met inbegrip van de daarmee gepaard gaande voorbereiding en vereiste instelling om ervoor te zorgen dat het pesticide wordt afgezet op doelgebieden, verliezen op andere gebieden tot een minimum worden beperkt en drift van pesticiden in het milieu voorkomen wordt, en, in voorkomend geval, om een gelijkmatige verspreiding, en homogene afzetting van het pesticide te verzekeren;
c)
de verschillende typen en maten van spuitdoppen, zeven en filters die met de machines kunnen worden gebruikt;
d)
de frequentie van de controles en de criteria en methode voor de vervanging van onderdelen die aan slijtage onderhevig zijn waardoor de correcte werking van de machine wordt beïnvloed, zoals spuitdoppen, zeven en filters;
e)
specificatie van de kalibratie, het dagelijks onderhoud, de winterse voorbereidingswerkzaamheden en andere controles die nodig zijn om de correcte werking van de machine te garanderen;
f)
typen pesticiden die aanleiding kunnen geven tot een verkeerde werking van de machine;
g)
een vermelding dat de bediener op de in punt 2.4.9 vermelde specifieke plaats de naam van het pesticide dat op dat moment in de machine zit, moet aanbrengen;
h)
de aansluiting en het gebruik van speciale apparatuur of toebehoren en de noodzakelijke voorzorgsmaatregelen die moeten worden getroffen;
i)
een vermelding dat de machine onderworpen kan zijn aan nationale eisen betreffende regelmatige controle door daarmee belaste instanties, zoals vastgelegd in Richtlijn 2009/128/EG van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van een kader voor communautaire actie ter verwezenlijking van een duurzaam gebruik van pesticiden ( 11 );
```

### eu-machinery-directive-2006-42 p-30cec0516e9f0e7000be71c8 (context by lk-d847f682-d00d-4c44-849b-4b89ef732c61)

```text
de gebruikscoëfficiënt van kabels of stroppen van textielvezel hangt af van het materiaal, de wijze van vervaardiging, de afmetingen en het gebruik. De coëfficiënt moet zodanig worden gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 7, op voorwaarde dat de gebruikte materialen van een zeer goede, gecontroleerde kwaliteit zijn en dat de wijze van vervaardiging geschikt is voor de beoogde gebruiksomstandigheden. Indien dit niet het geval is, wordt de coëfficiënt in de regel op een hogere waarde vastgelegd om een gelijkwaardig veiligheidsniveau te bieden. Kabels of stroppen van textielvezel mogen geen knopen, splitsen of verbindingen hebben, behalve aan het uiteinde van de strop of aan de verbinding van een gesloten strop/lus;
d)
de gebruikscoëfficiënt van alle metalen componenten van een strop, of de in combinatie met een strop gebruikte metalen delen, wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 4;
e)
de maximale werklast van een meerwegstrop wordt berekend op basis van de gebruikscoëfficiënt van de zwakste draad, het aantal draden en een verminderingsfactor die afhangt van de wijze waarop de last wordt aangeslagen;
f)
om te controleren of de adequate gebruikscoëfficiënt wordt bereikt, moet de fabrikant of diens gemachtigde voor elk van de onder a), b), c) en d) genoemde typen onderdelen de passende proeven verrichten of laten verrichten.
4.1.2.6. Beheersing van de bewegingen
De inrichtingen voor het beheersen van de bewegingen moeten zodanig werken dat de machine waarop zij zijn aangebracht veilig blijft.
a)
De machine moet zodanig zijn ontworpen, gebouwd of uitgerust met inrichtingen dat de amplitude van de bewegingen van haar componenten binnen de daarvoor vastgestelde grenzen blijft. Een waarschuwingssignaal moet in voorkomend geval aankondigen dat die inrichtingen in werking treden.
b)
Wanneer verscheidene vaste of op rails voortbewogen machines tegelijkertijd bewegingen kunnen uitvoeren waarbij kans op botsingen bestaat, moeten deze machines zodanig zijn ontworpen en gebouwd dat zij kunnen worden uitgerust met systemen waarmee dit risico kan worden vermeden.
c)
De machine moet zo zijn ontworpen en gebouwd dat de lasten niet op gevaarlijke wijze uit hun baan of onverwachts in een vrije val kunnen geraken wanneer de krachtbron geheel of gedeeltelijk uitvalt of zelfs wanneer de bediener ophoudt de machine te bedienen.
d)
Het mag onder normale bedrijfsomstandigheden niet mogelijk zijn de last uitsluitend met gebruikmaking van de frictierem te laten zakken, behalve bij machines waarvan de functie een dergelijke toepassing vereist.
e)
De grijporganen moeten zo zijn ontworpen en geconstrueerd dat een ongewild vallen van de last wordt vermeden.
4.1.2.7. Bewegingen bij de behandeling van lasten
```

### eu-machinery-directive-2006-42 p-b22e0002183a0e61222d75ab (cited by lk-d847f682-d00d-4c44-849b-4b89ef732c61)

```text
De bedieningspost van de machines moet zich op een plaats bevinden waar het zicht op de baan van de bewegende delen optimaal is om mogelijke botsingen met personen, materieel of andere machines die tegelijkertijd kunnen bewegen en die een mogelijke bron van gevaar zijn, te voorkomen.
Machines met geleide last moeten zodanig zijn ontworpen en gebouwd dat wordt voorkomen dat personen verwond kunnen worden door bewegingen van de last, de drager of eventuele tegengewichten.
4.1.2.8. Machines die vaste stopplaatsen bedienen
4.1.2.8.1. Bewegingen van de drager
De bewegingen van de drager van machines die vaste stopplaatsen bedienen, moeten gebeuren langs starre geleiders voor de bewegingen naar en op de stopplaatsen. Schaarsystemen worden eveneens als starre geleiding beschouwd.
4.1.2.8.2. Toegang tot de drager
Wanneer personen toegang tot de drager hebben, moet de machine zodanig ontworpen en gebouwd zijn dat de drager stationair blijft gedurende de tijd dat personen toegang tot de drager hebben, in het bijzonder tijdens het laden en lossen.
De machine moet zodanig ontworpen en gebouwd zijn dat het niveauverschil tussen de drager en de bedienende stopplaats geen risico voor struikelen oplevert.
4.1.2.8.3. Risico's in verband met contact met de bewegende drager
De doorlopen ruimte moet tijdens de normale werking ontoegankelijk worden gemaakt indien dat nodig is om te voldoen aan het vereiste van punt 4.1.2.7, tweede alinea.
Indien het risico bestaat dat personen die zich tijdens inspectie of onderhoud onder of boven de drager bevinden, geplet kunnen worden tussen de drager en vaste gedeelten, moet voor voldoende vrije ruimte worden gezorgd door middel van veiligheidsruimten of van mechanische inrichtingen die de beweging van de drager blokkeren.
4.1.2.8.4. Risico in verband met een last die van de drager valt
Indien er een risico kan ontstaan doordat de last van de drager valt, moet de machine zodanig zijn ontworpen en gebouwd dat dit risico wordt voorkomen.
4.1.2.8.5. Stopplaatsen
Risico's in verband met contact van personen op stopplaatsen met de bewegende drager of andere bewegende delen moeten worden voorkomen.
Indien het risico bestaat dat personen in de door de drager doorlopen ruimte vallen wanneer de drager niet op de stopplaats aanwezig is, moeten afschermingen worden aangebracht om dit risico te voorkomen. Deze afschermingen mogen niet in de richting van de doorlopen ruimte opengaan. Ze moeten voorzien zijn van een vergrendelingsinrichting bediend door de positie van de drager, ter voorkoming van:
—
gevaarlijke bewegingen van de drager, voordat de afschermingen gesloten en vergrendeld zijn,
—
de gevaarlijke opening van een afscherming, voordat de drager is gestopt op de overeenstemmende stopplaats.
```

### eu-machinery-directive-2006-42 p-5ce1c2c4c0402e201ec1f653 (context by lk-d847f682-d00d-4c44-849b-4b89ef732c61)

```text
4.1.3. Geschiktheid voor het beoogde gebruik
De fabrikant of diens gemachtigde moet op het tijdstip van het in de handel brengen of van de eerste inbedrijfstelling van een hijs- of hefmachine of van een hijs- of hefgereedschap alle passende maatregelen nemen of laten nemen teneinde te waarborgen dat de bedrijfsklare hijs- of hefmachine of het bedrijfsklare hijs- of hefgereedschap, ongeacht of deze met mankracht of machinaal werken, hun gespecificeerde functies veilig kunnen verrichten.
De in punt 4.1.2.3 bedoelde statische en dynamische beproevingen moeten worden uitgevoerd op alle bedrijfsklare hijs- of hefmachines.
Wanneer de hijs- of hefmachine niet kan worden gemonteerd in de lokalen van de fabrikant of van diens gemachtigde, moeten de nodige maatregelen worden genomen op de plaats van gebruik. In het andere geval mogen de nodige maatregelen worden genomen in de lokalen van de fabrikant of op de plaats van gebruik.
4.2. EISEN VOOR ANDERE DAN MET MANKRACHT AANGEDREVEN MACHINES
4.2.1. Besturing van de bewegingen
De besturingsorganen waarmee de bewegingen van de machine of de uitrusting ervan worden bestuurd, moeten van het „hold-to-run”-type (besturing, waarbij het bedieningsorgaan moet worden aangehouden) zijn. Voor gedeeltelijk of geheel uitgevoerde bewegingen, waarbij geen gevaar bestaat voor het tegen elkaar botsen van last en machine, mogen bovengenoemde organen echter worden vervangen door bedieningsorganen die bewegingen met automatische stilstand op van tevoren ingestelde posities mogelijk maken, zonder dat de bediener de bedieningsorganen ingeschakeld houdt.
4.2.2. Belastingsbegrenzing
Machines waarvan de maximale werklast ten minste 1 000 kg of het kantelmoment ten minste 40 000 Nm bedraagt, moeten zijn uitgerust met inrichtingen die de bestuurder waarschuwen en gevaarlijke bewegingen voorkomen in geval van:
—
overbelasting door overschrijding van de maximale werklast of van het maximale kantelmoment door een te zware werklast, of
—
overschrijding van het kantelmoment.
4.2.3. Door kabels geleide installaties
Draag-, trek- of draag-trekkabels moeten worden gespannen door een tegengewicht of door een inrichting waarmee permanent de spanning kan worden geregeld.
4.3. INFORMATIE EN MERKTEKENS
4.3.1. Kettingen, kabels en banden
Iedere ketting-, kabel- of bandlengte die geen deel uitmaakt van een samenstel, moet een merkteken of, wanneer dat niet mogelijk is, een etiket of een niet verwijderbare ring dragen met de gegevens van de fabrikant of diens gemachtigde, alsmede de identificatie van de desbetreffende verklaring.
De hierboven genoemde verklaring moet de volgende minimumgegevens bevatten:
a)
```

### eu-machinery-directive-2006-42 p-cbc1b5ad6526b973ee4cc019 (context by lk-e095b416-c2d8-41cd-a41e-40f393291799, lk-ec121e96-ec45-4df8-92c7-aa9e2ca53801)

```text
een algemene beschrijving van de machine;
—
het overzichtsplan van de machine, en de tekeningen van de besturingsschakelingen alsmede ter zake dienende beschrijvingen en toelichtingen om de werking van de machine te kunnen begrijpen;
—
gedetailleerde en volledige tekeningen, eventueel aangevuld met berekeningen, testresultaten, verklaringen enz., aan de hand waarvan kan worden nagegaan of de machine aan de essentiële gezondheids- en veiligheidseisen voldoet;
—
de documentatie over de risicobeoordeling waaruit de gevolgde procedure blijkt, met inbegrip van de volgende gegevens:
i)
een lijst van de essentiële gezondheids- en veiligheidseisen die op de betrokken machine van toepassing zijn,
ii)
de beschrijving van de beschermende maatregelen die zijn toegepast om vastgestelde gevaren weg te nemen of onderkende risico's te verminderen en, in voorkomend geval, informatie over de restrisico's in verband met de machine;
—
normen en overige toegepaste technische specificaties, met opgave van de essentiële gezondheids- en veiligheidseisen die daaronder vallen;
—
technische verslagen waarin de uitkomsten van de proeven zijn opgenomen die door de fabrikant dan wel door een door hem of zijn gemachtigde gekozen bevoegde instantie zijn verricht;
—
een exemplaar van de gebruiksaanwijzing van de machine;
—
in voorkomend geval, de inbouwverklaring en de instructies voor inbouw betreffende zo ingebouwde niet voltooide machines;
—
```

### eu-machinery-directive-2006-42 p-165a0960e5787b5dfc9dbb52 (cited by lk-e095b416-c2d8-41cd-a41e-40f393291799)

```text
in voorkomend geval, afschriften van de EG-verklaring van overeenstemming van de machine of van overige in de machine ingebouwde producten;
—
een afschrift van de EG-verklaring van overeenstemming;
b)
in geval van serieproductie, de interne bepalingen die zullen worden toegepast ter waarborging dat de machines in overeenstemming blijven met de bepalingen van deze richtlijn.
De fabrikant moet het nodige onderzoek verrichten en de nodige proeven uitvoeren met betrekking tot de componenten, de accessoires of de gehele machine om vast te stellen of deze qua ontwerp en bouw veilig gemonteerd en in bedrijf gesteld kan worden. De ter zake dienende verslagen en resultaten worden in het technische dossier opgenomen.
2. Het in punt 1 bedoelde technische dossier moet ten minste tot tien jaar na de bouwdatum van de machine of, bij serieproductie, van de laatst geproduceerde eenheid daarvan, ter beschikking blijven van de bevoegde autoriteiten van de lidstaten.
Het technische dossier hoeft zich niet op het grondgebied van de Gemeenschap te bevinden en hoeft ook niet permanent in materiële vorm voorhanden te zijn. Wel moeten de onderdelen van het dossier door de in de EG-verklaring van overeenstemming aangewezen persoon binnen een tijd die met de complexiteit ervan overeenkomt, kunnen worden bijeengebracht en beschikbaar gesteld.
Het technische dossier behoeft geen gedetailleerde tekeningen of andere specifieke informatie over de voor de fabricage van de machines gebruikte onderdelen te bevatten, behalve indien kennis daarvan voor de controle van de overeenstemming met de essentiële gezondheids- en veiligheidseisen onontbeerlijk is.
3. Het niet-overleggen van het technische dossier na een naar behoren met redenen omkleed verzoek van de bevoegde nationale autoriteiten kan voldoende reden zijn voor twijfel omtrent de overeenstemming van de in dit technische dossier bedoelde machine met de essentiële gezondheids- en veiligheidseisen van deze richtlijn.
B. Relevante technische documenten voor niet voltooide machines
Dit deel beschrijft de procedure voor het samenstellen van de relevante technische documenten. Deze documenten moeten aantonen welke eisen van de richtlijn zijn toegepast en vervuld. Deze documenten moeten inzicht verschaffen in het ontwerp, de fabricage en de werking van de niet voltooide machine, voorzover dat nodig is voor de beoordeling van de overeenstemming met de toepasselijke essentiële gezondheids- en veiligheidseisen. Deze documenten moeten worden opgesteld in één van de officiële Gemeenschapstalen.
Het dossier bevat de volgende elementen:
a)
een constructiedossier bestaande uit:
—
het overzichtsplan van de niet voltooide machine, alsmede de tekeningen van de besturingsschakelingen,
—
gedetailleerde en volledige tekeningen, eventueel aangevuld met berekeningen, testresultaten, certificaten enz., aan de hand waarvan kan worden nagegaan of de niet voltooide machine aan de toegepaste essentiële gezondheids- en veiligheidseisen voldoet,
—
```

### eu-machinery-directive-2006-42 p-d072b41dd7eb81ac3a8e47cf (context by lk-e095b416-c2d8-41cd-a41e-40f393291799)

```text
de documentatie over de risicobeoordeling waaruit de gevolgde procedure blijkt, met inbegrip van de volgende gegevens:
i)
de essentiële gezondheids- en veiligheidseisen van deze richtlijn die van toepassing en vervuld zijn,
ii)
de beschrijving van de beschermende maatregelen die zijn toegepast om vastgestelde gevaren weg te nemen of onderkende risico's te verminderen en, in voorkomend geval, informatie over de restrisico's,
iii)
de normen en overige toegepaste technische specificaties die zijn toegepast, met opgave van de essentiële gezondheids- en veiligheidseisen die daaronder vallen,
iv)
technische verslagen met de resultaten van de proeven die door de fabrikant dan wel een door hem of zijn gemachtigde gekozen bevoegde instantie zijn verricht,
v)
kopie van de montagehandleiding van de niet voltooide machine;
b)
in geval van serieproductie, de interne bepalingen die worden toegepast om de overeenstemming van de niet voltooide machine met de toepasselijke essentiële gezondheids- en veiligheidseisen te handhaven.
De fabrikant moet het nodige onderzoek verrichten en de nodige proeven uitvoeren met betrekking tot de componenten, de accessoires of de niet voltooide machine om vast te stellen of deze op grond van haar ontwerp en bouw veilig gemonteerd en gebruikt kan worden. De ter zake dienende verslagen en resultaten worden in het technische dossier opgenomen.
De betrokken technische informatie moet ten minste tot tien jaar na de bouwdatum van de niet voltooide machine of, bij serieproductie, van de laatst geproduceerde eenheid daarvan beschikbaar zijn en desgevraagd aan de bevoegde autoriteiten van de lidstaten worden voorgelegd. Deze documenten hoeven zich niet op het grondgebied van de Gemeenschap te bevinden en hoeven ook niet permanent in materiële vorm voorhanden te zijn. Wel moeten de documenten door de in de inbouwverklaring aangewezen persoon bijeengebracht en aan de bevoegde autoriteit overgelegd kunnen worden.
Het niet-overleggen van de betrokken technische documenten na een naar behoren met redenen omkleed verzoek van de bevoegde nationale autoriteiten kan voldoende reden zijn voor twijfel omtrent de verklaarde overeenstemming van de niet voltooide machine met de toepasselijke essentiële gezondheids- en veiligheidseisen.
BIJLAGE VIII
Beoordeling van de overeenstemming met interne controle van de bouw van een machine
1. Deze bijlage beschrijft de procedure volgens welke de fabrikant of diens gemachtigde die de in de punten 2 en 3 bedoelde verplichtingen moet nakomen, garandeert en verklaart dat de betrokken machine aan de desbetreffende eisen van deze richtlijn voldoet.
2. Voor ieder van de serie in kwestie representatief type stelt de fabrikant of diens gemachtigde een technisch dossier als bedoeld in bijlage VII, onder a samen.
```

### eu-machinery-directive-2006-42 p-a27051d422b400d1e9eb18f8 (cited by lk-e269a1ac-f9cb-4b6c-a821-35b8068c891a, lk-e34af287-c91e-49db-8572-e6e8d1b72bc8)

```text
De machine waarop de bestuurder wordt meegevoerd, moet zo zijn ontworpen en gebouwd dat er vanaf de bestuurdersplaats geen risico bestaat voor de bestuurder door onopzettelijk contact met de wielen of rupsbanden.
Indien de afmetingen dit toelaten en dit de risico's niet vergroot, moet de bestuurdersplaats van een met de machine meegevoerde bestuurder zodanig zijn ontworpen en gebouwd dat zij met een cabine kan worden uitgerust. De cabine moet een ruimte bevatten waar de voor de bestuurder nodige instructies kunnen worden opgeborgen.
3.2.2. Zitplaatsen
Als het risico bestaat dat door de machine meegevoerde bedieners of andere personen bij kanteling of omslaan kunnen worden geplet tussen de delen van de machine en de grond, met name in geval van machines die zijn uitgerust met een beschermende structuur als bedoeld in punt 3.4.3 of punt 3.4.4, moeten hun zitplaatsen voorzien zijn van of uitgerust worden met een vasthoudsysteem dat de personen op hun zitplaats houdt zonder de noodzakelijke handelingen bij het werk of de bewegingen ten opzichte van de structuur als gevolg van de vering van de zitplaats te belemmeren. Dergelijke beveiligingssystemen moeten niet worden geplaatst indien daardoor risico wordt vergroot.
3.2.3. Plaatsen voor andere personen
Indien in verband met de gebruiksomstandigheden voorzien wordt dat af en toe of regelmatig ook andere personen dan de bestuurder op de machine meegevoerd zullen worden of ermee werken, moeten daarvoor passende plaatsen worden voorzien die het vervoer of het werk zonder risico mogelijk maken.
De tweede en derde alinea van punt 3.2.1 zijn ook van toepassing op plaatsen voorzien voor andere personen dan de bestuurder.
3.3. BESTURINGSSYSTEMEN
Zo nodig moeten maatregelen worden genomen om niet toegelaten gebruik van de bedieningen te verhinderen.
Bij bediening op afstand moet op iedere bedieningsdoos duidelijk zijn aangegeven welke machine(s) vanaf die post worden bediend.
Het systeem voor besturing op afstand moet zo zijn ontworpen en gebouwd dat het alleen uitwerking heeft op:
—
de machine in kwestie,
—
de functies in kwestie.
De op afstand bestuurde machine moet zo zijn ontworpen en gebouwd dat zij uitsluitend reageert op signalen van de desbetreffende besturingsinrichting.
3.3.1. Bedieningsorganen
Vanaf de bestuurdersplaats moet de bestuurder alle bedieningsorganen kunnen bedienen die nodig zijn voor de werking van de machine, behalve voor functies die slechts met behulp van elders gesitueerde bedieningsorganen veilig in werking kunnen worden gesteld. Het gaat dan met name om functies waarvoor andere bedieners dan de bestuurder verantwoordelijk zijn, of om gevallen waarin de bestuurder de bestuurdersplaats moet verlaten om deze veilig te kunnen bedienen.
Eventuele pedalen moeten zo zijn ontworpen, gebouwd en geplaatst dat zij door de bestuurder veilig en met een zo gering mogelijk risico voor verkeerde bediening kunnen worden bediend. Zij moeten van een antisliplaag zijn voorzien en gemakkelijk schoon te maken zijn.
Wanneer de bediening van de bedieningsorganen, met uitzondering van de organen met vaste standen, risico's kan veroorzaken, met name voor gevaarlijke bewegingen, moeten zij in de neutrale stand terugkeren zodra de bediener deze loslaat.
```

### eu-machinery-directive-2006-42 p-bffae9e99e94336ffb6b10ff (cited by lk-e269a1ac-f9cb-4b6c-a821-35b8068c891a, lk-e34af287-c91e-49db-8572-e6e8d1b72bc8)

```text
Bij machines op wielen moet de stuurinrichting zodanig zijn ontworpen en gebouwd dat deze de kracht van plotselinge bewegingen van het stuurwiel of de stuurhendel als gevolg van schokken op de gestuurde wielen afzwakt.
Ieder bedieningsorgaan waarmee het differentieel wordt geblokkeerd, moet zodanig zijn ontworpen en aangebracht dat het blokkering van het differentieel mogelijk maakt wanneer de machine in beweging is.
De zesde alinea van punt 1.2.2, betreffende geluids- en/of lichtsignalen, is uitsluitend van toepassing als achteruit wordt gereden.
3.3.2. In werking stellen/verplaatsen
Elke gewilde en ongewilde verplaatsing van een machine met eigen aandrijving met een daarop meegevoerde bestuurder mag uitsluitend mogelijk zijn indien de bestuurder zich op de bedieningspost bevindt.
Wanneer een machine voor het uit te voeren werk is uitgerust met inrichtingen die uitsteken buiten haar gabarit (bijvoorbeeld stabilisatoren, giek enz.), moet de bestuurder vóór het verplaatsen van de machine gemakkelijk kunnen nagaan of die inrichtingen in een bepaalde stand zijn die een veilige verplaatsing mogelijk maken.
Hetzelfde geldt voor alle andere delen die voor een veilige verplaatsing in een bepaalde, zo nodig vergrendelde stand moeten staan.
Indien dit niet tot andere gevaren of hogere risico's leidt, mag de verplaatsing van de machine alleen mogelijk zijn bij een veilige stand van bovengenoemde delen.
Een ongewilde verplaatsing van de machine mag niet mogelijk zijn tijdens het in werking stellen van de motor.
3.3.3. Verplaatsingsfunctie
Onverminderd de reglementering inzake het wegverkeer, moeten machines met eigen aandrijving en de aanhangers daarvan voldoen aan de eisen betreffende snelheidsvermindering, stoppen, remmen, en in parkeerstand zetten waarbij de veiligheid onder alle voorziene bedrijfsomstandigheden, belasting, snelheid, bodemtoestand en helling, verzekerd wordt.
De bestuurder moet snelheidsvermindering en het tot stilstand brengen van een machine met eigen aandrijving door middel van een hoofdremmechanisme kunnen bewerkstelligen. Voorzover dat in verband met de veiligheid nodig is, moet, indien het hoofdremmechanisme defect raakt of als niet de benodigde energie is om dit mechanisme in werking te stellen, het afremmen en stoppen van de machine met behulp van een noodinrichting met een volledig onafhankelijk gemakkelijk bereikbaar bedieningsorgaan mogelijk zijn.
Voorzover nodig in verband met de veiligheid, moet de stilstand van de machine met behulp van een parkeerrem worden voorzien. Deze inrichting mag gecombineerd worden met een van de in de tweede alinea bedoelde inrichtingen op voorwaarde dat zij louter mechanisch werkt.
Een machine met afstandsbesturing moet zijn voorzien van de nodige middelen om de machine automatisch en onmiddellijk tot stilstand te brengen en om een potentieel gevaarlijk gebruik te voorkomen in de volgende situaties:
—
wanneer de bestuurder er de macht over heeft verloren,
—
wanneer een stopsignaal wordt ontvangen,
—
wanneer een defect in een met de veiligheid verband houdend deel van het systeem wordt ontdekt,
```

### eu-machinery-directive-2006-42 p-7a4cb4eabc0aa291ee667153 (context by lk-e269a1ac-f9cb-4b6c-a821-35b8068c891a)

```text
—
wanneer geen valideringssignaal gedurende een gespecificeerd tijdsverloop wordt ontdekt.
Punt 1.2.4 is niet van toepassing op de verplaatsingsfunctie.
3.3.4. Verplaatsen van machines met een bestuurder te voet
Verplaatsing van een machine met eigen aandrijving en een bestuurder te voet mag alleen kunnen plaatsvinden indien de bestuurder het betrokken bedieningsorgaan blijvend moet bedienen. In het bijzonder mag er geen verplaatsing kunnen optreden tijdens het in werking stellen van de motor.
De besturingssystemen van machines met bestuurder te voet moeten zodanig zijn ontworpen dat er een zo gering mogelijk risico bestaat ingevolge een onverwachte verplaatsing van de machine in de richting van de bestuurder, met name:
—
beknelling,
—
verwonding als gevolg van draaiende gereedschappen.
De verplaatsingssnelheid van de machine moet te verenigen zijn met de snelheid van een bestuurder te voet.
Bij machines waarop een draaiend gereedschap kan worden gemonteerd, mag het in werking stellen van het gereedschap niet mogelijk zijn wanneer de achteruitrijstand is ingeschakeld, behalve indien de verplaatsing van de machine het resultaat is van de beweging van het werktuig. In dit laatste geval moet de snelheid tijdens het achteruitrijden zo laag zijn dat dit geen gevaar voor de bestuurder oplevert.
3.3.5. Defecten in het besturingscircuit
Bij een defect in de voeding van de eventueel aanwezige stuurbekrachtiging moet de machine zolang bestuurbaar blijven als nodig is om haar tot stilstand te kunnen brengen.
3.4. MAATREGELEN TER BEVEILIGING TEGEN MECHANISCHE GEVAREN
3.4.1. Risico's ten gevolge van ongewilde bewegingen bij verplaatsingen
De machine moet zodanig zijn ontworpen, gebouwd en, in voorkomend geval, op de mobiele draagconstructie zijn gemonteerd, dat bij verplaatsing ongecontroleerde schommelingen van het zwaartepunt de stabiliteit niet aantasten en geen overmatige krachten op de constructie uitoefenen.
3.4.2. Risico's ten gevolge van bewegende transmissieonderdelen
In afwijking van punt 1.3.8.1 is het bij motoren toegestaan dat de beweegbare afschermingen die de toegang tot de bewegende delen in het motorcompartiment afsluiten, niet in elkaar grijpen, op voorwaarde dat ze slechts kunnen worden geopend met behulp van een werktuig of sleutel of met een bedieningsorgaan vanaf de bestuurdersplaats, mits deze laatste zich in een volledig afgesloten en permanent vergrendelde cabine bevindt die verhindert dat niet-bevoegde personen toegang hebben.
3.4.3. Risico's ten gevolge van omvallen en kantelen
```

### eu-machinery-directive-2006-42 p-59600590ae86543e3ea22cbb (cited by lk-e34af287-c91e-49db-8572-e6e8d1b72bc8, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
j)
de delen van de machine die moeten worden gecontroleerd om de correcte werking ervan te waarborgen;
k)
instructies voor de aansluiting van de nodige meetinstrumenten.
▼B
3. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN OM DE GEVAREN TE VERHELPEN TE WIJTEN AAN DE MOBILITEIT VAN MACHINES
Machines waaraan gevaren in verband met de mobiliteit zijn verbonden, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
3.1. ALGEMEEN
3.1.1. Definities
a)
„Machine waaraan gevaren in verband met haar mobiliteit zijn verbonden”:
—
een machine waarvan de werking vereist hetzij een mobiliteit bij het werk hetzij een continue of halfcontinue verplaatsing langs een reeks vaste werklocaties,
—
een machine die zonder verplaatsing werkt, maar die kan zijn voorzien van middelen om haar gemakkelijker te doen verplaatsen van de ene plaats naar de andere.
b)
„Bestuurder”: een bediener die belast is met het verplaatsen van een machine. De bestuurder kan hetzij door de machine worden meegevoerd, hetzij de machine te voet begeleiden, hetzij de machine op afstand bedienen.
3.2. WERKPLEKKEN
3.2.1. Bestuurdersplaats
Het zicht vanaf de bestuurdersplaats moet zodanig zijn dat de bestuurder de machine met haar gereedschappen in de voorzienbare werkomstandigheden veilig kan doen werken zonder dat hijzelf of andere personen aan gevaar worden blootgesteld. Indien nodig moeten risico's wegens ontoereikend direct zicht, met behulp van passende middelen worden weggenomen.
```

### eu-machinery-directive-2006-42 p-70d911b07c1b2c4e88260444 (context by lk-e6d123af-b0a2-42de-9a65-c52e7c89d51b)

```text
De remvertraging bij het stoppen mag geen gevaar opleveren voor de personen die zich in of op de drager bevinden, ongeacht de belasting van de drager.
6.4.2. Besturingssysteem bij de stopplaatsen
De bedieningsorganen bij stopplaatsen, met uitzondering van de noodinrichtingen, mogen geen bewegingen van de drager teweegbrengen wanneer:
—
de bedieningsorganen in of op de drager worden bediend,
—
de drager niet bij een stopplaats is.
6.4.3. Toegang tot de drager
De afschermingen bij de stopplaatsen en op de drager moeten zodanig zijn ontworpen en gebouwd dat een veilige overgang naar en van de drager wordt gewaarborgd, rekening houdend met het voorzienbare scala van goederen en personen die moeten worden gehesen of geheven.
6.5. MERKTEKENS
Op de drager moeten de noodzakelijke merktekens met het oog de veiligheid zijn aangebracht, met inbegrip van:
—
het maximumaantal personen dat in of op de drager is toegestaan,
—
de maximale werklast.
BIJLAGE II
Verklaringen
1. INHOUD
A. EG-VERKLARING VAN OVEREENSTEMMING BETREFFENDE MACHINES
Deze verklaring en de vertalingen daarvan moeten worden opgesteld volgens dezelfde voorwaarden als de gebruiksaanwijzing (zie bijlage I, punt 1.7.4.1, onder a) en b)); zij moeten beschikbaar zijn in machineschrift of in handgeschreven hoofdletters.
```

### eu-machinery-directive-2006-42 p-241683d68744746965522f25 (cited by lk-e6d123af-b0a2-42de-9a65-c52e7c89d51b)

```text
Deze verklaring betreft uitsluitend de machine in de toestand waarin zij in de handel is gebracht, met uitsluiting van de later door de eindgebruiker toegevoegde componenten en/of verrichte bewerkingen.
De EG-verklaring van overeenstemming moet de volgende gegevens bevatten:
1.
firmanaam en volledig adres van de fabrikant en, in voorkomend geval, diens gemachtigde;
2.
naam en adres van degene die gemachtigd is het technisch dossier samen te stellen; deze persoon moet in de Gemeenschap gevestigd zijn;
3.
beschrijving en identificatie van de machine, waaronder de generieke benaming, de functie, het model, het type, het serienummer en de handelsbenaming;
4.
een zin waarbij uitdrukkelijk wordt verklaard dat de machine voldoet aan alle toepasselijke bepalingen van deze richtlijn en in voorkomend geval een soortgelijke zin om te verklaren dat de machine in overeenstemming is met andere richtlijnen van de Gemeenschap en/of toepasselijke bepalingen. Verwezen moet worden naar de in het Publicatieblad van de Europese Unie bekendgemaakte teksten;
5.
in voorkomend geval naam, adres en identificatienummer van de aangemelde instantie die het EG-type-onderzoek als bedoeld in bijlage IX heeft uitgevoerd en het nummer van de verklaring van EG-type-onderzoek;
6.
in voorkomend geval naam, adres en identificatienummer van de aangemelde instantie die het in bijlage X bedoelde systeem van volledige kwaliteitsborging heeft goedgekeurd;
7.
in voorkomend geval een verwijzing naar de gehanteerde geharmoniseerde normen als bedoeld in artikel 7, lid 2;
8.
in voorkomend geval de verwijzing naar andere gehanteerde technische normen en specificaties;
9.
plaats en datum van opstelling van de verklaring;
```

### eu-machinery-directive-2006-42 p-4d4234b5a2521172750695ef (context by lk-e6d123af-b0a2-42de-9a65-c52e7c89d51b)

```text
10.
identiteit en handtekening van degene die gemachtigd is om namens de fabrikant of diens gemachtigde de verklaring op te stellen.
B. INBOUWVERKLARING BETREFFENDE NIET VOLTOOIDE MACHINES
Deze verklaring en de vertalingen daarvan moeten worden opgesteld volgens dezelfde voorwaarden als de gebruiksaanwijzing (zie bijlage I, punt 1.7.4.1, onder a) en b)); zij moeten beschikbaar zijn in machineschrift of in handgeschreven hoofdletters
De inbouwverklaring moet de volgende gegevens bevatten:
1.
firmanaam en volledig adres van de fabrikant van de niet voltooide machine en, in voorkomend geval, diens gemachtigde;
2.
naam en adres van degene die gemachtigd is de relevante technische documenten samen te stellen; deze persoon moet in de Gemeenschap gevestigd zijn;
3.
beschrijving en identificatie van de niet voltooide machine, waaronder: de generieke benaming, de functie, het model, het type, het serienummer en de handelsbenaming;
4.
een zin om te verklaren welke essentiële eisen van deze richtlijn toegepast en vervuld zijn, waarin wordt vermeld dat de relevante technische documenten overeenkomstig bijlage VII, onder B, zijn opgesteld, alsmede in voorkomend geval een verklaring van overeenstemming van de niet voltooide machine met andere toepasselijke Europese richtlijnen. Verwezen moet worden naar de in het Publicatieblad van de Europese Unie bekendgemaakte teksten;
5.
een verbintenis om op met redenen omkleed verzoek van de nationale autoriteiten de relevante informatie over deze niet voltooide machine door te geven. Deze verbintenis bevat ook een vermelding van de wijze van doorgifte en laat de intellectuele-eigendomsrechten van de fabrikant van de niet voltooide machine onverlet;
6.
in voorkomend geval een verklaring dat de niet voltooide machine niet in bedrijf mag worden genomen voordat voor de afgewerkte machine waarin zij zal worden ingebouwd, een verklaring van overeenstemming met de bepalingen van deze richtlijn voorhanden is;
7.
plaats en datum van opstelling van de verklaring;
8.
```

### eu-machinery-directive-2006-42 p-71d07508087de5c8675431d7 (cited by lk-e87132dc-5295-4211-8674-9c2fe451b7af, lk-ea8a7c63-ec21-426a-b6e8-90d8f4ea6131)

```text
o)
de voorwaarden waaronder de machines voldoen aan de stabiliteitseis tijdens gebruik, vervoer, montage en demontage, alsmede wanneer zij buiten bedrijf zijn, tijdens beproevingen en bij voorzienbare storingen;
p)
instructies met het oog op een veilig vervoer, verplaatsen en opslaan, met vermelding van de massa van de machine en van de verschillende delen ervan, indien zij regelmatig afzonderlijk moeten worden vervoerd;
q)
de te volgen werkwijze bij ongevallen of storingen; indien blokkering kan optreden, de werkwijze volgens welke de blokkering zonder risico kan worden verholpen;
r)
de beschrijving van de afstellings- en onderhoudswerkzaamheden die de gebruiker moet verrichten alsook de in acht te nemen voorkomingsmaatregelen;
s)
instructies met het oog op een veilig afstellen en onderhoud, met inbegrip van de daarbij te nemen beschermingsmaatregelen;
t)
specificaties betreffende de te gebruiken vervangingsonderdelen, indien deze van invloed zijn op de gezondheid en de veiligheid van de bedieners;
u)
de volgende informatie over de emissie van luchtgeluid:
—
de A-gewogen geluidsemissiedruk op de werkplekken, voorzover deze hoger is dan 70 dB(A); als het niveau lager of gelijk is aan 70 dB(A), dan moet dit worden vermeld,
—
de maximale waarde van de C-gewogen momentane geluidsemissiedruk op de werkplekken, wanneer deze meer dan 63 Pa bedraagt (130 dB ten opzichte van 20 μPa),
—
het A-gewogen niveau van het door de machine uitgestraalde geluidsvermogen, indien het niveau van de A-gewogen geluidsemissiedruk op de werkplekken hoger is dan 80 dB(A).
```

### eu-machinery-directive-2006-42 p-a8cf2320dd6bf00fd05b0266 (cited by lk-e87132dc-5295-4211-8674-9c2fe451b7af, lk-ea8a7c63-ec21-426a-b6e8-90d8f4ea6131)

```text
Deze waarden worden hetzij voor de betrokken machine reëel gemeten, hetzij vastgesteld uitgaande van metingen bij een technisch vergelijkbare machine die representatief is voor de te fabriceren machine.
Wanneer de machine zeer grote afmetingen heeft, kan de aanduiding van het A-gewogen geluidsvermogen worden vervangen door de aanduiding van de A-gewogen niveaus van de geluidsemissiedruk op gespecificeerde plaatsen rondom de machine.
Wanneer de geharmoniseerde normen niet worden toegepast, moeten de geluidsniveaus worden gemeten met de voor de machine meest geschikte meetmethode. Indien geluidsemissiewaarden worden vermeld, moeten de onzekerheidsfactoren in verband met deze waarden worden gespecificeerd. De bedrijfsomstandigheden van de machine tijdens de metingen en de voor de metingen gebruikte methoden, moeten worden beschreven.
Wanneer de werkplek of werkplekken niet of niet kunnen worden bepaald, moet de meting van het A-gewogen geluidsdrukniveau worden verricht op 1 m van het machine-oppervlak en op een hoogte van 1,60 m boven het grondvlak of het toegangsplatform. De positie en de waarde van de maximale geluidsdruk moeten worden aangegeven.
Als specifieke richtlijnen van de Gemeenschap andere voorschriften geven voor het meten van het geluidsdruk- of geluidsvermogenniveau, moeten deze richtlijnen worden toegepast en zijn de desbetreffende bepalingen van dit punt niet van toepassing;
v)
indien de machine niet-ioniserende straling kan uitzenden die gevaarlijk kan zijn voor personen, in het bijzonder personen met actieve of niet-actieve implanteerbare medische hulpmiddelen, informatie over de hoeveelheid uitgezonden straling waaraan de bediener en eventuele andere personen zijn blootgesteld.
1.7.4.3. Verkoopsliteratuur
Verkoopsliteratuur waarin de machine wordt beschreven, mag niet in tegenspraak zijn met de gebruiksaanwijzing inzake de gezondheids- en veiligheidsaspecten. Verkoopsliteratuur waarin de prestatiekenmerken van de machine worden beschreven, moet dezelfde gegevens over emissies bevatten als de gebruiksaanwijzing.
2. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN VOOR BEPAALDE CATEGORIEËN MACHINES
▼M2
Machines voor voedingsnijverheid, machines bestemd voor cosmetische of farmaceutische industrie, met de hand vastgehouden en/of handgeleide machines, draagbare bevestigingswerktuigen en andere slagwerktuigen, alsook machines voor de bewerking van hout en materiaal met vergelijkbare fysische kenmerken en machines voor de toepassing van pesticiden moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen (zie algemene beginselen, punt 4).
▼B
2.1. MACHINES VOOR DE VOEDINGSNIJVERHEID EN MACHINES BESTEMD VOOR COSMETISCHE OF FARMACEUTISCHE PRODUCTEN
2.1.1. Algemeen
Machines bestemd voor gebruik met levensmiddelen of voor cosmetische of farmaceutische producten moeten zodanig zijn ontworpen en gebouwd dat elk risico voor infectie-, ziekte- en besmettingsrisico wordt voorkomen.
De volgende voorschriften moeten in acht worden genomen:
a)
materialen die met levensmiddelen, cosmetische of farmaceutische producten in aanraking komen of bestemd zijn te komen, moeten aan de desbetreffende richtlijnen voldoen. De machine moet zodanig zijn ontworpen en gebouwd dat deze materialen vóór elk gebruik gereinigd kunnen worden; indien dit niet mogelijk is, moeten wegwerponderdelen worden gebruikt;
b)
```

### eu-machinery-directive-2006-42 p-8eac84e920379f74701b5735 (context by lk-e87132dc-5295-4211-8674-9c2fe451b7af)

```text
alle oppervlakken, andere dan die van wegwerponderdelen, die met levensmiddelen, cosmetische of farmaceutische producten in aanraking komen, moeten:
—
glad zijn en mogen geen rillen of spleten bevatten waarin zich organisch materiaal kan ophopen; dit geldt ook voor de verbindingen tussen twee oppervlakken,
—
zodanig zijn ontworpen en gebouwd dat uitstekende delen, opstaande randen en holten bij de verbindingen zoveel mogelijk worden vermeden,
—
gemakkelijk gereinigd en gedesinfecteerd kunnen worden, indien nodig na verwijdering van eenvoudig te demonteren delen; oppervlakken aan de binnenkant moeten gebogen verbindingen hebben met een straal die voldoende groot is om een grondige reiniging mogelijk te maken;
c)
uit levensmiddelen, cosmetische of farmaceutische producten afkomstige vloeistoffen, gassen en aërosolen, alsmede reinigings-, ontsmettings- en spoelmiddelen moeten volledig uit de machine kunnen worden afgevoerd (indien mogelijk in een stand „reiniging”);
d)
de machine moet zo zijn ontworpen en gebouwd dat iedere infiltratie van stoffen of binnendringing van levende wezens, met name van insecten, en iedere ophoping van organische stoffen in zones die niet gereinigd kunnen worden, wordt voorkomen;
e)
de machine moet zo zijn ontworpen en gebouwd dat voor de gezondheid gevaarlijk hulpproducten, met inbegrip van de gebruikte smeermiddelen, niet met levensmiddelen, cosmetische of farmaceutische producten in aanraking kunnen komen. Zo nodig moet de machine zodanig zijn ontworpen en gebouwd dat kan worden gecontroleerd of aan deze eis blijvend wordt voldaan.
2.1.2. Gebruiksaanwijzing
De gebruiksaanwijzing voor machines voor de voedingsnijverheid en machines bestemd voor gebruik met cosmetische of farmaceutische producten moet de aanbevolen producten en methoden aanduiden voor het schoonmaken, desinfecteren en reinigen, niet alleen voor de gemakkelijk bereikbare delen, maar ook voor de delen die niet of beter niet bereikbaar zijn.
2.2. MET DE HAND VASTGEHOUDEN EN/OF HANDGELEIDE DRAAGBARE MACHINES
2.2.1. Algemeen
Draagbare machines die met de hand worden vastgehouden en/of met de hand geleid worden, moeten:
—
afhankelijk van het type een steunvlak hebben dat groot genoeg is en er moet een voldoende aantal handvatten en steunen met de gepaste afmetingen zodanig zijn aangebracht, dat de stabiliteit van de machine in de beoogde bedrijfsomstandigheden verzekerd is,
```

### eu-machinery-directive-2006-42 p-a431b80d0c0a20805d0e8622 (context by lk-ea8a7c63-ec21-426a-b6e8-90d8f4ea6131)

```text
e)
de tekeningen, schema's, beschrijvingen en toelichtingen die nodig zijn voor het gebruik, onderhoud en herstellen van de machine en voor de controle op de correcte werking ervan;
f)
een beschrijving van de werkplek(ken) die door de bedieners kan (kunnen) worden ingenomen;
g)
een beschrijving van het beoogde gebruik van de machine;
h)
waarschuwingen betreffende te ontraden gebruik dat, naar uit ervaring is gebleken, van de machine kan worden gemaakt;
i)
instructies voor de montage, installatie en aansluiting van de machine, met inbegrip van tekeningen, schema's en de bevestigingsmiddelen, en aanduiding van het chassis of de installatie waarop de machine moet worden gemonteerd;
j)
instructies voor een zodanige installatie en montage dat het geluid en de trillingen worden beperkt;
k)
instructies voor de inbedrijfstelling en het gebruik van de machine en zo nodig instructies voor de opleiding van de bedieners;
l)
informatie over de restrisico's die, ondanks de geïntegreerde veiligheid bij het ontwerp van de machine en de genomen beschermingsmaatregelen en bijkomende voorzieningen, blijven bestaan;
m)
instructies inzake de door de gebruiker te nemen beschermende maatregelen, waaronder, in voorkomend geval, de te voorziene persoonlijke-beschermingsuitrusting;
n)
de essentiële kenmerken van de gereedschappen die op de machine kunnen worden gemonteerd;
```

### eu-machinery-directive-2006-42 p-8d72dc514ad8421b5ebc8f12 (context by lk-ec121e96-ec45-4df8-92c7-aa9e2ca53801)

```text
7. Afschermingen en beveiligingsinrichtingen ter bescherming van personen blootgesteld aan bewegende delen die zijn betrokken bij het werk met de machine.
8. Bewakingsvoorzieningen voor belastingsbegrenzing en beheersing van de bewegingen bij hijs- en hefmachines.
9. Veiligheidsmiddelen om personen op hun zitplaatsen te houden.
10. Noodstopvoorzieningen.
11. Ontladingssystemen om accumulatie van potentieel gevaarlijke elektrostatische lading te voorkomen.
12. Energiebeperkingsvoorzieningen en voorzieningen voor drukontlasting als bedoeld in de punten 1.5.7, 3.4.7 en 4.1.2.6 van bijlage I.
13. Systemen en voorzieningen om geluidsemissies en trillingen te beperken.
14. Kantelbeveiligingsinrichtingen (ROPS).
15. Constructies ter bescherming tegen vallende voorwerpen (FOPS).
16. Met twee handen te bedienen bedieningsorganen.
17. In de volgende lijst opgenomen componenten voor machines voor het heffen en/of laten dalen van personen tussen verschillende stopplaatsen:
a)
grendelinrichtingen van schachtdeuren;
b)
vanginrichtingen die de vrije val van de drager of ongecontroleerde opwaartse bewegingen moeten verhinderen;
c)
snelheidsbegrenzers;
d)
energieopnemende buffers met
—
```

### eu-machinery-directive-2006-42 p-755e353b8734af93a09a6378 (cited by lk-ec121e96-ec45-4df8-92c7-aa9e2ca53801)

```text
hetzij niet-lineaire karakteristiek,
—
hetzij terugslagdemping;
e)
energieafvoerende buffers;
f)
veiligheidsinrichtingen op vijzels van de hydraulische circuits wanneer deze als vanginrichtingen worden gebruikt;
g)
elektrische veiligheidsinrichtingen in de vorm van veiligheidsschakelaars met elektronische componenten.
BIJLAGE VI
Montagehandleiding voor niet voltooide machines
De montagehandleiding voor een niet voltooide machine moet een beschrijving bevatten van de voorwaarden waaraan moet worden voldaan om een correcte assemblage met de uiteindelijke machine mogelijk te maken zonder dat de veiligheid en gezondheid in gevaar worden gebracht.
De handleiding moet worden opgesteld in een officiële taal van de Gemeenschap die aanvaardbaar is voor de fabrikant van de machine waarin de niet voltooide machine wordt ingebouwd of diens gemachtigde.
BIJLAGE VII
A. Technisch dossier voor machines
Deel A beschrijft de procedure voor het samenstellen van het technische dossier. Het technische dossier moet aantonen dat de machine in overeenstemming is met de eisen van de richtlijn. Voorzover dat voor deze beoordeling nodig is, moet het technische dossier ook inzicht verschaffen in het ontwerp, de fabricage en de werking van de machine. Dit technische dossier moet worden opgesteld in één of meer van de officiële Gemeenschapstalen, met uitzondering van de gebruiksaanwijzing van de machine, waarvoor de bijzondere bepalingen van bijlage I, punt 1.7.4.1, gelden.
1. Het technische dossier bevat de volgende elementen:
a)
een constructiedossier bestaande uit:
—
```

