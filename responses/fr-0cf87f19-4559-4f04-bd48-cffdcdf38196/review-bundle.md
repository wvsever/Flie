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
  "seconds": 14.5,
  "detail": "run by the remote factory executor at 4bb247056439eb4027882cbb19ec8263be83c099"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.7,
  "detail": "run by the remote factory executor at 4bb247056439eb4027882cbb19ec8263be83c099"
 }
]
```

## lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b

- inputSha256: `6423775af8adf5d4ce67ce1bb592a97fee124ac310b6bfb6a91a3023f9ea2107`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-0e1800d9f796e8464e77d84d (context), eu-machinery-directive-2006-42/p-06b60c2787da4c26788d3313 (cited), eu-machinery-directive-2006-42/p-83e0879684a386f15cd6a26a (cited), eu-machinery-directive-2006-42/p-2cb9fcd940e7ce337e75082a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b","kind":"obligation","title":"Machinery isolation from energy sources","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-06b60c2787da4c26788d3313","quote":"De machine moet zijn voorzien van inrichtingen waarmee zij van elk van haar krachtbronnen kan worden afgesloten."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-06b60c2787da4c26788d3313","quote":"Deze inrichtingen moeten duidelijk herkenbaar zijn."},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-06b60c2787da4c26788d3313","quote":"Zij moeten vergrendeld kunnen worden indien het opnieuw aansluiten een gevaar voor personen zou kunnen opleveren."},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-06b60c2787da4c26788d3313","quote":"Deze inrichtingen moeten ook kunnen worden vergrendeld indien de bediener niet vanaf alle plaatsen die hij kan bereiken, kan controleren of de krachtbron nog altijd ontkoppeld is."},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-06b60c2787da4c26788d3313","quote":"Bij machines die via een stekerverbinding van elektrische energie kunnen worden voorzien, volstaat het de stekker uit te trekken, mits de bediener vanaf alle plaatsen die hij kan bereiken, kan controleren of de stekker nog steeds uitgetrokken is."},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-83e0879684a386f15cd6a26a","quote":"In afwijking van het voorschrift in de vorige alinea's is toegestaan dat bepaalde circuits verbonden blijven met hun krachtbronnen, teneinde bijvoorbeeld bepaalde delen op hun plaats te houden, bepaalde informatie te behouden, het inwendige te verlichten enz. In dit geval moeten speciale voorzorgsmaatregelen worden genomen om de veiligheid van de bedieners te waarborgen."}],"actor":{"text":"Machinery designer/manufacturer","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Provide clearly identifiable means to isolate each energy source, lockable where reconnection creates danger or isolation cannot be checked from accessible positions.","evidenceIds":["e1","e2","e3","e4","e5"]},"exceptions":[{"text":"Unplugging sufficient for plug-connected machine if operator can check plug remains disconnected from all accessible positions.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"Certain circuits may remain connected to their energy source, for example to hold parts in place, keep information or light the interior, provided special precautions ensure operator safety.","evidenceIds":["e6"]}],"limitations":["Verify Belgian implementation and transition to Regulation 2023/1230. Product-design duties are not automatically employer inspection duties.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-720a9b36-a8d1-42b7-9c3e-ace8f13b000b

- inputSha256: `3ae94ea97ba3035bd886ba91b554ebb37e724c21dbc1a712ae7ff152d2dde06b`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-ade0229d07a57ae0aa090f7e (context), eu-machinery-directive-2006-42/p-43266a902fd890552970d989 (cited), eu-machinery-directive-2006-42/p-0e1800d9f796e8464e77d84d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-720a9b36-a8d1-42b7-9c3e-ace8f13b000b","kind":"obligation","title":"Machinery noise emission minimisation","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-43266a902fd890552970d989","quote":"De machine moet zodanig zijn ontworpen en gebouwd dat risico's als gevolg van de emissie van luchtgeluid tot een minimum worden teruggebracht, rekening houdend met de vooruitgang van de techniek en de beschikbaarheid van middelen om geluid te verminderen, in het bijzonder bij de bron."}],"actor":{"text":"Machinery designer/manufacturer","evidenceIds":["e1"]},"action":{"text":"Minimise airborne noise emission risks taking account of technical progress and noise reduction means, especially at source.","evidenceIds":["e1"]},"limitations":["Verify Belgian implementation and transition to Regulation 2023/1230. Product-design duties are not automatically employer inspection duties.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e

- inputSha256: `960b0ba9f80190c30308aa03d90a1b076ffa2a4ddc4b806f0d68f230de2363be`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-2cb9fcd940e7ce337e75082a (context), eu-machinery-directive-2006-42/p-dfff77513e205385d2080f6f (cited), eu-machinery-directive-2006-42/p-a431b80d0c0a20805d0e8622 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e","kind":"obligation","title":"Machinery instructions foreseeable misuse","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-dfff77513e205385d2080f6f","quote":"De inhoud van de gebruiksaanwijzing moet niet alleen uitgaan van het beoogde gebruik van de machine, maar tevens rekening houden met elk redelijkerwijs voorzienbaar verkeerd gebruik daarvan."}],"actor":{"text":"Machinery manufacturer or authorised representative","evidenceIds":["e1"]},"action":{"text":"Address intended use and all reasonably foreseeable misuse in instructions.","evidenceIds":["e1"]},"limitations":["Verify Belgian implementation and transition to Regulation 2023/1230. Product-design duties are not automatically employer inspection duties.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-ac91b2d7-a6c2-48f1-9bd3-d1e7a3b20008

- inputSha256: `87d13dd0256e1fabf9db748505ef3bec96e655241f7b65c27e5862150b4eecc5`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-aaf5961641093c7dc6fe1966 (context), eu-machinery-directive-2006-42/p-5da66a28f104979cea5df6aa (cited), eu-machinery-directive-2006-42/p-9b34c4e51d6670b2128d3835 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ac91b2d7-a6c2-48f1-9bd3-d1e7a3b20008","kind":"obligation","title":"Machinery operator station exhaust and oxygen safety","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-5da66a28f104979cea5df6aa","quote":"De bedienerspost moet zo zijn ontworpen en gebouwd dat ieder risico door uitlaatgassen en/of zuurstofgebrek wordt vermeden."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-5da66a28f104979cea5df6aa","quote":"Indien de machine bedoeld is om te worden gebruikt in een gevaarlijke omgeving die risico's voor de gezondheid of de veiligheid van de bediener vertoont, dan wel indien de machine zelf een gevaarlijke omgeving creëert, moet er met passende middelen voor worden gezorgd dat de bediener in goede arbeidsomstandigheden werkt en beschermd is tegen alle voorzienbare gevaren."}],"actor":{"text":"Manufacturer or authorised representative","evidenceIds":["e1","e2"]},"action":{"text":"Design and construct operator station to avoid exhaust gas and oxygen deficiency risks; provide suitable protection from foreseeable hazards in dangerous operating environments.","evidenceIds":["e1","e2"]},"limitations":["Verify Belgian implementation and transition to Regulation 2023/1230. Product-design duties are not automatically employer inspection duties.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-b1a7ef62-a16b-46c8-8d3f-7c9e24b1000d

- inputSha256: `ef03c53215d4879d0c5222bd35c920df86f5ae8501eb3a9972cf514bee1054a9`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-83e0879684a386f15cd6a26a (context), eu-machinery-directive-2006-42/p-2cb9fcd940e7ce337e75082a (cited), eu-machinery-directive-2006-42/p-dfff77513e205385d2080f6f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b1a7ef62-a16b-46c8-8d3f-7c9e24b1000d","kind":"obligation","title":"Machinery instructions language","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-2cb9fcd940e7ce337e75082a","quote":"Bij iedere machine moet een gebruiksaanwijzing zijn gevoegd in de officiële Gemeenschapstaal (of talen) van de lidstaat waar de machine op de markt wordt gebracht en/of in bedrijf gesteld."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-2cb9fcd940e7ce337e75082a","quote":"De bij de machine gevoegde gebruiksaanwijzing moet een „oorspronkelijke gebruiksaanwijzing” of een „vertaling van de oorspronkelijke gebruiksaanwijzing” zijn; in het laatste geval moet bij de vertaling een „oorspronkelijke gebruiksaanwijzing” zijn gevoegd."},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-2cb9fcd940e7ce337e75082a","quote":"In afwijking hiervan hoeven onderhoudsinstructies die bestemd zijn voor gespecialiseerd personeel dat in zeggenschap werkt van de fabrikant of diens gemachtigde, slechts in één door dat personeel begrepen taal van de Gemeenschap te worden verstrekt."}],"actor":{"text":"Machinery manufacturer or relevant supplier","evidenceIds":["e1","e2","e3"]},"action":{"text":"Provide instructions in official language(s) of Member State of marketing or commissioning; if translated, accompany translation with original instructions.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Specialised maintenance personnel under manufacturer or representative control may receive maintenance instructions in one EU language understood by them.","evidenceIds":["e1","e2","e3"]}],"limitations":["Verify Belgian implementation and transition to Regulation 2023/1230. Product-design duties are not automatically employer inspection duties.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-b55d03ac-e16a-4db8-9ac3-d0a3b7c10009

- inputSha256: `5054a4c038b25a1246e7c06c78aaafe0be2a30acedeac2d805e8035cc24681f1`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-20520b6d24ae42a35cadf1e0 (context), eu-machinery-directive-2006-42/p-16a28afd3f696c8d86e21d8f (cited), eu-machinery-directive-2006-42/p-4c0a365b109f5faf60889055 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b55d03ac-e16a-4db8-9ac3-d0a3b7c10009","kind":"obligation","title":"Machinery moving-part contact protection","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-16a28afd3f696c8d86e21d8f","quote":"De bewegende delen van de machine moeten zodanig zijn ontworpen en gebouwd dat wat betreft risico voor aanraking waardoor zich ongelukken zouden kunnen voordoen, wordt voorkomen, of, wanneer risico's blijven bestaan, voorzien zijn van afschermingen of beveiligingsinrichtingen."}],"actor":{"text":"Machinery designer/manufacturer","evidenceIds":["e1"]},"action":{"text":"Design moving parts to avoid accidental contact risks or provide guards or protective devices if risks remain.","evidenceIds":["e1"]},"limitations":["Verify Belgian implementation and transition to Regulation 2023/1230. Product-design duties are not automatically employer inspection duties.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-b9e016c3-a8d1-42b7-9c3e-ace8f13b0009

- inputSha256: `a877ed2a3d5e32bf63c9d365b901153bc7e1911ce76a07ab87f2d3196ae6ac13`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-05c46cf3ffe33895b5a4a6fe (context), eu-machinery-directive-2006-42/p-ade0229d07a57ae0aa090f7e (cited), eu-machinery-directive-2006-42/p-43266a902fd890552970d989 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b9e016c3-a8d1-42b7-9c3e-ace8f13b0009","kind":"obligation","title":"Machinery movable guard component failure","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-ade0229d07a57ae0aa090f7e","quote":"Beweegbare afschermingen met blokkeervoorziening moeten zodanig worden ontworpen dat het ontbreken van of een defect aan een van de onderdelen het op gang brengen van gevaarlijke machinefuncties verhindert of gevaarlijke machinefuncties tot stilstand brengt."}],"actor":{"text":"Machinery designer/manufacturer","evidenceIds":["e1"]},"action":{"text":"Design interlocked movable guards so absent or faulty component prevents start or stops hazardous functions.","evidenceIds":["e1"]},"limitations":["Verify Belgian implementation and transition to Regulation 2023/1230. Product-design duties are not automatically employer inspection duties.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-b9e71d3a-e5a1-4bd7-9c32-a9c7d1b20003

- inputSha256: `2b6aa829b6a8a40286ed6ea1cf10b3b5c594e3c4b88320b4ad46f0e837fdf316`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-bcaa06f19095a013db244e84 (context), eu-machinery-directive-2006-42/p-cea84b88bd5c12f44172a338 (cited), eu-machinery-directive-2006-42/p-ce9350e7bf822f5194d77b1c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b9e71d3a-e5a1-4bd7-9c32-a9c7d1b20003","kind":"definition","title":"Machinery lifting accessory definition","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-cea84b88bd5c12f44172a338","quote":"„hijs- of hefgereedschap”: niet vast met de hijs- of hefmachine verbonden onderdeel of uitrustingsstuk voor het hijsen of heffen van een last, dat tussen de machine en de last, of op de last zelf, wordt aangebracht dan wel bestemd is om een integrerend deel van de last uit te maken, en dat afzonderlijk in de handel wordt gebracht."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-cea84b88bd5c12f44172a338","quote":"Stroppen en hun onderdelen worden eveneens als hijs- of hefgereedschappen beschouwd;"}],"actor":{"text":"Manufacturer or supplier evaluating scope","evidenceIds":["e1","e2"]},"action":{"text":"Classify separately marketed components or equipment not attached to lifting machinery, placed between machine and load or on load, or intended to form integral part of load, as lifting accessories where the definition applies; slings and their components are included.","evidenceIds":["e1","e2"]},"limitations":["Verify Belgian implementation and transition to Regulation 2023/1230. Product-design duties are not automatically employer inspection duties.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-d72b6c09-a16b-46c8-8d3f-7c9e24b1000a

- inputSha256: `802e402699e8d03c9d6b7dcaa02490edca7e9a8d6c9f2a0d4fcce57cd33e0933`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-0e1800d9f796e8464e77d84d (context), eu-machinery-directive-2006-42/p-06b60c2787da4c26788d3313 (cited), eu-machinery-directive-2006-42/p-83e0879684a386f15cd6a26a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d72b6c09-a16b-46c8-8d3f-7c9e24b1000a","kind":"obligation","title":"Machinery maintenance outside danger zones","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-06b60c2787da4c26788d3313","quote":"De afstel- en onderhoudspunten moeten zich buiten de gevarenzones bevinden."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-06b60c2787da4c26788d3313","quote":"Afstelling, onderhoud, reparatie en reiniging moeten kunnen plaatsvinden als de machine tot stilstand is gekomen."},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-06b60c2787da4c26788d3313","quote":"Indien aan één of meer van bovenstaande voorwaarden om technische redenen niet kan worden voldaan, moeten maatregelen worden genomen om te waarborgen dat deze verrichtingen veilig kunnen worden uitgevoerd (zie punt 1.2.5)."}],"actor":{"text":"Machinery designer/manufacturer","evidenceIds":["e1","e2","e3"]},"action":{"text":"Locate adjustment and maintenance points outside danger zones; enable adjustment, maintenance, repair and cleaning at standstill, or ensure safe performance if technically impossible.","evidenceIds":["e1","e2","e3"]},"limitations":["Verify Belgian implementation and transition to Regulation 2023/1230. Product-design duties are not automatically employer inspection duties.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-ed8b2a1c-e5a1-4bd7-9c32-a9c7d1b2000b

- inputSha256: `007574c5012b299e8ad75d113bb7b31e5ca9452cb41c99216a5c49f80464d169`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (context), eu-machinery-directive-2006-42/p-518fcac5968479a321e51743 (cited), eu-machinery-directive-2006-42/p-f384700e682c268c8e1cce4b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ed8b2a1c-e5a1-4bd7-9c32-a9c7d1b2000b","kind":"obligation","title":"Machinery integrated safety priority order","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-518fcac5968479a321e51743","quote":"Bij het kiezen van de meest geschikte oplossingen moet de fabrikant of diens gemachtigde de volgende beginselen toepassen, in de aangeduide volgorde:"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-518fcac5968479a321e51743","quote":"de risico's uitsluiten of zoveel mogelijk verminderen (veiligheid in het ontwerp en de bouw van de machine integreren),"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-518fcac5968479a321e51743","quote":"de noodzakelijke beveiligingsmaatregelen treffen voor risico's die niet kunnen worden uitgesloten,"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-518fcac5968479a321e51743","quote":"de gebruikers informeren over de restrisico's ten gevolge van een tekortkoming van de getroffen beveiligingsmaatregelen, aangeven of een bijzondere opleiding vereist is en vermelden dat persoonlijke beschermingsmiddelen vereist zijn."}],"actor":{"text":"Manufacturer or authorised representative","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Apply risk reduction by inherently safe design first, then protective measures for remaining risks, then information on residual risks, required training and PPE.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Verify Belgian implementation and transition to Regulation 2023/1230. Product-design duties are not automatically employer inspection duties.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-directive-2006-42 p-0e1800d9f796e8464e77d84d (context by lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-720a9b36-a8d1-42b7-9c3e-ace8f13b000b, lk-d72b6c09-a16b-46c8-8d3f-7c9e24b1000a)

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

### eu-machinery-directive-2006-42 p-06b60c2787da4c26788d3313 (cited by lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-d72b6c09-a16b-46c8-8d3f-7c9e24b1000a)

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

### eu-machinery-directive-2006-42 p-83e0879684a386f15cd6a26a (cited by lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-b1a7ef62-a16b-46c8-8d3f-7c9e24b1000d, lk-d72b6c09-a16b-46c8-8d3f-7c9e24b1000a)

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

### eu-machinery-directive-2006-42 p-2cb9fcd940e7ce337e75082a (cited by lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e, lk-b1a7ef62-a16b-46c8-8d3f-7c9e24b1000d)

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

### eu-machinery-directive-2006-42 p-ade0229d07a57ae0aa090f7e (cited by lk-720a9b36-a8d1-42b7-9c3e-ace8f13b000b, lk-b9e016c3-a8d1-42b7-9c3e-ace8f13b0009)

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

### eu-machinery-directive-2006-42 p-43266a902fd890552970d989 (cited by lk-720a9b36-a8d1-42b7-9c3e-ace8f13b000b, lk-b9e016c3-a8d1-42b7-9c3e-ace8f13b0009)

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

### eu-machinery-directive-2006-42 p-dfff77513e205385d2080f6f (cited by lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e, lk-b1a7ef62-a16b-46c8-8d3f-7c9e24b1000d)

```text
De gebruiksaanwijzing moet zijn opgesteld volgens de hierna genoemde uitgangspunten.
1.7.4.1. Algemene uitgangspunten voor het opstellen
a)
De gebruiksaanwijzing moet in één of meer officiële taal (talen) van de Gemeenschap worden opgesteld. De fabrikant of diens gemachtigde voorziet de versie(s) die hij heeft geverifieerd van de vermelding „oorspronkelijke gebruiksaanwijzing”.
b)
Wanneer een „oorspronkelijke gebruiksaanwijzing” in de officiële taal of talen van het land van gebruik ontbreekt, moet een vertaling in die taal of talen worden verstrekt door de fabrikant of diens gemachtigde, dan wel door degene die de machine in het bewuste taalgebied introduceert. Deze vertalingen moeten zijn voorzien van de vermelding „vertaling van de oorspronkelijke gebruiksaanwijzing”.
c)
De inhoud van de gebruiksaanwijzing moet niet alleen uitgaan van het beoogde gebruik van de machine, maar tevens rekening houden met elk redelijkerwijs voorzienbaar verkeerd gebruik daarvan.
d)
Indien de machines voor niet-professionele gebruikers bestemd zijn, moet bij de formulering en de presentatie van de gebruiksaanwijzing rekening worden gehouden met het algemene opleidingsniveau en het inzicht dat men redelijkerwijze van deze gebruikers mag verwachten.
1.7.4.2. Inhoud van de gebruiksaanwijzing
Iedere gebruiksaanwijzing moet, in voorkomend geval, ten minste de volgende informatie bevatten:
a)
firmanaam en volledig adres van de fabrikant en van diens gemachtigde;
b)
typeaanduiding van de machine als aangegeven op de machine zelf, met uitzondering van het serienummer (zie punt 1.7.3);
c)
EG-verklaring van overeenstemming, of een document waarin de inhoud van de EG-verklaring van overeenstemming wordt weergegeven, waarin een opsomming wordt gegeven van de kenmerken van de machine, niet noodzakelijk met inbegrip van het serienummer en een handtekening;
d)
een algemene beschrijving van de machine;
```

### eu-machinery-directive-2006-42 p-a431b80d0c0a20805d0e8622 (context by lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e)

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

### eu-machinery-directive-2006-42 p-aaf5961641093c7dc6fe1966 (context by lk-ac91b2d7-a6c2-48f1-9bd3-d1e7a3b20008)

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

### eu-machinery-directive-2006-42 p-5da66a28f104979cea5df6aa (cited by lk-ac91b2d7-a6c2-48f1-9bd3-d1e7a3b20008)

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

### eu-machinery-directive-2006-42 p-9b34c4e51d6670b2128d3835 (context by lk-ac91b2d7-a6c2-48f1-9bd3-d1e7a3b20008)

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

### eu-machinery-directive-2006-42 p-20520b6d24ae42a35cadf1e0 (context by lk-b55d03ac-e16a-4db8-9ac3-d0a3b7c10009)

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

### eu-machinery-directive-2006-42 p-16a28afd3f696c8d86e21d8f (cited by lk-b55d03ac-e16a-4db8-9ac3-d0a3b7c10009)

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

### eu-machinery-directive-2006-42 p-4c0a365b109f5faf60889055 (context by lk-b55d03ac-e16a-4db8-9ac3-d0a3b7c10009)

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

### eu-machinery-directive-2006-42 p-05c46cf3ffe33895b5a4a6fe (context by lk-b9e016c3-a8d1-42b7-9c3e-ace8f13b0009)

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

### eu-machinery-directive-2006-42 p-bcaa06f19095a013db244e84 (context by lk-b9e71d3a-e5a1-4bd7-9c32-a9c7d1b20003)

```text
Artikel 2
Definities
In deze richtlijn worden onder „machines” verstaan, de producten bedoeld in artikel 1, lid 1, punten a) tot en met f).
De volgende definities zijn van toepassing:
a)
„machine”:
—
een samenstel, voorzien van of bestemd om te worden voorzien van een aandrijfsysteem — maar niet op basis van rechtstreeks gebruikte menselijke of dierlijke spierkracht —, van onderling verbonden onderdelen of componenten waarvan er ten minste één kan bewegen, en die samengevoegd worden voor een bepaalde toepassing;
—
een samenstel als bedoeld onder het eerste streepje waaraan slechts de componenten voor de montage op de plaats van gebruik of voor de aansluiting op kracht- of aandrijfbronnen ontbreken;
—
een samenstel als bedoeld onder de eerste twee streepjes dat gereed is voor montage en dat alleen in deze staat kan functioneren na montage op een vervoermiddel of montage in een gebouw of bouwwerk;
—
samenstellen van machines als bedoeld onder het eerste, tweede en derde streepje, en/of niet voltooide machines als bedoeld onder g) die, teneinde tot hetzelfde resultaat te komen, zodanig zijn opgesteld en worden bestuurd dat zij als één geheel functioneren;
—
een samenstel van onderling verbonden onderdelen of componenten waarvan er ten minste één kan bewegen, en die in hun samenhang bestemd zijn voor het heffen van lasten en die uitsluitend rechtstreeks aangedreven worden door menselijke spierkracht;
b)
„verwisselbaar uitrustingsstuk”: een inrichting die na inbedrijfstelling van een machine of trekker door de bediener zelf hieraan wordt gekoppeld om deze een andere of bijkomende functie te geven, voorzover dit uitrustingsstuk geen gereedschap is;
c)
„veiligheidscomponent”: een component:
```

### eu-machinery-directive-2006-42 p-cea84b88bd5c12f44172a338 (cited by lk-b9e71d3a-e5a1-4bd7-9c32-a9c7d1b20003)

```text
—
die een veiligheidsfunctie vervult,
—
die afzonderlijk in de handel wordt gebracht,
—
waarvan het niet en/of verkeerd functioneren de veiligheid van personen in gevaar brengt, en
—
die niet nodig is voor de werking van de machine of die door gewone componenten kan worden vervangen om de machine te doen werken.
▼M5
In bijlage V is een indicatieve lijst opgenomen van veiligheidscomponenten;
▼B
d)
„hijs- of hefgereedschap”: niet vast met de hijs- of hefmachine verbonden onderdeel of uitrustingsstuk voor het hijsen of heffen van een last, dat tussen de machine en de last, of op de last zelf, wordt aangebracht dan wel bestemd is om een integrerend deel van de last uit te maken, en dat afzonderlijk in de handel wordt gebracht. Stroppen en hun onderdelen worden eveneens als hijs- of hefgereedschappen beschouwd;
e)
„kettingen, kabels en banden”: kettingen, kabels en banden die zijn ontworpen en geproduceerd voor hijs- en hefdoeleinden als onderdeel van hijs- of hefmachines of van hijs- of hefgereedschap;
f)
„verwijderbare mechanische overbrengingsinrichting”: verwijderbaar onderdeel dat is bestemd voor krachtoverbrenging van een aandrijfmachine of trekker naar de eerste vaste aslager van de aangedreven machine. Wanneer de inrichting mét de afscherming in de handel wordt gebracht, moet het als één product worden beschouwd;
g)
„niet voltooide machine”: een samenstel dat bijna een machine vormt maar dat niet zelfstandig een bepaalde toepassing kan realiseren. Een aandrijfsysteem is een niet voltooide machine. Een niet voltooide machine is slechts bedoeld om te worden ingebouwd in of te worden samengebouwd met een of meer andere machines of andere niet voltooide machine(s) of uitrusting, tot een machine waarop deze richtlijn van toepassing is;
h)
```

### eu-machinery-directive-2006-42 p-ce9350e7bf822f5194d77b1c (context by lk-b9e71d3a-e5a1-4bd7-9c32-a9c7d1b20003)

```text
„in de handel brengen”: het voor het eerst tegen vergoeding of gratis in de Gemeenschap ter beschikking stellen van een machine of niet voltooide machine met het oog op de distributie of het gebruik ervan;
i)
„fabrikant”: elke natuurlijke persoon of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine ontwerpt en/of produceert, en die verantwoordelijk is voor de overeenstemming van deze machine of niet voltooide machine met deze richtlijn teneinde haar onder zijn eigen naam of merk of voor eigen gebruik in de handel te brengen of voor eigen gebruik. Bij gebreke van een fabrikant die aan deze definitie voldoet, wordt elke natuurlijke of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine in de handel brengt of in bedrijf stelt, als fabrikant beschouwd;
j)
„gemachtigde”: elke in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon die schriftelijk door de fabrikant is gemachtigd om namens hem alle of een deel van de in deze richtlijn bedoelde verplichtingen en formaliteiten te vervullen;
k)
„inbedrijfstelling”: eerste gebruik in de Gemeenschap van een onder deze richtlijn vallende machine overeenkomstig het gebruiksdoel;
l)
„geharmoniseerde norm”: niet-bindende technische specificatie die op grond van een door de Commissie volgens de procedures van Richtlijn 98/34/EG van het Europees Parlement en de Raad van 22 juni 1998 betreffende een informatieprocedure op het gebied van normen en technische voorschriften ( 4 ) verstrekte opdracht is vastgesteld door een normalisatie-instelling, namelijk de Europese Commissie voor Normalisatie (CEN), het Europees Comité voor Elektrotechnische Normalisatie (CENELEC) of het Europees Instituut voor Telecommunicatienormen (ETSI);
▼M2
m)
„essentiële gezondheids- en veiligheidseisen”: bindende bepalingen betreffende het ontwerp en de bouw van de producten die onder deze richtlijn vallen, om te zorgen voor een hoog beschermingsniveau van de gezondheid en de veiligheid van personen en, in voorkomend geval, huisdieren en goederen en, indien van toepassing, van het milieu.
De essentiële gezondheids- en veiligheidseisen worden vermeld in bijlage I. Essentiële gezondheids- en veiligheidseisen voor de bescherming van het milieu zijn enkel van toepassing op de machines als bedoeld in afdeling 2.4 van die bijlage;
▼M6
n)
„crisisrelevante goederen”: crisisrelevante goederen zoals gedefinieerd in artikel 3, punt 6, van Verordening (EU) 2024/2747 van het Europees Parlement en de Raad ( 5 );
o)
„noodfase voor de interne markt”: noodfase voor de interne markt zoals gedefinieerd in artikel 3, punt 3, van Verordening (EU) 2024/2747.
▼B
```

### eu-machinery-directive-2006-42 p-3b7f77a2ad009a379beb969b (context by lk-ed8b2a1c-e5a1-4bd7-9c32-a9c7d1b2000b)

```text
▼M2
4. Deze bijlage bestaat uit verschillende delen. Het eerste deel heeft een algemene werkingssfeer en is van toepassing op alle soorten machines. In de andere delen wordt verwezen naar bepaalde soorten meer specifieke gevaren. De gehele bijlage moet evenwel worden bekeken om zeker te zijn dat aan alle toepasselijke essentiële eisen is voldaan. Bij het ontwerpen van machines worden de eisen van het algemene deel en de eisen van een of meer andere delen in aanmerking genomen, naargelang van de resultaten van de risicobeoordeling, uitgevoerd overeenkomstig punt 1 van deze algemene beginselen. Essentiële gezondheids- en veiligheidseisen voor de bescherming van het milieu zijn enkel van toepassing op de machines als bedoeld in afdeling 2.4.
▼B
1. ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN
1.1. ALGEMEEN
1.1.1. Definities
In deze bijlage wordt verstaan onder:
a)
„gevaar”: een mogelijke bron van verwonding of aantasting van de gezondheid;
b)
„gevarenzone”: zone in en/of rondom een machine waar een persoon blootstaat aan gevaar voor zijn veiligheid of gezondheid;
c)
„blootgestelde persoon”: persoon die zich geheel of gedeeltelijk in een gevarenzone bevindt;
d)
„bediener”: persoon die een machine installeert, laat werken, afstelt, onderhoudt, reinigt, herstelt of verplaatst;
e)
„risico”: combinatie van de waarschijnlijkheid en de ernst van een letsel of aantasting van de gezondheid die zich kan voordoen in een gevaarlijke situatie;
f)
„afscherming”: een machineonderdeel dat specifiek wordt gebruikt om te beschermen door middel van een materiële barrière;
g)
```

### eu-machinery-directive-2006-42 p-518fcac5968479a321e51743 (cited by lk-ed8b2a1c-e5a1-4bd7-9c32-a9c7d1b2000b)

```text
„beveiligingsinrichting”: inrichting (anders dan een afscherming) die, alleen of in combinatie met een afscherming, een risico vermindert;
h)
„beoogd gebruik”: gebruik van een machine overeenkomstig de informatie in de gebruiksaanwijzing;
i)
„redelijkerwijs voorzienbaar verkeerd gebruik”: gebruik van een machine op een manier die niet in de gebruiksaanwijzing staat maar het resultaat kan zijn van gemakkelijk voorspelbaar menselijk gedrag.
1.1.2. Beginselen van geïntegreerde veiligheid
a)
De machine moet zodanig ontworpen en gebouwd zijn dat zij bediend, afgesteld en onderhouden kan worden zonder dat personen aan een risico worden blootgesteld, wanneer deze handelingen onder de vastgestelde omstandigheden worden verricht, tevens rekening houdend met redelijkerwijs voorzienbaar verkeerd gebruik.
De genomen maatregelen moeten erop gericht zijn elk risico gedurende de te verwachten levensduur van de machine, met inbegrip van de fasen van het vervoer, het monteren, het demonteren, de buitenbedrijfstelling en de sloop, uit te sluiten.
b)
Bij het kiezen van de meest geschikte oplossingen moet de fabrikant of diens gemachtigde de volgende beginselen toepassen, in de aangeduide volgorde:
—
de risico's uitsluiten of zoveel mogelijk verminderen (veiligheid in het ontwerp en de bouw van de machine integreren),
—
de noodzakelijke beveiligingsmaatregelen treffen voor risico's die niet kunnen worden uitgesloten,
—
de gebruikers informeren over de restrisico's ten gevolge van een tekortkoming van de getroffen beveiligingsmaatregelen, aangeven of een bijzondere opleiding vereist is en vermelden dat persoonlijke beschermingsmiddelen vereist zijn.
c)
Bij ontwerp en bouw van de machine en bij het opstellen van de gebruiksaanwijzing moet de fabrikant of diens gemachtigde niet alleen het beoogde gebruik van de machine maar ook elk redelijkerwijs voorzienbare verkeerd gebruik voor ogen houden.
De machine moet zo zijn ontworpen en gebouwd om abnormaal gebruik, indien dat een risico zou inhouden, te voorkomen. In voorkomend geval moet de gebruiksaanwijzing de aandacht van de gebruiker vestigen op te ontraden gebruik dat, zoals de ervaring heeft uitgewezen, van de machine kan worden gemaakt.
```

### eu-machinery-directive-2006-42 p-f384700e682c268c8e1cce4b (context by lk-ed8b2a1c-e5a1-4bd7-9c32-a9c7d1b2000b)

```text
d)
Bij ontwerp en bouw van de machine moet rekening worden gehouden met de belemmeringen die de bediener ondervindt door een noodzakelijk of te voorzien gebruik van persoonlijke beschermingsmiddelen.
e)
De machine moet worden geleverd met alle speciale uitrusting en accessoires die essentieel zijn om deze veilig te kunnen afstellen, onderhouden en gebruiken.
1.1.3. Materialen en producten
De materialen gebruikt om de machine te bouwen of producten gebruikt of ontstaan gedurende het gebruik ervan mogen geen gevaar voor de veiligheid of de gezondheid van personen opleveren. Met name bij het gebruik van fluïda moet de machine zijn ontworpen en gebouwd om risico's als gevolg van vullen, gebruiken, opvangen en afvoeren te voorkomen.
1.1.4. Verlichting
De machine moet worden geleverd met een ingebouwde, aan de werkzaamheden aangepaste verlichting indien afwezigheid van die ingebouwde verlichting ondanks een normale ruimteverlichting een risico kan inhouden.
De machine moet zodanig zijn ontworpen en gebouwd dat de verlichting geen hinderlijke schaduwzones, verblinding of gevaarlijke stroboscopische effecten op de bewegende delen veroorzaakt.
Indien bepaalde organen aan de binnenzijde dikwijls moeten worden geïnspecteerd en afgeregeld, moeten zij van een passende verlichting zijn voorzien; dit geldt tevens voor de zones waar afstelling en onderhoud plaatsvinden.
1.1.5. Ontwerp van de machine om het hanteren ervan gemakkelijker te maken
De machine of elk van de componenten moet:
—
veilig kunnen worden gehanteerd en vervoerd,
—
verpakt of ontworpen zijn om veilig en zonder beschadigingen te kunnen worden opgeslagen.
Bij vervoer van de machine en/of onderdelen daarvan mogen zich geen plotselinge verplaatsingen kunnen voordoen of mag geen gevaar ontstaan door gebrek aan stabiliteit, indien de machine en/of onderdelen daarvan volgens de gebruiksaanwijzing worden gehanteerd.
Wanneer het gewicht, de omvang of de vorm van de machine of de verschillende componenten ervan handmatige verplaatsing onmogelijk maakt, moet de machine of elk samenstellend deel:
—
voorzien zijn van bevestigingspunten voor een hefinrichting, of
```

