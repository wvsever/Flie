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
  "seconds": 8.4,
  "detail": "run by the remote factory executor at 3205461780bab2bf7f80fb2e79e6c0798892f1be"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.3,
  "detail": "run by the remote factory executor at 3205461780bab2bf7f80fb2e79e6c0798892f1be"
 }
]
```

## lk-9bbba7ec-f92c-456f-a8df-e8bdb6460144

- inputSha256: `ebe3390ce4c3fde0aa2dbaa356f2ffc617214e47c9af865b90f1cc68eced21b3`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-b5893fc3b2254fd03d09a5c2 (context), flemish-energy-decree-2009/p-375cd6f67c1d59845623ff15 (cited), flemish-energy-decree-2009/p-20805244c5a07ee3722284c1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9bbba7ec-f92c-456f-a8df-e8bdb6460144","kind":"financial","title":"Network disturbance damage compensation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-375cd6f67c1d59845623ff15","versionId":"1230881","versionStart":"2015-01-01","quote":"De netbeheerder is de netgebruiker die aangesloten is op zijn net in overeenstemming met de wettelijke bepalingen vergoeding verschuldigd van de schade die de netgebruiker leed als gevolg van een storing, behoudens andersluidende contractuele bepalingen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-375cd6f67c1d59845623ff15","versionId":"1230881","versionStart":"2015-01-01","quote":"De vergoeding kan echter niet meer bedragen dan 2.000.000 euro per incident, voor het geheel van de schadegevallen. Als het totale bedrag van de schadevergoedingen dat maximumbedrag overschrijdt, is de schadevergoeding die verschuldigd is aan elke netgebruiker naar evenredigheid beperkt. Dit maximumbedrag geldt niet voor schade aan personen."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-375cd6f67c1d59845623ff15","versionId":"1230881","versionStart":"2015-01-01","quote":"De netbeheerder wordt in overeenstemming met de wettelijke bepalingen in de rechten van de netgebruiker gesteld ten opzichte van de veroorzaker van de storing, voor de door hem betaalde vergoeding met toepassing van dit artikel."}],"actor":{"text":"Network operator","evidenceIds":["e1","e2","e3"]},"action":{"text":"Compensate damage suffered by a legally connected network user due to a disturbance, subject to contractual derogation and the aggregate incident cap; acquire the user's rights against the party causing the disturbance for compensation paid.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Network user connected in accordance with statutory provisions; damage resulting from disturbance.","evidenceIds":["e1","e2","e3"]}],"exceptions":[{"text":"Contrary contractual provisions may apply. The stated incident cap does not apply to personal injury.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"EUR 2 million aggregate per incident; proportional reduction if aggregate claims exceed the cap.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 4.1.11/1. Read with other liability provisions; verify applicable version and contractual terms.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-9ca97270-1a78-4711-9ae3-41151a142601

- inputSha256: `b6ad42a31343ef3c754960c610611a52f5b3c6816572d27e3867001aed6a9bf1`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-015ba4ef1d176127ac39f763 (context), flemish-energy-decree-2009/p-5aa63f91c8be656eba039dbe (cited), flemish-energy-decree-2009/p-fbcebeb72d3b93d14c0af064 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9ca97270-1a78-4711-9ae3-41151a142601","kind":"reference","title":"One-time retrospective prosumer tariff adjustment","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-5aa63f91c8be656eba039dbe","versionId":"1507483","versionStart":"2025-01-01","quote":"In afwijking van artikel 4.1.30, § 4, kan de Vlaamse Nutsregulator eenmalig de tariefmethodologie en de elektriciteitsdistributietarieven met terugwerkende kracht aanpassen om te verhinderen dat aan prosumenten tweemaal elektriciteits- distributienettarieven worden aangerekend voor hetzelfde gebruik van het elektriciteitsdistributienet, zoals is ontstaan als gevolg van arrest nr. 5/2021 van 14 januari 2021 van het Grondwettelijk Hof."}],"actor":{"text":"Flemish Utilities Regulator","evidenceIds":["e1"]},"action":{"text":"May adjust tariff methodology and electricity distribution tariffs once retrospectively to prevent duplicate charging of prosumers for same network usage arising from specified Constitutional Court judgment.","evidenceIds":["e1"]},"limitations":["Article 15.3.5/23. assigned blocks 1–1. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-9d3139a2-6af2-41df-b9e0-57b037c4f972

- inputSha256: `dd56a19ed55724c062cc50323150fefcbee2241c5a2567252d9797683e55cfb0`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-66a0edf05becc1915f8f41a8 (context), flemish-energy-decree-2009/p-3684105e16f48011aa3ed40a (cited), flemish-energy-decree-2009/p-119771e54b8b65bab1cd841a (context), flemish-energy-decree-2010/p-526ebff5237d81539f6cb1ae (context), flemish-energy-decree-2010/p-715b52d951325de4ee08a2e6 (cited), flemish-energy-decree-2010/p-4564493775c1c64a44f3c9fc (context), flemish-energy-decree-2010/p-eead70fd32cd38618467da73 (context), flemish-energy-decree-2010/p-35c601bef69a7465d227c02c (cited), flemish-energy-decree-2010/p-d2a82d8e0bbec70cb039787d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d3139a2-6af2-41df-b9e0-57b037c4f972","kind":"reference","title":"Flemish rooftop PV statutory enabling power and consumption thresholds","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3684105e16f48011aa3ed40a","versionId":"1540854","versionStart":"2026-03-21","quote":"De Vlaamse Regering kan de natuurlijke persoon of rechtspersoon die de eigenaar, erfpachter of opstalhouder van een gebouw is, verplichten om op een deel of het geheel van de dakoppervlakte fotovoltaïsche zonnepanelen te installeren."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-3684105e16f48011aa3ed40a","versionId":"1540854","versionStart":"2026-03-21","quote":"De Vlaamse Regering kan met betrekking tot die verplichting de nadere modaliteiten vastleggen met betrekking tot het te installeren vermogen, de technische vereisten en de randvoorwaarden met betrekking tot de termijn waarbinnen de plaatsing ervan gebeurt."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-3684105e16f48011aa3ed40a","versionId":"1540854","versionStart":"2026-03-21","quote":"De verplichting, vermeld in het eerste lid, is dan van toepassing op de eigenaar, erfpachter of opstalhouder van gebouwen met op jaarbasis een afgenomen brutohoeveelheid elektriciteit van meer dan 1 GWh."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-3684105e16f48011aa3ed40a","versionId":"1540854","versionStart":"2026-03-21","quote":"Vanaf 1 januari 2026 geldt een drempel waarde van minimaal 100 MWh."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-3684105e16f48011aa3ed40a","versionId":"1540854","versionStart":"2026-03-21","quote":"In afwijking van het tweede lid is de verplichting, vermeld in het eerste lid, van toepassing op gebouwen van publieke organisaties met op jaarbasis een afgenomen brutohoeveelheid elektriciteit met een drempelwaarde van minimaal 500 MWh. Tussen 1 januari 2023 en 31 december 2025 kan de Vlaamse Regering deze drempel waarde verlagen naar minimaal 250 MWh."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-715b52d951325de4ee08a2e6","versionId":"1536384","versionStart":"2026-04-16","quote":"Uiterlijk op 1 april 2026 worden fotovoltaïsche zonnepanelen in dienst genomen op de gebouwen die aangesloten zijn op een afnamepunt met een afgenomen brutohoeveelheid elektriciteit van meer dan 1 GWh tijdens het kalenderjaar 2021 of het kalenderjaar 2022."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-715b52d951325de4ee08a2e6","versionId":"1536384","versionStart":"2026-04-16","quote":"Als op een afnamepunt de afgenomen brutohoeveelheid elektriciteit pas vanaf het kalenderjaar 2023 meer dan 1 GWh bedraagt, worden uiterlijk op 1 januari van het vierde kalenderjaar dat volgt op het kalenderjaar waarin de afgenomen brutohoeveelheid elektriciteit op een afnamepunt 1 GWh overschrijdt, fotovoltaïsche zonnepanelen in dienst genomen."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-35c601bef69a7465d227c02c","versionId":"1536390","versionStart":"2026-04-16","quote":"Als op een afnamepunt de afgenomen brutohoeveelheid elektriciteit vanaf het kalenderjaar 2026 meer dan 100 MWh bedraagt, worden uiterlijk op 1 januari van het vierde kalenderjaar dat volgt op het kalenderjaar waarin de afgenomen brutohoeveelheid elektriciteit op een afnamepunt 100 MWh overschrijdt, fotovoltaïsche zonnepanelen in dienst genomen."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-35c601bef69a7465d227c02c","versionId":"1536390","versionStart":"2026-04-16","quote":"Uiterlijk op 1 april 2026 worden fotovoltaïsche zonnepanelen in dienst genomen op de gebouwen die aangesloten zijn op een afnamepunt met een afgenomen brutohoeveelheid elektriciteit van meer dan 250 MWh tijdens het kalenderjaar 2021 of het kalenderjaar 2022."},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-35c601bef69a7465d227c02c","versionId":"1536390","versionStart":"2026-04-16","quote":"Als op een afnamepunt de brutohoeveelheid elektriciteit pas vanaf het kalenderjaar 2023 meer dan 250 MWh bedraagt, worden uiterlijk op 1 januari van het vierde kalenderjaar dat volgt op het kalenderjaar waarin de afgenomen bruto hoeveelheid elektriciteit op een afnamepunt 250 MWh overschrijdt, fotovoltaïsche zonnepanelen in dienst genomen."}],"actor":{"text":"Owner, emphyteutic lessee or building-right holder of a building within the statutory scope.","evidenceIds":["e1"]},"action":{"text":"Article 7.7.3 §1 empowers the Flemish Government to impose rooftop PV installation obligations and set detailed modalities. It defines a general annual gross withdrawal above 1 GWh and a separate public-organisation threshold framework; the thresholds and deadlines actually used must be read with the implementing Energiebesluit.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The implementing order uses gross electricity withdrawal per withdrawal point (afnamepunt), not each building independently. General cohort: >1 GWh in 2021 or 2022, or first exceedance from 2023. Public-sector section has separate cohorts, including >250 MWh in 2021/22 and >100 MWh from 2026; check sole public-organisation ownership under art. 6.7.6 (existing lk-9934b851-0df1-4f09-87f4-30d6aff14bdf).","evidenceIds":["e6","e7","e8","e9"]}],"timing":[{"text":"Initial deadline 1 April 2026 for qualifying 2021/22 reference years. General >1 GWh first exceedance from 2023, public >250 MWh first exceedance from 2023 under that cohort, and public >100 MWh from 2026: 1 January of the fourth following calendar year, subject to the applicable public/general scope, reference history and exceptions. Do not restart an existing deadline when a lower threshold begins.","evidenceIds":["e6","e7","e8","e9","e10"]}],"quantities":[{"text":"Decree framework: general >1 GWh; public minimum threshold 500 MWh with power to lower to 250 MWh in 2023–2025, and minimum 100 MWh from 2026.","evidenceIds":["e3","e5","e4"]},{"text":"Operative initial withdrawal tests are strict exceedances (>1 GWh generally; >250 MWh and >100 MWh for the specified public cohorts), not inclusive minimum tests.","evidenceIds":["e6","e7","e8","e9"]}],"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026, as indexed. Verify authentic, current version and special implementing provisions.","Enabling reference, not a complete operative compliance rule. Determine the applicable public/general section, earlier public 250 MWh cohorts, reference-year history, initial averaging and no-consumption caveat, later exemptions and restart conditions in arts. 6.7.5/1 and 6.7.10/1, roof-area changes, joint liability/insolvency, actual eligible renewable options, power and injection caps, and deferral conditions before computing a deadline or installation size. Article 6.7.10/1 §1 has materially different public-sector eligibility/start percentage formulations; keep that exemption interpretation unknown pending authoritative clarification. No automatic obligation for a contractor.","Independent review required. No executable rule; empty collections do not imply absence.","Public >250 MWh first-exceedance deadline now stated directly; the precise interaction of the public cohorts, subsequent exemption/restart and reference-year calculation remains outside this enabling/initial deadline claim."]}
```

## lk-a2469872-6129-49b0-96ba-49db031621da

- inputSha256: `43eff800c5ce19c5535d62cae76cd9c3cca46393561caf08a1d9f81e7345d6a8`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-df7bd9f546d80b2727483208 (context), flemish-energy-decree-2009/p-cea414bdd86ab9f6363d5af7 (cited), flemish-energy-decree-2009/p-7e65f209c2a3d0345de9a3cd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a2469872-6129-49b0-96ba-49db031621da","kind":"obligation","title":"Meter data security and personal-data protection","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-cea414bdd86ab9f6363d5af7","versionId":"1409314","versionStart":"2020-12-05","quote":"De Vlaamse Regering kan uitzonderingen bepalen voor multifunctionele gebouwen en voor de gevallen waarin het technisch niet haalbaar of niet kostenefficiënt is om een dergelijke meter te installeren. De Vlaamse Regering bepaalt aan welke voorwaarden de meters moeten voldoen. De partijen die via dit decreet en de uitvoeringsbesluiten ervan toegang krijgen tot de gegevens van de meters, zorgen ervoor dat de dataveiligheid op elk moment gegarandeerd wordt en dat voldaan wordt aan de de regelgeving over de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens."}],"actor":{"text":"Parties granted access to meter data under the decree and implementing provisions","evidenceIds":["e1"]},"action":{"text":"Ensure data security at all times and comply with rules protecting natural persons in personal-data processing.","evidenceIds":["e1"]},"conditions":[{"text":"Access to meter data under the decree and its implementing provisions.","evidenceIds":["e1"]}],"timing":[{"text":"At all times.","evidenceIds":["e1"]}],"limitations":["Article 4/1.2.2 §3. Does not independently grant Flie or a contractor a right of access; assess legal basis and role separately.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-a268f6a4-6dd8-40e6-a327-b5ced2e4a95c

- inputSha256: `526aaf601f428133e1efd046d257af6f309858748853f17c66000b4f78a1b040`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-ec2e7e92ddaafb741e8fe41c (context), flemish-energy-decree-2009/p-d084547c0ac56381162fe3ad (cited), flemish-energy-decree-2009/p-fe6395be419e2e5ca84d71dd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a268f6a4-6dd8-40e6-a327-b5ced2e4a95c","kind":"reference","title":"EPB reporter ventilation supply measurement at control","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-d084547c0ac56381162fe3ad","versionId":"1490046","versionStart":"2023-12-17","quote":"Vtoevoer, aangifte het in de EPB-aangifte opgegeven totale toevoerdebiet voor die ruimte, in m3/h;"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-d084547c0ac56381162fe3ad","versionId":"1490046","versionStart":"2023-12-17","quote":"Vtoevoer, vastgesteld het bij controle vastgestelde totale toevoerdebiet voor die ruimte, bepaald zoals hieronder nader vastgesteld, in m3/h."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-d084547c0ac56381162fe3ad","versionId":"1490046","versionStart":"2023-12-17","quote":"Bij de vaststelling bij controle van het totale toevoerdebiet voor een ruimte gelden de volgende regels:"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-d084547c0ac56381162fe3ad","versionId":"1490046","versionStart":"2023-12-17","quote":"° Er wordt gesommeerd over alle luchttoevoervoorzieningen in die ruimte."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-d084547c0ac56381162fe3ad","versionId":"1490046","versionStart":"2023-12-17","quote":"° Als het toevoerdebiet met buitenlucht gerealiseerd moet worden, wordt er echter alleen gesommeerd over de toevoervoorzieningen die buitenlucht binnenbrengen."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-d084547c0ac56381162fe3ad","versionId":"1490046","versionStart":"2023-12-17","quote":"° Als de regelkarakteristieken van een regelbare toevoeropening niet voldoen aan de gestelde eisen, dan wordt het toevoerdebiet gelijkgesteld aan nul voor de opening."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-d084547c0ac56381162fe3ad","versionId":"1490046","versionStart":"2023-12-17","quote":"° Het debiet van regelbare doorstroomopeningen wordt niet meegerekend."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-d084547c0ac56381162fe3ad","versionId":"1490046","versionStart":"2023-12-17","quote":"° Het debiet van een spleet onder een deur, in m3/h, wordt gegeven door:"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-d084547c0ac56381162fe3ad","versionId":"1490046","versionStart":"2023-12-17","quote":"3600 . Aspleet, vastgesteld voor een drukverschil van 2 Pa"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-d084547c0ac56381162fe3ad","versionId":"1490046","versionStart":"2023-12-17","quote":"8000 . Aspleet, vastgesteld voor een drukverschil van 10 Pa"},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-d084547c0ac56381162fe3ad","versionId":"1490046","versionStart":"2023-12-17","quote":"Aspleet, vastgesteld de bij controle vastgestelde sectie van de deurspleet, in m2."},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-d084547c0ac56381162fe3ad","versionId":"1490046","versionStart":"2023-12-17","quote":"° Indien in een ruimte met residentiële bestemming er verplichte afvoer rechtstreeks naar buiten is, dan worden voor de bepaling van het toevoerdebiet enkel de doorstroomopeningen (inclusief spleten van binnendeuren) beschouwd. Als de verticale scheidingsconstructies van de ruimte echter alleen grenzen aan een garage, een gemeenschappelijke gang of trappenhuis, een huisvuilkoker of verzamelruimte voor huisvuil, een liftkoker, een stookplaats, een gasmeterruimte of een brandstofopslagplaats, dan worden voor de bepaling van het toevoerdebiet ook andere toevoeropeningen beschouwd."}],"actor":{"text":"Authority calculating administrative fine for EPB reporter","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]},"action":{"text":"Determine observed supply flow by summing eligible supply provisions, only outdoor-air provisions if required; set noncompliant adjustable supply opening flow to zero and exclude adjustable transfer opening flow; apply specified residential room selection and exceptions.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]},"quantities":[{"text":"Door gap flow 3,600 times observed gap area in m2 at 2 Pa or 8,000 times area at 10 Pa, in m3/h.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]}],"limitations":["Annex part 2 supply-flow measurement rules; not the complete fine formula.","Archived wording only; verify authentic publication, operative dates, cross-references, calculation notation, units and implementing provisions. Evidence extraction preserves flattened text, not mathematical layout. Independent legal and technical review required; not an executable rule."]}
```

## lk-a2bb5489-4344-4934-9ac8-a2b8017c3d3b

- inputSha256: `244e468e7b34bce23026db9e4b8ab1dcfc7a0f3139400d2dc9f26ec73b9f483c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-ac7b6205303a0c239b869569 (context), flemish-energy-decree-2009/p-825cb6ff052f0bb67672f56b (cited), flemish-energy-decree-2009/p-73726890726178f5fbbe549b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a2bb5489-4344-4934-9ac8-a2b8017c3d3b","kind":"financial","title":"Post-2012 renewable electricity certificates and mandatory PV exclusion","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-825cb6ff052f0bb67672f56b","versionId":"1490020","versionStart":"2023-12-17","quote":"§ 2. Wat installaties betreft die elektriciteit opwekken uit hernieuwbare energiebronnen met startdatum vanaf 1 januari 2013 en gelegen in het Vlaamse Gewest, worden groenestroomcertificaten toegekend aan de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-825cb6ff052f0bb67672f56b","versionId":"1490020","versionStart":"2023-12-17","quote":"In afwijking van het eerste lid worden, als het fotovoltaïsch zonne-energiesysteem in aanmerking komt om te voldoen aan de verplichting, vermeld in artikel 11.1.3, geen groenestroomcertificaten toegekend voor de opwekking van de hoeveelheid elektriciteit uit zonne-energie die nodig is om aan die voorwaarde te voldoen. Voor de hoeveelheid elektriciteit die door het fotovoltaïsche zonne-energiesysteem wordt geproduceerd bovenop de hoeveelheid die nodig is om aan die verplichting, vermeld in artikel 11.1.3, te voldoen, worden wel groenestroomcertificaten toegekend."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-825cb6ff052f0bb67672f56b","versionId":"1490020","versionStart":"2023-12-17","quote":"Een installatie met startdatum vanaf 1 januari 2013 krijgt enkel groenestroomcertificaten gedurende de afschrijvingsperiode die in de berekeningsmethodiek van de onrendabele top voor die hernieuwbare energietechnologie wordt gehanteerd."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-825cb6ff052f0bb67672f56b","versionId":"1490020","versionStart":"2023-12-17","quote":"Het aantal groenestroomcertificaten dat wordt toegekend voor elke 1 000 kWh elektriciteit die wordt opgewekt uit hernieuwbare energiebronnen in installaties met startdatum vanaf 1 januari 2013, is gelijk aan 1, vermenigvuldigd met de van toepassing zijnde bandingfactor."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-825cb6ff052f0bb67672f56b","versionId":"1490020","versionStart":"2023-12-17","quote":"De Vlaamse Regering kan de toekenning van groenestroomcertificaten ook beperken op basis van het aantal vollasturen die gehanteerd worden in de berekeningsmethodiek van de onrendabele top voor die hernieuwbare energietechnologie. De Vlaamse Regering kan daarnaast voor nieuwe installaties en verlengingsaanvragen met betrekking tot de periodes, vermeld in artikel 7.1.1, § 1, vierde en vijfde lid, van bestaande installaties het aantal groenestroomcertificaten begrenzen tot een bepaalde hoeveelheid groenestroomcertificaten."}],"actor":{"text":"Owner of production installation or designated person; Flemish Government","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Award eligible renewable electricity certificates during depreciation period used in funding-gap methodology; exclude PV production quantity needed to satisfy article 11.1.3 obligation while permitting certificates for excess eligible production.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Installation in Flemish Region; start date from 1 January 2013.","evidenceIds":["e1","e2","e3","e4","e5"]}],"exceptions":[{"text":"Government may limit awards based on full-load hours and specified certificate caps.","evidenceIds":["e1","e2","e3","e4","e5"]}],"quantities":[{"text":"One multiplied by applicable banding factor per 1,000 kWh.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Article 7.1.1.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-a3c4b8cb-560c-4efa-bb02-168685f09a91

- inputSha256: `25f17acb3fb3cd90a006e868985fd5612723cbc3a90ab0a482baec38b3e16e09`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-7ccb9a88c6fd8b00800eded5 (context), flemish-energy-decree-2009/p-c867e7873f042048fe7b4aaa (cited), flemish-energy-decree-2009/p-4401169bac2bcbdf9ef1d677 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a3c4b8cb-560c-4efa-bb02-168685f09a91","kind":"financial","title":"Network operator compensation for personal-data breach damage","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-c867e7873f042048fe7b4aaa","versionId":"1375226","versionStart":"2019-06-21","quote":"Onverminderd de toepassing van artikel 82 van de algemene verordening gegevensbescherming is de netbeheerder aan de betrokkene vergoeding verschuldigd van de schade die de betrokkene lijdt als gevolg van een inbreuk in verband met de persoonsgegevens die de netbeheerder beheert, valideert en bewaart. De betrokkene dient hiervoor enkel de schade en het oorzakelijk verband tussen de inbreuk en de schade te bewijzen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-c867e7873f042048fe7b4aaa","versionId":"1375226","versionStart":"2019-06-21","quote":"De netbeheerder wordt in de rechten van de betrokkene gesteld ten opzichte van de veroorzaker van de inbreuk, voor de vergoeding die hij heeft betaald met toepassing van dit artikel."}],"actor":{"text":"Network operator","evidenceIds":["e1","e2"]},"action":{"text":"Compensate data subject for damage resulting from breach of personal data the operator manages, validates and stores; data subject must prove damage and causal link; operator is subrogated against breach causer for compensation paid.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Damage from breach of personal data within specified operator scope.","evidenceIds":["e1","e2"]}],"limitations":["Article 4.1.11/6. Without prejudice to GDPR article 82; verify applicable version and liability facts.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-a57ad1e6-aa53-46f2-ade9-900a45b7f4d0

- inputSha256: `32b95cbf456ec54a9555cb81128459b492e4d8d865ee051f675b1990f6eecc2d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-f19bbe04f3a608980dd66e0b (context), flemish-energy-decree-2009/p-087d19dd62d67cb0224086aa (cited), flemish-energy-decree-2009/p-1dd889999a5643fed6bf7dd0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a57ad1e6-aa53-46f2-ade9-900a45b7f4d0","kind":"deadline","title":"Combined electricity or gas domain and planning permit procedure","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-087d19dd62d67cb0224086aa","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"§ 2. In afwijking van de procedure, vermeld in paragraaf 1, wordt, als voor de geplande werkzaamheden, vermeld in paragraaf 1, zowel een domeintoelating als een omgevingsvergunning voor stedenbouwkundige handelingen nodig is, de aanvraag tot het verkrijgen van een domeintoelating samengevoegd met de aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen. Beide aanvragen worden samen ingediend bij het vergunningverlenende bestuursorgaan."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-087d19dd62d67cb0224086aa","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"Het vergunningverlenende bestuursorgaan verzoekt binnen tien dagen na de ontvangst van de aanvraag elke domeinbeheerder van de gemeentewegen of elke domeinbeheerder op het openbaar domein van wie het geplande traject loopt of de werkzaamheden gepland zijn om een domeintoelating, als vermeld in paragraaf 1, te verlenen of af te wijzen. De door het verzoek gevatte domeinbeheerders brengen hun beslissing ter kennis van het vergunningverlenende bestuursorgaan, rekening houdend met volgende regelingen :"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-087d19dd62d67cb0224086aa","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"1° indien de vergunningsaanvraag onderworpen is aan een openbaar onderzoek, voorzien in het decreet van 25 april 2014 betreffende de omgevingsvergunning, wordt de beslissing ter kennis gebracht aan het vergunningverlenende bestuursorgaan binnen een termijn van dertig dagen, die ingaat de dag na deze waarop het openbaar onderzoek werd afgesloten;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-087d19dd62d67cb0224086aa","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"2° in alle andere gevallen, wordt de beslissing ter kennis gebracht binnen een termijn van dertig dagen, ingaand de dag na deze van de ontvangst van het verzoek. Deze termijn kan door de domeinbeheerder eenmalig gemotiveerd worden verlengd met vijftien dagen."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-087d19dd62d67cb0224086aa","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"Als de domeinbeheerder binnen de termijn, vermeld in het tweede lid, geen beslissing neemt, wordt de aanvraag tot het verkrijgen van de domeintoelating geacht te zijn toegestaan."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-087d19dd62d67cb0224086aa","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"De beslissingen over het al dan niet verlenen van de domeintoelatingen en de omgevingsvergunning worden door het vergunningverlenende bestuursorgaan ter kennis gebracht van de aanvrager met een aangetekende brief of enige andere vorm van beveiligde zending, vermeld in artikel 2, 2°, van het decreet van 25 april 2014 betreffende de omgevingsvergunning."}],"actor":{"text":"Applicant, permit-granting authority and affected domain managers","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Submit both applications together when both permits are needed; authority requests domain decisions and communicates decisions by registered or otherwise secure delivery.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Planned works under article 4.1.27 §1 require both domain authorisation and environmental permit for urban planning acts.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"exceptions":[{"text":"If domain manager does not decide within the applicable period, domain authorisation is deemed granted; this does not establish grant of the environmental permit.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"timing":[{"text":"Authority requests decisions within 10 days of receipt; decision notification within 30 days from day after public inquiry ends, or otherwise day after request received; latter period may be extended once by reasoned 15 days.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Article 4.1.27 §2. Verify valid application, procedural triggers, implementing rules and exact counting; do not infer permission to begin works.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-aa25d240-0e61-4c64-8534-72c82f2134ac

- inputSha256: `684dd6821a4d3edeed708f8d62a33a3d26eeae2bf067501ebe0d84df363c75fa`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-65ae929f04e78370c3b46753 (context), flemish-energy-decree-2009/p-3b2c95046670002285af0e04 (cited), flemish-energy-decree-2009/p-a5f6bb7c19b6c336645e7c0b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aa25d240-0e61-4c64-8534-72c82f2134ac","kind":"exception","title":"Safety-based removal of trees near utility lines","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3b2c95046670002285af0e04","versionId":"1445178","versionStart":"2022-04-09","quote":"§ 2. In afwijking van paragraaf 1, 3° en 4°, kan de netbeheerder ook overgaan tot het rooien van de aanwezige bomen en beplantingen, als om veiligheidsredenen het recht, vermeld in paragraaf 1, eerste lid, 3° en 4°, niet volstaat."}],"actor":{"text":"Network operator","evidenceIds":["e1"]},"action":{"text":"May remove existing trees and vegetation where safety reasons make the branch-cutting and root-shortening rights insufficient.","evidenceIds":["e1"]},"conditions":[{"text":"Safety reasons; the rights under paragraph 1 points 3 and 4 do not suffice.","evidenceIds":["e1"]}],"limitations":["Article 4.1.23 §2. Verify referenced rights, permits and safety circumstances; no independent contractor right to remove trees.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-aa3b3147-055a-469b-85b9-7ab4f0e03ad6

- inputSha256: `34e3257a3c6a0a7f755d61fbcccc0c77b1fd00811f5a4d8ef6a36d02ccfb95e6`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-6fd57c7c437469d5a7faecf5 (context), flemish-energy-decree-2009/p-f2a7d9c97fd201e67b1907c0 (cited), flemish-energy-decree-2009/p-31920b88fcf382af3ecb1f48 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aa3b3147-055a-469b-85b9-7ab4f0e03ad6","kind":"obligation","title":"EPB reporter qualifying diploma requirement","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"§ 1. De Vlaamse Regering kan voorwaarden vastleggen waaraan kandidaat-verslaggevers en verslaggevers moeten voldoen. Die voorwaarden kunnen in elk geval betrekking hebben op de opleiding, beroepskennis en -ervaring."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"Om als verslaggever te kunnen optreden is de natuurlijke persoon of in geval van een rechtspersoon de zaakvoerder, bestuurder of werknemer, onverminderd het eerste lid, houder van een van de volgende diploma's of van een daarmee gelijkgesteld diploma:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"1° architect;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"2° burgerlijk ingenieur-architect;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"3° burgerlijk ingenieur;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"4° industrieel ingenieur;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"5° technisch ingenieur;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"6° bio-ingenieur;"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"8° architect-assistent;"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"9° bachelor in de Bouw(kunde);"},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"10° bachelor in de Elektromechanica: afstudeerrichting Klimatisering;"},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"11° bachelor in de (Toegepaste) Architectuur;"},{"id":"e13","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"12° interieurarchitect;"},{"id":"e14","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"13° master in de Architectuur;"},{"id":"e15","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"14° master in de Ingenieurswetenschappen;"},{"id":"e16","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"15° master in de Ingenieurswetenschappen: afstudeerrichting Architectuur;"},{"id":"e17","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"16° master in de Industriële Wetenschappen;"},{"id":"e18","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"17° master in de Bio-ingenieurswetenschappen."},{"id":"e19","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"Onverminderd het tweede lid kan de Vlaamse Regering beslissen om de lijst, vermeld in het tweede lid, uit te breiden met conform het decreet van 30 april 2009 betreffende de kwalificatiestructuur erkende beroepskwalificaties."}],"actor":{"text":"Natural person acting as EPB reporter, or manager, director or employee of legal person acting as reporter","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19"]},"action":{"text":"Hold one of the listed diplomas or an equivalent diploma, without prejudice to delegated training, professional knowledge and experience conditions.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19"]},"conditions":[{"text":"Acting as EPB reporter.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19"]}],"exceptions":[{"text":"Government may extend list with recognised professional qualifications under referenced qualifications decree.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19"]}],"limitations":["Article 10.1.3 §1. The source's numbered point 7 is omitted; verify exact diploma equivalence, recognised qualifications, registration and other recognition requirements.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-b5893fc3b2254fd03d09a5c2 (context by lk-9bbba7ec-f92c-456f-a8df-e8bdb6460144)

```text
De Vlaamse Regering kan een steunprogramma opstellen met tegemoetkomingen ten voordele van niet-commerciële instellingen, publiekrechtelijke rechtspersonen, de netbeheerders en de beheerders van het transmissienet en het vervoersnet voor :
1° de toepassing van energiezuinige producten, technieken en systemen;
2° een rationeel energiebeheer;
3° de toepassing van hernieuwbare energietechnologieën;
4° het ondernemen van haalbaarheidsstudies voor de toepassing van energiezuinige producten, technieken en systemen of voor de toepassing van hernieuwbare energietechnologieën;
5° het voeren van sensibiliserings- en communicatieacties over rationeel energiegebruik, rationeel energiebeheer of hernieuwbare energietechnologieën;
6° de informatieverzameling en -verstrekking voor rationeel energiegebruik, rationeel energiebeheer of hernieuwbare energietechnologieën;
7° het organiseren van vormingsprojecten voor rationeel energiegebruik, rationeel energiebeheer of hernieuwbare energietechnologieën;
8° de kosten die verbonden zijn aan de voorbereiding, ondertekening, uitvoering en voortgangscontrole van een energiebeleidsovereenkomst.
9° kosten die verbonden zijn aan openbaredienstverplichtingen die door of krachtens dit decreet worden opgelegd.
```

### flemish-energy-decree-2009 p-375cd6f67c1d59845623ff15 (cited by lk-9bbba7ec-f92c-456f-a8df-e8bdb6460144)

```text
De netbeheerder is de netgebruiker die aangesloten is op zijn net in overeenstemming met de wettelijke bepalingen vergoeding verschuldigd van de schade die de netgebruiker leed als gevolg van een storing, behoudens andersluidende contractuele bepalingen.
De vergoeding kan echter niet meer bedragen dan 2.000.000 euro per incident, voor het geheel van de schadegevallen. Als het totale bedrag van de schadevergoedingen dat maximumbedrag overschrijdt, is de schadevergoeding die verschuldigd is aan elke netgebruiker naar evenredigheid beperkt. Dit maximumbedrag geldt niet voor schade aan personen.
De netbeheerder wordt in overeenstemming met de wettelijke bepalingen in de rechten van de netgebruiker gesteld ten opzichte van de veroorzaker van de storing, voor de door hem betaalde vergoeding met toepassing van dit artikel.
```

### flemish-energy-decree-2009 p-20805244c5a07ee3722284c1 (context by lk-9bbba7ec-f92c-456f-a8df-e8bdb6460144)

```text
De Vlaamse Regering bepaalt de categorieën van energiedeskundigen. Ze legt de procedure voor de erkenning van de energiedeskundigen en de procedure en voorwaarden voor de schorsing en intrekking van die erkenning vast. De Vlaamse Regering kan voorwaarden koppelen aan de opheffing van een schorsing. De Vlaamse Regering legt ook de kwaliteitseisen vast en wijst de instantie aan die belast is met de controle op hun werkzaamheden.
```

### flemish-energy-decree-2009 p-015ba4ef1d176127ac39f763 (context by lk-9ca97270-1a78-4711-9ae3-41151a142601)

```text
De Vlaamse Nutsregulator kan bepalen dat een elektriciteitsproductie-eenheid in gespecifieerde omstandigheden als een bestaande productie-eenheid, dan wel als een nieuwe productie-installatie wordt beschouwd in het kader van de Netcode betreffende eisen voor de aansluiting van elektriciteitsproducenten op het net, als bedoeld in verordening 2016/631/EU.
De Vlaamse Nutsregulator kan bepalen dat een distributiesysteem of een verbruikseenheid in gespecifieerde omstandigheden als bestaand, dan wel als nieuw wordt beschouwd in het kader van de Netcode voor aansluiting van verbruikers, als bedoeld in verordening 2016/1388/EU.
```

### flemish-energy-decree-2009 p-5aa63f91c8be656eba039dbe (cited by lk-9ca97270-1a78-4711-9ae3-41151a142601)

```text
In afwijking van artikel 4.1.30, § 4, kan de Vlaamse Nutsregulator eenmalig de tariefmethodologie en de elektriciteitsdistributietarieven met terugwerkende kracht aanpassen om te verhinderen dat aan prosumenten tweemaal elektriciteits- distributienettarieven worden aangerekend voor hetzelfde gebruik van het elektriciteitsdistributienet, zoals is ontstaan als gevolg van arrest nr. 5/2021 van 14 januari 2021 van het Grondwettelijk Hof.
```

### flemish-energy-decree-2009 p-fbcebeb72d3b93d14c0af064 (context by lk-9ca97270-1a78-4711-9ae3-41151a142601)

```text
De Vlaamse Regering wordt gemachtigd statistieken aan te kopen van landen of andere gefedereerde entiteiten met een overschot ten opzichte van hun hernieuwbare-energiedoelstelling in uitvoering van de Europese richtlijn ter bevordering van de energieproductie uit hernieuwbare energiebronnen.
De Vlaamse Regering wordt gemachtigd statistieken te verkopen aan landen of andere gefedereerde entiteiten met een tekort ten opzichte van hun hernieuwbare- energiedoelstelling in uitvoering van de Europese richtlijn ter bevordering van de energieproductie uit hernieuwbare energiebronnen.
Die richtlijn voorziet dat de lidstaten met een tekort dit mogen compenseren door de aankoop van statistieken van landen met een overschot ten opzichte van hun hernieuwbare-energiedoelstelling.
```

### flemish-energy-decree-2009 p-66a0edf05becc1915f8f41a8 (context by lk-9d3139a2-6af2-41df-b9e0-57b037c4f972)

```text
§ 3. De garanties van oorsprong die de Vlaamse Nutsregulator toegekend heeft, worden geregistreerd in een centrale databank. De Vlaamse Regering bepaalt de specificaties die per garantie van oorsprong in de centrale databank worden opgenomen.
Voor de uitvoering van zijn taken heeft het VEKA lees- en schrijfrecht in die centrale databank.
Voor de uitvoering van de taken die hen door of krachtens dit artikel zijn opgedragen hebben de volgende instanties lees- en schrijfrecht in de centrale databank:
1° wat betreft elektriciteit: de elektriciteitsdistributienetbeheerders, de beheerder van het plaatselijk vervoersnet van elektriciteit en de transmissienetbeheerder;
2° wat betreft gas: de aardgasdistributienetbeheerder en de beheerder van het vervoersnet;
3° wat betreft warmte of koude: de warmte- en koudenetbeheerders.
Jaarlijks wordt door de Vlaamse Nutsregulator uiterlijk op 31 januari het aantal garanties van oorsprong dat gedurende het vorige kalenderjaar aan rechtspersonen is toegekend actief openbaar gemaakt. De voormelde openbaarmaking bevat al de volgende elementen per rechtspersoon:
1° het ondernemingsnummer, vermeld in artikel III.17 van het Wetboek van economisch recht, van de ontvanger van de garanties van oorsprong en ook de naam, het postnummer, de gemeente en het land die aan dat ondernemingsnummer of vergelijkbaar identificatienummer gekoppeld zijn;
2° het adres van de productie-installatie waar de garanties van oorsprong terechtkomen, op basis van het postnummer van het vestigingsnummer of de andere lokalisatieparameter in het dossierbehandelingssysteem;
3° per productie-installatie, vermeld in paragraaf 1, en per ondernemingsnummer: het vermogen en de datum van indienstname, de technologie, het aantal garanties van oorsprong dat per jaar gedurende de vorige tien jaar is toegekend.
De databank dient voor het verwerken en opvolgen van de aanvraag, de behandeling, de toekenning, de verhandeling, de import, de export, de vernietiging en de inlevering van garanties van oorsprong, alsook voor de handhaving van de certificatenverplichtingen, de verkoop van elektriciteit als groene stroom, en voor controle en transparantie van de markt, en de rapportering en controle van andere verplichtingen die door of krachtens titel V en VII van dit decreet worden ingesteld.
De Vlaamse Nutsregulator is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De persoonsgegevens die in het kader van het toekennen van garanties van oorsprong worden verwerkt, worden bewaard tot één jaar na het verstrijken van de periode waarin de garanties van oorsprong geldig zijn.
```

### flemish-energy-decree-2009 p-3684105e16f48011aa3ed40a (cited by lk-9d3139a2-6af2-41df-b9e0-57b037c4f972)

```text
§1. De Vlaamse Regering kan de natuurlijke persoon of rechtspersoon die de eigenaar, erfpachter of opstalhouder van een gebouw is, verplichten om op een deel of het geheel van de dakoppervlakte fotovoltaïsche zonnepanelen te installeren. De Vlaamse Regering kan met betrekking tot die verplichting de nadere modaliteiten vastleggen met betrekking tot het te installeren vermogen, de technische vereisten en de randvoorwaarden met betrekking tot de termijn waarbinnen de plaatsing ervan gebeurt.
De verplichting, vermeld in het eerste lid, is dan van toepassing op de eigenaar, erfpachter of opstalhouder van gebouwen met op jaarbasis een afgenomen brutohoeveelheid elektriciteit van meer dan 1 GWh.
In afwijking van het tweede lid is de verplichting, vermeld in het eerste lid, van toepassing op gebouwen van publieke organisaties met op jaarbasis een afgenomen brutohoeveelheid elektriciteit met een drempelwaarde van minimaal 500 MWh. Tussen 1 januari 2023 en 31 december 2025 kan de Vlaamse Regering deze drempel waarde verlagen naar minimaal 250 MWh. Vanaf 1 januari 2026 geldt een drempel waarde van minimaal 100 MWh.
De Vlaamse Regering kan hierbij bepalen dat de verplichting, vermeld in het eerste lid, niet van toepassing is als het gemiddelde elektriciteitsverbruik van de drie voorafgaande kalenderjaren meer dan 10 procent lager is dan de verbruiken, vermeld in het tweede en derde lid. De Vlaamse Regering kan in afwijking hiervan bepalen dat de verplichting, vermeld in het eerste lid en tweede lid, van toepassing blijft als er in minstens een van de voorgaande drie kalenderjaren op het afnamepunt geen elektriciteitsverbruik is.
De Vlaamse Regering kan de voorwaarden bepalen waaronder fotovoltaïsche zonnepanelen niet in dienst genomen op de dakoppervlakte, andere vormen van hernieuwbare energie of participatie in een hernieuwbare-energieproject ook in aanmerking worden genomen voor het voldoen aan de verplichting, vermeld in het eerste lid.
De Vlaamse Regering kan uitzonderingen of een uitstel vaststellen voor de verplichting, vermeld in het eerste lid, voor gebouwen of delen van gebouwen, en kan daartoe de randvoorwaarden vastleggen. Het uitstel kan nooit meer dan vijf jaar bedragen vanaf het ingaan van het uitstel. De Vlaamse Regering kan in ieder geval uitzonderingen of een uitstel vaststellen voor de verplichting, vermeld in het eerste lid, voor gebouwen of delen van gebouwen die zullen worden gesloopt of waarvan het dak of een deel van het dak zal worden vervangen binnen een door de Vlaamse Regering te bepalen termijn. Het voormelde uitstel in geval van sloop van een gebouw of dakvervanging vervalt als de natuurlijke persoon of rechtspersoon die de eigenaar, erfpachter of opstalhouder is van een gebouw, niet binnen drie jaar na het ingaan van het uitstel een omgevingsvergunning voor stedenbouwkundige handelingen met betrekking tot sloop kan voorleggen, voor zover een omgevingsvergunning voor sloop is vereist, of niet binnen twee jaar na het ingaan van het uitstel een door een aannemer getekende offerte voor de vervanging van het dak kan voorleggen. Het voormelde uitstel in geval van sloop van een gebouw of dakvervanging vervalt ook als binnen vijf jaar na het ingaan van het uitstel dat aan de aanvrager is toegekend, het gebouw niet is gesloopt of het dak niet is vervangen.
```

### flemish-energy-decree-2009 p-119771e54b8b65bab1cd841a (context by lk-9d3139a2-6af2-41df-b9e0-57b037c4f972)

```text
§2. De Vlaamse Regering kan aan de eigenaar, erfpachter of opstalhouder van een gebouw als vermeld in paragraaf 1 een meldingsplicht opleggen met betrekking tot de dakoppervlakte, de elektriciteitsafname, de geïnstalleerde en operationele fotovoltaïsche zonnepanelen en andere vormen van hernieuwbare energie of participatie in een hernieuwbare-energieproject als vermeld in paragraaf 1, vijfde lid.
```

### flemish-energy-decree-2010 p-526ebff5237d81539f6cb1ae (context by lk-9d3139a2-6af2-41df-b9e0-57b037c4f972)

```text
De horizontale dakoppervlakte wordt berekend als de som over alle gebouwen die aangesloten zijn op hetzelfde afnamepunt van de deling van de horizontale dakoppervlakte van het gebouw door het aantal afnamepunten waarop het gebouw is aangesloten en waarvoor de verplichting, vermeld in artikel 6.7.3, §1, en 6.7.8, §1, geldt. De minister kan nadere regels vaststellen over de voorwaarden waaraan een gebouw voor de toepassing van dit hoofdstuk moet voldoen.
Installaties op basis van zonne-energie en hernieuwbare energietechnologieën die uit dienst zijn genomen of worden genomen, worden niet in aanmerking genomen om aan de verplichting, vermeld in afdeling II en afdeling III, te voldoen.
Voor de toepassing van dit hoofdstuk wordt als datum van indienstname van de installatie de datum bedoeld van de ontvankelijke en volledig verklaarde aanmelding van de operationele installatie aan de elektriciteitsnetbeheerder, aan de beheerder van het plaatselijk vervoersnet van elektriciteit, aan de elektriciteitstransmissienetbeheerder, aan de beheerder van gesloten distributienetten en aan de beheerders van de netten, vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet. Als de aanmelding zoals vermeld in dit lid, niet vereist is, geldt de datum van indienstname vermeld op de ontvankelijke melding aan de VREG als de datum van de indienstname van de installatie. Als ook een melding bij de VREG niet vereist is, kan de minister nadere regels bepalen met betrekking tot wat als de datum van indienstname van de installatie wordt beschouwd.
Als voor de toepassing van dit hoofdstuk gegevens aan het VEKA worden bezorgd door eigenaars, erfpachters of opstalhouders van gebouwen, afnemers van elektriciteit van die gebouwen, netbeheerders, de beheerder van het transmissienet, de beheerders van een gesloten distributienet, en de beheerders van de netten, vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet, worden deze gegevens via elektronische weg bezorgd.
In afwijking van het vierde lid wordt voor de toepassing van dit hoofdstuk de datum van indienstname voor een warmtepomp gelijkgesteld met de datum van indienstname vermeld op het eerste volledige keuringsverslag opgesteld door een geaccrediteerde keuringsinstantie.
De volgende gegevens worden aan het VEKA bezorgd via een elektronisch formulier dat door het VEKA ter beschikking is gesteld:
a) aanvraagformulier voor uitstel conform artikel 6.7.5 of artikel 6.7.10;
b) getekende offerte voor dakvervanging;
c) de omgevingsvergunning voor stedenbouwkundige handelingen met betrekking tot sloop, in geval van sloop met heropbouw of sloop zonder heropbouw;
d) meldingsformulier voor sloop zonder heropbouw;
e) netstudie elektriciteit;
f) participatieovereenkomst;
g) lijst van participanten en participatienummers.
Het afnamepunt wordt in dit hoofdstuk geïdentificeerd door de EAN-code voor afname van de aansluiting op het elektriciteitsdistributienet, het transmissienet, een gesloten distributienet, het plaatselijk vervoersnet van elektriciteit en de netten, vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet.
```

### flemish-energy-decree-2010 p-715b52d951325de4ee08a2e6 (cited by lk-9d3139a2-6af2-41df-b9e0-57b037c4f972; excerpt; retrieve the complete passage with source.passages)

```text
§1. Uiterlijk op 1 april 2026 worden fotovoltaïsche zonnepanelen in dienst genomen op de gebouwen die aangesloten zijn op een afnamepunt met een afgenomen brutohoeveelheid elektriciteit van meer dan 1 GWh tijdens het kalenderjaar 2021 of het kalenderjaar 2022. Als op een afnamepunt de afgenomen brutohoeveelheid elektriciteit pas vanaf het kalenderjaar 2023 meer dan 1 GWh bedraagt, worden uiterlijk op 1 januari van het vierde kalenderjaar dat volgt op het kalenderjaar waarin de afgenomen brutohoeveelheid elektriciteit op een afnamepunt 1 GWh overschrijdt, fotovoltaïsche zonnepanelen in dienst genomen.
Als de horizontale dakoppervlakte van de gebouwen op het afnamepunt met een afgenomen brutohoeveelheid elektriciteit van meer dan 1 GWh, toeneemt door ingebruikname van nieuwe gebouwen die aangesloten zijn op dat afnamepunt, door bestaande gebouwen op dat afnamepunt aan te sluiten, of door uitbreiding van bestaande gebouwen aangesloten op dat afnamepunt worden uiterlijk op 1 januari van het vierde kalenderjaar dat volgt op de aansluiting van de nieuwe of bestaande gebouwen of de uitbreiding van het bestaande gebouw, fotovoltaïsche zonnepanelen in dienst genomen, rekening houdend met de nieuwe horizontale dakoppervlakte bij de toepassing van artikel 6.7.1, eerste lid. Als de horizontale dakoppervlakte van de gebouwen op het afnamepunt met een afgenomen brutohoeveelheid elektriciteit van meer dan 1 GWh, wijzigt door het slopen en heropbouwen van gebouwen of door het vervangen van het dak van gebouwen die aangesloten zijn op dat afnamepunt, worden fotovoltaïsche zonnepanelen in dienst genomen, rekening houdend met de nieuwe of vernieuwde horizontale dakoppervlakte bij toepassing van artikel 6.7.1, eerste lid.
Aan de verplichting, vermeld in het eerste en tweede lid, kan worden voldaan door:
1° fotovoltaïsche zonnepanelen in dienst te nemen op daken van gebouwen;
2° fotovoltaïsche zonnepanelen in dienst te nemen op gevels van gebouwen;
3° fotovoltaïsche zonnepanelen in dienst te nemen op carports;
4° fotovoltaïsche zonnepanelen in dienst te nemen op fietsenstallingen;
5° fotovol
[... 4217 characters after]
```

### flemish-energy-decree-2010 p-4564493775c1c64a44f3c9fc (context by lk-9d3139a2-6af2-41df-b9e0-57b037c4f972)

```text
§2. Het piekvermogen van de fotovoltaïsche zonnepanelen, vermeld in paragraaf 1, bedraagt:
1° vanaf 1 april 2026 minimaal 12,5 wattpiek per vierkante meter horizontale dakoppervlakte, vermeld in artikel 6.7.1, eerste lid;
2° vanaf 1 januari 2030 minimaal 18,75 wattpiek per vierkante meter horizontale dakoppervlakte, vermeld in artikel 6.7.1, eerste lid;
3° vanaf 1 januari 2035 minimaal 25 wattpiek per vierkante meter horizontale dakoppervlakte, vermeld in artikel 6.7.1, eerste lid.
Voor het verstrengingspad, vermeld in het eerste lid, 2° en 3°, wordt rekening gehouden met artikel 6.7.4, §3 voor het bepalen van het piekvermogen van de fotovoltaïsche zonnepanelen.
Het piekvermogen, vermeld in het eerste lid, wordt afgetopt op 35% van de brutohoeveelheid elektriciteit die is afgenomen in het kalenderjaar waarin de afgenomen brutohoeveelheid elektriciteit voor het eerst aanleiding geeft tot het moeten voldoen aan de verplichting, vermeld in paragraaf 1, uitgedrukt in kWh, gedeeld door 900 vollasturen. De kilowatt piek die door de voormelde berekening wordt verkregen, wordt naar boven afgerond op een geheel getal. Het kalenderjaar dat voor het eerst aanleiding geeft tot het moeten voldoen aan de verplichting, vermeld in paragraaf 1, wordt voor dit lid vastgesteld met toepassing van artikel 6.7.5/1.
Het piekvermogen van de fotovoltaïsche zonnepanelen wordt ook beperkt op basis van het maximaal nog aansluitbare injectievermogen op het afnamepunt van meer dan 1 GWh. Het maximaal nog aansluitbaar injectievermogen op het toegangspunt volgt uit een door de eigenaar, erfpachter of opstalhouder van gebouwen als vermeld in artikel 6.7.2, aan het VEKA voorgelegde actuele netstudie elektriciteit die is uitgevoerd door de distributienetbeheerder of de beheerder van het plaatselijk vervoersnet. Daarbij wordt ook rekening gehouden met het injectievermogen dat al is ingenomen door de bestaande elektriciteitsproductie op het moment van de voormelde netstudie op het toegangspunt in kwestie of met het vermogen van de elektriciteitsproductie uit hernieuwbare energiebronnen op het toegangspunt in kwestie die in dienst genomen zijn tegen de uiterste datum van indienstname van de installaties die nodig zijn om te voldoen aan de PV-verplichting voor grote afnemers, vermeld in dit hoofdstuk. Het maximaal nog aansluitbaar injectievermogen dat wordt verkregen door de voormelde berekening, wordt gedeeld door 0,7 om het te plaatsen piekvermogen van de fotovoltaïsche zonnepanelen te bepalen. Het te plaatsen piekvermogen dat door de voormelde berekening wordt verkregen, wordt naar boven afgerond op een geheel getal.
```

### flemish-energy-decree-2010 p-eead70fd32cd38618467da73 (context by lk-9d3139a2-6af2-41df-b9e0-57b037c4f972)

```text
§2. Het uitstel voor de gebouwen overeenkomstig artikel 6.7.5 is van rechtswege nietig als de uitzondering, vermeld in paragraaf 1, van toepassing is op dezelfde gebouwen.
```

### flemish-energy-decree-2010 p-35c601bef69a7465d227c02c (cited by lk-9d3139a2-6af2-41df-b9e0-57b037c4f972; excerpt; retrieve the complete passage with source.passages)

```text
§1. Uiterlijk op 1 april 2026 worden fotovoltaïsche zonnepanelen in dienst genomen op de gebouwen die aangesloten zijn op een afnamepunt met een afgenomen brutohoeveelheid elektriciteit van meer dan 250 MWh tijdens het kalenderjaar 2021 of het kalenderjaar 2022. Als op een afnamepunt de brutohoeveelheid elektriciteit pas vanaf het kalenderjaar 2023 meer dan 250 MWh bedraagt, worden uiterlijk op 1 januari van het vierde kalenderjaar dat volgt op het kalenderjaar waarin de afgenomen bruto hoeveelheid elektriciteit op een afnamepunt 250 MWh overschrijdt, fotovoltaïsche zonnepanelen in dienst genomen. Als op een afnamepunt de afgenomen brutohoeveelheid elektriciteit vanaf het kalenderjaar 2026 meer dan 100 MWh bedraagt, worden uiterlijk op 1 januari van het vierde kalenderjaar dat volgt op het kalenderjaar waarin de afgenomen brutohoeveelheid elektriciteit op een afnamepunt 100 MWh overschrijdt, fotovoltaïsche zonnepanelen in dienst genomen.
Als de horizontale dakoppervlakte van de gebouwen op het afnamepunt met een afgenomen brutohoeveelheid elektriciteit van meer dan 250 MWh, toeneemt door ingebruikname van nieuwe gebouwen die aangesloten zijn op dat afnamepunt, door bestaande gebouwen op dat afnamepunt aan te sluiten, of door uitbreiding van bestaande gebouwen aangesloten op dat afnamepunt worden uiterlijk op 1 januari van het vierde kalenderjaar dat volgt op de aansluiting van de nieuwe of bestaande gebouwen of de uitbreiding van het bestaande gebouw, fotovoltaïsche zonnepanelen in dienst genomen, rekening houdend met de nieuwe horizontale dakoppervlakte bij de toepassing van artikel 6.7.1, eerste lid. Als de horizontale dakoppervlakte van de gebouwen op het afnamepunt met een afgenomen brutohoeveelheid elektriciteit van meer dan 250 MWh wijzigt door het slopen en heropbouwen van gebouwen of door het vervangen van het dak van gebouwen die aangesloten zijn op dat afnamepunt, worden fotovoltaïsche zonnepanelen in dienst genomen, rekening houdend met de nieuwe of vernieuwde horizontale dakoppervlakte bij toepassing van artikel 6.7.1, eerste lid. Voor de afgenomen brutohoeveelheid elektriciteit vanaf het kalenderjaar 2026 wordt de drempel, vermeld in dit lid, verlaagd naar 100 MWh.
Aan de verplichting, vermeld in het eerste en tweede lid, kan worden voldaan door:
1° fotovoltaïsche zonnepanelen in dienst te nemen op daken van gebouwen
2° fotovoltaïsche zonnepanelen in dienst te nemen op gevels van gebouwen;
3° fo
[... 5011 characters after]
```

### flemish-energy-decree-2010 p-d2a82d8e0bbec70cb039787d (context by lk-9d3139a2-6af2-41df-b9e0-57b037c4f972)

```text
§2. Het piekvermogen van de fotovoltaïsche zonnepanelen, vermeld in paragraaf 1, bedraagt:
1° vanaf 1 april 2026 minimaal 12,5 wattpiek per vierkante meter horizontale dakoppervlakte, vermeld in artikel 6.7.1, eerste lid;
2° vanaf 1 januari 2030 minimaal 18,75 wattpiek per vierkante meter horizontale dakoppervlakte, vermeld in artikel 6.7.1, eerste lid;
3° vanaf 1 januari 2035 minimaal 25 wattpiek per vierkante meter horizontale dakoppervlakte, vermeld in artikel 6.7.1, eerste lid.
Voor het verstrengingspad, vermeld in het eerste lid, 2° en 3°, wordt rekening gehouden met artikel 6.7.8, §3 voor het bepalen van het piekvermogen van de fotovoltaïsche zonnepanelen.
Het piekvermogen, vermeld in het eerste lid, wordt afgetopt op 35% van de brutohoeveelheid elektriciteit die is afgenomen in het kalenderjaar waarin de afgenomen bruto hoeveelheid elektriciteit voor het eerst aanleiding geeft tot het moeten voldoen aan de verplichting vermeld in paragraaf 1, uitgedrukt in kWh, gedeeld door 900 vollasturen. De kilowatt piek die door de voormelde berekening wordt verkregen, wordt afgerond op een geheel getal. Het kalenderjaar dat voor het eerst aanleiding geeft tot het moeten voldoen aan de verplichting, vermeld in paragraaf 1, wordt voor dit lid vastgesteld met toepassing van artikel 6.7.10/1.
Het piekvermogen van de fotovoltaïsche zonnepanelen wordt ook beperkt op basis van het maximaal nog aansluitbare injectievermogen op het afnamepunt van meer dan 250 MWh, of 100 MWh vanaf 2026. Het maximaal nog aansluitbaar injectievermogen op het toegangspunt volgt uit een door de eigenaar, erfpachter of opstalhouder van gebouwen als vermeld in artikel 6.7.7, aan het VEKA voorgelegde actuele netstudie elektriciteit die is uitgevoerd door de distributienetbeheerder of de beheerder van het plaatselijk vervoersnet. Daarbij wordt ook rekening gehouden met het injectievermogen dat al is ingenomen door de bestaande elektriciteitsproductie op het moment van de voormelde netstudie op het toegangspunt in kwestie of met het vermogen van elektriciteitsproductie uit hernieuwbare energiebronnen op het toegangspunt in kwestie die in dienst genomen zijn tegen de uiterste datum van indienstname van de installaties om te voldoen aan de PV-verplichting voor grote afnemers, vermeld in dit hoofdstuk. Het maximaal nog aansluitbaar injectievermogen dat wordt verkregen door de voormelde berekening wordt gedeeld door 0,7 om het te plaatsen piekvermogen van de fotovoltaïsche zonnepanelen te bepalen. Het te plaatsen piekvermogen dat door de voormelde berekening wordt verkregen, wordt naar boven afgerond op een geheel getal.
```

### flemish-energy-decree-2009 p-df7bd9f546d80b2727483208 (context by lk-a2469872-6129-49b0-96ba-49db031621da)

```text
§ 2. De Vlaamse Regering kan de voorwaarden bepalen waaraan de koude- of warmtenetbeheerder of de beheerder van een centrale bron, die verschillende gebouwen of verschillende verbruikers binnen één gebouw bedient, moet voldoen om een dergelijk warmte- of koudenet of een bron te mogen uitbaten.
```

### flemish-energy-decree-2009 p-cea414bdd86ab9f6363d5af7 (cited by lk-a2469872-6129-49b0-96ba-49db031621da)

```text
§ 3. De warmte- of koudenetbeheerder of de beheerder van een centrale bron die verschillende gebouwen of verschillende verbruikers binnen één gebouw bedient, zorgt ervoor dat in appartementsgebouwen en multifunctionele gebouwen met een centrale verwarmings- of koelingsbron of met levering vanuit zijn warmte- of koudenet of zijn centrale bron individuele verbruiksmeters geïnstalleerd worden om het warmte- of koelingsverbruik of het warmwaterverbruik voor iedere eenheid te meten.
De Vlaamse Regering kan uitzonderingen bepalen voor multifunctionele gebouwen en voor de gevallen waarin het technisch niet haalbaar of niet kostenefficiënt is om een dergelijke meter te installeren. De Vlaamse Regering bepaalt aan welke voorwaarden de meters moeten voldoen. De partijen die via dit decreet en de uitvoeringsbesluiten ervan toegang krijgen tot de gegevens van de meters, zorgen ervoor dat de dataveiligheid op elk moment gegarandeerd wordt en dat voldaan wordt aan de de regelgeving over de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens.
De Vlaamse Regering bepaalt nadere regels voor de transparante en accurate berekening van het individuele verbruik en voor de verdeling van de kosten van het thermische of warmwaterverbruik voor:
1° warm water voor huishoudelijk gebruik;
2° warmte uit de installatie van het gebouw voor de verwarming van de gemeenschappelijke ruimten, wanneer trappenhuizen en gangen voorzien zijn van radiatoren;
3° de verwarming of koeling van appartementen.
```

### flemish-energy-decree-2009 p-7e65f209c2a3d0345de9a3cd (context by lk-a2469872-6129-49b0-96ba-49db031621da)

```text
De Vlaamse Regering, de diensten van de Vlaamse overheid, en de lokale besturen koppelen hun financiële steunmaatregelen voor verbeteringen van de energie-efficiëntie in het kader van de renovatie van gebouwen aan de beoogde of verwezenlijkte energiebesparing zoals bepaald op basis van een of meer van de volgende criteria:
1° de energieprestatie van de apparatuur die of het materiaal dat voor de renovatie wordt gebruikt, waarbij de apparatuur of het materiaal dat voor de renovatie is gebruikt, dient te worden geïnstalleerd door een installateur met het desbetreffende niveau van certificering of kwalificatie;
2° standaardwaarden voor de berekening van energiebesparingen in gebouwen;
3° de verwezenlijkte verbetering ten gevolge van de renovatie, door de vóór en na de renovatie afgegeven energieprestatiecertificaten met elkaar te vergelijken;
4° de resultaten van een energieaudit;
5° de resultaten van een andere relevante, transparante en proportionele methode die de verbetering in energieprestatie aantoont.
```

### flemish-energy-decree-2009 p-ec2e7e92ddaafb741e8fe41c (context by lk-a268f6a4-6dd8-40e6-a327-b5ced2e4a95c)

```text
(Ioververhitting, vaststelling - Ioververhitting, aangifte)Vvaststelling
Waarin:
Ioververhitting, vaststelling de bij controle vastgestelde waarde van de indicator voor oververhitting, in Kh;
Ioververhitting, aangifte de in de EPB-aangifte vermelde waarde van de indicator voor oververhitting, in Kh;
Vvaststelling het bij controle vastgestelde volume van het gebouwdeel waarvoor de evaluatie van het risico op oververhitting gebeurd is, in m3.
2.4 Afwijking door niet correct te rapporteren op het vlak van ventilatie
2.4.1 Bepaling van de eisen
Als bij controle vastgesteld wordt dat voor een ruimte het geëiste minimale debiet in de EPB-aangifte te laag werd opgegeven, dan wordt de overeenkomstige afwijking voor die ruimte, uitgedrukt in m3/h, als volgt bepaald:
Veis, min, vastgesteld - Veis, min, aangifte
Waarin:
Veis, min, vastgesteld het opgelegde minimale nominale debiet voor die ruimte, zoals die op basis van de EPB-eis is bepaald bij controle, in m3/h;
Veis, min, aangifte het opgelegde minimale nominale debiet voor die ruimte, zoals opgegeven in de EPB-aangifte, in m3/h.
Als bij controle vastgesteld wordt dat voor een afvoerkanaal de geëiste minimale sectie in de EPB-aangifte te laag werd opgegeven, dan wordt de overeenkomstige afwijking, uitgedrukt in m3/h, als volgt bepaald:
3600 (Aeis, min, vastgesteld - Aeis, min, aangifte)
Waarin:
Aeis, min, vastgesteld de opgelegde minimale sectie van het afvoerkanaal, zoals die op basis van de EPB-eis is vastgesteld bij controle, in m3/h;
Aeis, min, aangifte de opgelegde minimale sectie van het afvoerkanaal, zoals opgegeven in de EPB-aangifte, in m3/h
2.4.2 Toevoervoorzieningen
Als bij controle vastgesteld wordt dat het totale toevoerdebiet in een ruimte in de EPB-aangifte groter is dan in werkelijkheid, dan wordt de overeenkomstige afwijking voor de toevoer in die ruimte, uitgedrukt in m3/h, als volgt bepaald:
Vtoevoer, aangifte - Vtoevoer, vastgesteld
```

### flemish-energy-decree-2009 p-d084547c0ac56381162fe3ad (cited by lk-a268f6a4-6dd8-40e6-a327-b5ced2e4a95c)

```text
Waarin:
Vtoevoer, aangifte het in de EPB-aangifte opgegeven totale toevoerdebiet voor die ruimte, in m3/h;
Vtoevoer, vastgesteld het bij controle vastgestelde totale toevoerdebiet voor die ruimte, bepaald zoals hieronder nader vastgesteld, in m3/h.
Bij de vaststelling bij controle van het totale toevoerdebiet voor een ruimte gelden de volgende regels:
° Er wordt gesommeerd over alle luchttoevoervoorzieningen in die ruimte.
° Als het toevoerdebiet met buitenlucht gerealiseerd moet worden, wordt er echter alleen gesommeerd over de toevoervoorzieningen die buitenlucht binnenbrengen.
° Als de regelkarakteristieken van een regelbare toevoeropening niet voldoen aan de gestelde eisen, dan wordt het toevoerdebiet gelijkgesteld aan nul voor de opening.
° Het debiet van regelbare doorstroomopeningen wordt niet meegerekend.
° Het debiet van een spleet onder een deur, in m3/h, wordt gegeven door:
3600 . Aspleet, vastgesteld voor een drukverschil van 2 Pa
8000 . Aspleet, vastgesteld voor een drukverschil van 10 Pa
Waarin
Aspleet, vastgesteld de bij controle vastgestelde sectie van de deurspleet, in m2.
° Indien in een ruimte met residentiële bestemming er verplichte afvoer rechtstreeks naar buiten is, dan worden voor de bepaling van het toevoerdebiet enkel de doorstroomopeningen (inclusief spleten van binnendeuren) beschouwd. Als de verticale scheidingsconstructies van de ruimte echter alleen grenzen aan een garage, een gemeenschappelijke gang of trappenhuis, een huisvuilkoker of verzamelruimte voor huisvuil, een liftkoker, een stookplaats, een gasmeterruimte of een brandstofopslagplaats, dan worden voor de bepaling van het toevoerdebiet ook andere toevoeropeningen beschouwd.
2.4.3 Afvoervoorzieningen
Als bij controle vastgesteld wordt dat het totale afvoerdebiet in een ruimte in de EPB-aangifte groter is dan in werkelijkheid, wordt de overeenkomstige afwijking voor de toevoer in die ruimte, uitgedrukt in m3/h, als volgt bepaald:
Vafvoer, aangifte - Vafvoer, vastgesteld
Hierin zijn:
Vafvoer, aangifte het in de EPB-aangifte opgegeven totale afvoerdebiet voor die ruimte, in m3/h;
Vafvoer, vastgesteld het bij controle vastgestelde totale afvoerdebiet voor die ruimte, bepaald zoals hieronder nader vastgelegd, in m3/h.
```

### flemish-energy-decree-2009 p-fe6395be419e2e5ca84d71dd (context by lk-a268f6a4-6dd8-40e6-a327-b5ced2e4a95c)

```text
Bij de vaststelling bij controle van het totale toevoerdebiet voor een ruimte gelden de volgende regels:
° Er wordt gesommeerd over alle luchtafvoervoorzieningen in die ruimte.
° Als er afvoer rechtstreeks naar buiten gerealiseerd moet worden, wordt er echter alleen gesommeerd over de afvoervoorzieningen die de lucht rechtstreeks naar buiten lozen.
° Voor het debiet van een regelbare afvoeropening en bijbehorende afvoerkanaal geldt:
• Als de regelkarakteristieken van de regelbare afvoeropening niet voldoen aan de gestelde eisen, dan wordt het afvoerdebiet gelijkgesteld aan nul.
• Zoniet dient het minimum genomen te worden van volgende debieten:
- enerzijds het vastgestelde nominale debiet van de regelbare afvoeropening
- anderzijds het vastgestelde debiet van het bijbehorende afvoerkanaal, berekend als
3600 . Aafvoerkanaal, vastgesteld
Met
Aafvoerkanaal, vastgesteld de bij controle vastgestelde sectie van het afvoerkanaal, in m2.
° Het debiet van regelbare doorstroomopeningen wordt niet meegerekend.
° Het debiet van een spleet onder een deur, in m3/h, wordt gegeven door:
3600 . Aspleet, vastgesteld voor een drukverschil van 2 Pa
8000 . Aspleet, vastgesteld voor een drukverschil van 10 Pa
Waarin:
Aspleet, vastgesteld de bij controle vastgestelde sectie van de deurspleet, in m2.
° In een ruimte met residentiële bestemming waar verplichte toevoer van buitenlucht is en in een woonkamer of analoge ruimte, worden voor de bepaling van het afvoerdebiet alleen de doorstroomopeningen (inclusief spleten van binnendeuren) beschouwd. Als de verticale scheidingsconstructies van de ruimte alleen grenzen aan een garage, een gemeenschappelijke gang of trappenhuis, een huisvuilkoker of verzamelruimte voor huisvuil, een liftkoker, een stookplaats, een gasmeterruimte of een brandstofopslagplaats, dan worden voor de bepaling van het afvoerdebiet ook andere afvoeropeningen beschouwd.
2.5. Afwijkingen bij het bepalen van de brutovloeroppervlakte
Als bij controle de vastgestelde waarde van de brutovloeroppervlakte meer dan 5 procent kleiner blijkt te zijn dan in de EPB-aangifte vermeld is, dan wordt de afwijking, uitgedrukt in m2, als volgt bepaald :
```

### flemish-energy-decree-2009 p-ac7b6205303a0c239b869569 (context by lk-a2bb5489-4344-4934-9ac8-a2b8017c3d3b; excerpt; retrieve the complete passage with source.passages)

```text
§ 1. Wat betreft installaties met startdatum voor 1 januari 2013 en gelegen in het Vlaamse Gewest, wordt een groenestroomcertificaat toegekend aan de eigenaar van de productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, voor iedere 1 000 kWh elektriciteit die in de installatie wordt opgewekt uit hernieuwbare energiebronnen.
Een productie-installatie met startdatum voor 1 januari 2013 krijgt enkel groenestroomcertificaten gedurende de periode van tien jaar. Indien de installatie in aanmerking komt voor de minimumsteun, vermeld in artikel 7.1.6, en die periode langer is dan tien jaar, krijgt de installatie groenestroomcertificaten gedurende de periode dat de installatie in aanmerking komt voor de minimumsteun.
In afwijking van het tweede lid kan de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, aan het VEKA een verlenging van de steunperiode, vermeld in het tweede lid, aanvragen uiterlijk zes maanden na het verstrijken van de periode, vermeld in het tweede lid voor de periode die nodig is om het aantal groenestroomcertificaten te ontvangen dat overeenkomt met het aantal groenestroomcertificaten, toe te kennen volgens het aantal vollasturen dat voor de betreffende projectcategorie en overeenstemmend met het initieel geïnstalleerde nominaal vermogen uit hernieuwbare energiebronnen werd gehanteerd, voor zover:
1° de installatie werd geïnstalleerd en uitgebaat volgens de regels van de kunst;
2° de opwekking van groene stroom niet gebeurt op basis van zonne-energie;
3° het aantal al ontvangen groenestroomcertificaten minstens 5 % ligt onder het aantal groenestroomcertificaten dat overeenkomt met het aantal vollasturen dat voor de betreffende projectcategorie en overeenstemmend met het initieel geïnstalleerde nominaal vermogen uit hernieuwbare energiebronnen werd gehanteerd.
In afwijking van het tweede en derde lid, krijgt een productie-installatie met startdatum voor 1 januari 2013 aanvullend een aantal groenestroomcertificaten gedurende de periode van vijf jaar na het verstrijken van de periode, vermeld in het tweede en derde lid, op basis van een bandingfactor die berekend is voor het deel van de oorspronkelijke investering of van eventuele extra investeringen in de installatie, dat op het moment van het verstrijken van de periode, vermeld in het tweede en derde lid, nog niet is afgeschreven. Ook indien er geen oorspronkelijke investering of extra investeringen zijn die nog niet zijn afgeschreven, wordt een bandingfactor berekend. Daarbij worden dan geen investeringskosten in rekening gebracht. De extra investeringen zijn uitgevoerd en in gebruik genomen voor 1 juli 2013. De waarde van de extra, nog niet volledig afgeschreven investeringen wordt enkel in rekening gebracht indien die minstens :
a) [... (vernietigd arrest Grondwettelijk Hof nr. 8/2014 van 23 januari 2014)]
b) 100.000 euro bedraagt; en
c) uitsluitend essentiële componenten betreft met het oog op groenestroomproductie.
Het aantal groenestroomcertificaten dat gedurende de periode, vermeld in het vierde lid, voor elke 1 000 kWh elektriciteit die wordt opgewekt uit hernieuwbare energiebronnen in installaties met startdatum voor 1 januari 2013 wordt toegekend, is gelijk aan 1, vermenigvuldigd met de voor die installatie van toepassing zijnde bandingfactor. De bandingfactor is in dit geval maximaal gelijk aan 1. De periode, vermeld in het vierde lid, kan eenmalig met vijf jaar worden verlengd voor zover nog altijd aan de voorwaarden, vermeld in het vierde lid wordt voldaan. Voor die nieuwe periode wordt een nieuwe bandingfactor berekend die maximaal gelijk is aan Btot voor het lopende kalenderjaar. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen kan aan het VEKA een verlenging van de steunperiode, vermeld in het vierde lid, aanvragen voor de eerste vijfjarige periode uiterlijk zes maanden na het verstrijken van de periode, vermeld in het tweede lid, indien geen verlenging op basis van het derde lid werd verkregen of uiterlijk zes maanden na het verstrijken van de termijn van verlenging, vermeld in het derde lid, indien wel een verlenging op basis van het derde lid werd verkregen, of als de aanvraag tot verlenging op basis van het derde lid door het VEKA werd geweigerd uiterlijk zes maanden vanaf die weigering. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen kan aan het VEKA een tweede vijfjarige periode, vermeld in dit lid, aanvragen uiterlijk zes maanden na het verstrijken van de eerste vijfjarige periode vermeld in het vierde lid.
Het VEKA oordeelt of een aanvraag, vermeld in het derde, vierde of vijfde lid, van de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen gegrond is. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen levert daarvoor de vereiste bewijsstukken aan het VEKA. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen stelt op eenvoudig verzoek alle benodigde aanvullende informatie aan het VEKA ter beschikking. Wanneer de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen een aanvraag tot verlenging, als vermeld in het vierde lid, indient zonder dat eerder een aanvraag tot verlenging, vermeld in het derde lid, werd ingediend, dan verliest deze installatie alle rechten tot verlenging van de steunperiode die ze kan verkrijgen op grond van het derde lid.
§1/1. Om de verlengingsaanvragen, vermeld in paragraaf 1, te behandelen en verwerken, betaalt de aanvrager vóór het indienen van de aanvraag een re tributie aan het Energiefonds, vermeld in artikel 3.2.1. De retributie bedraagt 4000 e
[... 4 more characters]
```

### flemish-energy-decree-2009 p-825cb6ff052f0bb67672f56b (cited by lk-a2bb5489-4344-4934-9ac8-a2b8017c3d3b)

```text
§ 2. Wat installaties betreft die elektriciteit opwekken uit hernieuwbare energiebronnen met startdatum vanaf 1 januari 2013 en gelegen in het Vlaamse Gewest, worden groenestroomcertificaten toegekend aan de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen.
In afwijking van het eerste lid worden, als het fotovoltaïsch zonne-energiesysteem in aanmerking komt om te voldoen aan de verplichting, vermeld in artikel 11.1.3, geen groenestroomcertificaten toegekend voor de opwekking van de hoeveelheid elektriciteit uit zonne-energie die nodig is om aan die voorwaarde te voldoen. Voor de hoeveelheid elektriciteit die door het fotovoltaïsche zonne-energiesysteem wordt geproduceerd bovenop de hoeveelheid die nodig is om aan die verplichting, vermeld in artikel 11.1.3, te voldoen, worden wel groenestroomcertificaten toegekend.
Een installatie met startdatum vanaf 1 januari 2013 krijgt enkel groenestroomcertificaten gedurende de afschrijvingsperiode die in de berekeningsmethodiek van de onrendabele top voor die hernieuwbare energietechnologie wordt gehanteerd.
Het aantal groenestroomcertificaten dat wordt toegekend voor elke 1 000 kWh elektriciteit die wordt opgewekt uit hernieuwbare energiebronnen in installaties met startdatum vanaf 1 januari 2013, is gelijk aan 1, vermenigvuldigd met de van toepassing zijnde bandingfactor.
De Vlaamse Regering kan de toekenning van groenestroomcertificaten ook beperken op basis van het aantal vollasturen die gehanteerd worden in de berekeningsmethodiek van de onrendabele top voor die hernieuwbare energietechnologie. De Vlaamse Regering kan daarnaast voor nieuwe installaties en verlengingsaanvragen met betrekking tot de periodes, vermeld in artikel 7.1.1, § 1, vierde en vijfde lid, van bestaande installaties het aantal groenestroomcertificaten begrenzen tot een bepaalde hoeveelheid groenestroomcertificaten.
Bij productie-installaties voor fotovoltaïsche zonne-energie met startdatum vanaf 1 januari 2013 komen uitbreidingen die vanaf 1 september 2019 tot en met 31 december 2022 in dienst genomen zijn en die aangesloten zijn op hetzelfde toegangspunt, waarbij het gezamenlijke maximale vermogen van de omvormers van de installatie na de uitbreiding meer bedraagt dan 5 MW, niet in aanmerking voor het toekennen van groenestroomcertificaten, voor zover niet minstens 36 maanden verstreken zijn vanaf de ingebruikname van de installatie of de ingebruikname van de laatste uitbreiding op dat toegangspunt.
```

### flemish-energy-decree-2009 p-73726890726178f5fbbe549b (context by lk-a2bb5489-4344-4934-9ac8-a2b8017c3d3b)

```text
§ 3. De Vlaamse Regering kan, in afwijking van § 2, derde lid, bepalen dat aan installaties waaraan groenestroomcertificaten werden toegekend, na afloop van de periode waarin de installatie voor steun in aanmerking komt op grond van § 2, derde lid, extra groenestroomcertificaten worden toegekend. Installaties die als brandstof gebruikmaken van biomassa komen echter niet in aanmerking voor een dergelijke verlenging.
De Vlaamse Regering legt de periode en de voorwaarden vast voor de toekenning van die extra certificaten, inclusief de manier waarop de bandingfactoren voor die extra steunperiode worden berekend.
Het aantal extra groenestroomcertificaten dat kan worden toegekend voor elke 1 000 kWh elektriciteit die wordt opgewekt uit hernieuwbare energiebronnen in een dergelijke installatie, is gelijk aan 1, vermenigvuldigd met de van toepassing zijnde bandingfactor. De bandingfactor is maximaal gelijk aan Btot
```

### flemish-energy-decree-2009 p-7ccb9a88c6fd8b00800eded5 (context by lk-a3c4b8cb-560c-4efa-bb02-168685f09a91)

```text
De netbeheerder en zijn werkmaatschappij kunnen de gegevens verkregen bij de uitoefening van zijn taken inzake databeheer, vermeld in artikel 4.1.8/2, niet gebruiken om commerciële diensten aan te bieden.
```

### flemish-energy-decree-2009 p-c867e7873f042048fe7b4aaa (cited by lk-a3c4b8cb-560c-4efa-bb02-168685f09a91)

```text
Onverminderd de toepassing van artikel 82 van de algemene verordening gegevensbescherming is de netbeheerder aan de betrokkene vergoeding verschuldigd van de schade die de betrokkene lijdt als gevolg van een inbreuk in verband met de persoonsgegevens die de netbeheerder beheert, valideert en bewaart. De betrokkene dient hiervoor enkel de schade en het oorzakelijk verband tussen de inbreuk en de schade te bewijzen.
De netbeheerder wordt in de rechten van de betrokkene gesteld ten opzichte van de veroorzaker van de inbreuk, voor de vergoeding die hij heeft betaald met toepassing van dit artikel.
```

### flemish-energy-decree-2009 p-4401169bac2bcbdf9ef1d677 (context by lk-a3c4b8cb-560c-4efa-bb02-168685f09a91)

```text
De betrokkene behoudt de zeggenschap over zijn persoonsgegevens uit de digitale meter, de elektronische meter en de analoge meter conform de diverse rechten en plichten voorzien door de wetgever, tenzij op basis van de gevallen en onder de voorwaarden en waarborgen, bepaald door of krachtens wet of decreet.
```

### flemish-energy-decree-2009 p-f19bbe04f3a608980dd66e0b (context by lk-a57ad1e6-aa53-46f2-ade9-900a45b7f4d0)

```text
§ 1. De netbeheerder heeft het recht het openbaar domein en de gemeentewegen te gebruiken voor de aanleg en het onderhoud van aardgasleidingen en elektrische lijnen boven of onder het openbaar domein, de gemeentewegen, en de bijbehorende uitrustingen, als hij over een voorafgaandelijke domeintoelating van de domeinbeheerder beschikt. Daarbij gelden de voorwaarden die de domeinbeheerder nuttig acht bij de verlening van de domeintoelating.
In afwijking van het eerste lid en onverminderd de bepalingen van artikel 4.1.28 hebben de netbeheerders, waarvan de gemeenten enerzijds geheel of gedeeltelijk en anderzijds rechtstreeks of onrechtstreeks aandeelhouder zijn, het recht om op het openbaar domein en de gemeentewegen die beheerd worden door een van hun deelnemende gemeenten, distributienetten aan te leggen, te onderhouden en uit te baten.
```

### flemish-energy-decree-2009 p-087d19dd62d67cb0224086aa (cited by lk-a57ad1e6-aa53-46f2-ade9-900a45b7f4d0)

```text
§ 2. In afwijking van de procedure, vermeld in paragraaf 1, wordt, als voor de geplande werkzaamheden, vermeld in paragraaf 1, zowel een domeintoelating als een omgevingsvergunning voor stedenbouwkundige handelingen nodig is, de aanvraag tot het verkrijgen van een domeintoelating samengevoegd met de aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen. Beide aanvragen worden samen ingediend bij het vergunningverlenende bestuursorgaan.
Het vergunningverlenende bestuursorgaan verzoekt binnen tien dagen na de ontvangst van de aanvraag elke domeinbeheerder van de gemeentewegen of elke domeinbeheerder op het openbaar domein van wie het geplande traject loopt of de werkzaamheden gepland zijn om een domeintoelating, als vermeld in paragraaf 1, te verlenen of af te wijzen. De door het verzoek gevatte domeinbeheerders brengen hun beslissing ter kennis van het vergunningverlenende bestuursorgaan, rekening houdend met volgende regelingen :
1° indien de vergunningsaanvraag onderworpen is aan een openbaar onderzoek, voorzien in het decreet van 25 april 2014 betreffende de omgevingsvergunning, wordt de beslissing ter kennis gebracht aan het vergunningverlenende bestuursorgaan binnen een termijn van dertig dagen, die ingaat de dag na deze waarop het openbaar onderzoek werd afgesloten;
2° in alle andere gevallen, wordt de beslissing ter kennis gebracht binnen een termijn van dertig dagen, ingaand de dag na deze van de ontvangst van het verzoek. Deze termijn kan door de domeinbeheerder eenmalig gemotiveerd worden verlengd met vijftien dagen.
Als de domeinbeheerder binnen de termijn, vermeld in het tweede lid, geen beslissing neemt, wordt de aanvraag tot het verkrijgen van de domeintoelating geacht te zijn toegestaan.
De beslissingen over het al dan niet verlenen van de domeintoelatingen en de omgevingsvergunning worden door het vergunningverlenende bestuursorgaan ter kennis gebracht van de aanvrager met een aangetekende brief of enige andere vorm van beveiligde zending, vermeld in artikel 2, 2°, van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
```

### flemish-energy-decree-2009 p-1dd889999a5643fed6bf7dd0 (context by lk-a57ad1e6-aa53-46f2-ade9-900a45b7f4d0)

```text
§ 3. De Vlaamse Regering kan nadere regels bepalen voor de na te leven voorwaarden, de dossiersamenstelling en de te volgen procedure.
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

### flemish-energy-decree-2009 p-6fd57c7c437469d5a7faecf5 (context by lk-aa3b3147-055a-469b-85b9-7ab4f0e03ad6)

```text
Een groenestroomcertificaat of warmtekracht-certificaat dat ingediend wordt in het kader van de certificatenverplichting, in de zin van artikel 7.1.5, § 1, in de periode van 1 mei van het jaar n tot en met 30 april van het jaar n+1, wordt geacht te zijn ingediend in het kader van de certificatenverplichting van het jaar n.
```

### flemish-energy-decree-2009 p-f2a7d9c97fd201e67b1907c0 (cited by lk-aa3b3147-055a-469b-85b9-7ab4f0e03ad6)

```text
§ 1. De Vlaamse Regering kan voorwaarden vastleggen waaraan kandidaat-verslaggevers en verslaggevers moeten voldoen. Die voorwaarden kunnen in elk geval betrekking hebben op de opleiding, beroepskennis en -ervaring.
Om als verslaggever te kunnen optreden is de natuurlijke persoon of in geval van een rechtspersoon de zaakvoerder, bestuurder of werknemer, onverminderd het eerste lid, houder van een van de volgende diploma's of van een daarmee gelijkgesteld diploma:
1° architect;
2° burgerlijk ingenieur-architect;
3° burgerlijk ingenieur;
4° industrieel ingenieur;
5° technisch ingenieur;
6° bio-ingenieur;
7° ...;
8° architect-assistent;
9° bachelor in de Bouw(kunde);
10° bachelor in de Elektromechanica: afstudeerrichting Klimatisering;
11° bachelor in de (Toegepaste) Architectuur;
12° interieurarchitect;
13° master in de Architectuur;
14° master in de Ingenieurswetenschappen;
15° master in de Ingenieurswetenschappen: afstudeerrichting Architectuur;
16° master in de Industriële Wetenschappen;
17° master in de Bio-ingenieurswetenschappen.
Onverminderd het tweede lid kan de Vlaamse Regering beslissen om de lijst, vermeld in het tweede lid, uit te breiden met conform het decreet van 30 april 2009 betreffende de kwalificatiestructuur erkende beroepskwalificaties.
```

### flemish-energy-decree-2009 p-31920b88fcf382af3ecb1f48 (context by lk-aa3b3147-055a-469b-85b9-7ab4f0e03ad6)

```text
Onverminderd artikel 11.1.6/1, § 1, tweede en derde lid, kan de Vlaamse Regering bijkomende voorwaarden vastleggen betreffende de onafhankelijke wijze van handelen van de verslaggever ten aanzien van opdrachtgevers en commerciële belangen.
De Vlaamse Regering kan categorieën van verslaggevers bepalen.
De Vlaamse Regering legt de procedure voor de erkenning van de verslaggevers vast.
```

