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
  "seconds": 9.9,
  "detail": "run by the remote factory executor at 92f6a0a54d18627ed884295cdf017bb5c30d7047"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.1,
  "detail": "run by the remote factory executor at 92f6a0a54d18627ed884295cdf017bb5c30d7047"
 }
]
```

## lk-000628d5-763d-41a7-a4ab-a026d4e5f6a7

- inputSha256: `d00665a71c7587fa7257fbd4070406ba5ed94a78fe7354367b7df0f65b10d79f`
- dependencyDigests: `{}`
- passages: p-ea8d953ecc00d92e328f10f2 (context), p-000628d5763d81a744aba026 (cited), p-b6510ac1d79bfd4a053b6b23 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-000628d5-763d-41a7-a4ab-a026d4e5f6a7","kind":"obligation","title":"Airtightness and ventilation quality framework examinations and controls","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-000628d5763d81a744aba026","versionId":"1407452","versionStart":"2020-11-07","quote":"§ 2. De organisator van een kwaliteitskader beschikt over een kwalificatieprocedure voor luchtdichtheidsmeters, respectievelijk ventilatieverslaggevers. Deze bestaat minstens uit een facultatieve opleiding, een verplicht theoretisch examen en een verplicht praktisch examen."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-000628d5763d81a744aba026","versionId":"1407452","versionStart":"2020-11-07","quote":"De organisator van een kwaliteitskader garandeert de kwaliteit van de luchtdichtheidsmetingen en ventilatieverslaggeving door het uitvoeren van bureaucontroles en controles ter plaatse in combinatie met een efficiënte handhaving. Het minimum aantal jaarlijkse bureaucontroles en het minimum aantal jaarlijkse controles ter plaatse, voornamelijk op basis van een willekeurige steekproef, bedraagt elk 10%."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-000628d5763d81a744aba026","versionId":"1407452","versionStart":"2020-11-07","quote":"De steekproefsgewijze controles worden aangevuld met gerichte controles, zodat 90% van de actieve luchtdichtheidsmeters en ventilatieverslaggevers minstens 1 keer per jaar een bureaucontrole en een controle ter plaatse krijgt."}],"actor":{"text":"Quality framework organiser","evidenceIds":["e1","e2","e3"]},"action":{"text":"Maintain qualification procedure with mandatory theoretical and practical examinations and conduct office and on-site controls","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Training component is optional.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"Each annual control type at least 10%, predominantly random; targeted checks supplement sampling so 90% of active practitioners receive both checks at least annually.","evidenceIds":["e1","e2","e3"]}],"limitations":["Archived article 8.8.1., publisher version 1407452; start metadata 2020-11-07T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Check the rest of the paragraph and ministerial framework for all requirements."]}
```

## lk-00c8c986-1e5c-49fa-ad48-8979d4e5f6a7

- inputSha256: `8e4a8ff067bb0cdbdbaf684b221fa9f85c206aff18ae25b1514f0fe8de9f9c18`
- dependencyDigests: `{}`
- passages: p-c4b8ac99435bf3180f9c0d1a (context), p-00c8c9861e5cd9fa2d488979 (cited), p-1c21b3189328d1713448b03a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-00c8c986-1e5c-49fa-ad48-8979d4e5f6a7","kind":"financial","title":"Historical battery subsidy for private distribution network investors","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-00c8c9861e5cd9fa2d488979","versionId":"1465047","versionStart":"2023-02-06","quote":"§6. Het VEKA kent aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, de premie, vermeld in paragraaf 1, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing."}],"actor":{"text":"VEKA and investor in building in Flemish Region","evidenceIds":["e1"]},"action":{"text":"Apply the paragraph 1 battery subsidy and corresponding substantive conditions to qualifying private distribution network connection","evidenceIds":["e1"]},"conditions":[{"text":"Building connected to network referred to in Energy Decree article 4.7.1 paragraph 2 first subparagraph point 1.","evidenceIds":["e1"]}],"limitations":["Archived article 7.14.1., publisher version 1465047; start metadata 2023-02-06T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Historical scheme, not current battery subsidy entitlement."]}
```

## lk-04af815b-567f-45e4-ae48-a01bc3d4e5f6

- inputSha256: `0aae64838f8b935e53e4de2e610af7efa1ac48743aaa93ca904134555a2c2d03`
- dependencyDigests: `{}`
- passages: p-76ef5d20c98565943a15292d (context), p-04af815b567f45e46e48a01b (cited), p-741e8971c18f0ddc6742e10d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-04af815b-567f-45e4-ae48-a01bc3d4e5f6","kind":"obligation","title":"Type A and D energy experts annual training","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-04af815b567f45e46e48a01b","versionId":"1431004","versionStart":"2025-01-01","quote":"Om door het Vlaamse Gewest erkend te blijven als energiedeskundige type A of type D in het kader van de energieprestatiecertificatenregelgeving, volgt de energiedeskundige type A of type D jaarlijks een vorming bij een door de minister erkende vormingsinstelling. Als de energiedeskundige type A of type D een rechtspersoon is, volgt elke persoon, vermeld in artikel 8.1.1/1, die vorming. De minister legt de voorwaarden vast waaraan de energiedeskundige type A of type D moet voldoen, zoals het aantal uren en de toegestane vormingsactiviteit."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-04af815b567f45e46e48a01b","versionId":"1431004","versionStart":"2025-01-01","quote":"De minister kan voorzien in afwijkingen van de voorwaarde, vermeld in artikel 8.1.1/2, eerste lid, voor energiedeskundigen type A en type D die door langdurige ziekte (minstens drie maanden aansluitend) of bevallingsrust gedurende een aantal maanden geen activiteiten kunnen uitoefenen als energiedeskundige type A of type D."}],"actor":{"text":"Recognised type A or D energy expert","evidenceIds":["e1"]},"action":{"text":"Attend annual training at an institution recognised by the minister to retain recognition","evidenceIds":["e1"]},"conditions":[{"text":"Where the expert is a legal person, every person referred to in article 8.1.1/1 attends.","evidenceIds":["e1"]}],"exceptions":[{"text":"The minister may provide derogations for type A or D energy experts unable to practise for several months because of prolonged illness (at least three consecutive months) or maternity rest; not an automatic exemption.","evidenceIds":["e2"]}],"timing":[{"text":"Annually.","evidenceIds":["e1"]}],"limitations":["Archived article 8.1.1/2., publisher version 1431004; start metadata 2025-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","The current Codex also contains a separate five-year central-examination requirement in article 8.1.1/3, effective 20 July 2026; this proposition addresses annual training only and does not establish full recognition requirements."]}
```

## lk-12f7db6c-74dc-4a18-8e39-d1a703b5c62f

- inputSha256: `c255d3c7b22cd1364e3036bcaf4d6b4f527ed218c394661f209078f0b734f2b2`
- dependencyDigests: `{}`
- passages: p-3ab20cb64e178140d6501f0e (context), p-fe5d4c2cb27a1f6bc739f5f5 (cited), p-e4a0eebbad5680fa5ac7dd23 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-12f7db6c-74dc-4a18-8e39-d1a703b5c62f","kind":"obligation","title":"Biomethane support: final application after inspection","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-fe5d4c2cb27a1f6bc739f5f5","versionId":"1430278","versionStart":"2021-08-13","quote":"§ 5. Nadat een volledig keuringsverslag zoals vermeld in artikel 7.6.4, § 1 werd opgesteld, dient de aanvrager een definitieve steunaanvraag in bij het VEKA. De definitieve steunaanvraag wordt ingediend aan de hand van een op de website van het VEKA ter beschikking gesteld elektronisch formulier en omvat minstens volgende informatie :"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-fe5d4c2cb27a1f6bc739f5f5","versionId":"1430278","versionStart":"2021-08-13","quote":"1° het volledige keuringsverslag, vermeld in artikel 7.6.4, § 1;"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-fe5d4c2cb27a1f6bc739f5f5","versionId":"1430278","versionStart":"2021-08-13","quote":"2° een technische beschrijving van de installatie as built;"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-fe5d4c2cb27a1f6bc739f5f5","versionId":"1430278","versionStart":"2021-08-13","quote":"3° een energiestroomschema van de installatie as built, met minstens de aanduiding van alle meetinstrumenten en eventuele aanwezige warmtekracht- of groenestroominstallaties;"}],"actor":{"text":"Applicant","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Submit definitive support application to VEKA electronically after full inspection report","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Include report, as-built technical description and as-built energy-flow schematic showing meters and applicable installations.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Archived article 7.6.3., publisher version 1430278; start metadata 2021-08-13T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Other required application documents in the full paragraph are not exhaustively represented."]}
```

## lk-12fb75b5-2b7f-4dde-a3e7-a335d4e5f6a7

- inputSha256: `a0e6feddb89672446a9408eecfd94f75e7f0076647cc875f70481073a91d4dbe`
- dependencyDigests: `{}`
- passages: p-5f58d99488ea22445a4a8892 (context), p-12fb75b52b7f3dde23e7a335 (cited), p-cd971abcbf9d72aeda474bfc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-12fb75b5-2b7f-4dde-a3e7-a335d4e5f6a7","kind":"obligation","title":"Heat or cooling producer biennial inspection where network operator not independent","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-12fb75b52b7f3dde23e7a335","versionId":"1424855","versionStart":"2021-06-07","quote":"§ 3. Als de warmte- of koudenetbeheerder niet onafhankelijk is van de warmte- of koudeproducent, bezorgt de warmte- of koudeproducent in afwijking van artikel 6.2./3.3, § 3, tweejaarlijks aan de productieregistrator een keuringsverslag dat voldoet aan de vereisten, vermeld in artikel 6.2/3.3."}],"actor":{"text":"Heat or cooling producer","evidenceIds":["e1"]},"action":{"text":"Submit compliant inspection report to production registrar every two years","evidenceIds":["e1"]},"conditions":[{"text":"Network operator is not independent of producer.","evidenceIds":["e1"]}],"limitations":["Archived article 6.2/3.16., publisher version 1424855; start metadata 2021-06-07T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule."]}
```

## lk-306f98a9-b89c-489a-af38-de43d4e5f6a7

- inputSha256: `6ea6f9df4680f1fe658e09b6c90b5ccf95bfc6aa8e1a1975bfcad8b268c36efb`
- dependencyDigests: `{}`
- passages: p-b6510ac1d79bfd4a053b6b23 (context), p-306f98a9b89c289a9f38de43 (cited), p-30d8f2b778771b519108a6e3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-306f98a9-b89c-489a-af38-de43d4e5f6a7","kind":"reference","title":"EPB reporter quality requirements delegated power","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-306f98a9b89c289a9f38de43","versionId":"1407461","versionStart":"2020-11-07","quote":"De minister kan in het kader van de toepassing van de berekeningsmethode, vermeld in bijlage V tot en met bijlage XIII, kwaliteitseisen opleggen aan verslaggevers. De minister kan nadere regels bepalen betreffende hoe die eisen worden uitgevoerd. De minister kan tevens bepalen hoe de controles op die eisen worden uitgevoerd alsmede eisen bepalen waaraan de personen of organisaties die de controles uitvoeren moeten voldoen."}],"actor":{"text":"Minister","evidenceIds":["e1"]},"action":{"text":"May specify quality requirements for reporters, implementation and control procedures, and requirements for inspectors","evidenceIds":["e1"]},"conditions":[{"text":"In the context of applying the calculation method referred to in Annexes V through XIII of the Energiebesluit.","evidenceIds":["e1"]}],"limitations":["Archived article 9.1.32/2., publisher version 1407461; start metadata 2020-11-07T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Enabling provision, not itself a mandatory certification scheme.","This concerns EPB reporters as such; contractor-specific delegated powers are in art. 9.1.32/1. No implementing scheme or mandatory certification is inferred."]}
```

## lk-33d7b91e-ab30-4c67-bd9a-86fe102c457b

- inputSha256: `b9ccb866281837e6389fede3c9e9d3c3cb2443be93511d492fd369103e6d7863`
- dependencyDigests: `{}`
- passages: p-08869216514b6c99a32c8ff8 (context), p-54e87fd1211c56b3e417f63d (cited), p-66f868e1908a9c0c3965d05c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-33d7b91e-ab30-4c67-bd9a-86fe102c457b","kind":"obligation","title":"EPB reporter annual continuing education","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-54e87fd1211c56b3e417f63d","versionId":"1414522","versionStart":"2021-01-01","quote":"Om door het Vlaamse Gewest erkend te blijven als verslaggever in het kader van de energieprestatieregelgeving, volgt de verslaggever jaarlijks een vorming bij een door de minister erkende vormingsinstelling. Wanneer de verslaggever een rechtspersoon is, volgt elke persoon, vermeld in artikel 8.6.2, deze vorming. De minister legt de voorwaarden vast waaraan de verslaggever moet voldoen, zoals het minimumaantal te volgen uren en de toegestane vormingsactiviteiten."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-54e87fd1211c56b3e417f63d","versionId":"1414522","versionStart":"2021-01-01","quote":"De minister kan voorzien in afwijkingen van de voorwaarde, vermeld in artikel 8.6.3, § 1, voor verslaggevers die door langdurige ziekte (minstens drie maanden aansluitend) of bevallingsrust gedurende een aantal maanden geen activiteiten kunnen uitoefenen als verslaggever."}],"actor":{"text":"Recognised EPB reporter","evidenceIds":["e1"]},"action":{"text":"Attend annual training at an institution recognised by the minister","evidenceIds":["e1"]},"conditions":[{"text":"For a legal-person reporter every person referred to in article 8.6.2 attends.","evidenceIds":["e1"]}],"exceptions":[{"text":"The minister may provide derogations for reporters unable to practise for several months because of prolonged illness (at least three consecutive months) or maternity rest; not an automatic exemption.","evidenceIds":["e2"]}],"timing":[{"text":"Annually.","evidenceIds":["e1"]}],"limitations":["Archived article 8.6.3., publisher version 1414522; start metadata 2021-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Check applicable ministerial training requirements and derogation procedure before determining recognition status."]}
```

## lk-3d4a9b70-b5f7-4a82-9d10-ce6f183b52a7

- inputSha256: `0ad6fd68b37f69df4497dc47b2805e9151b2aa8ce17a14e936ad654573210d72`
- dependencyDigests: `{}`
- passages: p-cea9718b9d51d70189c5fb6a (context), p-c4b8ac99435bf3180f9c0d1a (cited), p-00c8c9861e5cd9fa2d488979 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3d4a9b70-b5f7-4a82-9d10-ce6f183b52a7","kind":"obligation","title":"Historical stationary battery subsidy repayment and notification","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-c4b8ac99435bf3180f9c0d1a","versionId":"1465047","versionStart":"2023-02-06","quote":"§ 5. De persoon vermeld in paragraaf 1, tweede lid, 1° of 2°, stort de premie terug als de stationaire installatie voor elektrochemische opslag van elektriciteit binnen tien jaar na de aanmelding wordt vervreemd, behalve in geval van eigendomsoverdracht van het onroerend goed, of als de leasing binnen tien jaar na de start van de leasing wordt beëindigd. De premie moet eveneens worden teruggestort als niet voldaan is aan de voorwaarden, vermeld in paragraaf 3, eerste lid."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-c4b8ac99435bf3180f9c0d1a","versionId":"1465047","versionStart":"2023-02-06","quote":"De eigenaar, de lessee en de leasemaatschappij in kwestie van de stationaire installatie voor elektrochemische opslag van elektriciteit brengen het VEKA op de hoogte als de eigendom of de leasing wordt beëindigd als vermeld in het eerste lid."}],"actor":{"text":"Recipient, owner, lessee and leasing company as applicable","evidenceIds":["e1","e2"]},"action":{"text":"Repay subsidy for early disposal or lease termination or breach of specified technical requirements; notify VEKA of relevant termination","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Real-estate ownership transfer exception for disposal.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Disposal within ten years of registration or lease termination within ten years from start.","evidenceIds":["e1","e2"]}],"limitations":["Archived article 7.14.1., publisher version 1465047; start metadata 2023-02-06T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Historical scheme; may be relevant to continuing obligations of old awards only."]}
```

## lk-3d9c82d5-46a3-4dd8-a3ae-acccc3d4e5f6

- inputSha256: `5aa5567939945d1dc3a02218d728a54db383b79a19b16212299a2e55983402dc`
- dependencyDigests: `{}`
- passages: p-54e038c3de83a30a046b07e8 (context), p-3d9c82d546a37dd893aeaccc (cited), p-519122bbe2a53caaeb48415c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3d9c82d5-46a3-4dd8-a3ae-acccc3d4e5f6","kind":"obligation","title":"Enterprise energy audit: basic information contents","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-3d9c82d546a37dd893aeaccc","versionId":"1454241","versionStart":"2022-12-12","quote":"§ 2. De energieaudit onderneming bevat minstens al de volgende elementen:"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-3d9c82d546a37dd893aeaccc","versionId":"1454241","versionStart":"2022-12-12","quote":"1° een technische beschrijving van de vestiging;"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-3d9c82d546a37dd893aeaccc","versionId":"1454241","versionStart":"2022-12-12","quote":"2° het gemeten jaarlijkse energiegebruik;"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-3d9c82d546a37dd893aeaccc","versionId":"1454241","versionStart":"2022-12-12","quote":"3° de naam en het adres van de energiedeskundige(n) die betrokken is of zijn bij het opstellen van de energieaudit onderneming;"},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-3d9c82d546a37dd893aeaccc","versionId":"1454241","versionStart":"2022-12-12","quote":"4° de resultaten van een analyse van de verdeling van het gemeten jaarlijks energiegebruik over de verschillende energiegebruikers binnen de vestiging en de identificatie van mogelijke maatregelen om het energiegebruik te verminderen;"}],"actor":{"text":"Party preparing enterprise energy audit","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Include technical description, measured annual energy use, energy expert identification and energy-use distribution analysis with reduction measures","evidenceIds":["e1","e2","e3","e4","e5"]},"limitations":["Archived article 6.5.13., publisher version 1454241; start metadata 2022-12-12T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Partial list only; remaining items in paragraph 2 and applicability thresholds require review."]}
```

## lk-4137d318-3785-4678-a1c5-6bf4c3d4e5f6

- inputSha256: `5fcf55f2e3710a9a2e19830cd1fc64a1dfd8a3b308cbcea56a3060d871ee1991`
- dependencyDigests: `{}`
- passages: p-5a5ed49797f116a9d5936511 (context), p-4137d31837857678c1c56bf4 (cited), p-fcd4f28435de16d6758d8d10 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4137d318-3785-4678-a1c5-6bf4c3d4e5f6","kind":"deadline","title":"Network operator draft REG report","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-4137d31837857678c1c56bf4","versionId":"1448009","versionStart":"2022-07-01","quote":"§ 1. Elke elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit legt jaarlijks voor 1 februari aan het VEKA een ontwerp-REG-rapport voor over de uitvoering van de verplichtingen, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2 en artikel 6.4.1/7 tot en met 6.4.1/10 en artikel 12.3.29, alsook de verplichting tot uitbetaling van de tegemoetkomingen, berekend volgens artikel 5.191, voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 4° en 7°, van het Besluit Vlaamse Codex Wonen van 2021, van het voorafgaande kalenderjaar. De minister legt vast welke gegevens in dat ontwerp-REG-rapport opgenomen worden."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-4137d31837857678c1c56bf4","versionId":"1448009","versionStart":"2022-07-01","quote":"Voor de rapportering over de uitvoering van de verplichtingen, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, in het voorafgaande kalenderjaar alsook voor de rapportering over de tegemoetkomingen, berekend volgens artikel 5.191, voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 4° en 7°, van het Besluit Vlaamse Codex Wonen van 2021, maakt de elektriciteitsdistributienetbeheerder gebruik van de rapporteringsmodule van het unieke loket. De minister legt vast welke gegevens moeten worden gerapporteerd via de rapporteringsmodule van het unieke loket."}],"actor":{"text":"Electricity distribution or local electricity transport network operator","evidenceIds":["e1","e2"]},"action":{"text":"Submit draft REG report to VEKA for the previous calendar year on referenced obligations and payments","evidenceIds":["e1","e2"]},"conditions":[{"text":"For specified obligations electricity distribution operator uses the single-counter reporting module.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Annually before 1 February.","evidenceIds":["e1","e2"]}],"limitations":["Archived article 6.4.15., publisher version 1448009; start metadata 2022-07-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2010 p-ea8d953ecc00d92e328f10f2 (context by lk-000628d5)

```text
§ 1. Een organisator van een kwaliteitskader voor de uitvoering van luchtdichtheidstesten, zoals vastgelegd door de minister, of de opmaak van ventilatieverslagen, zoals vastgelegd door de minister, moet minstens aan de in paragraaf 2 vermelde voorwaarden voldoen.
```

### flemish-energy-decree-2010 p-000628d5763d81a744aba026 (cited by lk-000628d5)

```text
§ 2. De organisator van een kwaliteitskader beschikt over een kwalificatieprocedure voor luchtdichtheidsmeters, respectievelijk ventilatieverslaggevers. Deze bestaat minstens uit een facultatieve opleiding, een verplicht theoretisch examen en een verplicht praktisch examen.
De organisator van een kwaliteitskader garandeert de kwaliteit van de luchtdichtheidsmetingen en ventilatieverslaggeving door het uitvoeren van bureaucontroles en controles ter plaatse in combinatie met een efficiënte handhaving. Het minimum aantal jaarlijkse bureaucontroles en het minimum aantal jaarlijkse controles ter plaatse, voornamelijk op basis van een willekeurige steekproef, bedraagt elk 10%.
De steekproefsgewijze controles worden aangevuld met gerichte controles, zodat 90% van de actieve luchtdichtheidsmeters en ventilatieverslaggevers minstens 1 keer per jaar een bureaucontrole en een controle ter plaatse krijgt.
Minstens de helft van de controles ter plaatse heeft betrekking op de correctheid van de gerapporteerde lekdebieten (bij luchtdichtheid) of mechanische debieten (bij ventilatiesystemen).
De organisator van een kwaliteitskader garandeert dat een luchtdichtheidsmeter respectievelijk ventilatieverslaggever op het ogenblik waarop deze het resultaat van de meting doorstuurt, niet kan weten of dat resultaat gecontroleerd zal worden of niet.
De organisator van een kwaliteitskader beschikt over een door de betrokken partijen alsook door de overheid te consulteren databank van de afgeleverde conformiteitsverklaringen waarvan de dataveiligheid is gegarandeerd en het beheer ervan voldoet aan de privacywetgeving. De organisator van een kwaliteitskader heeft een beleid met bijhorende procedures om de vertrouwelijkheid van gevoelige informatie te waarborgen.
De organisator van een kwaliteitskader is onpartijdig. Om als onpartijdig te worden beschouwd, mag de organisator van een kwaliteitskader geen leden of bestuurders hebben die zelf ook luchtdichtheidsmetingen uitvoeren of ventilatieverslagen opmaken in het kader van deze wetgeving.
```

### flemish-energy-decree-2010 p-b6510ac1d79bfd4a053b6b23 (context by lk-000628d5, lk-306f98a9)

```text
De minister kan in het kader van de toepassing van de berekeningsmethode, vermeld in bijlage V tot en met bijlage XIII, kwaliteitseisen en kwaliteitscontroles opleggen aan aannemers. De minister kan tevens bepalen hoe de controles op die eisen worden uitgevoerd alsmede eisen bepalen waaraan de personen of organisaties die de controles uitvoeren moeten voldoen.
```

### flemish-energy-decree-2010 p-c4b8ac99435bf3180f9c0d1a (cited by lk-00c8c986, lk-3d4a9b70)

```text
§ 5. De persoon vermeld in paragraaf 1, tweede lid, 1° of 2°, stort de premie terug als de stationaire installatie voor elektrochemische opslag van elektriciteit binnen tien jaar na de aanmelding wordt vervreemd, behalve in geval van eigendomsoverdracht van het onroerend goed, of als de leasing binnen tien jaar na de start van de leasing wordt beëindigd. De premie moet eveneens worden teruggestort als niet voldaan is aan de voorwaarden, vermeld in paragraaf 3, eerste lid.
De eigenaar, de lessee en de leasemaatschappij in kwestie van de stationaire installatie voor elektrochemische opslag van elektriciteit brengen het VEKA op de hoogte als de eigendom of de leasing wordt beëindigd als vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-00c8c9861e5cd9fa2d488979 (cited by lk-00c8c986, lk-3d4a9b70)

```text
§6. Het VEKA kent aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, de premie, vermeld in paragraaf 1, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
```

### flemish-energy-decree-2010 p-1c21b3189328d1713448b03a (context by lk-00c8c986)

```text
§ 1. Het E-peil van een nieuwe EPW-eenheid bedraagt niet meer dan :
1° E100, als de stedenbouwkundige vergunning aangevraagd is voor 1 januari 2010;
2° E80, als de melding gedaan is of de stedenbouwkundige vergunning aangevraagd is vanaf 1 januari 2010;
3° E70, als de melding gedaan is of de stedenbouwkundige vergunning aangevraagd is vanaf 1 januari 2012;
4° E60, als de melding gedaan wordt of de stedenbouwkundige vergunning aangevraagd wordt vanaf 1 januari 2014.
5° E50, als de melding gedaan wordt of de de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2016;
6° E40, als de melding gedaan wordt of de de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2018;
7° E35, als de melding gedaan wordt of de de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2020;
8° E30, als de melding gedaan wordt of de de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2021.
```

### flemish-energy-decree-2010 p-76ef5d20c98565943a15292d (context by lk-04af815b)

```text
Om als rechtspersoon te worden erkend als energiedeskundige type A of type D, moet aan een van de volgende bijzondere erkenningsvoorwaarden zijn voldaan:
1° de zaakvoerder of een bestuurder van de rechtspersoon voldoet aan de voorwaarden, vermeld in artikel 8.1.1;
2° minstens een natuurlijke persoon in dienst van de rechtspersoon voldoet aan de voorwaarden, vermeld in artikel 8.1.1.
```

### flemish-energy-decree-2010 p-04af815b567f45e46e48a01b (cited by lk-04af815b)

```text
Om door het Vlaamse Gewest erkend te blijven als energiedeskundige type A of type D in het kader van de energieprestatiecertificatenregelgeving, volgt de energiedeskundige type A of type D jaarlijks een vorming bij een door de minister erkende vormingsinstelling. Als de energiedeskundige type A of type D een rechtspersoon is, volgt elke persoon, vermeld in artikel 8.1.1/1, die vorming. De minister legt de voorwaarden vast waaraan de energiedeskundige type A of type D moet voldoen, zoals het aantal uren en de toegestane vormingsactiviteit.
De minister legt de voorwaarden vast waaraan een vormingsinstelling moet voldoen om voor erkenning in aanmerking te komen, en kan specificeren hoe de vormingsinstellingen de gegevens van de deelnemers en de lesgevers aan het VEKA moeten bezorgen. De minister kan de termijn bepalen waarin het VEKA een erkenningsaanvraag moet behandelen.
De minister legt de voorwaarden vast waaraan de jaarlijkse vorming moet voldoen om in aanmerking te komen voor het behoud van de erkenning als energiedeskundige type A of type D. Die voorwaarden kunnen de nadere regels bevatten met betrekking tot de vorm, de inhoud en de duur van de vorming. De minister kan bepalen dat de energiedeskundige type A of type D een test moet afleggen over de kennis die hij heeft opgedaan tijdens de permanente vorming. De minister kan nadere regels bepalen voor de inhoud en de organisatie van die test en kan de betaling van een retributie vragen voor de deelname aan de test.
De erkenningsaanvraag wordt ingediend met het aanvraagformulier dat het VEKA ter beschikking stelt. De minister kan nadere regels bepalen met betrekking tot de inhoud van het aanvraagdossier.
De minister kan nadere voorwaarden bepalen waaraan de vormingsinstelling moet voldoen als de erkenning is verkregen. Daaronder valt minstens de verplichte melding van elke wijziging in de gegevens van het aanvraagdossier van de erkende opleidingsinstelling voor permanente vorming. De minister kan ook termijnen bepalen waarin het VEKA de gemelde wijzigingen moet behandelen en waarin het VEKA kan beslissen of de erkenning wordt opgeschort. De erkenning van de opleidingsinstelling voor de permanente vorming kan door het VEKA worden opgeschort als zonder voorafgaande melding wordt afgeweken van de gegevens uit het aanvraagdossier of als de opleidingsinstelling de instructies van het VEKA met betrekking tot de permanente vorming niet opvolgt.
De minister kan voorzien in afwijkingen van de voorwaarde, vermeld in artikel 8.1.1/2, eerste lid, voor energiedeskundigen type A en type D die door langdurige ziekte (minstens drie maanden aansluitend) of bevallingsrust gedurende een aantal maanden geen activiteiten kunnen uitoefenen als energiedeskundige type A of type D.
Lesgevers van erkende opleidings- en vormingsinstellingen voor energiedeskundigen type A die opleidingsonderdelen gerelateerd aan het inspectieprotocol voor energiedeskundigen type A, de certificatiesoftware en de energieprestatiecertificatendatabank doceren, moeten erkend zijn als energiedeskundige type A.
```

### flemish-energy-decree-2010 p-741e8971c18f0ddc6742e10d (context by lk-04af815b)

```text
§ 1. De kandidaat-energiedeskundige type A en type D registreert zich online op de door het VEKA aangewezen website. Voor kandidaat-energiedeskundigen die niet kunnen beschikken over een elektronische identiteitskaart of een federaal token, kan de minister een alternatieve procedure vaststellen. Het VEKA kent de kandidaat-energiedeskundige die voldoet aan de voorwaarden van artikel 8.1.1, een erkenningsnummer toe. De kandidaat-energiedeskundige type A ontvangt ook de meest recente versie van de certificatiesoftware residentieel en het bijbehorende inspectieprotocol residentieel.
De kandidaat-energiedeskundige type D ontvangt de meest recente versie van de certificatiesoftware niet-residentieel en het bijbehorende inspectieprotocol niet-residentieel.
```

### flemish-energy-decree-2010 p-3ab20cb64e178140d6501f0e (context by lk-12f7db6c)

```text
§ 4. Projecten die na het toekennen van de principebeslissing, vermeld in § 3, achtste lid, niet aan de volgende voorwaarden voldoen verliezen hun recht op steun :
1° uiterlijk binnen een jaar na de datum van de principebeslissing een bewijs van de start van de procedure tot het bekomen van een milieueffectrapport, als vermeld in titel IV van het DABM, of een aanvraag tot het bekomen van een milieuvergunning, een stedenbouwkundige vergunning of een omgevingsvergunning kunnen voorleggen;
2° uiterlijk binnen twee jaar na de datum van de principebeslissingen gedurende 10 jaar na de datum van ingebruikname beschikken over de vereiste milieuvergunningen, stedenbouwkundige vergunningen of omgevingsvergunningen;
3° uiterlijk binnen de vier jaar na de datum van de principebeslissing in gebruik genomen zijn. Een beroep bij een administratief rechtscollege schorst de termijnen, vermeld in het eerste lid, 1°, 2° en 3°.
De minister kan de termijn, vermeld in 1°, op gemotiveerd verzoek verlengen. Projecten die later dan de termijn uit 3° in gebruik worden genomen of die niet voldoen aan de voorwaarden in 1° en 2° verliezen hun recht op steun volledig. In afwijking daarvan, geldt voor steunaanvragen die vanaf 1 september 2022 worden ingediend, dat als het project later dan de termijn in 3° in gebruik is genomen, het steunbedrag dat is opgenomen in de beslissing vermeld in paragraaf 3, zevende lid, met 1% per maand wordt verminderd. Bij steunaanvragen die vanaf 1 september 2022 worden ingediend, verliezen projecten die later dan drie jaar na de termijn uit 3° in gebruik worden genomen of die niet voldoen aan de voorwaarden in 1° en 2° hun recht op steun volledig.
Indien aan bovenstaande voorwaarden niet wordt voldaan, zal reeds toegekende steun worden teruggevorderd en kan steeds een nieuwe principe-aanvraag, vermeld in paragraaf 1, ingediend worden.
```

### flemish-energy-decree-2010 p-fe5d4c2cb27a1f6bc739f5f5 (cited by lk-12f7db6c)

```text
§ 5. Nadat een volledig keuringsverslag zoals vermeld in artikel 7.6.4, § 1 werd opgesteld, dient de aanvrager een definitieve steunaanvraag in bij het VEKA. De definitieve steunaanvraag wordt ingediend aan de hand van een op de website van het VEKA ter beschikking gesteld elektronisch formulier en omvat minstens volgende informatie :
1° het volledige keuringsverslag, vermeld in artikel 7.6.4, § 1;
2° een technische beschrijving van de installatie as built;
3° een energiestroomschema van de installatie as built, met minstens de aanduiding van alle meetinstrumenten en eventuele aanwezige warmtekracht- of groenestroominstallaties;
4° een beschrijving van de energiebronnen die aangewend zullen worden;
5° een verwijzing naar de verleende milieuvergunningen, stedenbouwkundige vergunningen en omgevingsvergunningen.
Als uit de definitieve steunaanvraag blijkt dat de installatie as built afwijkt ten opzichte van het door de principebeslissing gevatte dossier, kan het VEKA in zijn definitieve beslissing tot toekenning van steun afwijken van de principebeslissing met uitzondering van het maximaal toegekende steunbedrag uit de principebeslissing.
Het VEKA betekent zijn definitieve beslissing tot toekenning van de steun aan de aanvrager.
Het VEKA houdt in een databank de definitieve beslissing tot toekenning van de steun bij.
```

### flemish-energy-decree-2010 p-e4a0eebbad5680fa5ac7dd23 (context by lk-12f7db6c)

```text
§ 1. De geaccrediteerde keuringsinstantie bevestigt in het volledige keuringsverslag dat de metingen die met behulp van de meetapparatuur, vermeld in artikel 7.6.2, § 2, zijn verricht, voldoen aan de voorwaarden, vermeld in artikel 7.6.2, § 2. Het keuringsverslag vermeldt ook alle meterstanden, de datum van ingebruikname en de gebruikte energiebron. Het keuringsverslag wordt door de aanvrager binnen de maand bezorgd aan het VEKA.
De aanvrager deelt vanaf de ingebruikname jaarlijks de de geproduceerde en geïnjecteerde hoeveelheid biomethaangas mee aan het VEKA. Het VEKA bepaalt op welke wijze deze gegevens worden overgemaakt.
De aanvrager houdt vanaf de ingebruikname een register bij met betrekking tot de voor productie van biomethaan gebruikte brandstof. Dit register wordt ten minste de werkdag na nieuwe aanvoer aangevuld met de meest recente gegevens. Indien het uitsluitend afvalstoffen betreft, wordt het afvalstoffenregister aanvaard dat bijgehouden moet worden overeenkomstig artikel 7.2.1.4. van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. Het VEKA bepaalt de vorm van het register, evenals welke gegevens erin opgenomen moeten worden en de wijze waarop het register aan het VEKA wordt overgemaakt. Het register wordt jaarlijks in digitale vorm overgemaakt aan het VEKA.
```

### flemish-energy-decree-2010 p-5f58d99488ea22445a4a8892 (context by lk-12fb75b5)

```text
§ 2. Voor installaties met een thermisch vermogen van 300 kW of meer die warmte of koude opwekken uit een hernieuwbare energiebron, meet de warmte- of koudenetbeheerder maandelijks per site de netto-energie-inhoud van de hoeveelheid warmte of koude uit hernieuwbare energiebronnen die in zijn warmte-of koudenet wordt geïnjecteerd. Hij rapporteert die gegevens aan de productieregistrator.
```

### flemish-energy-decree-2010 p-12fb75b52b7f3dde23e7a335 (cited by lk-12fb75b5)

```text
§ 3. Als de warmte- of koudenetbeheerder niet onafhankelijk is van de warmte- of koudeproducent, bezorgt de warmte- of koudeproducent in afwijking van artikel 6.2./3.3, § 3, tweejaarlijks aan de productieregistrator een keuringsverslag dat voldoet aan de vereisten, vermeld in artikel 6.2/3.3.
```

### flemish-energy-decree-2010 p-cd971abcbf9d72aeda474bfc (context by lk-12fb75b5)

```text
§ 1. De betrokkenen bij de verwerking van persoonsgegevens, in het kader van de energielening+, zijn:
1° de kredietnemer van de energielening+;
2° de bewoner van de te renoveren woning.
```

### flemish-energy-decree-2010 p-306f98a9b89c289a9f38de43 (cited by lk-306f98a9)

```text
De minister kan in het kader van de toepassing van de berekeningsmethode, vermeld in bijlage V tot en met bijlage XIII, kwaliteitseisen opleggen aan verslaggevers. De minister kan nadere regels bepalen betreffende hoe die eisen worden uitgevoerd. De minister kan tevens bepalen hoe de controles op die eisen worden uitgevoerd alsmede eisen bepalen waaraan de personen of organisaties die de controles uitvoeren moeten voldoen.
```

### flemish-energy-decree-2010 p-30d8f2b778771b519108a6e3 (context by lk-306f98a9)

```text
Telkens wanneer een energieprestatiecertificaat gemeenschappelijke delen wordt opgemaakt, bezorgt de aanvrager van het energieprestatiecertificaat een kopie van dit energieprestatiecertificaat gemeenschappelijke delen aan de eigenaars van elke gebouweenheid binnen het appartementsgebouw waarop het voormelde energieprestatiecertificaat betrekking heeft.
```

### flemish-energy-decree-2010 p-08869216514b6c99a32c8ff8 (context by lk-33d7b91e)

```text
§ 5. De minister kan voorzien in vrijstellingen van de voorwaarde in artikel 8.6.1, § 2, 1°, voor kandidaat-verslaggevers die reeds een erkenning hebben behaald in een van de andere gewesten of in een andere Europese lidstaat.
```

### flemish-energy-decree-2010 p-54e87fd1211c56b3e417f63d (cited by lk-33d7b91e)

```text
Om door het Vlaamse Gewest erkend te blijven als verslaggever in het kader van de energieprestatieregelgeving, volgt de verslaggever jaarlijks een vorming bij een door de minister erkende vormingsinstelling. Wanneer de verslaggever een rechtspersoon is, volgt elke persoon, vermeld in artikel 8.6.2, deze vorming. De minister legt de voorwaarden vast waaraan de verslaggever moet voldoen, zoals het minimumaantal te volgen uren en de toegestane vormingsactiviteiten.
De minister legt de voorwaarden vast waaraan een vormingsinstelling moet voldoen om voor erkenning in aanmerking te komen en kan specificeren hoe de vormingsinstellingen de gegevens van deelnemers en lesgevers aan het VEKA moeten bezorgen. De minister kan de termijn bepalen waarin het VEKA een erkenningsaanvraag moet behandelen.
De minister legt de voorwaarden vast waaraan de jaarlijkse vorming moet voldoen om voor behoud van erkenning van verslaggevers in aanmerking te komen. Die voorwaarden kunnen de nadere regels bevatten met betrekking tot de vorm, de inhoud en de duur van de vorming. Bij ingrijpende wijzigingen kan de minister bepalen dat de verslaggever een test moet afleggen over de kennis opgedaan tijdens de permanente vorming. De minister kan nadere regels bepalen betreffende de inhoud en de organisatie van deze test en kan de deelname aan de test afhankelijk stellen van de betaling van een retributie.
De erkenningsaanvraag wordt ingediend met het aanvraagformulier dat het VEKA ter beschikking stelt. De minister kan nadere regels bepalen met betrekking tot de inhoud van het aanvraagdossier.
De minister kan nadere voorwaarden bepalen waaraan de vormingsinstelling moet voldoen als de erkenning is verkregen. Daaronder valt minstens de verplichte melding van elke wijziging in de gegevens van het aanvraagdossier van de erkende vormingsinstelling voor permanente vorming. De minister kan ook termijnen bepalen waarin het VEKA de gemelde wijzigingen moet behandelen en waarin het VEKA kan beslissen of de erkenning wordt opgeschort. De erkenning van de vormingsinstelling voor de permanente vorming kan door het VEKA worden opgeschort als zonder voorafgaande melding wordt afgeweken van de gegevens uit het aanvraagdossier of als de vormingsinstelling de instructies van het VEKA met betrekking tot de permanente vorming niet opvolgt.
De minister kan voorzien in afwijkingen van de voorwaarde, vermeld in artikel 8.6.3, § 1, voor verslaggevers die door langdurige ziekte (minstens drie maanden aansluitend) of bevallingsrust gedurende een aantal maanden geen activiteiten kunnen uitoefenen als verslaggever.
```

### flemish-energy-decree-2010 p-66f868e1908a9c0c3965d05c (context by lk-33d7b91e)

```text
Bij nieuw op te richten gebouwen met een totale bruikbare vloeroppervlakte van meer dan 1000 m2, dient de bouwheer uiterlijk één maand na de indiening van de aanvraag voor een stedenbouwkundige vergunning of een omgevingsvergunning voor stedenbouwkundige handelingen of na de melding een EPB-haalbaarheidsstudie in bij het VEKA.
Voor nieuw op te richten gebouwen met een totale bruikbare vloeroppervlakte kleiner dan 1000 m2 geldt de algemene haalbaarheidsstudie die voor het hele Vlaamse Gewest wordt opgesteld. De minister legt die algemene haalbaarheidsstudie vast.
```

### flemish-energy-decree-2010 p-cea9718b9d51d70189c5fb6a (context by lk-3d4a9b70)

```text
§ 4. De volledige aanvraag van de premie wordt uiterlijk negen maanden na de datum van de indienstname ingediend bij het VEKA aan de hand van een elektronisch aanvraagformulier dat ter beschikking wordt gesteld op de website van de Vlaamse Overheid. De datum van de indienstname is de datum van het AREI-keuringsverslag. Op het elektronisch aanvraagformulier worden in elk geval de EAN-code, het adres waarop de stationaire installatie voor elektrochemische opslag van elektriciteit is geïnstalleerd, de contactgegevens van de aanvrager en het rekeningnummer waarop de premie wordt uitbetaald vermeld.
Bij het elektronisch aanvraagformulier, vermeld in het eerste lid, worden minstens de volgende documenten gevoegd:
1° een kopie van de gedateerde factuur of van het leasecontract, eventueel aangevuld met andere documenten, waaruit het onderscheid blijkt tussen de kosten, vermeld in paragraaf 2, tweede en derde lid, enerzijds en eventuele andere kosten anderzijds;
2° een kopie van het elektrisch keuringsattest;
3° een verklaring op eer waarin de elektrotechnisch installateur verklaart over welke type batterij het gaat, de bruikbare capaciteit ervan, de investeringskost van de stationaire installatie voor elektrochemische opslag zoals vermeld in paragraaf 2, indien van toepassing de kostprijs van de hybride omvormer, en dat er een tweerichtingscommunicatie-interface aanwezig is.
Het VEKA behandelt de aanvragen in de volgorde waarin ze worden ingediend. De premies worden toegekend tot het budget voor het betreffende kalenderjaar in kwestie is opgebruikt.
Als op 1 maart premieaanvragen zijn aangemeld voor meer dan 25 percent van het in de begroting beschikbaar gestelde budget, of als op 1 mei premieaanvragen zijn aangemeld voor meer dan 50 percent van het in de begroting beschikbaar gestelde budget, of als op 1 augustus premieaanvragen zijn aangemeld voor meer dan 75 percent van het in de begroting beschikbaar gestelde budget, kan de minister op basis van een cijfermatig onderbouwde evaluatie besluiten het premiebedrag of het premieplafond voor toekomstige premieaanvragen gedurende het lopende jaar verlagen.
Voor toepassing van elk premiejaar of -periode bepaalt de datum van de indienstname, vermeld in het eerste lid, het premiebedrag en de premievoorwaarden die voor dat premiejaar of -periode van toepassing zijn.
Voor installaties die in dienst zijn genomen in 2021, bepaalt, in afwijking van het vijfde lid, de datum van de eerste volledige aanvraag, vermeld in het eerste lid, het premiebedrag en de premievoorwaarden die voor dat premiejaar of -periode van toepassing zijn.
In afwijking van het eerste lid kan voor stationaire installaties voor elektrochemische opslag van elektriciteit die in 2021 in gebruik werden genomen de volledige aanvraag van de premie, vermeld in het eerste lid, uiterlijk vijftien maanden na de datum van de indienstname worden ingediend bij het VEKA.
```

### flemish-energy-decree-2010 p-54e038c3de83a30a046b07e8 (context by lk-3d9c82d5)

```text
§ 1. De energieaudit onderneming voldoet aan al de volgende voorwaarden:
1° de energieaudit onderneming is gebaseerd op actuele, gemeten en traceerbare operationele gegevens betreffende het energiegebruik en de belastingsprofielen voor elektriciteit;
2° de energieaudit onderneming omvat een gedetailleerd overzicht van het energiegebruiksprofiel van gebouwen of groepen gebouwen, industriële processen of installaties, met inbegrip van vervoer;
3° de energieaudit onderneming bouwt zoveel mogelijk voort op een analyse van levenscycluskosten, in plaats van simpele terugverdienperioden, om rekening te houden met langetermijnbesparingen, residuele waarden van langetermijninvesteringen in discontopercentages;
4° de energieaudit onderneming is proportioneel en voldoende representatief om de vorming van een betrouwbaar beeld van de totale energieprestaties en de betrouwbare bepaling van de belangrijkste punten ter verbetering mogelijk te maken.
```

### flemish-energy-decree-2010 p-3d9c82d546a37dd893aeaccc (cited by lk-3d9c82d5)

```text
§ 2. De energieaudit onderneming bevat minstens al de volgende elementen:
1° een technische beschrijving van de vestiging;
2° het gemeten jaarlijkse energiegebruik;
3° de naam en het adres van de energiedeskundige(n) die betrokken is of zijn bij het opstellen van de energieaudit onderneming;
4° de resultaten van een analyse van de verdeling van het gemeten jaarlijks energiegebruik over de verschillende energiegebruikers binnen de vestiging en de identificatie van mogelijke maatregelen om het energiegebruik te verminderen;
5° een oplijsting van de maatregelen, vermeld in punt 4° ;
6° de volgende elementen voor elk van de maatregelen, vermeld in punt 4° en 5° :
a) een technische beschrijving;
b) de investeringskosten;
c) de jaarlijkse exploitatiekosten;
d) de verwachte energiebesparing;
e) de jaarlijkse financiële opbrengst door de energiebesparing;
f) de terugverdientijd;
g) de interne rentevoet na belastingen;
7° een lijst van alle maatregelen die conform de gegevens, vermeld in punt 6°, een interne rentevoet van minstens 13% na belastingen hebben;
8° een chronologisch stappenplan met timing tot implementatie van alle maatregelen, vermeld in punt 7°, volgens de tijdslimieten, vermeld in paragraaf 4.
```

### flemish-energy-decree-2010 p-519122bbe2a53caaeb48415c (context by lk-3d9c82d5)

```text
§ 3. Het VEKA stelt een sjabloon van de energieaudit onderneming ter beschikking.
```

### flemish-energy-decree-2010 p-5a5ed49797f116a9d5936511 (context by lk-4137d318)

```text
...
```

### flemish-energy-decree-2010 p-4137d31837857678c1c56bf4 (cited by lk-4137d318)

```text
§ 1. Elke elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit legt jaarlijks voor 1 februari aan het VEKA een ontwerp-REG-rapport voor over de uitvoering van de verplichtingen, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2 en artikel 6.4.1/7 tot en met 6.4.1/10 en artikel 12.3.29, alsook de verplichting tot uitbetaling van de tegemoetkomingen, berekend volgens artikel 5.191, voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 4° en 7°, van het Besluit Vlaamse Codex Wonen van 2021, van het voorafgaande kalenderjaar. De minister legt vast welke gegevens in dat ontwerp-REG-rapport opgenomen worden.
Voor de rapportering over de uitvoering van de verplichtingen, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, in het voorafgaande kalenderjaar alsook voor de rapportering over de tegemoetkomingen, berekend volgens artikel 5.191, voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 4° en 7°, van het Besluit Vlaamse Codex Wonen van 2021, maakt de elektriciteitsdistributienetbeheerder gebruik van de rapporteringsmodule van het unieke loket. De minister legt vast welke gegevens moeten worden gerapporteerd via de rapporteringsmodule van het unieke loket.
De minister kan bijkomende rapporteringsverplichtingen opleggen aan de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit naast het samenvattende rapport over de uitvoering van de verplichtingen door de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit in het voorafgaande kalenderjaar, vermeld in het eerste en tweede lid. De minister legt vast op welke manier aan die rapporteringsverplichtingen moet worden voldaan.
Het VEKA kan bijkomende inlichtingen en gegevens opvragen die nodig zijn voor de uitvoering van de controle.
```

### flemish-energy-decree-2010 p-fcd4f28435de16d6758d8d10 (context by lk-4137d318)

```text
§ 2. Het VEKA beoordeelt voor 1 april het ingediende ontwerp-REG-rapport, vermeld in paragraaf 1, en stelt vast of de verplichtingen, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2 en artikel 6.4.1/7 tot en met 6.4.1/10 en artikel 12.3.29, alsook de verplichting tot uitbetaling van de tegemoetkomingen, berekend volgens artikel 5.191, voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 4° en 7°, van het Besluit Vlaamse Codex Wonen van 2021, al dan niet zijn nageleefd door de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit.
Als het VEKA binnen die termijn geen beslissing meedeelt, wordt het ontwerp-REG-rapport goedgekeurd.
Het goedgekeurde ontwerp-REG-rapport wordt bewaard in de databank voor premies en subsidies, vermeld in artikel 12.4.1 van het Energiedecreet van 8 mei 2009.
Als de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit het oneens is met de beslissing van het VEKA, kan hij binnen dertig kalenderdagen na de kennisgeving de minister met een aangetekende brief op de hoogte brengen van zijn tegenargumenten. Als de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit bij het verstrijken van die termijn geen tegenargumenten heeft geformuleerd, wordt de beslissing als definitief beschouwd.
De minister neemt binnen dertig kalenderdagen na de kennisgeving van de tegenargumenten van de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit een definitieve beslissing over de onderwerpen waarvoor de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit tegenargumenten heeft geformuleerd. De door de minister genomen beslissingen worden toegepast. Als de minister binnen de termijn van dertig kalenderdagen geen beslissing neemt, worden de tegenargumenten van de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit goedgekeurd.
De minister legt jaarlijks per mededeling aan de Vlaamse Regering een samenvattend rapport voor over de uitvoering van de verplichtingen door de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit in het voorafgaande kalenderjaar.
```

