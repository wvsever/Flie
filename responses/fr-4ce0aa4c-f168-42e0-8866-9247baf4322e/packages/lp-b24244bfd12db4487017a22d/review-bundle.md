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
  "seconds": 10.4,
  "detail": "run by the remote factory executor at 7dfa219ecce12dfb491440f6eca3a5c3e310127c"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.4,
  "detail": "run by the remote factory executor at 7dfa219ecce12dfb491440f6eca3a5c3e310127c"
 }
]
```

## lk-5fb7a8aa-55b4-4e8d-a73c-6e504c528de9

- inputSha256: `c3943a6824c2ed907062e44fb623f36732a5ce4c7011f49bd3efbbe0fa238b67`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-4841577d094613b2564379a4 (context), flemish-energy-decree-2009/p-214b4d1298619976687b3c3d (cited), flemish-energy-decree-2009/p-4950db1090c4ccea0d54718a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5fb7a8aa-55b4-4e8d-a73c-6e504c528de9","kind":"obligation","title":"Monthly EPB-related records from permitting authorities","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-214b4d1298619976687b3c3d","versionId":"1443348","versionStart":"2022-03-21","quote":"Iedere overheid die bevoegd is om omgevingsvergunningen voor stedenbouwkundige handelingen te verlenen of meldingen te registreren, bezorgt het VEKA maandelijks en elektronisch een lijst van de gemelde, vergunde, geschorste en vernietigde gestarte en voltooide werken, wijzigingen of handelingen waarvoor EPB-eisen gelden."}],"actor":{"text":"Authority competent to issue urban planning environmental permits or register notifications","evidenceIds":["e1"]},"action":{"text":"Send VEKA an electronic list of the relevant EPB-subject works, modifications or acts with the statuses identified in the source.","evidenceIds":["e1"]},"conditions":[{"text":"Works, modifications or acts subject to EPB requirements.","evidenceIds":["e1"]}],"timing":[{"text":"Monthly.","evidenceIds":["e1"]}],"limitations":["Article 11.1.14 §2: public authority duty, not a contractor's filing duty; exact data exchange format and municipal additional requirements require separate verification.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-60e6d09b-9478-4269-a4fa-f5815f5f00a9

- inputSha256: `3bb98f2c8cbdb10e904fa8d3be5c4d87cbabf5c34342f59644a3fae412c955dd`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-1d5a7db94426f6be2a769d04 (context), flemish-energy-decree-2009/p-038f77b021a70c7b45a68ea0 (cited), flemish-energy-decree-2009/p-2b6fd0d3ae6c2299b1d87e95 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-60e6d09b-9478-4269-a4fa-f5815f5f00a9","kind":"reference","title":"EPB declarant S-level deviation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-038f77b021a70c7b45a68ea0","versionId":"1490045","versionStart":"2023-12-17","quote":"1.8. Afwijking bij niet-conformiteit met de EPB-eisen op het vlak van het S-peil"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-038f77b021a70c7b45a68ea0","versionId":"1490045","versionStart":"2023-12-17","quote":"Als in de EPB-aangifte wordt opgegeven dat niet voldaan is aan een of meer eisen met betrekking tot het S-peil, wordt voor elke overschrijding de overeenkomstige afwijking op het vlak van het S-peil, uitgedrukt in kWh, als volgt bepaald:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-038f77b021a70c7b45a68ea0","versionId":"1490045","versionStart":"2023-12-17","quote":"(Saangifte-Seis)Abol,aangifte"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-038f77b021a70c7b45a68ea0","versionId":"1490045","versionStart":"2023-12-17","quote":"Saangifte de in de EPB-aangifte vermelde waarde van het S-peil, in kWh/m²;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-038f77b021a70c7b45a68ea0","versionId":"1490045","versionStart":"2023-12-17","quote":"Seis de maximaal toegestane waarde van het S-peil voor de betreffende bestemming, in kWh/m²;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-038f77b021a70c7b45a68ea0","versionId":"1490045","versionStart":"2023-12-17","quote":"Abol,aangifte de in de EPB-aangifte vermelde equivalente boloppervlakte die hoort bij het betreffende S-peil, in m²."}],"actor":{"text":"Authority calculating administrative fine for EPB declarant","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Determine S-level exceedance deviation in kWh as declared minus maximum S-level multiplied by declared equivalent sphere area.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"EPB declaration indicates one or more unmet S-level requirements.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Annex part 1 section 1.8; verify original mathematical notation and applicable fine multiplier.","Archived wording only; verify authentic publication, operative dates, cross-references, calculation notation, units and implementing provisions. Evidence extraction preserves flattened text, not mathematical layout. Independent legal and technical review required; not an executable rule."]}
```

## lk-6198cbd3-00df-44c5-8244-23f09375d333

- inputSha256: `7edbb519a22d0b4cf2530eb63dc3febf1aa569bdcd3f51fbeb64e31846384b12`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-d8c556b93934b465a332278d (context), flemish-energy-decree-2009/p-0752401d8da4c1c0861dd5d2 (cited), flemish-energy-decree-2009/p-8855c8981be4759d9e9996f4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6198cbd3-00df-44c5-8244-23f09375d333","kind":"deadline","title":"Energy levy assessment roll and payment deadline","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"§ 1. Vóór 1 april van het jaar dat volgt op het heffingsjaar, wordt de heffing in het kohier ingeschreven en uitvoerbaar verklaard door de ambtenaar die de Vlaamse Regering daarvoor heeft aangewezen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"Ter uitvoering van het kohier worden de aanslagbiljetten naar de heffingsplichtigen gestuurd. Deze aanslagbiljetten bevatten:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"7° de uiterste betaaldatum;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"8° de termijn waarin de belastingschuldige bezwaar kan indienen, de benaming en het adres van de entiteit van de Vlaamse administratie die bevoegd is om het bezwaar te ontvangen, en de formaliteiten die daarbij moeten worden nageleefd."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"De heffingsplichtige moet de heffing betalen binnen twee maanden nadat het aanslagbiljet is verzonden."}],"actor":{"text":"Designated assessment official and levy payer","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Enter levy in assessment roll and declare enforceable; send assessment notice stating payment deadline and objection procedure; payer pays within statutory period.","evidenceIds":["e1","e2","e3","e4","e5"]},"timing":[{"text":"Roll before 1 April of following year; payment within two months after dispatch of notice.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Article 14.3.5 §1. Verify levy type, complete notice requirements and objection procedure.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-627f89d2-8d75-4af6-98ee-6dcf14602124

- inputSha256: `9392224cbb131b9527e94855a4ab87b6d0a621b7126e9e8b0a6459370fd24a11`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-1d857a2a62193a549d9658af (context), flemish-energy-decree-2009/p-a8d224bac3db9b96f610a209 (cited), flemish-energy-decree-2009/p-a33c1534206bd9495eacf3e0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-627f89d2-8d75-4af6-98ee-6dcf14602124","kind":"reference","title":"Contractual relationships and connections of private distribution networks","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-a8d224bac3db9b96f610a209","versionId":"1175655","versionStart":"2011-08-26","quote":"De gebruikers van een privédistributienet hebben alleen met de beheerder van het privédistributienet een contractuele relatie, en niet met de distributienetbeheerder, de beheerder van het plaatselijk vervoersnet van elektriciteit, de transmissienetbeheerder of de beheerder van het vervoersnet waarop het privédistributienet aangesloten is."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-a8d224bac3db9b96f610a209","versionId":"1175655","versionStart":"2011-08-26","quote":"De distributienetbeheerder, de beheerder van het plaatselijk vervoersnet van elektriciteit, de transmissienetbeheerder of de beheerder van het vervoersnet heeft alleen met de beheerder van het privédistributienet aangesloten op zijn net een reglementaire of contractuele relatie, en niet met de gebruikers van dat privédistributienet."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-a8d224bac3db9b96f610a209","versionId":"1175655","versionStart":"2011-08-26","quote":"Het privédistributienet is op elk moment slechts via één aansluitingspunt verbonden met het distributienet, het plaatselijk vervoersnet van elektriciteit, het transmissienet of het vervoersnet, tenzij de betrokken beheerders toestemming verlenen voor een meervoudige verbinding."}],"actor":{"text":"Private distribution network operator and users; upstream network operator","evidenceIds":["e1","e2","e3"]},"action":{"text":"Maintain contractual relationships between private-network users and private-network operator, and between upstream operator and private-network operator; private network has only one upstream connection point at any time unless operators permit multiple connections.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Multiple connections permitted with consent of relevant operators.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"One connection point unless permitted otherwise.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 4.7.2. Verify network classification and consent; distinguish private from closed distribution network.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-6699f1bd-cc2a-4a46-9015-48be24c1b750

- inputSha256: `e520b43da00a37fa21f17876616bad728adfd06bbaeeff64921bea823d9b8ee5`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-e21e2ce9d5e5c222a032ef91 (context), flemish-energy-decree-2009/p-cbfa908e395a77df7fdf3e81 (cited), flemish-energy-decree-2009/p-4203c9bf685781684bb463ff (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6699f1bd-cc2a-4a46-9015-48be24c1b750","kind":"financial","title":"Flemish cogeneration certificate quota formula in version 1540850","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-cbfa908e395a77df7fdf3e81","versionId":"1540850","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"§ 2. Het aantal warmte-krachtcertificaten dat in een bepaald jaar n moet worden ingediend, wordt vastgesteld met de formule :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-cbfa908e395a77df7fdf3e81","versionId":"1540850","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"Cw = W x Ev, waarbij :"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-cbfa908e395a77df7fdf3e81","versionId":"1540850","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"Cw gelijk is aan het aantal in het jaar n in te dienen warmte-krachtcertificaten door een bepaalde toegangshouder; W gelijk is aan :"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-cbfa908e395a77df7fdf3e81","versionId":"1540850","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"15° 0,14 als het jaar n gelijk is aan 2025 tot en met 2031"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-cbfa908e395a77df7fdf3e81","versionId":"1540850","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"Ev gelijk is aan de totale hoeveelheid elektriciteit, uitgedrukt in MWh die in het jaar n-1 afgenomen werd op afnamepunten in het Vlaamse Gewest waarop de betrokken persoon geregistreerd stond als toegangshouder in het toegangsregister van de betrokken elektriciteitsdistributienetbeheerder, beheerder van een gesloten distributienet, beheerder van het plaatselijke vervoernet van elektriciteit of transmissienetbeheerder. Daarbij wordt de afname per afnamepunt beperkt tot de afname tijdens de periode waarin de betrokken persoon geregistreerd stond als toegangshouder."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-cbfa908e395a77df7fdf3e81","versionId":"1540850","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"Wanneer een bandingfactor wordt vastgelegd voor een warmte-krachtinstallatie met een nominaal elektrisch vermogen van meer dan 50 MW, wordt het aantal in te dienen warmte-krachtcertificaten geëvalueerd en eventueel verhoogd door de Vlaamse Regering."}],"actor":{"text":"Statutory cogeneration certificate-liable access holder.","evidenceIds":["e1"]},"action":{"text":"Article 7.1.11(2) sets Cw = W × Ev, with W = 0.14 for 2025 through 2031 in this archived version, and Ev representing prior-year Flemish electricity offtake in MWh during registered access-holder periods. The version is indexed through 31 October 2027.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.","The coefficient listing does not prove validity through 2031. Review successor version and reductions in paragraphs 2/1 and 2/2; do not confuse with green electricity certificates.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-66b80789-25c0-4b25-a6f5-d240c5e21298

- inputSha256: `17c181b9ff02a48011f31816f3b91f7419472d70cef7278758173b9232cc859a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-faaf29bd1634f5acb0096dd1 (context), flemish-energy-decree-2009/p-f923faa33997c35783be8696 (cited), flemish-energy-decree-2009/p-85a78863f96d5753edcbbc39 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-66b80789-25c0-4b25-a6f5-d240c5e21298","kind":"deadline","title":"Tariff methodology consultation fallback procedure","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-f923faa33997c35783be8696","versionId":"1540841","versionStart":"2026-03-21","quote":"§ 1. Na gestructureerd, gedocumenteerd en transparant overleg met de distributienetbeheerders, werkt de Vlaamse Nutsregulator het ontwerp van tariefmethodologie uit die deze distributienetbeheerders moeten gebruiken voor het opstellen van hun tariefvoorstellen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-f923faa33997c35783be8696","versionId":"1540841","versionStart":"2026-03-21","quote":"De overlegprocedure, vermeld in het eerste lid, komt tot stand met akkoord van en in samenspraak met de distributienetbeheerders. Bij gebrek aan een akkoord tussen de Vlaamse Nutsregulator en de distributienetbeheerders over de overlegprocedure, wordt het overleg ten minste gehouden als volgt:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-f923faa33997c35783be8696","versionId":"1540841","versionStart":"2026-03-21","quote":"1° de Vlaamse Nutsregulator stuurt de oproeping voor de overlegvergadering naar de distributienetbeheerders. De Vlaamse Nutsregulator maakt die oproeping minstens acht dagen vóór de vergadering in kwestie op zijn website bekend alsook de documentatie met betrekking tot de agendapunten van die overlegvergadering. De oproeping vermeldt de plaats, de datum en het uur van de overlegvergadering, alsook de agendapunten;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-f923faa33997c35783be8696","versionId":"1540841","versionStart":"2026-03-21","quote":"2° na de overlegvergadering stelt de Vlaamse Nutsregulator een ontwerp van proces-verbaal op van de overlegvergadering waarin de argumenten van de verschillende partijen worden opgenomen, alsook de vastgestelde punten waarover wel of geen overeenstemming bestaat. De Vlaamse Nutsregulator zendt dat verslag ter goedkeuring over aan de aanwezige partijen binnen acht dagen na de overlegvergadering."}],"actor":{"text":"Flemish Utilities Regulator","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Develop draft tariff methodology after structured documented transparent operator consultation; absent agreement on consultation procedure, publish meeting invitation and documentation and send draft meeting minutes for approval.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Fallback deadlines apply if regulator and operators cannot agree consultation procedure.","evidenceIds":["e1","e2","e3","e4"]}],"timing":[{"text":"Publish invitation at least eight days before meeting; send draft minutes within eight days after meeting.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 4.1.31. assigned blocks 1–4. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-67e6ec08-178c-44ac-92be-b66c99ff6c5a

- inputSha256: `4deb7dcc09bfbd93f42db21619600298a63ba836ae5a4b469684ba9b243f0a48`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-dc0111287a8ad2bdcb606fa2 (context), flemish-energy-decree-2009/p-ac7b6205303a0c239b869569 (cited), flemish-energy-decree-2009/p-825cb6ff052f0bb67672f56b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-67e6ec08-178c-44ac-92be-b66c99ff6c5a","kind":"financial","title":"Legacy renewable electricity certificate allocation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"§ 1. Wat betreft installaties met startdatum voor 1 januari 2013 en gelegen in het Vlaamse Gewest, wordt een groenestroomcertificaat toegekend aan de eigenaar van de productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, voor iedere 1 000 kWh elektriciteit die in de installatie wordt opgewekt uit hernieuwbare energiebronnen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"Een productie-installatie met startdatum voor 1 januari 2013 krijgt enkel groenestroomcertificaten gedurende de periode van tien jaar. Indien de installatie in aanmerking komt voor de minimumsteun, vermeld in artikel 7.1.6, en die periode langer is dan tien jaar, krijgt de installatie groenestroomcertificaten gedurende de periode dat de installatie in aanmerking komt voor de minimumsteun."}],"actor":{"text":"Owner of production installation or designated person","evidenceIds":["e1","e2"]},"action":{"text":"Receive one green electricity certificate per 1,000 kWh renewable electricity produced for covered legacy installation.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Start date before 1 January 2013; located in Flemish Region.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Longer minimum-support period under article 7.1.6 applies instead if eligible.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Ten years unless longer qualifying minimum-support period.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"One certificate per 1,000 kWh.","evidenceIds":["e1","e2"]}],"limitations":["Article 7.1.1.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-6979b033-64b7-42c6-a9cd-4106ee6ac156

- inputSha256: `1c85108b6d94dc29e584b6c2fdf0d3d88ad09e7f9647fc91619910e8ebcad966`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-77d963455b56df5405726b77 (context), flemish-energy-decree-2009/p-ba5c39a629182858d0f98163 (cited), flemish-energy-decree-2009/p-bb42c6f849638b8c864d2337 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6979b033-64b7-42c6-a9cd-4106ee6ac156","kind":"obligation","title":"Information when installing a digital meter","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ba5c39a629182858d0f98163","versionId":"1375238","versionStart":"2019-06-21","quote":"Als een digitale meter wordt geplaatst, zorgt de netbeheerder ervoor dat de netgebruiker en in voorkomend geval de betrokkene voldoende geïnformeerd en geadviseerd worden over:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-ba5c39a629182858d0f98163","versionId":"1375238","versionStart":"2019-06-21","quote":"1° de verplichte informatie met betrekking tot de verwerking van hun persoonsgegevens die op grond van de algemene verordening gegevensbescherming verstrekt moet worden;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-ba5c39a629182858d0f98163","versionId":"1375238","versionStart":"2019-06-21","quote":"2° het volledige potentieel dat de meter heeft, over het gebruik van de gegevens van de digitale meter en over de mogelijkheid om hun energieverbruik te controleren."}],"actor":{"text":"Network operator","evidenceIds":["e1","e2","e3"]},"action":{"text":"Ensure the network user and, where applicable, the data subject are sufficiently informed and advised about mandatory GDPR information, the meter's full potential, use of data and monitoring energy consumption.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Installation of a digital meter.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 4.1.22/13 first paragraph; verify applicable GDPR disclosures and implementing provisions.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-69869224-a6f5-4f2d-89ee-09a9752b7d39

- inputSha256: `fb2b5425a4db72f4749e726937bfe36f52fffb3f7323b6c142ab49b6b5d7ecc3`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-e959b84101b275ac6d00454a (context), flemish-energy-decree-2009/p-4b0a5c7d507d2bd49d672551 (cited), flemish-energy-decree-2009/p-2d5b4aea00ddc653fe87a847 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-69869224-a6f5-4f2d-89ee-09a9752b7d39","kind":"obligation","title":"Separate PV expansion production meter and inverter","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-4b0a5c7d507d2bd49d672551","versionId":"1507393","versionStart":"2025-01-01","quote":"Als een installatie voor zonne-energie wordt uitgebreid in een periode die recht geeft op een andere minimumsteun dan de minimumsteun op de datum van indienstneming van de oorspronkelijke installatie of de vorige uitbreiding, moet een aparte productiemeter en omvormer worden geplaatst voor de meting van de productie van de bijgeplaatste zonnepanelen. De minimumsteun voor de groenestroomcertificaten toegekend voor de productie via deze bijgeplaatste zonnepanelen is de minimumsteun van de datum van indienstneming van de uitbreiding van de installatie."}],"actor":{"text":"Actor expanding solar installation","evidenceIds":["e1"]},"action":{"text":"Install separate production meter and inverter for added solar panels where expansion falls in different minimum-support period; apply expansion commissioning-date support to certificates attributable to added panels.","evidenceIds":["e1"]},"conditions":[{"text":"Expansion qualifies for different minimum support from original commissioning or previous expansion.","evidenceIds":["e1"]}],"limitations":["Article 7.1.6.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-6a1e4409-3493-43c5-ab67-1885ac60d5f8

- inputSha256: `1f07a880d101b73b66d3503fc27cfa9190fe50cc3e22681f22c380177e3e6f8c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-294f421eeadaef2f1c814406 (context), flemish-energy-decree-2009/p-1d66bafffb7190909ca0425c (cited), flemish-energy-decree-2009/p-ae08539b4afa946bf68373d8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6a1e4409-3493-43c5-ab67-1885ac60d5f8","kind":"financial","title":"Energy support maximum for individuals and noncommercial entities","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-1d66bafffb7190909ca0425c","versionId":"1278026","versionStart":"2015-12-10","quote":"§ 1. De tegemoetkomingen die ter uitvoering van deze titel worden toegekend aan natuurlijke personen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen, kunnen maximaal 100 % van de in aanmerking komende kosten bedragen."}],"actor":{"text":"Grant-awarding authority under title VIII","evidenceIds":["e1"]},"action":{"text":"Limit support granted to natural persons, noncommercial institutions and public-law legal persons to the maximum proportion of eligible costs.","evidenceIds":["e1"]},"conditions":[{"text":"Support awarded under this title.","evidenceIds":["e1"]}],"quantities":[{"text":"Maximum 100% of eligible costs.","evidenceIds":["e1"]}],"limitations":["Article 8.7.2 §1. Ceiling, not entitlement; verify programme-specific rates and conditions.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-4841577d094613b2564379a4 (context by lk-5fb7a8aa-55b4-4e8d-a73c-6e504c528de9)

```text
§ 1. Het VEKA houdt een energieprestatiedatabank bij. Het VEKA ziet erop toe dat regelmatig bijgewerkte lijsten met geregistreerde verslaggevers ter beschikking worden gesteld.
```

### flemish-energy-decree-2009 p-214b4d1298619976687b3c3d (cited by lk-5fb7a8aa-55b4-4e8d-a73c-6e504c528de9)

```text
§ 2. De Vlaamse Regering bepaalt welke gegevens uit de melding, de aanvraag voor de omgevingsvergunning voor stedenbouwkundige handelingen en de omgevingsvergunning voor stedenbouwkundige handelingen door de overheid die de omgevingsvergunning voor stedenbouwkundige handelingen heeft verleend, elektronisch worden bijgehouden. Iedere overheid die bevoegd is om omgevingsvergunningen voor stedenbouwkundige handelingen te verlenen of meldingen te registreren, bezorgt het VEKA maandelijks en elektronisch een lijst van de gemelde, vergunde, geschorste en vernietigde gestarte en voltooide werken, wijzigingen of handelingen waarvoor EPB-eisen gelden. Deze gegevens worden opgenomen in de energieprestatiedatabank. De Vlaamse Regering legt vast in welke vorm die gegevens uitgewisseld worden.
Wanneer de gemeente strengere eisen vastlegt, als bedoeld in artikel 11.1.1, § 1/1, dan vermeld zij op de lijst, vermeld in het eerste lid, tevens voor welke stedenbouwkundige vergunningen deze strengere eisen van toepassing zijn.
Elke aangifteplichtige of verslaggever, woonachtig of met zetel in België, wordt in de energieprestatiedatabank uniek geïdentificeerd aan de hand van het ondernemingnummer, het rijksregisternummer of het vreemdelingennummer. De Vlaamse Regering kan voor aangifteplichtigen of verslaggevers die niet woonachtig zijn of een zetel hebben in België een alternatieve identificatiemethode vastleggen. De Vlaamse Regering bepaalt de manier waarop deze gegevens in de energieprestatiedatabank worden opgenomen.
In de energieprestatiedatabank worden de documenten, vermeld in artikel 11.1.13, opgenomen en bijgehouden. De Vlaamse Regering zal tevens bepalen welke individuele stavingstukken hierbij in dit kader door de verslaggever worden ingediend en die in de energieprestatiedatabank worden bijgehouden. Het VEKA is verantwoordelijk voor de verwerking van de persoonsgegevens. De stavingstukken worden gedurende een periode van tien jaar bewaard.
De gegevens in de energieprestatiedatabank, met uitzondering van de individuele stavingstukken zoals bepaald door de Vlaamse Regering, zijn alleen toegankelijk voor de diensten van de Vlaamse overheid en de betrokken vergunningverlenende overheid. De verslaggever en de aangifteplichtige hebben alleen toegang tot de gegevens van hun eigen dossiers. De Vlaamse Regering bepaalt tot welke delen van de EPB-aangifte de eigenaar van het gebouw, die geen aangifteplichtige is, toegang heeft. De netbeheerder of zijn werkmaatschappij heeft in het kader van de uitvoering van de hun door of krachtens dit decreet opgelegde openbaredienstverplichtingen toegang tot de energieprestatiedatabank. De Vlaamse Regering bepaalt nadere voorwaarden betreffende welke gegevens worden vrijgegeven en de wijze waarop deze worden vrijgegeven.
In afwijking van het vijfde lid kan het VEKA in het kader van statistische en wetenschappelijke onderzoeksdoeleinden geanonimiseerde gegevens uit de energieprestatiedatabank, al dan niet gekoppeld aan de geanonimiseerde gegevens van andere databanken van de Vlaamse of federale overheid, de netbeheerder of zijn werkmaatschappij, ter beschikking stellen van belanghebbende instanties. Het VEKA bepaalt onder welke voorwaarden die gegevens mogen worden gebruikt.
In het kader van monitoring van de energieprestaties van gebouwen kan het VEKA de gegevens uit de energieprestatiedatabank koppelen aan de beschikbare gegevens bij andere databanken van de Vlaamse of federale overheid, bij de netbeheerder of zijn werkmaatschappij. Nadat die gegevens gekoppeld zijn worden die gegevens geanonimiseerd. Ze zijn in geen geval herleidbaar tot een identificeerbare natuurlijke persoon.
```

### flemish-energy-decree-2009 p-4950db1090c4ccea0d54718a (context by lk-5fb7a8aa-55b4-4e8d-a73c-6e504c528de9)

```text
§ 1. De Vlaamse Regering regelt de uitbouw en het beheer van een gecentraliseerde databank, hierna het energiedataplatform te noemen. De databank heeft de volgende doelstellingen:
1° de voorbereiding van het Vlaamse energie- en klimaatbeleid ondersteunen en dat beleid monitoren en evalueren;
2° het energierapport uitwerken;
3° aan de rapporteringsvereisten inzake energie en klimaat voldoen die in de federale, gewestelijke en Europese regelgeving zijn opgenomen;
4° de Vlaamse en Europese doelstellingen inzake energie- en klimaatbeleid opvolgen;
5° data ter beschikking stellen voor energie- en klimaatmodellen, scenarioberekeningen en geografische toepassingen;
6° data ter beschikking stellen voor communicatie en sensibilisering;
7° data voor beleidsmatig wetenschappelijk onderzoek rond energie en klimaat aanleveren;
8° informatievragen van derden rond energie en klimaat beantwoorden.
```

### flemish-energy-decree-2009 p-1d5a7db94426f6be2a769d04 (context by lk-60e6d09b-9478-4269-a4fa-f5815f5f00a9)

```text
1.7.8. Verlichting
Als in de EPB-aangifteaangifte gerapporteerd is dat er in een ruimte niet voldaan is aan de eis betreffende het maximaal equivalente specifiek geïnstalleerd vermogen voor verlichting, wordt de overeenkomstige afwijking op het vlak van het equivalente specifiek geïnstalleerd vermogen in die ruimte, uitgedrukt in W, op de volgende wijze bepaald:
(w equiv,rm r,aangifte - w equiv,rm r,max,eis) . Alight,net,aangift)
waarbij:
1° w equiv,rm r,aangifte : de waarde van het equivalente specifiek geïnstalleerd vermogen in de ruimte in kwestie die in de EPB-aangifte vermeld is, uitgedrukt in W;
2° w equiv,rm r,max,eis : het maximaal equivalente specifiek geïnstalleerd vermogen in de ruimte in kwestie, uitgedrukt in W;
3° Alight,net,aangifte: de netto vloeroppervlakte die in de EPB-aangifte vermeld is, uitgedrukt in m2, van de ruimte waarin het maximaal equivalente specifiek geïnstalleerd vermogen overschreden wordt.
1.7.9. Energieverbruiksmeters
Als in de EPB-aangifte opgegeven is dat niet voldaan is aan de eis betreffende de verplichte energieverbruiksmeters, is de overeenkomstige afwijking gelijk aan A inst,heat,net,aangifte, zoals bepaald in 1.7.1, in geval van warmteproductie en gelijk aan A inst,cool,net,aangifte zoals bepaald in 1.7.6 in geval van koeling.
1.7.10. Systemen van externe warmtelevering en andere opwekkers
Als in de EPB-aangifte gerapporteerd is dat niet voldaan is aan de eis betreffende de minimale systeemfactor, wordt de overeenkomstige afwijking op het vlak van de systeemfactor, uitgedrukt in m2, op de volgende wijze bepaald:
(fsys,eis - fsys,aangifte)". " Asys,heat,net,aangifte
waarbij:
1° fsys,eis : de minimaal vereiste waarde van de systeemfactor, (-);
2° fsys,aangifte : de waarde van de systeemfactor die in de EPB-aangifte vermeld is, (-);
3° Asys,heat,net,aangifte : de netto vloeroppervlakte die in de EPB-aangifte vermeld is en die bediend wordt door de verwarmingsinstallatie, uitgedrukt in m2. Dit is de som van de vloeroppervlaktes in m2 van alle ruimtes waarin minstens één warmteafgifte-element of inblaasmond van warme lucht aangesloten is op de verwarmingsinstallatie in kwestie.
1.7.11. Opwekkers voor centrale verwarming
Als in de EPB-aangifte gerapporteerd is dat niet voldaan is aan de eis betreffende het minimale installatierendement, wordt de overeenkomstige afwijking op het vlak van het installatierendement, uitgedrukt in m2, op de volgende wijze bepaald:
(ηinst,eis – ηinst,aangifte). Af,gross waarbij:
1° ηinst,eis: de minimaal vereiste waarde van het installatierendement, (-);
```

### flemish-energy-decree-2009 p-038f77b021a70c7b45a68ea0 (cited by lk-60e6d09b-9478-4269-a4fa-f5815f5f00a9)

```text
2° ηinst,aangifte: de waarde van het installatierendement die in de EPB-aangifte vermeld is, (-);
3° Af,gross: de in de EPB-aangifte vermelde brutovloeroppervlakte, in m2.
1.8. Afwijking bij niet-conformiteit met de EPB-eisen op het vlak van het S-peil
Als in de EPB-aangifte wordt opgegeven dat niet voldaan is aan een of meer eisen met betrekking tot het S-peil, wordt voor elke overschrijding de overeenkomstige afwijking op het vlak van het S-peil, uitgedrukt in kWh, als volgt bepaald:
(Saangifte-Seis)Abol,aangifte
waarin:
Saangifte de in de EPB-aangifte vermelde waarde van het S-peil, in kWh/m²;
Seis de maximaal toegestane waarde van het S-peil voor de betreffende bestemming, in kWh/m²;
Abol,aangifte de in de EPB-aangifte vermelde equivalente boloppervlakte die hoort bij het betreffende S-peil, in m².
1.9 Bepaling van het beschermd volume als de EPB-aangifte niet voldoet aan de voorwaarden voor de vorm en de inhoud of als de EPB-aangifte niet of laattijdig wordt ingediend.
Het beschermd volume wordt overgenomen uit de ingediende startverklaring met voorafberekening. Bij het ontbreken van de startverklaring wordt het beschermd volume berekend op basis van de vergunningsplannen of wordt het totaal volume van het gebouw overgenomen uit het statistisch formulier bij de stedenbouwkundige vergunning of het aanvraagformulier bij de omgevingsvergunning voor stedenbouwkundige handelingen. Als het gebouw verschillende EPB-eenheden omvat waarvoor een EPB-aangifte moet worden ingediend, wordt het volume per EPB-eenheid bepaald door het totaal volume van het gebouw forfaitair te verminderen met 10 % (ingenomen volume gemeenschappelijke delen) en daarna te delen door het aantal EPB-eenheden.
```

### flemish-energy-decree-2009 p-2b6fd0d3ae6c2299b1d87e95 (context by lk-60e6d09b-9478-4269-a4fa-f5815f5f00a9)

```text
2 Administratieve geldboeten voor de verslaggever
2.1 Afwijking door niet correct te rapporteren op het vlak van thermische isolatie
2.1.1 Afwijking door niet correct te rapporteren op het vlak van de thermische isolatie van constructie-elementen
Als bij controle de vastgestelde waarde van de warmtedoorgangscoëfficiënt van een of meer constructie-elementen groter blijkt dan in de EPB-aangifte is vermeld, wordt voor elke overschrijding de afwijking op het vlak van thermische isolatie, uitgedrukt in W/K, als volgt bepaald:
(Uvaststelling - Uaangifte)Avaststelling
Waarin:
Uvaststelling de bij controle vastgestelde waarde van de warmtedoorgangscoëfficiënt, in W/m2K;
Uaangifte de in de EPB-aangifte vermelde waarde van de warmtedoorgangscoëfficiënt van het betreffende constructie-element, in W/m2K;
Avaststelling de bij controle vastgestelde oppervlakte van het betreffende constructie-element, in m2.
Als bij controle de vastgestelde waarde van de warmteweerstand van een of meer constructie-elementen kleiner blijkt dan in de EPB-aangifte is vermeld, wordt voor elk dergelijk constructie-element de afwijking op het vlak van thermische isolatie, uitgedrukt in W/K, als volgt bepaald:
(1/Rvaststelling - 1/Raangifte)Aaangifte
Waarin:
Rvaststelling de bij controle vastgestelde waarde van de warmteweerstand van het betreffende constructie-element, in m2K/W;
Raangifte de in de EPB-aangifte vermelde waarde van de warmteweerstand van het betreffende constructie-element, in m2K/W;
Aaangifte de in de EPB-aangifte vermelde oppervlakte van het betreffende constructie-element, uitgedrukt in m2.
2.1.2 Afwijking door niet correct te rapporteren op het vlak van de globale thermische isolatie (K-peil)
Als bij controle de vastgestelde waarde van het K-peil voor een of meer bestemmingen groter blijkt dan in de EPB-aangifte is vermeld, wordt voor elke overschrijding de afwijking op het vlak van thermische isolatie, uitgedrukt in W/K, als volgt bepaald:
0.01(Kvaststelling - Kaangifte)AT, vaststelling
Waarin:
Kvaststelling de bij controle vastgestelde waarde van het K-peil;
```

### flemish-energy-decree-2009 p-d8c556b93934b465a332278d (context by lk-6198cbd3-00df-44c5-8244-23f09375d333)

```text
Het tarief van de heffing, vermeld in artikel 14.3.1, bedraagt:
1° voor een directe lijn die de grenzen van de eigen site overschrijdt en waar de afnemer aangesloten is op laagspanning: 53,83 euro per geïnjecteerd megawattuur;
2° voor een directe lijn die de grenzen van de eigen site overschrijdt en waar de afnemer aangesloten is op middenspanning: 5,95 euro per geïnjecteerd megawattuur;
3° voor een directe lijn die de grenzen van de eigen site overschrijdt en waar de afnemer aangesloten is op hoogspanning of in eilandwerking is: 0,36 euro per geïnjecteerd megawattuur.
Indien de afnemer, vermeld in het eerste lid, op diens eigen site echter aangesloten is op meerdere spanningsniveaus, dan wordt het tarief gehanteerd dat behoort tot het hoogste spanningsniveau waarop deze is aangesloten.
```

### flemish-energy-decree-2009 p-0752401d8da4c1c0861dd5d2 (cited by lk-6198cbd3-00df-44c5-8244-23f09375d333)

```text
§ 1. Vóór 1 april van het jaar dat volgt op het heffingsjaar, wordt de heffing in het kohier ingeschreven en uitvoerbaar verklaard door de ambtenaar die de Vlaamse Regering daarvoor heeft aangewezen.
De kohieren bevatten op straffe van nietigheid:
1° de naam van de heffingsplichtige;
2° de verwijzing naar dit decreet;
3° het heffingsjaar;
4° de berekening en het bedrag van de verschuldigde heffing;
5° de datum van uitvoerbaarverklaring;
6° de handtekening van de ambtenaar die ermee belast is het kohier uitvoerbaar te verklaren.
Ter uitvoering van het kohier worden de aanslagbiljetten naar de heffingsplichtigen gestuurd. Deze aanslagbiljetten bevatten:
1° de verzendingsdatum;
2° de datum van uitvoerbaarverklaring van het kohier;
3° het kohierartikel;
4° het heffingsjaar;
5° de grondslag van de belasting;
6° het te betalen bedrag en de berekeningswijze ervan;
7° de uiterste betaaldatum;
8° de termijn waarin de belastingschuldige bezwaar kan indienen, de benaming en het adres van de entiteit van de Vlaamse administratie die bevoegd is om het bezwaar te ontvangen, en de formaliteiten die daarbij moeten worden nageleefd.
De heffingsplichtige moet de heffing betalen binnen twee maanden nadat het aanslagbiljet is verzonden.
```

### flemish-energy-decree-2009 p-8855c8981be4759d9e9996f4 (context by lk-6198cbd3-00df-44c5-8244-23f09375d333)

```text
§ 2. Binnen een termijn van drie maanden nadat het aanslagbiljet is verzonden, kan de heffingsplichtige beroep aantekenen bij de Vlaamse Belastingdienst. Dat beroep vermeldt, op straffe van nietigheid, de naam van de heffingsplichtige, het kohiernummer, het heffingsjaar en de motieven van het beroep. De Vlaamse Regering bepaalt de nadere modaliteiten van dat administratief beroep.
De beslissing wordt schriftelijk meegedeeld en ze vermeldt de wijze waarop ertegen in rechte kan worden getreden. De beslissing is onherroepelijk als er geen vordering bij de rechtbank van eerste aanleg is ingesteld binnen de termijn, vermeld in artikel 1385undecies van het Gerechtelijk Wetboek.
```

### flemish-energy-decree-2009 p-1d857a2a62193a549d9658af (context by lk-627f89d2-8d75-4af6-98ee-6dcf14602124)

```text
Iedere beheerder van het gesloten distributienet maakt de geldende tarieven en voorwaarden voor de aansluiting op zijn net bekend aan de achterliggende netgebruikers.
```

### flemish-energy-decree-2009 p-a8d224bac3db9b96f610a209 (cited by lk-627f89d2-8d75-4af6-98ee-6dcf14602124)

```text
De gebruikers van een privédistributienet hebben alleen met de beheerder van het privédistributienet een contractuele relatie, en niet met de distributienetbeheerder, de beheerder van het plaatselijk vervoersnet van elektriciteit, de transmissienetbeheerder of de beheerder van het vervoersnet waarop het privédistributienet aangesloten is.
De distributienetbeheerder, de beheerder van het plaatselijk vervoersnet van elektriciteit, de transmissienetbeheerder of de beheerder van het vervoersnet heeft alleen met de beheerder van het privédistributienet aangesloten op zijn net een reglementaire of contractuele relatie, en niet met de gebruikers van dat privédistributienet.
Het privédistributienet is op elk moment slechts via één aansluitingspunt verbonden met het distributienet, het plaatselijk vervoersnet van elektriciteit, het transmissienet of het vervoersnet, tenzij de betrokken beheerders toestemming verlenen voor een meervoudige verbinding.
```

### flemish-energy-decree-2009 p-a33c1534206bd9495eacf3e0 (context by lk-627f89d2-8d75-4af6-98ee-6dcf14602124)

```text
De beheerder van een privédistributienet is verantwoordelijk voor het beheer en onderhoud van zijn privédistributienet.
```

### flemish-energy-decree-2009 p-e21e2ce9d5e5c222a032ef91 (context by lk-6699f1bd-cc2a-4a46-9015-48be24c1b750)

```text
§ 1. Iedere persoon die in het jaar n-1 geregistreerd stond als toegangshouder in het toegangsregister van een elektriciteitsdistributienetbeheerder, een beheerder van een gesloten distributienet, de beheerder van het plaatselijk vervoernet van elektriciteit of transmissienetbeheerder, op een afnamepunt in het Vlaamse Gewest, en geen netbeheerder is, is verplicht jaarlijks, uiterlijk op 31 oktober van het jaar n, bij de Vlaamse Nutsregulator het aantal warmtekrachtcertificaten in te dienen dat bepaald wordt met toepassing van § 2.
```

### flemish-energy-decree-2009 p-cbfa908e395a77df7fdf3e81 (cited by lk-6699f1bd-cc2a-4a46-9015-48be24c1b750)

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

### flemish-energy-decree-2009 p-4203c9bf685781684bb463ff (context by lk-6699f1bd-cc2a-4a46-9015-48be24c1b750)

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

### flemish-energy-decree-2009 p-dc0111287a8ad2bdcb606fa2 (context by lk-67e6ec08-178c-44ac-92be-b66c99ff6c5a)

```text
§ 3. De Vlaamse Regering kan nadere regels bepalen voor de na te leven voorwaarden, de dossiersamenstelling en de te volgen procedure.
```

### flemish-energy-decree-2009 p-ac7b6205303a0c239b869569 (cited by lk-67e6ec08-178c-44ac-92be-b66c99ff6c5a; excerpt; retrieve the complete passage with source.passages)

```text
§ 1. Wat betreft installaties met startdatum voor 1 januari 2013 en gelegen in het Vlaamse Gewest, wordt een groenestroomcertificaat toegekend aan de eigenaar van de productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, voor iedere 1 000 kWh elektriciteit die in de installatie wordt opgewekt uit hernieuwbare energiebronnen.
Een productie-installatie met startdatum voor 1 januari 2013 krijgt enkel groenestroomcertificaten gedurende de periode van tien jaar. Indien de installatie in aanmerking komt voor de minimumsteun, vermeld in artikel 7.1.6, en die periode langer is dan tien jaar, krijgt de installatie groenestroomcertificaten gedurende de periode dat de installatie in aanmerking komt voor de minimumsteun.
In afwijking van het tweede lid kan de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, aan het VEKA een verlenging van de steunperiode, vermeld in het tweede lid, aanvragen uiterlijk zes maanden na het verstrijken van de periode, vermeld in het tweede lid voor de periode die nodig is om het aantal groenestroomcertificaten te ontvangen dat overeenkomt met het aantal groenestroomcertificaten, toe te kennen volgens het aantal vollasturen dat voor de betreffende projectcategorie en overeenstemmend met het initieel geïnstalleerde nominaal vermogen uit hernieuwbare energiebronnen werd gehanteerd, voor zover:
1° de installatie werd geïnstalleerd en uitgebaat volgens de regels van de kunst;
2° de opwekking van groene stroom niet gebeurt op basis van zonne-energie;
3° het aantal al ontvangen groenestroomcertificaten minstens 5 % ligt onder het aantal groenestroomcertificaten dat overeenkomt met het aantal vollasturen dat voor de betreffende projectcategorie en overeenstemmend met het initieel geïnstalleerde nominaal vermogen uit hernieuwbare energiebronnen werd gehanteerd.
In afwijking van het tweede en derde lid, krijgt een productie-installatie met startdatum voor 1 januari 2013 aanvullend een aantal groenestroomcertificaten gedurende de periode van vijf jaar na het verstrijken van de periode, vermeld in het tweede en derde lid, op basis van een bandingfactor die berekend is voor het deel van de oorspronkelijke
[... 3738 characters after]
```

### flemish-energy-decree-2009 p-825cb6ff052f0bb67672f56b (context by lk-67e6ec08-178c-44ac-92be-b66c99ff6c5a)

```text
§ 2. Wat installaties betreft die elektriciteit opwekken uit hernieuwbare energiebronnen met startdatum vanaf 1 januari 2013 en gelegen in het Vlaamse Gewest, worden groenestroomcertificaten toegekend aan de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen.
In afwijking van het eerste lid worden, als het fotovoltaïsch zonne-energiesysteem in aanmerking komt om te voldoen aan de verplichting, vermeld in artikel 11.1.3, geen groenestroomcertificaten toegekend voor de opwekking van de hoeveelheid elektriciteit uit zonne-energie die nodig is om aan die voorwaarde te voldoen. Voor de hoeveelheid elektriciteit die door het fotovoltaïsche zonne-energiesysteem wordt geproduceerd bovenop de hoeveelheid die nodig is om aan die verplichting, vermeld in artikel 11.1.3, te voldoen, worden wel groenestroomcertificaten toegekend.
Een installatie met startdatum vanaf 1 januari 2013 krijgt enkel groenestroomcertificaten gedurende de afschrijvingsperiode die in de berekeningsmethodiek van de onrendabele top voor die hernieuwbare energietechnologie wordt gehanteerd.
Het aantal groenestroomcertificaten dat wordt toegekend voor elke 1 000 kWh elektriciteit die wordt opgewekt uit hernieuwbare energiebronnen in installaties met startdatum vanaf 1 januari 2013, is gelijk aan 1, vermenigvuldigd met de van toepassing zijnde bandingfactor.
De Vlaamse Regering kan de toekenning van groenestroomcertificaten ook beperken op basis van het aantal vollasturen die gehanteerd worden in de berekeningsmethodiek van de onrendabele top voor die hernieuwbare energietechnologie. De Vlaamse Regering kan daarnaast voor nieuwe installaties en verlengingsaanvragen met betrekking tot de periodes, vermeld in artikel 7.1.1, § 1, vierde en vijfde lid, van bestaande installaties het aantal groenestroomcertificaten begrenzen tot een bepaalde hoeveelheid groenestroomcertificaten.
Bij productie-installaties voor fotovoltaïsche zonne-energie met startdatum vanaf 1 januari 2013 komen uitbreidingen die vanaf 1 september 2019 tot en met 31 december 2022 in dienst genomen zijn en die aangesloten zijn op hetzelfde toegangspunt, waarbij het gezamenlijke maximale vermogen van de omvormers van de installatie na de uitbreiding meer bedraagt dan 5 MW, niet in aanmerking voor het toekennen van groenestroomcertificaten, voor zover niet minstens 36 maanden verstreken zijn vanaf de ingebruikname van de installatie of de ingebruikname van de laatste uitbreiding op dat toegangspunt.
```

### flemish-energy-decree-2009 p-77d963455b56df5405726b77 (context by lk-6979b033-64b7-42c6-a9cd-4106ee6ac156)

```text
De instellingen en de natuurlijke personen of rechtspersonen, vermeld in artikel 4.1.22/5, eerste lid, 2°, verwerken technische gegevens, relationele gegevens en meetgegevens, waartoe zij via de netbeheerder of zijn werkmaatschappij overeenkomstig artikel 4.1.22/5 toegang hebben, met het oog op het vervullen van de opdrachten van algemeen belang die hun zijn toevertrouwd door of krachtens een wet, een decreet of een ordonnantie.
Alle technische gegevens, relationele gegevens en meetgegevens, vermeld in het eerste lid, kunnen ook persoonsgegevens zijn.
De instellingen en de natuurlijke personen of rechtspersonen, vermeld in artikel 4.1.22/5, eerste lid, 2°, zijn de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, bij de verwerking van persoonsgegevens in het kader van de doeleinden, vermeld in het eerste lid.
```

### flemish-energy-decree-2009 p-ba5c39a629182858d0f98163 (cited by lk-6979b033-64b7-42c6-a9cd-4106ee6ac156)

```text
Als een digitale meter wordt geplaatst, zorgt de netbeheerder ervoor dat de netgebruiker en in voorkomend geval de betrokkene voldoende geïnformeerd en geadviseerd worden over:
1° de verplichte informatie met betrekking tot de verwerking van hun persoonsgegevens die op grond van de algemene verordening gegevensbescherming verstrekt moet worden;
2° het volledige potentieel dat de meter heeft, over het gebruik van de gegevens van de digitale meter en over de mogelijkheid om hun energieverbruik te controleren.
De partijen, vermeld in artikel 4.1.22/6 tot en met artikel 4.1.22/12, stellen een continu risicobeheersingssysteem met betrekking tot de waarschijnlijkheid en ernst van de uiteenlopende risico's voor de rechten en vrijheden van natuurlijke personen op. De voormelde partijen brengen de betrokkenen op de hoogte van de periode waarin hun persoonsgegevens zullen worden opgeslagen, of als dat niet mogelijk is, de criteria om die termijn te bepalen. Als de voormelde partijen gebruikmaken van onderzoekstechnieken zoals datamining, profilering en geautomatiseerde besluitvorming, vermelden ze dat uitdrukkelijk en geven ze inzage in de gebruikte methodologische keuzes.
De Vlaamse Regering bepaalt de nadere procedures en modaliteiten om de transparantie ten aanzien van de betrokkenen te garanderen en misbruik van die gegevens zoveel mogelijk te voorkomen. De Vlaamse Regering bepaalt de uniforme voorwaarden voor het risicobeheersingssysteem, vermeld in het tweede lid.
De Vlaamse Regering kan in samenwerking met de betrokken partijen een gedragscode opstellen waarin bepaald wordt hoe deze partijen moeten omgaan met de gegevens verkregen uit de submeter.
```

### flemish-energy-decree-2009 p-bb42c6f849638b8c864d2337 (context by lk-6979b033-64b7-42c6-a9cd-4106ee6ac156)

```text
De aansluiting op en het gebruik van het distributienet voor de afname en/of injectie van elektriciteit, aardgas of biogas, de activiteiten inzake databeheer, in voorkomend geval, de ondersteunende diensten en de openbaredienstverplichtingen, maken het voorwerp uit van gereguleerde tarieven.
```

### flemish-energy-decree-2009 p-e959b84101b275ac6d00454a (context by lk-69869224-a6f5-4f2d-89ee-09a9752b7d39)

```text
§ 1. De netbeheerders kennen voor zover de producent zelf daarom verzoekt een minimumsteun toe voor de productie van elektriciteit uit hernieuwbare energiebronnen die is opgewekt in installaties die aangesloten zijn op hun net en op gesloten distributienetten, gekoppeld aan hun net. Als bewijs van zijn productie van elektriciteit uit hernieuwbare energiebronnen draagt de producent het overeenstemmende aantal groenestroomcertificaten over aan de betrokken netbeheerder.
Een groenestroomcertificaat kan maar eenmaal aan een netbeheerder worden overgedragen. Er kan geen steun worden verleend voor elektriciteit uit hernieuwbare energiebronnen waarvoor het betreffende groenestroomcertificaat niet kan worden aanvaard in het kader van artikel 7.1.10. Er kan geen steun meer worden verleend als het groenestroomcertificaat op het moment van het aanbieden aan de netbeheerder nog minder dan twaalf maanden geldig is.
De minimumsteun wordt vastgelegd afhankelijk van de gebruikte hernieuwbare energiebron en de gebruikte productietechnologie.
Voor installaties in gebruik genomen vóór 1 januari 2010 bedraagt de minimumsteun :
1° voor zonne-energie : 450 euro per overgedragen certificaat;
2° voor waterkracht, getijden- en golfslagenergie en aardwarmte : 95 euro per overgedragen certificaat;
3° voor windenergie op land en voor organisch-biologische stoffen waarbij al dan niet co-verbranding wordt toegepast, voor de vergisting van organisch-biologische stoffen in stortplaatsen, en voor het organisch-biologisch deel van restafval : 80 euro per overgedragen certificaat. Voor biogas uit vergisting van hoofdzakelijk mest- en/of land- en tuinbouwgerelateerde stromen, en biogas uit gft-vergisting met compostering : 100 euro per overgedragen certificaat.
Voor installaties in gebruik genomen vanaf 1 januari 2010 en met startdatum voor 1 januari 2013 bedraagt de minimumsteun :
1° voor waterkracht, voor getijden- en golfslagenergie, voor aardwarmte, voor windenergie op land, voor vaste of vloeibare biomassa, biomassa-afval en biogas, voor zover deze niet vermeld worden in punt 2° : 90 euro per overgedragen certificaat;
2° voor stortgas, voor biogas uit vergisting van afvalwater(zuiveringsslib) of rioolwaterzuivering(sslib) en voor verbranding van restafval : 60 euro per overgedragen certificaat;
3° voor andere technieken : 60 euro per overgedragen certificaat;
4° voor biogasinstallaties die niet vermeld zijn in punt 2° : 90 euro per overgedragen certificaat. Voor biogas uit vergisting van hoofdzakelijk mest- en/of land- en tuinbouwgerelateerde stromen, en biogas uit gft-vergisting met compostering :
a) wanneer deze installaties in dienst zijn genomen voor 1 januari 2012 : 100 euro per overgedragen certificaat;
b) wanneer deze installaties in dienst zijn genomen na 1 januari 2012 en een ecologiepremie kregen toegekend : 100 euro per overgedragen certificaat;
c) wanneer deze installaties in dienst zijn genomen na 1 januari 2012 en geen ecologiepremie kregen toegekend : 110 euro per overgedragen certificaat;
5° voor zonne-energie bedraagt de minimumsteun per overgedragen certificaat :
a) voor installaties in gebruik genomen in het jaar 2010 : 350 euro;
b) voor installaties met een piekvermogen van maximaal 250 kW :
1) voor installaties in gebruik genomen vanaf 1 januari 2011 tot en met 30 juni 2011 : 330 euro;
2) voor installaties in gebruik genomen vanaf 1 juli 2011 tot en met 30 september 2011 : 300 euro;
```

### flemish-energy-decree-2009 p-4b0a5c7d507d2bd49d672551 (cited by lk-69869224-a6f5-4f2d-89ee-09a9752b7d39)

```text
3) voor installaties in gebruik genomen vanaf 1 oktober 2011 tot en met 31 december 2011 : 270 euro;
4) voor installaties in gebruik genomen vanaf 1 januari 2012 tot en met 31 maart 2012 : 250 euro;
5) voor installaties in gebruik genomen vanaf 1 april 2012 tot en met 30 juni 2012 : 230 euro;
6) voor installaties in gebruik genomen vanaf 1 juli 2012 tot en met 31 juli 2012 : 210 euro;
7) voor installaties in gebruik genomen vanaf 1 augustus 2012 tot en met 31 december 2012 : 90 euro;
c) voor installaties met een piekvermogen van meer dan 250 kW :
1) voor installaties in gebruik genomen vanaf 1 januari 2011 tot en met 30 juni 2011 : 330 euro;
2) voor installaties in gebruik genomen vanaf 1 juli 2011 tot en met 30 september 2011 : 240 euro;
3) voor installaties in gebruik genomen vanaf 1 oktober 2011 tot en met 31 december 2011 : 150 euro;
4) voor installaties in gebruik genomen vanaf 1 januari 2012 tot en met 31 december 2012 : 90 euro.
Aan installaties met startdatum vanaf 1 januari 2013 wordt een minimumsteun gegeven van 93 euro per overgedragen groenestroomcertificaat dat werd toegekend met toepassing van artikel 7.1.1, § 2. Deze minimumsteun geldt ook voor installaties met startdatum voor 1 januari 2013 die groenestroomcertificaten ontvangen met toepassing van artikel 7.1.1, § 1, vierde en vijfde lid, en die reeds minimumsteun ontvingen voor installaties met startdatum voor 1 januari 2013.
Als een installatie voor zonne-energie wordt uitgebreid in een periode die recht geeft op een andere minimumsteun dan de minimumsteun op de datum van indienstneming van de oorspronkelijke installatie of de vorige uitbreiding, moet een aparte productiemeter en omvormer worden geplaatst voor de meting van de productie van de bijgeplaatste zonnepanelen. De minimumsteun voor de groenestroomcertificaten toegekend voor de productie via deze bijgeplaatste zonnepanelen is de minimumsteun van de datum van indienstneming van de uitbreiding van de installatie.
De verplichting, vermeld in het eerste lid, begint bij de inwerkingstelling van een nieuwe productie-installatie en loopt over een periode van tien jaar. Voor nieuwe en bestaande installaties voor gft-vergisting met nacompostering loopt deze verplichting over een periode van twintig jaar vanaf de inwerkingstelling. In het geval van zonne-energie loopt de verplichting voor installaties die in dienst zijn genomen vanaf 1 januari 2006 tot en met 31 juli 2012 over een periode van twintig jaar. Voor zonne-energie-installaties die in dienst worden genomen vanaf 1 augustus 2012 tot en met 31 december 2012 loopt de verplichting over een periode van tien jaar. Voor installaties die een startdatum vanaf 1 januari 2013 hebben, loopt de verplichting tot het einde van de periode waarin groenestroomcertificaten worden toegekend.
In afwijking van het achtste lid loopt de verplichting, vermeld in het eerste lid, in de gevallen, vermeld in artikel 7.1.1, § 1, derde lid, tot het einde van de verlenging van de steunperiode.
In afwijking van het achtste lid, kunnen nieuwe productie-installaties die over een omgevingsvergunning moeten beschikken, in aanmerking komen voor de minimumsteun die geldt op het moment dat de omgevingsvergunning of als er voor de exploitatie van de ingedeelde inrichting of activiteit van het project enerzijds en het uitvoeren van de stedenbouwkundige handelingen anderzijds een afzonderlijke omgevingsvergunning werd verleend, de laatste van die vergunningen werd verkregen, op voorwaarde dat na het verlenen van die laatste vergunning de installatie in gebruik wordt genomen binnen de volgende termijn :
1° voor zonne-energie binnen 12 maanden;
2° voor alle andere technologieën binnen 36 maanden.
De Vlaamse Regering kan voor projectcategorieën waarvoor een specifieke onrendabele top wordt bepaald, beslissen om de termijnen, vermeld in het tiende lid, te verlengen.
De Vlaamse Regering kan verdere definities voor toepassing van deze paragraaf vastleggen.
```

### flemish-energy-decree-2009 p-2d5b4aea00ddc653fe87a847 (context by lk-69869224-a6f5-4f2d-89ee-09a9752b7d39)

```text
§ 2. De netbeheerders brengen minstens één keer per jaar certificaten die aan hen werden overgedragen op de markt om de kosten die verbonden zijn aan de verplichting, vermeld in paragraaf 1, te recupereren. De Vlaamse Nutsregulator zorgt voor de transparantie en de regulariteit van de verkoop van die certificaten door de netbeheerders. De Vlaamse Regering kan nadere regels bepalen betreffende de manier waarop, de voorwaarden waaronder en het tijdsbestek waarbinnen de netbeheerder de certificaten terug op de markt brengt.
De lijsten van de overgedragen certificaten en van de certificaten die door de netbeheerders op de markt werden gebracht, worden maandelijks door de netbeheerders aan de Vlaamse Nutsregulator meegedeeld.
Vanaf het jaar 2010 verrekenen de netbeheerders, met uitzondering van de netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangeduid, jaarlijks in het jaar n onderling de kost van de verplichting, vermeld in paragraaf 1, in verhouding tot de hoeveelheden verdeelde elektriciteit in het jaar n-1. De te verdelen kosten worden per netbeheerder beperkt tot een percentage van het distributiebudget, dat overeenstemt met het aandeel dat de kosten van de verplichting voor alle betrokken netbeheerders samen vertegenwoordigt in het totale distributiebudget, plus 5 %.
Vanaf het jaar 2015 verrekenen de netbeheerders, met uitzondering van de netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangeduid, jaarlijks in het jaar n onderling de kosten van de verplichting, vermeld in paragraaf 1, in verhouding tot de hoeveelheden verdeelde elektriciteit in het jaar n-1.
```

### flemish-energy-decree-2009 p-294f421eeadaef2f1c814406 (context by lk-6a1e4409-3493-43c5-ab67-1885ac60d5f8)

```text
Behoudens de gevallen, vermeld in artikel 6.1.2, heeft iedere huishoudelijke afnemer recht op een ononderbroken toevoer van elektriciteit en aardgas.
De kosten voor de levering van elektriciteit en aardgas komen steeds ten laste van de huishoudelijke afnemer.
```

### flemish-energy-decree-2009 p-1d66bafffb7190909ca0425c (cited by lk-6a1e4409-3493-43c5-ab67-1885ac60d5f8)

```text
§ 1. De tegemoetkomingen die ter uitvoering van deze titel worden toegekend aan natuurlijke personen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen, kunnen maximaal 100 % van de in aanmerking komende kosten bedragen.
```

### flemish-energy-decree-2009 p-ae08539b4afa946bf68373d8 (context by lk-6a1e4409-3493-43c5-ab67-1885ac60d5f8)

```text
§ 2. De tegemoetkomingen die ter uitvoering van deze titel worden toegekend aan kleine of middelgrote ondernemingen, kunnen maximaal 50 % van de in aanmerking komende kosten bedragen.
Als de onderneming een grote onderneming is, kunnen die tegemoetkomingen maximaal 40 % van de in aanmerking komende kosten bedragen.
De Vlaamse Regering past die maximumpercentages aan overeenkomstig de percentages die opgenomen zijn in de Europese kaderregeling inzake staatssteun ten behoeve van het milieu.
Alleen de extra investeringen die noodzakelijk zijn voor het verwezenlijken van de milieudoeleinden worden in aanmerking genomen, exclusief de voordelen van een eventuele capaciteitsverhoging, de kostenbesparingen gedurende de eerste vijf jaar van de gebruiksduur van de investeringen en de extra bijproducten gedurende diezelfde periode. Gestrande kosten komen niet in aanmerking.
```

