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
  "detail": "run by the remote factory executor at 28450e21dab1aeb0252886b83266041d1f1cd6ba"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.3,
  "detail": "run by the remote factory executor at 28450e21dab1aeb0252886b83266041d1f1cd6ba"
 }
]
```

## lk-05d995b0-6c8c-4c1a-85bf-cb99f9e58964

- inputSha256: `ebf231ba3e4e6b67525c5ddecfb760058beabfa2bc1476ec81c23485937dcaa1`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-73c4159b553688da0b29791b (context), flemish-energy-decree-2009/p-e3eaad15925407f74be605a1 (cited), flemish-energy-decree-2009/p-b43722a93b1a28ac88a30bc2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-05d995b0-6c8c-4c1a-85bf-cb99f9e58964","kind":"deadline","title":"Flemish certificate database publication and personal-data retention","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e3eaad15925407f74be605a1","versionId":"1540847","versionStart":"2026-03-21","quote":"Jaarlijks wordt door de Vlaamse Nutsregulator uiterlijk op 31 januari het aantal groenestroomcertificaten en warmte-krachtcertificaten dat gedurende het vorige kalenderjaar aan rechtspersonen is toegekend, actief openbaar gemaakt."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e3eaad15925407f74be605a1","versionId":"1540847","versionStart":"2026-03-21","quote":"De Vlaamse Nutsregulator is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-e3eaad15925407f74be605a1","versionId":"1540847","versionStart":"2026-03-21","quote":"De persoonsgegevens die in het kader van het toekennen van groenestroomcertificaten of warmte-krachtcertificaten worden verwerkt, worden bewaard tot één jaar na het verstrijken van de periode waarin de groenestroomcertificaten of warmte-krachtcertificaten geldig zijn als bedoeld in artikel 7.1.5."}],"actor":{"text":"Flemish Utilities Regulator as controller for the certificate database.","evidenceIds":["e1"]},"action":{"text":"Article 7.1.4 requires annual public disclosure by 31 January of certificates awarded to legal persons in the previous calendar year. Personal data processed for certificate awards are retained until one year after the relevant certificate validity period expires.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Annual disclosure by 31 January; personal-data retention until one year after validity expiry.","evidenceIds":["e1","e3"]}],"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.","Disclosure relates to legal persons and the statutory list of fields. Retention rule applies to the regulator's certificate processing, not Flie customer records.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-5c0db9eb-6ef6-48bd-85d3-012799bd2550

- inputSha256: `3a100c70fa0cda3776baafcc719590ebaf5fd62b204e4c0fa89ef9f9972d2c0e`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-1b9bf07febef307ac233e18d (context), flemish-energy-decree-2009/p-e21e2ce9d5e5c222a032ef91 (cited), flemish-energy-decree-2009/p-cbfa908e395a77df7fdf3e81 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5c0db9eb-6ef6-48bd-85d3-012799bd2550","kind":"deadline","title":"Flemish cogeneration certificate submission deadline","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e21e2ce9d5e5c222a032ef91","versionId":"1540850","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"Iedere persoon die in het jaar n-1 geregistreerd stond als toegangshouder in het toegangsregister van een elektriciteitsdistributienetbeheerder, een beheerder van een gesloten distributienet, de beheerder van het plaatselijk vervoernet van elektriciteit of transmissienetbeheerder, op een afnamepunt in het Vlaamse Gewest, en geen netbeheerder is"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e21e2ce9d5e5c222a032ef91","versionId":"1540850","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"is verplicht jaarlijks, uiterlijk op 31 oktober van het jaar n, bij de Vlaamse Nutsregulator het aantal warmtekrachtcertificaten in te dienen dat bepaald wordt met toepassing van § 2."}],"actor":{"text":"Non-network-operator registered as access holder in year n-1 at a Flemish offtake point in one of the specified network registers.","evidenceIds":["e1"]},"action":{"text":"Article 7.1.11(1) requires annual submission of the applicable number of cogeneration certificates to the Flemish Utilities Regulator by 31 October of year n.","evidenceIds":["e1","e2"]},"timing":[{"text":"31 October of year n; prior-year access holder status.","evidenceIds":["e1","e2"]}],"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.","Indexed version 1540850 ends 31 October 2027. Do not equate this with the green electricity certificate obligation; verify applicable quotas and subsequent version.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-6699f1bd-cc2a-4a46-9015-48be24c1b750

- inputSha256: `e520b43da00a37fa21f17876616bad728adfd06bbaeeff64921bea823d9b8ee5`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-e21e2ce9d5e5c222a032ef91 (context), flemish-energy-decree-2009/p-cbfa908e395a77df7fdf3e81 (cited), flemish-energy-decree-2009/p-4203c9bf685781684bb463ff (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6699f1bd-cc2a-4a46-9015-48be24c1b750","kind":"financial","title":"Flemish cogeneration certificate quota formula in version 1540850","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-cbfa908e395a77df7fdf3e81","versionId":"1540850","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"§ 2. Het aantal warmte-krachtcertificaten dat in een bepaald jaar n moet worden ingediend, wordt vastgesteld met de formule :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-cbfa908e395a77df7fdf3e81","versionId":"1540850","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"Cw = W x Ev, waarbij :"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-cbfa908e395a77df7fdf3e81","versionId":"1540850","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"Cw gelijk is aan het aantal in het jaar n in te dienen warmte-krachtcertificaten door een bepaalde toegangshouder; W gelijk is aan :"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-cbfa908e395a77df7fdf3e81","versionId":"1540850","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"15° 0,14 als het jaar n gelijk is aan 2025 tot en met 2031"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-cbfa908e395a77df7fdf3e81","versionId":"1540850","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"Ev gelijk is aan de totale hoeveelheid elektriciteit, uitgedrukt in MWh die in het jaar n-1 afgenomen werd op afnamepunten in het Vlaamse Gewest waarop de betrokken persoon geregistreerd stond als toegangshouder in het toegangsregister van de betrokken elektriciteitsdistributienetbeheerder, beheerder van een gesloten distributienet, beheerder van het plaatselijke vervoernet van elektriciteit of transmissienetbeheerder. Daarbij wordt de afname per afnamepunt beperkt tot de afname tijdens de periode waarin de betrokken persoon geregistreerd stond als toegangshouder."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-cbfa908e395a77df7fdf3e81","versionId":"1540850","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"Wanneer een bandingfactor wordt vastgelegd voor een warmte-krachtinstallatie met een nominaal elektrisch vermogen van meer dan 50 MW, wordt het aantal in te dienen warmte-krachtcertificaten geëvalueerd en eventueel verhoogd door de Vlaamse Regering."}],"actor":{"text":"Statutory cogeneration certificate-liable access holder.","evidenceIds":["e1"]},"action":{"text":"Article 7.1.11(2) sets Cw = W × Ev, with W = 0.14 for 2025 through 2031 in this archived version, and Ev representing prior-year Flemish electricity offtake in MWh during registered access-holder periods. The version is indexed through 31 October 2027.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.","The coefficient listing does not prove validity through 2031. Review successor version and reductions in paragraphs 2/1 and 2/2; do not confuse with green electricity certificates.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-b1ba6d21-3858-4423-a87f-ff6061994dda

- inputSha256: `2f71663f3ebcfd7c2b9096750f021218826bd39f606dd0caf3c1c9e61a5991bc`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-883643dd6a8a7fb2e7bd4929 (context), flemish-energy-decree-2009/p-1b9bf07febef307ac233e18d (cited), flemish-energy-decree-2009/p-e21e2ce9d5e5c222a032ef91 (context), flemish-energy-decree-2009/p-4203c9bf685781684bb463ff (context), flemish-energy-decree-2009/p-be19ed68e151595c3c2366ea (cited), flemish-energy-decree-2009/p-364c92f3c44f7c626007c6da (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b1ba6d21-3858-4423-a87f-ff6061994dda","kind":"threshold","title":"Flemish certificate quota review triggers","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-1b9bf07febef307ac233e18d","versionId":"1540849","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"§ 4. Het VEKA legt hoogstens eenmaal per twaalf maanden een evaluatie van de quota- en productiedoelstellingen, vermeld in § 2, voor aan de Vlaamse Regering indien :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-1b9bf07febef307ac233e18d","versionId":"1540849","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"1° het aantal beschikbare certificaten minder dan 105 % of meer dan 125 % bedraagt van het aantal voor te leggen certificaten;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-1b9bf07febef307ac233e18d","versionId":"1540849","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"2° de verhouding tussen het aantal toegekende voor de certificatenverplichting aanvaardbare certificaten en de totale bruto geproduceerde groene stroom meer dan 5 % afwijkt van de verhouding bij de vorige evaluatie;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-1b9bf07febef307ac233e18d","versionId":"1540849","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"3° de werkelijke productie per hernieuwbare energiebron meer dan 10 % afwijkt van de subdoelstellingen per hernieuwbare energiebron, vermeld in § 2. In dat geval wordt tevens geëvalueerd welke de oorzaken zijn van die afwijkingen en worden remediërende maatregelen of bijsturing van de subdoelstellingen voorgesteld."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-1b9bf07febef307ac233e18d","versionId":"1540849","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"De resultaten van de evaluatie worden door het VEKA publiek gemaakt."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-be19ed68e151595c3c2366ea","versionId":"1540850","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"§ 3. Het VEKA legt hoogstens eenmaal per twaalf maanden een evaluatie van de quotadoelstellingen, vermeld in § 2, voor aan de Vlaamse Regering indien :"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-be19ed68e151595c3c2366ea","versionId":"1540850","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"1° het aantal beschikbare certificaten minder dan 105 % of meer dan 125 % bedraagt van het aantal voor te leggen certificaten;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-be19ed68e151595c3c2366ea","versionId":"1540850","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"2° de verhouding tussen het aantal toegekende voor de certificatenverplichting aanvaardbare certificaten en de gerealiseerde warmte-krachtbesparing meer dan 5 % afwijkt van de verhouding bij de vorige evaluatie."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-be19ed68e151595c3c2366ea","versionId":"1540850","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"De resultaten van de evaluatie worden door het VEKA publiek gemaakt."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-be19ed68e151595c3c2366ea","versionId":"1540850","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"De Vlaamse Regering kan onder meer op basis van die evaluatie de quotadoelstelling zoals vermeld in dit artikel aanpassen."}],"actor":{"text":"VEKA and Flemish Government.","evidenceIds":["e1"]},"action":{"text":"Articles 7.1.10(4) and 7.1.11(3) provide evaluation at most once per twelve months if available certificates are below 105% or above 125% of required certificates, or if the relevant certificate-to-production or savings ratio deviates by more than 5% from the previous evaluation. The green electricity regime also evaluates actual renewable-source production deviations above 10% from subtargets. VEKA publishes results.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.","Evaluation triggers are not automatic quota changes or company obligations. Read separate government adjustment and proposal clauses and current decisions.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-bd494c1e-1e1e-4458-b88c-5827fbcb9bee

- inputSha256: `ff1fd453365f87daa9c5333f2c09de3df6f56639337befe674df9d1cd9df5de6`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-cbfa908e395a77df7fdf3e81 (context), flemish-energy-decree-2009/p-4203c9bf685781684bb463ff (cited), flemish-energy-decree-2009/p-be19ed68e151595c3c2366ea (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bd494c1e-1e1e-4458-b88c-5827fbcb9bee","kind":"financial","title":"Flemish cogeneration quota consumption reductions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-4203c9bf685781684bb463ff","versionId":"1540850","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"§ 2/1. In afwijking van paragraaf 2 wordt Ev vanaf 31 maart 2017 verminderd met de volgende hoeveelheden:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-4203c9bf685781684bb463ff","versionId":"1540850","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"1° voor de afname tussen 1000 MWh en 5000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 47% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was. De vermindering geldt enkel voor bedrijfsvestigingen waarvan de hoofdactiviteit behoort tot NACE-BEL 2025 RSZ-code 05 tot en met 33 (industrie en winning van delfstoffen), RSZ-code 46391 of RSZ-code 52100 of code 52241;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-4203c9bf685781684bb463ff","versionId":"1540850","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"2° voor de afname tussen 5000 MWh en 20.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 47% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was. De vermindering geldt enkel voor bedrijfsvestigingen waarvan de hoofdactiviteit behoort tot NACE-BEL 2025 RSZ-code 05 tot en met 33 (industrie en winning van delfstoffen), RSZ-code 46391 of RSZ-code 52100 of RSZ-code 52241;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-4203c9bf685781684bb463ff","versionId":"1540850","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"3° voor de afname tussen 20.000 MWh en 100.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 50% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-4203c9bf685781684bb463ff","versionId":"1540850","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"4° voor de afname tussen 100.000 MWh en 250.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 80% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-4203c9bf685781684bb463ff","versionId":"1540850","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"5° voor de afname boven 250.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 85% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-4203c9bf685781684bb463ff","versionId":"1540850","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"Het geheel van afnamepunten van afnemers op een op 1 juli 2011 bestaand net dat voldoet aan de criteria van artikel 1.1.3, 56° /2, wordt als één afnamepunt beschouwd."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-4203c9bf685781684bb463ff","versionId":"1540850","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"Het geheel van afnamepunten van afnemers van een na 1 juli 2011 aangelegd net dat voldoet aan de criteria van artikel 1.1.3, 56° /2, wordt als één afnamepunt beschouwd, voor zover het gesloten distributienet is aangesloten op het transmissienet of het plaatselijke vervoersnet van elektriciteit."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-4203c9bf685781684bb463ff","versionId":"1540850","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"De vermindering zoals bepaald in punt 1° en 2° van het eerste lid geldt enkel voor bedrijfsvestigingen waarvan de hogervermelde RSZ-codes op 31 december van het afnamejaar door de toegangshouder in het toegangsregister zijn opgenomen. Hiertoe dient de afnemer de betreffende RSZ-code mee te delen aan zijn toegangshouder."}],"actor":{"text":"Certificate-liable access holder calculating Ev for eligible offtake points.","evidenceIds":["e1"]},"action":{"text":"Article 7.1.11(2/1) specifies 47% reductions for each 1,000–5,000 and 5,000–20,000 MWh slice subject to listed NACE-BEL 2025 RSZ main activities and year-end registration, 50% for 20,000–100,000 MWh, 80% for 100,000–250,000 MWh, and 85% above 250,000 MWh.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.","Apply proportional consumption during the relevant registered period and statutory aggregation conditions. No electricity invoice discount or executable calculation follows without checking scope, version and implementation.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-be4fc285-33d0-483d-879f-bdf3d06389b1

- inputSha256: `ef1b99ba4c08107ba404860a6022ccd8e05d4eb70d7a755ad6c1cb1c593a6184`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-1d105bfb2ec6ed264d5da2a9 (context), flemish-energy-decree-2009/p-c3f28a66a581ec0339f014da (cited), flemish-energy-decree-2009/p-706fe075820eaa65dd4b85c1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-be4fc285-33d0-483d-879f-bdf3d06389b1","kind":"reference","title":"Certificates as evidence for certificate obligations","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-c3f28a66a581ec0339f014da","versionId":"1504692","versionStart":"2024-06-13","quote":"§ 1. Groenestroomcertificaten en warmte-krachtcertificaten kunnen worden aangewend als in te dienen bewijsstuk in het kader van de certificatenverplichting, vermeld in respectievelijk artikel 7.1.10 en artikel 7.1.11."}],"actor":{"text":"Party subject to certificate obligations","evidenceIds":["e1"]},"action":{"text":"May use green electricity and cogeneration certificates as evidence for the respective obligations.","evidenceIds":["e1"]},"conditions":[{"text":"Articles 7.1.10 and 7.1.11.","evidenceIds":["e1"]}],"limitations":["Article 7.1.5. assigned blocks 1–1. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-bf7c323d-eec8-49c5-b41d-4c62a506ff6a

- inputSha256: `71c7c52e393a2f293688ec790ba5b401c7ed7e426476e8faa7990c6492d1a904`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-e3eaad15925407f74be605a1 (context), flemish-energy-decree-2009/p-b43722a93b1a28ac88a30bc2 (cited), flemish-energy-decree-2009/p-f8822928f778a2f1b90ab6be (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bf7c323d-eec8-49c5-b41d-4c62a506ff6a","kind":"deadline","title":"Flemish green electricity certificate submission deadline","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-b43722a93b1a28ac88a30bc2","versionId":"1540849","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"Iedere persoon die in het jaar n-1 als toegangshouder geregistreerd stond in het toegangsregister van een elektriciteitsdistributienetbeheerder, een beheerder van een gesloten distributienet de beheerder van het plaatselijk vervoernet van elektriciteit of transmissienetbeheerder, op een afnamepunt in het Vlaamse Gewest, en geen netbeheerder is"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-b43722a93b1a28ac88a30bc2","versionId":"1540849","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"is verplicht jaarlijks uiterlijk op 31 oktober van het jaar n, bij de Vlaamse Nutsregulator het aantal groenestroomcertificaten in te dienen dat bepaald wordt met toepassing van § 2 of § 4 in voorkomend geval."}],"actor":{"text":"Non-network-operator registered as access holder in year n-1 at a Flemish offtake point in one of the specified network registers.","evidenceIds":["e1"]},"action":{"text":"Article 7.1.10(1) requires annual submission of the applicable number of green electricity certificates to the Flemish Utilities Regulator by 31 October of year n.","evidenceIds":["e1","e2"]},"timing":[{"text":"31 October of year n; prior-year access holder status.","evidenceIds":["e1","e2"]}],"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.","Indexed version 1540849 ends 31 October 2027; check successor version, calculation, exemptions and any quota changes before use. Ordinary electricity consumption does not establish access-holder status.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-c2cafba2-c0b1-42ae-8f66-41ab199025fc

- inputSha256: `2deef083d5548a1ef8c18811eab4cf8304977c3a89e79366ec9bfc2a9cde98a9`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-1e69c87bed115e03eaf5a9b3 (context), flemish-energy-decree-2009/p-d00ed4922b22a0c7a23ed07e (cited), flemish-energy-decree-2009/p-9394ff9534c4234b8c88a434 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c2cafba2-c0b1-42ae-8f66-41ab199025fc","kind":"reference","title":"Delegated acceptance of certificates from outside Flanders","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-d00ed4922b22a0c7a23ed07e","versionId":"1507397","versionStart":"2025-01-01","versionEnd":"2999-12-31","quote":"De Vlaamse Regering kan besluiten om, na advies van de Vlaamse Nutsregulator, in het kader van de verplichtingen van artikelen 7.1.10 en 7.1.11, certificaten te aanvaarden die respectievelijk worden toegekend voor elektriciteitsproductie uit hernieuwbare energie en primaire energiebesparing door kwalitatieve warmtekrachtkoppeling in installaties buiten het Vlaamse Gewest."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-d00ed4922b22a0c7a23ed07e","versionId":"1507397","versionStart":"2025-01-01","versionEnd":"2999-12-31","quote":"Voor het aanvaarden van de in het eerste lid vermelde certificaten dienen een aantal randvoorwaarden vervuld te zijn. Die randvoorwaarden hebben betrekking op het bestaan van gelijke of gelijkwaardige garanties inzake de aflevering en op de goede werking van de certificatenmarkt."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-d00ed4922b22a0c7a23ed07e","versionId":"1507397","versionStart":"2025-01-01","versionEnd":"2999-12-31","quote":"De Vlaamse Regering stelt de procedure en voorwaarden vast voor de aanvaarding van dergelijke certificaten in het kader van de verplichtingen van artikelen 7.1.10 en 7.1.11. De Vlaamse Regering kan een voorwaarde tot wederkerigheid instellen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-d00ed4922b22a0c7a23ed07e","versionId":"1507397","versionStart":"2025-01-01","versionEnd":"2999-12-31","quote":"De Vlaamse Regering sluit hierover een samenwerkingsakkoord af met de federale overheid, de andere gewesten of andere landen."}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"May accept external renewable electricity or qualifying cogeneration certificates on regulator advice subject to equivalent issuance guarantees and market functioning; set procedures and conditions and conclude cooperation agreement with relevant authority.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"May impose reciprocity condition.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 7.1.12. assigned blocks 1–4. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-d3d389f8-8484-45ca-9ce4-664d4dd12314

- inputSha256: `699fd0f0cfd3bf87ee5d1b1b24ce80f522689f700d655063d7ca7a2d2c4c3a35`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-b43722a93b1a28ac88a30bc2 (context), flemish-energy-decree-2009/p-f8822928f778a2f1b90ab6be (cited), flemish-energy-decree-2009/p-d030e7d678baa89435ee3b0e (cited), flemish-energy-decree-2009/p-883643dd6a8a7fb2e7bd4929 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d3d389f8-8484-45ca-9ce4-664d4dd12314","kind":"financial","title":"Flemish green electricity certificate quota formula in version 1540849","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-f8822928f778a2f1b90ab6be","versionId":"1540849","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"Ev gelijk is aan de totale hoeveelheid elektriciteit, uitgedrukt in MWh die in het jaar n-1 afgenomen werd op afnamepunten in het Vlaamse Gewest waarop de betrokken persoon geregistreerd stond als toegangshouder in het toegangsregister van de betrokken elektriciteitsdistributienetbeheerder, beheerder van een gesloten distributienet, beheerder van het plaatselijke vervoernet van elektriciteit of transmissienetbeheerder. Daarbij wordt de afname per afnamepunt beperkt tot de afname tijdens de periode waarin de betrokken persoon geregistreerd stond als toegangshouder."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-f8822928f778a2f1b90ab6be","versionId":"1540849","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"Het aantal groenestroomcertificaten dat in een bepaald jaar n moet worden ingediend, wordt vanaf 31 maart 2013 vastgesteld met de formule :"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-f8822928f778a2f1b90ab6be","versionId":"1540849","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"C = Gr x Ev, waarbij :"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-f8822928f778a2f1b90ab6be","versionId":"1540849","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"C gelijk is aan het aantal in het jaar in te dienen groenestroomcertificaten door een bepaalde toegangshouder;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-f8822928f778a2f1b90ab6be","versionId":"1540849","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"Ev gelijk is aan de totale hoeveelheid elektriciteit, uitgedrukt in MWh die in het jaar n-1 afgenomen werd op afnamepunten in het Vlaamse Gewest waarop de betrokken persoon geregistreerd stond als toegangshouder in het toegangsregister van de betrokken elektriciteitsdistributienetbeheerder, beheerder van een gesloten distributienet, beheerder van het plaatselijke vervoernet van elektriciteit of transmissienetbeheerder. Daarbij wordt de afname per afnamepunt beperkt tot de afname tijdens de periode waarin de betrokken persoon geregistreerd stond als toegangshouder;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-d030e7d678baa89435ee3b0e","versionId":"1540849","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"10° 0,11 in 2026;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-d030e7d678baa89435ee3b0e","versionId":"1540849","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"11° 0,11 in 2027;"}],"actor":{"text":"Statutory certificate-liable access holder.","evidenceIds":["e1"]},"action":{"text":"Article 7.1.10(2) specifies C = Gr × Ev for the regime from 31 March 2013. Ev is prior-year Flemish electricity offtake in MWh during periods of registered access-holder status. The indexed version lists Gr = 0.11 for 2026 and 2027, subject to statutory adjustments and version validity.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.","Historical pre-2013 G formula is not a current formula. Version metadata ends 31 October 2027; later coefficients do not establish later applicable law. Review reductions, evaluation provisions and rounding.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-e1a3e6ba-f94b-41fd-97fa-d426c0bdf121

- inputSha256: `b276966849b79c8e7a16a9de0993afe3868fa166542a2b395cc054808121ac22`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-ff9a2e159d898716d8d29859 (context), flemish-energy-decree-2009/p-c4629310b02790b1635bee8e (cited), flemish-energy-decree-2009/p-7d14118ddba6c764bb3b670c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e1a3e6ba-f94b-41fd-97fa-d426c0bdf121","kind":"deadline","title":"Certificate obligation evaluation reporting","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-c4629310b02790b1635bee8e","versionId":"1237503","versionStart":"2014-04-01","quote":"Om de drie jaar, en voor het eerst vóór 1 oktober van het jaar dat volgt op de inwerkingtreding van dit decreet, legt de Vlaamse Regering een evaluatierapport over de certificatenverplichtingen hernieuwbare energie en kwalitatieve warmtekrachtkoppeling voor aan het Vlaams Parlement. Dat rapport evalueert de effecten en de kosteneffectiviteit van de certificatenverplichtingen."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"Submit report evaluating effects and cost-effectiveness of renewable-energy and qualitative cogeneration certificate obligations to Flemish Parliament.","evidenceIds":["e1"]},"timing":[{"text":"Every three years; first report before 1 October of the year following decree entry into force.","evidenceIds":["e1"]}],"limitations":["Article 7.1.14. Verify operative version and first commencement date.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-73c4159b553688da0b29791b (context by lk-05d995b0-6c8c-4c1a-85bf-cb99f9e58964)

```text
§ 2. In afwijking van paragraaf 1 is de aanleg en het beheer van volgende privédistributienetten toegelaten :
1° privédistributienetten waarbij de distributie van elektriciteit of aardgas een inherent en ondergeschikt karakter heeft ten opzichte van het geheel van diensten die door de beheerder van het privédistributienet aan de achterliggende afnemer worden geleverd, zoals bij garageverhuur, bij verhuur van een studentenkamer, een verblijfplaats in een recreatie- of vakantiepark, een kamer in een rusthuis, de terbeschikkingstelling van een standplaats bij markten, evenementen en kermissen;
2° laadpunten voor voertuigen.
Een privédistributienet kan een openbare weg, waterloop, treinspoor of ander openbaar domein alleen kruisen als hiertoe toestemming van de distributienetbeheerder verkregen is. De netbeheerder beslist over de toestemming binnen een termijn van zestig dagen na ontvangst van de aanvraag. Als de netbeheerder oordeelt dat de toetsing van de aanvraag aan de voorwaarden uit dit hoofdstuk moeilijk tijdig uit te voeren is, dan deelt de netbeheerder aan de aanvrager mee dat de termijn van zestig dagen verlengd wordt tot een termijn van negentig dagen. De verlengingsbeslissing vermeldt de reden of de redenen voor het uitstel.
Als door de aanleg van een privédistributienet het openbaar domein of een gemeenteweg moet worden doorkruist, zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing. De procedure kan door de beheerder van het privédistributienet pas worden aangevat als de toelating van de distributienetbeheerder, vermeld in het tweede lid, verworven is.
```

### flemish-energy-decree-2009 p-e3eaad15925407f74be605a1 (cited by lk-05d995b0-6c8c-4c1a-85bf-cb99f9e58964, lk-bf7c323d-eec8-49c5-b41d-4c62a506ff6a)

```text
De door de Vlaamse Nutsregulator toegekende groenestroom-certificaten en warmtekrachtcertificaten worden geregistreerd in een centrale databank. De Vlaamse Regering bepaalt de specificaties die per certificaat in de centrale databank moeten worden vermeld.
Voor de uitvoering van zijn taken heeft het VEKA lees- en schrijfrecht in die centrale databank.
De netbeheerders en de transmissienetbeheerder hebben lees- en schrijfrecht in die centrale databank, wat betreft de uitvoering van de taken die hen door of krachtens artikel 7.1.3 zijn opgedragen.
Jaarlijks wordt door de Vlaamse Nutsregulator uiterlijk op 31 januari het aantal groenestroomcertificaten en warmte-krachtcertificaten dat gedurende het vorige kalenderjaar aan rechtspersonen is toegekend, actief openbaar gemaakt. De voormelde openbaar- making bevat al de volgende elementen per rechtspersoon:
1° het ondernemingsnummer, vermeld in artikel III.17 van het Wetboek van economisch recht, van de certificaatgerechtigde en ook de naam, het postnummer, de gemeente en het land die aan dat ondernemingsnummer of vergelijk- baar identificatienummer gekoppeld zijn;
2° het adres van de productie-installatie waar de certificaten terechtkomen, op basis van het postnummer van het vestigingsnummer of de andere lokalisatieparameter in het dossierbehandelingssysteem;
3° per productie-installatie en per ondernemingsnummer: het vermogen en de datum van indienstname, de technologie, het aantal groenestroomcertificaten en warmte-krachtcertificaten dat per jaar gedurende de vorige tien jaar is toe- gekend, en de minimumsteunwaarde ervan, vermeld in artikel 7.1.6 en 7.1.7 van dit decreet.
De Vlaamse Nutsregulator kan voor de unieke identificatie van de gebruikers van de databank het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opvragen en gebruiken.
De databank dient voor het verwerken en opvolgen van de aanvraag, de behandeling, de toekenning, de verhandeling, de vernietiging en de inlevering van groenestroomcertificaten en warmte-krachtcertificaten, alsook voor de handhaving van de certificatenverplichtingen, de verkoop van elektriciteit als groene stroom, en voor controle en transparantie van de certificatenmarkt, en de rapportering en controle van andere verplichtingen die door of krachtens titel V en VII van dit decreet worden ingesteld.
De Vlaamse Nutsregulator is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De persoonsgegevens die in het kader van het toekennen van groenestroomcertificaten of warmte-krachtcertificaten worden verwerkt, worden bewaard tot één jaar na het verstrijken van de periode waarin de groenestroomcertificaten of warmte-krachtcertificaten geldig zijn als bedoeld in artikel 7.1.5.
```

### flemish-energy-decree-2009 p-b43722a93b1a28ac88a30bc2 (cited by lk-05d995b0-6c8c-4c1a-85bf-cb99f9e58964, lk-bf7c323d-eec8-49c5-b41d-4c62a506ff6a, lk-d3d389f8-8484-45ca-9ce4-664d4dd12314)

```text
§ 1. Iedere persoon die in het jaar n-1 als toegangshouder geregistreerd stond in het toegangsregister van een elektriciteitsdistributienetbeheerder, een beheerder van een gesloten distributienet de beheerder van het plaatselijk vervoernet van elektriciteit of transmissienetbeheerder, op een afnamepunt in het Vlaamse Gewest, en geen netbeheerder is, is verplicht jaarlijks uiterlijk op 31 oktober van het jaar n, bij de Vlaamse Nutsregulator het aantal groenestroomcertificaten in te dienen dat bepaald wordt met toepassing van § 2 of § 4 in voorkomend geval.
```

### flemish-energy-decree-2009 p-1b9bf07febef307ac233e18d (cited by lk-5c0db9eb-6ef6-48bd-85d3-012799bd2550, lk-b1ba6d21-3858-4423-a87f-ff6061994dda)

```text
§ 4. Het VEKA legt hoogstens eenmaal per twaalf maanden een evaluatie van de quota- en productiedoelstellingen, vermeld in § 2, voor aan de Vlaamse Regering indien :
1° het aantal beschikbare certificaten minder dan 105 % of meer dan 125 % bedraagt van het aantal voor te leggen certificaten;
2° de verhouding tussen het aantal toegekende voor de certificatenverplichting aanvaardbare certificaten en de totale bruto geproduceerde groene stroom meer dan 5 % afwijkt van de verhouding bij de vorige evaluatie;
3° de werkelijke productie per hernieuwbare energiebron meer dan 10 % afwijkt van de subdoelstellingen per hernieuwbare energiebron, vermeld in § 2. In dat geval wordt tevens geëvalueerd welke de oorzaken zijn van die afwijkingen en worden remediërende maatregelen of bijsturing van de subdoelstellingen voorgesteld.
De resultaten van de evaluatie worden door het VEKA publiek gemaakt.
Indien uit deze evaluatie blijkt dat een verwachte daling van het bruto binnenlands elektriciteitsverbruik groter zal zijn dan de verplichte stijging van de doelstelling, vermeld in § 2, doet de Vlaamse Regering een voorstel om de doelstellingen, vermeld in § 2 te verhogen.
Indien Europese verplichtingen aanleiding geven tot een met de in § 2 vermelde doelstellingen niet haalbaar aandeel groene stroom, doet de Vlaamse Regering een voorstel om de doelstellingen, vermeld in § 2, te verhogen.
Indien de Vlaamse Regering certificaten aanvaardt voor groene stroom die niet is geproduceerd in het Vlaamse Gewest, doet de Vlaamse Regering een voorstel om de doelstellingen, vermeld in § 2, te verhogen.
```

### flemish-energy-decree-2009 p-e21e2ce9d5e5c222a032ef91 (cited by lk-5c0db9eb-6ef6-48bd-85d3-012799bd2550, lk-6699f1bd-cc2a-4a46-9015-48be24c1b750, lk-b1ba6d21-3858-4423-a87f-ff6061994dda)

```text
§ 1. Iedere persoon die in het jaar n-1 geregistreerd stond als toegangshouder in het toegangsregister van een elektriciteitsdistributienetbeheerder, een beheerder van een gesloten distributienet, de beheerder van het plaatselijk vervoernet van elektriciteit of transmissienetbeheerder, op een afnamepunt in het Vlaamse Gewest, en geen netbeheerder is, is verplicht jaarlijks, uiterlijk op 31 oktober van het jaar n, bij de Vlaamse Nutsregulator het aantal warmtekrachtcertificaten in te dienen dat bepaald wordt met toepassing van § 2.
```

### flemish-energy-decree-2009 p-cbfa908e395a77df7fdf3e81 (cited by lk-5c0db9eb-6ef6-48bd-85d3-012799bd2550, lk-6699f1bd-cc2a-4a46-9015-48be24c1b750, lk-bd494c1e-1e1e-4458-b88c-5827fbcb9bee)

```text
§ 2. Het aantal warmte-krachtcertificaten dat in een bepaald jaar n moet worden ingediend, wordt vastgesteld met de formule :
Cw = W x Ev, waarbij :
Cw gelijk is aan het aantal in het jaar n in te dienen warmte-krachtcertificaten door een bepaalde toegangshouder; W gelijk is aan :
1° 0,0119 als het jaar n gelijk is aan 2006;
2° 0,0216 als het jaar n gelijk is aan 2007;
3° 0,0296 als het jaar n gelijk is aan 2008;
4° 0,0373 als het jaar n gelijk is aan 2009;
5° 0,0439 als het jaar n gelijk is aan 2010;
6° 0,0490 als het jaar n gelijk is aan 2011;
7° 0,0760 als het jaar n gelijk is aan 2012;
8° 0,086 als het jaar n gelijk is aan 2013;
9° 0,098 als het jaar n gelijk is aan 2014;
10° 0,105 als het jaar n gelijk is aan 2015;
11° 0,112 als het jaar n gelijk is aan 2016;
12° 0,112 als het jaar n gelijk is aan 2017;
13° 0,112 als het jaar n gelijk is aan 2018;
14° 0,112 als het jaar n gelijk is aan 2019 tot en met 2024;
15° 0,14 als het jaar n gelijk is aan 2025 tot en met 2031
Ev gelijk is aan de totale hoeveelheid elektriciteit, uitgedrukt in MWh die in het jaar n-1 afgenomen werd op afnamepunten in het Vlaamse Gewest waarop de betrokken persoon geregistreerd stond als toegangshouder in het toegangsregister van de betrokken elektriciteitsdistributienetbeheerder, beheerder van een gesloten distributienet, beheerder van het plaatselijke vervoernet van elektriciteit of transmissienetbeheerder. Daarbij wordt de afname per afnamepunt beperkt tot de afname tijdens de periode waarin de betrokken persoon geregistreerd stond als toegangshouder.
Wanneer een bandingfactor wordt vastgelegd voor een warmte-krachtinstallatie met een nominaal elektrisch vermogen van meer dan 50 MW, wordt het aantal in te dienen warmte-krachtcertificaten geëvalueerd en eventueel verhoogd door de Vlaamse Regering.
```

### flemish-energy-decree-2009 p-4203c9bf685781684bb463ff (cited by lk-6699f1bd-cc2a-4a46-9015-48be24c1b750, lk-b1ba6d21-3858-4423-a87f-ff6061994dda, lk-bd494c1e-1e1e-4458-b88c-5827fbcb9bee)

```text
§ 2/1. In afwijking van paragraaf 2 wordt Ev vanaf 31 maart 2017 verminderd met de volgende hoeveelheden:
1° voor de afname tussen 1000 MWh en 5000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 47% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was. De vermindering geldt enkel voor bedrijfsvestigingen waarvan de hoofdactiviteit behoort tot NACE-BEL 2025 RSZ-code 05 tot en met 33 (industrie en winning van delfstoffen), RSZ-code 46391 of RSZ-code 52100 of code 52241;
2° voor de afname tussen 5000 MWh en 20.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 47% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was. De vermindering geldt enkel voor bedrijfsvestigingen waarvan de hoofdactiviteit behoort tot NACE-BEL 2025 RSZ-code 05 tot en met 33 (industrie en winning van delfstoffen), RSZ-code 46391 of RSZ-code 52100 of RSZ-code 52241;
3° voor de afname tussen 20.000 MWh en 100.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 50% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;
4° voor de afname tussen 100.000 MWh en 250.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 80% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;
5° voor de afname boven 250.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 85% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was.
Het geheel van afnamepunten van afnemers op een op 1 juli 2011 bestaand net dat voldoet aan de criteria van artikel 1.1.3, 56° /2, wordt als één afnamepunt beschouwd.
Het geheel van afnamepunten van afnemers van een na 1 juli 2011 aangelegd net dat voldoet aan de criteria van artikel 1.1.3, 56° /2, wordt als één afnamepunt beschouwd, voor zover het gesloten distributienet is aangesloten op het transmissienet of het plaatselijke vervoersnet van elektriciteit.
De vermindering zoals bepaald in punt 1° en 2° van het eerste lid geldt enkel voor bedrijfsvestigingen waarvan de hogervermelde RSZ-codes op 31 december van het afnamejaar door de toegangshouder in het toegangsregister zijn opgenomen. Hiertoe dient de afnemer de betreffende RSZ-code mee te delen aan zijn toegangshouder.
§ 2/2. In afwijking van paragraaf 2 wordt voor de afnamepunten van stationaire elektriciteitsopslagfaciliteiten die rechtstreeks aan het elektriciteitsdistributienet, het plaatselijk vervoernet van elektriciteit of het transmissienet zijn aangesloten en voor zover deze elektriciteitsopslagfaciliteit als enige aangesloten is op dit toegangspunt, de factor Ev, vermeld in paragraaf 2, verminderd met 100% van de hoeveelheid elektriciteit die in n-1 werd afgenomen op het afnamepunt van de betrokken elektriciteitsopslagfaciliteiten en die via het toegangspunt van de betrokken elektriciteitsopslagfaciliteiten gedurende de periode in het jaar n-1 waarvan de certificaatplichtige, vermeld in paragraaf 1, toegangshouder was, terug werd geïnjecteerd in het net.
```

### flemish-energy-decree-2009 p-883643dd6a8a7fb2e7bd4929 (context by lk-b1ba6d21-3858-4423-a87f-ff6061994dda, lk-d3d389f8-8484-45ca-9ce4-664d4dd12314)

```text
§ 3. In afwijking van paragraaf 2 wordt Ev vanaf 31 maart 2017 verminderd met de volgende hoeveelheden:
1° voor de afname tussen 1000 MWh en 20.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 47% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was. Die vermindering geldt alleen voor bedrijfsvestigingen waarvan de hoofdactiviteit behoort tot NACE-BEL 2025 RSZ-code 05 tot en met 33 (industrie en winning van delfstoffen), RSZ-code 46391, RSZ-code 52100 of RSZ-code 52241 en geldt enkel voor bedrijfsvestigingen waarvan hogervermelde RSZ-codes op 31 december van het afnamejaar door de toegangshouder in het toegangsregister zijn geregistreerd. Hiertoe dient de afnemer de betreffende RSZ-code mee te delen aan zijn toegangshouder;
2° voor de afname tussen 20.000 MWh en 100.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 80% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;
3° voor de afname tussen 100.000 MWh en 250.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 80% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;
4° voor de afname boven 250.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 98% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;
5° de hoeveelheid elektriciteit waarvoor grote verbruikers of gegroepeerde verbruikers met een totaal verbruik van meer dan 5 GWh in naam van de certificaatplichtige groenestroomcertificaten hebben ingediend.
De modaliteiten en de te volgen procedure voor de indiening van de groenestroomcertificaten door grote verbruikers of gegroepeerde verbruikers zullen worden bepaald door de Vlaamse Regering.
Het geheel van afnamepunten van afnemers op een op 1 juli 2011 bestaand net dat voldoet aan de criteria van artikel 1.1.3, 56°/2, wordt als één afnamepunt beschouwd.
Het geheel van afnamepunten van afnemers van een na 1 juli 2011 aangelegd net dat voldoet aan de criteria van artikel 1.1.3, 56°/2, wordt als één afnamepunt beschouwd, voor zover het gesloten distributienet is aangesloten op het transmissienet of het plaatselijk vervoersnet van elektriciteit.
In afwijking van het derde en vierde lid wordt het geheel van afnemers die instaan voor het verzorgen van openbaar vervoer niet als één afnamepunt beschouwd.
§ 3/1. In afwijking van paragraaf 2 wordt voor de afnamepunten van stationaire elektriciteitsopslagfaciliteiten die rechtstreeks op het elektriciteitsdistributienet, het plaatselijk vervoernet van elektriciteit of het transmissienet zijn aangesloten en voor zover deze elektriciteitsopslagfaciliteit als enige aangesloten is op dit toegangspunt, de factor Ev, vermeld in paragraaf 2, verminderd met 100% van de hoeveelheid elektriciteit die in n-1 werd afgenomen op het afnamepunt van de betrokken elektriciteitsopslagfaciliteiten en die via het toegangspunt van de betrokken elektriciteitsopslagfaciliteiten gedurende de periode in het jaar n-1 waarvan de certificaatplichtige, vermeld in paragraaf 1, toegangshouder was, terug werd geïnjecteerd in het net.
```

### flemish-energy-decree-2009 p-be19ed68e151595c3c2366ea (cited by lk-b1ba6d21-3858-4423-a87f-ff6061994dda, lk-bd494c1e-1e1e-4458-b88c-5827fbcb9bee)

```text
§ 3. Het VEKA legt hoogstens eenmaal per twaalf maanden een evaluatie van de quotadoelstellingen, vermeld in § 2, voor aan de Vlaamse Regering indien :
1° het aantal beschikbare certificaten minder dan 105 % of meer dan 125 % bedraagt van het aantal voor te leggen certificaten;
2° de verhouding tussen het aantal toegekende voor de certificatenverplichting aanvaardbare certificaten en de gerealiseerde warmte-krachtbesparing meer dan 5 % afwijkt van de verhouding bij de vorige evaluatie.
De resultaten van de evaluatie worden door het VEKA publiek gemaakt.
De Vlaamse Regering kan onder meer op basis van die evaluatie de quotadoelstelling zoals vermeld in dit artikel aanpassen.
```

### flemish-energy-decree-2009 p-364c92f3c44f7c626007c6da (context by lk-b1ba6d21-3858-4423-a87f-ff6061994dda)

```text
§ 1. De Vlaamse Regering bepaalt onder welke voorwaarden de Vlaamse Nutsregulator een garantie van oorsprong toekent aan de eigenaar van een productie-installatie die in het Vlaamse Gewest ligt, of aan de natuurlijke persoon of rechtspersoon die de eigenaar daarvoor heeft aangewezen, voor:
1° elke MWh elektriciteit die in de installatie wordt opgewekt uit hernieuwbare energiebronnen of kwalitatieve warmte-krachtkoppeling;
2° elke MWh gas die in de installatie wordt opgewekt uit hernieuwbare energiebronnen;
3° elke MWh warmte of koude die in de installatie wordt opgewekt uit hernieuwbare energiebronnen.
De Vlaamse Regering kan beslissen om ook garanties van oorsprong toe te laten kennen voor elektriciteit, gas, warmte of koude die is opgewekt uit andere energiebronnen, en voor vloeibare of vaste brandstoffen.
De Vlaamse Nutsregulator kent die garanties van oorsprong toe op basis van de productiewaarden en gegevens die met dat doel worden bezorgd door de instantie die de Vlaamse Regering daarvoor heeft aangewezen.
```

### flemish-energy-decree-2009 p-1d105bfb2ec6ed264d5da2a9 (context by lk-be4fc285-33d0-483d-879f-bdf3d06389b1)

```text
De Vlaamse Regering kan een veiligheidscode vaststellen die de technische maatregelen die noodzakelijk zijn voor de veiligheid met betrekking tot warmte- en koudedistributie bepaalt in het kader van het ontwerp, de aanleg, de exploitatie en de ingebruikstelling van alle installaties voor warmte- en koudedistributie in het Vlaamse Gewest en in het kader van de uitvoering van werken door derden aan of in de nabije omgeving van installaties voor koude- en warmtedistributie
```

### flemish-energy-decree-2009 p-c3f28a66a581ec0339f014da (cited by lk-be4fc285-33d0-483d-879f-bdf3d06389b1)

```text
§ 1. Groenestroomcertificaten en warmte-krachtcertificaten kunnen worden aangewend als in te dienen bewijsstuk in het kader van de certificatenverplichting, vermeld in respectievelijk artikel 7.1.10 en artikel 7.1.11.
```

### flemish-energy-decree-2009 p-706fe075820eaa65dd4b85c1 (context by lk-be4fc285-33d0-483d-879f-bdf3d06389b1)

```text
§ 2. Een groenestroomcertificaat of een warmte-krachtcertificaat kan slechts eenmaal worden ingediend in het kader van de certificatenverplichting, in de zin van § 1.
```

### flemish-energy-decree-2009 p-f8822928f778a2f1b90ab6be (cited by lk-bf7c323d-eec8-49c5-b41d-4c62a506ff6a, lk-d3d389f8-8484-45ca-9ce4-664d4dd12314)

```text
§ 2. Het aantal groenestroomcertificaten dat in een bepaald jaar n moet worden ingediend, wordt tot en met 31 maart 2012 vastgesteld met de formule :
C = G x Ev, waarbij :
C gelijk is aan het aantal in het jaar n in te dienen groenestroomcertificaten door een bepaalde toegangshouder;
G gelijk is aan :
1° 0,008 als het jaar n gelijk is aan 2003;
2° 0,012 als het jaar n gelijk is aan 2004;
3° 0,020 als het jaar n gelijk is aan 2005;
4° 0,025 als het jaar n gelijk is aan 2006;
5° 0,030 als het jaar n gelijk is aan 2007;
6° 0,0375 als het jaar n gelijk is aan 2008;
7° 0,0490 als het jaar n gelijk is aan 2009;
8° 0,0525 als het jaar n gelijk is aan 2010;
9° 0,0600 als het jaar n gelijk is aan 2011;
10° 0,0700 als het jaar n gelijk is aan 2012;
Ev gelijk is aan de totale hoeveelheid elektriciteit, uitgedrukt in MWh die in het jaar n-1 afgenomen werd op afnamepunten in het Vlaamse Gewest waarop de betrokken persoon geregistreerd stond als toegangshouder in het toegangsregister van de betrokken elektriciteitsdistributienetbeheerder, beheerder van een gesloten distributienet, beheerder van het plaatselijke vervoernet van elektriciteit of transmissienetbeheerder. Daarbij wordt de afname per afnamepunt beperkt tot de afname tijdens de periode waarin de betrokken persoon geregistreerd stond als toegangshouder.
Het aantal groenestroomcertificaten dat in een bepaald jaar n moet worden ingediend, wordt vanaf 31 maart 2013 vastgesteld met de formule :
C = Gr x Ev, waarbij :
C gelijk is aan het aantal in het jaar in te dienen groenestroomcertificaten door een bepaalde toegangshouder;
Ev gelijk is aan de totale hoeveelheid elektriciteit, uitgedrukt in MWh die in het jaar n-1 afgenomen werd op afnamepunten in het Vlaamse Gewest waarop de betrokken persoon geregistreerd stond als toegangshouder in het toegangsregister van de betrokken elektriciteitsdistributienetbeheerder, beheerder van een gesloten distributienet, beheerder van het plaatselijke vervoernet van elektriciteit of transmissienetbeheerder. Daarbij wordt de afname per afnamepunt beperkt tot de afname tijdens de periode waarin de betrokken persoon geregistreerd stond als toegangshouder;
Gr gelijk is aan :
```

### flemish-energy-decree-2009 p-1e69c87bed115e03eaf5a9b3 (context by lk-c2cafba2-c0b1-42ae-8f66-41ab199025fc)

```text
§ 5. De netbeheerder kan de uitbetaling schorsen van de minimumsteun, bedoeld in § 1 en § 3, aan installaties, aangesloten op zijn net of op gesloten distributienetten, gekoppeld aan zijn net, indien deze niet voldoen aan de verplichtingen, opgelegd in of krachtens de technische reglementen, vermeld in artikel 4.2.1, tot alsnog aan deze verplichtingen wordt voldaan.
```

### flemish-energy-decree-2009 p-d00ed4922b22a0c7a23ed07e (cited by lk-c2cafba2-c0b1-42ae-8f66-41ab199025fc)

```text
De Vlaamse Regering kan besluiten om, na advies van de Vlaamse Nutsregulator, in het kader van de verplichtingen van artikelen 7.1.10 en 7.1.11, certificaten te aanvaarden die respectievelijk worden toegekend voor elektriciteitsproductie uit hernieuwbare energie en primaire energiebesparing door kwalitatieve warmtekrachtkoppeling in installaties buiten het Vlaamse Gewest.
Voor het aanvaarden van de in het eerste lid vermelde certificaten dienen een aantal randvoorwaarden vervuld te zijn. Die randvoorwaarden hebben betrekking op het bestaan van gelijke of gelijkwaardige garanties inzake de aflevering en op de goede werking van de certificatenmarkt.
De Vlaamse Regering stelt de procedure en voorwaarden vast voor de aanvaarding van dergelijke certificaten in het kader van de verplichtingen van artikelen 7.1.10 en 7.1.11. De Vlaamse Regering kan een voorwaarde tot wederkerigheid instellen.
De Vlaamse Regering sluit hierover een samenwerkingsakkoord af met de federale overheid, de andere gewesten of andere landen.
```

### flemish-energy-decree-2009 p-9394ff9534c4234b8c88a434 (context by lk-c2cafba2-c0b1-42ae-8f66-41ab199025fc)

```text
Een garantie van oorsprong kan alleen worden ingeleverd op de wijze, vermeld in artikel 7.1/1.2, voor de staving van de levering van een hoeveelheid energie uit hernieuwbare energiebronnen of kwalitatieve warmte-krachtkoppeling, als die levering plaatsvindt binnen twaalf maanden na het einde van de productieperiode van de energie waarvoor de garanties van oorsprong werden toegekend.
De Vlaamse Nutsregulatorkan een garantie van oorsprong, die nog ingeleverd kan worden, op verzoek van de eigenaar ervan vernietigen. De betrokken eigenaar kan aan de Vlaamse Nutsregulatorvragen om de vernietiging van de garanties van oorsprong in kwestie te attesteren.
```

### flemish-energy-decree-2009 p-d030e7d678baa89435ee3b0e (cited by lk-d3d389f8-8484-45ca-9ce4-664d4dd12314)

```text
1° 0,14 in 2013;
2° 0,155 in 2014;
3° 0,168 in 2015;
4° 0,18 in 2016;
5° 0,23 in 2017;
6° 0,205 in 2018;
7° 0,215 in 2019 tot 2023;
8° 0,18 in 2024;
9° 0,11 in 2025;
10° 0,11 in 2026;
11° 0,11 in 2027;
12° 0,11 in 2028;
13° 0,10 in 2029;
14° 0,09 in 2030;
15° 0,08 in 2031 en daarna.
Wanneer een bandingfactor wordt vastgelegd voor een installatie voor de productie van groene stroom met een nominaal elektrisch vermogen van meer dan 20 MW, wordt het aantal in te dienen groenestroomcertificaten geëvalueerd en eventueel verhoogd door de Vlaamse Regering.
De Vlaamse Regering stelt ook voor elk jaar een bruto binnenlandse groenestroomproductie voorop en legt indicatieve subdoelstellingen per hernieuwbare energiebron vast die erop gericht zijn de vooropgestelde bruto binnenlandse groenestroomproductie te bereiken.
```

### flemish-energy-decree-2009 p-ff9a2e159d898716d8d29859 (context by lk-e1a3e6ba-f94b-41fd-97fa-d426c0bdf121)

```text
De netbeheerder heeft het recht op toegang tot de ruimte(s) waardoor de aansluitkabel loopt of de ruimte waarin de elektriciteits- of aardgasmeter is opgesteld en waarover hij het eigendoms- of gebruiksrecht heeft, voor werken aan de aansluiting, de plaatsing, de inschakeling, de controle of de meteropname van de elektriciteitsmeter, inclusief de budgetmeter voor elektriciteit en de stroombegrenzer, of van de aardgasmeter, inclusief de budgetmeter voor aardgas.
De netgebruiker verschaft de netbeheerder onmiddellijk toegang op eenvoudig mondeling verzoek na behoorlijke legitimatie.
```

### flemish-energy-decree-2009 p-c4629310b02790b1635bee8e (cited by lk-e1a3e6ba-f94b-41fd-97fa-d426c0bdf121)

```text
Om de drie jaar, en voor het eerst vóór 1 oktober van het jaar dat volgt op de inwerkingtreding van dit decreet, legt de Vlaamse Regering een evaluatierapport over de certificatenverplichtingen hernieuwbare energie en kwalitatieve warmtekrachtkoppeling voor aan het Vlaams Parlement. Dat rapport evalueert de effecten en de kosteneffectiviteit van de certificatenverplichtingen.
```

### flemish-energy-decree-2009 p-7d14118ddba6c764bb3b670c (context by lk-e1a3e6ba-f94b-41fd-97fa-d426c0bdf121)

```text
De tegemoetkomingen die op basis van de steunprogramma's in deze titel kunnen worden toegekend ter bevordering van het rationeel energiegebruik, het rationeel energiebeheer, het gebruik van hernieuwbare energiebronnen, worden toegekend binnen de perken van de beschikbare kredieten van het Energiefonds of de algemene uitgavenbegroting.
```

