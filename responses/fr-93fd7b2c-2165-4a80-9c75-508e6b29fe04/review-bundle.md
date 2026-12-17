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
  "seconds": 8.8,
  "detail": "run by the remote factory executor at 067f3f23d36323452820746a1f7c5063b7d03034"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.4,
  "detail": "run by the remote factory executor at 067f3f23d36323452820746a1f7c5063b7d03034"
 }
]
```

## lk-10f91ce2-b58d-4511-916a-9551bf1ba705

- inputSha256: `27f9c3daae0ca9bd09566f149d209a032e23a4b5f08fcf69c127f49e56b48fcf`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-a0c73f3d70dcf3720ce7d447 (context), flemish-energy-decree-2009/p-7941510d17c9a4eb80cb6165 (cited), flemish-energy-decree-2009/p-8c5c2cc678f5d39ace7316be (context)

```json
{"schemaVersion":"1.1.0","id":"lk-10f91ce2-b58d-4511-916a-9551bf1ba705","kind":"obligation","title":"Transitional annual hydrogen consumer reporting","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"§4. Zolang de Vlaamse Regering de verplichtingen inzake waterstof, vermeld in artikel 12.2.1, niet heeft vastgelegd, bezorgt elke verbruiker van waterstof met een verbruik op jaarbasis groter dan 18 TJ via een door het VEKA ter beschikking gesteld elektronisch formulier voor 1 april van elk jaar de volgende gegevens:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"1° de verbruikte hoeveelheid waterstof tijdens het voorgaande kalenderjaar;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"2° de verbruikte hoeveelheid waterstof die tijdens het voorgaande kalenderjaar werd afgenomen van elk afnamepunt voor waterstof;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"3° de zuiverheidsgraad van de verbruikte hoeveelheid waterstof tijdens het voorgaande kalenderjaar;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"4° de opdeling van de verbruikte hoeveelheid waterstof in energetisch en niet-energetisch verbruik tijdens het voorgaande kalenderjaar;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"5° voor zover van toepassing en voor zover de gegevens beschikbaar zijn de verbruikte hoeveelheid waterstof die voldoet aan een van de volgende voorwaarden:"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"a) waterstof die wordt geproduceerd in aangepaste productie-installaties op basis van technologie voor de omzetting van methaan met stoom waarvoor vóór 20 november 2023 een besluit van de Europese Commissie met het oog op de toekenning van een subsidie uit hoofde van het innovatiefonds is bekendgemaakt en die een gemiddelde broeikasgasreductie van 70% op jaarbasis bereikt;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"b) waterstof die als tussenproduct voor de productie van conventionele transportbrandstoffen en biobrandstoffen wordt gebruikt;"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"c) waterstof die wordt geproduceerd door het koolstofvrij maken van industrieel restgas en die wordt gebruikt ter vervanging van het specifieke gas waaruit zij wordt geproduceerd;"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"d) waterstof die wordt geproduceerd als bijproduct of die wordt afgeleid van bijproducten in industriële installaties."}],"actor":{"text":"Hydrogen consumer","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"action":{"text":"Submit prior-year consumption, withdrawal-point quantities, purity, energy/non-energy breakdown and applicable specified consumption categories via VEKA electronic form.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"conditions":[{"text":"Annual consumption greater than 18 TJ; Government has not yet established hydrogen obligations under article 12.2.1.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]}],"exceptions":[{"text":"Specified categories reported where applicable and data available.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]}],"timing":[{"text":"Before 1 April each year for previous calendar year.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]}],"quantities":[{"text":"Strictly greater than 18 TJ annual consumption.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]}],"limitations":["Article 15.3.5/26 assigned blocks 24–33. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-5495a8b9-7ef7-4558-99d8-a83b882f7860

- inputSha256: `00ba29152d9feb6c72320dd59c8d19e47be468d9e7b7f46967119b8dcebe6b1d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-5c1deba462bec5b43d6047f2 (context), flemish-energy-decree-2009/p-9635a8fa0ba191f566d7932c (cited), flemish-energy-decree-2009/p-497edb20c37c846feb0fc88a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5495a8b9-7ef7-4558-99d8-a83b882f7860","kind":"reference","title":"Regulator power to amend tariff methodology during regulatory period","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-9635a8fa0ba191f566d7932c","versionId":"1540841","versionStart":"2026-03-21","quote":"§ 5. De Vlaamse Nutsregulator heeft de mogelijkheid om de tariefmethodologie gedurende de reguleringsperiode op elk moment en in afwijking van de termijnen, vermeld in paragraaf 1 en 2, op eigen initiatief te wijzigen."}],"actor":{"text":"Flemish Utilities Regulator","evidenceIds":["e1"]},"action":{"text":"May amend tariff methodology on own initiative at any time during regulatory period in derogation from referenced paragraph 1 and 2 deadlines.","evidenceIds":["e1"]},"limitations":["Article 4.1.31. assigned blocks 10–10. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-66b80789-25c0-4b25-a6f5-d240c5e21298

- inputSha256: `17c181b9ff02a48011f31816f3b91f7419472d70cef7278758173b9232cc859a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-faaf29bd1634f5acb0096dd1 (context), flemish-energy-decree-2009/p-f923faa33997c35783be8696 (cited), flemish-energy-decree-2009/p-85a78863f96d5753edcbbc39 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-66b80789-25c0-4b25-a6f5-d240c5e21298","kind":"deadline","title":"Tariff methodology consultation fallback procedure","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-f923faa33997c35783be8696","versionId":"1540841","versionStart":"2026-03-21","quote":"§ 1. Na gestructureerd, gedocumenteerd en transparant overleg met de distributienetbeheerders, werkt de Vlaamse Nutsregulator het ontwerp van tariefmethodologie uit die deze distributienetbeheerders moeten gebruiken voor het opstellen van hun tariefvoorstellen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-f923faa33997c35783be8696","versionId":"1540841","versionStart":"2026-03-21","quote":"De overlegprocedure, vermeld in het eerste lid, komt tot stand met akkoord van en in samenspraak met de distributienetbeheerders. Bij gebrek aan een akkoord tussen de Vlaamse Nutsregulator en de distributienetbeheerders over de overlegprocedure, wordt het overleg ten minste gehouden als volgt:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-f923faa33997c35783be8696","versionId":"1540841","versionStart":"2026-03-21","quote":"1° de Vlaamse Nutsregulator stuurt de oproeping voor de overlegvergadering naar de distributienetbeheerders. De Vlaamse Nutsregulator maakt die oproeping minstens acht dagen vóór de vergadering in kwestie op zijn website bekend alsook de documentatie met betrekking tot de agendapunten van die overlegvergadering. De oproeping vermeldt de plaats, de datum en het uur van de overlegvergadering, alsook de agendapunten;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-f923faa33997c35783be8696","versionId":"1540841","versionStart":"2026-03-21","quote":"2° na de overlegvergadering stelt de Vlaamse Nutsregulator een ontwerp van proces-verbaal op van de overlegvergadering waarin de argumenten van de verschillende partijen worden opgenomen, alsook de vastgestelde punten waarover wel of geen overeenstemming bestaat. De Vlaamse Nutsregulator zendt dat verslag ter goedkeuring over aan de aanwezige partijen binnen acht dagen na de overlegvergadering."}],"actor":{"text":"Flemish Utilities Regulator","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Develop draft tariff methodology after structured documented transparent operator consultation; absent agreement on consultation procedure, publish meeting invitation and documentation and send draft meeting minutes for approval.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Fallback deadlines apply if regulator and operators cannot agree consultation procedure.","evidenceIds":["e1","e2","e3","e4"]}],"timing":[{"text":"Publish invitation at least eight days before meeting; send draft minutes within eight days after meeting.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 4.1.31. assigned blocks 1–4. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-71b95b89-20dc-42cc-97f6-51942246b17b

- inputSha256: `0cb445025329f74a62d3a59c82773e97ef8a7530c11cddaffc729d48c5dae3b3`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-83bd8d66b02d7164efbc8af2 (context), flemish-energy-decree-2009/p-a0c73f3d70dcf3720ce7d447 (cited), flemish-energy-decree-2009/p-7941510d17c9a4eb80cb6165 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-71b95b89-20dc-42cc-97f6-51942246b17b","kind":"obligation","title":"Transitional annual hydrogen producer reporting","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-a0c73f3d70dcf3720ce7d447","versionId":"1504711","versionStart":"2024-06-13","quote":"§3. Zolang de Vlaamse Regering de verplichtingen inzake waterstof, vermeld in artikel 12.2.1, niet heeft vastgelegd, bezorgt elke waterstofproducent met een productie op jaarbasis groter dan 18 TJ via een door het VEKA ter beschikking gesteld elektronisch formulier voor 1 april van elk jaar de volgende gegevens:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-a0c73f3d70dcf3720ce7d447","versionId":"1504711","versionStart":"2024-06-13","quote":"1° het adres van de productie-installatie;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-a0c73f3d70dcf3720ce7d447","versionId":"1504711","versionStart":"2024-06-13","quote":"2° de geproduceerde hoeveelheid waterstof en de productiecapaciteit tijdens het voorgaande kalenderjaar;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-a0c73f3d70dcf3720ce7d447","versionId":"1504711","versionStart":"2024-06-13","quote":"3° de geproduceerde hoeveelheid waterstof die tijdens het voorgaande kalenderjaar werd geïnjecteerd in elk injectiepunt voor waterstof;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-a0c73f3d70dcf3720ce7d447","versionId":"1504711","versionStart":"2024-06-13","quote":"4° de zuiverheidsgraad van de geproduceerde waterstof tijdens het voorgaande kalenderjaar;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-a0c73f3d70dcf3720ce7d447","versionId":"1504711","versionStart":"2024-06-13","quote":"5° de energiebronnen waaruit deze waterstof werd geproduceerd tijdens het voorgaande kalenderjaar;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-a0c73f3d70dcf3720ce7d447","versionId":"1504711","versionStart":"2024-06-13","quote":"6° de hoeveelheid waterstof geproduceerd met afvang en geologische opslag van koolstofdioxide tijdens het voorgaande kalenderjaar;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-a0c73f3d70dcf3720ce7d447","versionId":"1504711","versionStart":"2024-06-13","quote":"7° de hoeveelheid waterstof ter plaatse verbruikt tijdens het voorgaande kalenderjaar;"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-a0c73f3d70dcf3720ce7d447","versionId":"1504711","versionStart":"2024-06-13","quote":"8° voor zover van toepassing de geproduceerde hoeveelheid waterstof die voldoet aan een van de volgende voorwaarden:"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-a0c73f3d70dcf3720ce7d447","versionId":"1504711","versionStart":"2024-06-13","quote":"a) waterstof die wordt geproduceerd in aangepaste productie-installaties op basis van technologie voor de omzetting van methaan met stoom waarvoor vóór 20 november 2023 een besluit van de Europese Commissie met het oog op de toekenning van een subsidie uit hoofde van het innovatie- fonds is bekendgemaakt en die een gemiddelde broeikasgasreductie van 70% op jaarbasis bereikt;"},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-a0c73f3d70dcf3720ce7d447","versionId":"1504711","versionStart":"2024-06-13","quote":"b) voor zover de gegevens beschikbaar zijn waterstof die als tussenproduct voor de productie van conventionele transportbrandstoffen en biobrandstoffen wordt gebruikt;"},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-a0c73f3d70dcf3720ce7d447","versionId":"1504711","versionStart":"2024-06-13","quote":"c) waterstof die wordt geproduceerd door het koolstofvrij maken van industrieel restgas en die wordt gebruikt ter vervanging van het specifieke gas waaruit zij wordt geproduceerd;"},{"id":"e13","sourceId":"flemish-energy-decree-2009","passageId":"p-a0c73f3d70dcf3720ce7d447","versionId":"1504711","versionStart":"2024-06-13","quote":"d) waterstof die wordt geproduceerd als bijproduct of die wordt afgeleid van bijproducten in industriële installaties."}],"actor":{"text":"Hydrogen producer","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13"]},"action":{"text":"Submit installation address, prior-year production, capacity, injection-point quantities, purity, sources, carbon capture and storage production, on-site consumption and applicable specified production categories via VEKA electronic form.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13"]},"conditions":[{"text":"Annual production greater than 18 TJ; Government has not yet established hydrogen obligations under article 12.2.1.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13"]}],"exceptions":[{"text":"Category-specific reporting subject to applicability and stated data availability.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13"]}],"timing":[{"text":"Before 1 April each year for previous calendar year.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13"]}],"quantities":[{"text":"Strictly greater than 18 TJ annual production.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13"]}],"limitations":["Article 15.3.5/26 assigned blocks 11–23. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-aa25d240-0e61-4c64-8534-72c82f2134ac

- inputSha256: `684dd6821a4d3edeed708f8d62a33a3d26eeae2bf067501ebe0d84df363c75fa`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-65ae929f04e78370c3b46753 (context), flemish-energy-decree-2009/p-3b2c95046670002285af0e04 (cited), flemish-energy-decree-2009/p-a5f6bb7c19b6c336645e7c0b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aa25d240-0e61-4c64-8534-72c82f2134ac","kind":"exception","title":"Safety-based removal of trees near utility lines","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3b2c95046670002285af0e04","versionId":"1445178","versionStart":"2022-04-09","quote":"§ 2. In afwijking van paragraaf 1, 3° en 4°, kan de netbeheerder ook overgaan tot het rooien van de aanwezige bomen en beplantingen, als om veiligheidsredenen het recht, vermeld in paragraaf 1, eerste lid, 3° en 4°, niet volstaat."}],"actor":{"text":"Network operator","evidenceIds":["e1"]},"action":{"text":"May remove existing trees and vegetation where safety reasons make the branch-cutting and root-shortening rights insufficient.","evidenceIds":["e1"]},"conditions":[{"text":"Safety reasons; the rights under paragraph 1 points 3 and 4 do not suffice.","evidenceIds":["e1"]}],"limitations":["Article 4.1.23 §2. Verify referenced rights, permits and safety circumstances; no independent contractor right to remove trees.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-a0c73f3d70dcf3720ce7d447 (cited by lk-10f91ce2-b58d-4511-916a-9551bf1ba705, lk-71b95b89-20dc-42cc-97f6-51942246b17b)

```text
§3. Zolang de Vlaamse Regering de verplichtingen inzake waterstof, vermeld in artikel 12.2.1, niet heeft vastgelegd, bezorgt elke waterstofproducent met een productie op jaarbasis groter dan 18 TJ via een door het VEKA ter beschikking gesteld elektronisch formulier voor 1 april van elk jaar de volgende gegevens:
1° het adres van de productie-installatie;
2° de geproduceerde hoeveelheid waterstof en de productiecapaciteit tijdens het voorgaande kalenderjaar;
3° de geproduceerde hoeveelheid waterstof die tijdens het voorgaande kalenderjaar werd geïnjecteerd in elk injectiepunt voor waterstof;
4° de zuiverheidsgraad van de geproduceerde waterstof tijdens het voorgaande kalenderjaar;
5° de energiebronnen waaruit deze waterstof werd geproduceerd tijdens het voorgaande kalenderjaar;
6° de hoeveelheid waterstof geproduceerd met afvang en geologische opslag van koolstofdioxide tijdens het voorgaande kalenderjaar;
7° de hoeveelheid waterstof ter plaatse verbruikt tijdens het voorgaande kalenderjaar;
8° voor zover van toepassing de geproduceerde hoeveelheid waterstof die voldoet aan een van de volgende voorwaarden:
a) waterstof die wordt geproduceerd in aangepaste productie-installaties op basis van technologie voor de omzetting van methaan met stoom waarvoor vóór 20 november 2023 een besluit van de Europese Commissie met het oog op de toekenning van een subsidie uit hoofde van het innovatie- fonds is bekendgemaakt en die een gemiddelde broeikasgasreductie van 70% op jaarbasis bereikt;
b) voor zover de gegevens beschikbaar zijn waterstof die als tussenproduct voor de productie van conventionele transportbrandstoffen en biobrandstoffen wordt gebruikt;
c) waterstof die wordt geproduceerd door het koolstofvrij maken van industrieel restgas en die wordt gebruikt ter vervanging van het specifieke gas waaruit zij wordt geproduceerd;
d) waterstof die wordt geproduceerd als bijproduct of die wordt afgeleid van bijproducten in industriële installaties.
```

### flemish-energy-decree-2009 p-7941510d17c9a4eb80cb6165 (cited by lk-10f91ce2-b58d-4511-916a-9551bf1ba705, lk-71b95b89-20dc-42cc-97f6-51942246b17b)

```text
§4. Zolang de Vlaamse Regering de verplichtingen inzake waterstof, vermeld in artikel 12.2.1, niet heeft vastgelegd, bezorgt elke verbruiker van waterstof met een verbruik op jaarbasis groter dan 18 TJ via een door het VEKA ter beschikking gesteld elektronisch formulier voor 1 april van elk jaar de volgende gegevens:
1° de verbruikte hoeveelheid waterstof tijdens het voorgaande kalenderjaar;
2° de verbruikte hoeveelheid waterstof die tijdens het voorgaande kalenderjaar werd afgenomen van elk afnamepunt voor waterstof;
3° de zuiverheidsgraad van de verbruikte hoeveelheid waterstof tijdens het voorgaande kalenderjaar;
4° de opdeling van de verbruikte hoeveelheid waterstof in energetisch en niet-energetisch verbruik tijdens het voorgaande kalenderjaar;
5° voor zover van toepassing en voor zover de gegevens beschikbaar zijn de verbruikte hoeveelheid waterstof die voldoet aan een van de volgende voorwaarden:
a) waterstof die wordt geproduceerd in aangepaste productie-installaties op basis van technologie voor de omzetting van methaan met stoom waarvoor vóór 20 november 2023 een besluit van de Europese Commissie met het oog op de toekenning van een subsidie uit hoofde van het innovatiefonds is bekendgemaakt en die een gemiddelde broeikasgasreductie van 70% op jaarbasis bereikt;
b) waterstof die als tussenproduct voor de productie van conventionele transportbrandstoffen en biobrandstoffen wordt gebruikt;
c) waterstof die wordt geproduceerd door het koolstofvrij maken van industrieel restgas en die wordt gebruikt ter vervanging van het specifieke gas waaruit zij wordt geproduceerd;
d) waterstof die wordt geproduceerd als bijproduct of die wordt afgeleid van bijproducten in industriële installaties.
```

### flemish-energy-decree-2009 p-8c5c2cc678f5d39ace7316be (context by lk-10f91ce2-b58d-4511-916a-9551bf1ba705)

```text
...
```

### flemish-energy-decree-2009 p-5c1deba462bec5b43d6047f2 (context by lk-5495a8b9-7ef7-4558-99d8-a83b882f7860)

```text
§ 4. Met inachtneming van de vertrouwelijkheid van informatie met een persoonlijk karakter of commercieel gevoelige informatie met betrekking tot de distributienetbeheerders, leveranciers of de netgebruikers publiceert de Vlaamse Nutsregulator op zijn website de toepasselijke tariefmethodologie, het geheel van de stukken met betrekking tot het overleg met de distributienetbeheerders, het gemotiveerd consultatieverslag, en alle documenten die nuttig worden geacht voor de motivering van de beslissing van de Vlaamse Nutsregulator over de tariefmethodologie.
```

### flemish-energy-decree-2009 p-9635a8fa0ba191f566d7932c (cited by lk-5495a8b9-7ef7-4558-99d8-a83b882f7860)

```text
§ 5. De Vlaamse Nutsregulator heeft de mogelijkheid om de tariefmethodologie gedurende de reguleringsperiode op elk moment en in afwijking van de termijnen, vermeld in paragraaf 1 en 2, op eigen initiatief te wijzigen.
```

### flemish-energy-decree-2009 p-497edb20c37c846feb0fc88a (context by lk-5495a8b9-7ef7-4558-99d8-a83b882f7860)

```text
§ 1. De distributienetbeheerders stellen hun tariefvoorstellen op met inachtneming van de tariefmethodologie en dienen die in bij de Vlaamse Nutsregulator, met inachtneming van de indienings- en goedkeuringsprocedure voor de tariefvoorstellen.
```

### flemish-energy-decree-2009 p-faaf29bd1634f5acb0096dd1 (context by lk-66b80789-25c0-4b25-a6f5-d240c5e21298)

```text
§5. De distributienetbeheerder die kleinschalige netten voor de distributie van aardgas bedient op het grondgebied van de gemeente Baarle-Hertog dat volledig omgeven is door Nederlands grondgebied, hoeft geen databeheersplan als vermeld in paragraaf 1, op te stellen en in te dienen.
```

### flemish-energy-decree-2009 p-f923faa33997c35783be8696 (cited by lk-66b80789-25c0-4b25-a6f5-d240c5e21298)

```text
§ 1. Na gestructureerd, gedocumenteerd en transparant overleg met de distributienetbeheerders, werkt de Vlaamse Nutsregulator het ontwerp van tariefmethodologie uit die deze distributienetbeheerders moeten gebruiken voor het opstellen van hun tariefvoorstellen.
De overlegprocedure, vermeld in het eerste lid, komt tot stand met akkoord van en in samenspraak met de distributienetbeheerders. Bij gebrek aan een akkoord tussen de Vlaamse Nutsregulator en de distributienetbeheerders over de overlegprocedure, wordt het overleg ten minste gehouden als volgt:
1° de Vlaamse Nutsregulator stuurt de oproeping voor de overlegvergadering naar de distributienetbeheerders. De Vlaamse Nutsregulator maakt die oproeping minstens acht dagen vóór de vergadering in kwestie op zijn website bekend alsook de documentatie met betrekking tot de agendapunten van die overlegvergadering. De oproeping vermeldt de plaats, de datum en het uur van de overlegvergadering, alsook de agendapunten;
2° na de overlegvergadering stelt de Vlaamse Nutsregulator een ontwerp van proces-verbaal op van de overlegvergadering waarin de argumenten van de verschillende partijen worden opgenomen, alsook de vastgestelde punten waarover wel of geen overeenstemming bestaat. De Vlaamse Nutsregulator zendt dat verslag ter goedkeuring over aan de aanwezige partijen binnen acht dagen na de overlegvergadering.
```

### flemish-energy-decree-2009 p-85a78863f96d5753edcbbc39 (context by lk-66b80789-25c0-4b25-a6f5-d240c5e21298)

```text
§ 2. De Vlaamse Nutsregulator organiseert een openbare raadpleging over het ontwerp van tariefmethodologie. Tijdens die raadpleging krijgen alle belanghebbenden gedurende minstens vijfenveertig dagen de tijd om hun opmerkingen aan de Vlaamse Nutsregulator te bezorgen. Na afloop van die periode publiceert de Vlaamse Nutsregulator daarover binnen vijfenveertig dagen een gemotiveerd consultatieverslag.
```

### flemish-energy-decree-2009 p-83bd8d66b02d7164efbc8af2 (context by lk-71b95b89-20dc-42cc-97f6-51942246b17b)

```text
§2. Zolang de Vlaamse Regering de verplichtingen inzake waterstof, vermeld in artikel 12.2.1, niet heeft vastgelegd, bezorgt elke beheerder van een kleinschalige waterstofopslaginstallatie, voor zover de gegevens beschikbaar zijn, via een door het VEKA ter beschikking gesteld elektronisch formulier voor 1 april van elk jaar de volgende gegevens:
1° het adres van de waterstofopslaginstallatie;
2° de hoeveelheid waterstof die tijdens het voorgaande kalenderjaar werd opgeslagen;
3° de hoeveelheid waterstof die tijdens het voorgaande kalenderjaar werd afgenomen.
```

### flemish-energy-decree-2009 p-65ae929f04e78370c3b46753 (context by lk-aa25d240-0e61-4c64-8534-72c82f2134ac)

```text
§ 1. De netbeheerders hebben als erfdienstbaarheid het recht :
1° op blijvende wijze steunen, ankers en de bijhorende uitrustingen aan te brengen voor bovengrondse elektrische lijnen, aan de buitenzijde van de muren en gevels die uitgeven op de openbare weg;
2° elektrische lijnen boven de private eigendommen te laten doorgaan zonder vasthechting noch aanraking;
3° boomtakken af te hakken die te dicht bij de bovengrondse elektrische lijnen komen en die kortsluitingen of schade aan de lijn zouden kunnen veroorzaken;
4° wortels in te korten die te dicht bij ondergrondse elektrische lijnen of aardgasleidingen komen en die schade aan de lijn of leiding zouden kunnen veroorzaken.
```

### flemish-energy-decree-2009 p-3b2c95046670002285af0e04 (cited by lk-aa25d240-0e61-4c64-8534-72c82f2134ac)

```text
§ 2. In afwijking van paragraaf 1, 3° en 4°, kan de netbeheerder ook overgaan tot het rooien van de aanwezige bomen en beplantingen, als om veiligheidsredenen het recht, vermeld in paragraaf 1, eerste lid, 3° en 4°, niet volstaat.
```

### flemish-energy-decree-2009 p-a5f6bb7c19b6c336645e7c0b (context by lk-aa25d240-0e61-4c64-8534-72c82f2134ac)

```text
§ 3. De Vlaamse Regering kan per geval bepalen dat het voor de netbeheerder van algemeen nut is om elektrische lijnen of aardgasleidingen aan te leggen boven of onder private onbebouwde gronden en onder welke voorwaarden dat dient te gebeuren.
De netbeheerder heeft in dat geval het recht de lijnen of leidingen aan te leggen boven of onder deze gronden, voor het toezicht daarop te zorgen en de noodzakelijke onderhouds- en herstellingswerken uit te voeren.
§ 3/1. De Vlaamse Regering kan bepalen in welke gevallen het voor de netbeheerder van algemeen nut is om installaties die deel uitmaken van het elektriciteits- of aardgasdistributienet in of op private onroerende goederen te plaatsen, en onder welke voorwaarden dat moet gebeuren.
De netbeheerder heeft in het geval, vermeld in het eerste lid, de volgende rechten:
1° het recht om de installaties, vermeld in het eerste lid, in of op de onroerende goederen, vermeld in het eerste lid, te plaatsen;
2° het recht om te zorgen voor het toezicht op de installaties, vermeld in het eerste lid;
3° het recht om de noodzakelijke onderhouds- en herstellingswerken uit te voeren.
```

