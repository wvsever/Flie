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
  "seconds": 9.0,
  "detail": "run by the remote factory executor at 067f3f23d36323452820746a1f7c5063b7d03034"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.5,
  "detail": "run by the remote factory executor at 067f3f23d36323452820746a1f7c5063b7d03034"
 }
]
```

## lk-51a3a63c-fd07-47e3-a86b-5fa0056b8344

- inputSha256: `26e4de933d53a43dca6ca0fc8da6588fba1561c482e1c946d646179126891da2`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-0207dc2c42e231aae5b29786 (context), eu-regulation-2017-1151/p-f650ad588c19d791004175cc (cited), eu-regulation-2017-1151/p-18e58373b45689e8839d1189 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-51a3a63c-fd07-47e3-a86b-5fa0056b8344","kind":"obligation","title":"Regulation 2017/1151 Annex I Appendix 8b: road-load report worst-case vehicle","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-f650ad588c19d791004175cc","quote":"Indien geen interpolatie: ongunstigste voertuig (wat energievraag betreft) moet worden beschreven"}],"actor":{"text":"Actor preparing the applicable road-load test report.","evidenceIds":["e1"]},"action":{"text":"Describe the worst-case vehicle with respect to energy demand where interpolation is not used.","evidenceIds":["e1"]},"limitations":["Annex I Appendix 8b point 2. Test-report documentation criterion only, not a general procurement or vehicle-use restriction.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-6ac863fc-875e-4e72-a1c9-30ca9e480001

- inputSha256: `3aca44156db735513d8e92efb11e99985041c74bf01a27c858f9af152dfe99cb`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-08a12801b0401fb0fc0d79a5 (context), eu-regulation-2017-1151/p-0aa58b5cec77e8d379f4544c (cited), eu-regulation-2017-1151/p-478c6cded2971035ffef104b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6ac863fc-875e-4e72-a1c9-30ca9e480001","kind":"obligation","title":"RDE test vehicle mechanical condition and mileage","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-0aa58b5cec77e8d379f4544c","quote":"Het voertuig, met inbegrip van de emissiegerelateerde componenten, moet zich in goede mechanische staat bevinden, ingereden zijn en vóór de test ten minste 3 000 km hebben afgelegd. De kilometerstand en de ouderdom van het voor RDE-tests gebruikte voertuig moeten worden geregistreerd."}],"actor":{"text":"RDE test operator","evidenceIds":["e1"]},"action":{"text":"Use an appropriately run-in vehicle in good mechanical condition including emissions components, with at least 3,000 km travelled before testing; record mileage and age.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6ac863fc-875e-4e72-a1c9-30ca9e480005

- inputSha256: `365ab2cac2fb8a1ceb2a45a511ccd80beaccb388fa4c6bffcbf178d8c5f80401`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-478c6cded2971035ffef104b (context), eu-regulation-2017-1151/p-b0d67ac378babe032b69c7f1 (cited), eu-regulation-2017-1151/p-a2498edb6bd3f27f5bbcad55 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6ac863fc-875e-4e72-a1c9-30ca9e480005","kind":"threshold","title":"RDE urban speed class average","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-b0d67ac378babe032b69c7f1","quote":"De gemiddelde snelheid (inclusief perioden van stilstand) in de snelheidsklasse „stad” moet tussen 15 en 40 km/h bedragen."}],"actor":{"text":"RDE trip planner and test operator","evidenceIds":["e1"]},"action":{"text":"Ensure mean speed including stationary periods in the urban speed class is between 15 and 40 km/h.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6ac863fc-875e-4e72-a1c9-30ca9e480008

- inputSha256: `0588ac3966481c6b92971ab946844da8c3a224da292cea9d40fea38e97cb295d`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-b0d67ac378babe032b69c7f1 (context), eu-regulation-2017-1151/p-a2498edb6bd3f27f5bbcad55 (cited), eu-regulation-2017-1151/p-087b5777ebbd67a9ef9eb17a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6ac863fc-875e-4e72-a1c9-30ca9e480008","kind":"obligation","title":"RDE uninterrupted sampling following engine stall","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-a2498edb6bd3f27f5bbcad55","quote":"Als de motor tijdens de test afslaat, mag deze opnieuw worden gestart, maar de bemonstering en gegevensregistratie mogen niet worden onderbroken."}],"actor":{"text":"RDE test operator","evidenceIds":["e1"]},"action":{"text":"The engine may be restarted after a stall, but sampling and data recording must not be interrupted.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6ac863fc-875e-4e72-a1c9-30ca9e480009

- inputSha256: `3b6e87feccb3f389e466119a403703b88c734285ae84a13d9db8e4799dda38e2`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-a2498edb6bd3f27f5bbcad55 (context), eu-regulation-2017-1151/p-087b5777ebbd67a9ef9eb17a (cited), eu-regulation-2017-1151/p-adf506ba81d24b0a035b9945 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6ac863fc-875e-4e72-a1c9-30ca9e480009","kind":"prohibition","title":"RDE trip data integrity","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-087b5777ebbd67a9ef9eb17a","quote":"Om de gegevensintegriteit te bewaren, is het niet toegestaan om gegevens van verschillende RDE-ritten te combineren in één gegevensreeks of om gegevens van een RDE-rit te wijzigen of te verwijderen, behalve in uitdrukkelijk in deze bijlage genoemde gevallen."}],"actor":{"text":"RDE data processor","evidenceIds":["e1"]},"action":{"text":"Do not combine data from different RDE trips into a single series, or modify or delete trip data, except where expressly permitted in the annex.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6c50e9b3-2d48-4ef7-a3f1-89b7cde6210a

- inputSha256: `745e5f9e800dc551d8ccc05e7a176dade040bf4bb32ff07bb627338c495a3ff9`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-b2471563ba346e3545e0b719 (context), eu-regulation-2017-1151/p-b96a17ccb5038e3e55b5c733 (cited), eu-regulation-2017-1151/p-c58b31d4628b84f4fc5db0ac (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6c50e9b3-2d48-4ef7-a3f1-89b7cde6210a","kind":"obligation","title":"RDE urban test distance calculation","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-b96a17ccb5038e3e55b5c733","quote":"Het aantal routepunten van 1 m die overeenstemmen met de stedelijke gegevensreeksen moet worden geïntegreerd en omgezet in km"}],"actor":{"text":"RDE elevation and urban-distance calculation procedure","evidenceIds":["e1"]},"action":{"text":"Integrate the corresponding one-metre urban route points and convert them into kilometres.","evidenceIds":["e1"]},"quantities":[{"text":"Route-point spacing 1 m; output km.","evidenceIds":["e1"]}],"limitations":["Technical type-approval/test requirement, not a routine construction fleet operator obligation. Check the actual annex and referenced provisions, vehicle category, transitional dates and authentic amending texts. Mechanical article labels are not annex identifiers.","Unreviewed research; no effective period or final applicability decision asserted."]}
```

## lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000c

- inputSha256: `58344c3fdd503a315dd2428e657c5ef517264410468725780817a3d09d5f6480`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-5c4221d6f38a98f779221889 (context), eu-regulation-2017-1151/p-a7206639b90f7b1f654a9710 (cited), eu-regulation-2017-1151/p-162f7435aa26d49ec978acbe (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000c","kind":"obligation","title":"Recording engine-off instantaneous measurements","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-a7206639b90f7b1f654a9710","quote":"Eventuele metingen van momentane emissies of het uitlaatgasdebiet die zijn verkregen terwijl de verbrandingsmotor is uitgeschakeld, worden geregistreerd in het gegevensuitwisselingsdossier."}],"actor":{"text":"RDE data recording procedure","evidenceIds":["e1"]},"action":{"text":"Record any instantaneous emissions or exhaust flow measurements obtained while the combustion engine is switched off in the data exchange file.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000e

- inputSha256: `f881eb67113fc38836e501894b4bbe2511acffb1c421b2b3a606908f133d1447`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-31d0a49136b86a12f18dd18b (context), eu-regulation-2017-1151/p-0f270d7a385fcfce0eed7259 (cited), eu-regulation-2017-1151/p-6192dfe80d87899647d750d8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000e","kind":"reference","title":"Reference fuel test dispute procedure","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-0f270d7a385fcfce0eed7259","quote":"Bij geschillen moeten de in EN ISO 4259 beschreven procedures voor het oplossen van geschillen en voor de interpretatie van de resultaten op basis van de precisie van de testmethode worden toegepast."}],"actor":{"text":"Parties to a reference fuel testing dispute","evidenceIds":["e1"]},"action":{"text":"Apply EN ISO 4259 procedures for resolving disputes and interpreting results based on the test method precision.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0003

- inputSha256: `c7968dc6a06b11a112b46fbad294863048f2fa9ebe5cded88af2bebbf3bfdfc7`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-4921378d4d4d070203ba8974 (context), eu-regulation-2017-1151/p-75306e194111175ca4fd90df (cited), eu-regulation-2017-1151/p-12efbbf696f5a1e0ba8f7ccf (context)

```json
{"schemaVersion":"1.1.0","id":"lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0003","kind":"obligation","title":"Regulation 2017/1151 Annex I Appendix 3: type-approval information document","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-75306e194111175ca4fd90df","quote":"De onderstaande gegevens moeten, voor zover van toepassing, in drievoud worden verstrekt en vergezeld gaan van een inhoudsopgave."},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-75306e194111175ca4fd90df","quote":"Indien de systemen, onderdelen of technische eenheden elektronisch gestuurde functies hebben, moeten gegevens over de prestaties worden verstrekt."}],"actor":{"text":"Applicant preparing the covered type-approval information document.","evidenceIds":["e1"]},"action":{"text":"Provide applicable data in triplicate with a table of contents, and performance data for electronically controlled functions.","evidenceIds":["e1","e2"]},"limitations":["Appendix 3 model information document; drawings and photographs also have specified presentation requirements. Not an ordinary construction company document retention duty.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0004

- inputSha256: `c762ff8e6d81999b31a182902d024ca0debbe03d35aabec67f01e1b6d4de579d`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-c42c1f7f9540763438b527ae (context), eu-regulation-2017-1151/p-e082469abc19d445beb59503 (cited), eu-regulation-2017-1151/p-ecfaad8dd33ef1b19a82a9f6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0004","kind":"obligation","title":"Regulation 2017/1151 Annex I Appendix 3: optional equipment affecting dimensions","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-e082469abc19d445beb59503","quote":"Optionele uitrusting die van invloed is op de afmetingen van het voertuig moet worden gespecificeerd."}],"actor":{"text":"Applicant preparing type-approval information.","evidenceIds":["e1"]},"action":{"text":"Specify optional equipment affecting vehicle dimensions.","evidenceIds":["e1"]},"limitations":["Appendix 3 explanatory note 7. Distinguish vehicle type-approval documentation from rules for vehicle modifications and road use.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0005

- inputSha256: `e039f30a628af205e8f36a85448fa0f81a9b9b22dcf0b6c4ba6b5908f6783ee5`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-e082469abc19d445beb59503 (context), eu-regulation-2017-1151/p-ecfaad8dd33ef1b19a82a9f6 (cited), eu-regulation-2017-1151/p-911a3bc8009fd29ed1b8b0d4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0005","kind":"reference","title":"Regulation 2017/1151 Annex I Appendix 3: driver mass and liquid fill assumptions","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-ecfaad8dd33ef1b19a82a9f6","quote":"De massa van de bestuurder wordt op 75 kg gesteld."},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-ecfaad8dd33ef1b19a82a9f6","quote":"De systemen waarin zich vloeistof bevindt (behalve dat voor afvalwater, dat leeg moet blijven), worden tot 100 % van de door de fabrikant gespecificeerde inhoud gevuld."}],"actor":{"text":"Actor preparing the specified vehicle mass information.","evidenceIds":["e1"]},"action":{"text":"Use the prescribed driver mass and liquid-fill assumptions, keeping waste-water systems empty.","evidenceIds":["e1","e2"]},"quantities":[{"text":"75 kg driver mass and 100% specified liquid capacity, subject to waste-water exception.","evidenceIds":["e1","e2"]}],"limitations":["Appendix 3 explanatory note h. Do not treat these as actual vehicle weight or permissible loading; separately check category-specific exclusions and definitions.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-b19c3a84-527e-4e31-bf65-1408eac20009

- inputSha256: `099b715c34d0bd675ff05ab5ce4cef6ec7958bd3d53d70d05830b15355c3912a`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-0f270d7a385fcfce0eed7259 (context), eu-regulation-2017-1151/p-6192dfe80d87899647d750d8 (cited), eu-regulation-2017-1151/p-acc1197a59fabf9ac5d9600a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b19c3a84-527e-4e31-bf65-1408eac20009","kind":"prohibition","title":"Reference fuel prohibited intentional metallic additives","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-6192dfe80d87899647d750d8","quote":"Fosfor-, ijzer-, mangaan- of loodhoudende verbindingen mogen niet opzettelijk aan deze referentiebrandstof worden toegevoegd."}],"actor":{"text":"Reference fuel supplier or test operator","evidenceIds":["e1"]},"action":{"text":"Do not intentionally add compounds containing phosphorus, iron, manganese or lead to the specified reference fuel.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE testing, data evaluation or type approval requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicability, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-regulation-2017-1151 p-0207dc2c42e231aae5b29786 (context by lk-51a3a63c-fd07-47e3-a86b-5fa0056b8344)

```text
ONDERWERP
Bepaling van de wegbelasting van het voertuig /...
Identificatienummer(s) van de wegbelastingfamilie
:
Geteste voertuig
Merk
:
Type
:
CONCLUSIE
Het geteste voertuig voldoet aan de in het onderwerp genoemde voorschriften.
PLAATS:
DD/MM/JJJJ
1. BETROKKEN VOERTUIG(EN)
Betrokken merk(en)
:
Betrokken type(n)
:
Handelsbenaming
:
```

### eu-regulation-2017-1151 p-f650ad588c19d791004175cc (cited by lk-51a3a63c-fd07-47e3-a86b-5fa0056b8344)

```text
Maximumsnelheid (km/h)
:
Aangedreven as(sen)
:
2. BESCHRIJVING VAN GETESTE VOERTUIG(EN)
Indien geen interpolatie: ongunstigste voertuig (wat energievraag betreft) moet worden beschreven
2.1. Windtunnelmethode
In combinatie met
:
dynamometer met platte riemen of rollenbank
2.1.1. Algemeen
Windtunnel
Rollenbank
HR
LR
HR
LR
Merk
Type
Versie
```

### eu-regulation-2017-1151 p-18e58373b45689e8839d1189 (context by lk-51a3a63c-fd07-47e3-a86b-5fa0056b8344)

```text
Energievraag tijdens een volledige WLTC-cyclus van klasse 3 (kJ)
Afwijking van productiereeks
—
—
Afstand (km)
—
—
Of (in geval van wegbelastingmatrixfamilie):
Merk
:
Type
:
Versie
:
Energievraag tijdens een volledige WLTC-cyclus (kJ)
:
Afwijking van productiereeks
:
Afstand (km)
:
```

### eu-regulation-2017-1151 p-08a12801b0401fb0fc0d79a5 (context by lk-6ac863fc-875e-4e72-a1c9-30ca9e480001)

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

### eu-regulation-2017-1151 p-0aa58b5cec77e8d379f4544c (cited by lk-6ac863fc-875e-4e72-a1c9-30ca9e480001)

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

### eu-regulation-2017-1151 p-478c6cded2971035ffef104b (context by lk-6ac863fc-875e-4e72-a1c9-30ca9e480001, lk-6ac863fc-875e-4e72-a1c9-30ca9e480005)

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

### eu-regulation-2017-1151 p-b0d67ac378babe032b69c7f1 (cited by lk-6ac863fc-875e-4e72-a1c9-30ca9e480005, lk-6ac863fc-875e-4e72-a1c9-30ca9e480008)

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

### eu-regulation-2017-1151 p-a2498edb6bd3f27f5bbcad55 (cited by lk-6ac863fc-875e-4e72-a1c9-30ca9e480005, lk-6ac863fc-875e-4e72-a1c9-30ca9e480008, lk-6ac863fc-875e-4e72-a1c9-30ca9e480009)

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

### eu-regulation-2017-1151 p-087b5777ebbd67a9ef9eb17a (cited by lk-6ac863fc-875e-4e72-a1c9-30ca9e480008, lk-6ac863fc-875e-4e72-a1c9-30ca9e480009)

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

### eu-regulation-2017-1151 p-adf506ba81d24b0a035b9945 (context by lk-6ac863fc-875e-4e72-a1c9-30ca9e480009)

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

### eu-regulation-2017-1151 p-31d0a49136b86a12f18dd18b (context by lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000e)

```text
mg/l
0,30 (7)
EN 15487
ASTM D 3231
Watergehalte
vol. %
—
0,3
ASTM E 1064
EN 15489
Hoeveelheid anorganische chloriden
mg/l
—
1
ISO 6227 — EN 15492
pHe
6,50
9
ASTM D 6423
EN 15490
```

### eu-regulation-2017-1151 p-0f270d7a385fcfce0eed7259 (cited by lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000e, lk-b19c3a84-527e-4e31-bf65-1408eac20009)

```text
Koperstripcorrosie (3 uur bij 50 °C)
classificatie
klasse 1
EN ISO 2160
Zuurgraad (als azijnzuur CH3COOH)
massa %
0,005
ASTM D 1613
EN 15491
mg/l
40
Koolstof-waterstofverhouding
rapport
Koolstof-zuurstofverhouding
rapport
(1)
De in de specificaties vermelde waarden zijn "reële waarden". De grenswaarden zijn vastgesteld aan de hand van ISO 4259, "Petroleum products - Determination and application of precision data in relation to methods of test", terwijl voor het vastleggen van een minimumwaarde rekening is gehouden met een minimumverschil van 2R boven nul. Bij het vaststellen van een maximum- en minimumwaarde was het gebruikte minimumverschil 4R (R = reproduceerbaarheid). Ondanks deze maatregel, die om technische redenen noodzakelijk is, moet de brandstoffabrikant streven naar een nulwaarde als de voorgestelde maximumwaarde 2R bedraagt, en naar de gemiddelde waarde als maximum- en minimumgrenswaarden worden vermeld. Indien moet worden nagegaan of een brandstof al dan niet aan de specificatievoorschriften voldoet, moet ISO 4259 worden toegepast.
(2)
Bij geschillen moeten de in EN ISO 4259 beschreven procedures voor het oplossen van geschillen en voor de interpretatie van de resultaten op basis van de precisie van de testmethode worden toegepast.
(3)
```

### eu-regulation-2017-1151 p-6192dfe80d87899647d750d8 (cited by lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000e, lk-b19c3a84-527e-4e31-bf65-1408eac20009)

```text
Bij nationale geschillen over het zwavelgehalte moet een beroep worden gedaan op hetzij EN ISO 20846, hetzij EN ISO 20884 overeenkomstig de verwijzing in de nationale bijlage bij EN 228.
(4)
Het eigenlijke zwavelgehalte van de voor de test van type 6 gebruikte brandstof rapporteren.
(5)
Ethanol die aan de specificatie van EN 15376 voldoet, is de enige zuurstofhoudende verbinding die opzettelijk aan deze referentiebrandstof moet worden toegevoegd.
(6)
Het gehalte aan loodvrije benzine mag worden bepaald als 100 min de som van het percentage water en alcoholen.
(7)
Fosfor-, ijzer-, mangaan- of loodhoudende verbindingen mogen niet opzettelijk aan deze referentiebrandstof worden toegevoegd.
BIJLAGE X
Gereserveerd
▼M5
BIJLAGE XI
Boorddiagnosesystemen (obd-systemen) voor motorvoertuigen
1. INLEIDING
1.1. In deze bijlage worden de functionele aspecten van boorddiagnosesystemen (OBD-systemen) ter beheersing van de emissies van motorvoertuigen beschreven.
2. ALGEMENE EISEN
Voor deze bijlage gelden de voorschriften voor OBD-systemen in punt 6.8 van VN-Reglement nr. 154.
3. ADMINISTRATIEVE BEPALINGEN BETREFFENDE GEBREKEN VAN OBD-SYSTEMEN
3.1. De administratieve bepalingen voor gebreken van OBD-systemen zoals vermeld in artikel 6, lid 2, zijn die van punt 4 van bijlage C5 bij VN-Reglement nr. 154, met de volgende uitzonderingen:
```

### eu-regulation-2017-1151 p-4921378d4d4d070203ba8974 (context by lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0003)

```text
Niet van toepassing
(1)
Alleen als er een verbrandingsmotor in werking is tijdens een geldige test van type 1 bij ontlading voor de controle van de conformiteit van de productie.
De berekening van de vereiste aanvullende waarden voor het controleren van de conformiteit van de productie van het elektriciteitsverbruik van PEV’s en OVC-HEV’s is beschreven in aanhangsel 8 van bijlage B8 bij VN-Reglement nr. 154.
4.1.8. In geval van non-conformiteit is artikel 51 van Verordening (EU) 2018/858 van toepassing.
4.2.6. Voertuigen uitgerust met eco-innovaties
4.2.6.1. In het geval van een voertuigtype dat uitgerust is met een of meer eco-innovaties in de zin van artikel 11 van Verordening (EU) 2019/631 ( 11 ) voor voertuigen van categorie M1 of N1 wordt de conformiteit van de productie wat de eco-innovaties betreft aangetoond door de aanwezigheid van de juiste, desbetreffende eco-innovatie(s) te controleren.
4.5. Controle van de conformiteit van het voertuig voor een test van type 3
4.5.1. Een eventuele controle van de test van type 3 moet worden uitgevoerd volgens de volgende voorschriften:
4.5.1.1. Wanneer de goedkeuringsinstantie constateert dat de productiekwaliteit onvoldoende lijkt, wordt een willekeurig voertuig uit de familie genomen en aan de in bijlage V beschreven tests onderworpen.
4.5.1.2. De productie wordt geacht in conformiteit te zijn indien dit voertuig voldoet aan de voorschriften van de in bijlage V beschreven tests.
4.5.1.3. Indien het geteste voertuig niet voldoet aan de voorschriften van punt 4.5.1.1 worden nog eens vier willekeurige voertuigen uit dezelfde familie genomen en onderworpen aan de in bijlage V beschreven tests. De tests kunnen worden uitgevoerd op voertuigen die niet meer dan 15 000 km zijn ingereden en waaraan geen aanpassingen zijn aangebracht.
4.5.1.4. De productie wordt geacht in conformiteit te zijn indien ten minste drie voertuigen voldoen aan de voorschriften van de in bijlage V beschreven tests.
▼M6 —————
▼M5 —————
▼M5
Aanhangsel 3
MODEL
INLICHTINGENFORMULIER Nr. …
BETREFFENDE EG-TYPEGOEDKEURING VAN EEN VOERTUIG WAT EMISSIES BETREFT
```

### eu-regulation-2017-1151 p-75306e194111175ca4fd90df (cited by lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0003)

```text
De onderstaande gegevens moeten, voor zover van toepassing, in drievoud worden verstrekt en vergezeld gaan van een inhoudsopgave. Eventuele tekeningen worden op een passende schaal met voldoende details in A4-formaat of tot dat formaat gevouwen verstrekt. Op eventuele foto’s moeten voldoende details te zien zijn.
Indien de systemen, onderdelen of technische eenheden elektronisch gestuurde functies hebben, moeten gegevens over de prestaties worden verstrekt.
0
ALGEMEEN
0.1.
Merk (handelsnaam van de fabrikant): ……
0.2.
Type: ……
0.2.1.
Handelsbenaming(en) (indien beschikbaar): ……
0.2.2.1.
Toegestane parameterwaarden voor het gebruik van de emissie-, verbruik- en/of bereikwaarden van het basisvoertuig bij meerfasentypegoedkeuring (bereik vermelden, indien van toepassing):
Feitelijke massa van het uiteindelijke voertuig (in kg): ……
Technisch toelaatbare maximummassa van het uiteindelijke voertuig in beladen toestand (in kg): ……
Frontale oppervlak van het uiteindelijke voertuig (in cm2): ……
Rolweerstand (kg/t): ……
Dwarsdoorsnede van de luchtinlaat van de grille aan de voorkant (in cm2): ……….
0.2.3.
Identificatienummers van de familie:
0.2.3.1.
```

### eu-regulation-2017-1151 p-12efbbf696f5a1e0ba8f7ccf (context by lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0003)

```text
Interpolatiefamilie: ……
0.2.3.2.
ATCT-familie(s): ……
0.2.3.3.
PEMS-familie. ……
0.2.3.4.
Wegbelastingfamilie
0.2.3.4.1.
Wegbelastingfamilie van VH: ……
0.2.3.4.2.
Wegbelastingfamilie van VL: ……
0.2.3.4.3.
In de interpolatiefamilie toepasselijke wegbelastingfamilies: ……
0.2.3.5.
Wegbelastingmatrixfamilie(s): ……
0.2.3.6.
Periodieke-regeneratiefamilie(s): ……
0.2.3.7.
Verdampingstestfamilie(s): ……
0.2.3.8.
```

### eu-regulation-2017-1151 p-c42c1f7f9540763438b527ae (context by lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0004)

```text
DIVERSEN
12.10.
Voorzieningen of systemen met door de bestuurder selecteerbare modi die van invloed zijn op CO2-emissies, brandstofverbruik, elektriciteitsverbruik en/of gereguleerde emissies en die geen overheersende modus hebben: ja/nee (1)
12.10.1.
Test met ladingbehoud (indien van toepassing) (vermelden voor elk(e) voorziening of systeem)
12.10.1.0.
Overheersende modus met ladingbehoud: ja/nee (1)
12.10.1.0.1.
Overheersende modus met ladingbehoud: … (indien van toepassing)
12.10.1.1.
Gunstigste modus: … (indien van toepassing)
12.10.1.2.
Ongunstigste modus: … (indien van toepassing)
12.10.1.3.
Modus waarmee het voertuig de referentietestcyclus kan volgen: … (indien geen overheersende modus onder CS-omstandigheden en slechts één modus in staat is de referentietestcyclus te volgen)
12.10.2.
Test met ontlading (indien van toepassing) (vermelden voor elk(e) voorziening of systeem)
12.10.2.0.
Overheersende modus met ontlading: ja/nee (1)
12.10.2.0.1.
```

### eu-regulation-2017-1151 p-e082469abc19d445beb59503 (cited by lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0004, lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0005)

```text
Overheersende modus met ontlading: … (indien van toepassing)
12.10.2.1.
Modus met het hoogste energieverbruik: … (indien van toepassing)
12.10.2.2.
Modus waarmee het voertuig de referentietestcyclus kan volgen: (indien geen overheersende modus met ontlading en slechts één modus in staat is de referentietestcyclus te volgen)
12.10.3.
Test van type 1 (indien van toepassing)(vermelden voor elk(e) voorziening of systeem)
12.10.3.1.
Gunstigste modus: …
12.10.3.2.
Ongunstigste modus: …
Toelichtingen
(1) Doorhalen wat niet van toepassing is (soms hoeft niets te worden doorgehaald als meerdere antwoorden mogelijk zijn).
(2) Tolerantie aangeven.
(3) Vul de laagste en hoogste waarde voor elke variant in.
(6) —
(7) Optionele uitrusting die van invloed is op de afmetingen van het voertuig moet worden gespecificeerd.
(c) Ingedeeld volgens de definities van artikel 4 van Verordening (EU) 2018/858.
(f) Indien de ene uitvoering een normale cabine en de andere een slaapcabine heeft, moeten de massa’s en afmetingen van beide uitvoeringen worden vermeld.
(g) ISO-norm 612: 1978 — Road vehicles — Dimensions of motor vehicles and towed vehicles — Terms and definitions.
```

### eu-regulation-2017-1151 p-ecfaad8dd33ef1b19a82a9f6 (cited by lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0004, lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0005)

```text
(h) De massa van de bestuurder wordt op 75 kg gesteld.
De systemen waarin zich vloeistof bevindt (behalve dat voor afvalwater, dat leeg moet blijven), worden tot 100 % van de door de fabrikant gespecificeerde inhoud gevuld.
De in de punten 2.6, b), en 2.6.1, b), bedoelde gegevens hoeven niet te worden verstrekt voor voertuigen van de categorieën N2, N3, M2, M3, O3, en O4.
(i) Voor aanhangwagens of opleggers en voor voertuigen waaraan een aanhangwagen of oplegger gekoppeld is die een aanzienlijke verticale belasting uitoefent op de koppelinrichting of de koppelschotel, wordt deze belasting, gedeeld door de standaardversnelling van de zwaartekracht, bij de technisch toelaatbare maximummassa gerekend.
(k) Bij voertuigen die zowel op benzine, diesel enz. als in combinatie met een andere brandstof kunnen rijden, moeten deze rubrieken worden herhaald.
Bij niet-conventionele motoren en systemen moet de fabrikant gegevens verstrekken die gelijkwaardig zijn met de hier gevraagde gegevens.
(l) Dit cijfer moet worden afgerond op het naaste tiende gedeelte van een millimeter.
(m) De waarde wordt berekend met π = 3,1416 en afgerond op de naaste cm3.
(n) Vastgesteld volgens de voorschriften van Verordening (EG) nr. 715/2007 of Verordening (EG) nr. 595/2009, al naar gelang het geval.
(o) Vastgesteld overeenkomstig de voorschriften van Richtlijn 80/1268/EEG van de Raad (PB L 375 van 31.12.1980, blz. 36).
(p) Bij varianten moeten de gevraagde gegevens voor elk van deze varianten worden verstrekt.
(q) Bij aanhangwagens, de door de fabrikant toegestane maximumsnelheid.
(r) PB L 200 van 31.7.2009, blz. 1
(s) PB L 325 van 16.12.2019, blz. 1
(t) Geef voor nominaal volume van isolatiemateriaal en nominaal gewicht van isolatiemateriaal twee decimalen aan. Voor volume van isolatiemateriaal en gewicht van isolatiemateriaal wordt een tolerantie van +/– 10 % gehanteerd. Hoeft niet te worden gedocumenteerd in geval van „nee” in punt 3.2.20.2.5. of punt 3.2.20.2.7.
(w) Eco-innovaties.
(w1) Voeg indien nodig extra rijen toe (één rij per eco-innovatie).
(w2) Nummer van het besluit van de Commissie tot goedkeuring van de eco-innovatie.
(w3) Toegekend in het besluit van de Commissie tot goedkeuring van de eco-innovatie.
(w4) Indien met instemming van de typegoedkeuringsinstantie in plaats van de testcyclus van type 1 een modelleringsmethode wordt toegepast, moet hier de waarde worden vermeld die met de modelleringsmethode wordt verkregen.
```

### eu-regulation-2017-1151 p-911a3bc8009fd29ed1b8b0d4 (context by lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0005)

```text
(w5) Som van de CO2-emissiebesparingen van alle afzonderlijke eco-innovaties.
Aanhangsel 3a
DOCUMENTATIEPAKKETTEN
Formeel documentatiepakket
De fabrikant kan een formeel documentatiepakket gebruiken voor meerdere emissietypegoedkeuringen. Het formele documentatiepakket bevat de volgende informatie:
Punt
Toelichting
1. Emissietypegoedkeuringsnummer(s)
Lijst van emissietypegoedkeuringsnummer(s) waarop deze BES-AES-verklaring betrekking heeft:
inclusief TG-referentie, software-referentie, kalibratienummer, controlesommen van elke versie en van elke relevante regeleenheid, bijvoorbeeld voor motor en/of nabehandeling.
Methode van lezing van software en kalibratieversie
Bv. uitleg van scaninstrument
2. Basisemissiestrategieën (BES)
BES x
Beschrijving van strategie x
BES y
Beschrijving van strategie y
3. Aanvullende emissiestrategieën (AES)
Beschrijving van AES
Hiërarchische verhoudingen tussen AES: welke AES voorrang heeft indien er meer dan één is
```

### eu-regulation-2017-1151 p-acc1197a59fabf9ac5d9600a (context by lk-b19c3a84-527e-4e31-bf65-1408eac20009)

```text
3.2. De verwijzing naar de „OBD-grenswaarden” in punt 4.2.2 van bijlage C5 bij VN-Reglement nr. 154 wordt gelezen als een verwijzing naar de OBD-grenswaarden in tabel 4A van punt 6.8.2 van VN-Reglement nr. 154.
3.3. Punt 4.6, tweede alinea, van bijlage C5 bij VN-Reglement nr. 154 wordt als volgt gelezen:
„De typegoedkeuringsinstantie deelt haar beslissing mee om een verzoek in verband met een gebrek te accepteren overeenkomstig artikel 6, lid 2.”.
4. TECHNISCHE VEREISTEN
Voor deze bijlage gelden de definities, voorschriften en tests voor OBD-systemen in de punten 3.10, 4, 5.10, 6.8 en bijlage C5 bij VN-Reglement nr. 154. De prestatievoorschriften tijdens het gebruik zijn gespecificeerd in aanhangsel 1.
Aanhangsel 1
PRESTATIES TIJDENS HET GEBRUIK
1.1. Algemene voorschriften
De technische voorschriften en specificaties zijn die van aanhangsel 1 van bijlage 11 bij VN/ECE-Reglement nr. 83, met de in de punten 1.1.1 tot en met 1.1.6 beschreven uitzonderingen en extra voorschriften.
1.1.1. De voorschriften van bijlage 11, aanhangsel 1, punt 7.1.5, bij VN/ECE-Reglement nr. 83 worden als volgt gelezen:
Voor nieuwe typegoedkeuringen en nieuwe voertuigen geldt tot drie jaar na de in artikel 10, leden 4 en 5, van Verordening (EG) nr. 715/2007 genoemde data een IUPR van ten minste 0,1 voor de in punt 3.3.4.7 van bijlage 11 bij VN/ECE-Reglement nr. 83 voorgeschreven bewakingsfunctie.
1.1.2. De voorschriften van bijlage 11, aanhangsel 1, punt 7.1.7, bij VN/ECE-Reglement nr. 83 worden als volgt gelezen:
De fabrikant toont tegenover de goedkeuringsinstantie en, op verzoek, tegenover de Commissie aan dat alle bewakingsfuncties die overeenkomstig bijlage 11, aanhangsel 1, punt 7.6, bij VN/ECE-Reglement nr. 83 door het OBD-systeem moeten worden gemeld, aan deze statistische voorwaarden voldoen, zulks uiterlijk 18 maanden nadat het eerste voertuigtype met IUPR binnen een OBD-familie in de handel is gebracht en vervolgens om de 18 maanden. Daartoe moet voor OBD-families met meer dan 1 000 registraties in de Unie, die tijdens de bemonsteringsperiode worden bemonsterd, de in bijlage II beschreven procedure worden toegepast, onverminderd bijlage 11, aanhangsel 1, punt 7.1.9, bij VN/ECE-Reglement nr. 83.
Behalve de voorschriften van bijlage II en ongeacht het resultaat van de in punt 2 van bijlage II beschreven controle, past de instantie die de goedkeuring heeft verleend, de in aanhangsel 1 van bijlage II beschreven controle van de conformiteit tijdens het gebruik voor IUPR toe in een passend aantal willekeurig bepaalde gevallen. „In een passend aantal willekeurig bepaalde gevallen” wil zeggen dat deze maatregel een afschrikkingseffect heeft op niet-naleving van de voorschriften van punt 3 van deze bijlage of op het verstrekken van gemanipuleerde, valse of niet-representatieve gegevens voor de controle. Als geen bijzondere omstandigheden gelden en geen bijzondere omstandigheden door de typegoedkeuringsinstanties kunnen worden aangetoond, wordt de aselecte toepassing van de controle van de conformiteit tijdens het gebruik op 5 % van de OBD-families waarvoor typegoedkeuring is verleend, toereikend geacht voor de naleving van dit voorschrift. Daartoe kunnen de typegoedkeuringsinstanties regelingen treffen met de fabrikant om dubbele tests van een bepaalde OBD-familie te beperken, zolang deze regelingen geen afbreuk doen aan het afschrikkingseffect van de controle van de conformiteit tijdens het gebruik door de typegoedkeuringsinstantie zelf op niet-naleving van de voorschriften van punt 3 van deze bijlage. Gegevens die in het kader van monitoringtestprogramma’s door de lidstaten zijn verzameld, mogen voor de controles van de conformiteit tijdens het gebruik worden aangewend. Op verzoek verstrekken de typegoedkeuringsinstanties de Commissie en andere typegoedkeuringsinstanties gegevens over de uitgevoerde controles en aselecte controles van de conformiteit tijdens het gebruik, inclusief over de toegepaste methoden om te bepalen in welke gevallen de aselecte controle van de conformiteit tijdens het gebruik wordt uitgevoerd.
1.1.3. Niet-naleving van de voorschriften van bijlage 11, aanhangsel 1, punt 7.1.6, bij VN/ECE-Reglement nr. 83, vastgesteld door in punt 1.1.2 van dit aanhangsel of in bijlage 11, aanhangsel 1, punt 7.1.9, van VN/ECE-Reglement nr. 83 beschreven tests, wordt beschouwd als inbreuk waarvoor de in artikel 13 van Verordening (EG) nr. 715/2007 vermelde sancties worden opgelegd. Dit belet niet dat dergelijke sancties ook kunnen worden getroffen bij andere inbreuken op andere bepalingen van Verordening (EG) nr. 715/2007 of van deze verordening, waarin niet uitdrukkelijk naar artikel 13 van Verordening (EG) nr. 715/2007 wordt verwezen.
1.1.4. Bijlage 11, aanhangsel 1, punt 7.6.1, bij VN/ECE-Reglement nr. 83 wordt vervangen door:
„7.6.1.
Het OBD-systeem maakt overeenkomstig de in punt 6.5.3.2, onder a), van bijlage C5 bij VN-Reglement nr. 154 melding van het aantal ontstekingscycli en de algemene noemer, alsook van de afzonderlijke tellers en noemers voor de volgende bewakingsfuncties, als die overeenkomstig deze bijlage op het voertuig aanwezig moeten zijn:
a)
katalysatoren (afzonderlijke melding voor elke cilinderrij);
```

