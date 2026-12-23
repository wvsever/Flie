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
  "seconds": 11.2,
  "detail": "run by the remote factory executor at ebc2ed23b2432338af79a2d76ac81133a543a7ee"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.5,
  "detail": "run by the remote factory executor at ebc2ed23b2432338af79a2d76ac81133a543a7ee"
 }
]
```

## lk-0b160003-a110-4e16-8016-00000000d7a1

- inputSha256: `3bd8bf8c121243dd906557b21b1fbda678be42b1135fc82c9b17639a338dcce0`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-fdc6de8f31d40275c970a804 (context), flemish-heritage-government-decree-2014/p-36d769862251ffbb050f7b50 (cited), flemish-heritage-government-decree-2014/p-44b62fc537ca20622ba62e10 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000d7a1","kind":"reference","title":"Heritage project call publication and content","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"De minister lanceert een projectoproep als vermeld in artikel 10.3.2, minstens op de website van het agentschap."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"In de projectoproep bepaalt de minister al de volgende elementen:"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"1° het thema, de doelstellingen en de doelgroep van de oproep;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"2° het subsidiepercentage;"}],"actor":{"text":"Minister","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Publish project call at least on agency website and specify theme, objectives, target audience and subsidy rate among required elements.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Draft reading of archived Article 10.3.6. (Codex version 1542446; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-0b160003-a110-4e16-8016-00000000d931

- inputSha256: `7c0532409c3c7565f43b657659e3b0e81796b4512ef95b203641b7a36fcfba35`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-13496f4057487c85ddaaaa27 (context), flemish-heritage-government-decree-2014/p-07165031a254463291158cde (cited), flemish-heritage-government-decree-2014/p-8ea9f458f1f09c736dcf97b5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000d931","kind":"deadline","title":"Heritage project selection decision","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-07165031a254463291158cde","versionId":"1542455","versionStart":"2026-04-15","quote":"De minister beslist uiterlijk op de datum vermeld in de projectoproep welke projecten geselecteerd zijn. Het agentschap brengt de indieners van de projectvoorstellen schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing van de minister."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-07165031a254463291158cde","versionId":"1542455","versionStart":"2026-04-15","quote":"Aan de geselecteerde projecten kent de minister een projectsubsidie toe."}],"actor":{"text":"Minister and agency","evidenceIds":["e1","e2"]},"action":{"text":"Minister selects projects by date in call and awards subsidy to selected projects; agency notifies applicants in writing or via designated digital platform.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived Article 10.3.10. (Codex version 1542455; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-0b160003-a110-4e16-8016-00000000d995

- inputSha256: `e189463323b3e6adaa9189b5d4c7aca81d934f1136336e18b1cd24814077ca00`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-07165031a254463291158cde (context), flemish-heritage-government-decree-2014/p-8ea9f458f1f09c736dcf97b5 (cited), flemish-heritage-government-decree-2014/p-3078ae4cf23f00e2a7b9c3b8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000d995","kind":"threshold","title":"Heritage call financial inspection advice","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-8ea9f458f1f09c736dcf97b5","versionId":"1542456","versionStart":"2026-04-15","quote":"Voor de projectsubsidies vermeld in artikel 10.3.2 van dit besluit gelden de volgende regels over voorafgaande controle als vermeld in artikel 71, §3, van het Besluit Vlaamse Codex Overheidsfinanciën van 17 mei 2019:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-8ea9f458f1f09c736dcf97b5","versionId":"1542456","versionStart":"2026-04-15","quote":"1° voor de beslissing tot lancering van een projectoproep vermeld in artikel 10.3.6 is het voorafgaande advies van Inspectie van Financiën vereist;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-8ea9f458f1f09c736dcf97b5","versionId":"1542456","versionStart":"2026-04-15","quote":"2° voor de projectsubsidie vermeld in artikel 10.3.10, tweede lid, is alleen voorafgaand aan de toekenning via ministerieel besluit het advies van de Inspectie van Financiën vereist als het bedrag van de toegekende subsidie hoger dan 500.000 euro is."}],"actor":{"text":"Minister","evidenceIds":["e1","e2","e3"]},"action":{"text":"Prior Finance Inspectorate advice required for launching call; before individual award by ministerial decision it is required only if grant exceeds EUR 500,000.","evidenceIds":["e1","e2","e3"]},"limitations":["Draft reading of archived Article 10.3.10/1. (Codex version 1542456; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-0b160003-a110-4e16-8016-00000000dacb

- inputSha256: `a377460f0a107ca241e3ef9ec2ce762079411a83144d00db526fc719746c7ba1`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-b372020f58867e622e9a5aab (context), flemish-heritage-government-decree-2014/p-f16daf121e88784c9277c1ae (cited), flemish-heritage-government-decree-2014/p-4316a6e3300c809ae3e128b7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000dacb","kind":"financial","title":"Heritage project subsidy unsupported expense reduction","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f16daf121e88784c9277c1ae","versionId":"1542459","versionStart":"2026-04-15","quote":"§3. Het agentschap kan aan de begunstigde schriftelijk of via het daarvoor voorziene digitale platform op elk moment bijkomende verduidelijkingen of bewijsstukken van de gemaakte kosten vragen over het inhoudelijke en financiële eindrapport, vermeld in paragraaf 2, en de documenten die daarbij zijn gevoegd."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f16daf121e88784c9277c1ae","versionId":"1542459","versionStart":"2026-04-15","quote":"In het verzoek, vermeld in het eerste lid, bepaalt het agentschap de termijn waarin de begunstigde die verduidelijkingen of bewijstukken moet verstrekken. Als de aanvrager nalaat de gevraagde verduidelijkingen of stukken te verstrekken binnen de termijn vermeld in het verzoek kan de subsidie voor de niet-verantwoorde kosten verminderd worden."}],"actor":{"text":"Agency and beneficiary","evidenceIds":["e1","e2"]},"action":{"text":"Agency may request clarification or cost evidence for final reports at any time and sets response deadline; failure to respond may reduce subsidy for unsupported costs.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived Article 10.3.13. (Codex version 1542459; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-0b160003-a110-4e16-8016-00000000dacd

- inputSha256: `08bf4e439e688fd9b9daa5a2a8f77e0ee784a178ee2f91e99809fa386c26b194`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-f16daf121e88784c9277c1ae (context), flemish-heritage-government-decree-2014/p-4316a6e3300c809ae3e128b7 (cited), flemish-heritage-government-decree-2014/p-03782631fcdef38084e23b09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000dacd","kind":"reference","title":"Heritage project call payment implementing details","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4316a6e3300c809ae3e128b7","versionId":"1542459","versionStart":"2026-04-15","quote":"§4. De minister kan in de projectoproep de nadere regels bepalen over de uitbetaling van de subsidie en de berekening van het saldo, en de verplichte vermeldingen en documenten in het inhoudelijke eindverslag en het financiële eindrapport, vermeld in paragraaf 2."}],"actor":{"text":"Minister","evidenceIds":["e1"]},"action":{"text":"May specify payment, balance calculation and required information and documents for final substantive and financial reports in project call.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 10.3.13. (Codex version 1542459; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-0b160003-a110-4e16-8016-00000000dbee

- inputSha256: `91101bde16e7a9c76937e386b065f91bdfd6014ba7fa9222d392d5fce87433e9`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-b8fa338279a7a83515644b12 (context), flemish-heritage-government-decree-2014/p-e400b4feb485097dc06fd806 (cited), flemish-heritage-government-decree-2014/p-00f9810c74fc1742a3ef2d40 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000dbee","kind":"financial","title":"Specific heritage project subsidy eligible costs and rate","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e400b4feb485097dc06fd806","versionId":"1542462","versionStart":"2026-04-15","quote":"§2. Alleen kosten die direct en uitsluitend verbonden zijn aan de projecten vermeld in paragraaf 1, komen in aanmerking voor subsidiëring."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e400b4feb485097dc06fd806","versionId":"1542462","versionStart":"2026-04-15","quote":"De projectsubsidie bedraagt minimaal 60% en maximaal 100% van de totale aanvaardbare projectkosten."}],"actor":{"text":"Project subsidy beneficiary","evidenceIds":["e1","e2"]},"action":{"text":"Only costs directly and exclusively connected to projects in paragraph 1 qualify; subsidy ranges from 60% to 100% of accepted total project costs.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived Article 10.3.19. (Codex version 1542462; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-0b160003-a110-4e16-8016-00000000dbfb

- inputSha256: `5627b31e514a4eb749fdd64ecf410d63dc8b5e5c7a32993f53fd32bab2a0473d`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-1ab3c055b908df02664e0955 (context), flemish-heritage-government-decree-2014/p-9a60d94269add89c9e541fa6 (cited), flemish-heritage-government-decree-2014/p-e72595d9cb3b4855121149cf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000dbfb","kind":"threshold","title":"Specific heritage project subsidy financial advice threshold","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9a60d94269add89c9e541fa6","versionId":"1542462","versionStart":"2026-04-15","quote":"§5. Voor de projectsubsidie vermeld in dit artikel is alleen voorafgaand aan de toekenning via ministerieel besluit het advies van Inspectie van Financiën vereist als het bedrag van de toegekende subsidie hoger is dan 500.000 euro."}],"actor":{"text":"Minister","evidenceIds":["e1"]},"action":{"text":"Prior Finance Inspectorate advice before award by ministerial decision required only when subsidy exceeds EUR 500,000.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 10.3.19. (Codex version 1542462; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-0b160003-a110-4e16-8016-00000000dbfc

- inputSha256: `a6ff65b844b1bd4516e1fa361383c8d446ed6a83ab239d229c680967ae76d2cb`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-9a60d94269add89c9e541fa6 (context), flemish-heritage-government-decree-2014/p-e72595d9cb3b4855121149cf (cited), flemish-heritage-government-decree-2014/p-6aba67d1b6b25826325e8b74 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000dbfc","kind":"financial","title":"Specific heritage project subsidy advance and final report","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e72595d9cb3b4855121149cf","versionId":"1542462","versionStart":"2026-04-15","quote":"§6. Een voorschot van 70% van het maximaal toegekende bedrag van de projectsubsidie wordt uitbetaald bij de start van het project."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e72595d9cb3b4855121149cf","versionId":"1542462","versionStart":"2026-04-15","quote":"In functie van de uitbetaling van het saldo, bezorgt de begunstigde binnen de termijn bepaald in het besluit tot toekenning van de subsidie, die ingaat op de dag na de afloop van het project, een inhoudelijk eindrapport aan het agentschap, dat al de volgende gegevens bevat:"}],"actor":{"text":"Project subsidy beneficiary","evidenceIds":["e1","e2"]},"action":{"text":"Advance of 70% of maximum award paid at project start; for balance submit substantive final report within award-decision period starting day after project ends.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived Article 10.3.19. (Codex version 1542462; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-0b160003-a110-4e16-8016-00000000dcc9

- inputSha256: `59364d317351bda11963e0d5a825a30eb1bb0ce1174ca5a0f2f4e3ae1eec5770`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-e06504cb59f2890049f8783a (context), flemish-heritage-government-decree-2014/p-46721395f8e96006163e0385 (cited), flemish-heritage-government-decree-2014/p-11cbe1d587dac6ab61569ad9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000dcc9","kind":"exception","title":"Heritage enforcement training transitional applicability","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-46721395f8e96006163e0385","versionId":"1549970","versionStart":"2026-09-08","quote":"§9. De opleidingsvereisten, vermeld in paragraaf 2, 1° tot en met 5°, en paragraaf 5 en 6, worden van toepassing één jaar nadat één of meer instellingen erkend zijn conform paragraaf 3 en 5."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-46721395f8e96006163e0385","versionId":"1549970","versionStart":"2026-09-08","quote":"De opleidingsvereisten, vermeld in paragraaf 2 en 5, gelden niet voor de personeelsleden van het operationele kader van de politiediensten, vermeld in artikel 2 van de wet op het politieambt van 5 augustus 1992."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-46721395f8e96006163e0385","versionId":"1549970","versionStart":"2026-09-08","quote":"De opleidingsvereisten, vermeld in paragraaf 2, 5 en en 6, gelden niet voor de personen, vermeld in artikel 107, eerste en tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, en artikel 12.3.17 van het Onroerenderfgoeddecreet van 12 juli 2013, of voor de personen die vanaf 1 april 2026 zijn aangesteld voordat die opleidingsvereisten van toepassing werden. Die personen volgen niettemin de modules en opleidingen, vermeld in dit artikel, als ze daarvoor worden opgeroepen door het Agentschap Justitie en Handhaving of het agentschap."}],"actor":{"text":"Heritage enforcement personnel","evidenceIds":["e1","e2","e3"]},"action":{"text":"Specified training requirements apply one year after qualifying training institutions recognized; cited operational police and other specified persons have exceptions, including appointees from 1 April 2026 before requirements applied, subject to training on summons where prescribed.","evidenceIds":["e1","e2","e3"]},"limitations":["Draft reading of archived Article 12.4.1. (Codex version 1549970; publisher start 2026-09-08T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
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

## lk-0b160003-a110-4e16-8016-00000000e039

- inputSha256: `4137f7c41aa75d1f6c4c1275ef235eb95f31393b2638de746efef4f5c7a80506`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-8ea11c1604ad00e674658a09 (context), flemish-heritage-government-decree-2014/p-24edd3d08255af35aa6b27c8 (cited), flemish-heritage-government-decree-2014/p-b798339e976fafd3154c55f9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000e039","kind":"financial","title":"Heritage operating subsidy payment schedule","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-24edd3d08255af35aa6b27c8","versionId":"1553526","versionStart":"2026-12-03","quote":"De werkingssubsidie, vermeld in artikel 10.1.44, wordt uitbetaald op de momenten die zijn vastgelegd in het toekenningsbesluit conform artikel 10.1.48, eerste lid, 8°, en de subsidie wordt beschikbaar gesteld in de vorm van:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-24edd3d08255af35aa6b27c8","versionId":"1553526","versionStart":"2026-12-03","quote":"1° een of meer voorschotten;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-24edd3d08255af35aa6b27c8","versionId":"1553526","versionStart":"2026-12-03","quote":"2° een saldo na de uitvoering van het toezicht op het gebruik van de subsidie, vermeld in artikel 10.1.55."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-24edd3d08255af35aa6b27c8","versionId":"1553526","versionStart":"2026-12-03","quote":"De minister kan in het toekenningsbesluit, vermeld in artikel 10.1.48, specifieke modaliteiten voor de uitbetaling bepalen."}],"actor":{"text":"Subsidy awarding authority","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Pay at dates fixed in award decision in one or more advances and balance after supervision; minister may prescribe specific payment modalities.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Draft reading of archived Article 10.1.51. (Codex version 1553526; publisher start 2026-12-03T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-0b160003-a110-4e16-8016-00000000e165

- inputSha256: `24f1957518728487eea7d51f28ce3e3b46d5c46d7e106217d43d228521ad1f54`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-cf34630773a7a366b970c3f7 (context), flemish-heritage-government-decree-2014/p-094aa5d3b1d12073fa2f9e18 (cited), flemish-heritage-government-decree-2014/p-1b1d244964c072d9c121ce92 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000e165","kind":"financial","title":"Heritage operating subsidy withdrawal for misuse","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-094aa5d3b1d12073fa2f9e18","versionId":"1553529","versionStart":"2026-12-03","quote":"Het agentschap voert het toezicht uit op het gebruik van de werkingssubsidie, vermeld in artikel 10.1.44, en evalueert de subsidie op momenten die zijn vastgelegd in het toekenningsbesluit, vermeld in artikel 10.1.48."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-094aa5d3b1d12073fa2f9e18","versionId":"1553529","versionStart":"2026-12-03","quote":"Als het agentschap vaststelt dat de begunstigde de voorwaarden in de toekenningsbeslissing niet naleeft of de werkingssubsidie, vermeld in artikel 10.1.44, aanwendt voor andere doelstellingen dan waarvoor ze is toegekend conform het toekenningsbesluit, zal de subsidie integraal worden ingetrokken, worden nog niet uitbetaalde delen ingehouden en worden reeds uitbetaalde bedragen teruggevorderd."}],"actor":{"text":"Agency","evidenceIds":["e1","e2"]},"action":{"text":"Supervise use and evaluate on award-decision dates; withdraw entire subsidy, withhold unpaid amounts and recover payments if beneficiary breaches award conditions or uses funds for other purposes.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived Article 10.1.54. (Codex version 1553529; publisher start 2026-12-03T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-0b160003-a110-4e16-8016-00000000e167

- inputSha256: `60013e6b15f26d3f7b3bf5510ad8dbeb5f12b13faaa212a043ad4923784602e3`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-cf34630773a7a366b970c3f7 (context), flemish-heritage-government-decree-2014/p-094aa5d3b1d12073fa2f9e18 (cited), flemish-heritage-government-decree-2014/p-1b1d244964c072d9c121ce92 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000e167","kind":"financial","title":"Heritage operating subsidy unsupported and lower costs","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-094aa5d3b1d12073fa2f9e18","versionId":"1553529","versionStart":"2026-12-03","quote":"Als de begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, geen verantwoording kan geven over een deel van die subsidie, betaalt het agentschap dat deel niet uit en vordert het agentschap de te veel uitbetaalde bedragen terug."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-094aa5d3b1d12073fa2f9e18","versionId":"1553529","versionStart":"2026-12-03","quote":"Als het totaal van de aangetoonde kosten in de stavingstukken lager is dan het totaal van de toegekende subsidies, wordt de werkingssubsidie, vermeld in artikel 10.1.44, met toepassing van dit besluit proportioneel verminderd ten opzichte van het totaal van de aangetoonde kosten, en worden te veel uitbetaalde bedragen teruggevorderd."}],"actor":{"text":"Agency","evidenceIds":["e1","e2"]},"action":{"text":"Withhold unsupported share and recover overpayment; if evidenced total costs below total awarded subsidies, proportionally reduce operating subsidy and recover excess.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived Article 10.1.54. (Codex version 1553529; publisher start 2026-12-03T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-0c201a87-3068-484f-9f62-e711e2b57bc3

- inputSha256: `865724e6f2acd79c875c22972a07e16e92fe1f4f47529a7263dc0c3936e24087`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-cba319dad494228b7a3cbef5 (context), flemish-heritage-government-decree-2014/p-798e391529c6e653609bad7b (cited), flemish-heritage-government-decree-2014/p-15d59917c630ae697df22b43 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0c201a87-3068-484f-9f62-e711e2b57bc3","kind":"deadline","title":"Heritage administrative restoration appeal","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"§1. De overtreder kan tegen een bestuurlijke herstelbeslissing waarin hem een publieke herstelmaatregel of inperkende maatregel wordt opgelegd, beroep aantekenen bij de minister als vermeld in artikel 98 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023. Het beroep heeft geen schorsend karakter."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"Het beroep, vermeld in het eerste lid, wordt binnen een vervaltermijn van twintig dagen vanaf de kennisgeving van de bestuurlijke herstelbeslissing ingediend via het maatregelenregister of met een beveiligde zending die gericht is aan de minister. Als de beroepsindiener gehoord wil worden, meldt die dat in het beroepschrift."}],"actor":{"text":"Offender subject to administrative public restoration or restrictive measure","evidenceIds":["e1","e2"]},"action":{"text":"Appeal to the minister within twenty days of notification through measures register or secure delivery; appeal does not suspend the decision.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived Article 12.6.2. (Codex version 1538256; publisher start 2026-02-06T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-0d9c65dd-c752-4340-9c4f-007601cb3456

- inputSha256: `3aab917f2c678516fadbee6c28d0eb5c04631cc1fb6f83210a856063712e990d`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-8206755bd00c21209306e2af (context), flemish-heritage-government-decree-2014/p-1d4e1708303a07c48419d413 (cited), flemish-heritage-government-decree-2014/p-0fd1508f81da67b19dbf755f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0d9c65dd-c752-4340-9c4f-007601cb3456","kind":"financial","title":"Heritage municipality recognition condition","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1d4e1708303a07c48419d413","versionId":"1455999","versionStart":"2023-01-01","quote":"Om gesubsidieerd te worden in het kader van een samenwerkingsovereenkomst moet een gemeente erkend zijn overeenkomstig artikel 3.2.4."}],"actor":{"text":"Municipality seeking subsidy under a cooperation agreement","evidenceIds":["e1"]},"action":{"text":"Recognition under article 3.2.4 is required; withdrawal triggers loss of subsidy for that year and immediate repayment of amounts already paid for the current year.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 10.1.31. (Codex version 1455999; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-0f393d6f-36b7-4d03-85be-537160d11ef9

- inputSha256: `d11b9d604e8a388b8aa44ec2581e7afe0e737a2b9bcb2cac4d74276d81540a09`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-d1c40e98803deaf7add4df47 (context), flemish-heritage-government-decree-2014/p-75b805081738a7dd016d9f15 (cited), flemish-heritage-government-decree-2014/p-9c48b2235859a31d683b88d8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0f393d6f-36b7-4d03-85be-537160d11ef9","kind":"deadline","title":"Heritage depot financial reporting","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-75b805081738a7dd016d9f15","versionId":"1455995","versionStart":"2023-01-01","quote":"Het agentschap oefent het jaarlijkse toezicht uit op de aanwending van de subsidie en kan hiervoor alle initiatieven nemen die het nodig acht."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-75b805081738a7dd016d9f15","versionId":"1455995","versionStart":"2023-01-01","quote":"Met het oog op het toezicht, vermeld in het eerste lid, dient het erkende onroerenderfgoeddepot een financiële rapportering in bij het agentschap uiterlijk op 30 april."}],"actor":{"text":"Recognized heritage depot","evidenceIds":["e1","e2"]},"action":{"text":"Submit financial report to agency by 30 April for annual supervision.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived Article 10.1.26. (Codex version 1455995; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-0ffa9b86-08f3-4d37-bfd5-51bb4643692f

- inputSha256: `1292bd1ded52a926bc354222524e8baa4ab4b38f25dc5b7f3268cd987c4ba442`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-bf514198076aa2d8e7efceb0 (context), flemish-heritage-government-decree-2014/p-bf6b82922ffbc318adf3997a (cited), flemish-heritage-government-decree-2014/p-f08b50d4fb362637d64f88e5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0ffa9b86-08f3-4d37-bfd5-51bb4643692f","kind":"deadline","title":"Intermunicipal heritage subsidy financial reporting","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-bf6b82922ffbc318adf3997a","versionId":"1455987","versionStart":"2026-01-01","quote":"Het agentschap oefent het jaarlijkse toezicht uit op de aanwending van de subsidie en kan hiervoor alle initiatieven nemen die het nodig acht."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-bf6b82922ffbc318adf3997a","versionId":"1455987","versionStart":"2026-01-01","quote":"Met het oog op het toezicht, vermeld in het eerste lid, dient de erkende intergemeentelijke onroerenderfgoeddienst een financiële rapportering in bij het agentschap uiterlijk op 30 april."}],"actor":{"text":"Recognized intermunicipal heritage service","evidenceIds":["e1","e2"]},"action":{"text":"Submit financial report to agency by 30 April for annual supervision.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived Article 10.1.12. (Codex version 1455987; publisher start 2026-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-122f2f2d-6bc9-49fe-bcbf-0a1c5c8166d7

- inputSha256: `ae174620f743766833c5290d24b2113ded6aa96f881949ffb759b4fe59e4d398`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-798bdbf3d81c48168e9818bb (context), flemish-heritage-government-decree-2014/p-703e5af54f6932e46926809c (cited), flemish-heritage-government-decree-2014/p-bf514198076aa2d8e7efceb0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-122f2f2d-6bc9-49fe-bcbf-0a1c5c8166d7","kind":"financial","title":"Intermunicipal heritage service annual subsidy amount","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-703e5af54f6932e46926809c","versionId":"1455985","versionStart":"2026-01-01","quote":"De jaarlijkse subsidie bedraagt 120.000 euro en omvat personeelsmiddelen voor eigen personeel."}],"actor":{"text":"Recognized intermunicipal heritage service under the cooperation agreement scheme","evidenceIds":["e1"]},"action":{"text":"Archived article sets the annual subsidy at EUR 120,000 including personnel resources for own staff.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 10.1.10. (Codex version 1455985; publisher start 2026-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### flemish-heritage-government-decree-2014 p-13496f4057487c85ddaaaa27 (context by lk-0b160003-a110-4e16-8016-00000000d931)

```text
De minister kan de projectvoorstellen die voldoen aan de deelnemingsvoorwaarden die zijn opgenomen in de projectoproep, voor advies voorleggen aan het agentschap of aan een jury.
De minister bepaalt in de projectoproep de nadere regels over de selectieprocedure en in voorkomend geval de samenstelling van en de nadere regels voor de werking en de organisatie van de jury.
```

### flemish-heritage-government-decree-2014 p-07165031a254463291158cde (cited by lk-0b160003-a110-4e16-8016-00000000d931, lk-0b160003-a110-4e16-8016-00000000d995)

```text
De minister beslist uiterlijk op de datum vermeld in de projectoproep welke projecten geselecteerd zijn. Het agentschap brengt de indieners van de projectvoorstellen schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing van de minister.
Aan de geselecteerde projecten kent de minister een projectsubsidie toe.
De beslissing tot toekenning van een projectsubsidie bevat al de volgende elementen:
1° het maximale subsidiebedrag voor het project;
2° de uitvoeringstermijn en de uiterste startdatum van het project;
3° de termijn vermeld in de projectoproep waarin het inhoudelijke en financiële eindrapport vermeld in artikel 10.3.13 moet worden ingediend;
4° de eventuele specifieke voorwaarden voor de uitvoering van het project;
5° de eventuele specifieke modaliteiten over het toezicht op de aanwending van de subsidie en de uitbetaling van de subsidie.
```

### flemish-heritage-government-decree-2014 p-8ea9f458f1f09c736dcf97b5 (cited by lk-0b160003-a110-4e16-8016-00000000d931, lk-0b160003-a110-4e16-8016-00000000d995)

```text
Voor de projectsubsidies vermeld in artikel 10.3.2 van dit besluit gelden de volgende regels over voorafgaande controle als vermeld in artikel 71, §3, van het Besluit Vlaamse Codex Overheidsfinanciën van 17 mei 2019:
1° voor de beslissing tot lancering van een projectoproep vermeld in artikel 10.3.6 is het voorafgaande advies van Inspectie van Financiën vereist;
2° voor de projectsubsidie vermeld in artikel 10.3.10, tweede lid, is alleen voorafgaand aan de toekenning via ministerieel besluit het advies van de Inspectie van Financiën vereist als het bedrag van de toegekende subsidie hoger dan 500.000 euro is.
```

### flemish-heritage-government-decree-2014 p-3078ae4cf23f00e2a7b9c3b8 (context by lk-0b160003-a110-4e16-8016-00000000d995)

```text
De begunstigde van de projectsubsidie brengt het agentschap schriftelijk op de hoogte van de start van het project en, in voorkomend geval, de te rapporteren mijlpalen van het project als vermeld in de projectoproep. In de beslissing tot toekenning van de projectsubsidie kunnen specifieke modaliteiten over de rapportage over het project worden bepaald.
```

### flemish-heritage-government-decree-2014 p-b372020f58867e622e9a5aab (context by lk-0b160003-a110-4e16-8016-00000000dacb)

```text
§2. In functie van de uitbetaling van het saldo, bezorgt de begunstigde binnen de termijn bepaald in de projectoproep, die ingaat op de dag na de afloop van het project een inhoudelijk eindrapport aan het agentschap, dat minstens de volgende gegevens bevat:
1° een beschrijving van het verloop van het project;
2° een weergave van de beoogde en de bereikte resultaten van het project;
3° een beknopte beschrijving van de activiteiten in het kader van het project en de prestaties die zijn geleverd.
Bij het inhoudelijke eindrapport wordt een financieel eindrapport gevoegd, dat al de volgende gegevens bevat:
1° een gedetailleerde financiële eindafrekening waaruit blijkt waarvoor de kosten zijn gemaakt;
2° een aanvraag tot uitbetaling van het saldo van de projectsubsidie;
3° een staat van de werkelijke inkomsten die betrekking hebben op het project;
4° een afrekening van de bedragen die ontvangen zijn op grond van andere wetgeving of reglementering dan dit besluit.
```

### flemish-heritage-government-decree-2014 p-f16daf121e88784c9277c1ae (cited by lk-0b160003-a110-4e16-8016-00000000dacb, lk-0b160003-a110-4e16-8016-00000000dacd)

```text
§3. Het agentschap kan aan de begunstigde schriftelijk of via het daarvoor voorziene digitale platform op elk moment bijkomende verduidelijkingen of bewijsstukken van de gemaakte kosten vragen over het inhoudelijke en financiële eindrapport, vermeld in paragraaf 2, en de documenten die daarbij zijn gevoegd.
In het verzoek, vermeld in het eerste lid, bepaalt het agentschap de termijn waarin de begunstigde die verduidelijkingen of bewijstukken moet verstrekken. Als de aanvrager nalaat de gevraagde verduidelijkingen of stukken te verstrekken binnen de termijn vermeld in het verzoek kan de subsidie voor de niet-verantwoorde kosten verminderd worden.
```

### flemish-heritage-government-decree-2014 p-4316a6e3300c809ae3e128b7 (cited by lk-0b160003-a110-4e16-8016-00000000dacb, lk-0b160003-a110-4e16-8016-00000000dacd)

```text
§4. De minister kan in de projectoproep de nadere regels bepalen over de uitbetaling van de subsidie en de berekening van het saldo, en de verplichte vermeldingen en documenten in het inhoudelijke eindverslag en het financiële eindrapport, vermeld in paragraaf 2.
```

### flemish-heritage-government-decree-2014 p-03782631fcdef38084e23b09 (context by lk-0b160003-a110-4e16-8016-00000000dacd)

```text
§5. Teveel uitbetaalde bedragen worden teruggevorderd.
```

### flemish-heritage-government-decree-2014 p-b8fa338279a7a83515644b12 (context by lk-0b160003-a110-4e16-8016-00000000dbee)

```text
§1. Binnen de perken van de kredieten die daarvoor bestemd op de begroting van de Vlaamse Gemeenschap kan de minister op zijn initiatief een projectsubsidie toekennen aan projecten met een uitzonderlijk, onvoorzien of urgent karakter die passen binnen de beleidsdoelstellingen, vermeld in de beleidsnota Onroerend Erfgoed.
```

### flemish-heritage-government-decree-2014 p-e400b4feb485097dc06fd806 (cited by lk-0b160003-a110-4e16-8016-00000000dbee)

```text
§2. Alleen kosten die direct en uitsluitend verbonden zijn aan de projecten vermeld in paragraaf 1, komen in aanmerking voor subsidiëring.
De projectsubsidie bedraagt minimaal 60% en maximaal 100% van de totale aanvaardbare projectkosten.
De projectsubsidie kan alleen toegekend worden voor het deel van de projectkosten dat niet gefinancierd wordt of zal worden door een andere Vlaamse overheidsinstantie dan het agentschap of door een andere nationale of internationale publiekrechtelijke rechtspersoon. De projectsubsidie wordt in voorkomend geval verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aangetoonde projectkosten.
De projectsubsidie wordt gebruikt voor het doel waarvoor ze is toegekend. Eventuele ontvangsten die voortvloeien uit het gesubsidieerde project, worden integraal gebruikt om het project uit te voeren.
```

### flemish-heritage-government-decree-2014 p-00f9810c74fc1742a3ef2d40 (context by lk-0b160003-a110-4e16-8016-00000000dbee)

```text
§3. De begunstigde van de projectsubsidie bezorgt voorafgaand aan de toekenning schriftelijk aan het agentschap een inhoudelijke beschrijving van het project, de omschrijving van de probleemstelling, vraagstelling, nood of opportuniteit die aanleiding geeft tot het project, een plan van aanpak en een financieel plan.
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

### flemish-heritage-government-decree-2014 p-9a60d94269add89c9e541fa6 (cited by lk-0b160003-a110-4e16-8016-00000000dbfb, lk-0b160003-a110-4e16-8016-00000000dbfc)

```text
§5. Voor de projectsubsidie vermeld in dit artikel is alleen voorafgaand aan de toekenning via ministerieel besluit het advies van Inspectie van Financiën vereist als het bedrag van de toegekende subsidie hoger is dan 500.000 euro.
```

### flemish-heritage-government-decree-2014 p-e72595d9cb3b4855121149cf (cited by lk-0b160003-a110-4e16-8016-00000000dbfb, lk-0b160003-a110-4e16-8016-00000000dbfc)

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

### flemish-heritage-government-decree-2014 p-6aba67d1b6b25826325e8b74 (context by lk-0b160003-a110-4e16-8016-00000000dbfc)

```text
§7. Teveel uitbetaalde bedragen worden teruggevorderd.
Op de projectsubsidie, vermeld in dit artikel, zijn artikel 10.3.17 en 10.3.18 van overeenkomstige toepassing.
```

### flemish-heritage-government-decree-2014 p-e06504cb59f2890049f8783a (context by lk-0b160003-a110-4e16-8016-00000000dcc9)

```text
§8. Het agentschap of de instellingen die de opleiding of de modules, vermeld in paragraaf 2 en 5, hebben verstrekt, verlenen een attest als bewijs dat de opleidingen of modules zijn gevolgd.
```

### flemish-heritage-government-decree-2014 p-46721395f8e96006163e0385 (cited by lk-0b160003-a110-4e16-8016-00000000dcc9)

```text
§9. De opleidingsvereisten, vermeld in paragraaf 2, 1° tot en met 5°, en paragraaf 5 en 6, worden van toepassing één jaar nadat één of meer instellingen erkend zijn conform paragraaf 3 en 5.
De opleidingsvereisten, vermeld in paragraaf 2 en 5, gelden niet voor de personeelsleden van het operationele kader van de politiediensten, vermeld in artikel 2 van de wet op het politieambt van 5 augustus 1992.
De opleidingsvereisten, vermeld in paragraaf 2, 5 en en 6, gelden niet voor de personen, vermeld in artikel 107, eerste en tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, en artikel 12.3.17 van het Onroerenderfgoeddecreet van 12 juli 2013, of voor de personen die vanaf 1 april 2026 zijn aangesteld voordat die opleidingsvereisten van toepassing werden. Die personen volgen niettemin de modules en opleidingen, vermeld in dit artikel, als ze daarvoor worden opgeroepen door het Agentschap Justitie en Handhaving of het agentschap.
```

### flemish-heritage-government-decree-2014 p-11cbe1d587dac6ab61569ad9 (context by lk-0b160003-a110-4e16-8016-00000000dcc9, lk-0b160003-a110-4e16-8016-00000000dccf)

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

### flemish-heritage-government-decree-2014 p-8ea11c1604ad00e674658a09 (context by lk-0b160003-a110-4e16-8016-00000000e039)

```text
Dubbele subsidiëring is niet toegelaten. Als de begunstigde voor dezelfde activiteiten naast de werkingssubsidie, vermeld in artikel 10.1.44, ook nog andere financieringen van andere overheden ontvangt, met inbegrip van eventuele Europese middelen, kunnen de gezamenlijke overheidsbijdragen niet meer bedragen dan de totale en aangetoonde kosten.
Als blijkt dat de gezamenlijke overheidsbijdragen 100% overschrijden, wordt de subsidie verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aanvaarde kosten. Het agentschap brengt de aanvrager op de hoogte van de beslissing om die vermindering toe te passen.
Voor dezelfde activiteiten, werken of diensten is een cumulatie tussen premies, subsidies en fiscale voordelen op basis van het Onroerenderfgoeddecreet van 12 juli 2013 uitgesloten.
```

### flemish-heritage-government-decree-2014 p-24edd3d08255af35aa6b27c8 (cited by lk-0b160003-a110-4e16-8016-00000000e039)

```text
De werkingssubsidie, vermeld in artikel 10.1.44, wordt uitbetaald op de momenten die zijn vastgelegd in het toekenningsbesluit conform artikel 10.1.48, eerste lid, 8°, en de subsidie wordt beschikbaar gesteld in de vorm van:
1° een of meer voorschotten;
2° een saldo na de uitvoering van het toezicht op het gebruik van de subsidie, vermeld in artikel 10.1.55.
De minister kan in het toekenningsbesluit, vermeld in artikel 10.1.48, specifieke modaliteiten voor de uitbetaling bepalen.
```

### flemish-heritage-government-decree-2014 p-b798339e976fafd3154c55f9 (context by lk-0b160003-a110-4e16-8016-00000000e039)

```text
De begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, dient bij het opvragen van het subsidiesaldo, vermeld in artikel 10.1.51, de volgende rapporten in bij het agentschap over het gebruik van de subsidie:
1° een inhoudelijk rapport met daarin minstens de volgende elementen:
a) een overzicht van de gesubsidieerde activiteiten;
b) een verantwoording die aantoont dat de doelstellingen en de indicatoren die zijn opgenomen in het toekenningsbesluit, vermeld in 10.1.48, zijn behaald, met een duidelijke toelichting bij de doelstellingen en indicatoren die niet zijn behaald;
2° een financieel rapport met daarin minstens de volgende elementen:
a) een gedetailleerde financiële afrekening;
b) een staat van de werkelijke inkomsten die betrekking hebben op de gesubsidieerde activiteiten;
c) als de begunstigde voor dezelfde gesubsidieerde activiteiten ook subsidies van andere overheden ontvangt, worden die in dit rapport opgenomen;
d) bijkomende stavingstukkenstukken als het agentschap die opvraagt.
De minister kan in het toekenningsbesluit, vermeld in artikel 10.1.48, specifieke modaliteiten voor de rapportering, het toezicht en de evaluatie van de subsidie bepalen. De minister kan ook tussentijdse rapportering opvragen. De nadere modaliteiten voor tussentijdse rapportering worden bepaald in het toekenningsbesluit, vermeld in artikel 10.1.48.
```

### flemish-heritage-government-decree-2014 p-cf34630773a7a366b970c3f7 (context by lk-0b160003-a110-4e16-8016-00000000e165, lk-0b160003-a110-4e16-8016-00000000e167)

```text
De begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, verbindt zich ertoe om op elk moment, op eigen initiatief, ook buiten de rapporteringsdata en rapporteringsverplichtingen, vermeld in artikel 10.1.54 de Vlaamse overheid te informeren over dreigende afwijkingen ten opzichte van het toekenningsbesluit.
```

### flemish-heritage-government-decree-2014 p-094aa5d3b1d12073fa2f9e18 (cited by lk-0b160003-a110-4e16-8016-00000000e165, lk-0b160003-a110-4e16-8016-00000000e167)

```text
Het agentschap voert het toezicht uit op het gebruik van de werkingssubsidie, vermeld in artikel 10.1.44, en evalueert de subsidie op momenten die zijn vastgelegd in het toekenningsbesluit, vermeld in artikel 10.1.48.
Als het agentschap vaststelt dat de begunstigde de voorwaarden in de toekenningsbeslissing niet naleeft of de werkingssubsidie, vermeld in artikel 10.1.44, aanwendt voor andere doelstellingen dan waarvoor ze is toegekend conform het toekenningsbesluit, zal de subsidie integraal worden ingetrokken, worden nog niet uitbetaalde delen ingehouden en worden reeds uitbetaalde bedragen teruggevorderd.
Als de begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, geen verantwoording kan geven over een deel van die subsidie, betaalt het agentschap dat deel niet uit en vordert het agentschap de te veel uitbetaalde bedragen terug.
Als het totaal van de aangetoonde kosten in de stavingstukken lager is dan het totaal van de toegekende subsidies, wordt de werkingssubsidie, vermeld in artikel 10.1.44, met toepassing van dit besluit proportioneel verminderd ten opzichte van het totaal van de aangetoonde kosten, en worden te veel uitbetaalde bedragen teruggevorderd.
Het agentschap kan alle maatregelen nemen die het noodzakelijk acht om het toezicht en de evaluatie uit te voeren.
```

### flemish-heritage-government-decree-2014 p-1b1d244964c072d9c121ce92 (context by lk-0b160003-a110-4e16-8016-00000000e165, lk-0b160003-a110-4e16-8016-00000000e167)

```text
De opbouw van reserve met de werkingssubsidie, vermeld in artikel 10.1.44 van dit besluit, gebeurt conform artikel 72 van het besluit Vlaamse Codex Overheidsfinanciën van 17 mei 2019.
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

### flemish-heritage-government-decree-2014 p-8206755bd00c21209306e2af (context by lk-0d9c65dd-c752-4340-9c4f-007601cb3456)

```text
De samenwerkingsovereenkomst heeft een looptijd van drie jaar of zes jaar.
De aanvrager dient de subsidieaanvraag schriftelijk in bij het agentschap uiterlijk op 15 januari van het eerste of het vierde jaar van de lokale beleidscyclus. In het eerste geval heeft de samenwerkingsovereenkomst een looptijd van zes jaar. In het tweede geval heeft de samenwerkingsovereenkomst een looptijd van drie jaar. De samenwerkingsovereenkomst vangt aan op 1 januari van het jaar dat volgt op het jaar waarin de subsidieaanvraag is goedgekeurd.
```

### flemish-heritage-government-decree-2014 p-1d4e1708303a07c48419d413 (cited by lk-0d9c65dd-c752-4340-9c4f-007601cb3456)

```text
Om gesubsidieerd te worden in het kader van een samenwerkingsovereenkomst moet een gemeente erkend zijn overeenkomstig artikel 3.2.4.
Als de erkenning van een onroerenderfgoedgemeente gedurende de looptijd van de samenwerkingsovereenkomst is ingetrokken overeenkomstig artikel 3.2.12 of 3.2.13, heeft zij geen recht op een subsidie voor het jaar waarin de erkenning wordt ingetrokken en is zij gehouden tot de onmiddellijke terugbetaling van de reeds uitbetaalde subsidie van het lopende jaar, overeenkomstig artikel 13, eerste lid, 1°, van de wet van 16 mei 2003 tot vaststelling van de algemene bepalingen die gelden voor de begrotingen, de controle op de subsidies en voor de boekhouding van de gemeenschappen en de gewesten, alsook voor de organisatie van de controle door het Rekenhof.
```

### flemish-heritage-government-decree-2014 p-0fd1508f81da67b19dbf755f (context by lk-0d9c65dd-c752-4340-9c4f-007601cb3456)

```text
De aanvrager kan de subsidieaanvraag gelijktijdig indienen met de aanvraag tot erkenning als onroerenderfgoedgemeente, vermeld in artikel 3.2.2.
```

### flemish-heritage-government-decree-2014 p-d1c40e98803deaf7add4df47 (context by lk-0f393d6f-36b7-4d03-85be-537160d11ef9)

```text
De subsidie wordt gedurende de looptijd van de samenwerkingsovereenkomst jaarlijks beschikbaar gesteld in de vorm van een voorschot en een saldo:
1° een voorschot van 80 % van het jaarlijkse subsidiebedrag wordt uitbetaald uiterlijk op 1 april van het lopende werkingsjaar;
2° een saldo van het jaarlijkse subsidiebedrag wordt uitbetaald na de uitvoering van het jaarlijks toezicht op de aanwending van de subsidie, vermeld in artikel 10.1.26, op basis van verantwoorde kosten.
```

### flemish-heritage-government-decree-2014 p-75b805081738a7dd016d9f15 (cited by lk-0f393d6f-36b7-4d03-85be-537160d11ef9)

```text
Het agentschap oefent het jaarlijkse toezicht uit op de aanwending van de subsidie en kan hiervoor alle initiatieven nemen die het nodig acht.
Met het oog op het toezicht, vermeld in het eerste lid, dient het erkende onroerenderfgoeddepot een financiële rapportering in bij het agentschap uiterlijk op 30 april.
Met het oog op het toezicht, vermeld in het eerste lid, kan de minister nader bepalen welke kosten al dan niet in aanmerking komen voor subsidiëring.
Het agentschap brengt het erkende onroerenderfgoeddepot schriftelijk op de hoogte van de resultaten van het jaarlijkse toezicht.
Als er bij het jaarlijkse toezicht ernstige tekortkomingen worden vastgesteld, wordt het saldo niet of slechts gedeeltelijk uitbetaald.
```

### flemish-heritage-government-decree-2014 p-9c48b2235859a31d683b88d8 (context by lk-0f393d6f-36b7-4d03-85be-537160d11ef9)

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

### flemish-heritage-government-decree-2014 p-bf514198076aa2d8e7efceb0 (context by lk-0ffa9b86-08f3-4d37-bfd5-51bb4643692f, lk-122f2f2d-6bc9-49fe-bcbf-0a1c5c8166d7)

```text
De subsidie wordt gedurende de looptijd van de samenwerkingsovereenkomst jaarlijks beschikbaar gesteld in de vorm van een voorschot en een saldo:
1° een voorschot van 80 % van het jaarlijkse subsidiebedrag wordt uitbetaald uiterlijk op 1 april van het lopende werkingsjaar;
2° een saldo van het jaarlijkse subsidiebedrag wordt uitbetaald na de uitvoering van het jaarlijkse toezicht op de aanwending van de subsidie, vermeld in artikel 10.1.12, op basis van verantwoorde kosten.
```

### flemish-heritage-government-decree-2014 p-bf6b82922ffbc318adf3997a (cited by lk-0ffa9b86-08f3-4d37-bfd5-51bb4643692f)

```text
Het agentschap oefent het jaarlijkse toezicht uit op de aanwending van de subsidie en kan hiervoor alle initiatieven nemen die het nodig acht.
Met het oog op het toezicht, vermeld in het eerste lid, dient de erkende intergemeentelijke onroerenderfgoeddienst een financiële rapportering in bij het agentschap uiterlijk op 30 april.
Met het oog op het toezicht, vermeld in het eerste lid, kan de minister nader bepalen welke kosten al dan niet in aanmerking komen voor subsidiëring.
Het agentschap brengt de erkende intergemeentelijke onroerenderfgoeddienst schriftelijk op de hoogte van de resultaten van het jaarlijkse toezicht.
Als er bij het jaarlijkse toezicht ernstige tekortkomingen worden vastgesteld, wordt het saldo niet of slechts gedeeltelijk uitbetaald.
```

### flemish-heritage-government-decree-2014 p-f08b50d4fb362637d64f88e5 (context by lk-0ffa9b86-08f3-4d37-bfd5-51bb4643692f)

```text
Het agentschap voert driejaarlijks een evaluatie uit op de naleving van de samenwerkingsoverkomst
1° een tussentijdse evaluatie, tenzij de samenwerkingsovereenkomst een looptijd van drie jaar heeft;
2° een eindevaluatie.
De erkende intergemeentelijke onroerenderfgoeddienst bezorgt de volgende documenten aan het agentschap voor de evaluaties vermeld in het eerste lid:
1° een tussentijds inhoudelijk rapport;
2° een inhoudelijk eindrapport.
Het agentschap kan voor de evaluatie, vermeld in het eerste lid, alle initiatieven nemen die het nodig acht.
Het agentschap brengt de erkende intergemeentelijke onroerenderfgoeddienst schriftelijk op de hoogte van de resultaten van de, in voorkomend geval, tussentijdse evaluatie, vermeld in het eerste lid, 1°, en van de eindevaluatie, vermeld in het eerste lid, 2°.
Als er bij de tussentijdse evaluatie ernstige tekortkomingen worden vastgesteld, kan de minister op voorstel van het agentschap beslissen om de samenwerkingsovereenkomst vervroegd te beëindigen. Die beslissing heeft dezelfde gevolgen als de beslissing over de intrekking van de erkenning.
```

### flemish-heritage-government-decree-2014 p-798bdbf3d81c48168e9818bb (context by lk-122f2f2d-6bc9-49fe-bcbf-0a1c5c8166d7)

```text
Uiterlijk op 1 november van het jaar waarin de subsidieaanvraag is goedgekeurd, ondertekenen het agentschap en de erkende intergemeentelijke onroerenderfgoeddienst waaraan de subsidie is toegekend een samenwerkingsovereenkomst.
De samenwerkingsovereenkomst bevat minstens de volgende elementen:
1° het bedrag van de jaarlijkse subsidie;
2° de looptijd;
3° de rapporteringsverplichtingen met het oog op het jaarlijkse toezicht, vermeld in artikel 10.1.12;
4° de rapporteringsverplichtingen met het oog op de driejaarlijkse evaluatie, vermeld in artikel 10.1.13;
5° een afsprakennota met de te bereiken doelstellingen;
6° de uiterste indieningsdata voor het tussentijds inhoudelijk rapport en het inhoudelijk eindrapport vermeld in artikel 10.1.13.
```

### flemish-heritage-government-decree-2014 p-703e5af54f6932e46926809c (cited by lk-122f2f2d-6bc9-49fe-bcbf-0a1c5c8166d7)

```text
De jaarlijkse subsidie bedraagt 120.000 euro en omvat personeelsmiddelen voor eigen personeel.
```

