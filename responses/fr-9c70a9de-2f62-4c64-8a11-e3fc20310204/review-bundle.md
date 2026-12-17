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
  "seconds": 11.3,
  "detail": "run by the remote factory executor at 60c612fabdb90150ba0753dd4417eee0e5577a59"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.6,
  "detail": "run by the remote factory executor at 60c612fabdb90150ba0753dd4417eee0e5577a59"
 }
]
```

## lk-0759b90a-b7b1-42ae-8efd-7cb0bcd49b10

- inputSha256: `b872cffe868e5bc4e67732a62134af6c2b55d447331f23bdf12782b9e336979c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-02f7ec3708b7fbe1f0bb4249 (context), flemish-energy-decree-2009/p-112ce9ac60ff934670d8df34 (cited), flemish-energy-decree-2009/p-5263c5004102ce21ba80aa26 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0759b90a-b7b1-42ae-8efd-7cb0bcd49b10","kind":"prohibition","title":"Thermal supply disconnection restrictions and local advice","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"§ 1. De warmte- of koudenetbeheerder kan de toevoer van thermische energie alleen in de volgende gevallen afsluiten:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"1° bij een onmiddellijke bedreiging van de veiligheid, zolang die toestand duurt;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"2° bij een leegstaande woning, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"3° bij fraude van de huishoudelijke afnemer van thermische energie, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"4° als de huishoudelijke afnemer van thermische energie geen wanbetaler is en weigert om een leveringscontract te sluiten, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"5° als de huishoudelijke afnemer van thermische energie weigert om aan de warmte- of koudenetbeheerder toegang te verlenen tot de ruimte waarin de warmtewisselaar en de installatie voor de registratie van geleverde thermische energie zijn opgesteld, waarover hij het eigendoms- of gebruiksrecht heeft, voor de plaatsing, de inschakeling, de controle of de meteropname van de warmtewisselaar en de installatie voor de registratie van geleverde thermische energie;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"6° als de huishoudelijke afnemer van thermische energie weigert om een afbetalingsplan te sluiten of als hij het gesloten afbetalingsplan niet naleeft, onder de voorwaarden die door de Vlaamse Regering worden bepaald, en na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"7° als het leveringscontract van de huishoudelijke afnemer van thermische energie is opgezegd om een andere reden dan wanbetaling en als de huishoudelijke afnemer van thermische energie binnen een periode die door de Vlaamse Regering wordt vastgelegd, geen leveringscontract heeft gesloten, tenzij de betreffende afnemer van thermische energie kan aantonen dat hij geen leveringscontract heeft kunnen sluiten."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"In de gevallen, vermeld in het eerste lid, 5°, 6° en 7°, is de afsluiting pas mogelijk na een advies van de lokale adviescommissie."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"In de gevallen, vermeld in het eerste lid, 5°, 6° en 7°, kan de Vlaamse Regering de afsluiting van de toevoer van thermische energie in bepaalde periodes beperken of verbieden."},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"De warmte- of koudenetbeheerder kan alleen in het voordeel van de huishoudelijke afnemer van thermische energie afwijken van het advies van de lokale adviescommissie."}],"actor":{"text":"Heat or cooling network operator","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"action":{"text":"Disconnect thermal supply only in listed cases; obtain local advisory committee advice before disconnection in cases 5–7; depart from that advice only in favour of household customer.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"conditions":[{"text":"Relevant case under article 6.2.2 §1 and applicable government procedure.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]}],"exceptions":[{"text":"Government may restrict or prohibit disconnections during specified periods in cases 5–7; case 7 exception where customer demonstrates inability to conclude contract.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]}],"limitations":["Article 6.2.2 §1. Verify complete case-specific conditions; this proposition does not authorise disconnection.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-10f91ce2-b58d-4511-916a-9551bf1ba705

- inputSha256: `27f9c3daae0ca9bd09566f149d209a032e23a4b5f08fcf69c127f49e56b48fcf`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-a0c73f3d70dcf3720ce7d447 (context), flemish-energy-decree-2009/p-7941510d17c9a4eb80cb6165 (cited), flemish-energy-decree-2009/p-8c5c2cc678f5d39ace7316be (context)

```json
{"schemaVersion":"1.1.0","id":"lk-10f91ce2-b58d-4511-916a-9551bf1ba705","kind":"obligation","title":"Transitional annual hydrogen consumer reporting","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"§4. Zolang de Vlaamse Regering de verplichtingen inzake waterstof, vermeld in artikel 12.2.1, niet heeft vastgelegd, bezorgt elke verbruiker van waterstof met een verbruik op jaarbasis groter dan 18 TJ via een door het VEKA ter beschikking gesteld elektronisch formulier voor 1 april van elk jaar de volgende gegevens:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"1° de verbruikte hoeveelheid waterstof tijdens het voorgaande kalenderjaar;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"2° de verbruikte hoeveelheid waterstof die tijdens het voorgaande kalenderjaar werd afgenomen van elk afnamepunt voor waterstof;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"3° de zuiverheidsgraad van de verbruikte hoeveelheid waterstof tijdens het voorgaande kalenderjaar;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"4° de opdeling van de verbruikte hoeveelheid waterstof in energetisch en niet-energetisch verbruik tijdens het voorgaande kalenderjaar;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"5° voor zover van toepassing en voor zover de gegevens beschikbaar zijn de verbruikte hoeveelheid waterstof die voldoet aan een van de volgende voorwaarden:"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"a) waterstof die wordt geproduceerd in aangepaste productie-installaties op basis van technologie voor de omzetting van methaan met stoom waarvoor vóór 20 november 2023 een besluit van de Europese Commissie met het oog op de toekenning van een subsidie uit hoofde van het innovatiefonds is bekendgemaakt en die een gemiddelde broeikasgasreductie van 70% op jaarbasis bereikt;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"b) waterstof die als tussenproduct voor de productie van conventionele transportbrandstoffen en biobrandstoffen wordt gebruikt;"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"c) waterstof die wordt geproduceerd door het koolstofvrij maken van industrieel restgas en die wordt gebruikt ter vervanging van het specifieke gas waaruit zij wordt geproduceerd;"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"d) waterstof die wordt geproduceerd als bijproduct of die wordt afgeleid van bijproducten in industriële installaties."}],"actor":{"text":"Hydrogen consumer","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"action":{"text":"Submit prior-year consumption, withdrawal-point quantities, purity, energy/non-energy breakdown and applicable specified consumption categories via VEKA electronic form.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"conditions":[{"text":"Annual consumption greater than 18 TJ; Government has not yet established hydrogen obligations under article 12.2.1.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]}],"exceptions":[{"text":"Specified categories reported where applicable and data available.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]}],"timing":[{"text":"Before 1 April each year for previous calendar year.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]}],"quantities":[{"text":"Strictly greater than 18 TJ annual consumption.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]}],"limitations":["Article 15.3.5/26 assigned blocks 24–33. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-23bc356e-c3d2-485f-9f22-a34350a7c12f

- inputSha256: `a05dae58cce0f9e74504b7abf1d0dff58cf7cd9dc8d91a225a8d0a45325991e2`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-5f3820b01eeb5ca2d799cb09 (context), flemish-energy-decree-2009/p-6b93488bc81c3c62bd231477 (cited), flemish-energy-decree-2009/p-fa215434f7a22546548cb14f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-23bc356e-c3d2-485f-9f22-a34350a7c12f","kind":"reference","title":"Termination and revocation of network designation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-6b93488bc81c3c62bd231477","versionId":"1507311","versionStart":"2025-01-01","quote":"§ 4. De voorwaarden en gevallen waarin kan of moet worden overgegaan tot wijziging van de aanwijzing of beëindiging van de aanwijzing van de netbeheerder, vermeld in § 1, 2°, bepalen onder meer dat de aanwijzing van de netbeheerder eindigt bij faillissement, ontbinding of fusie en dat de Vlaamse Nutsregulator de aanwijzing van een netbeheerder kan herroepen, op voorwaarde dat die werd gehoord of naar behoren werd opgeroepen, bij :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-6b93488bc81c3c62bd231477","versionId":"1507311","versionStart":"2025-01-01","quote":"1° een significante wijziging in het aandeelhouderschap van de netbeheerder of de werkmaatschappij waarop de netbeheerder een beroep doet, die de onafhankelijkheid van het beheer van het net of de activiteiten inzake databeheer in kwestie in gevaar zou kunnen brengen;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-6b93488bc81c3c62bd231477","versionId":"1507311","versionStart":"2025-01-01","quote":"2° een grove tekortkoming van de netbeheerder of de werkmaatschappij waarop hij een beroep doet, met betrekking tot de verplichtingen krachtens dit decreet of de uitvoeringsbepalingen ervan."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-6b93488bc81c3c62bd231477","versionId":"1507311","versionStart":"2025-01-01","quote":"3° een grove tekortkoming met betrekking tot de naleving van de algemene verordening gegevensbescherming."}],"actor":{"text":"Flemish Utilities Regulator","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Apply termination upon bankruptcy, dissolution or merger; may revoke designation after hearing or proper summons for specified significant shareholder change threatening independence, serious statutory breach or serious GDPR breach.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Article 4.1.4. assigned blocks 13–16. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-4db62a0c-58a4-4d4a-9c9b-e15a2736c1ee

- inputSha256: `35be70407da89a9d190c667be3eaba02a574135960360e295fb6a295fca80b5f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-112ce9ac60ff934670d8df34 (context), flemish-energy-decree-2009/p-5263c5004102ce21ba80aa26 (cited), flemish-energy-decree-2009/p-a1c0bf7882c4661901941a49 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4db62a0c-58a4-4d4a-9c9b-e15a2736c1ee","kind":"financial","title":"Thermal disconnection and reconnection costs","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-5263c5004102ce21ba80aa26","versionId":"1313788","versionStart":"2019-04-01","quote":"§ 2. In het geval, vermeld in paragraaf 1, eerste lid, 1°, zijn alle kosten die verbonden zijn aan de afsluiting of heraansluiting van de huishoudelijke afnemer van thermische energie, ten laste van de warmte- of koudenetbeheerder, tenzij de warmte- of koudenetbeheerder kan aantonen dat de oorzaak van de onveiligheid toegeschreven kan worden aan de huishoudelijke afnemer van thermische energie of aan de eigenaar van de woning."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-5263c5004102ce21ba80aa26","versionId":"1313788","versionStart":"2019-04-01","quote":"In de gevallen, vermeld in paragraaf 1, eerste lid, 2°, zijn alle kosten die verbonden zijn aan de afsluiting en de heraansluiting van de woning, ten laste van de eigenaar van de woning."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-5263c5004102ce21ba80aa26","versionId":"1313788","versionStart":"2019-04-01","quote":"In de gevallen, vermeld in paragraaf 1, eerste lid, 3°, 4°, 5°, 6° en 7°, zijn alle kosten die verbonden zijn aan de afsluiting en de heraansluiting van de huishoudelijke afnemer van thermische energie, ten laste van die huishoudelijke afnemer."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-5263c5004102ce21ba80aa26","versionId":"1313788","versionStart":"2019-04-01","quote":"In afwijking van de vorige leden zijn de kosten die verbonden zijn aan de heraansluiting, altijd ten laste van de warmte- of koudenetbeheerder als blijkt dat de huishoudelijke afnemer van thermische energie ten onrechte is afgesloten."}],"actor":{"text":"Heat or cooling network operator, owner or household thermal-energy customer depending on statutory case","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Allocate disconnection and reconnection costs to operator in safety case, owner in vacant-dwelling case, and household customer in cases 3–7.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Applicable article 6.2.2 §1 case.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"Safety costs may be attributed to customer or owner if operator proves cause attributable to them; reconnection costs always borne by operator if customer wrongly disconnected.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 6.2.2 §2. Verify statutory grounds and attribution of unsafe conditions.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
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

## lk-ae3f4d18-2019-4efe-a1bd-2d930ba78f07

- inputSha256: `ce82d9db871bbcb9d0fc822f8539fc6bc8d5b3aee5a3c1cb4f70fcfadcab6de3`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-983107220d2c4954c9cd71fa (context), flemish-energy-decree-2009/p-08bcfbd3f1830073f55abce8 (cited), flemish-energy-decree-2009/p-9276d9edee8b9a338815cd19 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ae3f4d18-2019-4efe-a1bd-2d930ba78f07","kind":"exception","title":"Thermal production project transition at 1 January 2018","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-08bcfbd3f1830073f55abce8","versionId":"1375252","versionStart":"2019-06-21","quote":"Artikel 4.1.8, § 2, is niet van toepassing op de productie van thermische energie in projecten die op datum 1 januari 2018 al in aanbouw of operationeel zijn, of waarvoor op die datum de nodige vergunningen werden verkregen."}],"actor":{"text":"Covered thermal energy production project","evidenceIds":["e1"]},"action":{"text":"Exclude application of article 4.1.8 §2 where statutory transition applies.","evidenceIds":["e1"]},"conditions":[{"text":"Project already under construction or operational on 1 January 2018, or required permits obtained on that date.","evidenceIds":["e1"]}],"limitations":["Article 15.3.5/14. Verify referenced provision and project status; historical transition, not general exemption.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-cbf5c816-2097-4a2d-bced-126078126cd8

- inputSha256: `5eb8a6ad43ccbe25dd274b1ffafe4676b678d19e93169b9816c115c9c02395a6`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-3bd50d4cd71b20e17f90d157 (context), flemish-energy-decree-2009/p-f9defd775221b5d354d2f9b2 (cited), flemish-energy-decree-2009/p-b95a02ed4864a16571c7ed65 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cbf5c816-2097-4a2d-bced-126078126cd8","kind":"reference","title":"Thermal network rights on regional public domain","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-f9defd775221b5d354d2f9b2","versionId":"1313775","versionStart":"2019-04-01","quote":"§ 2. In afwijking van paragraaf 1 kan de Vlaamse Regering aan de warmte- of koudenetbeheerder op het gewestelijk openbaar domein domeintoelatingen, vergunningen voor privatief gebruik of domeinconcessies verlenen via het gelasten van de door haar of bij decreet aangestelde domeinbeheerder."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"May grant domain authorisations, private-use permits or concessions to thermal network operator through instruction of the designated domain manager.","evidenceIds":["e1"]},"conditions":[{"text":"Regional public domain.","evidenceIds":["e1"]}],"limitations":["Article 4/1.1.10 §2. Delegated authority, not automatic permission.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-02f7ec3708b7fbe1f0bb4249 (context by lk-0759b90a-b7b1-42ae-8efd-7cb0bcd49b10)

```text
Behalve in de gevallen, vermeld in artikel 6.2.2, heeft iedere huishoudelijke afnemer van thermische energie via een warmte- of koudenet recht op een ononderbroken toevoer van thermische energie.
De kosten voor de levering van thermische energie zijn altijd ten laste van de huishoudelijke afnemer van thermische energie.
```

### flemish-energy-decree-2009 p-112ce9ac60ff934670d8df34 (cited by lk-0759b90a-b7b1-42ae-8efd-7cb0bcd49b10, lk-4db62a0c-58a4-4d4a-9c9b-e15a2736c1ee)

```text
§ 1. De warmte- of koudenetbeheerder kan de toevoer van thermische energie alleen in de volgende gevallen afsluiten:
1° bij een onmiddellijke bedreiging van de veiligheid, zolang die toestand duurt;
2° bij een leegstaande woning, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;
3° bij fraude van de huishoudelijke afnemer van thermische energie, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;
4° als de huishoudelijke afnemer van thermische energie geen wanbetaler is en weigert om een leveringscontract te sluiten, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;
5° als de huishoudelijke afnemer van thermische energie weigert om aan de warmte- of koudenetbeheerder toegang te verlenen tot de ruimte waarin de warmtewisselaar en de installatie voor de registratie van geleverde thermische energie zijn opgesteld, waarover hij het eigendoms- of gebruiksrecht heeft, voor de plaatsing, de inschakeling, de controle of de meteropname van de warmtewisselaar en de installatie voor de registratie van geleverde thermische energie;
6° als de huishoudelijke afnemer van thermische energie weigert om een afbetalingsplan te sluiten of als hij het gesloten afbetalingsplan niet naleeft, onder de voorwaarden die door de Vlaamse Regering worden bepaald, en na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;
7° als het leveringscontract van de huishoudelijke afnemer van thermische energie is opgezegd om een andere reden dan wanbetaling en als de huishoudelijke afnemer van thermische energie binnen een periode die door de Vlaamse Regering wordt vastgelegd, geen leveringscontract heeft gesloten, tenzij de betreffende afnemer van thermische energie kan aantonen dat hij geen leveringscontract heeft kunnen sluiten.
In de gevallen, vermeld in het eerste lid, 5°, 6° en 7°, is de afsluiting pas mogelijk na een advies van de lokale adviescommissie.
In de gevallen, vermeld in het eerste lid, 5°, 6° en 7°, kan de Vlaamse Regering de afsluiting van de toevoer van thermische energie in bepaalde periodes beperken of verbieden.
De warmte- of koudenetbeheerder kan alleen in het voordeel van de huishoudelijke afnemer van thermische energie afwijken van het advies van de lokale adviescommissie.
```

### flemish-energy-decree-2009 p-5263c5004102ce21ba80aa26 (cited by lk-0759b90a-b7b1-42ae-8efd-7cb0bcd49b10, lk-4db62a0c-58a4-4d4a-9c9b-e15a2736c1ee)

```text
§ 2. In het geval, vermeld in paragraaf 1, eerste lid, 1°, zijn alle kosten die verbonden zijn aan de afsluiting of heraansluiting van de huishoudelijke afnemer van thermische energie, ten laste van de warmte- of koudenetbeheerder, tenzij de warmte- of koudenetbeheerder kan aantonen dat de oorzaak van de onveiligheid toegeschreven kan worden aan de huishoudelijke afnemer van thermische energie of aan de eigenaar van de woning.
In de gevallen, vermeld in paragraaf 1, eerste lid, 2°, zijn alle kosten die verbonden zijn aan de afsluiting en de heraansluiting van de woning, ten laste van de eigenaar van de woning.
In de gevallen, vermeld in paragraaf 1, eerste lid, 3°, 4°, 5°, 6° en 7°, zijn alle kosten die verbonden zijn aan de afsluiting en de heraansluiting van de huishoudelijke afnemer van thermische energie, ten laste van die huishoudelijke afnemer.
In afwijking van de vorige leden zijn de kosten die verbonden zijn aan de heraansluiting, altijd ten laste van de warmte- of koudenetbeheerder als blijkt dat de huishoudelijke afnemer van thermische energie ten onrechte is afgesloten.
```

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

### flemish-energy-decree-2009 p-5f3820b01eeb5ca2d799cb09 (context by lk-23bc356e-c3d2-485f-9f22-a34350a7c12f)

```text
§ 3. De voorwaarden, vermeld in § 2, 4°, hebben onder meer betrekking op de activiteiten van de netbeheerder, de deelneming van andere ondernemingen in de netbeheerder, de deelneming van de netbeheerder in andere ondernemingen, de verhouding van de netbeheerder tot derden, het bestuursorgaan van de netbeheerder, het orgaan dat belast is met de dagelijkse leiding van de netbeheerder en de personeelsleden van de netbeheerder.
```

### flemish-energy-decree-2009 p-6b93488bc81c3c62bd231477 (cited by lk-23bc356e-c3d2-485f-9f22-a34350a7c12f)

```text
§ 4. De voorwaarden en gevallen waarin kan of moet worden overgegaan tot wijziging van de aanwijzing of beëindiging van de aanwijzing van de netbeheerder, vermeld in § 1, 2°, bepalen onder meer dat de aanwijzing van de netbeheerder eindigt bij faillissement, ontbinding of fusie en dat de Vlaamse Nutsregulator de aanwijzing van een netbeheerder kan herroepen, op voorwaarde dat die werd gehoord of naar behoren werd opgeroepen, bij :
1° een significante wijziging in het aandeelhouderschap van de netbeheerder of de werkmaatschappij waarop de netbeheerder een beroep doet, die de onafhankelijkheid van het beheer van het net of de activiteiten inzake databeheer in kwestie in gevaar zou kunnen brengen;
2° een grove tekortkoming van de netbeheerder of de werkmaatschappij waarop hij een beroep doet, met betrekking tot de verplichtingen krachtens dit decreet of de uitvoeringsbepalingen ervan.
3° een grove tekortkoming met betrekking tot de naleving van de algemene verordening gegevensbescherming.
```

### flemish-energy-decree-2009 p-fa215434f7a22546548cb14f (context by lk-23bc356e-c3d2-485f-9f22-a34350a7c12f)

```text
Als een distributienetbeheerder voor de exploitatie van het distributienet, activiteiten inzake databeheer en de uitvoering van openbaredienstverplichtingen een beroep wil doen op een werkmaatschappij, moet voorafgaandelijk toestemming verkregen worden van de Vlaamse Nutsregulator.
De distributienetbeheerders kunnen op elk moment maar op één gezamenlijke werkmaatschappij een beroep doen gedurende een door de Vlaamse Nutsregulator aanvaarde periode. Die periode is voor iedere afzonderlijke distributienetbeheerder niet langer dan de duur van de aanwijzing van die distributienetbeheerder, maar is hernieuwbaar na afloop van die termijn.
De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, de nadere voorwaarden waaraan de distributienetbeheerder en de werkmaatschappij waarop ze een beroep wil doen, moeten voldoen. Die voorwaarden hebben in ieder geval betrekking op de voorwaarden, vermeld in artikel 4.1.4, § 2, en de (mede)zeggenschap van de distributienetbeheerder over de werkmaatschappij.
De Vlaamse Nutsregulator geeft haar toestemming, zoals vermeld in het eerste lid, als zij van mening is dat de werkmaatschappij voldoet aan de voorwaarden die opgelegd zijn ter uitvoering van het vorige lid en aan de voorwaarden, vermeld in de artikelen 4.1.7 tot en met artikel 4.1.8/1.
De Vlaamse Regering bepaalt de termijn waarbinnen de toestemming van de Vlaamse Nutsregulator moet worden gevraagd en de procedure voor het onderzoek en het verlenen van de toestemming.
De Vlaamse Nutsregulator kan haar toestemming, vermeld in het eerste lid, intrekken wanneer zij van oordeel is dat niet langer voldaan is aan de voorwaarden ter uitvoering van het derde lid of aan de voorwaarden, vermeld in artikel 4.1.7 tot en met 4.1.8/1.
```

### flemish-energy-decree-2009 p-a1c0bf7882c4661901941a49 (context by lk-4db62a0c-58a4-4d4a-9c9b-e15a2736c1ee)

```text
§ 3. De Vlaamse Regering bepaalt de voorwaarden voor een heraansluiting en de termijnen waarin de heraansluiting van de toevoer van thermische energie wordt uitgevoerd.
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

### flemish-energy-decree-2009 p-983107220d2c4954c9cd71fa (context by lk-ae3f4d18-2019-4efe-a1bd-2d930ba78f07)

```text
[... (vernietigd bij arrest 5/2021 van het Grondwettelijk Hof van 14 januari 2021)]
```

### flemish-energy-decree-2009 p-08bcfbd3f1830073f55abce8 (cited by lk-ae3f4d18-2019-4efe-a1bd-2d930ba78f07)

```text
Artikel 4.1.8, § 2, is niet van toepassing op de productie van thermische energie in projecten die op datum 1 januari 2018 al in aanbouw of operationeel zijn, of waarvoor op die datum de nodige vergunningen werden verkregen.
```

### flemish-energy-decree-2009 p-9276d9edee8b9a338815cd19 (context by lk-ae3f4d18-2019-4efe-a1bd-2d930ba78f07)

```text
Met toepassing van artikel 23, lid 1, e) en h), van de verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) kunnen de personeelsleden die bevoegd zijn om toezicht uit te oefenen, vermeld in artikel 13.1.1, § 1 en de toezichthouders, vermeld in artikel 13.1.2, § 2, eerste lid, artikel 13.1.3, eerste lid, artikel 13.1.4, § 1, eerste lid, artikel 13.1.5, § 1, eerste lid, artikel 13.1.6, eerste lid en artikel 13.1.7, eerste lid, beslissen de verplichtingen en de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening, niet toe te passen bij de verwerkingen van persoonsgegevens in het kader van een onderzoek dat betrekking heeft op een welbepaalde natuurlijke persoon, als voldaan is aan de voorwaarden, vermeld in het tweede tot en met het tiende lid.
De afwijkingsmogelijkheid, vermeld in het eerste lid, geldt alleen gedurende de periode waarin de betrokkene het voorwerp uitmaakt van een controle, een onderzoek of de voorbereidende werkzaamheden die daarmee verband houden, in het kader van de decretale en reglementaire opdrachten van de personeelsleden die bevoegd zijn om toezicht uit te oefenen, vermeld in artikel 13.1.1, § 1 en de toezichthouders, vermeld in artikel 13.1.2, § 2, eerste lid, artikel 13.1.3, eerste lid, artikel 13.1.4, § 1, eerste lid, artikel 13.1.5, § 1, eerste lid, artikel 13.1.6, eerste lid en artikel 13.1.7, eerst lid, op voorwaarde dat het voor het goede verloop van het onderzoek noodzakelijk is of kan zijn dat de verplichtingen en de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening, niet worden toegepast.
De duur van de voorbereidende werkzaamheden mag in voorkomend geval niet meer bedragen dan een jaar vanaf de ontvangst van een verzoek tot uitoefening van een van de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening.
De persoonsgegevens, vermeld in het eerste lid, worden niet langer bewaard dan nodig is voor de doeleinden waarvoor ze worden verwerkt.
De afwijkingsmogelijkheid, vermeld in het eerste lid, heeft geen betrekking op de gegevens die losstaan van het voorwerp van het onderzoek dat of van de controle die de weigering of beperking van de rechten, vermeld in het eerste lid, rechtvaardigt.
Als de betrokkene in het geval, vermeld in het eerste lid, tijdens de periode, vermeld in het tweede lid, een verzoek indient op basis van artikel 12 tot en met 22 van de voormelde verordening, bevestigt de bevoegde functionaris voor gegevensbescherming de ontvangst daarvan.
De bevoegde functionaris voor gegevensbescherming brengt de betrokkene schriftelijk, zo snel mogelijk en in elk geval binnen een maand vanaf de dag die volgt op de dag waarop hij het verzoek heeft ontvangen, op de hoogte van elke weigering of beperking van de rechten, vermeld in het eerste lid. De verdere informatie over de nadere redenen voor die weigering of die beperking hoeft niet te worden verstrekt als dat de decretale en reglementaire opdrachten van de personeelsleden die bevoegd zijn om toezicht uit te oefenen, vermeld in artikel 13.1.1, § 1 en de toezichthouders, vermeld in artikel 13.1.2, § 2, eerste lid, artikel 13.1.3, eerste lid, artikel 13.1.4, § 1, eerste lid, artikel 13.1.5, § 1, eerste lid, artikel 13.1.6, eerste lid en artikel 13.1.7, eerste lid, zou ondermijnen, met behoud van de toepassing van het achtste lid. Als het nodig is, kan de voormelde termijn met twee maanden worden verlengd, rekening houdend met het aantal aanvragen en de complexiteit ervan. De verwerkingsverantwoordelijke brengt de betrokkene binnen een maand vanaf de dag die volgt op de dag waarop hij het verzoek heeft ontvangen, op de hoogte van die verlenging en van de redenen voor het uitstel.
De bevoegde functionaris voor gegevensbescherming informeert de betrokkene ook over de mogelijkheid om een verzoek in te dienen bij de Vlaamse toezichtcommissie voor de verwerking van persoonsgegevens conform artikel 10/5 van het decreet van 18 juli 2008 betreffende het elektronische bestuurlijke gegevensverkeer en om een beroep in rechte in te stellen.
De bevoegde functionaris voor gegevensbescherming noteert de feitelijke of juridische gronden waarop de beslissing is gebaseerd. Die informatie houdt hij ter beschikking van de voormelde Vlaamse toezichtcommissie.
Nadat het onderzoek afgesloten is, worden de rechten, vermeld in artikel 13 tot en met 22 van de voormelde verordening, in voorkomend geval, conform artikel 12 van de voormelde verordening opnieuw toegepast.
Als een dossier dat persoonsgegevens als vermeld in het eerste lid, bevat, naar het Openbaar Ministerie is gestuurd en kan leiden tot activiteiten onder leiding van het Openbaar Ministerie of een onderzoeksrechter, en er onduidelijkheid is over het geheim van het onderzoek onder leiding van het Openbaar Ministerie of een onderzoeksrechter, mag de bevoegde functionaris voor gegevensbescherming op verzoek van de betrokkene overeenkomstig artikel 12 tot en met 22 van de voormelde verordening pas antwoorden nadat het Openbaar Ministerie of, in voorkomend geval, de onderzoeksrechter heeft bevestigd dat een antwoord het onderzoek niet in het gedrang brengt of kan brengen.
```

### flemish-energy-decree-2009 p-3bd50d4cd71b20e17f90d157 (context by lk-cbf5c816-2097-4a2d-bced-126078126cd8)

```text
§ 1. Warmte- of koudenetbeheerders die daartoe gemachtigd zijn door de Vlaamse Regering, kunnen overeenkomstig de reglementering over de onteigening ten algemenen nutte in eigen naam en voor eigen rekening onroerende goederen onteigenen die voor de rechtstreekse verwezenlijking van hun doel nodig zijn, met uitzondering van het gewestelijk openbaar domein.
De onteigeningen, vermeld in het eerste lid, zullen worden gevorderd met toepassing van de gemeenrechtelijke onteigeningsprocedure of van de rechtspleging in urgente omstandigheden.
```

### flemish-energy-decree-2009 p-f9defd775221b5d354d2f9b2 (cited by lk-cbf5c816-2097-4a2d-bced-126078126cd8)

```text
§ 2. In afwijking van paragraaf 1 kan de Vlaamse Regering aan de warmte- of koudenetbeheerder op het gewestelijk openbaar domein domeintoelatingen, vergunningen voor privatief gebruik of domeinconcessies verlenen via het gelasten van de door haar of bij decreet aangestelde domeinbeheerder.
```

### flemish-energy-decree-2009 p-b95a02ed4864a16571c7ed65 (context by lk-cbf5c816-2097-4a2d-bced-126078126cd8)

```text
De warmte- of koudenetbeheerders kunnen voor de unieke identificatie van warmte- of koudenetgebruikers het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opvragen en gebruiken.
```

