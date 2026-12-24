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
  "seconds": 13.7,
  "detail": "run by the remote factory executor at ea13c6262a7943e897a756a37853b492066cda4e"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.9,
  "detail": "run by the remote factory executor at ea13c6262a7943e897a756a37853b492066cda4e"
 }
]
```

## lk-0b160003-a110-4e16-8016-00000000d420

- inputSha256: `a804e711e33ba64ecac9c314fde178361d6da57c0852c60efab4881a218780b5`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-2a8380afe148dd87f508d443 (context), flemish-heritage-government-decree-2014/p-69c9bbbed96f5ceb486df204 (cited), flemish-heritage-government-decree-2014/p-02c51cb94b8fc2381a0d77b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000d420","kind":"deadline","title":"Unclaimed property removed in heritage restoration","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-69c9bbbed96f5ceb486df204","versionId":"1538258","versionStart":"2026-02-06","quote":"§3. Als de meegevoerde en opgeslagen zaken niet binnen negentig dagen na het meevoeren worden opgeëist door de rechthebbende, is de gerechtsdeurwaarder, de toezichthouder of de herstelinstantie gerechtigd ze te verkopen of, als verkoop niet mogelijk is, de zaak om niet aan een derde in eigendom over te dragen of te laten vernietigen."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-69c9bbbed96f5ceb486df204","versionId":"1538258","versionStart":"2026-02-06","quote":"De termijn van negentig dagen , vermeld in het eerste lid, hoeft niet te worden afgewacht zodra de kosten van bewaring, vermeerderd met de kosten die geraamd zijn voor de verkoop, de eigendomsoverdracht om niet of de vernietiging, in verhouding tot de waarde van de zaak onevenredig hoog worden. In voorkomend geval worden redelijke inspanningen geleverd om de rechthebbende te identificeren en tijdig op de hoogte te brengen van de voorgenomen eigendomsoverdracht of vernietiging."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-69c9bbbed96f5ceb486df204","versionId":"1538258","versionStart":"2026-02-06","quote":"Verkoop, eigendomsoverdracht om niet of vernietiging kan nooit plaatsvinden binnen veertien dagen na de verstrekking van het afschrift, vermeld in paragraaf 1, tenzij het gevaarlijke stoffen of eerder aan bederf onderhevige stoffen betreft."}],"actor":{"text":"Bailiff, supervisor or restoration authority","evidenceIds":["e1","e2","e3"]},"action":{"text":"May sell unclaimed stored items after ninety days from removal, or transfer free or destroy if sale impossible; disproportionate storage and disposal costs permit earlier action with reasonable identification and notice efforts. No disposal within fourteen days of copy delivery unless dangerous or perishable substances.","evidenceIds":["e1","e2","e3"]},"limitations":["Draft reading of archived Article 12.6.4. (Codex version 1538258; publisher start 2026-02-06T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-0b160003-a110-4e16-8016-00000000d481

- inputSha256: `e862cf4bd56da2fba8609f7dc4841da75e5d6dd7bc440ed6f585b989a74fedba`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-69c9bbbed96f5ceb486df204 (context), flemish-heritage-government-decree-2014/p-02c51cb94b8fc2381a0d77b9 (cited), flemish-heritage-government-decree-2014/p-1ee2ae6b22200c6ad057c0c8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000d481","kind":"financial","title":"Municipal share of heritage administrative enforcement receipts","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-02c51cb94b8fc2381a0d77b9","versionId":"1538259","versionStart":"2026-02-06","quote":"Een deel van de opbrengst van de bestuurlijke vervolging van een misdrijf of inbreuk als vermeld in artikel 11.2.2 en 11.2.4 van het Onroerenderfgoeddecreet van 12 juli 2013, artikel 13/1 en 13/2 van het decreet van 29 maart 2002 tot bescherming van varend erfgoed, en artikel 103 en 104 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, die op jaarbasis wordt geïnd door de Vlaamse overheid, komt toe aan de gemeente waarin de vaststelling gebeurde, op voorwaarde dat gemeentelijke personeelsleden, personeelsleden van een intergemeentelijk samenwerkingsverband of personeelsleden van de lokale politie het proces-verbaal of verslag van vaststelling waarop de bestuurlijke vervolging is gebaseerd, hebben opgesteld."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-02c51cb94b8fc2381a0d77b9","versionId":"1538259","versionStart":"2026-02-06","quote":"Het deel, vermeld in het eerste lid, wordt vastgesteld op 60% van de opbrengst die op jaarbasis is geïnd."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-02c51cb94b8fc2381a0d77b9","versionId":"1538259","versionStart":"2026-02-06","quote":"In het tweede lid wordt verstaan onder opbrengst: de geïnde gelden na aftrek van de kosten, gemaakt voor de gedwongen invordering van deze gelden."}],"actor":{"text":"Municipality where violation was established","evidenceIds":["e1","e2","e3"]},"action":{"text":"Receives 60% of annual proceeds after forced-recovery costs if qualifying municipal, intermunicipal or local police personnel drew up the underlying report.","evidenceIds":["e1","e2","e3"]},"limitations":["Draft reading of archived Article 12.7.1. (Codex version 1538259; publisher start 2026-02-06T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-0b160003-a110-4e16-8016-00000000d7a1

- inputSha256: `3bd8bf8c121243dd906557b21b1fbda678be42b1135fc82c9b17639a338dcce0`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-fdc6de8f31d40275c970a804 (context), flemish-heritage-government-decree-2014/p-36d769862251ffbb050f7b50 (cited), flemish-heritage-government-decree-2014/p-44b62fc537ca20622ba62e10 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000d7a1","kind":"reference","title":"Heritage project call publication and content","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"De minister lanceert een projectoproep als vermeld in artikel 10.3.2, minstens op de website van het agentschap."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"In de projectoproep bepaalt de minister al de volgende elementen:"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"1° het thema, de doelstellingen en de doelgroep van de oproep;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"2° het subsidiepercentage;"}],"actor":{"text":"Minister","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Publish project call at least on agency website and specify theme, objectives, target audience and subsidy rate among required elements.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Draft reading of archived Article 10.3.6. (Codex version 1542446; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-0b160003-a110-4e16-8016-00000000dacd

- inputSha256: `08bf4e439e688fd9b9daa5a2a8f77e0ee784a178ee2f91e99809fa386c26b194`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-f16daf121e88784c9277c1ae (context), flemish-heritage-government-decree-2014/p-4316a6e3300c809ae3e128b7 (cited), flemish-heritage-government-decree-2014/p-03782631fcdef38084e23b09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000dacd","kind":"reference","title":"Heritage project call payment implementing details","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4316a6e3300c809ae3e128b7","versionId":"1542459","versionStart":"2026-04-15","quote":"§4. De minister kan in de projectoproep de nadere regels bepalen over de uitbetaling van de subsidie en de berekening van het saldo, en de verplichte vermeldingen en documenten in het inhoudelijke eindverslag en het financiële eindrapport, vermeld in paragraaf 2."}],"actor":{"text":"Minister","evidenceIds":["e1"]},"action":{"text":"May specify payment, balance calculation and required information and documents for final substantive and financial reports in project call.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 10.3.13. (Codex version 1542459; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-0b160003-a110-4e16-8016-00000000dbfb

- inputSha256: `5627b31e514a4eb749fdd64ecf410d63dc8b5e5c7a32993f53fd32bab2a0473d`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-1ab3c055b908df02664e0955 (context), flemish-heritage-government-decree-2014/p-9a60d94269add89c9e541fa6 (cited), flemish-heritage-government-decree-2014/p-e72595d9cb3b4855121149cf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000dbfb","kind":"threshold","title":"Specific heritage project subsidy financial advice threshold","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9a60d94269add89c9e541fa6","versionId":"1542462","versionStart":"2026-04-15","quote":"§5. Voor de projectsubsidie vermeld in dit artikel is alleen voorafgaand aan de toekenning via ministerieel besluit het advies van Inspectie van Financiën vereist als het bedrag van de toegekende subsidie hoger is dan 500.000 euro."}],"actor":{"text":"Minister","evidenceIds":["e1"]},"action":{"text":"Prior Finance Inspectorate advice before award by ministerial decision required only when subsidy exceeds EUR 500,000.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 10.3.19. (Codex version 1542462; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-0b160003-a110-4e16-8016-00000000dccf

- inputSha256: `4bc9dfe67f95b3f09e1941dcf61d7c9b4f79eddbf522849f61f8f37fdb68af91`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-11cbe1d587dac6ab61569ad9 (context), flemish-heritage-government-decree-2014/p-176f37940c6bc8c09f702a42 (cited), flemish-heritage-government-decree-2014/p-4bfb23d3c2d746b86d67265e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000dccf","kind":"exception","title":"Temporary appointment of heritage enforcement personnel without required training","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-176f37940c6bc8c09f702a42","versionId":"1549970","versionStart":"2026-09-08","quote":"§11. In afwijking van paragraaf 2 en met behoud van de toepassing van paragraaf 9 kunnen personen die over de nodige kennis en eigenschappen beschikken maar de vereiste opleiding nog niet hebben gevolgd, worden aangesteld als toezichthouder of inspecteur Onroerend Erfgoed voor een niet-verlengbare termijn van vijf jaar."}],"actor":{"text":"Appointing authority","evidenceIds":["e1"]},"action":{"text":"May appoint suitably knowledgeable persons not yet trained as supervisor or heritage inspector for nonrenewable five-year period, subject to paragraph 9.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 12.4.1. (Codex version 1549970; publisher start 2026-09-08T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-0b160003-a110-4e16-8016-00000000dcd0

- inputSha256: `f1484abb62bc410cd3c9e239ab459f50750e0322bae0cc951e3c768e33882cd7`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-176f37940c6bc8c09f702a42 (context), flemish-heritage-government-decree-2014/p-4bfb23d3c2d746b86d67265e (cited), flemish-heritage-government-decree-2014/p-0ac0c9d5859e2ebfe4c8210b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000dcd0","kind":"obligation","title":"Heritage enforcement continuing training","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4bfb23d3c2d746b86d67265e","versionId":"1549970","versionStart":"2026-09-08","quote":"§12. Toezichthouders, met inbegrip van de toezichthouders vermeld in artikel 107, eerste lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, volgen bijscholing voor de onderwerpen, vermeld in paragraaf 2, eerste lid, 1° tot en met 6°, als ze daarvoor worden opgeroepen door het Agentschap Justitie en Handhaving of het agentschap."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4bfb23d3c2d746b86d67265e","versionId":"1549970","versionStart":"2026-09-08","quote":"Deze paragraaf is niet van toepassing op de personeelsleden van het operationele kader van de politiediensten, vermeld in artikel 2 van de wet op het politieambt van 5 augustus 1992."}],"actor":{"text":"Heritage supervisors","evidenceIds":["e1","e2"]},"action":{"text":"Attend specified continuing training when summoned by Justice and Enforcement Agency or heritage agency; operational police personnel excepted.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived Article 12.4.1. (Codex version 1549970; publisher start 2026-09-08T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-0b160003-a110-4e16-8016-00000000df0d

- inputSha256: `73f779dfaed7865078ce504255a44cc43c963ad698dfeadd702cf758b39261d3`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-20c4ef40ed914b607787d283 (context), flemish-heritage-government-decree-2014/p-47d40336cadd2450c2e15833 (cited), flemish-heritage-government-decree-2014/p-5e530d66130fbff37ba374e3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000df0d","kind":"reference","title":"Heritage operating subsidy award objectives and indicators","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-47d40336cadd2450c2e15833","versionId":"1553523","versionStart":"2026-12-03","quote":"Het toekenningsbesluit van de werkingssubsidie, vermeld in artikel 10.1.44, bevat minstens de volgende elementen:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-47d40336cadd2450c2e15833","versionId":"1553523","versionStart":"2026-12-03","quote":"1° de beoogde doelstellingen die met de subsidie ondersteund worden;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-47d40336cadd2450c2e15833","versionId":"1553523","versionStart":"2026-12-03","quote":"2° de activiteiten waarmee de beoogde doelstellingen gerealiseerd worden;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-47d40336cadd2450c2e15833","versionId":"1553523","versionStart":"2026-12-03","quote":"3° de indicatoren voor de evaluatie;"}],"actor":{"text":"Awarding authority","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Award decision specifies supported objectives, activities and evaluation indicators among minimum elements.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Draft reading of archived Article 10.1.48. (Codex version 1553523; publisher start 2026-12-03T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-0c201a87-3068-484f-9f62-e711e2b57bc3

- inputSha256: `11adc54ce0703130e548d9af493fa3d81a19835b8234b931f2b0e50baf29b3bd`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-cba319dad494228b7a3cbef5 (context), flemish-heritage-government-decree-2014/p-798e391529c6e653609bad7b (cited), flemish-heritage-government-decree-2014/p-15d59917c630ae697df22b43 (context), flemish-enforcement-framework-decree-2023-codex/p-0da898db09cdc81e9979bea8 (context), flemish-enforcement-framework-decree-2023-codex/p-651b21429096b56b45b8d572 (cited), flemish-enforcement-framework-decree-2023-codex/p-b7a13fbea9f4d273a499f72c (context), flemish-heritage-decree-2013/p-dd1e8ee285a00447388ea706 (context), flemish-heritage-decree-2013/p-19d077540184f88d01393560 (cited), flemish-heritage-decree-2013/p-58ea3c205f885b4950db4dc7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0c201a87-3068-484f-9f62-e711e2b57bc3","kind":"deadline","title":"Heritage administrative restoration appeal","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"§1. De overtreder kan tegen een bestuurlijke herstelbeslissing waarin hem een publieke herstelmaatregel of inperkende maatregel wordt opgelegd, beroep aantekenen bij de minister als vermeld in artikel 98 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023. Het beroep heeft geen schorsend karakter."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"Het beroep, vermeld in het eerste lid, wordt binnen een vervaltermijn van twintig dagen vanaf de kennisgeving van de bestuurlijke herstelbeslissing ingediend via het maatregelenregister of met een beveiligde zending die gericht is aan de minister. Als de beroepsindiener gehoord wil worden, meldt die dat in het beroepschrift."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"Het beroepschrift voldoet op straffe van onontvankelijkheid aan de volgende voorwaarden:"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"1° het bevat de voor- en achternaam en de woonplaats van de beroepsindiener of de maatschappelijke benaming en de zetel van de beroepsindiener."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"2° de beroepsindiener of de raadsman van de beroepsindiener heeft het beroep ondertekend. Een schriftelijke machtiging wordt bijgevoegd, tenzij de raadsman ingeschreven is als advocaat of advocaat-stagiair;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"3° het vermeldt het voorwerp van het beroep, met een omschrijving van de ingeroepen argumenten;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"4° het bevat een kopie van de bestreden beslissing."},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"Als het beroep, vermeld in het eerste lid, wordt ingediend via het maatregelenregister, is de voorwaarde, vermeld in het derde lid, 4°, niet van toepassing."},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"Wanneer het beroepschrift niet voldoet aan de voorwaarden uit het derde lid, vraagt de minister met een beveiligde zending aan de beroepsindiener om het beroepschrift te regulariseren. De regularisatie gebeurt via het maatregelenregister of met een beveiligde zending binnen een termijn van 7 dagen na de kennisgeving van het regularisatieverzoek."},{"id":"e10","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-651b21429096b56b45b8d572","versionId":"1483394","versionStart":"2023-09-08","quote":"§2. In afwijking van paragraaf 1 worden procedures die gericht zijn op het opleggen van bestuurlijke sancties of bestuurlijke publieke herstel- en beveiligingsmaatregelen, met inbegrip van handhavingsverzoeken, die al formeel waren opgestart vóór dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd, afgehandeld volgens de toen geldende procedurele regels, door de instanties die op dat ogenblik bevoegd waren."},{"id":"e11","sourceId":"flemish-heritage-decree-2013","passageId":"p-19d077540184f88d01393560","versionId":"1507133","versionStart":"2026-04-01","quote":"§1. Het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 is, met inbegrip van hoofdstuk 10, afdeling 2, 3, 4, 6, 8, 9, 10, 11, 12 en 13, van toepassing op dit hoofdstuk."},{"id":"e12","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"Als woonplaatskeuze bij de raadsman van de beroepsindiener wordt gedaan, wordt dat in het beroepschrift aangegeven;"}],"actor":{"text":"Offender subject to administrative public restoration or restrictive measure","evidenceIds":["e1","e2"]},"action":{"text":"May appeal to the minister within a lapse period of twenty days from notification of the decision, through the measures register or by secure delivery addressed to the minister. The appeal does not suspend the decision.","evidenceIds":["e1","e2"]},"conditions":[{"text":"On pain of inadmissibility, the notice of appeal: (1) states the appellant's first name, surname and home address, or company name and seat, and, if the appellant chooses domicile at their counsel, says so; (2) is signed by the appellant or their counsel, with a written authorisation unless the counsel is registered as an advocate or trainee advocate; (3) states the subject of the appeal and describes the arguments; and (4) contains a copy of the contested decision.","evidenceIds":["e3","e4","e12","e5","e6","e7"]},{"text":"An appellant who wants to be heard says so in the notice of appeal.","evidenceIds":["e2"]}],"exceptions":[{"text":"A copy of the contested decision is not required if the appeal is filed through the measures register.","evidenceIds":["e8"]},{"text":"A procedure to impose an administrative public restoration measure that was formally started before the Flemish Enforcement Framework Decree became applicable to the regulation concerned is handled under the procedural rules that applied then, by the bodies competent then. The appeal rules in this record are therefore not established for such a procedure. The framework decree became applicable to the enforcement chapter of the Immovable Heritage Decree through article 11.1.1, § 1, of that decree.","evidenceIds":["e10","e11"]}],"timing":[{"text":"The appeal period of twenty days from notification is a lapse period: the right to appeal ends when it has passed.","evidenceIds":["e2"]},{"text":"If the notice does not meet the conditions, the minister asks by secure delivery for it to be put right. The appellant does so through the measures register or by secure delivery within 7 days after notification of that request.","evidenceIds":["e9"]}],"limitations":["Draft reading of archived Article 12.6.2. (Codex version 1538256; publisher start 2026-02-06T00:00:00, end unspecified). The publisher dates are not a verified effective period.","The article does not say how the days are counted. Article 7 of the Flemish Enforcement Framework Decree (p-3af1a08e60bcb42641274e22) has general rules: a term starts on the next day and runs in calendar days, a registered letter is deemed received on the third working day after posting unless the contrary is proved, and a written communication is in time if it is sent or handed over within the term. Its rules on the start and calculation of terms are written for terms set by the framework decree itself, so their use for the twenty days of article 12.6.2 is not settled by the text.","The article does not say what follows if the notice is not put right within 7 days; the conditions themselves apply on pain of inadmissibility. The minister's decision periods and the implied rejection in § 3 are not stated here.","Transition (article 105, § 2, of the framework decree): the date on which the framework decree became applicable to heritage enforcement is not verified. The archived article 11.1.1 of the Immovable Heritage Decree has publisher start 1 April 2026, while article 12.6.2 has publisher start 6 February 2026; both are publisher dates only. The earlier appeal rules are not archived: the period, form and competent body for older procedures are UNKNOWN. Negative scenario: for a restoration procedure formally started before the framework decree applied, do not use the twenty-day period of this record.","LR5 improvement 2026-12-23: after the Opus review claude-20261223-rv16a, the admissibility conditions, the exception for filing through the register, the 7-day repair period and the effect of the lapse period were added from article 12.6.2, § 1.","LR5 improvement 2026-12-23: after the Opus review claude-20261223-fr1, the transitional exception of article 105, § 2, of the framework decree, the choice of domicile at counsel and the general rules on terms of article 7 of that decree were added.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-220870bc-dd98-4463-8418-340da28c6e86

- inputSha256: `4d662dcb3f60b69989a8e83b2d47d1a373cfdc875f2eb4165e4259b9fa4e4e6f`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-78bc76eedd9c834497c1448d (context), flemish-heritage-government-decree-2014/p-3a22c9fe35168d6061fd595d (cited), flemish-heritage-government-decree-2014/p-96a7a86c085652d1ffc5e498 (context), flemish-heritage-government-decree-2014/p-8206755bd00c21209306e2af (context), flemish-heritage-government-decree-2014/p-1d4e1708303a07c48419d413 (cited), flemish-heritage-government-decree-2014/p-0fd1508f81da67b19dbf755f (context), flemish-heritage-government-decree-2014/p-9c48b2235859a31d683b88d8 (context), flemish-heritage-government-decree-2014/p-292410884955fab14f0c7f0c (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-220870bc-dd98-4463-8418-340da28c6e86","kind":"deadline","title":"Subsidised heritage municipality: yearly financial report on the use of the cooperation-agreement subsidy by 30 April","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3a22c9fe35168d6061fd595d","versionId":"1456008","versionStart":"2023-01-01","quote":"Het agentschap oefent het jaarlijkse toezicht uit op de aanwending van de subsidie en kan hiervoor alle initiatieven nemen die het nodig acht."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3a22c9fe35168d6061fd595d","versionId":"1456008","versionStart":"2023-01-01","quote":"Met het oog op het toezicht, vermeld in het eerste lid, dient de erkende onroerenderfgoedgemeente een financiële rapportering in bij het agentschap uiterlijk op 30 april."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1d4e1708303a07c48419d413","versionId":"1455999","versionStart":"2023-01-01","quote":"Om gesubsidieerd te worden in het kader van een samenwerkingsovereenkomst moet een gemeente erkend zijn overeenkomstig artikel 3.2.4."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-292410884955fab14f0c7f0c","versionId":"1455997","versionStart":"2023-01-01","quote":"een subsidie toekennen aan een erkende onroerenderfgoedgemeente in het kader van een samenwerkingsovereenkomst."}],"actor":{"text":"Recognised heritage municipality that receives a subsidy under a cooperation agreement","evidenceIds":["e1","e2","e4"]},"action":{"text":"Submit a financial report to the agency for its yearly supervision of the use of the subsidy.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The municipality receives a subsidy under a cooperation agreement. Recognition is a condition for that subsidy; the report serves the supervision of its use.","evidenceIds":["e1","e2","e3","e4"]}],"timing":[{"text":"By 30 April at the latest.","evidenceIds":["e2"]}],"limitations":["Draft reading of archived Article 10.1.40. (Codex version 1456008; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The subsidy condition follows from the purpose of the report (supervision of the use of the subsidy); the second paragraph itself names only the recognised municipality. The article does not say which financial year the report covers. The yearly report for the evaluation of the agreement (Article 10.1.41) is a separate duty.","Negative scenario: a recognised heritage municipality without a subsidy has no subsidy whose use can be supervised, so this record does not state a report duty for it.","LR5 improvement 2026-12-23: subsidy condition, purpose of the supervision and deadline made explicit (review claude-20261223-rv16b, package lp-b66b36060381a050959c1fb3)."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-heritage-government-decree-2014 p-2a8380afe148dd87f508d443 (context by lk-0b160003-a110-4e16-8016-00000000d420)

```text
§2. De gerechtsdeurwaarder, de toezichthouder of de herstelinstantie zorgt voor de bewaring van de opgeslagen zaken en geeft die zaken terug aan de rechthebbende.
De gerechtsdeurwaarder, de toezichthouder of de herstelinstantie, vermeld in het eerste lid, zijn bevoegd om de afgifte op te schorten tot de kosten die verbonden zijn aan de ambtshalve uitvoering van de bestuurlijke herstel- of beveiligingsbeslissing, met inbegrip van de kosten voor de voorbereiding ervan, en de kosten van de bewaring, zijn voldaan. Als geen van de rechthebbenden als herstelplichtige overtreder of als houder van rechten als vermeld in artikel 71, §2, tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, kan worden beschouwd, kan de afgifte alleen afhankelijk worden gesteld van de betaling van de kosten van de bewaring.
```

### flemish-heritage-government-decree-2014 p-69c9bbbed96f5ceb486df204 (cited by lk-0b160003-a110-4e16-8016-00000000d420, lk-0b160003-a110-4e16-8016-00000000d481)

```text
§3. Als de meegevoerde en opgeslagen zaken niet binnen negentig dagen na het meevoeren worden opgeëist door de rechthebbende, is de gerechtsdeurwaarder, de toezichthouder of de herstelinstantie gerechtigd ze te verkopen of, als verkoop niet mogelijk is, de zaak om niet aan een derde in eigendom over te dragen of te laten vernietigen.
De termijn van negentig dagen , vermeld in het eerste lid, hoeft niet te worden afgewacht zodra de kosten van bewaring, vermeerderd met de kosten die geraamd zijn voor de verkoop, de eigendomsoverdracht om niet of de vernietiging, in verhouding tot de waarde van de zaak onevenredig hoog worden. In voorkomend geval worden redelijke inspanningen geleverd om de rechthebbende te identificeren en tijdig op de hoogte te brengen van de voorgenomen eigendomsoverdracht of vernietiging.
Verkoop, eigendomsoverdracht om niet of vernietiging kan nooit plaatsvinden binnen veertien dagen na de verstrekking van het afschrift, vermeld in paragraaf 1, tenzij het gevaarlijke stoffen of eerder aan bederf onderhevige stoffen betreft.
```

### flemish-heritage-government-decree-2014 p-02c51cb94b8fc2381a0d77b9 (cited by lk-0b160003-a110-4e16-8016-00000000d420, lk-0b160003-a110-4e16-8016-00000000d481)

```text
Een deel van de opbrengst van de bestuurlijke vervolging van een misdrijf of inbreuk als vermeld in artikel 11.2.2 en 11.2.4 van het Onroerenderfgoeddecreet van 12 juli 2013, artikel 13/1 en 13/2 van het decreet van 29 maart 2002 tot bescherming van varend erfgoed, en artikel 103 en 104 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, die op jaarbasis wordt geïnd door de Vlaamse overheid, komt toe aan de gemeente waarin de vaststelling gebeurde, op voorwaarde dat gemeentelijke personeelsleden, personeelsleden van een intergemeentelijk samenwerkingsverband of personeelsleden van de lokale politie het proces-verbaal of verslag van vaststelling waarop de bestuurlijke vervolging is gebaseerd, hebben opgesteld.
Het deel, vermeld in het eerste lid, wordt vastgesteld op 60% van de opbrengst die op jaarbasis is geïnd.
In het tweede lid wordt verstaan onder opbrengst: de geïnde gelden na aftrek van de kosten, gemaakt voor de gedwongen invordering van deze gelden.
```

### flemish-heritage-government-decree-2014 p-1ee2ae6b22200c6ad057c0c8 (context by lk-0b160003-a110-4e16-8016-00000000d481)

```text
De minister en de Vlaamse minister, bevoegd voor justitie en handhaving, stellen, elk wat hem of haar betreft, de algemene beleidslijnen, vermeld in artikel 76, eerste lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, vast bij ministerieel besluit als ze alleen de gewenste toepassing of de voorgenomen interpretatie betreffen van de regels voor de handhavingvan het Onroerenderfgoeddecreet van 12 juli 2013 en het decreet van 29 maart 2002 tot bescherming van varend erfgoed.
De algemene beleidslijnen, vermeld in het eerste lid, kunnen worden aangevuld en geconcretiseerd in een handhavingsprogramma Onroerend Erfgoed.
Het handhavingsprogramma Onroerend Erfgoed wordt vastgesteld door de Vlaamse regering. Het goedgekeurde handhavingsprogramma Onroerend Erfgoed wordt bekendgemaakt op de website van het agentschap. De minister kan het handhavingsprogramma Onroerend Erfgoed verder aanvullen of verfijnen.
De minister rapporteert periodiek, en minstens in het tweede en vijfde jaar van de regeerperiode, over de uitvoering van de beleidslijnen en het handhavingsprogramma Onroerend Erfgoed, vermeld in het eerste tot en met derde lid, in een handhavingsrapport Onroerend Erfgoed.
```

### flemish-heritage-government-decree-2014 p-fdc6de8f31d40275c970a804 (context by lk-0b160003-a110-4e16-8016-00000000d7a1)

```text
...
```

### flemish-heritage-government-decree-2014 p-36d769862251ffbb050f7b50 (cited by lk-0b160003-a110-4e16-8016-00000000d7a1)

```text
De minister lanceert een projectoproep als vermeld in artikel 10.3.2, minstens op de website van het agentschap.
In de projectoproep bepaalt de minister al de volgende elementen:
1° het thema, de doelstellingen en de doelgroep van de oproep;
2° het subsidiepercentage;
3° het maximumbedrag van de subsidie;
4° de subsidiabele en niet-subsidiabele projectkosten;
5° de maximale duurtijd en de uiterste startdatum van de projecten;
6° het totaalbudget dat beschikbaar is om de oproep tot projectsubsidieaanvragen te financieren;
7° de deelnemingsvoorwaarden;
8° de beoordelingscriteria, eventueel aangevuld met bijkomende beoordelingscriteria zoals vermeld in artikel 10.3.8, tweede lid;
9° de volgende elementen van de aanvraag- en selectieprocedure:
a) de indieningstermijn voor het aanvraagdossier;
b) de dossiersamenstelling van de subsidieaanvraag;
c) de selectieprocedure, en in voorkomend geval, de samenstelling en de nadere regels voor de werking en de organisatie van de jury;
d) de uiterste datum van de selectiebeslissing vermeld in artikel 10.3.10;
e) de wijze van openbaarmaking van de geselecteerde projecten;
10° de eventuele nadere regels over:
a) de uitvoering van en de rapportage over de voortgang van het project en de termijn waarin het inhoudelijk en financiële eindrapport vermeld in artikel 10.3.13, moet worden ingediend;
b) het toezicht op de aanwending van de subsidie en de uitbetaling van de subsidie.
```

### flemish-heritage-government-decree-2014 p-44b62fc537ca20622ba62e10 (context by lk-0b160003-a110-4e16-8016-00000000d7a1)

```text
Uiterlijk vóór de indieningstermijn in de projectoproep is verstreken, dient de aanvrager schriftelijk of via het daarvoor voorziene digitale platform een aanvraagdossier in bij het agentschap.
Het aanvraagdossier bevat al de volgende elementen:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een inhoudelijke beschrijving van het project, die al de volgende gegevens bevat:
a) een omschrijving van de probleemstelling, vraagstelling, nood of opportuniteit die aanleiding geeft tot het project;
b) een omschrijving van een of meer doelgroepen;
c) een uitwerking van de doelstellingen en de visie van het project in functie van de beoogde meerwaarde voor de doelgroep(en);
3° een motivatie waaruit blijkt dat het project voldoet aan de deelnemingsvoorwaarden, het thema en de doelstellingen vermeld in de projectoproep;
4° een plan van aanpak, dat al de volgende gegevens bevat:
a) de totale uitvoeringstermijn van het project;
b) een stappenplan met timing en opgave van de verschillende fasen, de beoogde tussentijdse resultaten en de mijlpalen van het project;
c) de uitvoerders van het project en de personen of organisaties die erbij betrokken zijn of zullen worden in functie van hun bijdrage in de verschillende fasen;
5° een financieel plan, dat al de volgende gegevens bevat:
a) de hoofdlijnen van de begroting voor het project;
b) een raming van de benodigde personeels- en werkingsmiddelen;
c) de financieringswijze van alle kosten die inherent zijn aan het project;
d) de opgave van subsidies die al zijn verkregen, of die nog te verwachten of nog aan te vragen zijn, en die de aanvrager op grond van andere wetgeving of reglementering dan dit besluit heeft verkregen of kan verkrijgen, en welke andere actoren het project mee bekostigen.
Het agentschap gaat na of het aanvraagdossier alle elementen, vermeld in het tweede lid, bevat en of de aanvraag voldoet aan de deelnemingsvoorwaarden vermeld in de projectoproep. Als het agentschap vaststelt dat de aanvraag niet alle elementen vermeld in het tweede lid bevat, kan het agentschap de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarin dat moet gebeuren. In de projectoproep vermeld in artikel 10.3.2, kan de termijn bepaald worden waarin het agentschap om ontbrekende gegevens of documenten kan verzoeken.
Als de aanvrager nalaat de ontbrekende gegevens of documenten in te dienen binnen de termijn vermeld in het verzoek tot aanvulling, vermeld in het derde lid of niet voldoet aan de deelnemingsvoorwaarden, wordt de aanvraag onontvankelijk verklaard . Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
```

### flemish-heritage-government-decree-2014 p-f16daf121e88784c9277c1ae (context by lk-0b160003-a110-4e16-8016-00000000dacd)

```text
§3. Het agentschap kan aan de begunstigde schriftelijk of via het daarvoor voorziene digitale platform op elk moment bijkomende verduidelijkingen of bewijsstukken van de gemaakte kosten vragen over het inhoudelijke en financiële eindrapport, vermeld in paragraaf 2, en de documenten die daarbij zijn gevoegd.
In het verzoek, vermeld in het eerste lid, bepaalt het agentschap de termijn waarin de begunstigde die verduidelijkingen of bewijstukken moet verstrekken. Als de aanvrager nalaat de gevraagde verduidelijkingen of stukken te verstrekken binnen de termijn vermeld in het verzoek kan de subsidie voor de niet-verantwoorde kosten verminderd worden.
```

### flemish-heritage-government-decree-2014 p-4316a6e3300c809ae3e128b7 (cited by lk-0b160003-a110-4e16-8016-00000000dacd)

```text
§4. De minister kan in de projectoproep de nadere regels bepalen over de uitbetaling van de subsidie en de berekening van het saldo, en de verplichte vermeldingen en documenten in het inhoudelijke eindverslag en het financiële eindrapport, vermeld in paragraaf 2.
```

### flemish-heritage-government-decree-2014 p-03782631fcdef38084e23b09 (context by lk-0b160003-a110-4e16-8016-00000000dacd)

```text
§5. Teveel uitbetaalde bedragen worden teruggevorderd.
```

### flemish-heritage-government-decree-2014 p-1ab3c055b908df02664e0955 (context by lk-0b160003-a110-4e16-8016-00000000dbfb)

```text
§4. Het ministerieel besluit tot toekenning van de projectsubsidie bevat al de volgende elementen:
1° de doelstellingen en doelgroep van de projectsubsidie;
2° het subsidiepercentage dat minstens 60% en maximaal 100% bedraagt;
3° het maximumbedrag van de projectsubsidie;
4° de subsidiabele en niet-subsidiabele projectkosten;
5° de maximale duurtijd en de uiterste startdatum van het project, en de eventuele modaliteiten voor verlenging;
6° de eventuele nadere regels voor de uitvoering en de rapportage over de voortgang van het project;
7° de termijn waarin de begunstigde een inhoudelijk eindrapport en een financieel eindrapport als vermeld in paragraaf 6 moet bezorgen aan het agentschap en de eventuele specifieke modaliteiten over het toezicht op de aanwending van de subsidie en de uitbetaling van de subsidie.
```

### flemish-heritage-government-decree-2014 p-9a60d94269add89c9e541fa6 (cited by lk-0b160003-a110-4e16-8016-00000000dbfb)

```text
§5. Voor de projectsubsidie vermeld in dit artikel is alleen voorafgaand aan de toekenning via ministerieel besluit het advies van Inspectie van Financiën vereist als het bedrag van de toegekende subsidie hoger is dan 500.000 euro.
```

### flemish-heritage-government-decree-2014 p-e72595d9cb3b4855121149cf (context by lk-0b160003-a110-4e16-8016-00000000dbfb)

```text
§6. Een voorschot van 70% van het maximaal toegekende bedrag van de projectsubsidie wordt uitbetaald bij de start van het project.
In functie van de uitbetaling van het saldo, bezorgt de begunstigde binnen de termijn bepaald in het besluit tot toekenning van de subsidie, die ingaat op de dag na de afloop van het project, een inhoudelijk eindrapport aan het agentschap, dat al de volgende gegevens bevat:
1° een beschrijving van het verloop van het project;
2° een weergave van de beoogde en de bereikte resultaten van het project;
3° een beknopte beschrijving van de activiteiten in het kader van het project en de prestaties die zijn geleverd.
Bij het inhoudelijke eindrapport wordt een financieel eindrapport gevoegd, dat al de volgende gegevens bevat:
1° een gedetailleerde financiële eindafrekening waaruit blijkt waarvoor de kosten werden aangewend;
2° een aanvraag tot uitbetaling van het saldo van de projectsubsidie;
3° een staat van de werkelijke inkomsten die betrekking hebben op het project;
4° een afrekening van de bedragen die ontvangen zijn op grond van andere wetgeving of reglementering dan dit besluit.
Het agentschap kan aan de begunstigde schriftelijk of via het daarvoor voorziene digitale platform op elk moment bijkomende verduidelijkingen of bewijsstukken van de gemaakte kosten vragen met betrekking tot het inhoudelijke en financiële eindrapport, vermeld in het tweede en derde lid, en de documenten die daarbij zijn gevoegd. In dat verzoek bepaalt het agentschap de termijn waarin dat moet gebeuren. Als de aanvrager nalaat de gevraagde verduidelijkingen of stukken te verstrekken binnen de termijn vermeld in het verzoek kan de subsidie met betrekking voor de niet-verantwoorde kosten verminderd worden.
De minister kan in het besluit tot toekenning de nadere regels bepalen over de uitbetaling van de subsidie en de berekening van het saldo, en de verplichte vermeldingen en documenten in het inhoudelijke eindverslag en het financiële eindrapport, vermeld in het tweede en derde lid.
```

### flemish-heritage-government-decree-2014 p-11cbe1d587dac6ab61569ad9 (context by lk-0b160003-a110-4e16-8016-00000000dccf)

```text
§10. De Vlaamse minister, bevoegd voor justitie en handhaving, kan opleidingen die zijn georganiseerd vóór de opleidingsvereisten, vermeld in paragraaf 2, 1° tot en met 5°, en paragraaf 5, van toepassing waren, gelijkstellen met alle of bepaalde opleidingen of modules, vermeld in paragraaf 2, 1° tot en met 5°, en paragraaf 5.
De Vlaamse minister, bevoegd voor justitie en handhaving, kan een lijst bepalen met gelijkwaardige diploma’s en getuigschriften, waarvan de houders vrijgesteld zijn van alle of bepaalde opleidingen of modules, vermeld in paragraaf 2, 1° tot en met 5°, en paragraaf 5.
De minister kan in dezelfde zin als in het eerste en tweede lid beslissen, voor wat betreft de module, vermeld in paragraaf 2, 6°.
```

### flemish-heritage-government-decree-2014 p-176f37940c6bc8c09f702a42 (cited by lk-0b160003-a110-4e16-8016-00000000dccf, lk-0b160003-a110-4e16-8016-00000000dcd0)

```text
§11. In afwijking van paragraaf 2 en met behoud van de toepassing van paragraaf 9 kunnen personen die over de nodige kennis en eigenschappen beschikken maar de vereiste opleiding nog niet hebben gevolgd, worden aangesteld als toezichthouder of inspecteur Onroerend Erfgoed voor een niet-verlengbare termijn van vijf jaar.
```

### flemish-heritage-government-decree-2014 p-4bfb23d3c2d746b86d67265e (cited by lk-0b160003-a110-4e16-8016-00000000dccf, lk-0b160003-a110-4e16-8016-00000000dcd0)

```text
§12. Toezichthouders, met inbegrip van de toezichthouders vermeld in artikel 107, eerste lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, volgen bijscholing voor de onderwerpen, vermeld in paragraaf 2, eerste lid, 1° tot en met 6°, als ze daarvoor worden opgeroepen door het Agentschap Justitie en Handhaving of het agentschap.
Deze paragraaf is niet van toepassing op de personeelsleden van het operationele kader van de politiediensten, vermeld in artikel 2 van de wet op het politieambt van 5 augustus 1992.
```

### flemish-heritage-government-decree-2014 p-0ac0c9d5859e2ebfe4c8210b (context by lk-0b160003-a110-4e16-8016-00000000dcd0)

```text
De premienemer dient een premiedossier voor de erfgoedpremie via oproep schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap voor de uiterste indieningsdatum vermeld in de oproep.
Het premiedossier bevat de volgende elementen, als die van toepassing zijn:
1° een volledig ingevuld en ondertekend aanvraagformulier, dat ter beschikking wordt gesteld op de website van het agentschap;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen, in voorkomend geval met duidelijke verwijzing naar de relevante bepalingen van het goedgekeurde beheersplan;
5° een kostenraming met uitsplitsing per post of een gedetailleerde verwijzing naar de door de minister vastgestelde lijst met forfaitaire werken;
6° bij beschermde monumenten die bestemd zijn voor de rooms-katholieke eredienst: het actuele kerkenbeleidsplan van de gemeente in kwestie;
7° in voorkomend geval, een uittreksel van het onderhoudslogboek, vermeld in artikel 11.2.12, § 1, tweede lid;
8° in het geval vermeld in artikel 11.2.12, § 2, de statuten van de stichting of de vereniging, een bewijs dat het beheer van het onroerend goed in kwestie schriftelijk eraan is toegewezen voor een periode van minstens vijf jaar en een overzicht van de onroerende goederen in het beheer van de stichting of de vereniging;
9° alle relevante documenten over de aanstelling van de ontwerper, of de motivatie waarom er geen ontwerper hoeft te worden aangesteld;
10° in voorkomend geval, de bijkomende documenten die zijn opgesomd in de dossiersamenstelling in de oproep;
In de oproep bepaalt de minister de nadere regels voor de inhoud en de uiterste indieningsdatum voor het premiedossier.
```

### flemish-heritage-government-decree-2014 p-20c4ef40ed914b607787d283 (context by lk-0b160003-a110-4e16-8016-00000000df0d)

```text
De begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, bezorgt de volgende stukken voorafgaand aan de toekenning schriftelijk aan het agentschap:
1° een actieplan, dat minstens een beschrijving bevat van de doelstellingen en de activiteiten, en waarin de indicatoren zijn opgenomen;
2° een globale kostenraming. Als ook andere overheidsbijdragen aangevraagd worden, voegt de begunstigde een volledig overzicht van die andere overheidsbijdragen bij de globale kostenraming.
```

### flemish-heritage-government-decree-2014 p-47d40336cadd2450c2e15833 (cited by lk-0b160003-a110-4e16-8016-00000000df0d)

```text
Het toekenningsbesluit van de werkingssubsidie, vermeld in artikel 10.1.44, bevat minstens de volgende elementen:
1° de beoogde doelstellingen die met de subsidie ondersteund worden;
2° de activiteiten waarmee de beoogde doelstellingen gerealiseerd worden;
3° de indicatoren voor de evaluatie;
4° de periode waarin de gesubsidieerde activiteiten plaatsvinden;
5° het bedrag van de subsidie en de eventuele indexering van de subsidie;
6° de subsidiabele en niet-subsidiabele kosten;
7° de eventuele nadere regels voor de rapportering, het toezicht en de evaluatie van de subsidie;
8° de eventuele specifieke modaliteiten over de uitbetaling;
9° de eventuele nadere voorwaarden voor het gebruik van de subsidie en voor de gesubsidieerde activiteiten.
Bij de bepaling van het bedrag van de werkingssubsidie, vermeld in het eerste lid, 5°, worden minstens de volgende criteria in overweging genomen:
1° de wijze waarop en mate waarin de gesubsidieerde activiteiten bijdragen aan het Vlaamse onroerenderfgoedbeleid;
2° de haalbaarheid, het realiteitsgehalte en de transparantie van de kostenraming, vermeld in artikel 10.1.47, 2°.
Gedurende de looptijd van een subsidieperiode kan de begunstigde het actieplan en de kostenraming, vermeld in artikel 10.1.47, aanpassen na goedkeuring of op verzoek van de minister. Als de aanpassing geen budgettaire impact heeft en als alleen het actieplan gewijzigd wordt, is alleen de toelating van het agentschap vereist.
De minister kan de bedragen, vermeld in het eerste lid, 5°, gedurende de looptijd van een meerjarige subsidie bijstellen omdat er beleidswijzigingen of besparingsmaatregelen zijn.
```

### flemish-heritage-government-decree-2014 p-5e530d66130fbff37ba374e3 (context by lk-0b160003-a110-4e16-8016-00000000df0d)

```text
De begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, engageert zich om het belang van het gebruik van het Nederlands te erkennen bij de uitvoering van de gesubsidieerde activiteiten.
```

### flemish-heritage-government-decree-2014 p-cba319dad494228b7a3cbef5 (context by lk-0c201a87-3068-484f-9f62-e711e2b57bc3)

```text
§2. Herstelschikkingen worden bekrachtigd door de leidend ambtenaar van het agentschap of zijn gemachtigde, of, wanneer de financiële tegenwaarde van de publieke schade die feitelijk onhersteld blijft een begroot bedrag van meer dan 500.000 EURO overstijgt, de minister.
```

### flemish-heritage-government-decree-2014 p-798e391529c6e653609bad7b (cited by lk-0c201a87-3068-484f-9f62-e711e2b57bc3)

```text
§1. De overtreder kan tegen een bestuurlijke herstelbeslissing waarin hem een publieke herstelmaatregel of inperkende maatregel wordt opgelegd, beroep aantekenen bij de minister als vermeld in artikel 98 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023. Het beroep heeft geen schorsend karakter.
Het beroep, vermeld in het eerste lid, wordt binnen een vervaltermijn van twintig dagen vanaf de kennisgeving van de bestuurlijke herstelbeslissing ingediend via het maatregelenregister of met een beveiligde zending die gericht is aan de minister. Als de beroepsindiener gehoord wil worden, meldt die dat in het beroepschrift.
Het beroepschrift voldoet op straffe van onontvankelijkheid aan de volgende voorwaarden:
1° het bevat de voor- en achternaam en de woonplaats van de beroepsindiener of de maatschappelijke benaming en de zetel van de beroepsindiener. Als woonplaatskeuze bij de raadsman van de beroepsindiener wordt gedaan, wordt dat in het beroepschrift aangegeven;
2° de beroepsindiener of de raadsman van de beroepsindiener heeft het beroep ondertekend. Een schriftelijke machtiging wordt bijgevoegd, tenzij de raadsman ingeschreven is als advocaat of advocaat-stagiair;
3° het vermeldt het voorwerp van het beroep, met een omschrijving van de ingeroepen argumenten;
4° het bevat een kopie van de bestreden beslissing.
Als het beroep, vermeld in het eerste lid, wordt ingediend via het maatregelenregister, is de voorwaarde, vermeld in het derde lid, 4°, niet van toepassing.
Overtuigingsstukken die al in het hersteldossier zijn opgenomen, hoeven niet gevoegd te worden bij het beroepschrift, vermeld in het tweede lid. Het beroepschrift bevat in voorkomend geval een inventaris van de overtuigingsstukken.
Wanneer het beroepschrift niet voldoet aan de voorwaarden uit het derde lid, vraagt de minister met een beveiligde zending aan de beroepsindiener om het beroepschrift te regulariseren. De regularisatie gebeurt via het maatregelenregister of met een beveiligde zending binnen een termijn van 7 dagen na de kennisgeving van het regularisatieverzoek.
```

### flemish-heritage-government-decree-2014 p-15d59917c630ae697df22b43 (context by lk-0c201a87-3068-484f-9f62-e711e2b57bc3)

```text
§2. De minister neemt kennis van het hersteldossier via het maatregelenregister.
In geval van technische onmogelijkheid wordt de herstelinstantie die de bestuurlijke herstelbeslissing heeft genomen, verzocht het hersteldossier integraal over te maken aan de minister binnen de termijn die de minister bepaalt.
```

### flemish-enforcement-framework-decree-2023-codex p-0da898db09cdc81e9979bea8 (context by lk-0c201a87-3068-484f-9f62-e711e2b57bc3)

```text
§1. Vanaf de van toepassingstelling van dit decreet op Vlaamse regelgeving, wordt het recht om een bestuurlijke sanctie op te leggen wegens een schending van Vlaamse regelgeving conform de bepalingen van dit decreet uitgeoefend door de beboetingsinstantie die voor de Vlaamse regelgeving in kwestie bevoegd is.
Vanaf de van toepassingstelling van dit decreet op Vlaamse regelgeving, wordt het recht om herstelmaatregelen op te leggen of te doen opleggen met het oog op het herstel van publieke schade als gevolg van een schending van Vlaamse regelgeving uitgeoefend conform de bepalingen van dit decreet door de herstelinstantie die voor de Vlaamse regelgeving in kwestie bevoegd is.
```

### flemish-enforcement-framework-decree-2023-codex p-651b21429096b56b45b8d572 (cited by lk-0c201a87-3068-484f-9f62-e711e2b57bc3)

```text
§2. In afwijking van paragraaf 1 worden procedures die gericht zijn op het opleggen van bestuurlijke sancties of bestuurlijke publieke herstel- en beveiligingsmaatregelen, met inbegrip van handhavingsverzoeken, die al formeel waren opgestart vóór dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd, afgehandeld volgens de toen geldende procedurele regels, door de instanties die op dat ogenblik bevoegd waren.
```

### flemish-enforcement-framework-decree-2023-codex p-b7a13fbea9f4d273a499f72c (context by lk-0c201a87-3068-484f-9f62-e711e2b57bc3)

```text
§3. De verjaringsregels, vervat in artikel 35, 2°, en artikel 50, zijn, met inbegrip van het geval, vermeld in paragraaf 2, onmiddellijk van toepassing, behalve als het recht om de bestuurlijke sanctie of de publieke herstelmaatregel op te leggen, al is vervallen voor dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd.
Als het recht om publieke herstelmaatregelen op te leggen of te doen opleggen is ontstaan vooraleer artikel 50 van dit decreet erop van toepassing werd, beginnen de termijnen, vermeld in artikel 50 van dit decreet, maar te lopen vanaf de dag waarop artikel 50 van dit decreet op dat recht van toepassing werd. De totale duur van de verjaringstermijn mag evenwel de verjaringstermijn die van toepassing is op dat recht voor artikel 50 van dit decreet erop van toepassing werd, niet overschrijden, onverminderd de toepassing van artikel 26 van de wet van 17 april 1878 houdende de voorafgaande titel van het Wetboek van Strafvordering.
```

### flemish-heritage-decree-2013 p-dd1e8ee285a00447388ea706 (context by lk-0c201a87-3068-484f-9f62-e711e2b57bc3)

```text
...
```

### flemish-heritage-decree-2013 p-19d077540184f88d01393560 (cited by lk-0c201a87-3068-484f-9f62-e711e2b57bc3)

```text
§1. Het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 is, met inbegrip van hoofdstuk 10, afdeling 2, 3, 4, 6, 8, 9, 10, 11, 12 en 13, van toepassing op dit hoofdstuk.
In aanvulling van artikel 71, §2, derde lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 is de uitvoering van publieke herstel- en beveiligings-maatregelen vrijgesteld van de vergunningen, toelatingen of machtigingen die zijn ingesteld door dit decreet of de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009.
```

### flemish-heritage-decree-2013 p-58ea3c205f885b4950db4dc7 (context by lk-0c201a87-3068-484f-9f62-e711e2b57bc3)

```text
§2. De uitvoering van handelingen conform de maatregelen die zijn besloten in een herstelschikking, kan nooit leiden tot het verval van het recht om voor de voormelde handelingen een premie aan te vragen volgens de normaal geldende regels.
```

### flemish-heritage-government-decree-2014 p-78bc76eedd9c834497c1448d (context by lk-220870bc-dd98-4463-8418-340da28c6e86)

```text
De subsidie wordt gedurende de looptijd van de samenwerkingsovereenkomst jaarlijks beschikbaar gesteld in de vorm van een voorschot en een saldo:
1° een voorschot van 80 % van het jaarlijkse subsidiebedrag wordt uitbetaald uiterlijk op 1 april van het lopende werkingsjaar;
2° een saldo van het jaarlijkse subsidiebedrag wordt uitbetaald na de uitvoering van het jaarlijkse toezicht op de aanwending van de subsidie, vermeld in artikel 10.1.40, op basis van verantwoorde kosten.
```

### flemish-heritage-government-decree-2014 p-3a22c9fe35168d6061fd595d (cited by lk-220870bc-dd98-4463-8418-340da28c6e86)

```text
Het agentschap oefent het jaarlijkse toezicht uit op de aanwending van de subsidie en kan hiervoor alle initiatieven nemen die het nodig acht.
Met het oog op het toezicht, vermeld in het eerste lid, dient de erkende onroerenderfgoedgemeente een financiële rapportering in bij het agentschap uiterlijk op 30 april.
Met het oog op het toezicht, vermeld in het eerste lid, kan de minister nader bepalen welke kosten al dan niet in aanmerking komen voor subsidiëring.
Het agentschap brengt de erkende onroerenderfgoedgemeente schriftelijk op de hoogte van de resultaten van het jaarlijkse toezicht.
Als er bij het jaarlijkse toezicht ernstige tekortkomingen worden vastgesteld, wordt het saldo niet of slechts gedeeltelijk uitbetaald.
```

### flemish-heritage-government-decree-2014 p-96a7a86c085652d1ffc5e498 (context by lk-220870bc-dd98-4463-8418-340da28c6e86)

```text
Het agentschap voert jaarlijks een evaluatie uit op de naleving van de samenwerkingsovereenkomst. De erkende onroerenderfgoedgemeente bezorgt hiertoe aan het agentschap een jaarlijks rapport.
Het agentschap kan voor de evaluatie, vermeld in het eerste lid, alle initiatieven nemen die het nodig acht.
Het agentschap brengt de erkende onroerenderfgoedgemeente schriftelijk op de hoogte van de resultaten van de evaluatie, vermeld in het eerste lid.
Als er bij de jaarlijkse evaluatie ernstige tekortkomingen worden vastgesteld, kan de minister op voorstel van het agentschap beslissen om de samenwerkingsovereenkomst vervroegd te beëindigen. Die beslissing heeft dezelfde gevolgen als de beslissing over de intrekking van de erkenning.
```

### flemish-heritage-government-decree-2014 p-8206755bd00c21209306e2af (context by lk-220870bc-dd98-4463-8418-340da28c6e86)

```text
De samenwerkingsovereenkomst heeft een looptijd van drie jaar of zes jaar.
De aanvrager dient de subsidieaanvraag schriftelijk in bij het agentschap uiterlijk op 15 januari van het eerste of het vierde jaar van de lokale beleidscyclus. In het eerste geval heeft de samenwerkingsovereenkomst een looptijd van zes jaar. In het tweede geval heeft de samenwerkingsovereenkomst een looptijd van drie jaar. De samenwerkingsovereenkomst vangt aan op 1 januari van het jaar dat volgt op het jaar waarin de subsidieaanvraag is goedgekeurd.
```

### flemish-heritage-government-decree-2014 p-1d4e1708303a07c48419d413 (cited by lk-220870bc-dd98-4463-8418-340da28c6e86)

```text
Om gesubsidieerd te worden in het kader van een samenwerkingsovereenkomst moet een gemeente erkend zijn overeenkomstig artikel 3.2.4.
Als de erkenning van een onroerenderfgoedgemeente gedurende de looptijd van de samenwerkingsovereenkomst is ingetrokken overeenkomstig artikel 3.2.12 of 3.2.13, heeft zij geen recht op een subsidie voor het jaar waarin de erkenning wordt ingetrokken en is zij gehouden tot de onmiddellijke terugbetaling van de reeds uitbetaalde subsidie van het lopende jaar, overeenkomstig artikel 13, eerste lid, 1°, van de wet van 16 mei 2003 tot vaststelling van de algemene bepalingen die gelden voor de begrotingen, de controle op de subsidies en voor de boekhouding van de gemeenschappen en de gewesten, alsook voor de organisatie van de controle door het Rekenhof.
```

### flemish-heritage-government-decree-2014 p-0fd1508f81da67b19dbf755f (context by lk-220870bc-dd98-4463-8418-340da28c6e86)

```text
De aanvrager kan de subsidieaanvraag gelijktijdig indienen met de aanvraag tot erkenning als onroerenderfgoedgemeente, vermeld in artikel 3.2.2.
```

### flemish-heritage-government-decree-2014 p-9c48b2235859a31d683b88d8 (context by lk-220870bc-dd98-4463-8418-340da28c6e86)

```text
Het agentschap evalueert driejaarlijks de naleving van de samenwerkingsoverkomst op basis van:
1° een tussentijdse evaluatie;
2° een eindevaluatie.
Het erkend onroerenderfgoeddepot bezorgt de volgende documenten aan het agentschap voor de evaluaties, vermeld in het eerste lid:
1° een tussentijds inhoudelijk rapport;
2° een inhoudelijk eindrapport.
Het agentschap kan voor de evaluatie, vermeld in het eerste lid, alle initiatieven nemen die het nodig acht.
Het agentschap brengt het erkende onroerenderfgoeddepot schriftelijk op de hoogte van de resultaten van de tussentijdse evaluatie, vermeld in het eerste lid, 1°, en van de eindevaluatie, vermeld in het eerste lid, 2°.
Als er bij de tussentijdse evaluatie ernstige tekortkomingen worden vastgesteld, kan de minister op voorstel van het agentschap beslissen om de samenwerkingsovereenkomst vervroegd te beëindigen. Die beslissing heeft dezelfde gevolgen als de beslissing over de intrekking van de erkenning.
```

### flemish-heritage-government-decree-2014 p-292410884955fab14f0c7f0c (cited by lk-220870bc-dd98-4463-8418-340da28c6e86)

```text
De minister kan overeenkomstig de bepalingen van dit besluit en binnen de perken van de daarvoor bestemde kredieten op de begroting van de Vlaamse Gemeenschap een subsidie toekennen aan een erkende onroerenderfgoedgemeente in het kader van een samenwerkingsovereenkomst.
```

