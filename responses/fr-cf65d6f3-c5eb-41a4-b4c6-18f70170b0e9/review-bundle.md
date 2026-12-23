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
  "seconds": 11.8,
  "detail": "run by the remote factory executor at a6e52ca9f271bd012e63cb070922e967ca7250ec"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.9,
  "detail": "run by the remote factory executor at a6e52ca9f271bd012e63cb070922e967ca7250ec"
 }
]
```

## lk-2b19df80-e16a-4db8-9ac3-d0a3b7c1000a

- inputSha256: `a1d27dc717a8d24e201afd2606808e359e68fd85e3f7f5fd13d98b0b93ca6eeb`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-20520b6d24ae42a35cadf1e0 (context), eu-machinery-directive-2006-42/p-16a28afd3f696c8d86e21d8f (cited), eu-machinery-directive-2006-42/p-4c0a365b109f5faf60889055 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2b19df80-e16a-4db8-9ac3-d0a3b7c1000a","kind":"obligation","title":"Machinery unexpected blockage safe clearing","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-16a28afd3f696c8d86e21d8f","quote":"Alle nodige maatregelen moeten worden genomen om het onverwacht blokkeren van bewegende delen die bij het werk zijn betrokken, te verhinderen."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-16a28afd3f696c8d86e21d8f","quote":"Wanneer ondanks deze voorzorgsmaatregelen het waarschijnlijk is dat een blokkering kan optreden, moet waar nodig worden gezorgd dat deze blokkering met de nodige specifieke beschermingsmiddelen en gereedschappen zonder gevaar kan worden verholpen."},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-16a28afd3f696c8d86e21d8f","quote":"Deze specifieke beschermingsmiddelen moeten in de gebruiksaanwijzing en, indien mogelijk, op de machine zelf worden vermeld, met een beschrijving van het gebruik ervan."}],"actor":{"text":"Machinery designer/manufacturer","evidenceIds":["e1","e2","e3"]},"action":{"text":"Take measures against unexpected blockage of working moving parts; where blockage remains likely, provide specific protection and tools as necessary to enable safe clearing, identify them in instructions and where possible on machine.","evidenceIds":["e1","e2","e3"]},"limitations":["Verify Belgian implementation and transition to Regulation 2023/1230. Product-design duties are not automatically employer inspection duties.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-56a1e8d4-a8d1-42b7-9c3e-ace8f13b000c

- inputSha256: `dc53fce8902c44c6860ba7b853c40f48ebf90073e5e5451364d11e01cb6ca278`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-43266a902fd890552970d989 (context), eu-machinery-directive-2006-42/p-0e1800d9f796e8464e77d84d (cited), eu-machinery-directive-2006-42/p-06b60c2787da4c26788d3313 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-56a1e8d4-a8d1-42b7-9c3e-ace8f13b000c","kind":"obligation","title":"Machinery vibration risk minimisation","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-0e1800d9f796e8464e77d84d","quote":"De machine moet zodanig zijn ontworpen en gebouwd dat risico's voortvloeiend uit door de machine veroorzaakte trillingen tot een minimum worden teruggebracht, rekening houdend met de vooruitgang van de techniek en de beschikbaarheid van middelen om trillingen te verminderen, in het bijzonder bij de bron."}],"actor":{"text":"Machinery designer/manufacturer","evidenceIds":["e1"]},"action":{"text":"Minimise machine-generated vibration risks taking account of technical progress and vibration reduction means, especially at source.","evidenceIds":["e1"]},"limitations":["Verify Belgian implementation and transition to Regulation 2023/1230. Product-design duties are not automatically employer inspection duties.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b

- inputSha256: `6b3bf76182d52549df26ce74dde762ebcc32b3c3d13707909130517d6b4e8c3f`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-4fea486ad3a55f0cdc6cd8c8 (context), eu-machinery-directive-2006-42/p-20520b6d24ae42a35cadf1e0 (cited), eu-machinery-directive-2006-42/p-16a28afd3f696c8d86e21d8f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b","kind":"obligation","title":"Machinery stability and anchoring","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-20520b6d24ae42a35cadf1e0","quote":"De machine, haar onderdelen en toebehoren moeten voldoende stabiliteit bezitten opdat kantelen, omvallen of onbeheerste verplaatsingen worden vermeden tijdens het vervoeren, monteren, demonteren en elke andere handeling waarbij de machine betrokken is."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-20520b6d24ae42a35cadf1e0","quote":"Als de vorm van de machine zelf of de bedoelde installatie, onvoldoende stabiliteit bieden, moeten passende verankeringsmiddelen worden ingebouwd, die in de gebruiksaanwijzing moeten zijn aangegeven."}],"actor":{"text":"Machinery designer/manufacturer","evidenceIds":["e1","e2"]},"action":{"text":"Ensure stability during transport, assembly, dismantling and other operations; integrate appropriate anchoring and identify in instructions where machine shape or intended installation does not provide sufficient stability.","evidenceIds":["e1","e2"]},"limitations":["Verify Belgian implementation and transition to Regulation 2023/1230. Product-design duties are not automatically employer inspection duties.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-9b07c3da-a16b-46c8-8d3f-7c9e24b1000c

- inputSha256: `a2b75a71ab2d7c959d49dc1986899fc5fafb6dfa7474a2c28a3179d69e266fc7`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-06b60c2787da4c26788d3313 (context), eu-machinery-directive-2006-42/p-83e0879684a386f15cd6a26a (cited), eu-machinery-directive-2006-42/p-2cb9fcd940e7ce337e75082a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9b07c3da-a16b-46c8-8d3f-7c9e24b1000c","kind":"obligation","title":"Machinery residual energy discharge","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-83e0879684a386f15cd6a26a","quote":"Nadat de krachtbron is afgesloten, moet het mogelijk zijn de in de stroomkringen van de machine overblijvende of opgeslagen energie zonder gevaar voor personen af te voeren."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-83e0879684a386f15cd6a26a","quote":"In afwijking van het voorschrift in de vorige alinea's is toegestaan dat bepaalde circuits verbonden blijven met hun krachtbronnen"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-83e0879684a386f15cd6a26a","quote":"In dit geval moeten speciale voorzorgsmaatregelen worden genomen om de veiligheid van de bedieners te waarborgen."}],"actor":{"text":"Machinery designer/manufacturer","evidenceIds":["e1","e2","e3"]},"action":{"text":"Enable safe discharge of remaining or stored circuit energy after power isolation.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Certain circuits may remain connected with special operator safety precautions.","evidenceIds":["e1","e2","e3"]}],"limitations":["Verify Belgian implementation and transition to Regulation 2023/1230. Product-design duties are not automatically employer inspection duties.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-9db02e7c-0c9d-4ad2-91b5-ade8b4e1000f

- inputSha256: `23c00b8e8fe9430198cd32fe7a89e8913ba1f26154ac1af8f0668a9aedac6a1e`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-0ac57ddd7dffb7bcd0f7ed3c (context), eu-machinery-directive-2006-42/p-05c46cf3ffe33895b5a4a6fe (cited), eu-machinery-directive-2006-42/p-ade0229d07a57ae0aa090f7e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9db02e7c-0c9d-4ad2-91b5-ade8b4e1000f","kind":"obligation","title":"Movable machinery guard interlock","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-05c46cf3ffe33895b5a4a6fe","quote":"Beweegbare afschermingen met blokkeervoorziening moeten gecombineerd zijn met een vergrendelinrichting die:"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-05c46cf3ffe33895b5a4a6fe","quote":"voorkomt dat gevaarlijke machinefuncties in werking treden totdat de afscherming gesloten is, en"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-05c46cf3ffe33895b5a4a6fe","quote":"een opdracht tot stopzetting geeft wanneer de afscherming niet meer gesloten is."}],"actor":{"text":"Machinery designer/manufacturer","evidenceIds":["e1","e2","e3"]},"action":{"text":"Interlock movable guards to prevent hazardous machine functions until closed and command stop when no longer closed.","evidenceIds":["e1","e2","e3"]},"limitations":["Verify Belgian implementation and transition to Regulation 2023/1230. Product-design duties are not automatically employer inspection duties.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-b19a7d2c-a6c2-48f1-9bd3-d1e7a3b2000a

- inputSha256: `67ab4af1d1caddb6754f2a508a85bca76e9278af33707f5ca36f2ca62da98db8`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-9b34c4e51d6670b2128d3835 (context), eu-machinery-directive-2006-42/p-0e7ae0c0332a0d8cab440d8a (cited), eu-machinery-directive-2006-42/p-1a7a32eed2e834f69fb9d999 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b19a7d2c-a6c2-48f1-9bd3-d1e7a3b2000a","kind":"obligation","title":"Machinery safe startup and danger zone clearance","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-0e7ae0c0332a0d8cab440d8a","quote":"De bediener moet zich er vanaf iedere bedieningspost van kunnen vergewissen dat er zich geen personen in de gevarenzones bevinden of het bedieningssysteem moet zodanig zijn ontworpen en uitgevoerd dat het inschakelen van de machine wordt verhinderd zolang er zich iemand in de gevarenzone bevindt."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-0e7ae0c0332a0d8cab440d8a","quote":"Wanneer geen van deze mogelijkheden kan worden toegepast, moet voor het inschakelen van de machine een geluids- en/of lichtsignaal worden gegeven."},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-0e7ae0c0332a0d8cab440d8a","quote":"Blootgestelde personen moeten voldoende tijd hebben om de gevarenzone te verlaten of het inschakelen van de machine te verhinderen."}],"actor":{"text":"Manufacturer or authorised representative","evidenceIds":["e1","e2","e3"]},"action":{"text":"Enable operator to check from each control station that nobody is in danger zones, or prevent startup while occupied; where neither is possible, provide acoustic or visual warning and adequate time to leave or prevent startup.","evidenceIds":["e1","e2","e3"]},"limitations":["Verify Belgian implementation and transition to Regulation 2023/1230. Product-design duties are not automatically employer inspection duties.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-c78e0d19-e16a-4db8-9ac3-d0a3b7c1000b

- inputSha256: `37fd42d45f6be1fe4f01eb7f7ecb8a0525fd6fe98a42468e72904514e6278171`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-16a28afd3f696c8d86e21d8f (context), eu-machinery-directive-2006-42/p-4c0a365b109f5faf60889055 (cited), eu-machinery-directive-2006-42/p-0ac57ddd7dffb7bcd0f7ed3c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c78e0d19-e16a-4db8-9ac3-d0a3b7c1000b","kind":"obligation","title":"Machinery transmission guards","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-4c0a365b109f5faf60889055","quote":"Afschermingen ontworpen ter beveiliging van personen tegen de gevaren die worden veroorzaakt door bewegende overbrengingsorganen, moeten:"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-4c0a365b109f5faf60889055","quote":"hetzij vaste afschermingen zijn als bedoeld in punt 1.4.2.1,"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-4c0a365b109f5faf60889055","quote":"hetzij beweegbare afschermingen met blokkeervoorziening als bedoeld in punt 1.4.2.2."}],"actor":{"text":"Machinery designer/manufacturer","evidenceIds":["e1","e2","e3"]},"action":{"text":"Protect people from moving transmission elements with fixed guards or interlocked movable guards.","evidenceIds":["e1","e2","e3"]},"limitations":["Verify Belgian implementation and transition to Regulation 2023/1230. Product-design duties are not automatically employer inspection duties.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a

- inputSha256: `bb444c8b969c72606a2cb670a88eba8fda491b5f8a3229dd980be8f97f455717`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-ade0229d07a57ae0aa090f7e (context), eu-machinery-directive-2006-42/p-43266a902fd890552970d989 (cited), eu-machinery-directive-2006-42/p-0e1800d9f796e8464e77d84d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a","kind":"obligation","title":"Machinery prevention of electrical hazards","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-43266a902fd890552970d989","quote":"Wanneer de machine een stroomvoorziening heeft, moet zij zodanig zijn ontworpen, gebouwd en uitgerust dat alle gevaren in verband met elektriciteit worden of kunnen worden voorkomen."}],"actor":{"text":"Machinery designer/manufacturer","evidenceIds":["e1"]},"action":{"text":"Design, build and equip electrically powered machinery to prevent or enable prevention of all electrical hazards.","evidenceIds":["e1"]},"limitations":["Verify Belgian implementation and transition to Regulation 2023/1230. Product-design duties are not automatically employer inspection duties.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-dfe819c2-73d2-48b6-9fa1-fc7ab2e1000c

- inputSha256: `73bbd74c51665c13a43a514343fc68493c0bbd4ed5418f302b7a371fdc93e1dc`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-4fea486ad3a55f0cdc6cd8c8 (context), eu-machinery-directive-2006-42/p-20520b6d24ae42a35cadf1e0 (cited), eu-machinery-directive-2006-42/p-16a28afd3f696c8d86e21d8f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-dfe819c2-73d2-48b6-9fa1-fc7ab2e1000c","kind":"obligation","title":"Machinery safety maintenance and inspection instructions","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-20520b6d24ae42a35cadf1e0","quote":"In de gebruiksaanwijzing moeten de aard en de frequentie worden vermeld van het onderhoud en de inspecties die om veiligheidsredenen noodzakelijk zijn."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-20520b6d24ae42a35cadf1e0","quote":"Zo nodig dient te worden aangegeven welke onderdelen aan slijtage onderhevig zijn, en welke de criteria voor vervanging zijn."}],"actor":{"text":"Machinery designer/manufacturer","evidenceIds":["e1","e2"]},"action":{"text":"State type and frequency of safety-related maintenance and inspections in instructions; identify wear parts and replacement criteria where necessary.","evidenceIds":["e1","e2"]},"limitations":["Verify Belgian implementation and transition to Regulation 2023/1230. Product-design duties are not automatically employer inspection duties.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-f8e23c19-a6c2-48f1-9bd3-d1e7a3b20009

- inputSha256: `5204da57290de499ae9551beb20afbf72ed55afe18ec290ba0cced4c7d2df29f`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-aaf5961641093c7dc6fe1966 (context), eu-machinery-directive-2006-42/p-5da66a28f104979cea5df6aa (cited), eu-machinery-directive-2006-42/p-9b34c4e51d6670b2128d3835 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f8e23c19-a6c2-48f1-9bd3-d1e7a3b20009","kind":"obligation","title":"Machinery safety-related control system fault tolerance","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-5da66a28f104979cea5df6aa","quote":"De besturingssystemen moeten zodanig ontworpen en gebouwd zijn dat er geen gevaarlijke situaties ontstaan."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-5da66a28f104979cea5df6aa","quote":"zij bestand zijn tegen de normale bedrijfsbelasting en tegen invloeden van buitenaf,"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-5da66a28f104979cea5df6aa","quote":"een storing in de apparatuur of de programmatuur van het besturingssysteem niet tot een gevaarlijke situatie leidt,"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-5da66a28f104979cea5df6aa","quote":"fouten in de besturingslogica niet tot een gevaarlijke situatie leiden,"}],"actor":{"text":"Manufacturer or authorised representative","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Design and construct control systems to avoid hazardous situations, including foreseeable operating loads and external influences, hardware or software faults and control logic errors.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Verify Belgian implementation and transition to Regulation 2023/1230. Product-design duties are not automatically employer inspection duties.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-directive-2006-42 p-20520b6d24ae42a35cadf1e0 (cited by lk-2b19df80-e16a-4db8-9ac3-d0a3b7c1000a, lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b, lk-dfe819c2-73d2-48b6-9fa1-fc7ab2e1000c)

```text
de parameters van de machine mogen niet op een ongecontroleerde wijze veranderen wanneer dit gevaarlijke situaties kan doen ontstaan;
—
het stopzetten van de machine mag niet worden verhinderd indien de opdracht tot stopzetten reeds is gegeven;
—
geen enkel bewegend deel van de machine of geen enkel door de machine vastgehouden stuk mag vallen of worden uitgeworpen;
—
het automatisch of manueel stopzetten van enig bewegend deel mag niet worden gehinderd;
—
de beschermende inrichtingen moeten volkomen functioneel blijven dan wel een opdracht tot stopzetting geven.
1.3. MAATREGELEN TER BEVEILIGING TEGEN MECHANISCHE GEVAREN
1.3.1. Risico van verlies van stabiliteit
De machine, haar onderdelen en toebehoren moeten voldoende stabiliteit bezitten opdat kantelen, omvallen of onbeheerste verplaatsingen worden vermeden tijdens het vervoeren, monteren, demonteren en elke andere handeling waarbij de machine betrokken is.
Als de vorm van de machine zelf of de bedoelde installatie, onvoldoende stabiliteit bieden, moeten passende verankeringsmiddelen worden ingebouwd, die in de gebruiksaanwijzing moeten zijn aangegeven.
1.3.2. Risico van breuken tijdens het gebruik
De verschillende delen van de machine en hun verbindingen moeten bestand zijn tegen de belastingen waaraan zij tijdens het gebruik worden blootgesteld.
De duurzaamheid van de gebruikte materialen moet toereikend zijn voor het soort gebruiksomgeving, dat verwacht wordt door de fabrikant of diens gemachtigde, inzonderheid wat betreft de verschijnselen moeheid, veroudering, corrosie en (af)slijting.
In de gebruiksaanwijzing moeten de aard en de frequentie worden vermeld van het onderhoud en de inspecties die om veiligheidsredenen noodzakelijk zijn. Zo nodig dient te worden aangegeven welke onderdelen aan slijtage onderhevig zijn, en welke de criteria voor vervanging zijn.
Indien ondanks de getroffen voorzorgsmaatregelen gevaar voor scheuring of verwering van betreffende onderdelen blijft bestaan, moeten de betreffende delen zodanig worden aangebracht, gepositioneerd en/of beschermd dat brokstukken worden ingekapseld en gevaarlijke situaties worden vermeden.
Zowel stijve als flexibele leidingen voor fluïda, in het bijzonder hogedrukleidingen, moeten bestand zijn tegen de bedoelde interne en externe spanningen waaraan zij normaal worden blootgesteld; zij moeten stevig zijn bevestigd en/of afgeschermd om er zeker van te zijn dat geen risico door het scheuren wordt gevormd.
Bij automatische toevoer van het te bewerken materiaal naar het gereedschap moet aan de volgende voorwaarden worden voldaan om risico's voor personen te vermijden:
```

### eu-machinery-directive-2006-42 p-16a28afd3f696c8d86e21d8f (cited by lk-2b19df80-e16a-4db8-9ac3-d0a3b7c1000a, lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b, lk-c78e0d19-e16a-4db8-9ac3-d0a3b7c1000b, lk-dfe819c2-73d2-48b6-9fa1-fc7ab2e1000c)

```text
—
wanneer het werktuig in contact raakt met het gereedschap moet het laatstgenoemde zijn normale gebruiksomstandigheden hebben bereikt;
—
wanneer het gereedschap (al dan niet opzettelijk) in werking wordt gesteld en/of stopgezet, moet de aanvoerbeweging en de beweging van het gereedschap gecoördineerd zijn.
1.3.3. Risico's in verband met vallende of uitgeworpen voorwerpen
Er moeten voorzorgsmaatregelen worden genomen om risico's in verband met vallende of uitgeworpen voorwerpen te voorkomen.
1.3.4. Risico's in verband met oppervlakken, scherpe kanten, hoeken
Bereikbare machineonderdelen mogen, voorzover dat in verband met hun functie toegelaten is, geen scherpe kanten en hoeken of ruwe oppervlakken vertonen die gemakkelijk verwondingen kunnen veroorzaken.
1.3.5. Risico's in verband met gecombineerde machines
Wanneer een machine is bedoeld om een aantal verschillende bewerkingen te verrichten, waarbij het werkstuk na iedere bewerking met de hand wordt verwijderd (gecombineerde machine), moet zij zodanig zijn ontworpen en gebouwd dat het mogelijk is ieder deel afzonderlijk te gebruiken zonder dat de overige machinedelen voor de blootgestelde persoon een risico inhouden.
Met het oog hierop moet ieder deel, dat niet volledig is afgeschermd, afzonderlijk in werking gesteld of gestopt kunnen worden.
1.3.6. Risico's in verband met de verschillende bedrijfsomstandigheden
Bij bewerkingen in verschillende gebruiksomstandigheden, moet de machine zodanig zijn ontworpen en gebouwd dat deze gebruiksomstandigheden veilig en betrouwbaar kunnen worden gekozen en ingesteld.
1.3.7. Risico's in verband met de bewegende delen
De bewegende delen van de machine moeten zodanig zijn ontworpen en gebouwd dat wat betreft risico voor aanraking waardoor zich ongelukken zouden kunnen voordoen, wordt voorkomen, of, wanneer risico's blijven bestaan, voorzien zijn van afschermingen of beveiligingsinrichtingen.
Alle nodige maatregelen moeten worden genomen om het onverwacht blokkeren van bewegende delen die bij het werk zijn betrokken, te verhinderen. Wanneer ondanks deze voorzorgsmaatregelen het waarschijnlijk is dat een blokkering kan optreden, moet waar nodig worden gezorgd dat deze blokkering met de nodige specifieke beschermingsmiddelen en gereedschappen zonder gevaar kan worden verholpen.
Deze specifieke beschermingsmiddelen moeten in de gebruiksaanwijzing en, indien mogelijk, op de machine zelf worden vermeld, met een beschrijving van het gebruik ervan.
1.3.8. Keuze van de beveiliging tegen risico's in verband met bewegende delen
Afschermingen of beveiligingsinrichtingen ontworpen om te beschermen tegen risico's veroorzaakt door bewegende delen, moeten worden gekozen op grond van de aard van het risico. De volgende richtsnoeren moeten als hulp worden gehanteerd om de keuze te maken.
1.3.8.1. Bewegende overbrengingsorganen
```

### eu-machinery-directive-2006-42 p-4c0a365b109f5faf60889055 (cited by lk-2b19df80-e16a-4db8-9ac3-d0a3b7c1000a, lk-c78e0d19-e16a-4db8-9ac3-d0a3b7c1000b)

```text
Afschermingen ontworpen ter beveiliging van personen tegen de gevaren die worden veroorzaakt door bewegende overbrengingsorganen, moeten:
—
hetzij vaste afschermingen zijn als bedoeld in punt 1.4.2.1,
—
hetzij beweegbare afschermingen met blokkeervoorziening als bedoeld in punt 1.4.2.2.
Als frequente toegang te verwachten is, zouden beweegbare afschermingen met blokkeervoorziening moeten worden gebruikt.
1.3.8.2. Bewegende delen die voor de bewerking dienen
Afschermingen of beveiligingsinrichtingen ter beveiliging van personen tegen gevaren veroorzaakt door bewegende delen die voor de bewerking dienen, moeten:
—
hetzij vaste afschermingen zijn als bedoeld in punt 1.4.2.1,
—
hetzij beweegbare afschermingen met blokkeervoorziening zijn als bedoeld in punt 1.4.2.2,
—
hetzij beveiligingsinrichtingen zijn als bedoeld in punt 1.4.3,
—
hetzij een combinatie zijn van bovenstaande elementen.
Wanneer echter bepaalde bewegende delen die dienen voor de uitvoering van de werkzaamheden, niet volledig onbereikbaar kunnen worden gemaakt wanneer zij in werking zijn, wegens handelingen die het ingrijpen van de bediener noodzakelijk maken, moeten deze delen worden voorzien van:
—
vaste schermen of beweegbare afschermingen met blokkeervoorziening, waardoor de toegang tot de niet bij het werk gebruikte delen onmogelijk wordt, en
—
```

### eu-machinery-directive-2006-42 p-43266a902fd890552970d989 (cited by lk-56a1e8d4-a8d1-42b7-9c3e-ace8f13b000c, lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a)

```text
Wanneer de machine een stroomvoorziening heeft, moet zij zodanig zijn ontworpen, gebouwd en uitgerust dat alle gevaren in verband met elektriciteit worden of kunnen worden voorkomen.
De veiligheidsdoelstellingen van Richtlijn 73/23/EEG zijn van toepassing op machines. Evenwel vallen de verplichtingen betreffende de overeenstemmingsbeoordeling en het in de handel brengen en/of de inbedrijfstelling van machines, wat betreft de gevaren door elektriciteit, uitsluitend onder de bepalingen van de richtlijn.
1.5.2. Risico's door statische elektriciteit
De machine moet zodanig zijn ontworpen en gebouwd dat accumulatie van elektrostatische lading die gevaar kan opleveren, wordt verhinderd of beperkt, en/of uitgerust met een systeem van massaverbinding.
1.5.3. Risico's ten gevolge van energievoorziening andere dan elektrische
Indien de machine door een andere energiebron dan elektriciteit wordt aangedreven, moet de machine zodanig zijn ontworpen, gebouwd en uitgerust dat alle risico's voortvloeiend uit het gebruik van deze energiebronnen worden voorkomen.
1.5.4. Risico's ten gevolge van montagefouten
Voor de hand liggende fouten bij het monteren of opnieuw monteren van bepaalde onderdelen waardoor risico's kunnen ontstaan, moeten onmogelijk gemaakt worden door het ontwerp en de bouw van deze onderdelen of anders door aanwijzingen op de onderdelen zelf en/of op de behuizing. Dezelfde aanwijzingen moeten zijn aangebracht op de bewegende delen en/of de behuizing ervan, indien men de richting van de beweging moet kennen om risico te voorkomen.
In voorkomend geval moet de gebruiksaanwijzing aanvullende informatie over deze risico's geven.
Indien een gebrekkige aansluiting risico kan opleveren, moeten verkeerde verbindingen uitgesloten zijn door het ontwerp ervan, of, anders, door aanwijzingen op de aan te sluiten elementen en, indien van toepassing, op de aansluitingsmiddelen.
1.5.5. Risico's ten gevolge van extreme temperaturen
Er moeten voorzieningen worden getroffen om elk risico voor verwondingen door aanraking van of geringe afstand tot onderdelen of materialen met een hoge of zeer lage temperatuur te voorkomen.
Tevens moeten de nodige voorzieningen worden getroffen om het risico van het uitwerpen van warm of zeer koud materiaal te voorkomen of er bescherming tegen te bieden.
1.5.6. Risico's door brand
De machine moet zodanig zijn ontworpen en gebouwd dat elk risico van brand of oververhitting, veroorzaakt door de machine zelf of door gassen, vloeistoffen, stofdeeltjes, dampen en andere door de machine geproduceerde of gebruikte stoffen, wordt vermeden.
1.5.7. Risico's door ontploffing
De machine moet zodanig zijn ontworpen en gebouwd dat de machine zelf en de gassen, vloeistoffen, stofdeeltjes, dampen en andere door de machine geproduceerde of gebruikte stoffen geen risico van ontploffing opleveren.
De machine moet, wat betreft de risico's van ontploffing door gebruik in een omgeving met ontploffingsgevaar, in overeenstemming zijn met de specifieke communautaire richtlijnen.
1.5.8. Risico's door geluid
De machine moet zodanig zijn ontworpen en gebouwd dat risico's als gevolg van de emissie van luchtgeluid tot een minimum worden teruggebracht, rekening houdend met de vooruitgang van de techniek en de beschikbaarheid van middelen om geluid te verminderen, in het bijzonder bij de bron.
```

### eu-machinery-directive-2006-42 p-0e1800d9f796e8464e77d84d (cited by lk-56a1e8d4-a8d1-42b7-9c3e-ace8f13b000c, lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a)

```text
Voor de beoordeling van het niveau van de geluidsemissie mag worden uitgegaan van vergelijkbare emissiegegevens voor soortgelijke machines.
1.5.9. Risico's door trillingen
De machine moet zodanig zijn ontworpen en gebouwd dat risico's voortvloeiend uit door de machine veroorzaakte trillingen tot een minimum worden teruggebracht, rekening houdend met de vooruitgang van de techniek en de beschikbaarheid van middelen om trillingen te verminderen, in het bijzonder bij de bron.
Voor de beoordeling van het niveau van de trillingsemissie mag worden uitgegaan van vergelijkbare emissiegegevens voor soortgelijke machines.
1.5.10. Risico's door straling
Ongewenste emissie van straling van de machine moet worden geëlimineerd of verminderd tot een niveau dat geen nadelige gevolgen heeft voor personen.
Functionele emissie van ioniserende straling van de machine moet worden beperkt tot het laagste niveau dat volstaat voor de goede werking van de machine tijdens het installeren, het werken en het schoonmaken. Wanneer er een risico bestaat, moeten de nodige beschermende maatregelen worden genomen.
Iedere functionele emissie van niet-ioniserende straling tijdens het installeren, het werken en het schoonmaken moet worden beperkt tot een niveau dat geen nadelige gevolgen heeft voor personen.
1.5.11. Risico's door uitwendige straling
De machine moet zodanig zijn ontworpen en gebouwd dat uitwendige straling de werking ervan niet kan verstoren.
1.5.12. Risico's door laserstraling
Als laserapparatuur wordt gebruikt, moeten de volgende voorschriften in acht worden genomen:
—
de laserapparatuur op een machine moet zodanig zijn ontworpen en gebouwd dat iedere onopzettelijke straling wordt vermeden,
—
de laserapparatuur op een machine moet zodanig zijn beveiligd dat noch de nuttige straling, noch de straling door reflectie of diffusie, noch de secundaire straling schade aan de gezondheid toebrengt,
—
de optische apparatuur voor de waarneming of het afstellen van de laserapparatuur op een machine moet van dien aard zijn dat de laserstraling geen enkel gevaar voor de gezondheid oplevert.
1.5.13. Risico's door emissie van gevaarlijke materialen en stoffen
De machine moet zodanig zijn ontworpen en gebouwd dat het risico van inademing, inslikken, contact met de huid, ogen en slijmvliezen en penetratie door de huid van gevaarlijke materialen en stoffen die deze produceert, wordt vermeden.
```

### eu-machinery-directive-2006-42 p-06b60c2787da4c26788d3313 (context by lk-56a1e8d4-a8d1-42b7-9c3e-ace8f13b000c, lk-9b07c3da-a16b-46c8-8d3f-7c9e24b1000c)

```text
Indien dergelijke gevaren niet kunnen worden geëlimineerd, moet de machine zijn uitgerust met voorzieningen om gevaarlijke materialen en stoffen op te vangen, af te zuigen, neer te slaan door waterverneveling, te filteren of te behandelen met een andere, even doeltreffende methode.
Wanneer het werkproces niet in een volledig afgesloten ruimte verloopt tijdens de normale werking van de machine, moeten de opvang- en/of afzuigvoorzieningen zich op de plaats bevinden waar zij een maximaal effect sorteren.
1.5.14. Risico om in een machine opgesloten te geraken
De machine moet zijn ontworpen, gebouwd of uitgerust met een voorziening die verhinderd dat een persoon erin opgesloten kan raken of, indien dit niet kan worden voorkomen, voorzien zijn van middelen om hulp te kunnen vragen.
1.5.15. Risico van uitglijden, struikelen of vallen
De delen van de machine waarop voorzien is dat personen zich moeten verplaatsen of staan, moeten zodanig zijn ontworpen en uitgevoerd dat deze personen niet kunnen uitglijden, struikelen of vallen.
Deze delen moeten, in voorkomend geval, voorzien zijn van vaste handgrepen die de gebruikers in staat stellen hun stabiliteit te behouden.
1.5.16. Risico's door blikseminslag
Machines die tegen blikseminslag tijdens het bedrijf moeten worden beschermd, moeten een systeem hebben om de hieruit voortvloeiende elektrische lading naar de aarde te geleiden.
1.6. ONDERHOUD
1.6.1. Onderhoud van de machine
De afstel- en onderhoudspunten moeten zich buiten de gevarenzones bevinden. Afstelling, onderhoud, reparatie en reiniging moeten kunnen plaatsvinden als de machine tot stilstand is gekomen.
Indien aan één of meer van bovenstaande voorwaarden om technische redenen niet kan worden voldaan, moeten maatregelen worden genomen om te waarborgen dat deze verrichtingen veilig kunnen worden uitgevoerd (zie punt 1.2.5).
Voor automatisch werkende machines en indien nodig voor andere machines moet zijn voorzien in een aansluiting voor diagnostische foutopsporingsapparatuur.
Onderdelen van automatisch werkende machines die regelmatig moeten worden verwisseld, moeten zodanig zijn dat eenvoudige en veilige verwijdering en vervanging mogelijk is. Deze onderdelen moeten zodanig bereikbaar zijn dat de desbetreffende taken met de benodigde technische middelen op een aangegeven wijze kunnen worden uitgevoerd.
1.6.2. Toegang tot bedienersposten en plaatsen waar onderhoud wordt verricht
Machines moeten zo ontworpen en gebouwd zijn dat alle plaatsen waar tijdens het bedrijf, de afstelling en het onderhoud van de machine handelingen moeten worden verricht, veilig toegankelijk zijn.
1.6.3. Afsluiten van de krachtbronnen
De machine moet zijn voorzien van inrichtingen waarmee zij van elk van haar krachtbronnen kan worden afgesloten. Deze inrichtingen moeten duidelijk herkenbaar zijn. Zij moeten vergrendeld kunnen worden indien het opnieuw aansluiten een gevaar voor personen zou kunnen opleveren. Deze inrichtingen moeten ook kunnen worden vergrendeld indien de bediener niet vanaf alle plaatsen die hij kan bereiken, kan controleren of de krachtbron nog altijd ontkoppeld is.
Bij machines die via een stekerverbinding van elektrische energie kunnen worden voorzien, volstaat het de stekker uit te trekken, mits de bediener vanaf alle plaatsen die hij kan bereiken, kan controleren of de stekker nog steeds uitgetrokken is.
```

### eu-machinery-directive-2006-42 p-4fea486ad3a55f0cdc6cd8c8 (context by lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b, lk-dfe819c2-73d2-48b6-9fa1-fc7ab2e1000c)

```text
De gekozen bedienings- of bedrijfsmodus moet voorrang hebben op alle andere bedienings- of bedrijfsmodi, met uitzondering van de noodstopinrichting.
Als de machine is ontworpen en gebouwd om gebruikt te worden volgens verschillende bedienings- of bedrijfsmodi, waarbij verschillende beschermingsmaatregelen en/of werkwijzen vereist zijn, moet de machine voorzien zijn van een in elke stand vergrendelbare functiekeuzeschakelaar. Elke positie van de functiekeuzeschakelaar moet duidelijk herkenbaar zijn en mag slechts met één bedienings- of bedrijfsmodus verbonden zijn.
Om het gebruik van bepaalde functies van de machine tot bepaalde categorieën bedieners te beperken, mag de keuzeschakelaar door andere middelen worden vervangen.
Als de machine voor bepaalde handelingen moet kunnen functioneren met een verplaatste of verwijderde afscherming en/of een uitgeschakelde beveiligingsinrichting, moet de functiekeuzeschakelaar voor de bedienings- of bedrijfsmodus tegelijkertijd:
—
alle andere bedienings- of bedrijfsmodi uitschakelen;
—
de werking van gevaarlijke functies uitsluitend mogelijk maken door middel van bedieningsorganen die onafgebroken moeten worden bediend;
—
de werking van gevaarlijke functies alleen mogelijk maken in omstandigheden met een verminderd risico en daarbij elk gevaar ingevolge aan elkaar geschakelde regelingen voorkomen;
—
de werking van gevaarlijke functies door gewilde of ongewilde invloed op de sensoren van de machine, onmogelijk maken.
Indien aan deze vier voorwaarden niet gelijktijdig kan worden voldaan, moet de functiekeuzeschakelaar andere beschermingsvoorzieningen in werking stellen, die zijn ontworpen en gebouwd om een veilige werkruimte te garanderen.
Verder moet de bediener vanaf de bedieningspost het functioneren van de onderdelen waarop hij invloed uitoefent, kunnen beheersen.
1.2.6. Defecten in de energievoorziening
Een onderbreking, het herstel na een onderbreking of een schommeling van welke aard ook in de energievoorziening van de machine, mag niet tot gevaarlijke situaties leiden.
Bijzondere aandacht moet worden besteed aan de volgende punten:
—
de machine mag zich niet onverwacht in werking stellen,
—
```

### eu-machinery-directive-2006-42 p-83e0879684a386f15cd6a26a (cited by lk-9b07c3da-a16b-46c8-8d3f-7c9e24b1000c)

```text
Nadat de krachtbron is afgesloten, moet het mogelijk zijn de in de stroomkringen van de machine overblijvende of opgeslagen energie zonder gevaar voor personen af te voeren.
In afwijking van het voorschrift in de vorige alinea's is toegestaan dat bepaalde circuits verbonden blijven met hun krachtbronnen, teneinde bijvoorbeeld bepaalde delen op hun plaats te houden, bepaalde informatie te behouden, het inwendige te verlichten enz. In dit geval moeten speciale voorzorgsmaatregelen worden genomen om de veiligheid van de bedieners te waarborgen.
1.6.4. Handelingen van de bediener
De machine moet zodanig zijn ontworpen, gebouwd en uitgerust dat de noodzaak voor ingrijpen door de bediener beperkt is. Wanneer tussenkomst van de bediener onvermijdelijk is, moet het mogelijk zijn deze ingreep eenvoudig en veilig uit te voeren.
1.6.5. Reiniging van inwendige delen
De machine moet zodanig zijn ontworpen en gebouwd dat de inwendige delen van de machine die gevaarlijke stoffen of preparaten hebben bevat, kunnen worden gereinigd zonder dat in de inwendige delen behoeft te worden binnengegaan; ook een noodzakelijke ontstopping moet van buitenaf kunnen worden uitgevoerd. Indien het binnengaan in de inwendige delen onmogelijk te vermijden is, moet de machine zodanig ontworpen en gebouwd zijn dat het reinigen veilig kan geschieden.
1.7. INFORMATIE
1.7.1. Informatie en waarschuwingen op de machine
Informatie en waarschuwingen op de machine moeten bij voorkeur worden verstrekt in de vorm van gemakkelijk te begrijpen symbolen of pictogrammen. Schriftelijke of mondelinge informatie en waarschuwingen moeten worden gesteld in de officiële taal (of talen) van de Gemeenschap die overeenkomstig het Verdrag kunnen worden bepaald door de lidstaat waar de machine op de markt zal worden gebracht en/of zal worden in bedrijf gesteld en kunnen desgevraagd vergezeld gaan van versies in een andere officiële taal (of talen) van de Gemeenschap die de bedieners begrijpen.
1.7.1.1. Informatie en informatiesystemen
De informatie die nodig is voor het bedienen van een machine, moet in een ondubbelzinnige en gemakkelijk te begrijpen vorm worden verstrekt. Zij mag niet zo uitgebreid zijn dat te hoge eisen aan de bediener worden gesteld.
Beeldschermen en andere interactieve middelen voor de communicatie tussen de bediener en de machine moeten gemakkelijk te begrijpen en te gebruiken zijn.
1.7.1.2. Alarminrichtingen
Wanneer de veiligheid of de gezondheid van personen in gevaar kan komen door de gebrekkige werking van een zonder toezicht werkende machine, moet deze machine zijn uitgerust met een inrichting die een passend geluids- of lichtsignaal geeft.
Indien de machine is uitgerust met alarminrichtingen, moeten de signalen ondubbelzinnig zijn en gemakkelijk kunnen worden opgemerkt. De bediener moet mogelijkheden hebben om te controleren of deze alarminrichtingen te allen tijde goed werken.
De voorschriften van specifieke communautaire richtlijnen inzake kleuren en veiligheidssignalen moeten worden toegepast.
1.7.2. Waarschuwing voor restrisico's
Indien ondanks de maatregelen die eigen zijn aan een veilig ontwerp, de genomen beschermingsmaatregelen en bijkomende voorzieningen gevaren, blijven bestaan, moeten de nodige waarschuwingen, met inbegrip van alarminrichtingen, worden voorzien.
1.7.3. Markering op machines
Op elke machine moeten zichtbaar, duidelijk leesbaar en onuitwisbaar ten minste de volgende gegevens zijn aangebracht:
```

### eu-machinery-directive-2006-42 p-2cb9fcd940e7ce337e75082a (context by lk-9b07c3da-a16b-46c8-8d3f-7c9e24b1000c)

```text
—
de firmanaam en het volledige adres van de fabrikant en, in voorkomend geval, diens gemachtigde;
—
de aanduiding van de machine;
—
de CE-markering (zie bijlage III);
—
de serie- of typeaanduiding;
—
het serienummer, voorzover toegekend;
—
het bouwjaar, dat wil zeggen het jaar waarin het fabricageproces is afgerond.
Het is verboden de machine te ante- dan wel postdateren wanneer de CE-markering wordt aangebracht.
Als een machine ontworpen en gebouwd is om in een potentieel explosieve omgeving te worden gebruikt, moet dit eveneens worden vermeld.
Op de machine moet tevens alle informatie wat betreft de aard ervan worden vermeld die noodzakelijk is voor een veilig gebruik. Deze informatie is onderworpen aan de eisen genoemd in punt 1.7.1.
Wanneer een onderdeel van de machine tijdens het gebruik ervan met behulp van hijs- of hefwerktuigen moet worden verplaatst, moet de massa van dit onderdeel leesbaar, onuitwisbaar en ondubbelzinnig worden aangegeven.
1.7.4. Gebruiksaanwijzing
Bij iedere machine moet een gebruiksaanwijzing zijn gevoegd in de officiële Gemeenschapstaal (of talen) van de lidstaat waar de machine op de markt wordt gebracht en/of in bedrijf gesteld.
De bij de machine gevoegde gebruiksaanwijzing moet een „oorspronkelijke gebruiksaanwijzing” of een „vertaling van de oorspronkelijke gebruiksaanwijzing” zijn; in het laatste geval moet bij de vertaling een „oorspronkelijke gebruiksaanwijzing” zijn gevoegd.
In afwijking hiervan hoeven onderhoudsinstructies die bestemd zijn voor gespecialiseerd personeel dat in zeggenschap werkt van de fabrikant of diens gemachtigde, slechts in één door dat personeel begrepen taal van de Gemeenschap te worden verstrekt.
```

### eu-machinery-directive-2006-42 p-0ac57ddd7dffb7bcd0f7ed3c (context by lk-9db02e7c-0c9d-4ad2-91b5-ade8b4e1000f, lk-c78e0d19-e16a-4db8-9ac3-d0a3b7c1000b)

```text
instelbare afschermingen als bedoeld in punt 1.4.2.3, waardoor de toegang beperkt wordt tot de bij de werkzaamheden gebruikte bewegende delen waarvan de toegang nodig is.
1.3.9. Risico's ten gevolge van niet-gecontroleerde bewegingen
Wanneer een machinedeel tot stilstand is gebracht, moet iedere verschuiving vanuit die stilstandpositie door ongeacht welke andere oorzaak dan het hanteren van de bedieningsorganen, worden voorkomen of dusdanig zijn dat ze geen enkel gevaar oplevert.
1.4. VEREISTE KENMERKEN VAN DE AFSCHERMINGEN EN BEVEILIGINGSINRICHTINGEN
1.4.1. Algemene eisen
Afschermingen en beveiligingsinrichtingen:
—
moeten stevig zijn uitgevoerd,
—
moeten stevig op hun plaats worden gehouden,
—
mogen geen bijkomende gevaren met zich brengen,
—
mogen niet op eenvoudige wijze omzeild of buiten werking gesteld kunnen worden,
—
moeten voldoende ver van de gevarenzone verwijderd zijn,
—
moeten het zicht op het verloop van het werk zo min mogelijk belemmeren, en
—
moeten de noodzakelijke werkzaamheden voor het aanbrengen en/of vervangen van de gereedschappen en voor de onderhoudswerkzaamheden mogelijk maken, waarbij de toegang nauwlettend wordt beperkt tot de sector waar het werk moet worden verricht, zo mogelijk zonder dat de afscherming moet worden verwijderd of de beveiligingsinrichting moet worden uitgeschakeld.
```

### eu-machinery-directive-2006-42 p-05c46cf3ffe33895b5a4a6fe (cited by lk-9db02e7c-0c9d-4ad2-91b5-ade8b4e1000f)

```text
Tevens moeten de afschermingen, voorzover mogelijk, bescherming bieden tegen het wegspringen of vallen van materialen of voorwerpen en tegen de emissies voortgebracht door de machine.
1.4.2. Bijzondere eisen voor afschermingen
1.4.2.1. Vaste afschermingen
Vaste afschermingen moeten zodanig zijn bevestigd dat zij alleen met behulp van gereedschappen kunnen worden geopend of verwijderd.
Bij demontage moeten de bevestigingsmiddelen met de afschermingen of de machine verbonden blijven.
Waar mogelijk, mogen afschermingen niet zonder hun bevestigingsmiddelen op hun plaats kunnen blijven.
1.4.2.2. Beweegbare afschermingen met blokkeervoorziening
Beweegbare afschermingen met blokkeervoorziening moeten:
—
wanneer geopend, zoveel mogelijk met de machine verbonden blijven,
—
zodanig worden ontworpen en gebouwd dat ze enkel met een opzettelijke handeling kunnen worden afgesteld.
Beweegbare afschermingen met blokkeervoorziening moeten gecombineerd zijn met een vergrendelinrichting die:
—
voorkomt dat gevaarlijke machinefuncties in werking treden totdat de afscherming gesloten is, en
—
een opdracht tot stopzetting geeft wanneer de afscherming niet meer gesloten is.
Wanneer het mogelijk is dat een bediener de gevarenzone bereikt voordat het risico dat voortvloeit uit de gevaarlijke machinefuncties is geweken, moeten de beweegbare afschermingen met blokkeervoorziening niet alleen met een vergrendelinrichting, maar ook met een voorziening voor het vergrendelen van de afscherming worden gecombineerd die:
—
voorkomt dat gevaarlijke machinefuncties in werking treden voordat de afscherming gesloten en vergrendeld is, en
```

### eu-machinery-directive-2006-42 p-ade0229d07a57ae0aa090f7e (context by lk-9db02e7c-0c9d-4ad2-91b5-ade8b4e1000f, lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a)

```text
—
de afscherming gesloten en vergrendeld houdt totdat het risico van verwonding door de gevaarlijke machinefuncties is geweken.
Beweegbare afschermingen met blokkeervoorziening moeten zodanig worden ontworpen dat het ontbreken van of een defect aan een van de onderdelen het op gang brengen van gevaarlijke machinefuncties verhindert of gevaarlijke machinefuncties tot stilstand brengt.
1.4.2.3. Instelbare afschermingen die de toegang beperken
Instelbare afschermingen die de toegang beperken tot de bewegende delen die voor de werkzaamheden strikt noodzakelijk zijn, moeten:
—
afhankelijk van de aard van de te verrichten werkzaamheden, met de hand of automatisch instelbaar zijn,
—
gemakkelijk kunnen worden ingesteld zonder het gebruik van gereedschap.
1.4.3. Bijzondere eisen voor beveiligingsinrichtingen
Beveiligingsinrichtingen moeten zodanig worden ontworpen en ingebouwd in het besturingssysteem dat:
—
de bewegende delen niet in beweging kunnen worden gesteld zolang zij binnen het bereik van de bediener zijn;
—
personen de bewegende delen tijdens de beweging niet kunnen bereiken, en
—
het ontbreken van of een defect aan een van de onderdelen het op gang brengen verhindert of de bewegende delen tot stilstand brengt.
De veiligheidsvoorzieningen moeten enkel met een opzettelijke handeling kunnen worden ingesteld.
1.5. RISICO'S INGEVOLGE ANDERE GEVAREN
1.5.1. Risico ten gevolge van de elektriciteitsvoorziening
```

### eu-machinery-directive-2006-42 p-9b34c4e51d6670b2128d3835 (context by lk-b19a7d2c-a6c2-48f1-9bd3-d1e7a3b2000a, lk-f8e23c19-a6c2-48f1-9bd3-d1e7a3b20009)

```text
—
redelijkerwijs voorzienbare menselijke fouten gedurende de werking niet tot een gevaarlijke situatie leiden.
Bijzondere aandacht moet worden besteed aan de volgende punten:
—
de machine mag zich niet onverwacht in werking stellen,
—
de parameters van de machine mogen niet op een ongecontroleerde wijze veranderen wanneer dit tot gevaarlijke situaties kan leiden,
—
het stopzetten van de machine mag niet worden verhinderd indien de opdracht tot stopzetten reeds is gegeven,
—
geen enkel bewegend deel van de machine of geen enkel door de machine vastgehouden stuk mag vallen of worden uitgeworpen,
—
het automatisch of manueel stopzetten van enig bewegend deel mag niet worden gehinderd,
—
de beschermingsinrichtingen moeten volkomen functioneel blijven dan wel een opdracht tot stopzetten geven,
—
de veiligheidsgerelateerde elementen van het besturingssysteem moeten op een coherente wijze gelden voor een samenstel van machines en/of niet voltooide machines.
Bij draadloze bediening wordt de machine automatisch stopgezet wanneer er geen correcte besturingssignalen worden ontvangen; dit is ook het geval wanneer de communicatie is weggevallen.
1.2.2. Bedieningsorganen
De bedieningsorganen moeten:
```

### eu-machinery-directive-2006-42 p-0e7ae0c0332a0d8cab440d8a (cited by lk-b19a7d2c-a6c2-48f1-9bd3-d1e7a3b2000a)

```text
—
duidelijk zichtbaar en herkenbaar zijn en, waar nodig, voorzien zijn van pictogrammen,
—
zodanig zijn geplaatst dat de bediening veilig, zonder aarzeling of tijdverlies en zonder misverstand kan geschieden,
—
zodanig zijn ontworpen dat er een logisch verband bestaat tussen de beweging van het bedieningsorgaan en het bewerkstelligde effect,
—
buiten de gevarenzones geplaatst zijn, behalve wanneer dit voor bepaalde bedieningsorganen, zoals noodstoporganen of hangende bedieningsstations, nodig is,
—
zodanig geplaatst zijn dat hun bediening geen extra risico met zich meebrengt,
—
zodanig zijn ontworpen of beveiligd dat het beoogde effect, indien dat gevaar kan opleveren, uitsluitend door een opzettelijke handeling kan plaatsvinden,
—
zodanig zijn vervaardigd dat zij aan de voorzienbare krachten kunnen weerstaan. Bijzondere aandacht moet worden geschonken aan de noodstopvoorzieningen, die sterk belast kunnen worden.
Als een bedieningsorgaan zodanig is ontworpen en gebouwd dat er verschillende handelingen mee kunnen worden verricht, dat wil zeggen dat de werking ervan niet eenduidig is, moet duidelijk worden aangegeven welke handeling is gekozen en moet deze keuze zo nodig worden bevestigd.
De bedieningsorganen moeten zodanig zijn uitgevoerd dat, rekening houdend met de ergonomische beginselen, de opstelling, het bereik en de bedieningsweerstand verenigbaar zijn met de te verrichten handeling.
De machine moet zijn voorzien van signalerings- en aanwijsinrichtingen die noodzakelijk zijn voor een veilige werking. De bediener moet deze signalen en aanwijzingen vanaf de bedieningspost kunnen waarnemen.
De bediener moet zich er vanaf iedere bedieningspost van kunnen vergewissen dat er zich geen personen in de gevarenzones bevinden of het bedieningssysteem moet zodanig zijn ontworpen en uitgevoerd dat het inschakelen van de machine wordt verhinderd zolang er zich iemand in de gevarenzone bevindt.
Wanneer geen van deze mogelijkheden kan worden toegepast, moet voor het inschakelen van de machine een geluids- en/of lichtsignaal worden gegeven. Blootgestelde personen moeten voldoende tijd hebben om de gevarenzone te verlaten of het inschakelen van de machine te verhinderen.
Zo nodig moeten voorzieningen worden getroffen om zeker te stellen dat de machine uitsluitend vanaf bedieningsposten in een of meer vooraf bepaalde zones of plaatsen kan worden bediend.
```

### eu-machinery-directive-2006-42 p-1a7a32eed2e834f69fb9d999 (context by lk-b19a7d2c-a6c2-48f1-9bd3-d1e7a3b2000a)

```text
Wanneer er meer dan één bedieningspost is, moet het besturingssysteem zodanig zijn ontworpen dat bij gebruik van één van de posten het gebruik van de overige posten onmogelijk wordt, met uitzondering van stopinrichtingen en noodstops.
Wanneer een machine twee of meer bedienersposten heeft, moet iedere post voorzien zijn van alle noodzakelijke bedieningsorganen, zonder dat de bedieners elkaar hinderen of in een gevaarlijke situatie brengen.
1.2.3. In werking stellen
Het in werking stellen van een machine mag alleen kunnen geschieden door een opzettelijk verrichte handeling met een hiervoor bestemd bedieningsorgaan.
Dezelfde eis geldt wanneer:
—
de machine opnieuw in werking wordt gesteld na een stilstand, ongeacht de oorzaak daarvan;
—
een belangrijke wijziging in de bedrijfsomstandigheden wordt bewerkstelligd.
Voorzover dit niet tot een gevaarlijke situatie leidt, mag het opnieuw in werking stellen of het wijzigen van de bedrijfsomstandigheden geschieden door een opzettelijk verrichte handeling met een ander orgaan dan het hiervoor bestemde bedieningsorgaan.
Bij machines die werken in automatische modus mag het in werking stellen, het opnieuw in werking stellen na een stilstand of het wijzigen van de bedrijfsomstandigheden, zonder ingreep kunnen plaatsvinden als dit geen gevaarlijke situatie oplevert.
Wanneer een machine door meer dan één bedieningsorgaan in werking kan worden gesteld, en de bedieners elkaar daardoor in gevaar kunnen brengen, moeten aanvullende inrichtingen worden aangebracht om dit risico uit te sluiten. Wanneer het om veiligheidsredenen nodig is de machine volgens een specifieke volgorde in werking te stellen en/of stop te zetten, moeten er inrichtingen zijn die waarborgen dat deze handelingen in de correcte volgorde worden uitgevoerd.
1.2.4. Stopzetting
1.2.4.1. Normale stopzetting
Een machine moet zijn voorzien van een bedieningsorgaan waarmee zij op veilige wijze volledig kan worden stopgezet.
Elke bedienerspost moet zijn voorzien van een bedieningsorgaan waarmee, naar gelang van de bestaande gevaren, hetzij alle functies van de machine, hetzij een aantal daarvan kunnen worden stilgelegd, zodat de machine in veilige toestand wordt gebracht.
De stopopdracht aan de machine moet voorrang hebben op opdrachten voor het in werking stellen.
Wanneer de machine of de gevaarlijke functies ervan tot stilstand zijn gekomen, moet de energievoorziening van de betrokken aandrijvingen worden onderbroken.
1.2.4.2. Operationele stop
Wanneer om operationele redenen een stopopdracht de energievoorziening van de aandrijvingen niet onderbreekt, dient de stoptoestand bewaakt en gehandhaafd te worden.
```

### eu-machinery-directive-2006-42 p-aaf5961641093c7dc6fe1966 (context by lk-f8e23c19-a6c2-48f1-9bd3-d1e7a3b20009)

```text
—
zodanig zijn ontworpen dat dergelijke bevestigingspunten kunnen worden aangebracht, of
—
een vorm hebben die gemakkelijke bevestiging van standaard hijs- en hefgereedschap mogelijk maakt.
Wanneer de machine of een van de samenstellende delen daarvan met de hand wordt verplaatst, moeten deze:
—
hetzij gemakkelijk verplaatsbaar zijn,
—
hetzij uitgerust om veilig te kunnen worden opgepakt en verplaatst.
Bijzondere voorzieningen moeten worden getroffen voor het hanteren van gereedschappen en/of onderdelen van machines die gevaarlijk zouden kunnen zijn, zelfs als deze een gering gewicht hebben.
1.1.6. Ergonomie
Onder de beoogde gebruiksomstandigheden moeten hinder, vermoeidheid en fysieke en psychische belasting waarmee de bediener wordt geconfronteerd tot het minimum beperkt blijven, met inachtneming van ergonomische beginselen zoals:
—
het rekening houden met de verscheidenheid aan fysieke afmetingen, kracht en uithoudingsvermogen van de bedieners,
—
het voorhanden zijn van voldoende ruimte opdat de bediener zijn lichaamsdelen vrijelijk kan bewegen,
—
het vermijden dat de machine het werktempo bepaalt,
—
het vermijden dat langdurige concentratie is vereist,
```

### eu-machinery-directive-2006-42 p-5da66a28f104979cea5df6aa (cited by lk-f8e23c19-a6c2-48f1-9bd3-d1e7a3b20009)

```text
—
het aanpassen van het raakvlak tussen mens en machine op de te voorziene eigenschappen van de bedieners.
1.1.7. Bedienerspost
De bedienerspost moet zo zijn ontworpen en gebouwd dat ieder risico door uitlaatgassen en/of zuurstofgebrek wordt vermeden.
Indien de machine bedoeld is om te worden gebruikt in een gevaarlijke omgeving die risico's voor de gezondheid of de veiligheid van de bediener vertoont, dan wel indien de machine zelf een gevaarlijke omgeving creëert, moet er met passende middelen voor worden gezorgd dat de bediener in goede arbeidsomstandigheden werkt en beschermd is tegen alle voorzienbare gevaren.
In voorkomend geval, moet de werkplek van een deugdelijke cabine zijn voorzien, die zo moet zijn ontworpen, gebouwd en/of uitgerust dat aan de bovengenoemde eisen wordt voldaan. De uitgang moet een snelle ontruiming mogelijk maken. Bovendien moet, in voorkomend geval, een nooduitgang worden voorzien in een andere richting dan de gewone uitgang.
1.1.8. Zitplaats
In voorkomend geval en wanneer de arbeidsomstandigheden dit toelaten, moeten de bedieningsposten die een integrerend deel van de machine uitmaken, zo ontworpen zijn dat zitplaatsen kunnen worden geïnstalleerd.
Indien het de bedoeling is dat de bediener tijdens het werk zit en indien de bedieningspost een integrerend deel van de machine uitmaakt, moet op de machine een zitplaats zijn aangebracht.
De zitplaats voor de bediener moet hem de mogelijkheid bieden een stabiele positie te behouden. Bovendien moeten de zitplaats en de afstand tussen de zitplaats en de bedieningsorganen kunnen worden aangepast aan de bediener.
Als de machine aan trillingen onderhevig is, moet de zitplaats zodanig zijn ontworpen en gebouwd dat het doorgeven van trillingen aan de bediener zoveel als redelijkerwijs mogelijk is, wordt beperkt. De verankering van de zitplaats moet tegen alle mogelijke belastingen bestand zijn. Indien zich onder de voeten van de bediener geen vloer bevindt, moet deze kunnen gebruikmaken van voetsteunen met een stroeve bekleding.
1.2. BESTURINGSSYSTEMEN
1.2.1. Veiligheid en betrouwbaarheid van de besturingssystemen
De besturingssystemen moeten zodanig ontworpen en gebouwd zijn dat er geen gevaarlijke situaties ontstaan. Meer bepaald moeten zij zodanig ontworpen en gebouwd zijn dat:
—
zij bestand zijn tegen de normale bedrijfsbelasting en tegen invloeden van buitenaf,
—
een storing in de apparatuur of de programmatuur van het besturingssysteem niet tot een gevaarlijke situatie leidt,
—
fouten in de besturingslogica niet tot een gevaarlijke situatie leiden,
```

