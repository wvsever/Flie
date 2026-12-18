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
  "seconds": 12.6,
  "detail": "run by the remote factory executor at 6ec97da7694056dd28a1ae96dbdefae960e4ce58"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.5,
  "detail": "run by the remote factory executor at 6ec97da7694056dd28a1ae96dbdefae960e4ce58"
 }
]
```

## lk-1ce016eb-f9e2-4c6a-9f4b-5fa353ca4d1f

- inputSha256: `2202a82a4729dfb9aa7c90c3855c7f96dbb9ad65025b3c64c6c149da127bc0eb`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-33aa0f1a8e0abe7401267136 (context), flemish-energy-decree-2009/p-e369fce7f9dc173e60a4808b (cited), flemish-energy-decree-2009/p-14c6e3d9ff649aeca3c50e1b (cited), flemish-energy-decree-2009/p-e8e8ad12db72c133fe4a08f4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1ce016eb-f9e2-4c6a-9f4b-5fa353ca4d1f","kind":"reference","title":"Energy regulatory sandbox enabling power and limits","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e369fce7f9dc173e60a4808b","versionId":"1507436","versionStart":"2025-01-01","quote":"§ 1. De Vlaamse Regering kan regelluwe zones vaststellen waarbinnen in afwijking van de door of krachtens titel IV, IV/1, VII, IX, XI, vastgestelde bepalingen binnen een bepaald kader en binnen een beperkt geografisch afgebakend gebied tijdelijk kan worden geëxperimenteerd met een andere toepassing dan de door of krachtens die bepalingen vastgelegde regels. Indien het een afwijking betreft van de door of krachtens titel IV vastgestelde bepalingen, dan wint de Vlaamse Regering hierbij het advies in van de Vlaamse Nutsregulator."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e369fce7f9dc173e60a4808b","versionId":"1507436","versionStart":"2025-01-01","quote":"De Vlaamse Regering kan categorieën van regelluwe zones bepalen. De Vlaamse Regering stelt de voorwaarden vast waaronder dan binnen een dergelijke regelluwe zone voor een bepaald doel wordt opgetreden en bepaalt van welke bepalingen mag worden afgeweken. De Vlaamse Regering kan voor de toepassing in die zones echter geen bepalingen aannemen of afwijkingen toestaan die strijdig zijn met artikel 4.1.7 tot en met artikel 4.1.8/1, of met de verplichtingen van Europese richtlijnen, verordeningen en besluiten."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-14c6e3d9ff649aeca3c50e1b","versionId":"1507436","versionStart":"2025-01-01","quote":"§ 2. De Vlaamse Regering legt de voorwaarden vast waaraan een project moet voldoen om in aanmerking te komen voor de erkenning als regelluwe zone. De Vlaamse Regering legt de procedure en de voorwaarden voor de aanvraag en voor de erkenning als regelluwe zone vast."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-14c6e3d9ff649aeca3c50e1b","versionId":"1507436","versionStart":"2025-01-01","quote":"De Vlaamse Regering legt de voorwaarden voor de schorsing of intrekking van de erkenning als regelluwe zone vast."}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"May establish geographically limited temporary experimental regulatory zones with defined purpose, conditions and specified derogations; determine recognition, suspension and withdrawal conditions and procedures.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Experiment under specified titles; regulator advice for title IV derogations.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"No derogation conflicting with articles 4.1.7 through 4.1.8/1 or obligations of EU directives, regulations and decisions.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 14/1.1.1. No automatic exemption for innovative construction or energy projects; verify zone recognition and conditions.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-1d5040a0-75a7-45dc-8baf-03506da2fc2a

- inputSha256: `f39ea33e75408665f64b529378010e8ad4e50d506e94c246e6d304ecc6d60412`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-eb41dd5864ea7b2e697f7ce5 (context), flemish-energy-decree-2009/p-1ce77bc5216ff563c042c3d2 (cited), flemish-energy-decree-2009/p-70668accfc93f68ba212726a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1d5040a0-75a7-45dc-8baf-03506da2fc2a","kind":"financial","title":"Flexible connection modulation compensation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-1ce77bc5216ff563c042c3d2","versionId":"1538213","versionStart":"2026-02-01","quote":"§1. De netgebruikers en de gebruikers aangesloten op het plaatselijk vervoernet van elektriciteit met wie een flexibele aansluitingsovereenkomst is gesloten, ontvangen een kostenreflectieve en transparante compensatie voor de gemoduleerde volumes in de volgende gevallen, vermeld in het contract van de flexibele aansluitingsovereenkomst:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-1ce77bc5216ff563c042c3d2","versionId":"1538213","versionStart":"2026-02-01","quote":"1° de ingeschatte looptijd van de flexibele aansluitingsovereenkomst is overschreden;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-1ce77bc5216ff563c042c3d2","versionId":"1538213","versionStart":"2026-02-01","quote":"2° de modulatievolumes per relevante periode en de eventueel van toepassing zijnde relevante tijdsblokken, die vastgelegd zijn in de flexibele aansluitingsovereenkomst, zijn overschreden;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-1ce77bc5216ff563c042c3d2","versionId":"1538213","versionStart":"2026-02-01","quote":"3° bij afname bij verbruiksinstallaties met telecontrole wanneer het flexibel vermogen en de eventueel van toepassing zijnde relevante tijdsblokken, die vastgelegd zijn in de flexibele aansluitingsovereenkomst, zijn overschreden."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-1ce77bc5216ff563c042c3d2","versionId":"1538213","versionStart":"2026-02-01","quote":"In afwijking van het eerste lid, punt 1°, ontvangen netgebruikers en de gebruikers aangesloten op het plaatselijk vervoernet van elektriciteit geen compensatie, als de overschrijding van de ingeschatte looptijd de verantwoordelijkheid is van de netgebruikers en de gebruikers aangesloten op het plaatselijk vervoernet van elektriciteit. De Vlaamse Nutsregulator kan de nadere regels bepalen waarbij de overschrijding van de ingeschatte looptijd de verantwoordelijkheid is van de netgebruikers en de gebruikers aangesloten op het plaatselijk vervoernet van elektriciteit in de toepasselijke technische reglementen."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-1ce77bc5216ff563c042c3d2","versionId":"1538213","versionStart":"2026-02-01","quote":"De elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit, respectievelijk van het distributienet of het plaatselijk vervoernet van elektriciteit waarop de aansluiting zich bevindt en de flexibele aansluitingsovereenkomst wordt afgesloten, vergoedt de modulaties ten gevolge van de toepassing van een flexibele aansluitingsovereenkomst, conform het overleg en de samenwerking, vermeld in artikel 4.1.6, §1, 19°."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-1ce77bc5216ff563c042c3d2","versionId":"1538213","versionStart":"2026-02-01","quote":"De Vlaamse Nutsregulator bepaalt de berekeningswijzen voor die compensatie voor modulaties, vermeld in het eerste lid, bij flexibele aansluitingsovereenkomsten."}],"actor":{"text":"Electricity distribution or local electricity transport network operator","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Provide cost-reflective transparent compensation for modulated volumes to eligible flexible-connection users when contract-estimated term, specified volume limits or specified remote-controlled consumption flexible capacity limits are exceeded.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Flexible connection agreement; relevant contract thresholds exceeded.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"exceptions":[{"text":"No compensation for estimated-term overrun if attributable to network user.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"limitations":["Article 4.1.17/14 §1. Verify contract, technical regulations and regulator-defined compensation calculation; no universal tariff inferred.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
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

## lk-506486a8-3757-4e2d-a33a-309684af5a0e

- inputSha256: `b481a48e4892a3baf19f5db25f6b0f75d04509ce7ccef6d6bfd447e04ff83760`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-70668accfc93f68ba212726a (context), flemish-energy-decree-2009/p-5a93c19e2a925878ee5db97d (cited), flemish-energy-decree-2009/p-a6b9417b13c6cae4db403344 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-506486a8-3757-4e2d-a33a-309684af5a0e","kind":"obligation","title":"Flexible connection offer under congestion-related refusal","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-5a93c19e2a925878ee5db97d","versionId":"1538214","versionStart":"2026-02-01","quote":"Wanneer uit de netstudies naar aanleiding van een aansluitingsaanvraag of aanvraag voor de verhoging van de capaciteit van een bestaande aansluiting zou blijken dat de aanvraag zich bevindt binnen een congestiegebied en de elektriciteitsdistributienetbeheerder of beheerder van het plaatselijk vervoernet van elektriciteit daarbij voornemens is om de aansluitingsaanvraag te weigeren, bieden de elektriciteitsdistributienetbeheerders of de beheerder van het plaatselijk vervoernet van elektriciteit een flexibele aansluitingsovereenkomst aan de netgebruiker, de gebruiker aangesloten op het plaatselijk vervoernet van elektriciteit of aanvrager van een aansluiting op het net aan."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-5a93c19e2a925878ee5db97d","versionId":"1538214","versionStart":"2026-02-01","quote":"Een flexibele aansluitingsovereenkomst moet door de elektriciteitsdistributienetbeheerder en de beheerder van het plaatselijk vervoernet van elektriciteit niet aangeboden worden als die netbeheerders afdoende gemotiveerd, op basis van transparante, objectieve, niet-discriminerende en cijfermatige criteria, aantonen dat een aansluiting binnen een congestiegebied niet economisch efficiënt is."}],"actor":{"text":"Electricity distribution or local electricity transmission network operator","evidenceIds":["e1","e2"]},"action":{"text":"Offer a flexible connection agreement when the statutory congestion-related refusal circumstances are met.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Network study for a new connection or increased capacity identifies a congestion area; operator intends to reject the request.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Adequately reasoned demonstration using transparent, objective, nondiscriminatory and numerical criteria that connection is not economically efficient.","evidenceIds":["e1","e2"]}],"limitations":["Article 4.1.17/15: verify implementing technical rules and appeal rights; does not guarantee a connection.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-93c0fb26-a348-4bd0-8dcb-26af2cac4681

- inputSha256: `ef14e7359ce2ad3977789729dd3b1c4d5f59ae9abb66ca47dbd7e9bd72a7c06d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-71790c4164a455d6318b777b (context), flemish-energy-decree-2009/p-4d75801e13e1667bd954725a (cited), flemish-energy-decree-2009/p-0762a7d99d7c7b4f4bcbe22c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-93c0fb26-a348-4bd0-8dcb-26af2cac4681","kind":"financial","title":"Energy specialist and reporter fees","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-4d75801e13e1667bd954725a","versionId":"1410207","versionStart":"2011-12-15","quote":"De retributie is hoofdelijk verschuldigd door de verslaggever of de energiedeskundige. De retributie moet binnen de door de Vlaamse Regering bepaalde termijn worden betaald aan de door de Vlaamse Regering aangewezen ontvangers."}],"actor":{"text":"EPB reporter or energy expert","evidenceIds":["e1"]},"action":{"text":"Pay the fee to the recipient designated by the Flemish Government.","evidenceIds":["e1"]},"timing":[{"text":"Within the period determined by the Flemish Government.","evidenceIds":["e1"]}],"limitations":["Article 11.3.1 §3: §§1–2 concern examinations or training and delegated fee rules; verify when fees actually apply.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-9972e52d-3d6c-4c75-9e44-4c104986450e

- inputSha256: `ad04bd56961a7f89391b604e250754a3c9d7fdd322cb7963850112bcfd939a97`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-11c1666eff56d1bbe1a20e1a (context), flemish-energy-decree-2009/p-ece2138c7fba1978dc5c6c4a (cited), flemish-energy-decree-2009/p-83fd66b81172fddba6f832a4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9972e52d-3d6c-4c75-9e44-4c104986450e","kind":"reference","title":"Delegated technical conditions for EV charging installations","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ece2138c7fba1978dc5c6c4a","versionId":"1409363","versionStart":"2020-12-05","quote":"§ 4. De Vlaamse Regering kan de voorwaarden bepalen waaraan de onderdelen van de elektrische installatie, zoals de oplaadpunten, leidingen, goten, aansluiting en hoofdschakelen verdeelbord, moeten voldoen."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"May determine conditions for electrical installation components, including charging points, conduits, cable trays, connection and switchboards.","evidenceIds":["e1"]},"limitations":["Article 11/1.1.1 §4. Delegation only; verify implementing regulations and electrical installation requirements.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-b2e1f7af-e92b-4290-9cac-ddca7e07993f

- inputSha256: `1a844401deabc136d69dd980fb6b22deceb37fcd720f86bdc1d4d73fa13989d9`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-676f6c7ad2801aa2cc389340 (context), flemish-energy-decree-2009/p-73c4159b553688da0b29791b (cited), flemish-energy-decree-2009/p-e3eaad15925407f74be605a1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b2e1f7af-e92b-4290-9cac-ddca7e07993f","kind":"obligation","title":"Flemish private distribution network public-domain crossing consent","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"Een privédistributienet kan een openbare weg, waterloop, treinspoor of ander openbaar domein alleen kruisen als hiertoe toestemming van de distributienetbeheerder verkregen is."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"De netbeheerder beslist over de toestemming binnen een termijn van zestig dagen na ontvangst van de aanvraag."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"dan deelt de netbeheerder aan de aanvrager mee dat de termijn van zestig dagen verlengd wordt tot een termijn van negentig dagen. De verlengingsbeslissing vermeldt de reden of de redenen voor het uitstel."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"De procedure kan door de beheerder van het privédistributienet pas worden aangevat als de toelating van de distributienetbeheerder, vermeld in het tweede lid, verworven is."}],"actor":{"text":"Proposed private distribution network operator and distribution network operator.","evidenceIds":["e1"]},"action":{"text":"Article 4.7.1(2) permits crossings of public roads, waterways, railway tracks or other public domain only with distribution network operator consent. Decision is due within sixty days of receipt, with reasoned extension to ninety days in the specified circumstances. Public-domain or municipal-road crossing procedures under articles 4.1.27 and 4.1.28 follow only after that consent.","evidenceIds":["e1","e2","e3","e4","e5"]},"timing":[{"text":"Decision within sixty days of receipt; specified reasoned extension to ninety days.","evidenceIds":["e2","e3"]}],"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026, as indexed. Verify authentic, current version and special implementing provisions.","Network operator permission is not itself a road-opening, environmental or other public-domain permit. Verify referenced procedures and applicable network classification.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-bd252b4e-6cc3-48cf-a82d-d3a468f23d28

- inputSha256: `ebff2579fe37c677447ae0818f4d46395b59407f3e4b3ae61e80ad2466891f8d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-6e8b0adc581b7ccf1a223719 (context), flemish-energy-decree-2009/p-2e89882f12a1f4b0863ba611 (cited), flemish-energy-decree-2009/p-1f2f64011f6ba4fb17a2a2a1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bd252b4e-6cc3-48cf-a82d-d3a468f23d28","kind":"obligation","title":"Flexible connection investment reporting and estimated term","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-2e89882f12a1f4b0863ba611","versionId":"1538208","versionStart":"2026-02-01","quote":"§3. De link tussen de geplande netinvesteringen en het sluiten van een flexibele aansluitingsovereenkomst volgt ten minste uit de investeringsplannen die worden opgemaakt door de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit. Daarnaast rapporteren de netbeheerders tussentijds en ten minste jaarlijks over de geplande investeringen op hun website en via de rapportering aan de Vlaamse Nutsregulator conform artikel 4.1.17/13. Die geplande investeringen worden opgenomen in de eerstvolgende investeringsplannen die door de netbeheerders worden opgemaakt. De elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit stemmen op regelmatige basis met de transmissienetbeheerder af over de netinvesteringen die plaatsvinden op het transmissienet, in het kader van het vaststellen van de link tussen netinvesteringen en flexibele aansluitingsovereenkomsten. De Vlaamse Nutsregulator kan nadere regels bepalen voor de rapportering over de geplande investeringen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-2e89882f12a1f4b0863ba611","versionId":"1538208","versionStart":"2026-02-01","quote":"Als er bij het sluiten van de flexibele aansluitingsovereenkomst al een concrete uitvoeringstermijn van de netinvesteringen om de nodige netcapaciteit beschikbaar te maken, bekend is, dan is de ingeschatte looptijd van de flexibele aansluitingsovereenkomst gelijk aan deze concrete uitvoeringstermijn maar nooit groter dan de standaard uitvoeringstermijn."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-2e89882f12a1f4b0863ba611","versionId":"1538208","versionStart":"2026-02-01","quote":"Als er bij het sluiten van de flexibele aansluitingsovereenkomst nog geen concrete uitvoeringstermijn van de netinvesteringen om de nodige netcapaciteit beschikbaar te maken, bekend is, dan wordt de ingeschatte looptijd van de flexibele aansluitingsovereenkomst tijdelijk gelijkgesteld aan een standaard uitvoeringstermijn. Op het moment dat een concrete uitvoeringstermijn van de netinvesteringen om de nodige netcapaciteit beschikbaar te maken, bekend is, wordt de standaard uitvoeringstermijn door de elektriciteitsdistributienetbeheerders of de beheerder van het plaatselijk vervoernet van elektriciteit omgezet in een concrete uitvoeringstermijn. De ingeschatte looptijd van de flexibele aansluitingsovereenkomst wordt in dat geval enkel nog bijgesteld, als de later bepaalde concrete uitvoeringstermijn korter is dan de eerder vastgelegde standaard uitvoeringstermijn. De bijgestelde ingeschatte looptijd wordt dan gelijkgesteld aan deze concrete uitvoeringstermijn."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-2e89882f12a1f4b0863ba611","versionId":"1538208","versionStart":"2026-02-01","quote":"De Vlaamse Nutsregulator bepaalt de standaard uitvoeringstermijnen, vermeld in het derde lid, rekening houdend met het type net waarop de netinvestering moet gebeuren, en de bijkomende regels daarvoor in de toepasselijke technische reglementen. Bij het bepalen van de standaard uitvoeringstermijnen consulteert de Vlaamse Nutsregulator de elektriciteitsdistributienetbeheerders, de beheerder van het plaatselijk vervoernet van elektriciteit en de transmissienetbeheerder."}],"actor":{"text":"Electricity distribution or local electricity transport network operator and Flemish Utilities Regulator","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Link flexible connections to planned investments; report and coordinate investments; set estimated contract duration to concrete execution period not exceeding standard period, or standard period when concrete period unknown; revise estimated duration only if later concrete period shorter.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Interim and at least annual investment reporting; include investments in next plans.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 4.1.17/9.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-e79327c9-8c70-4fe5-b5a3-4f1d4a3db3fd

- inputSha256: `1c557e85990f35652eb6a18074247dd288e4db5436572983d0f2cd38ad0ccdac`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-f760941ee08764781a375518 (context), flemish-energy-decree-2009/p-6744c877c597dc6bc96f64bd (cited), flemish-energy-decree-2009/p-b0446014140a71b8450e00f3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e79327c9-8c70-4fe5-b5a3-4f1d4a3db3fd","kind":"reference","title":"Delegated training provider and instructor requirements","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-6744c877c597dc6bc96f64bd","versionId":"1312293","versionStart":"2017-03-30","quote":"De Vlaamse Regering kan voorwaarden vastleggen waaraan de opleidingsinstellingen voor de energiedeskundigen, de verslaggevers of de aannemers, vermeld in artikel 10.1.5, dienen te voldoen. De Vlaamse Regering kan ook voorwaarden vastleggen waaraan de lesgevers van een opleidingsinstelling moeten voldoen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-6744c877c597dc6bc96f64bd","versionId":"1312293","versionStart":"2017-03-30","quote":"De Vlaamse Regering kan de procedure voor de erkenning van de opleidingsinstellingen en de procedure en voorwaarden voor de schorsing en intrekking van die erkenning vastleggen. De Vlaamse Regering kan ook kwaliteitseisen vastleggen voor de opleiding en de lesgevers en wijst de instantie aan die belast is met de controle op hun werkzaamheden."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-6744c877c597dc6bc96f64bd","versionId":"1312293","versionStart":"2017-03-30","quote":"De Vlaamse Regering kan tevens de inhoud van de door de erkende opleidingsinstellingen aan de energiedeskundigen, de verslaggevers en de aannemers te verstrekken opleidingen bepalen."}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2","e3"]},"action":{"text":"May set training provider and instructor conditions, recognition and suspension/withdrawal procedures, quality requirements, supervisory body and curriculum for the relevant professionals.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Training of energy experts, EPB reporters or contractors mentioned in article 10.1.5.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 10.1.4. Delegated authority only; verify implementing requirements and article 10.1.5.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-33aa0f1a8e0abe7401267136 (context by lk-1ce016eb-f9e2-4c6a-9f4b-5fa353ca4d1f)

```text
De elektriciteitsdistributienetbeheerder in wiens geografisch gebied de directe lijn, vermeld in artikel 14.3.1, gelegen is, meet de elektriciteit die op jaarbasis in de directe lijn geïnjecteerd wordt. De Vlaamse Regering kan nadere regels bepalen aangaande hoe die elektriciteit wordt gemeten.
De elektriciteitsdistributienetbeheerder, vermeld in het eerste lid, zorgt ervoor dat voor een nieuwe toegelaten directe lijn als vermeld in artikel 4.5.1, § 2, in gebruik wordt genomen, ze wordt uitgerust met een meter die toelaat de elektriciteit die in de directe lijn geïnjecteerd wordt te meten als vermeld in dit hoofdstuk. De Vlaamse Nutsregulator bezorgt de elektriciteitsdistributienetbeheerders de nodige informatie om die installatie mogelijk te maken. De kost van deze meter en de plaatsing ervan is ten laste van de beheerder van de directe lijn.
De elektriciteitsdistributienetbeheerders, vermeld in het eerste lid, melden voor 1 februari van het jaar dat volgt op het heffingsjaar aan de Vlaamse Belastingdienst voor elke directe lijn die in hun gebied ligt als vermeld in artikel 14.3.1, de hoeveelheid elektriciteit die gedurende het vorige kalenderjaar in die lijn werd geïnjecteerd.
```

### flemish-energy-decree-2009 p-e369fce7f9dc173e60a4808b (cited by lk-1ce016eb-f9e2-4c6a-9f4b-5fa353ca4d1f)

```text
§ 1. De Vlaamse Regering kan regelluwe zones vaststellen waarbinnen in afwijking van de door of krachtens titel IV, IV/1, VII, IX, XI, vastgestelde bepalingen binnen een bepaald kader en binnen een beperkt geografisch afgebakend gebied tijdelijk kan worden geëxperimenteerd met een andere toepassing dan de door of krachtens die bepalingen vastgelegde regels. Indien het een afwijking betreft van de door of krachtens titel IV vastgestelde bepalingen, dan wint de Vlaamse Regering hierbij het advies in van de Vlaamse Nutsregulator.
De Vlaamse Regering kan categorieën van regelluwe zones bepalen. De Vlaamse Regering stelt de voorwaarden vast waaronder dan binnen een dergelijke regelluwe zone voor een bepaald doel wordt opgetreden en bepaalt van welke bepalingen mag worden afgeweken. De Vlaamse Regering kan voor de toepassing in die zones echter geen bepalingen aannemen of afwijkingen toestaan die strijdig zijn met artikel 4.1.7 tot en met artikel 4.1.8/1, of met de verplichtingen van Europese richtlijnen, verordeningen en besluiten.
```

### flemish-energy-decree-2009 p-14c6e3d9ff649aeca3c50e1b (cited by lk-1ce016eb-f9e2-4c6a-9f4b-5fa353ca4d1f)

```text
§ 2. De Vlaamse Regering legt de voorwaarden vast waaraan een project moet voldoen om in aanmerking te komen voor de erkenning als regelluwe zone. De Vlaamse Regering legt de procedure en de voorwaarden voor de aanvraag en voor de erkenning als regelluwe zone vast.
De Vlaamse Regering legt de voorwaarden voor de schorsing of intrekking van de erkenning als regelluwe zone vast.
```

### flemish-energy-decree-2009 p-e8e8ad12db72c133fe4a08f4 (context by lk-1ce016eb-f9e2-4c6a-9f4b-5fa353ca4d1f)

```text
§ 3. Voor zover er door dit decreet niet van wordt afgeweken zijn de bepalingen van artikel III.119 tot en met III.122 van het Bestuursdecreet van overeenkomstige toepassing.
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

### flemish-energy-decree-2009 p-71790c4164a455d6318b777b (context by lk-93c0fb26-a348-4bd0-8dcb-26af2cac4681)

```text
§ 2. Met inachtneming van de ter zake geldende grondwettelijke regelen bepaalt de Vlaamse Regering het tarief van de retributie alsook de wijze waarop en de instantie waardoor de retributie wordt geïnd.
```

### flemish-energy-decree-2009 p-4d75801e13e1667bd954725a (cited by lk-93c0fb26-a348-4bd0-8dcb-26af2cac4681)

```text
§ 3. De retributie is hoofdelijk verschuldigd door de verslaggever of de energiedeskundige. De retributie moet binnen de door de Vlaamse Regering bepaalde termijn worden betaald aan de door de Vlaamse Regering aangewezen ontvangers.
```

### flemish-energy-decree-2009 p-0762a7d99d7c7b4f4bcbe22c (context by lk-93c0fb26-a348-4bd0-8dcb-26af2cac4681)

```text
§ 1. Het VEKA berekent en actualiseert minstens jaarlijks de onrendabele toppen volgens een procedure en methode die door de Vlaamse Regering wordt vastgelegd, als vermeld in § 3. De Vlaamse Regering bepaalt in dit kader de verschillende categorieën waarvoor een onrendabele top wordt berekend en houdt daarbij minstens rekening met de gehanteerde technologievorm, de vermogensklasse en de gebruikte brandstof.
De onrendabele toppen worden berekend voor representatieve projectcategorieën. De Vlaamse Regering legt deze representatieve projectcategorieën vast. De Vlaamse Regering kan ook niet-representatieve projectcategorieën vastleggen waarvoor per project een specifieke onrendabele top wordt bepaald.
De onrendabele toppen worden berekend voor nieuwe projecten die certificaten kunnen ontvangen op grond van artikel 7.1.1, § 2, of artikel 7.1.2, § 2, volgens een methodiek die de Vlaamse Regering vastlegt, als vermeld in § 4.
De onrendabele toppen worden ook berekend voor lopende projecten voor de periode dat ze certificaten kunnen ontvangen op grond van artikel 7.1.1, § 1, vierde en vijfde lid, en § 2 of § 3 of artikel 7.1.2, § 2 of § 3, volgens een methodiek die de Vlaamse Regering vastlegt, als vermeld in § 4.
Op basis van de onrendabele toppen berekent het VEKA telkens ook de overeenstemmende bandingfactoren.
De bandingfactoren die van toepassing zijn worden zowel voor nieuwe als voor lopende projecten aangepast als de geactualiseerde bandingfactor meer dan 2 % afwijkt van de bandingfactor die van toepassing is.
De geactualiseerde bandingsfactoren voor lopende projecten en voor nieuwe projecten met een startdatum vanaf 1 augustus tot en met 31 december van het lopende kalenderjaar zijn één maand na de actualisering van toepassing.
Het VEKA deelt minstens een keer per jaar en dit in elk geval voor 30 juni het rapport met de berekening van de onrendabele toppen en overeenstemmende bandingfactoren voor de representatieve en niet-representatieve projectcategorieën, bedoeld in het tweede lid mee aan de Vlaamse Regering en aan de minister.
De Vlaamse Regering legt de procedure vast voor aanpassing van de nieuwe banding factoren op basis van het rapport, meegedeeld aan de Vlaamse Regering en de minister.
Voor relevante technologieën en projecten die buiten de vastgestelde representatieve projectcategorieën vallen, legt het VEKA ook een voorstel voor op basis van een berekening van de onrendabele top en de bandingfactor. Daarbij legt het VEKA op basis van het verwachte aantal toe te kennen certificaten een analyse voor van de verwachte impact op de certificatenmarkt en de certificatenverplichting.
```

### flemish-energy-decree-2009 p-11c1666eff56d1bbe1a20e1a (context by lk-9972e52d-3d6c-4c75-9e44-4c104986450e)

```text
§ 3. De Vlaamse Regering kan uitzonderingen bepalen op de verplichtingen, vermeld in paragraaf 1 en paragraaf 2.
```

### flemish-energy-decree-2009 p-ece2138c7fba1978dc5c6c4a (cited by lk-9972e52d-3d6c-4c75-9e44-4c104986450e)

```text
§ 4. De Vlaamse Regering kan de voorwaarden bepalen waaraan de onderdelen van de elektrische installatie, zoals de oplaadpunten, leidingen, goten, aansluiting en hoofdschakelen verdeelbord, moeten voldoen.
```

### flemish-energy-decree-2009 p-83fd66b81172fddba6f832a4 (context by lk-9972e52d-3d6c-4c75-9e44-4c104986450e)

```text
§ 1. De Vlaamse Regering kan de deelname aan examens of opleidingen afhankelijk stellen van de betaling van een retributie.
```

### flemish-energy-decree-2009 p-676f6c7ad2801aa2cc389340 (context by lk-b2e1f7af-e92b-4290-9cac-ddca7e07993f)

```text
§ 1. De aanleg en het beheer van een privédistributienet is principieel verboden.
```

### flemish-energy-decree-2009 p-73c4159b553688da0b29791b (cited by lk-b2e1f7af-e92b-4290-9cac-ddca7e07993f)

```text
§ 2. In afwijking van paragraaf 1 is de aanleg en het beheer van volgende privédistributienetten toegelaten :
1° privédistributienetten waarbij de distributie van elektriciteit of aardgas een inherent en ondergeschikt karakter heeft ten opzichte van het geheel van diensten die door de beheerder van het privédistributienet aan de achterliggende afnemer worden geleverd, zoals bij garageverhuur, bij verhuur van een studentenkamer, een verblijfplaats in een recreatie- of vakantiepark, een kamer in een rusthuis, de terbeschikkingstelling van een standplaats bij markten, evenementen en kermissen;
2° laadpunten voor voertuigen.
Een privédistributienet kan een openbare weg, waterloop, treinspoor of ander openbaar domein alleen kruisen als hiertoe toestemming van de distributienetbeheerder verkregen is. De netbeheerder beslist over de toestemming binnen een termijn van zestig dagen na ontvangst van de aanvraag. Als de netbeheerder oordeelt dat de toetsing van de aanvraag aan de voorwaarden uit dit hoofdstuk moeilijk tijdig uit te voeren is, dan deelt de netbeheerder aan de aanvrager mee dat de termijn van zestig dagen verlengd wordt tot een termijn van negentig dagen. De verlengingsbeslissing vermeldt de reden of de redenen voor het uitstel.
Als door de aanleg van een privédistributienet het openbaar domein of een gemeenteweg moet worden doorkruist, zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing. De procedure kan door de beheerder van het privédistributienet pas worden aangevat als de toelating van de distributienetbeheerder, vermeld in het tweede lid, verworven is.
```

### flemish-energy-decree-2009 p-e3eaad15925407f74be605a1 (context by lk-b2e1f7af-e92b-4290-9cac-ddca7e07993f)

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

### flemish-energy-decree-2009 p-f760941ee08764781a375518 (context by lk-e79327c9-8c70-4fe5-b5a3-4f1d4a3db3fd)

```text
De Vlaamse Regering wijst de personeelsleden aan die belast zijn met de controle en het onderzoek in verband met de toepassing van de heffing, bedoeld in titel XIV. Die personeelsleden zijn van rechtswege gemachtigd om bij de heffingsplichtigen en bij derden inlichtingen te nemen, gegevens op te zoeken en te verzamelen die kunnen leiden tot de juiste heffing ten laste van de heffingsplichtige. De heffingsplichtige of elke derde die over de gevraagde gegevens beschikt, is verplicht die inlichtingen te verstrekken op eenvoudig verzoek van de personeelsleden.
De personeelsleden zijn van rechtswege gemachtigd om bij de heffingsplichtige en bij derden alle boeken, stukken of registers op te vragen en in te kijken die kunnen leiden tot de juiste heffing ten laste van de heffingsplichtige. De heffingsplichtige of elke derde die over de gevraagde boeken, stukken of registers beschikt, is verplicht die voor te leggen op ieder verzoek van de personeelsleden. De personeelsleden kunnen de boeken, stukken of registers ter plaatse inkijken of meenemen tegen afgifte van een ontvangstbewijs.
De personeelsleden hebben toegang, na voorlegging van hun legitimatiebewijs en met een voorafgaande rechterlijke machtiging van de politierechtbank, tot de bedrijfslokalen van de heffingsplichtige om vaststellingen te kunnen doen die kunnen leiden tot de juiste heffing ten laste van de heffingsplichtige.
Alle inlichtingen, stukken, processen-verbaal, of akten die de personeelsleden in de uitoefening van hun functie ontdekken of krijgen, rechtstreeks of door tussenkomst van een bestuursdienst van de Staat, met inbegrip van de parketten en de griffies van de hoven en de rechtbanken, de administraties van de gemeenschappen en gewesten, de provincies en de gemeenten en de organen en de instellingen van openbaar nut, kunnen door het Vlaamse Gewest worden aangewend om de juiste heffing ten laste van de heffingsplichtige vast te stellen.
```

### flemish-energy-decree-2009 p-6744c877c597dc6bc96f64bd (cited by lk-e79327c9-8c70-4fe5-b5a3-4f1d4a3db3fd)

```text
De Vlaamse Regering kan voorwaarden vastleggen waaraan de opleidingsinstellingen voor de energiedeskundigen, de verslaggevers of de aannemers, vermeld in artikel 10.1.5, dienen te voldoen. De Vlaamse Regering kan ook voorwaarden vastleggen waaraan de lesgevers van een opleidingsinstelling moeten voldoen.
De Vlaamse Regering kan de procedure voor de erkenning van de opleidingsinstellingen en de procedure en voorwaarden voor de schorsing en intrekking van die erkenning vastleggen. De Vlaamse Regering kan ook kwaliteitseisen vastleggen voor de opleiding en de lesgevers en wijst de instantie aan die belast is met de controle op hun werkzaamheden.
De Vlaamse Regering kan tevens de inhoud van de door de erkende opleidingsinstellingen aan de energiedeskundigen, de verslaggevers en de aannemers te verstrekken opleidingen bepalen.
```

### flemish-energy-decree-2009 p-b0446014140a71b8450e00f3 (context by lk-e79327c9-8c70-4fe5-b5a3-4f1d4a3db3fd)

```text
De Vlaamse Regering zorgt voor een certificatieregeling voor aannemers van hernieuwbare energiesystemen en energie-efficientiesystemen, in ieder geval voor kleinschalige warmwaterketels en verwarmingsketels op biomassa, fotovoltaïsche en thermische systemen op zonne-energie, ondiepe geothermische systemen en warmtepompen en aannemers van daarmee verband houdende energiediensten.
De Vlaamse Regering legt de procedure voor de certificering en de procedure en voorwaarden voor de schorsing en intrekking van die certificering vast. De Vlaamse Regering legt ook de kwaliteitseisen vast en wijst de instantie aan die belast is met de controle op hun werkzaamheden.
De Vlaamse Regering erkent certificaten als gelijkwaardig die door andere lidstaten of andere gewesten overeenkomstig de criteria van de richtlijn 2009/28/EG zijn afgegeven.
```

