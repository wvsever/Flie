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
  "seconds": 3.5,
  "detail": "run by the remote factory executor at 067f3f23d36323452820746a1f7c5063b7d03034"
 }
]
```

## lk-01d3be0c-6e39-4b2d-b9a2-c4a9fb5a0339

- inputSha256: `8b8244955534e9222c77698cfc5d41e0b71d70e2515300b5eb4bb9c2966ef5b0`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-95fcd55aa066ad48c1b4f0ac (context), flemish-energy-decree-2009/p-cefa83e9874726dd1fde6a12 (cited), flemish-energy-decree-2009/p-9563a6571d695c349b440695 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-01d3be0c-6e39-4b2d-b9a2-c4a9fb5a0339","kind":"prohibition","title":"Household supply refusal restriction","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-cefa83e9874726dd1fde6a12","versionId":"1187889","versionStart":"2012-10-26","quote":"Behoudens in de gevallen bepaald door de Vlaamse Regering kan een leverancier niet weigeren een huishoudelijke afnemer te beleveren."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-cefa83e9874726dd1fde6a12","versionId":"1187889","versionStart":"2012-10-26","quote":"Dit artikel treedt in werking op een door de Vlaamse Regering vast te stellen datum."}],"actor":{"text":"Energy supplier","evidenceIds":["e1","e2"]},"action":{"text":"Must not refuse to supply household customer except in cases determined by Flemish Government.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Provision enters into force on a date set by Flemish Government.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Government-defined cases.","evidenceIds":["e1","e2"]}],"limitations":["Article 4.3.2/1. Effective date and exceptions must be verified before use.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-195f19b8-8faa-49cf-8bc0-44382a55d4f7

- inputSha256: `b2e5d9b09250dad95a509d7bb7d6e2df93cc515ff09fdccbbe918fc0aa71cf0a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-b3549412069ae78f9b9f39a3 (context), flemish-energy-decree-2009/p-896a21f5b03835281a259b8c (cited), flemish-energy-decree-2009/p-ed5eda655c713ea530ef5096 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-195f19b8-8faa-49cf-8bc0-44382a55d4f7","kind":"deadline","title":"Historical removal of autonomous current limiters","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-896a21f5b03835281a259b8c","versionId":"1312316","versionStart":"2017-03-30","quote":"De elektriciteitsdistributienetbeheerders zorgen ervoor dat tegen uiterlijk 1 juli 2017 de autonome stroombegrenzers die geplaatst staan bij toegangspunten die door commerciële leveranciers worden beleverd, worden weggenomen."}],"actor":{"text":"Electricity distribution network operators","evidenceIds":["e1"]},"action":{"text":"Remove autonomous current limiters installed at access points supplied by commercial suppliers.","evidenceIds":["e1"]},"timing":[{"text":"By 1 July 2017.","evidenceIds":["e1"]}],"limitations":["Article 15.3.5/9. Historical transition, not a new deadline.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-1d5040a0-75a7-45dc-8baf-03506da2fc2a

- inputSha256: `f39ea33e75408665f64b529378010e8ad4e50d506e94c246e6d304ecc6d60412`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-eb41dd5864ea7b2e697f7ce5 (context), flemish-energy-decree-2009/p-1ce77bc5216ff563c042c3d2 (cited), flemish-energy-decree-2009/p-70668accfc93f68ba212726a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1d5040a0-75a7-45dc-8baf-03506da2fc2a","kind":"financial","title":"Flexible connection modulation compensation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-1ce77bc5216ff563c042c3d2","versionId":"1538213","versionStart":"2026-02-01","quote":"§1. De netgebruikers en de gebruikers aangesloten op het plaatselijk vervoernet van elektriciteit met wie een flexibele aansluitingsovereenkomst is gesloten, ontvangen een kostenreflectieve en transparante compensatie voor de gemoduleerde volumes in de volgende gevallen, vermeld in het contract van de flexibele aansluitingsovereenkomst:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-1ce77bc5216ff563c042c3d2","versionId":"1538213","versionStart":"2026-02-01","quote":"1° de ingeschatte looptijd van de flexibele aansluitingsovereenkomst is overschreden;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-1ce77bc5216ff563c042c3d2","versionId":"1538213","versionStart":"2026-02-01","quote":"2° de modulatievolumes per relevante periode en de eventueel van toepassing zijnde relevante tijdsblokken, die vastgelegd zijn in de flexibele aansluitingsovereenkomst, zijn overschreden;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-1ce77bc5216ff563c042c3d2","versionId":"1538213","versionStart":"2026-02-01","quote":"3° bij afname bij verbruiksinstallaties met telecontrole wanneer het flexibel vermogen en de eventueel van toepassing zijnde relevante tijdsblokken, die vastgelegd zijn in de flexibele aansluitingsovereenkomst, zijn overschreden."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-1ce77bc5216ff563c042c3d2","versionId":"1538213","versionStart":"2026-02-01","quote":"In afwijking van het eerste lid, punt 1°, ontvangen netgebruikers en de gebruikers aangesloten op het plaatselijk vervoernet van elektriciteit geen compensatie, als de overschrijding van de ingeschatte looptijd de verantwoordelijkheid is van de netgebruikers en de gebruikers aangesloten op het plaatselijk vervoernet van elektriciteit. De Vlaamse Nutsregulator kan de nadere regels bepalen waarbij de overschrijding van de ingeschatte looptijd de verantwoordelijkheid is van de netgebruikers en de gebruikers aangesloten op het plaatselijk vervoernet van elektriciteit in de toepasselijke technische reglementen."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-1ce77bc5216ff563c042c3d2","versionId":"1538213","versionStart":"2026-02-01","quote":"De elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit, respectievelijk van het distributienet of het plaatselijk vervoernet van elektriciteit waarop de aansluiting zich bevindt en de flexibele aansluitingsovereenkomst wordt afgesloten, vergoedt de modulaties ten gevolge van de toepassing van een flexibele aansluitingsovereenkomst, conform het overleg en de samenwerking, vermeld in artikel 4.1.6, §1, 19°."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-1ce77bc5216ff563c042c3d2","versionId":"1538213","versionStart":"2026-02-01","quote":"De Vlaamse Nutsregulator bepaalt de berekeningswijzen voor die compensatie voor modulaties, vermeld in het eerste lid, bij flexibele aansluitingsovereenkomsten."}],"actor":{"text":"Electricity distribution or local electricity transport network operator","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Provide cost-reflective transparent compensation for modulated volumes to eligible flexible-connection users when contract-estimated term, specified volume limits or specified remote-controlled consumption flexible capacity limits are exceeded.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Flexible connection agreement; relevant contract thresholds exceeded.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"exceptions":[{"text":"No compensation for estimated-term overrun if attributable to network user.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"limitations":["Article 4.1.17/14 §1. Verify contract, technical regulations and regulator-defined compensation calculation; no universal tariff inferred.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-3565b1c6-40ce-4054-bf63-3d5a46741e75

- inputSha256: `0cf7652df5cc86bfdd069706f4b42809aa0f3e717855251033393c997f5672a5`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-95d4c23ffd5b0907046058fe (context), flemish-energy-decree-2009/p-294f421eeadaef2f1c814406 (cited), flemish-energy-decree-2009/p-1d66bafffb7190909ca0425c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3565b1c6-40ce-4054-bf63-3d5a46741e75","kind":"reference","title":"Household continuity of electricity and gas supply","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-294f421eeadaef2f1c814406","versionId":"1278019","versionStart":"2016-01-01","quote":"Behoudens de gevallen, vermeld in artikel 6.1.2, heeft iedere huishoudelijke afnemer recht op een ononderbroken toevoer van elektriciteit en aardgas."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-294f421eeadaef2f1c814406","versionId":"1278019","versionStart":"2016-01-01","quote":"De kosten voor de levering van elektriciteit en aardgas komen steeds ten laste van de huishoudelijke afnemer."}],"actor":{"text":"Household customer","evidenceIds":["e1","e2"]},"action":{"text":"Has right to uninterrupted supply of electricity and natural gas; bears costs of supply.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Cases under article 6.1.2.","evidenceIds":["e1","e2"]}],"limitations":["Article 6.1.1. Not a right to free energy; read with disconnection safeguards.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-366ce029-c94c-4054-b823-5a69795ba29b

- inputSha256: `14138cf67e76c2d744cb901233288f6d57c0782a88e456d646bfd2c0246049c0`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-534851e61df5c0ac2c57b980 (context), flemish-energy-decree-2009/p-278911e944d21fbaf2cf93db (cited), flemish-energy-decree-2009/p-dc88555836c15db2327c9721 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-366ce029-c94c-4054-b823-5a69795ba29b","kind":"financial","title":"Free regulated energy tariff comparison for smaller businesses","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-278911e944d21fbaf2cf93db","versionId":"1507373","versionStart":"2025-01-01","quote":"De Vlaamse Nutsregulator stelt op zijn website een vergelijkingsinstrument ter beschikking waarmee het aanbod van de leveranciers aan huishoudelijke afnemers en ondernemingen met een verwacht jaarlijks elektriciteitsverbruik van minder dan 100.000 kWh en een verwacht jaarlijks aardgasverbruik van minder dan 150.000 kWh, gratis vergeleken kan worden."}],"actor":{"text":"Flemish Utilities Regulator","evidenceIds":["e1"]},"action":{"text":"Make a free energy supplier comparison tool available for households and enterprises within the consumption thresholds.","evidenceIds":["e1"]},"quantities":[{"text":"Expected annual electricity consumption <100,000 kWh and expected annual gas consumption <150,000 kWh.","evidenceIds":["e1"]}],"limitations":["Article 4.4.3: not a promise of savings; verify available instrument and scope.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-46cb9031-ef48-4ef0-af83-9902bd516281

- inputSha256: `c61de53ec3a618c87751b474195755fbbbb0d357e82479274dfb3d3d06997b8a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-708a4f422bdec7f6895913b8 (context), flemish-energy-decree-2009/p-5f6c423e4ce3d4ce95882908 (cited), flemish-energy-decree-2009/p-6e8b0adc581b7ccf1a223719 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-46cb9031-ef48-4ef0-af83-9902bd516281","kind":"obligation","title":"Flexible connection conditions and conversion to fixed connection","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-5f6c423e4ce3d4ce95882908","versionId":"1538208","versionStart":"2026-02-01","quote":"§1. De elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit bieden een flexibele aansluitingsovereenkomst aan binnen hun dekkingsgebied onder de volgende voorwaarden:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-5f6c423e4ce3d4ce95882908","versionId":"1538208","versionStart":"2026-02-01","quote":"1° de installatie waarvoor een aanvraag wordt ingediend, is geplaatst in een congestiegebied als vermeld in paragraaf 2 of op basis van de netstudie blijkt dat de aansluiting van de installatie congestie veroorzaakt, volgens de methodologie over de toepassing van flexibele aansluitingsovereenkomsten, vermeld in artikel 4.1.17/10, §2;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-5f6c423e4ce3d4ce95882908","versionId":"1538208","versionStart":"2026-02-01","quote":"2° bij de aanvraag worden er netinvesteringen gepland als vermeld in paragraaf 3;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-5f6c423e4ce3d4ce95882908","versionId":"1538208","versionStart":"2026-02-01","quote":"3° de aanvraag betreft een aansluitingsaanvraag of een aanvraag om de capaciteit van de bestaande aansluiting van een installatie te verhogen."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-5f6c423e4ce3d4ce95882908","versionId":"1538208","versionStart":"2026-02-01","quote":"Het toepassen van flexibele aansluitingsovereenkomsten vertraagt de ontwikkeling van de netinvesteringen op de elektriciteitsdistributienetten en het plaatselijk vervoernet van elektriciteit niet. De Vlaamse Nutsregulator houdt daarop toezicht via de investeringsplannen van de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit, en via de rapportering van de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit aan de Vlaamse Nutsregulator conform artikel 4.1.17/13."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-5f6c423e4ce3d4ce95882908","versionId":"1538208","versionStart":"2026-02-01","quote":"Een flexibele aansluitingsovereenkomst wordt omgezet in een vaste aansluitingsovereenkomst zodra de netinvesteringen die daartoe de nodige netcapaciteit beschikbaar maken, voltooid zijn."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-5f6c423e4ce3d4ce95882908","versionId":"1538208","versionStart":"2026-02-01","quote":"Een flexibele aansluitingsovereenkomst kan vroegtijdig worden beëindigd en omgezet worden in een vaste aansluitingsovereenkomst wanneer uit de netontwikkelingsanalyses of de analyses naar aanleiding van het afwegingskader, vermeld in artikel 4.1.19/2, blijkt dat netinvesteringen niet noodzakelijk of aangewezen zijn, en wanneer in onderlinge overeenkomst door de elektriciteitsdistributienetbeheerders of de beheerder van het plaatselijk vervoernet van elektriciteit en de netgebruiker of de gebruiker aangesloten op het plaatselijk vervoernet van elektriciteit is besloten om de flexibele aansluitingsovereenkomst vroegtijdig te beëindigen. De vergoeding die opgelegd wordt in het vijfde lid is hier niet van toepassing."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-5f6c423e4ce3d4ce95882908","versionId":"1538208","versionStart":"2026-02-01","quote":"Als de Vlaamse Nutsregulator op basis van de rapportering, vermeld in artikel 4.1.17/13, of de goedgekeurde investeringsplannen vaststelt dat de voorwaarden voor de flexibele aansluitingsovereenkomst, vermeld in het eerste tot en met het derde lid, niet vervuld zijn, worden alle uitgevoerde en toekomstige modulaties in het kader van de flexibele aansluitingsovereenkomst vergoed volgens de voorwaarden, vermeld in artikel 4.1.17/14, §1."}],"actor":{"text":"Electricity distribution or local electricity transport network operator","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"action":{"text":"Offer flexible connection where listed congestion, planned investment and connection application conditions are met; do not delay network development; convert to fixed connection when necessary investment completed; compensate all executed and future modulations when regulator establishes stated conditions not met.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"Congestion area or study-established congestion; planned investment; application for new connection or capacity increase.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]}],"exceptions":[{"text":"Earlier mutual conversion possible when analyses show investments unnecessary or inadvisable; specified fifth-paragraph compensation does not apply to that early conversion.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]}],"limitations":["Article 4.1.17/9.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-4ea5f702-452a-4a0b-b15a-ff5723322e09

- inputSha256: `affddc5b5909c64d69aae51091745980a6a5cdfeca8c8dc89894a46d3210e31a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-f68f775fc1403a16980687f1 (context), flemish-energy-decree-2009/p-09acae613b1fe848935666e4 (cited), flemish-energy-decree-2009/p-a0a378f649789ea8c6e6b1e8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4ea5f702-452a-4a0b-b15a-ff5723322e09","kind":"deadline","title":"Historical initial 2018 levy remittance deadline","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-09acae613b1fe848935666e4","versionId":"1327752","versionStart":"2018-01-01","quote":"§ 2. In afwijking van artikel 14.2.2, dienen de eerste doorstortingen door de toegangshouders op de rekening van het Vlaamse Gewest van alle door hen conform artikel 14.2.2, § 1, voor het heffingsjaar 2018 reeds geïnde heffingen pas tegen uiterlijk 30 juli 2018 te geschieden."}],"actor":{"text":"Access holder","evidenceIds":["e1"]},"action":{"text":"Remit first collected 2018 levies to the account of the Flemish Region by the transitional deadline.","evidenceIds":["e1"]},"conditions":[{"text":"Levies already collected under article 14.2.2 §1 for levy year 2018.","evidenceIds":["e1"]}],"timing":[{"text":"By 30 July 2018.","evidenceIds":["e1"]}],"limitations":["Article 14.2.3 §2; historical transition only.","Archived wording only; verify authentic publication, operative dates, cross-references, calculation notation, units and implementing provisions. Evidence extraction preserves flattened text, not mathematical layout. Independent legal and technical review required; not an executable rule."]}
```

## lk-506486a8-3757-4e2d-a33a-309684af5a0e

- inputSha256: `b481a48e4892a3baf19f5db25f6b0f75d04509ce7ccef6d6bfd447e04ff83760`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-70668accfc93f68ba212726a (context), flemish-energy-decree-2009/p-5a93c19e2a925878ee5db97d (cited), flemish-energy-decree-2009/p-a6b9417b13c6cae4db403344 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-506486a8-3757-4e2d-a33a-309684af5a0e","kind":"obligation","title":"Flexible connection offer under congestion-related refusal","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-5a93c19e2a925878ee5db97d","versionId":"1538214","versionStart":"2026-02-01","quote":"Wanneer uit de netstudies naar aanleiding van een aansluitingsaanvraag of aanvraag voor de verhoging van de capaciteit van een bestaande aansluiting zou blijken dat de aanvraag zich bevindt binnen een congestiegebied en de elektriciteitsdistributienetbeheerder of beheerder van het plaatselijk vervoernet van elektriciteit daarbij voornemens is om de aansluitingsaanvraag te weigeren, bieden de elektriciteitsdistributienetbeheerders of de beheerder van het plaatselijk vervoernet van elektriciteit een flexibele aansluitingsovereenkomst aan de netgebruiker, de gebruiker aangesloten op het plaatselijk vervoernet van elektriciteit of aanvrager van een aansluiting op het net aan."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-5a93c19e2a925878ee5db97d","versionId":"1538214","versionStart":"2026-02-01","quote":"Een flexibele aansluitingsovereenkomst moet door de elektriciteitsdistributienetbeheerder en de beheerder van het plaatselijk vervoernet van elektriciteit niet aangeboden worden als die netbeheerders afdoende gemotiveerd, op basis van transparante, objectieve, niet-discriminerende en cijfermatige criteria, aantonen dat een aansluiting binnen een congestiegebied niet economisch efficiënt is."}],"actor":{"text":"Electricity distribution or local electricity transmission network operator","evidenceIds":["e1","e2"]},"action":{"text":"Offer a flexible connection agreement when the statutory congestion-related refusal circumstances are met.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Network study for a new connection or increased capacity identifies a congestion area; operator intends to reject the request.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Adequately reasoned demonstration using transparent, objective, nondiscriminatory and numerical criteria that connection is not economically efficient.","evidenceIds":["e1","e2"]}],"limitations":["Article 4.1.17/15: verify implementing technical rules and appeal rights; does not guarantee a connection.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-5f3be377-5d1e-4ac7-8b09-02491adcdbef

- inputSha256: `65c9f8695b6c21f2403a1c6c695a358306fd25fbc92aea89ad178b94e40c2a9f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-c90751201ba1784f477f062a (context), flemish-energy-decree-2009/p-1d7d8c58635f0bc99009c218 (cited), flemish-energy-decree-2009/p-49041fa4362dc9863743682a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5f3be377-5d1e-4ac7-8b09-02491adcdbef","kind":"financial","title":"Historical closed network levy treatment pending approval","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-1d7d8c58635f0bc99009c218","versionId":"1507475","versionStart":"2025-01-01","quote":"In afwijking van artikel 14.1.1 wordt het geheel van afnamepunten waarvoor bij de Vlaamse Nutsregulator op 1 januari 2018 al een aanvraag tot goedkeuring als een gesloten distributienet lopende is, behandeld conform artikel 14.1.1, § 2, tweede lid, op voorwaarde dat tegen uiterlijk 1 januari 2021 over deze aanvraag een gunstige beslissing valt."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-1d7d8c58635f0bc99009c218","versionId":"1507475","versionStart":"2025-01-01","quote":"In afwijking van artikel 14.1.1 wordt het geheel van afnamepunten waarvoor bij de daartoe bevoegde federale overheidsdienst op 1 januari 2018 al een aanvraag tot goedkeuring als een gesloten industrieel net, vermeld in artikel 2, 41°, van de federale Elektriciteitswet, lopende is, behandeld conform artikel 14.1.1, § 2, tweede lid, op voorwaarde dat tegen uiterlijk 1 januari 2021 over deze aanvraag een gunstige beslissing valt."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-1d7d8c58635f0bc99009c218","versionId":"1507475","versionStart":"2025-01-01","quote":"Indien de afnamepunten, vermeld in het eerste en tweede lid, op 1 januari 2021 echter geen deel uitmaken van een goedgekeurd gesloten distributienet of een goedgekeurd gesloten industrieel net, dan worden zij alsnog voor de periode vanaf 1 januari 2018 tot en met 31 december 2020 belast conform artikel 14.1.1, § 2, eerste lid, en dit aan het tarief, vermeld in artikel 14.1.2, die voor de desbetreffende maandelijkse periodes van toepassing was. In afwijking van artikel 14.2.2 zorgt de Vlaamse Belastingdienst in dat geval tegen uiterlijk 1 juli 2021 voor een bijkomende aanslag. De Vlaamse Regering kan nadere regels vastleggen voor de gegevensoverdracht van de toegangshouders en de netbeheerders aan de Vlaamse Belastingdienst voor de correcte toepassing van dit artikel."}],"actor":{"text":"Flemish Tax Service and covered consumption-point holders","evidenceIds":["e1","e2","e3"]},"action":{"text":"Apply special levy treatment for qualifying pending closed distribution or industrial network approval; if not part of approved network by specified date, assess historical period under ordinary treatment and applicable monthly tariffs.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Approval application pending on 1 January 2018; favourable decision by 1 January 2021 for special treatment.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Retrospective period 1 January 2018 through 31 December 2020; additional assessment by 1 July 2021.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 15.3.5/11. assigned blocks 1–3. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-798e173e-0188-424b-92cf-4baad670c0d3

- inputSha256: `803a89afe9cd790a372a56b9dea68f31e7abf3565b5f0d738c1285b04788f47f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-9276d9edee8b9a338815cd19 (context), flemish-energy-decree-2009/p-7d1964f3f18952dc3ff0159f (cited), flemish-energy-decree-2009/p-b0d8a27097b5c488699aacb5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-798e173e-0188-424b-92cf-4baad670c0d3","kind":"amendment","title":"Historical COVID-19 start-date validity suspension","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-7d1964f3f18952dc3ff0159f","versionId":"1398751","versionStart":"2020-05-29","quote":"Voor projecten die op 20 maart 2020 over een geldige startdatum beschikken en waarvan die startdatum in 2020 of 2021 vervalt, wordt de geldigheidsduur van de startdatum die van toepassing is op het project, geschorst voor de periode van 20 maart 2020 tot en met 17 juli 2020. De Vlaamse Regering kan de periode van die schorsing driemaal met een maand verlengen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-7d1964f3f18952dc3ff0159f","versionId":"1398751","versionStart":"2020-05-29","quote":"In afwijking van het eerste lid kan de Vlaamse Regering, op aanvraag van de projectontwikkelaar, voor projecten die op 20 maart 2020 over een geldige startdatum beschikken en waarvan die startdatum vanaf 1 januari 2022 vervalt, de geldigheidsduur van de startdatum die op het project van toepassing is, schorsen voor de periode van 20 maart 2020 tot en met 17 juli 2020, op voorwaarde dat de projectontwikkelaar kan aantonen dat het project niet binnen die geldigheidsduur kan worden verwezenlijkt wegens een overmachtsituatie die te wijten is aan COVID-19."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-7d1964f3f18952dc3ff0159f","versionId":"1398751","versionStart":"2020-05-29","quote":"Als de Vlaamse Regering beslist om de schorsing van de geldigheidsduur van de startdatum, overeenkomstig het eerste lid, tweede zin, te verlengen, dan wordt de schorsing, toegekend overeenkomstig het tweede lid, met dezelfde termijn verlengd."}],"actor":{"text":"Project developer and Flemish Government","evidenceIds":["e1","e2","e3"]},"action":{"text":"Apply stated historical validity suspension to qualifying projects; Government may grant suspension on application for later-expiring start dates when COVID-19 force majeure demonstrated.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Valid start date on 20 March 2020; expiry in 2020 or 2021 for first category; expiry from 1 January 2022 and demonstrated COVID-19 force majeure for discretionary category.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Suspension 20 March through 17 July 2020; Government may extend three times by one month; same extension applies to granted discretionary suspensions.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 15.3.5/22. Historical provision only; verify any actual extensions and project-specific decision.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-7b53487b-bb67-4a2b-9a8b-4c82a3af4ef2

- inputSha256: `58a88f84310de03f561cc1a954c796c27a4f64ba1452a62724ec75e781ae2a54`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-1d65ecf8b3f572f488af298b (context), flemish-energy-decree-2009/p-19a95751910eb38ac8ff654e (cited), flemish-energy-decree-2009/p-5a52e8c4d6ad2b4ab8bb5a16 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7b53487b-bb67-4a2b-9a8b-4c82a3af4ef2","kind":"deadline","title":"Historical distribution network scale compliance transition","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-19a95751910eb38ac8ff654e","versionId":"1507480","versionStart":"2025-01-01","quote":"§1. In afwijking van artikel 4.1.1, eerste lid, hebben de distributienetbeheerders tot 1 september 2023 de tijd om te voldoen aan de voorwaarden, vermeld in artikel 4.1.1, eerste lid. De distributienetbeheerders bezorgen de Vlaamse Nutsregulator uiterlijk op 1 september 2023 het bewijs dat ze voldoen aan de voorwaarden, vermeld in artikel 4.1.1, eerste lid."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-19a95751910eb38ac8ff654e","versionId":"1507480","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid heeft een distributienetbeheerder tot 1 januari 2025 de tijd om te voldoen aan de voorwaarden, vermeld in artikel 4.1.1, eerste lid, op voorwaarde dat hij voor 1 september 2023 aan de Vlaamse Nutsregulator het bewijs bezorgt dat het bevoegde orgaan de onomkeerbare beslissing heeft genomen om alle nodige rechtshandelingen te stellen die resulteren in de naleving van die voor- waarden."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-19a95751910eb38ac8ff654e","versionId":"1507480","versionStart":"2025-01-01","quote":"De Vlaamse Nutsregulator doet conform de procedure die de Vlaamse Regering volgens artikel 4.1.4 heeft vastgesteld, waar dat nodig is, een nieuwe aanwijzing als distributienetbeheerder of wijzigt de bestaande aanwijzing als distributienetbeheerder."}],"actor":{"text":"Distribution network operators and Flemish Utilities Regulator","evidenceIds":["e1","e2","e3"]},"action":{"text":"Meet designation conditions and provide evidence; regulator makes new or amended designation where necessary.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Extended period conditional on proof before 1 September 2023 of irreversible competent-body decision to take necessary legal actions.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Ordinary compliance and proof by 1 September 2023; conditional extension to 1 January 2025.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 15.3.5/18. assigned blocks 1–3. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-8b996ccc-beec-4096-bd5a-190ece17136b

- inputSha256: `dc4b889f94ff063430f8ba699d4addaa21700082e985a30e78b6be01a522d8de`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-49041fa4362dc9863743682a (context), flemish-energy-decree-2009/p-1d65ecf8b3f572f488af298b (cited), flemish-energy-decree-2009/p-19a95751910eb38ac8ff654e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b996ccc-beec-4096-bd5a-190ece17136b","kind":"deadline","title":"Historical operating company governance transition","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-1d65ecf8b3f572f488af298b","versionId":"1507479","versionStart":"2025-01-01","versionEnd":"2999-12-31","quote":"De werkmaatschappij past tegen uiterlijk 1 april 2019 de statuten en de samenstelling van haar raad van bestuur aan de voorwaarden, vermeld in artikel 4.1.5/1, aan. Als de werkmaatschappij de statuten of de samenstelling van de raad van bestuur niet aanpast, dan kan de Vlaamse Nutsregulator de toestemming, vermeld in artikel 4.1.5, eerste lid, intrekken."}],"actor":{"text":"Operating company","evidenceIds":["e1"]},"action":{"text":"Adapt articles of association and board composition to referenced conditions; regulator may withdraw consent if not adapted.","evidenceIds":["e1"]},"timing":[{"text":"By 1 April 2019.","evidenceIds":["e1"]}],"limitations":["Article 15.3.5/17. assigned blocks 1–1. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-bbaade29-50db-4c2b-94d3-672a1ff52624

- inputSha256: `796b6bee72b6463e6e6939e21175b3cd2f4790e23c21a096acc4de0f7bc42d04`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-08bcfbd3f1830073f55abce8 (context), flemish-energy-decree-2009/p-9276d9edee8b9a338815cd19 (cited), flemish-energy-decree-2009/p-7d1964f3f18952dc3ff0159f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bbaade29-50db-4c2b-94d3-672a1ff52624","kind":"exception","title":"Limited GDPR rights restriction in energy supervision investigations","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-9276d9edee8b9a338815cd19","versionId":"1384596","versionStart":"2019-09-12","quote":"Met toepassing van artikel 23, lid 1, e) en h), van de verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) kunnen de personeelsleden die bevoegd zijn om toezicht uit te oefenen, vermeld in artikel 13.1.1, § 1 en de toezichthouders, vermeld in artikel 13.1.2, § 2, eerste lid, artikel 13.1.3, eerste lid, artikel 13.1.4, § 1, eerste lid, artikel 13.1.5, § 1, eerste lid, artikel 13.1.6, eerste lid en artikel 13.1.7, eerste lid, beslissen de verplichtingen en de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening, niet toe te passen bij de verwerkingen van persoonsgegevens in het kader van een onderzoek dat betrekking heeft op een welbepaalde natuurlijke persoon, als voldaan is aan de voorwaarden, vermeld in het tweede tot en met het tiende lid."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-9276d9edee8b9a338815cd19","versionId":"1384596","versionStart":"2019-09-12","quote":"De afwijkingsmogelijkheid, vermeld in het eerste lid, geldt alleen gedurende de periode waarin de betrokkene het voorwerp uitmaakt van een controle, een onderzoek of de voorbereidende werkzaamheden die daarmee verband houden, in het kader van de decretale en reglementaire opdrachten van de personeelsleden die bevoegd zijn om toezicht uit te oefenen, vermeld in artikel 13.1.1, § 1 en de toezichthouders, vermeld in artikel 13.1.2, § 2, eerste lid, artikel 13.1.3, eerste lid, artikel 13.1.4, § 1, eerste lid, artikel 13.1.5, § 1, eerste lid, artikel 13.1.6, eerste lid en artikel 13.1.7, eerst lid, op voorwaarde dat het voor het goede verloop van het onderzoek noodzakelijk is of kan zijn dat de verplichtingen en de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening, niet worden toegepast."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-9276d9edee8b9a338815cd19","versionId":"1384596","versionStart":"2019-09-12","quote":"De duur van de voorbereidende werkzaamheden mag in voorkomend geval niet meer bedragen dan een jaar vanaf de ontvangst van een verzoek tot uitoefening van een van de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-9276d9edee8b9a338815cd19","versionId":"1384596","versionStart":"2019-09-12","quote":"De persoonsgegevens, vermeld in het eerste lid, worden niet langer bewaard dan nodig is voor de doeleinden waarvoor ze worden verwerkt."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-9276d9edee8b9a338815cd19","versionId":"1384596","versionStart":"2019-09-12","quote":"De afwijkingsmogelijkheid, vermeld in het eerste lid, heeft geen betrekking op de gegevens die losstaan van het voorwerp van het onderzoek dat of van de controle die de weigering of beperking van de rechten, vermeld in het eerste lid, rechtvaardigt."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-9276d9edee8b9a338815cd19","versionId":"1384596","versionStart":"2019-09-12","quote":"Nadat het onderzoek afgesloten is, worden de rechten, vermeld in artikel 13 tot en met 22 van de voormelde verordening, in voorkomend geval, conform artikel 12 van de voormelde verordening opnieuw toegepast."}],"actor":{"text":"Specified competent supervisory staff","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"May decide not to apply GDPR articles 12–22 for personal-data processing relating to investigation of a specific person only when necessary or potentially necessary for proper investigation and within statutory safeguards; restore applicable rights after investigation.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"During control, investigation or related preparatory work within statutory supervisory duties; only relevant data.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"exceptions":[{"text":"No restriction of data unrelated to subject of investigation or control; retain personal data no longer than necessary.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"timing":[{"text":"Preparatory work may not exceed one year from receipt of rights request.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Article 13.1.1/1. Public supervisory power under GDPR article 23; not a private-company exemption. Read notification and complaint safeguards separately.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-bd252b4e-6cc3-48cf-a82d-d3a468f23d28

- inputSha256: `ebff2579fe37c677447ae0818f4d46395b59407f3e4b3ae61e80ad2466891f8d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-6e8b0adc581b7ccf1a223719 (context), flemish-energy-decree-2009/p-2e89882f12a1f4b0863ba611 (cited), flemish-energy-decree-2009/p-1f2f64011f6ba4fb17a2a2a1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bd252b4e-6cc3-48cf-a82d-d3a468f23d28","kind":"obligation","title":"Flexible connection investment reporting and estimated term","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-2e89882f12a1f4b0863ba611","versionId":"1538208","versionStart":"2026-02-01","quote":"§3. De link tussen de geplande netinvesteringen en het sluiten van een flexibele aansluitingsovereenkomst volgt ten minste uit de investeringsplannen die worden opgemaakt door de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit. Daarnaast rapporteren de netbeheerders tussentijds en ten minste jaarlijks over de geplande investeringen op hun website en via de rapportering aan de Vlaamse Nutsregulator conform artikel 4.1.17/13. Die geplande investeringen worden opgenomen in de eerstvolgende investeringsplannen die door de netbeheerders worden opgemaakt. De elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit stemmen op regelmatige basis met de transmissienetbeheerder af over de netinvesteringen die plaatsvinden op het transmissienet, in het kader van het vaststellen van de link tussen netinvesteringen en flexibele aansluitingsovereenkomsten. De Vlaamse Nutsregulator kan nadere regels bepalen voor de rapportering over de geplande investeringen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-2e89882f12a1f4b0863ba611","versionId":"1538208","versionStart":"2026-02-01","quote":"Als er bij het sluiten van de flexibele aansluitingsovereenkomst al een concrete uitvoeringstermijn van de netinvesteringen om de nodige netcapaciteit beschikbaar te maken, bekend is, dan is de ingeschatte looptijd van de flexibele aansluitingsovereenkomst gelijk aan deze concrete uitvoeringstermijn maar nooit groter dan de standaard uitvoeringstermijn."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-2e89882f12a1f4b0863ba611","versionId":"1538208","versionStart":"2026-02-01","quote":"Als er bij het sluiten van de flexibele aansluitingsovereenkomst nog geen concrete uitvoeringstermijn van de netinvesteringen om de nodige netcapaciteit beschikbaar te maken, bekend is, dan wordt de ingeschatte looptijd van de flexibele aansluitingsovereenkomst tijdelijk gelijkgesteld aan een standaard uitvoeringstermijn. Op het moment dat een concrete uitvoeringstermijn van de netinvesteringen om de nodige netcapaciteit beschikbaar te maken, bekend is, wordt de standaard uitvoeringstermijn door de elektriciteitsdistributienetbeheerders of de beheerder van het plaatselijk vervoernet van elektriciteit omgezet in een concrete uitvoeringstermijn. De ingeschatte looptijd van de flexibele aansluitingsovereenkomst wordt in dat geval enkel nog bijgesteld, als de later bepaalde concrete uitvoeringstermijn korter is dan de eerder vastgelegde standaard uitvoeringstermijn. De bijgestelde ingeschatte looptijd wordt dan gelijkgesteld aan deze concrete uitvoeringstermijn."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-2e89882f12a1f4b0863ba611","versionId":"1538208","versionStart":"2026-02-01","quote":"De Vlaamse Nutsregulator bepaalt de standaard uitvoeringstermijnen, vermeld in het derde lid, rekening houdend met het type net waarop de netinvestering moet gebeuren, en de bijkomende regels daarvoor in de toepasselijke technische reglementen. Bij het bepalen van de standaard uitvoeringstermijnen consulteert de Vlaamse Nutsregulator de elektriciteitsdistributienetbeheerders, de beheerder van het plaatselijk vervoernet van elektriciteit en de transmissienetbeheerder."}],"actor":{"text":"Electricity distribution or local electricity transport network operator and Flemish Utilities Regulator","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Link flexible connections to planned investments; report and coordinate investments; set estimated contract duration to concrete execution period not exceeding standard period, or standard period when concrete period unknown; revise estimated duration only if later concrete period shorter.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Interim and at least annual investment reporting; include investments in next plans.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 4.1.17/9.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-cb95beb0-e74b-4917-bfb7-d8d53a418926

- inputSha256: `85772c17bd4fa6b132728a06362dba895a9b734c74d79e3ff4fca2254ff8ac80`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-07fa902181525814c8368ecc (context), flemish-energy-decree-2009/p-9cf7c27407ac959b449ec1cb (cited), flemish-energy-decree-2009/p-dff95e214e92422782bc4f16 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cb95beb0-e74b-4917-bfb7-d8d53a418926","kind":"exception","title":"Historical transition for additional network operator activities","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-9cf7c27407ac959b449ec1cb","versionId":"1481710","versionStart":"2023-09-04","quote":"Met behoud van de toepassing van artikel 4.1.8/1, tweede lid, en bij gebrek aan een beslissing van de Vlaamse Regering als vermeld in artikel 4.1.8/6, derde lid, kunnen de distributienetbeheerders en hun werkmaatschappij in afwijking van artikel 4.1.8/6, tweede en derde lid, nog andere activiteiten dan die, vermeld in artikel 4.1.8/6, eerste lid, verrichten tot en met 31 december 2024, op voorwaarde dat die activiteiten op het moment van de inwerkingtreding van deze bepaling al effectief worden uitgevoerd."}],"actor":{"text":"Distribution network operators and operating company","evidenceIds":["e1"]},"action":{"text":"May continue other specified activities in derogation from referenced restrictions during historical transition.","evidenceIds":["e1"]},"conditions":[{"text":"Activities already effectively performed at entry into force; no government decision under article 4.1.8/6 third paragraph; article 4.1.8/1 second paragraph preserved.","evidenceIds":["e1"]}],"timing":[{"text":"Until 31 December 2024 inclusive.","evidenceIds":["e1"]}],"limitations":["Article 15.3.4. Historical transition; not a current right to start or continue new activities.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-f41ed761-a236-4da5-8acb-6e9ccdd69c52

- inputSha256: `f5a401a9e13497f636ac3c96ec57626957ddf580136b67be1fb98f71f6167fd7`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-dcdfad86575b93c9e208b628 (context), flemish-energy-decree-2009/p-3a4205b9c286a75fcfcc540a (cited), flemish-energy-decree-2009/p-c90751201ba1784f477f062a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f41ed761-a236-4da5-8acb-6e9ccdd69c52","kind":"deadline","title":"Historical 2015 free electricity correction claim","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3a4205b9c286a75fcfcc540a","versionId":"1507471","versionStart":"2025-01-01","versionEnd":"2999-12-31","quote":"Afnemers waarvan de gratis hoeveelheid elektriciteit nog niet werd toegekend voor het leveringsjaar 2015 en de afnemers waarvan de gratis hoeveelheid elektriciteit niet correct is toegekend op hun afrekeningsfactuur hebben nog steeds recht op de toekenning van de gratis hoeveelheid elektriciteit. Dit recht houdt op te bestaan indien de afnemer niet binnen een termijn van twee jaar na de afrekeningsfactuur waarop de gratis hoeveelheid elektriciteit normaal gezien moest toegekend worden, aan zijn leverancier kenbaar heeft gemaakt dat de toegekende gratis hoeveelheid elektriciteit op deze afrekeningsfactuur niet correct of niet toegekend is. In afwijking van artikel 6.1.1, tweede lid, zijn de kosten voor de levering van deze gratis elektriciteit ten laste van alle afnemers."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-3a4205b9c286a75fcfcc540a","versionId":"1507471","versionStart":"2025-01-01","versionEnd":"2999-12-31","quote":"De Vlaamse Nutsregulator ziet toe op de correcte naleving van deze overgangsbepaling."}],"actor":{"text":"Eligible customer and energy supplier","evidenceIds":["e1","e2"]},"action":{"text":"Correct missing or incorrect 2015 free electricity allocation if customer notified supplier within stated period; regulator supervises transition.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Missing or incorrect free electricity allocation for supply year 2015.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Right lapses without timely notification; costs borne by all customers.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Within two years after settlement invoice on which allocation should have appeared.","evidenceIds":["e1","e2"]}],"limitations":["Article 15.3.5/8. assigned blocks 1–2. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-95fcd55aa066ad48c1b4f0ac (context by lk-01d3be0c-6e39-4b2d-b9a2-c4a9fb5a0339)

```text
De Vlaamse Regering kan bij het bepalen van de EPB-eisen voor nieuwe gebouwen en bestaande gebouwen die ingrijpend worden gerenoveerd, vastleggen dat een minimumniveau van energie uit hernieuwbare energiebronnen moet worden gehaald.
```

### flemish-energy-decree-2009 p-cefa83e9874726dd1fde6a12 (cited by lk-01d3be0c-6e39-4b2d-b9a2-c4a9fb5a0339)

```text
Behoudens in de gevallen bepaald door de Vlaamse Regering kan een leverancier niet weigeren een huishoudelijke afnemer te beleveren.
Dit artikel treedt in werking op een door de Vlaamse Regering vast te stellen datum.
```

### flemish-energy-decree-2009 p-9563a6571d695c349b440695 (context by lk-01d3be0c-6e39-4b2d-b9a2-c4a9fb5a0339)

```text
De beheerder van het gesloten distributienet behandelt alle persoonlijke en commerciële gegevens die hij bij de uitoefening van zijn taken verwerft strikt vertrouwelijk.
De beheerder van het gesloten distributienet neemt de nodige maatregelen om de toegang tot die gegevens en de verwerking van die gegevens te beperken tot de leden van het orgaan dat belast is met zijn dagelijkse leiding en de personeelsleden die deze gegevens nodig hebben voor de uitoefening van hun taken.
```

### flemish-energy-decree-2009 p-b3549412069ae78f9b9f39a3 (context by lk-195f19b8-8faa-49cf-8bc0-44382a55d4f7)

```text
De inkomsten die voortvloeien uit de opbrengst van de administratieve geldboetes, vermeld in dit decreet, worden rechtstreeks toegewezen aan het Energiefonds, vermeld in artikel 3.2.1.
```

### flemish-energy-decree-2009 p-896a21f5b03835281a259b8c (cited by lk-195f19b8-8faa-49cf-8bc0-44382a55d4f7)

```text
De elektriciteitsdistributienetbeheerders zorgen ervoor dat tegen uiterlijk 1 juli 2017 de autonome stroombegrenzers die geplaatst staan bij toegangspunten die door commerciële leveranciers worden beleverd, worden weggenomen.
```

### flemish-energy-decree-2009 p-ed5eda655c713ea530ef5096 (context by lk-195f19b8-8faa-49cf-8bc0-44382a55d4f7)

```text
Elke aardgasdistributienetbeheerder is ertoe gehouden om elke afnemer die aardgas koopt voor eigen huishoudelijk gebruik en niet voor commerciële of professionele activiteiten overeenkomstig de regels van het toepasselijke technisch reglement aan te sluiten op het aardgasdistributienet als hij daartoe verzocht wordt, op voorwaarde dat :
a) de aanvrager bij nieuwbouw een geldige omgevingsvergunning voor stedenbouwkundige handelingen kan voorleggen;
b) een bestaande wooneenheid of een bestaand gebouw hoofdzakelijk vergund is of geacht wordt vergund te zijn.
```

### flemish-energy-decree-2009 p-eb41dd5864ea7b2e697f7ce5 (context by lk-1d5040a0-75a7-45dc-8baf-03506da2fc2a)

```text
De elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit rapporteren ten minste elk jaar over de toepassing van flexibele aansluitingsovereenkomsten en permanente flexibele aansluitingsovereenkomsten op hun net aan de Vlaamse Nutsregulator.
Die rapportering bevat ten minste een overzicht van elk aansluitingsdossier waarbij een flexibele aansluitingsovereenkomst of een permanente flexibele aansluitingsovereenkomst door de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit werd aangeboden, de flexibele aansluitingsovereenkomsten of de permanente flexibele aansluitingsovereenkomsten die werden aanvaard, de flexibele aansluitingsovereenkomsten of de permanente flexibele aansluitingsovereenkomsten die werden omgezet in een vaste aansluiting, elk aansluitingsdossier waarbij de aansluiting door de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit werd geweigerd, en elk voorstel van een flexibele aansluitingsovereenkomst of een permanente flexibele aansluitingsovereenkomst waarop niet werd ingegaan door de netgebruiker of de gebruiker aangesloten op het plaatselijk vervoernet van elektriciteit.
De Vlaamse Nutsregulator bepaalt de nadere voorwaarden voor die rapportering in de toepasselijke technische reglementen. De Vlaamse Nutsregulator kan op elk moment bijkomende informatie opvragen bij de netbeheerders, waarbij de netbeheerders die bijkomende informatie verstrekken binnen een redelijke termijn.
```

### flemish-energy-decree-2009 p-1ce77bc5216ff563c042c3d2 (cited by lk-1d5040a0-75a7-45dc-8baf-03506da2fc2a)

```text
§1. De netgebruikers en de gebruikers aangesloten op het plaatselijk vervoernet van elektriciteit met wie een flexibele aansluitingsovereenkomst is gesloten, ontvangen een kostenreflectieve en transparante compensatie voor de gemoduleerde volumes in de volgende gevallen, vermeld in het contract van de flexibele aansluitingsovereenkomst:
1° de ingeschatte looptijd van de flexibele aansluitingsovereenkomst is overschreden;
2° de modulatievolumes per relevante periode en de eventueel van toepassing zijnde relevante tijdsblokken, die vastgelegd zijn in de flexibele aansluitingsovereenkomst, zijn overschreden;
3° bij afname bij verbruiksinstallaties met telecontrole wanneer het flexibel vermogen en de eventueel van toepassing zijnde relevante tijdsblokken, die vastgelegd zijn in de flexibele aansluitingsovereenkomst, zijn overschreden.
In afwijking van het eerste lid, punt 1°, ontvangen netgebruikers en de gebruikers aangesloten op het plaatselijk vervoernet van elektriciteit geen compensatie, als de overschrijding van de ingeschatte looptijd de verantwoordelijkheid is van de netgebruikers en de gebruikers aangesloten op het plaatselijk vervoernet van elektriciteit. De Vlaamse Nutsregulator kan de nadere regels bepalen waarbij de overschrijding van de ingeschatte looptijd de verantwoordelijkheid is van de netgebruikers en de gebruikers aangesloten op het plaatselijk vervoernet van elektriciteit in de toepasselijke technische reglementen.
De elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit, respectievelijk van het distributienet of het plaatselijk vervoernet van elektriciteit waarop de aansluiting zich bevindt en de flexibele aansluitingsovereenkomst wordt afgesloten, vergoedt de modulaties ten gevolge van de toepassing van een flexibele aansluitingsovereenkomst, conform het overleg en de samenwerking, vermeld in artikel 4.1.6, §1, 19°.
De Vlaamse Nutsregulator bepaalt de berekeningswijzen voor die compensatie voor modulaties, vermeld in het eerste lid, bij flexibele aansluitingsovereenkomsten.
```

### flemish-energy-decree-2009 p-70668accfc93f68ba212726a (context by lk-1d5040a0-75a7-45dc-8baf-03506da2fc2a, lk-506486a8-3757-4e2d-a33a-309684af5a0e)

```text
§2. De Vlaamse Nutsregulator legt de elektriciteitsdistributienettarieven vast voor zowel de vaste als de flexibele injectie- en afnamecapaciteit bij flexibele aansluitingsovereenkomsten.
```

### flemish-energy-decree-2009 p-95d4c23ffd5b0907046058fe (context by lk-3565b1c6-40ce-4054-bf63-3d5a46741e75)

```text
De netbeheerder of zijn werkmaatschappij brengen de evenwichtsverantwoordelijken onmiddellijk op de hoogte van de onderbreking of van de beperking van de afname en injectie van de productie-eenheden, aangesloten op hun net en de modaliteiten hiervan. De Vlaamse Regering kan nadere regels bepalen betreffende welke gegevens worden vrijgegeven en de wijze waarop deze worden vrijgegeven.
```

### flemish-energy-decree-2009 p-294f421eeadaef2f1c814406 (cited by lk-3565b1c6-40ce-4054-bf63-3d5a46741e75)

```text
Behoudens de gevallen, vermeld in artikel 6.1.2, heeft iedere huishoudelijke afnemer recht op een ononderbroken toevoer van elektriciteit en aardgas.
De kosten voor de levering van elektriciteit en aardgas komen steeds ten laste van de huishoudelijke afnemer.
```

### flemish-energy-decree-2009 p-1d66bafffb7190909ca0425c (context by lk-3565b1c6-40ce-4054-bf63-3d5a46741e75)

```text
§ 1. De tegemoetkomingen die ter uitvoering van deze titel worden toegekend aan natuurlijke personen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen, kunnen maximaal 100 % van de in aanmerking komende kosten bedragen.
```

### flemish-energy-decree-2009 p-534851e61df5c0ac2c57b980 (context by lk-366ce029-c94c-4054-b823-5a69795ba29b)

```text
De Vlaamse Regering kan, na advies van de Vlaamse Nutsregulator, iedere leverancier die elektriciteit of aardgas levert aan afnemers in het Vlaamse Gewest openbaredienstverplichtingen opleggen met betrekking tot :
1° de facturatie van het elektriciteits- en aardgasverbruik;
2° de informatieverlening;
3° de behandeling van klachten van hun klanten;
4° maatregelen van sociale aard, zoals beschermingsmaatregelen bij wanbetaling en opzegging van het leveringscontract.
```

### flemish-energy-decree-2009 p-278911e944d21fbaf2cf93db (cited by lk-366ce029-c94c-4054-b823-5a69795ba29b)

```text
De Vlaamse Nutsregulator stelt op zijn website een vergelijkingsinstrument ter beschikking waarmee het aanbod van de leveranciers aan huishoudelijke afnemers en ondernemingen met een verwacht jaarlijks elektriciteitsverbruik van minder dan 100.000 kWh en een verwacht jaarlijks aardgasverbruik van minder dan 150.000 kWh, gratis vergeleken kan worden. Dat instrument bestrijkt de hele markt in het Vlaamse Gewest en alle aanbiedingen van leveranciers die daarin publiek beschikbaar zijn, waaronder aanbiedingen voor dynamische prijscontracten en teruglevercontracten. Het vergelijkingsinstrument maakt het voor klanten ook mogelijk om hun huidige leveringsvoorwaarden te vergelijken met het actuele aanbod op de markt.
Het vergelijkingsinstrument, vermeld in het eerste lid, voldoet aan alle onderstaande vereisten:
1° alle leveranciers worden gelijk behandeld in de zoekresultaten;
2° er worden objectieve criteria gebruikt als basis voor de vergelijking en die criteria worden duidelijk vermeld op de website;
3° er wordt gebruikgemaakt van duidelijke en ondubbelzinnige bewoordingen;
4° de informatie is nauwkeurig en actueel, en vermeldt het tijdstip van de meest recente actualisering;
5° er is een doeltreffende procedure om onjuiste informatie over gepubliceerde aanbiedingen te melden;
6° de opgevraagde persoonlijke gegevens blijven beperkt tot de gegevens die noodzakelijk zijn voor de gevraagde vergelijking.
Met behoud van toepassing van artikel II.16 van het Bestuursdecreet van 7 december 2018 is het vergelijkingsinstrument, vermeld in het eerste lid, toegankelijk voor personen met een handicap door waarneembaar, bedienbaar, begrijpelijk en robuust te zijn.
De leveranciers bezorgen de Vlaamse Nutsregulator nauwkeurige en geactualiseerde informatie over de prijzen en voorwaarden, inclusief de aangeboden diensten, van de producten, vermeld in het eerste lid, alsook over het aantal klanten per versie van dat product, met het oog op de opname daarvan in het vergelijkingsinstrument, vermeld in het eerste lid, en de uitvoering van de taken, vermeld in hoofdstuk 2, afdeling 2, van het decreet van […] over de operationalisering van een Vlaamse Nutsregulator. De Vlaamse Nutsregulator legt na overleg met de betrokken stakeholders de methode en procedure vast voor de voormelde informatieoverdracht.
```

### flemish-energy-decree-2009 p-dc88555836c15db2327c9721 (context by lk-366ce029-c94c-4054-b823-5a69795ba29b)

```text
De volgende persoonsgegevens of categorieën van persoonsgegevens kunnen opgevraagd en verwerkt worden in het kader van het gebruik en het beheer van het vergelijkingsinstrument, vermeld in artikel 4.4.3:
1° het energietype;
2° de adres- en contactgegevens;
3° de gegevens over de aansluiting en de meter;
4° de meetgegevens;
5° de gegevens over aanwezige decentrale productie-installaties;
6° de contractvoorkeuren;
7° de huidige leveringsvoorwaarden;
8° het profiel, vermeld in het derde lid;
9° de identificatiegegevens, vermeld in het vierde lid.
Na de toestemming van de betrokkene, conform artikel 4, 11), van de algemene verordening gegevensbescherming, kan de Vlaamse Nutsregulator de persoonsgegevens, vermeld in het eerste lid, 1° tot en met 5°, automatisch laten verwerken via een koppeling met de databanken van de distributienetbeheerder of zijn werkmaatschappij. Via die koppeling verleent de netbeheerder of zijn werkmaatschappij de Vlaamse Nutsregulator toegang tot de gegevens, vermeld in het eerste lid, 1° tot en met 5°, waartoe de betrokkene toegang heeft in zijn databanken.
Na de toestemming van de betrokkene, conform artikel 4, 11), van de algemene verordening gegevensbescherming, kunnen de persoonsgegevens, vermeld in het eerste lid, in een profiel worden bijgehouden met het oog op het gebruik en het beheer van het vergelijkingsinstrument, vermeld in het eerste lid. Het profiel wordt maximaal bewaard voor een periode van vijf jaar nadat de betrokkene daarvoor zijn toestemming heeft verleend.
Voor de unieke identificatie van de betrokkene kan het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opgevraagd en verwerkt worden in het kader van:
1° de automatische verwerking van de gegevens, vermeld in het tweede lid;
2° de aanmaak en het beheer van het profiel, vermeld in het derde lid.
De Vlaamse Nutsregulator kan de verwerkte gegevens en de resultaten van de uitgevoerde vergelijkingen gedurende twaalf maanden na de uitvoering van de vergelijking geanonimiseerd bewaren met het oog op het gebruik voor monitoring, evaluatie en onderzoek.
Voor de verwerkingen van persoonsgegevens in het kader van het gebruik en het beheer van het vergelijkingsinstrument, vermeld in artikel 4.4.3, is de Vlaamse Nutsregulator de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De Vlaamse Nutsregulator neemt passende maatregelen opdat de betrokkene overeenkomstig artikel 12 van de algemene verordening gegevensbescherming in een beknopte, transparante, begrijpelijke en gemakkelijk toegankelijke vorm en in duidelijke en eenvoudige taal toegang heeft tot de noodzakelijke informatie en communicatie in verband met de verwerking van zijn persoonsgegevens.
```

### flemish-energy-decree-2009 p-708a4f422bdec7f6895913b8 (context by lk-46cb9031-ef48-4ef0-af83-9902bd516281)

```text
§3. Met betrekking tot de gestandaardiseerde marktproducten uit paragraaf 1, die zijn goedgekeurd door de Vlaamse Nutsregulator, lanceren de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit, ten minste in de door de hen aangeduide congestiegebieden, op regelmatige basis marktvragen voor de aankoop van flexibiliteitsdiensten, voor het beheer van lokale congestie binnen hun dekkingsgebied of voor redispatching. De Vlaamse Nutsregulator kan voor het lanceren van die marktvragen verdere regels vastleggen in de toepasselijke technische reglementen.
```

### flemish-energy-decree-2009 p-5f6c423e4ce3d4ce95882908 (cited by lk-46cb9031-ef48-4ef0-af83-9902bd516281)

```text
§1. De elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit bieden een flexibele aansluitingsovereenkomst aan binnen hun dekkingsgebied onder de volgende voorwaarden:
1° de installatie waarvoor een aanvraag wordt ingediend, is geplaatst in een congestiegebied als vermeld in paragraaf 2 of op basis van de netstudie blijkt dat de aansluiting van de installatie congestie veroorzaakt, volgens de methodologie over de toepassing van flexibele aansluitingsovereenkomsten, vermeld in artikel 4.1.17/10, §2;
2° bij de aanvraag worden er netinvesteringen gepland als vermeld in paragraaf 3;
3° de aanvraag betreft een aansluitingsaanvraag of een aanvraag om de capaciteit van de bestaande aansluiting van een installatie te verhogen.
Het toepassen van flexibele aansluitingsovereenkomsten vertraagt de ontwikkeling van de netinvesteringen op de elektriciteitsdistributienetten en het plaatselijk vervoernet van elektriciteit niet. De Vlaamse Nutsregulator houdt daarop toezicht via de investeringsplannen van de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit, en via de rapportering van de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit aan de Vlaamse Nutsregulator conform artikel 4.1.17/13.
Een flexibele aansluitingsovereenkomst wordt omgezet in een vaste aansluitingsovereenkomst zodra de netinvesteringen die daartoe de nodige netcapaciteit beschikbaar maken, voltooid zijn.
Een flexibele aansluitingsovereenkomst kan vroegtijdig worden beëindigd en omgezet worden in een vaste aansluitingsovereenkomst wanneer uit de netontwikkelingsanalyses of de analyses naar aanleiding van het afwegingskader, vermeld in artikel 4.1.19/2, blijkt dat netinvesteringen niet noodzakelijk of aangewezen zijn, en wanneer in onderlinge overeenkomst door de elektriciteitsdistributienetbeheerders of de beheerder van het plaatselijk vervoernet van elektriciteit en de netgebruiker of de gebruiker aangesloten op het plaatselijk vervoernet van elektriciteit is besloten om de flexibele aansluitingsovereenkomst vroegtijdig te beëindigen. De vergoeding die opgelegd wordt in het vijfde lid is hier niet van toepassing.
Als de Vlaamse Nutsregulator op basis van de rapportering, vermeld in artikel 4.1.17/13, of de goedgekeurde investeringsplannen vaststelt dat de voorwaarden voor de flexibele aansluitingsovereenkomst, vermeld in het eerste tot en met het derde lid, niet vervuld zijn, worden alle uitgevoerde en toekomstige modulaties in het kader van de flexibele aansluitingsovereenkomst vergoed volgens de voorwaarden, vermeld in artikel 4.1.17/14, §1.
```

### flemish-energy-decree-2009 p-6e8b0adc581b7ccf1a223719 (context by lk-46cb9031-ef48-4ef0-af83-9902bd516281, lk-bd252b4e-6cc3-48cf-a82d-d3a468f23d28)

```text
§2. De elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit identificeren congestiegebieden binnen hun dekkingsgebied aan de hand van capaciteitskaarten.
De capaciteitskaarten beschrijven de huidige en toekomstige beschikbare netcapaciteit op de elektriciteitsdistributienetten en het plaatselijk vervoernet van elektriciteit, ten minste op basis van de meest recente goedgekeurde investeringsplannen en de meest recente aansluitingsaanvragen op de elektriciteitsdistributienetten en het plaatselijk vervoernet van elektriciteit. De toekomstige capaciteitskaart geeft de beschikbare netcapaciteit weer voor ten minste de volgende drie jaar na de publicatie ervan. De capaciteitskaarten worden ten minste maandelijks geactualiseerd.
Bij de opmaak van de capaciteitskaarten houden de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit rekening met de openbare veiligheid en de vertrouwelijkheid van gegevens.
De elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit publiceren de capaciteitskaarten op hun website.
De toepassing van een flexibele aansluitingsovereenkomst volgt uit de netstudie die gekoppeld is aan de aanvraag van de aansluiting of de aanvraag van de verhoging van de capaciteit van de bestaande aansluiting.
```

### flemish-energy-decree-2009 p-f68f775fc1403a16980687f1 (context by lk-4ea5f702-452a-4a0b-b15a-ff5723322e09)

```text
§ 1. De Vlaamse Regering kan nadere regels bepalen betreffende de procedure en de modaliteiten voor de vordering van de heffing door de toegangshouder, de betaling van de geïnde bedragen aan het Energiefonds en de invordering. Ze bepaalt welke informatie aan de Vlaamse Belastingdienst moet worden meegedeeld en de inlichtingen die nodig zijn voor de controle en de invordering van de heffing.
```

### flemish-energy-decree-2009 p-09acae613b1fe848935666e4 (cited by lk-4ea5f702-452a-4a0b-b15a-ff5723322e09)

```text
§ 2. In afwijking van artikel 14.2.2, dienen de eerste doorstortingen door de toegangshouders op de rekening van het Vlaamse Gewest van alle door hen conform artikel 14.2.2, § 1, voor het heffingsjaar 2018 reeds geïnde heffingen pas tegen uiterlijk 30 juli 2018 te geschieden.
```

### flemish-energy-decree-2009 p-a0a378f649789ea8c6e6b1e8 (context by lk-4ea5f702-452a-4a0b-b15a-ff5723322e09)

```text
...
```

### flemish-energy-decree-2009 p-5a93c19e2a925878ee5db97d (cited by lk-506486a8-3757-4e2d-a33a-309684af5a0e)

```text
Wanneer uit de netstudies naar aanleiding van een aansluitingsaanvraag of aanvraag voor de verhoging van de capaciteit van een bestaande aansluiting zou blijken dat de aanvraag zich bevindt binnen een congestiegebied en de elektriciteitsdistributienetbeheerder of beheerder van het plaatselijk vervoernet van elektriciteit daarbij voornemens is om de aansluitingsaanvraag te weigeren, bieden de elektriciteitsdistributienetbeheerders of de beheerder van het plaatselijk vervoernet van elektriciteit een flexibele aansluitingsovereenkomst aan de netgebruiker, de gebruiker aangesloten op het plaatselijk vervoernet van elektriciteit of aanvrager van een aansluiting op het net aan.
Een flexibele aansluitingsovereenkomst moet door de elektriciteitsdistributienetbeheerder en de beheerder van het plaatselijk vervoernet van elektriciteit niet aangeboden worden als die netbeheerders afdoende gemotiveerd, op basis van transparante, objectieve, niet-discriminerende en cijfermatige criteria, aantonen dat een aansluiting binnen een congestiegebied niet economisch efficiënt is. De Vlaamse Nutsregulator bepaalt voor die gemotiveerde weigeringsbeslissing nadere regels in de toepasselijke technische reglementen.
In geval van een weigering van de aansluitingsaanvraag delen de elektriciteitsdistributienetbeheerder en de beheerder van het plaatselijk vervoernet van elektriciteit hun gemotiveerde weigeringsbeslissing, vermeld in het eerste lid, onmiddellijk en integraal mee aan de netgebruiker, de gebruiker aangesloten op het plaatselijk vervoernet van elektriciteit of de aanvrager van de aansluiting op het net, met daarbij een uitdrukkelijke verwijzing naar de Vlaamse Nutsregulator als beroepsinstantie bij een geweigerde aansluiting. De netgebruiker, de gebruiker aangesloten op het plaatselijk vervoernet van elektriciteit of de aanvrager van de aansluiting op het net, dienen een beroep in bij de Vlaamse Nutsregulator binnen twee maanden na de kennisgeving van de weigering. Daarna beslist de Vlaamse Nutsregulator binnen een redelijke termijn over de gegrondheid van het beroep.
```

### flemish-energy-decree-2009 p-a6b9417b13c6cae4db403344 (context by lk-506486a8-3757-4e2d-a33a-309684af5a0e)

```text
§1. In netgebieden op het elektriciteitsdistributienet en het plaatselijk vervoernet van elektriciteit waar de Vlaamse Nutsregulator van mening is dat de netinvestering niet de meest efficiënte oplossing is, kunnen de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit een permanente flexibele aansluitingsovereenkomst aanbieden. Die permanente flexibele aansluitingsovereenkomsten zijn ook mogelijk voor elektriciteitsopslagfaciliteiten. De Vlaamse Nutsregulator legt de voorwaarden en procedures voor de toepassing van een permanente flexibele aansluitingsovereenkomst vast in de toepasselijke technische reglementen.
Als een permanente flexibele aansluitingsovereenkomst is toegekend, volgens de voorwaarden en de procedure die de Vlaamse Nutsregulator heeft vastgelegd, evalueren de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit tussentijds of een permanente flexibele aansluitingsovereenkomst de meeste efficiënte oplossing is. De Vlaamse Nutsregulator kan nadere regels bepalen voor deze evaluatie in de toepasselijke technische reglementen.
```

### flemish-energy-decree-2009 p-c90751201ba1784f477f062a (context by lk-5f3be377-5d1e-4ac7-8b09-02491adcdbef, lk-f41ed761-a236-4da5-8acb-6e9ccdd69c52)

```text
Tegen de beslissingen die de Vlaamse Nutsregulator met toepassing van titel IV, hoofdstuk I, afdeling XII, heeft genomen, en die op de dag van de inwerkingtreding van dit artikel niet definitief waren, loopt een nieuwe beroepstermijn van 30 dagen vanaf diezelfde dag.
```

### flemish-energy-decree-2009 p-1d7d8c58635f0bc99009c218 (cited by lk-5f3be377-5d1e-4ac7-8b09-02491adcdbef)

```text
In afwijking van artikel 14.1.1 wordt het geheel van afnamepunten waarvoor bij de Vlaamse Nutsregulator op 1 januari 2018 al een aanvraag tot goedkeuring als een gesloten distributienet lopende is, behandeld conform artikel 14.1.1, § 2, tweede lid, op voorwaarde dat tegen uiterlijk 1 januari 2021 over deze aanvraag een gunstige beslissing valt.
In afwijking van artikel 14.1.1 wordt het geheel van afnamepunten waarvoor bij de daartoe bevoegde federale overheidsdienst op 1 januari 2018 al een aanvraag tot goedkeuring als een gesloten industrieel net, vermeld in artikel 2, 41°, van de federale Elektriciteitswet, lopende is, behandeld conform artikel 14.1.1, § 2, tweede lid, op voorwaarde dat tegen uiterlijk 1 januari 2021 over deze aanvraag een gunstige beslissing valt.
Indien de afnamepunten, vermeld in het eerste en tweede lid, op 1 januari 2021 echter geen deel uitmaken van een goedgekeurd gesloten distributienet of een goedgekeurd gesloten industrieel net, dan worden zij alsnog voor de periode vanaf 1 januari 2018 tot en met 31 december 2020 belast conform artikel 14.1.1, § 2, eerste lid, en dit aan het tarief, vermeld in artikel 14.1.2, die voor de desbetreffende maandelijkse periodes van toepassing was. In afwijking van artikel 14.2.2 zorgt de Vlaamse Belastingdienst in dat geval tegen uiterlijk 1 juli 2021 voor een bijkomende aanslag. De Vlaamse Regering kan nadere regels vastleggen voor de gegevensoverdracht van de toegangshouders en de netbeheerders aan de Vlaamse Belastingdienst voor de correcte toepassing van dit artikel.
```

### flemish-energy-decree-2009 p-49041fa4362dc9863743682a (context by lk-5f3be377-5d1e-4ac7-8b09-02491adcdbef, lk-8b996ccc-beec-4096-bd5a-190ece17136b)

```text
De leveranciers die actief zijn in het Vlaamse Gewest en die op de dag van inwerkingtreding van artikel 4.3.1, § 1, eerste lid, van dit decreet, zoals gewijzigd bij het decreet van 26 april 2019 tot wijziging van het Energiedecreet van 8 mei 2009, wat betreft de uitrol van digitale meters en tot wijziging van artikel 7.1.1, 7.1.2 en 7.1.5 van hetzelfde decreet, nog geen leveringsvergunning van de Vlaamse Nutsregulator zouden hebben, krijgen bij wijze van overgangsregeling zes maanden de tijd vanaf de dag van inwerkingtreding van voormeld artikel om een leveringsvergunning van de Vlaamse Nutsregulator te verkrijgen.
```

### flemish-energy-decree-2009 p-9276d9edee8b9a338815cd19 (cited by lk-798e173e-0188-424b-92cf-4baad670c0d3, lk-bbaade29-50db-4c2b-94d3-672a1ff52624)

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

### flemish-energy-decree-2009 p-7d1964f3f18952dc3ff0159f (cited by lk-798e173e-0188-424b-92cf-4baad670c0d3, lk-bbaade29-50db-4c2b-94d3-672a1ff52624)

```text
Voor projecten die op 20 maart 2020 over een geldige startdatum beschikken en waarvan die startdatum in 2020 of 2021 vervalt, wordt de geldigheidsduur van de startdatum die van toepassing is op het project, geschorst voor de periode van 20 maart 2020 tot en met 17 juli 2020. De Vlaamse Regering kan de periode van die schorsing driemaal met een maand verlengen.
In afwijking van het eerste lid kan de Vlaamse Regering, op aanvraag van de projectontwikkelaar, voor projecten die op 20 maart 2020 over een geldige startdatum beschikken en waarvan die startdatum vanaf 1 januari 2022 vervalt, de geldigheidsduur van de startdatum die op het project van toepassing is, schorsen voor de periode van 20 maart 2020 tot en met 17 juli 2020, op voorwaarde dat de projectontwikkelaar kan aantonen dat het project niet binnen die geldigheidsduur kan worden verwezenlijkt wegens een overmachtsituatie die te wijten is aan COVID-19.
Als de Vlaamse Regering beslist om de schorsing van de geldigheidsduur van de startdatum, overeenkomstig het eerste lid, tweede zin, te verlengen, dan wordt de schorsing, toegekend overeenkomstig het tweede lid, met dezelfde termijn verlengd.
```

### flemish-energy-decree-2009 p-b0d8a27097b5c488699aacb5 (context by lk-798e173e-0188-424b-92cf-4baad670c0d3)

```text
§ 1. Als de verwarming, de koeling of de warmwatervoorziening van een gebouw geleverd wordt door een warmte- of koudenet of door een centrale bron die verschillende gebouwen bedient, wordt een warmtemeter of een warmwatermeter geïnstalleerd bij de warmtewisselaar of het leveringspunt. De Vlaamse Regering kan de voorwaarden en de nadere regels bepalen voor de verwarming, de koeling of de warmwatervoorziening van een gebouw door een warmte- of koudenet of door een centrale bron die verschillende gebouwen bedient.
```

### flemish-energy-decree-2009 p-1d65ecf8b3f572f488af298b (cited by lk-7b53487b-bb67-4a2b-9a8b-4c82a3af4ef2, lk-8b996ccc-beec-4096-bd5a-190ece17136b)

```text
De werkmaatschappij past tegen uiterlijk 1 april 2019 de statuten en de samenstelling van haar raad van bestuur aan de voorwaarden, vermeld in artikel 4.1.5/1, aan. Als de werkmaatschappij de statuten of de samenstelling van de raad van bestuur niet aanpast, dan kan de Vlaamse Nutsregulator de toestemming, vermeld in artikel 4.1.5, eerste lid, intrekken.
```

### flemish-energy-decree-2009 p-19a95751910eb38ac8ff654e (cited by lk-7b53487b-bb67-4a2b-9a8b-4c82a3af4ef2, lk-8b996ccc-beec-4096-bd5a-190ece17136b)

```text
§1. In afwijking van artikel 4.1.1, eerste lid, hebben de distributienetbeheerders tot 1 september 2023 de tijd om te voldoen aan de voorwaarden, vermeld in artikel 4.1.1, eerste lid. De distributienetbeheerders bezorgen de Vlaamse Nutsregulator uiterlijk op 1 september 2023 het bewijs dat ze voldoen aan de voorwaarden, vermeld in artikel 4.1.1, eerste lid.
In afwijking van het eerste lid heeft een distributienetbeheerder tot 1 januari 2025 de tijd om te voldoen aan de voorwaarden, vermeld in artikel 4.1.1, eerste lid, op voorwaarde dat hij voor 1 september 2023 aan de Vlaamse Nutsregulator het bewijs bezorgt dat het bevoegde orgaan de onomkeerbare beslissing heeft genomen om alle nodige rechtshandelingen te stellen die resulteren in de naleving van die voor- waarden.
De Vlaamse Nutsregulator doet conform de procedure die de Vlaamse Regering volgens artikel 4.1.4 heeft vastgesteld, waar dat nodig is, een nieuwe aanwijzing als distributienetbeheerder of wijzigt de bestaande aanwijzing als distributienetbeheerder.
```

### flemish-energy-decree-2009 p-5a52e8c4d6ad2b4ab8bb5a16 (context by lk-7b53487b-bb67-4a2b-9a8b-4c82a3af4ef2)

```text
§2. In afwijking van artikel 4.1.1, eerste lid, hebben de distributienetbeheerders tot wier werkingsgebied gemeenten behoren die worden samengevoegd tot een nieuwe gemeente als bedoeld in deel 2, titel 8, van het decreet van 22 december 2017 over het lokaal bestuur maar die voorafgaand aan de samenvoeging tot verschillende distributienetbeheerders behoorden tot 1 januari van het tweede jaar volgende op de inwerkingtreding van die samenvoeging de tijd om opnieuw te voldoen aan de voorwaarden, vermeld in artikel 4.1.1, eerste lid, waarbij onderling gebieden kunnen worden uitgewisseld.
De Vlaamse Nutsregulator doet conform de procedure die de Vlaamse Regering volgens artikel 4.1.4 heeft vastgesteld, waar dat nodig is, een nieuwe aanwijzing als distributienetbeheerder of wijzigt de bestaande aanwijzing als distributienetbeheerder.
```

### flemish-energy-decree-2009 p-08bcfbd3f1830073f55abce8 (context by lk-bbaade29-50db-4c2b-94d3-672a1ff52624)

```text
Artikel 4.1.8, § 2, is niet van toepassing op de productie van thermische energie in projecten die op datum 1 januari 2018 al in aanbouw of operationeel zijn, of waarvoor op die datum de nodige vergunningen werden verkregen.
```

### flemish-energy-decree-2009 p-2e89882f12a1f4b0863ba611 (cited by lk-bd252b4e-6cc3-48cf-a82d-d3a468f23d28)

```text
§3. De link tussen de geplande netinvesteringen en het sluiten van een flexibele aansluitingsovereenkomst volgt ten minste uit de investeringsplannen die worden opgemaakt door de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit. Daarnaast rapporteren de netbeheerders tussentijds en ten minste jaarlijks over de geplande investeringen op hun website en via de rapportering aan de Vlaamse Nutsregulator conform artikel 4.1.17/13. Die geplande investeringen worden opgenomen in de eerstvolgende investeringsplannen die door de netbeheerders worden opgemaakt. De elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit stemmen op regelmatige basis met de transmissienetbeheerder af over de netinvesteringen die plaatsvinden op het transmissienet, in het kader van het vaststellen van de link tussen netinvesteringen en flexibele aansluitingsovereenkomsten. De Vlaamse Nutsregulator kan nadere regels bepalen voor de rapportering over de geplande investeringen.
Als er bij het sluiten van de flexibele aansluitingsovereenkomst al een concrete uitvoeringstermijn van de netinvesteringen om de nodige netcapaciteit beschikbaar te maken, bekend is, dan is de ingeschatte looptijd van de flexibele aansluitingsovereenkomst gelijk aan deze concrete uitvoeringstermijn maar nooit groter dan de standaard uitvoeringstermijn.
Als er bij het sluiten van de flexibele aansluitingsovereenkomst nog geen concrete uitvoeringstermijn van de netinvesteringen om de nodige netcapaciteit beschikbaar te maken, bekend is, dan wordt de ingeschatte looptijd van de flexibele aansluitingsovereenkomst tijdelijk gelijkgesteld aan een standaard uitvoeringstermijn. Op het moment dat een concrete uitvoeringstermijn van de netinvesteringen om de nodige netcapaciteit beschikbaar te maken, bekend is, wordt de standaard uitvoeringstermijn door de elektriciteitsdistributienetbeheerders of de beheerder van het plaatselijk vervoernet van elektriciteit omgezet in een concrete uitvoeringstermijn. De ingeschatte looptijd van de flexibele aansluitingsovereenkomst wordt in dat geval enkel nog bijgesteld, als de later bepaalde concrete uitvoeringstermijn korter is dan de eerder vastgelegde standaard uitvoeringstermijn. De bijgestelde ingeschatte looptijd wordt dan gelijkgesteld aan deze concrete uitvoeringstermijn.
De Vlaamse Nutsregulator bepaalt de standaard uitvoeringstermijnen, vermeld in het derde lid, rekening houdend met het type net waarop de netinvestering moet gebeuren, en de bijkomende regels daarvoor in de toepasselijke technische reglementen. Bij het bepalen van de standaard uitvoeringstermijnen consulteert de Vlaamse Nutsregulator de elektriciteitsdistributienetbeheerders, de beheerder van het plaatselijk vervoernet van elektriciteit en de transmissienetbeheerder.
```

### flemish-energy-decree-2009 p-1f2f64011f6ba4fb17a2a2a1 (context by lk-bd252b4e-6cc3-48cf-a82d-d3a468f23d28)

```text
§4. De flexibele aansluitingsovereenkomst kan worden aangeboden aan netgebruikers of gebruikers aangesloten op het plaatselijk vervoernet van elektriciteit die de volgende installaties uitbaten:
1° productie-installaties met telecontrole of productie-installaties die conform verordening 2016/631/EU als type B of hoger worden geclassificeerd;
2° elektriciteitsopslagfaciliteiten met telecontrole of elektriciteitsopslagfaciliteiten die conform verordening 2016/631/EU als type B of hoger worden geclassificeerd, exploiteren;
3° verbruiksinstallaties met telecontrole.
De Vlaamse Nutsregulator kan hierover de nadere regels bepalen in de toepasselijke technische reglementen.
```

### flemish-energy-decree-2009 p-07fa902181525814c8368ecc (context by lk-cb95beb0-e74b-4917-bfb7-d8d53a418926)

```text
Een netbeheerder en zijn werkmaatschappij ondernemen geen activiteiten inzake het aanbieden van commerciële energiediensten of het optreden als aggregator, deelnemer aan flexibiliteit of dienstverlener van flexibiliteit.
Niettegenstaande het eerste lid kan de netbeheerder of zijn werkmaatschappij tot uiterlijk 31 december 2024 diensten aanbieden aan aandeelhouders/vennoten of op grond van een openbaredienstverplichting die door dit decreet en zijn uitvoeringsbesluiten worden opgelegd, of die voortvloeien uit de gunning van overheidsopdrachten, uitgeschreven door een andere aanbestedende overheid dan de overheden die aandeelhouder/vennoot zijn en voor zover die gunning betrekking heeft op energiediensten die rechtstreeks ten gunste komen van die aandeelhouders/vennoten. De netbeheerder of zijn werkmaatschappij kan de uitvoering van de voormelde diensten die uiterlijk op 31 december 2024 al zijn opgestart, voortzetten tot uiterlijk 31 december 2027.
```

### flemish-energy-decree-2009 p-9cf7c27407ac959b449ec1cb (cited by lk-cb95beb0-e74b-4917-bfb7-d8d53a418926)

```text
Met behoud van de toepassing van artikel 4.1.8/1, tweede lid, en bij gebrek aan een beslissing van de Vlaamse Regering als vermeld in artikel 4.1.8/6, derde lid, kunnen de distributienetbeheerders en hun werkmaatschappij in afwijking van artikel 4.1.8/6, tweede en derde lid, nog andere activiteiten dan die, vermeld in artikel 4.1.8/6, eerste lid, verrichten tot en met 31 december 2024, op voorwaarde dat die activiteiten op het moment van de inwerkingtreding van deze bepaling al effectief worden uitgevoerd.
```

### flemish-energy-decree-2009 p-dff95e214e92422782bc4f16 (context by lk-cb95beb0-e74b-4917-bfb7-d8d53a418926)

```text
De distributienetbeheerder is aan de netgebruiker die, conform artikel 4.1.22/2, eerste lid, 7°, om de plaatsing van een digitale meter heeft verzocht, een vergoeding verschuldigd van 100 euro bij overschrijding van de termijn, vastgesteld door de Vlaamse Regering, conform artikel 4.1.22/2, vierde lid, voor het plaatsen van de digitale meter.
```

### flemish-energy-decree-2009 p-dcdfad86575b93c9e208b628 (context by lk-f41ed761-a236-4da5-8acb-6e9ccdd69c52)

```text
Elke beheerder van een elektriciteitslijn, aardgasleiding of net voor distributie van elektriciteit of aardgas dat niet wordt uitgebaat door een door de Vlaamse Nutsregulator aangewezen distributienetbeheerder en dat geen op 1 juli 2011 bestaande directe lijn of directe leiding is, moet zich conformeren aan de bepalingen van dit decreet door, naargelang het geval :
1° het voldoen aan de bepalingen van artikelen 4.7.2 en 4.7.3, als het net een toegelaten privédistributienet betreft, als vermeld in artikel 4.7.1, § 2;
2° de overdracht van het beheer van het distributienet aan de distributienetbeheerder, als het net een niet-toegelaten privédistributienet betreft, binnen redelijke termijn zodra een achterliggende netgebruiker of een leverancier op vraag van en voor rekening van een achterliggende afnemer, zijn rechten wil uitoefenen;
3° het melden als gesloten distributienet overeenkomstig artikel 15.3.5/1 en het voldoen aan de bepalingen van artikelen 4.6.2 tot en met 4.6.9, waarbij de artikelen 4.6.3, 8° tot en met 12°, 4.6.8 en 4.6.9 slechts van toepassing zijn binnen redelijke termijn zodra een achterliggende netgebruiker of een leverancier op vraag van en voor rekening van een achterliggende afnemer zijn rechten wil uitoefenen.
```

### flemish-energy-decree-2009 p-3a4205b9c286a75fcfcc540a (cited by lk-f41ed761-a236-4da5-8acb-6e9ccdd69c52)

```text
Afnemers waarvan de gratis hoeveelheid elektriciteit nog niet werd toegekend voor het leveringsjaar 2015 en de afnemers waarvan de gratis hoeveelheid elektriciteit niet correct is toegekend op hun afrekeningsfactuur hebben nog steeds recht op de toekenning van de gratis hoeveelheid elektriciteit. Dit recht houdt op te bestaan indien de afnemer niet binnen een termijn van twee jaar na de afrekeningsfactuur waarop de gratis hoeveelheid elektriciteit normaal gezien moest toegekend worden, aan zijn leverancier kenbaar heeft gemaakt dat de toegekende gratis hoeveelheid elektriciteit op deze afrekeningsfactuur niet correct of niet toegekend is. In afwijking van artikel 6.1.1, tweede lid, zijn de kosten voor de levering van deze gratis elektriciteit ten laste van alle afnemers.
De Vlaamse Nutsregulator ziet toe op de correcte naleving van deze overgangsbepaling.
```

