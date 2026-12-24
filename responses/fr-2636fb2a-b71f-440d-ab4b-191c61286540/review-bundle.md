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
  "seconds": 13.3,
  "detail": "run by the remote factory executor at 025ad299b6203a19c0db83e39851e8e05743697e"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.4,
  "detail": "run by the remote factory executor at 025ad299b6203a19c0db83e39851e8e05743697e"
 }
]
```

## lk-073e3662-5a0c-4a3f-bedb-9573e382c1ed

- inputSha256: `893a71c16812b7c4939ce5d8bb3889fcb9f05ee6d8f6cc64236a73732fdd1008`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-319475e52cbc181e01660161 (cited), wellbeing-at-work-code-2017/p-32b2a5beb7699e1c909c1d7f (cited), wellbeing-at-work-code-2017/p-c47cdfbd38b2c1a0bb5060c7 (context), wellbeing-at-work-code-2017/p-66c4bfce2f9579065216590d (context), wellbeing-at-work-code-2017/p-bb617b144e325f8bd9b87a46 (cited), wellbeing-at-work-code-2017/p-35550366a06e290a841c1d65 (context), wellbeing-at-work-code-2017/p-7653e162771f7c3918b41c78 (context), wellbeing-at-work-code-2017/p-fa4441e58160e9a9a7f76a53 (context), wellbeing-at-work-code-2017/p-5ff3104d6d2f6932944fab0c (cited), wellbeing-at-work-code-2017/p-0701321eb9b851f63a8831d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-073e3662-5a0c-4a3f-bedb-9573e382c1ed","kind":"obligation","title":"Code on well-being at work arts. I.4-84 and I.4-88: the occupational physician (preventieadviseur-arbeidsarts) composes and keeps the health file of each worker he must examine; the file is kept in the section or department for medical surveillance or at the regional examination centre of the external service, in the sole custody of the occupational physician responsible for that section or department, who alone may designate assisting staff bound by professional secrecy to have access; by derogation, employers of groups A and B (art. II.1-2) with a permanently present occupational physician may keep the file in the company","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-32b2a5beb7699e1c909c1d7f","quote":"staat in voor de samenstelling en het bijhouden van het gezondheidsdossier voor elke werknemer die hij moet onderzoeken."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb617b144e325f8bd9b87a46","quote":"Het gezondheidsdossier wordt al naargelang het geval bijgehouden binnen de afdeling of het departement belast met het medisch toezicht of op het gewestelijk centrum voor onderzoek van de externe dienst."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb617b144e325f8bd9b87a46","quote":"is belast met de bewaring ervan en is er exclusief verantwoordelijk voor en hij alleen kan een of meerdere leden van het personeel die hem bijstaan en die onderworpen zijn aan het beroepsgeheim aanduiden om er uitsluitend toegang toe te hebben."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb617b144e325f8bd9b87a46","quote":"In afwijking van het eerste lid, mag voor de werkgevers van groepen A en B, zoals bepaald in artikel II.1-2, waar de aanwezigheid van de"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb617b144e325f8bd9b87a46","quote":"permanent is, het gezondheidsdossier bijgehouden worden in de onderneming."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-319475e52cbc181e01660161","quote":"Het gezondheidsdossier van de werknemer bestaat uit de opslag van alle relevante informatie betreffende de werknemer"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-32b2a5beb7699e1c909c1d7f","quote":"De afdeling of het departement belast met het medisch toezicht bepaalt de procedureregels betreffende de samenstelling en het bijhouden van het gezondheidsdossier, overeenkomstig de bepalingen van dit hoofdstuk."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb617b144e325f8bd9b87a46","quote":"(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5ff3104d6d2f6932944fab0c","quote":"is de codex over het welzijn op het werk van toepassing op de werkgevers en de werknemers en op de daarmee gelijkgestelde personen"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-32b2a5beb7699e1c909c1d7f","quote":"<KB 2024-05-12/20, art. 38, 029; Inwerkingtreding : 20-06-2024>"}],"actor":{"text":"The occupational physician responsible for the section or department for medical surveillance, who manages the file; for groups A and B, the employer's premises may house the file under the derogation.","evidenceIds":["e1","e3","e4"]},"action":{"text":"Compose and keep the health file for each worker to be examined; keep it in the medical surveillance section or department or the external service's regional examination centre; only the responsible physician holds custody and may designate staff bound by professional secrecy to have access.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The worker is subject to health surveillance by an occupational physician under the Code on well-being at work, which applies to employers, workers and assimilated persons (art. I.1-2).","evidenceIds":["e9"]},{"text":"The file stores all relevant information on the worker that enables the occupational physician to carry out health surveillance (art. I.4-83, § 1); the medical surveillance section or department sets the procedures for composing and keeping it as part of its quality system (art. I.4-84).","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"By derogation from the first paragraph of art. I.4-88, for employers of groups A and B (art. II.1-2) where the occupational physician is permanently present, the health file may be kept in the company; custody and exclusive access stay with the physician.","evidenceIds":["e4","e5","e3"]}],"timing":[{"text":"The title 'preventieadviseur-arbeidsarts' in arts. I.4-84 and I.4-88 dates from the royal decree of 14 May 2019 (in force 21 June 2019).","evidenceIds":["e8"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Scope: the Code applies to employers and workers and the persons assimilated to them under art. 2, § 1, of the Act of 4 August 1996 on well-being at work (art. I.1-2), subject to provisions of the Code that set a specific scope; Book I, title 4 (health surveillance) is of general application without prejudice to specific or additional duties elsewhere in the Code (art. I.4-1, § 1). The Code's own transitional provisions for the health file were not found; the amending decrees named in the footnotes were not read.","Confidentiality of the file (art. I.4-95, § 3) and the worker's right to see his data (art. I.4-95, § 2) are separate records. Transfer and keeping when the worker changes employer (art. I.4-92), and when the employer changes external service (art. II.3-57, lk-17c8c7b6-4eaa-4b58-ba9d-22a681fbafee), were not restated. Art. I.4-85 (content) was not read.","Relevance to Flie: the health file belongs to the occupational health service, not the employer; Flie should not store medical content. This supports keeping only dates and outcome categories, if anything.","LR5 improvement 2026-12-16: split from the compound record lk-a4f22ad5-c7f6-420f-8b39-d91a5b6e0297, which two blind Opus initial reviews (run-lr5-opus-w8-58a7-a and -b, package lp-58a7aea2d560a08c9ca49124) found had placed the worker's access right and the groups A/B derogation under conditions and left exceptions empty; this record states the custody rule of arts. I.4-84 and I.4-88 with the derogation as an exception.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-a4f22ad5-c7f6-420f-8b39-d91a5b6e0297","evidenceIds":["e2","e3"],"note":"Atomic successor: arts. I.4-84 and I.4-88 (custody and place of keeping, with the groups A/B derogation)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e12"],"note":"Start of the words 'quality system' in Art. I.4-84, the latest part of the wording in this record; the other quoted parts are older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1f3599a1-759a-4db5-8c58-3f92d3387bbe

- inputSha256: `f686bae60ac0a8ed9f8d7984249da010858ddedad25a39ca4956df99b903c332`
- dependencyDigests: `{"lk-0a70e30b-8d2a-43a2-93ac-f3c48cd0979b": "6f3d7b82dc84f25c5059c92ec3fa8d8b9f152d4710ebce06173af5f0ca568e68"}`
- passages: royal-decree-2001-01-25/p-6b45302ac7ae0b5313aa89e7 (cited), royal-decree-2001-01-25/p-29476fafd3f85bfec811bf57 (cited), royal-decree-2001-01-25/p-9f3653943dfd66a9d9aa70fe (context), royal-decree-2001-01-25/p-b27006bf5fe25ee48ff5b273 (context), royal-decree-2001-01-25/p-a2bab809481e2feeaeecc42e (context), royal-decree-2001-01-25/p-a7ed52e1eba652d83769d8a4 (cited), royal-decree-2001-01-25/p-6b6a8712294abc2b1d4bb171 (context), royal-decree-2001-01-25/p-34cdaf24face9d2c58c859b6 (cited), royal-decree-2001-01-25/p-4f77171c3a75f2a18bd8f873 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1f3599a1-759a-4db5-8c58-3f92d3387bbe","kind":"obligation","title":"Royal decree of 25 January 2001 art. 42 § 3: on a site where one single contractor carries out the works (section V), the contractor gives the principal the necessary information on the risks of its works where § 2 applies (structure for professional, profit-making or commercial use) and cooperates in the coordination and cooperation of § 2, 3° and 4°; not for single-contractor works in an establishment where the principal employs workers","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-29476fafd3f85bfec811bf57","quote":"§ 3. De aannemer is ertoe gehouden :"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-29476fafd3f85bfec811bf57","quote":"1° bij toepassing van § 2, aan de opdrachtgever de nodige informatie te verstrekken over de risico's eigen aan"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-29476fafd3f85bfec811bf57","quote":"2° zijn medewerking te verlenen aan de coördinatie en samenwerking bedoeld in § 2, 3° en 4°."},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-6b45302ac7ae0b5313aa89e7","quote":"§ 2. Wanneer het bouwwerk voor professioneel (, winstgevend,) of commercieel gebruik bestemd is, is de"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-a7ed52e1eba652d83769d8a4","quote":"Art. 41. De bepalingen van deze afdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen waar de"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-a7ed52e1eba652d83769d8a4","quote":"werken worden uitgevoerd door één enkele aannemer."},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"3° de werken bedoeld in § 1 die door één enkele aannemer worden uitgevoerd in een inrichting waar de"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"opdrachtgever werknemers tewerkstelt."},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"De bepalingen van afdeling VI zijn evenwel van toepassing op de werken bedoeld in het eerste lid, 3°."},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-6b45302ac7ae0b5313aa89e7","quote":"<KB 2005-01-19/31, art. 33, 004; Inwerkingtreding : 27-01-2005>"}],"actor":{"text":"The single contractor (aannemer).","evidenceIds":["e1","e5","e6"]},"action":{"text":"1° Where § 2 applies, give the principal the necessary information on the risks specific to its works; 2° cooperate in the coordination and cooperation referred to in § 2, 3° and 4°.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Section V applies to sites where the works are carried out by one single contractor (art. 41).","evidenceIds":["e5","e6"]},{"text":"Point 1° applies where § 2 applies, that is where the structure is intended for professional, profit-making or commercial use.","evidenceIds":["e2","e4"]}],"exceptions":[{"text":"The decree, except its section VI, does not apply to works carried out by one single contractor in an establishment where the principal employs workers (art. 2 § 2, 3°; record lk-5c660fc9-e689-480d-b878-5a2caaebc3eb), so this rule does not apply to those works.","evidenceIds":["e7","e8","e9"]}],"limitations":["Research package rq-cce3ff61397eecd2b4370cfc31e35463 (royal-decree-2001-01-25). Passages p-a7ed52e1eba652d83769d8a4 (art. 41), p-b27006bf5fe25ee48ff5b273, p-6b45302ac7ae0b5313aa89e7, p-29476fafd3f85bfec811bf57 and p-9f3653943dfd66a9d9aa70fe (art. 42 §§ 1-4); context passage p-34cdaf24face9d2c58c859b6 (art. 2 § 2).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-46a4a315-9051-42af-8b87-25060bddebdc, which two independent blind reviews (run-lr5-opus-w2-fbd0-a and -b) found joined separate rules; this record states the contractor's duties (§ 3) only, which the original recorded as a condition of the principal's duty; the art. 2 § 2, 3° exclusion was added after review. The original keeps its text and history.","Negative scenario: an employer client orders a repair by one contractor in its own workshop where it employs workers; the decree except section VI, and so art. 42, does not apply (art. 2 § 2, 3°). Which other well-being rules apply to such work by an outside contractor was not researched here.","For Flie: a construction company acting as the single contractor could keep the risk information it gives the principal as an attachment to the work order; Flie must not present it as proof of compliance.","Research proposition, not formally reviewed; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-46a4a315-9051-42af-8b87-25060bddebdc","evidenceIds":["e2","e3"],"note":"Atomic successor: the contractor's duties under art. 42 § 3."},{"type":"DEPENDS_ON","target":"lk-0a70e30b-8d2a-43a2-93ac-f3c48cd0979b","evidenceIds":["e2","e3"],"note":"§ 3 applies 'bij toepassing van § 2' and refers to the coordination of § 2, 3° and 4°, stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2005-01-27","evidenceIds":["e11"],"note":"Start of the current wording of Art. 42, which since then limits the rule to profit-making use. An earlier wording applied from 1 May 2001."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5c660fc9-e689-480d-b878-5a2caaebc3eb

- inputSha256: `f69a8d89f37e1640bb189f1b81f90261dbe60e465bee1414b996b4ec5c8d74b6`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-2b0ced39872dcafd6ed0587d (context), royal-decree-2001-01-25/p-9cb2071bf41fe9e9ee327f83 (cited), royal-decree-2001-01-25/p-6b6a8712294abc2b1d4bb171 (cited), royal-decree-2001-01-25/p-34cdaf24face9d2c58c859b6 (cited), royal-decree-2001-01-25/p-4f77171c3a75f2a18bd8f873 (context), royal-decree-2001-01-25/p-c991d05c6ff8dd53b9f60246 (context), royal-decree-2001-01-25/p-7d9f59110285e28a51b491d7 (cited), royal-decree-2001-01-25/p-17981b81b30bf843149fd866 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5c660fc9-e689-480d-b878-5a2caaebc3eb","kind":"exception","title":"Royal decree of 25 January 2001 art. 2: the temporary or mobile sites rules apply to the listed construction and civil-engineering works (from excavation to maintenance, painting, cleaning and finishing) but not to extractive drilling, to the assembly of installations (except utility lines and foundations, concrete, masonry and load-bearing structures) or to works by a single contractor in an establishment where the client employs workers, to which only section VI applies","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-9cb2071bf41fe9e9ee327f83","quote":"Art. 2. § 1. Dit besluit is van toepassing op de tijdelijke of mobiele bouwplaatsen, namelijk de plaatsen waar de"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-9cb2071bf41fe9e9ee327f83","quote":"16° onderhouds-, schilder- en reinigingswerken;"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-6b6a8712294abc2b1d4bb171","quote":"18° afwerkingswerkzaamheden behorende bij één of meer werken bedoeld in de punten 1° tot 17°."},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"1° de boor- en winningswerkzaamheden in de winningsindustrieën;"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"2° de montage van installaties, inzonderheid, productie-, transformatie-, transport- en behandelingsinstallaties"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"die betrekking hebben op de funderingen, op de beton- en de metselwerken en op de dragende structuren;"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"3° de werken bedoeld in § 1 die door één enkele aannemer worden uitgevoerd in een inrichting waar de"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"De bepalingen van afdeling VI zijn evenwel van toepassing op de werken bedoeld in het eerste lid, 3°."},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-7d9f59110285e28a51b491d7","quote":"<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>"}],"actor":{"text":"Principals, design and execution managements, contractors and coordinators at places where construction or civil-engineering works are carried out.","evidenceIds":["e1"]},"action":{"text":"The decree applies to temporary or mobile construction sites, the places where the eighteen listed kinds of works are carried out, including maintenance, painting and cleaning and the related finishing works.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Not applicable to drilling and extraction in the extractive industries, nor to the assembly of installations and interventions on them, except utility-line works of § 1, 6° and works on foundations, concrete, masonry and load-bearing structures.","evidenceIds":["e4","e5","e6"]},{"text":"Works carried out by one single contractor in an establishment where the principal employs workers are excluded, but section VI (provisions for all sites: prior notice, post-intervention file transfer, contractors' duties including basic safety training) still applies to them.","evidenceIds":["e7","e8"]}],"limitations":["Research package rq-6fc1b2c30e27a3a1e583b530f36179d0 (royal-decree-2001-01-25). Assigned passage p-34cdaf24face9d2c58c859b6 (art. 2 § 2); context passages p-9cb2071bf41fe9e9ee327f83 and p-6b6a8712294abc2b1d4bb171 (art. 2 § 1).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 8 December 2026 is not certified. Mechanical article labels in the index are often wrong for this PDF; the article named in the title is the real one. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","For Flie: whether a client's site is a temporary or mobile construction site is the company's classification; Flie can store it per site and use it to show the related documents, never to decide it.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-04-15","evidenceIds":["e10"],"note":"Start of the basic safety training duties in section VI, to which the second exception in this record refers. The scope rule in Art. 2 itself has applied since 1 May 2001."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-69ee58be-74b0-4427-bb6b-d565d62f5f0f

- inputSha256: `4cbbd194a969660f947cccc26ffc5665f30fd1dd6b4fe0b933ee6bc491f1690b`
- dependencyDigests: `{}`
- passages: fps-asbestos-faq/p-b14af07954ba181225daf47c (context), fps-asbestos-faq/p-f7c58fa66ea5eba14fffd84c (cited), fps-asbestos-faq/p-8136b1120603cd08b80ac256 (context), wellbeing-at-work-code-2017/p-2d82f22ddfead13acfa39e12 (context), wellbeing-at-work-code-2017/p-c900bfec86466fd81b3f7f47 (cited), wellbeing-at-work-code-2017/p-f7374c7f111037c04ec86788 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-69ee58be-74b0-4427-bb6b-d565d62f5f0f","kind":"obligation","title":"Asbestos FAQ (guidance, not law), read with Codex art. VI.3-11: where loose (friable) asbestos in very bad condition is found in a room, the FAQ says the management programme is to be updated to give priority to removal and the asbestos removed as soon as possible by an approved remover; the binding Codex text gives priority to removal but temporarily allows other measures (fixing, encapsulating, maintaining or repairing) where the risk analysis of art. VI.3-15 shows they protect better pending removal and they do not make later removal harder","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"fps-asbestos-faq","passageId":"p-f7c58fa66ea5eba14fffd84c","quote":"in een lokaal met losgebonden asbest in zeer slechte staat (gedeeltelijk afgebrokkeld)"},{"id":"e2","sourceId":"fps-asbestos-faq","passageId":"p-f7c58fa66ea5eba14fffd84c","quote":"Het beheersprogramma moet geactualiseerd worden zodat er prioriteit gegeven worden aan verwijdering. Het asbest moet zo snel mogelijk verwijderd worden door een erkende verwijderaar."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c900bfec86466fd81b3f7f47","quote":"De werkgever die uit de inventaris opmaakt dat er asbest aanwezig is in zijn onderneming, stelt een beheersprogramma op."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c900bfec86466fd81b3f7f47","quote":"Prioriteit wordt toegekend aan de verwijdering van asbesthoudend materiaal."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c900bfec86466fd81b3f7f47","quote":"Andere maatregelen, die kunnen inhouden dat het asbesthoudend materiaal wordt gefixeerd, ingekapseld, onderhouden of hersteld, zijn tijdelijk toegelaten indien de risicoanalyse bedoeld in artikel VI.3-15 aantoont dat deze een betere bescherming bieden in afwachting van verwijdering, en indien de verwijdering achteraf niet wordt bemoeilijkt door de toepassing van deze maatregelen."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c900bfec86466fd81b3f7f47","quote":"<KB 2025-12-19/29, art. 10, 033; Inwerkingtreding : 22-12-2025>"}],"actor":{"text":"The employer whose inventory shows asbestos in its undertaking and who therefore keeps a management programme (Codex art. VI.3-11 § 1).","evidenceIds":["e3"]},"action":{"text":"Updates the management programme so that removal gets priority; the FAQ adds that the asbestos is removed as soon as possible by an approved remover.","evidenceIds":["e2","e4"]},"conditions":[{"text":"A room contains loose (friable) asbestos in very bad condition (partly crumbled).","evidenceIds":["e1"]}],"exceptions":[{"text":"Codex art. VI.3-11 § 2, last paragraph (from 22 December 2025): other measures, such as fixing, encapsulating, maintaining or repairing the material, are temporarily allowed if the risk analysis of art. VI.3-15 shows they give better protection pending removal and they do not make later removal harder. 'As soon as possible' is the FAQ's wording only; the Codex sets no removal deadline in this article.","evidenceIds":["e5"]}],"limitations":["Source: FOD WASO web page 'Vragen en antwoorden over asbest' (archived snapshot; the page says it was last updated on 30/06/2026). This is guidance by the federal public service, not law and not a legal duty in itself. FAQ passage p-f7c58fa66ea5eba14fffd84c; Codex art. VI.3-11 (p-c900bfec86466fd81b3f7f47) read on 2026-12-11.","Codex text read in the archived Justel consolidation of the Code on well-being at work (wellbeing-at-work-code-2017, Dutch), with the wording inserted by the royal decree of 19 December 2025 (in force 22 December 2025 per the Justel notes); force on 11 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and some accented letters with U+FFFD, so some quotes stop mid-phrase.","'Approved' translates the FAQ's 'erkend' (approval under title 4 of book VI of the Codex); it is not accreditation. The general management-programme duty is stated in lk-bcaf6025-1641-4d12-b51f-371bb2d70d05.","Negative scenario: where the risk analysis shows that encapsulation gives better protection pending removal and does not hinder later removal, the Codex allows it temporarily; the FAQ's 'as soon as possible' does not override that.","LR5 improvement 2026-12-11: split from lk-1c82894b-607d-4eca-9b8f-1aeb4f4e8b82; added the binding Codex art. VI.3-11 § 2 derogation that the FAQ leaves out, and labelled 'as soon as possible' as FAQ wording.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-1c82894b-607d-4eca-9b8f-1aeb4f4e8b82","evidenceIds":["e1","e2"],"note":"Management-programme and removal part of the compound FAQ record; quotes e1 and e2 come from the same FAQ answer as the original's e4."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e7"],"note":"Start of the current wording of Art. VI.3-11, § 2 (priority to removal). An earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-82be730d-22cb-4c07-b5a9-6385be482921

- inputSha256: `dd8487005789e30213ca91695032f2aa89b00b737087c81586e461e8e00f276f`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-b9e0d9e7c15c333cbc355a35 (context), unemployment-royal-decree-1991/p-754a243ed6ab447205274a03 (cited), unemployment-royal-decree-1991/p-d7957e4052cbcde3a8e9c21c (cited), unemployment-royal-decree-1991/p-94f5c05ae0656c9f494f1443 (cited), unemployment-royal-decree-1991/p-7ca8cf1784f7e5a8fdca5010 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-82be730d-22cb-4c07-b5a9-6385be482921","kind":"definition","title":"Unemployment royal decree art. 46: wage includes guaranteed wages, public-holiday pay (also during temporary unemployment), holiday pay and termination indemnities; compensatory rest days count as paid","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-754a243ed6ab447205274a03","quote":"het loon gewaarborgd door de wetgeving met betrekking tot de arbeidsovereenkomsten, door een collectieve arbeidsovereenkomst die de onderneming bindt"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-754a243ed6ab447205274a03","quote":"het loon voor feestdagen, vervangingsdagen van een feestdag en feestdagen of vervangingsdagen tijdens een periode van tijdelijke werkloosheid;"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-754a243ed6ab447205274a03","quote":"het vakantiegeld;"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-754a243ed6ab447205274a03","quote":"met inbegrip van de vergoedingen in het kader van het niet-concurrentiebeding en van de uitwinningsvergoeding,"},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-754a243ed6ab447205274a03","quote":"met uitzondering van de vergoeding wegens morele schade en de vergoeding die toegekend wordt ter aanvulling van de werkloosheidsuitkering;"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-754a243ed6ab447205274a03","quote":"wordt de werknemer geacht een loon te hebben ontvangen voor de dagen inhaalrust."},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-d7957e4052cbcde3a8e9c21c","quote":"wordt gedeeld door het normale loon waarop de werknemer gerechtigd zou zijn voor een tewerkstelling gedurende"},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-d7957e4052cbcde3a8e9c21c","quote":"omgezet naar een aantal kalenderdagen door vermenigvuldiging met 30"},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-d7957e4052cbcde3a8e9c21c","quote":"exclusief het bedrag dat betrekking heeft op een eindejaarspremie"},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-d7957e4052cbcde3a8e9c21c","quote":"exclusief het bedrag dat in voorkomend geval toegekend wordt aan de werknemer in toepassing van de wetgeving inzake jaarlijkse vakantie"},{"id":"e11","sourceId":"unemployment-royal-decree-1991","passageId":"p-754a243ed6ab447205274a03","quote":"De mobiliteitsvergoeding die toegekend wordt aan de werkman die ressorteert onder het paritair comit"},{"id":"e12","sourceId":"unemployment-royal-decree-1991","passageId":"p-754a243ed6ab447205274a03","quote":"bouwbedrijf, wordt niet als loon beschouwd, indien zij betrekking heeft op een dag waarvoor de werkman die het werk niet kan aanvatten"},{"id":"e13","sourceId":"unemployment-royal-decree-1991","passageId":"p-754a243ed6ab447205274a03","quote":"krachtens de uitvoeringsbesluiten van artikel 27, tweede lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, geen recht heeft op loon."},{"id":"e14","sourceId":"unemployment-royal-decree-1991","passageId":"p-d7957e4052cbcde3a8e9c21c","quote":"waarbij het resultaat van deze laatste berekening wordt afgerond naar de hogere eenheid."},{"id":"e15","sourceId":"unemployment-royal-decree-1991","passageId":"p-d7957e4052cbcde3a8e9c21c","quote":"Het voormelde resultaat wordt geproportioneerd indien het bedrag betrekking heeft op een periode waarvoor de werknemer normaal recht zou gehad hebben op"},{"id":"e16","sourceId":"unemployment-royal-decree-1991","passageId":"p-754a243ed6ab447205274a03","quote":"Worden voor de toepassing van artikel 44 niet beschouwd als loon, de inkomsten voortvloeiend uit"},{"id":"e18","sourceId":"unemployment-royal-decree-1991","passageId":"p-94f5c05ae0656c9f494f1443","quote":"<W 2025-07-18/06, art. 115, 329; Inwerkingtreding : 01-03-2026>"}],"actor":{"text":"An unemployed or temporarily unemployed worker claiming benefits, whose 'without wage' condition under art. 44 is assessed by the RVA/ONEM with this definition; art. 46 places no duty on employers.","evidenceIds":["e1","e6"]},"action":{"text":"For art. 44, 'wage' includes the wage guaranteed by employment-contract law or a binding CAO, pay for public holidays and replacement days including those falling in a period of temporary unemployment, holiday pay, and termination indemnities (including non-compete and eviction indemnities).","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"A worker is deemed, for art. 44, to have received a wage for compensatory rest days.","evidenceIds":["e6"]},{"text":"A termination indemnity covers a number of months equal to the amounts due divided by the normal monthly wage; the normal monthly wage excludes any holiday-pay amount and any end-of-year bonus; the result is proportioned in the part-time, reduced-performance and half-time early-retirement cases listed in § 4; the remainder is converted into calendar days by multiplying by 30, rounded up to the next unit.","evidenceIds":["e7","e8","e9","e10","e14","e15"]}],"exceptions":[{"text":"Compensation for moral damage and payments that supplement unemployment benefits are not wage.","evidenceIds":["e5"]},{"text":"Art. 46 § 2, second paragraph: the mobility allowance of a manual worker under the Joint Committee for construction (PC 124) is not wage when it relates to a day on which the worker cannot start work and has no right to wage under the decrees implementing art. 27, second paragraph, of the Employment Contracts Act of 3 July 1978. This exception is stated on its own in lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c.","evidenceIds":["e11","e12","e13"]},{"text":"Art. 46 § 3: income from the mandates and functions listed there (municipal or provincial councillor, public social welfare centre member, social judge, guardian of unaccompanied foreign minors within two full-time guardianships, member of a Flemish special committee for social services, cultural advisory body or Artists Commission up to the indexed annual cap) is not wage for art. 44; § 3, 4° was repealed by the Act of 18 July 2025 with effect from 1 March 2026.","evidenceIds":["e16"]}],"limitations":["Research package rq-76e886cae64e0bf6b79a52b2da500517 (p-754a243ed6ab447205274a03, p-d7957e4052cbcde3a8e9c21c).","Consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived; art. 46 was read in full in that version, including footnotes (1) to (8) up to the Act of 18 July 2025 (in force 1 March 2026). Ministerial rules under art. 46 § 1, second paragraph, and RVA instructions were not read and stay unknown. Legislation. The archived extraction replaces characters such as §, ° and accented letters with U+FFFD; quotes keep the text exactly as extracted.","For Flie, a public holiday or compensatory rest day inside a temporary-unemployment period is a paid day, not an unemployment day; payroll determines the amounts.","Art. 46 § 1 lists wage 'inzonderheid' (in particular): the list is not exhaustive. The § 1 items 4° (teachers' school-holiday pay), 6° (training, study, internship or apprenticeship benefits) and 7° (the indemnity of art. 19 § 1, fifth paragraph, of the royal decree of 28 November 1969, to which § 5 applies the § 4 conversion) and the § 4 proportioning formulas are not restated here.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: added the art. 46 § 2, second paragraph, PC 124 mobility-allowance exception (MAJOR finding of both blind reviews, verified in the archived text) with a link to lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c, which states it as its own record; added the § 3 non-wage income exception; corrected the actor (no employer duty); added the § 4 proportioning and rounding up; replaced the stale 'later amendments not read' limitation."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e18"],"note":"Start of the current list of exceptions in Art. 46, § 3, the latest part of the wording in this record. The core definition of wages is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a75d3fb0-0fbe-41b0-925a-de231cae1166

- inputSha256: `42b3606458a06367f0659d8f77cfe6bb3c78588ee48d20e4ed63e1828ca6fd68`
- dependencyDigests: `{"lk-0a70e30b-8d2a-43a2-93ac-f3c48cd0979b": "6f3d7b82dc84f25c5059c92ec3fa8d8b9f152d4710ebce06173af5f0ca568e68"}`
- passages: royal-decree-2001-01-25/p-29476fafd3f85bfec811bf57 (context), royal-decree-2001-01-25/p-9f3653943dfd66a9d9aa70fe (cited), royal-decree-2001-01-25/p-4b469f829a0567f0f3901665 (context), royal-decree-2001-01-25/p-b27006bf5fe25ee48ff5b273 (context), royal-decree-2001-01-25/p-6b45302ac7ae0b5313aa89e7 (cited), royal-decree-2001-01-25/p-a2bab809481e2feeaeecc42e (context), royal-decree-2001-01-25/p-a7ed52e1eba652d83769d8a4 (cited), royal-decree-2001-01-25/p-6b6a8712294abc2b1d4bb171 (context), royal-decree-2001-01-25/p-34cdaf24face9d2c58c859b6 (cited), royal-decree-2001-01-25/p-4f77171c3a75f2a18bd8f873 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a75d3fb0-0fbe-41b0-925a-de231cae1166","kind":"obligation","title":"Royal decree of 25 January 2001 art. 42 § 4: on a site where one single contractor carries out the works (section V) in an employer's establishment and the principal must ensure coordination under § 2, 3°, the employer in whose establishment the works are carried out cooperates in the coordination and cooperation; not for single-contractor works in an establishment where the principal employs workers","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-9f3653943dfd66a9d9aa70fe","quote":"§ 4. Bij de toepassing van § 2, 3°, is de werkgever, in wiens inrichting de werken worden verricht, ertoe"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-9f3653943dfd66a9d9aa70fe","quote":"gehouden zijn medewerking te verlenen aan de coördinatie en samenwerking."},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-6b45302ac7ae0b5313aa89e7","quote":"3° indien de werken in een inrichting van een werkgever worden uitgevoerd, erover te waken dat de activiteiten"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-6b45302ac7ae0b5313aa89e7","quote":"§ 2. Wanneer het bouwwerk voor professioneel (, winstgevend,) of commercieel gebruik bestemd is, is de"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-a7ed52e1eba652d83769d8a4","quote":"Art. 41. De bepalingen van deze afdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen waar de"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-a7ed52e1eba652d83769d8a4","quote":"werken worden uitgevoerd door één enkele aannemer."},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"3° de werken bedoeld in § 1 die door één enkele aannemer worden uitgevoerd in een inrichting waar de"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"opdrachtgever werknemers tewerkstelt."},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"De bepalingen van afdeling VI zijn evenwel van toepassing op de werken bedoeld in het eerste lid, 3°."},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-6b45302ac7ae0b5313aa89e7","quote":"<KB 2005-01-19/31, art. 33, 004; Inwerkingtreding : 27-01-2005>"}],"actor":{"text":"The employer in whose establishment the works are carried out.","evidenceIds":["e1"]},"action":{"text":"Cooperate in the coordination and cooperation.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Section V applies to sites where the works are carried out by one single contractor (art. 41).","evidenceIds":["e5","e6"]},{"text":"§ 2, 3° applies: the structure is intended for professional, profit-making or commercial use and the works are carried out in an establishment of an employer.","evidenceIds":["e1","e4","e3"]}],"exceptions":[{"text":"The decree, except its section VI, does not apply to works carried out by one single contractor in an establishment where the principal employs workers (art. 2 § 2, 3°; record lk-5c660fc9-e689-480d-b878-5a2caaebc3eb), so this rule does not apply to those works. This paragraph can therefore concern only an establishment in which the principal does not employ workers.","evidenceIds":["e7","e8","e9"]}],"limitations":["Research package rq-cce3ff61397eecd2b4370cfc31e35463 (royal-decree-2001-01-25). Passages p-a7ed52e1eba652d83769d8a4 (art. 41), p-b27006bf5fe25ee48ff5b273, p-6b45302ac7ae0b5313aa89e7, p-29476fafd3f85bfec811bf57 and p-9f3653943dfd66a9d9aa70fe (art. 42 §§ 1-4); context passage p-34cdaf24face9d2c58c859b6 (art. 2 § 2).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-46a4a315-9051-42af-8b87-25060bddebdc, which two independent blind reviews (run-lr5-opus-w2-fbd0-a and -b) found joined separate rules; this record states the establishment employer's duty (§ 4) only, which the original recorded as a condition of the principal's duty; the art. 2 § 2, 3° exclusion was added after review. The original keeps its text and history.","Negative scenario: an employer client orders a repair by one contractor in its own workshop where it employs workers; the decree except section VI, and so art. 42, does not apply (art. 2 § 2, 3°). Which other well-being rules apply to such work by an outside contractor was not researched here.","Research proposition, not formally reviewed; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-46a4a315-9051-42af-8b87-25060bddebdc","evidenceIds":["e1","e2"],"note":"Atomic successor: the establishment employer's duty under art. 42 § 4."},{"type":"DEPENDS_ON","target":"lk-0a70e30b-8d2a-43a2-93ac-f3c48cd0979b","evidenceIds":["e1"],"note":"§ 4 applies 'bij de toepassing van § 2, 3°', the principal's duty stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2005-01-27","evidenceIds":["e11"],"note":"Start of the current wording of Art. 42, which since then limits the rule to profit-making use. An earlier wording applied from 1 May 2001."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a9c68ca8-c641-49b3-bb71-e86c80a19e24

- inputSha256: `5ec0beeaaf82e463e5f542367e7de84e7ebcc2e87601fac39a974e0e82a8d6f2`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-79646b20a768223b3f102023 (context), wellbeing-at-work-code-2017/p-8f1b5c443e8eea0f3617b32a (cited), wellbeing-at-work-code-2017/p-d3daaf80c2ad935e4bc24e58 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a9c68ca8-c641-49b3-bb71-e86c80a19e24","kind":"prohibition","title":"Codex on well-being at work art. VI.1-35: abrasive blasting and desanding with sand or other grit containing more than 1% free crystalline silica is forbidden, except outdoor blasting using processes with inherent water use (without prejudice to art. VI.2-4)","jurisdiction":"BE","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8f1b5c443e8eea0f3617b32a","quote":"Het is verboden bij straalbewerkings- en ontzandingswerkzaamheden zand of andere korrels te gebruiken die meer dan 1% vrij"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8f1b5c443e8eea0f3617b32a","quote":"kristallijn"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8f1b5c443e8eea0f3617b32a","quote":"het met grote snelheid spuiten van korrels van"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8f1b5c443e8eea0f3617b32a","quote":"evenwel niet verboden bij gebruik van straalbewerkingsproc"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8f1b5c443e8eea0f3617b32a","quote":"Onverminderd de bepalingen van artikel VI.2-4, zijn de straalbewerkings- en ontzandingswerkzaamheden in open lucht"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8f1b5c443e8eea0f3617b32a","quote":"<KB 2019-06-17/06, art. 1, 010; Inwerkingtreding : 01-08-2019>"}],"actor":{"text":"Employers carrying out blasting or desanding.","evidenceIds":["e1"]},"action":{"text":"Do not use sand or other grit with more than 1% free crystalline silica for blasting or desanding.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Blasting means projecting grit at high speed to clean or treat a surface, excluding operations applying a coating.","evidenceIds":["e3"]}],"exceptions":[{"text":"Outdoor blasting with grit above 1% free crystalline silica is allowed with processes that inherently use water, without prejudice to art. VI.2-4 (carcinogens).","evidenceIds":["e5","e4"]}],"quantities":[{"text":"More than 1% free crystalline silica.","evidenceIds":["e1"]}],"limitations":["Research package rq-ae302a8c337df511aeab04d3ce98a31b (wellbeing-at-work-code-2017). Assigned passages p-8f1b5c443e8eea0f3617b32a.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Paragraph 2 as replaced by the royal decree of 17 June 2019 (in force 1 August 2019). The word 'kristallijn' in § 1 is inserted by that decree; the quote is split because of an amendment marker.","For Flie: no feature; facade cleaning and blasting are typical construction tasks, so this is useful background for a company's own instructions.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-08-01","evidenceIds":["e7"],"note":"Start of the current wording of Art. VI.1-35, which since then covers crystalline silica and the exception for outdoor blasting with inherent water use. An earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22

- inputSha256: `71ce6aaeefa217bf286bb248089e7d3c02a06a173dd7154e017094abab0a6032`
- dependencyDigests: `{"lk-e6ceefdf-35d3-486c-952b-56b2733a9568": "646b819e0b6d77391c3c3076867792885455bd2f321eea723858f1785143e162"}`
- passages: royal-decree-2001-01-25/p-26bab6f7ae781f263688144a (context), royal-decree-2001-01-25/p-2e1b8eddbbce43ae1fb570d9 (cited), royal-decree-2001-01-25/p-7d2aebdffb36deb7682291fa (cited), royal-decree-2001-01-25/p-3229828eb06091a7070d25c6 (context), royal-decree-2001-01-25/p-8dc5a8e266dad7e6fb41da6b (context), royal-decree-2001-01-25/p-d6b91f0492a224ec7ee81bcd (cited), royal-decree-2001-01-25/p-36c7df92215318a0b2340204 (context), royal-decree-2001-01-25/p-913872b327d5a9814302c3ad (context), royal-decree-2001-01-25/p-0f4606835126f87e9d3f74f4 (cited), royal-decree-2001-01-25/p-7092f955a5290a0809fe068b (cited), royal-decree-2001-01-25/p-0e98fc6e754304c9ea7b8e16 (context), royal-decree-2001-01-25/p-471abab28fdb1cc188d0a930 (cited), royal-decree-2001-01-25/p-9f9e4f0e979d8de52f1c6fef (context), royal-decree-2001-01-25/p-b710cc6b390a169c526b72e5 (context), royal-decree-2001-01-25/p-63c7c0348ca4aa4489acd35d (cited), royal-decree-2001-01-25/p-4d9deb5d2b9167ced6f4fabe (context), royal-decree-2001-01-25/p-3d77d0624c7c5b29482aa6be (context), royal-decree-2001-01-25/p-e8766fc70822f688ad426252 (cited), royal-decree-2001-01-25/p-1c89fb9740f93ddd442484ba (context), royal-decree-2001-01-25/p-fe5b462100e76de2a78c8a2f (context), royal-decree-2001-01-25/p-e0d7bb72320a1928f7dde419 (cited), royal-decree-2001-01-25/p-3c00d35ecc1ad58212fc7ae8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22","kind":"exception","title":"Royal decree of 25 January 2001 art. 62 (section VII, subsection I: sites of 500 m² or more, art. 55): by derogation from arts. 8 and 19, second paragraph, a person with a diploma of art. 56 § 1 who passed the recognised specific exam or completed a recognised course may assist a coordinator as adjunct under the coordinator's direction and responsibility (level A or first-level holders only assisting coordinators with such proof); after 2, 5 or 10 years as adjunct, by diploma, that experience replaces the art. 56 § 1 experience requirement for acting as design or realisation coordinator, without setting aside the other conditions for coordinators; whether the route also counts on smaller sites through the references to subsection I or to the art. 65ter § 1 persons in arts. 65ter § 1, 65quater § 1 and 65quinquies 1° is a reading, not settled by the text","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-2e1b8eddbbce43ae1fb570d9","quote":"op tijdelijke of mobiele bouwplaatsen een coördinator, onder zijn leiding en zijn verantwoordelijkheid, als adjunct"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-2e1b8eddbbce43ae1fb570d9","quote":"1° houder zijn van één van de diploma's bedoeld in artikel 56, § 1;"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-2e1b8eddbbce43ae1fb570d9","quote":"2° geslaagd zijn in het in artikel 58, § 1, 3° bedoeld erkend specifiek examen voor coördinatoren inzake"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-2e1b8eddbbce43ae1fb570d9","quote":"uitsluitend coördinatoren bijstaan die eveneens houder zijn van één van deze bewijzen.)"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-7d2aebdffb36deb7682291fa","quote":"1° twee jaar voor de houders van een in artikel 56, § 1, 1° bedoeld diploma;"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-7d2aebdffb36deb7682291fa","quote":"2° vijf jaar voor de houders van een in artikel 56, § 1, 2° bedoeld diploma;"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-7d2aebdffb36deb7682291fa","quote":"3° tien jaar voor de houders van een in artikel 56, § 1, 3° bedoeld diploma."},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-7d2aebdffb36deb7682291fa","quote":"coördinator-ontwerp of van coördinator-verwezenlijking uitoefenen, afhankelijk van de nuttige beroepservaring"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-7d2aebdffb36deb7682291fa","quote":"§ 2. In afwijking van de bepalingen van artikel 56, § 1, mogen de personen bedoeld in § 1 die een coördinator als"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-d6b91f0492a224ec7ee81bcd","quote":"bepalingen van deze onderafdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen met een totale"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-d6b91f0492a224ec7ee81bcd","quote":"oppervlakte gelijk aan of groter dan 500 m2."},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-0f4606835126f87e9d3f74f4","quote":"tijdelijke of mobiele bouwplaatsen waarvoor de medewerking van een architect wettelijk vereist is, wordt de"},{"id":"e13","sourceId":"royal-decree-2001-01-25","passageId":"p-0f4606835126f87e9d3f74f4","quote":"de voorwaarden van de onderafdeling I, (de certificatie uitgezonderd en) met dien verstande dat de personen"},{"id":"e14","sourceId":"royal-decree-2001-01-25","passageId":"p-2e1b8eddbbce43ae1fb570d9","quote":"In afwijking van de bepalingen van de artikelen 8, tweede lid en 19, tweede lid, kunnen personen"},{"id":"e15","sourceId":"royal-decree-2001-01-25","passageId":"p-471abab28fdb1cc188d0a930","quote":"Deze adjuncten zijn voor het vervullen van hun opdracht onderworpen aan dezelfde bepalingen als de"},{"id":"e16","sourceId":"royal-decree-2001-01-25","passageId":"p-63c7c0348ca4aa4489acd35d","quote":"Deze adjuncten zijn voor het vervullen van hun opdracht onderworpen aan dezelfde bepalingen als de"},{"id":"e17","sourceId":"royal-decree-2001-01-25","passageId":"p-e8766fc70822f688ad426252","quote":"van coördinator-verwezenlijking uitgeoefend door de personen bedoeld in artikel 65ter, § 1, met uitzondering van"},{"id":"e18","sourceId":"royal-decree-2001-01-25","passageId":"p-e0d7bb72320a1928f7dde419","quote":"1° hetzij een persoon bedoeld in artikel 65ter, § 1;"},{"id":"e22","sourceId":"royal-decree-2001-01-25","passageId":"p-7092f955a5290a0809fe068b","quote":"<KB 2006-03-22/45, art. 9, 006; Inwerkingtreding : 22-04-2006>"}],"actor":{"text":"Persons assisting a coordinator as adjunct on sites covered by section VII, subsection I (total area of 500 m² or more, art. 55). Reading, not settled by the text: on smaller sites, art. 65ter § 1 (architect legally required) lets persons meeting the subsection I conditions, certification excepted, act as coordinator, and art. 65quater § 1 (no architect required; art. 26 § 1 works or the art. 26 § 2 size) and art. 65quinquies 1° (no architect required, no art. 26 § 1 works, below the art. 26 § 2 size) refer to the persons of art. 65ter § 1; the § 2 adjunct route to the coordinator function may therefore count on those sites too, while the § 1 adjunct permission itself follows less directly from those articles, which govern who exercises the coordinator function.","evidenceIds":["e1","e10","e11","e12","e13","e17","e18"]},"action":{"text":"By derogation from arts. 8 and 19, second paragraph (under which adjuncts of the design or realisation coordinator are subject to the same provisions as that coordinator), may assist a coordinator as adjunct, under the coordinator's direction and responsibility, if they hold a diploma of art. 56 § 1 and passed the recognised specific exam or completed a recognised supplementary or specific course.","evidenceIds":["e1","e2","e3","e14","e15","e16"]},"conditions":[{"text":"Adjuncts holding level A or first-level proof may only assist coordinators who hold one of those proofs too.","evidenceIds":["e4"]}],"timing":[{"text":"After 2 years (engineer or long-type higher diploma), 5 years (short-type higher technical) or 10 years (upper secondary) as adjunct, the person may act as design or realisation coordinator according to the relevant experience gained. This derogates only from art. 56 § 1 (diploma and experience); the other conditions for acting as coordinator still apply by their own terms, in particular the certification of art. 65 on sites of 500 m² or more (except art. 56 § 2 persons) and the refresher training of art. 65septies (see lk-cbc4dc49-e196-4c10-8347-bb454f255ce8).","evidenceIds":["e5","e6","e7","e8","e9"]}],"limitations":["Research package rq-e757322b12f715b394ecc3438eee082d (royal-decree-2001-01-25). Assigned passages p-2e1b8eddbbce43ae1fb570d9 (art. 62 § 1) and p-7d2aebdffb36deb7682291fa (§ 2).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 8 December 2026 is not certified. Mechanical article labels in the index are often wrong for this PDF; the article named in the title is the real one. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","For Flie: no direct feature; noted for completeness of the coordinator qualification rules.","Arts. 58, 65 and 65septies were not re-read for this record; their content is taken from lk-cbc4dc49-e196-4c10-8347-bb454f255ce8 and lk-e6ceefdf-35d3-486c-952b-56b2733a9568. Art. 65sexies is marked repealed in the archived copy; the archived Act of 9 May 2019 (construction-liability-insurance-act-2019) repeals it in art. 21, and its art. 3 makes professional liability insurance compulsory for safety and health coordinators (stated in lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12), one of the other conditions that still apply by its own terms. § 1 (assisting as adjunct) and § 2 (adjunct experience as a route to the coordinator function) are kept in one record because § 2 applies only to the persons of § 1.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: stated the scope (subsection I, art. 55; art. 65ter § 1) and that § 2 derogates only from art. 56 § 1, so the other coordinator conditions (art. 65 certification, art. 65septies refresher training) still apply; the title no longer reads as a complete entitlement.","LR5 improvement 2026-12-11: after the final reviews run-lr5-opus-w2-finF2-a and -b, the scope is no longer a closed list: the reach to smaller sites through arts. 65ter § 1, 65quater § 1 and 65quinquies 1° is stated as a reading of the cross-references (arts. 65bis to 65quinquies re-read; subsection II covers sites under 500 m²); the § 1 derogation from arts. 8 and 19, second paragraph, is stated with quotes; an EXCEPTION_TO edge to the art. 56 § 1 record is added; the art. 65sexies limitation now points to the archived Act of 9 May 2019, arts. 3 and 21. No record states arts. 8 and 19 on their own, so no edge is added for them."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-e6ceefdf-35d3-486c-952b-56b2733a9568","evidenceIds":["e9"],"note":"Art. 62 § 2 opens 'In afwijking van de bepalingen van artikel 56, § 1'; the target states the art. 56 § 1 experience-by-diploma requirement."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-04-22","evidenceIds":["e22"],"note":"Start of the words 'de certificatie uitgezonderd en' in Art. 65ter, § 1, the latest part of the wording quoted in this record; the other quoted parts are older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b0e1cca2-ab3e-45d3-8946-54669694b528

- inputSha256: `4d75534519abe1ed9a2029c413b50ef6f88e7317edc99b1441dfd8ac0006ea39`
- dependencyDigests: `{"lk-ade7ded6-84b9-4c87-af9b-e1e83815a728": "81ac42b64e85cf59c09902d03ac2bf6bc499b3dae91471981e6079b7663f4268", "lk-bcaf6025-1641-4d12-b51f-371bb2d70d05": "d3168d83ced1c31f14879f99e75ad16ed74d2edf63136fe5d862bc40561f5964"}`
- passages: wellbeing-at-work-code-2017/p-f7374c7f111037c04ec86788 (context), wellbeing-at-work-code-2017/p-a951546ba7c47a5e220f9a98 (cited), wellbeing-at-work-code-2017/p-0a5742afa6b430aa41ef3eab (context), wellbeing-at-work-code-2017/p-2d82f22ddfead13acfa39e12 (context), wellbeing-at-work-code-2017/p-c900bfec86466fd81b3f7f47 (cited), fps-asbestos-faq/p-a7d0cc0dfef8d6f3972b62e3 (context), fps-asbestos-faq/p-90de5414319118468b365f02 (cited), fps-asbestos-faq/p-2a17b2c439684ba793cd5277 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b0e1cca2-ab3e-45d3-8946-54669694b528","kind":"reference","title":"Asbestos FAQ (guidance, not law) on asbestos-cement roofs, read with Codex arts. VI.3-11 and VI.3-14: the FAQ advises avoiding moss removal and recommends removing such roofs rather than cleaning and re-coating them; binding are the ban on high-speed mechanical tools, high-pressure water cleaners, air compressors, abrasive discs, grinders and dry blasting for cleaning surfaces of or covered with asbestos-containing material (art. VI.3-14) and the priority for removal in the management programme, where fixing or encapsulating is temporarily allowed if the risk analysis shows better protection pending removal and later removal is not made harder (art. VI.3-11, § 2)","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a951546ba7c47a5e220f9a98","quote":"Het gebruik van mechanische werktuigen met grote snelheid, hogewaterdrukreinigers, luchtcompressoren, schuurschijven, en slijpmachines voor het bewerken, snijden of schoonmaken van objecten of ondergronden in asbesthoudend materiaal of bekleed met asbesthoudend materiaal, of voor het verwijderen van asbest, is verboden."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a951546ba7c47a5e220f9a98","quote":"Het gebruik van droge straalmiddelen voor dezelfde werkzaamheden is eveneens verboden."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c900bfec86466fd81b3f7f47","quote":"Prioriteit wordt toegekend aan de verwijdering van asbesthoudend materiaal."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c900bfec86466fd81b3f7f47","quote":"Andere maatregelen, die kunnen inhouden dat het asbesthoudend materiaal wordt gefixeerd, ingekapseld, onderhouden of hersteld, zijn tijdelijk toegelaten indien de risicoanalyse bedoeld in artikel VI.3-15 aantoont dat deze een betere bescherming bieden in afwachting van verwijdering, en indien de verwijdering achteraf niet wordt bemoeilijkt door de toepassing van deze maatregelen."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c900bfec86466fd81b3f7f47","quote":"(1)<KB 2025-12-19/29, art. 10, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e6","sourceId":"fps-asbestos-faq","passageId":"p-90de5414319118468b365f02","quote":"Om de mogelijke blootstelling aan asbestvezels te beperken dient verwijderen van het mos vermeden te worden."},{"id":"e7","sourceId":"fps-asbestos-faq","passageId":"p-90de5414319118468b365f02","quote":"De beste oplossing is om asbestcementdaken te verwijderen en zeker niet te reinigingen en opnieuw in te kapselen door het aanbrengen van een coating."},{"id":"e8","sourceId":"fps-asbestos-faq","passageId":"p-90de5414319118468b365f02","quote":"zoals bepaald in artikel VI.3-11 van de codex."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c900bfec86466fd81b3f7f47","quote":"<KB 2025-12-19/29, art. 10, 033; Inwerkingtreding : 22-12-2025>"}],"actor":{"text":"Employer responsible for a building with an asbestos-cement roof (corrugated sheets or slates), and contractors asked to clean or treat such roofs.","evidenceIds":["e1","e6"]},"action":{"text":"Binding: does not use high-speed mechanical tools, high-pressure water cleaners, air compressors, abrasive discs, grinders or dry blasting to work, cut or clean objects or surfaces of or covered with asbestos-containing material (art. VI.3-14); in the management programme, gives priority to removal (art. VI.3-11, § 2). FAQ (guidance): avoids removing moss from asbestos-cement roofs, and considers removal of the roof the best solution, certainly not cleaning and re-encapsulating it with a coating, citing art. VI.3-11.","evidenceIds":["e1","e2","e3","e6","e7","e8"]},"exceptions":[{"text":"Codex art. VI.3-11, § 2 (from 22 December 2025): other measures, such as fixing, encapsulating, maintaining or repairing the material, are temporarily allowed where the risk analysis of art. VI.3-15 shows they protect better pending removal and they do not make later removal harder. The FAQ's 'certainly not re-encapsulate' is stricter than this binding text; the Codex leads, and the FAQ's advice is guidance only.","evidenceIds":["e4","e5"]}],"limitations":["Split in LR5 from lk-f1b73b2c-49c0-480e-b11e-b46c1d59cf46; Codex passages p-a951546ba7c47a5e220f9a98 (art. VI.3-14) and p-c900bfec86466fd81b3f7f47 (art. VI.3-11); FAQ passage p-90de5414319118468b365f02.","'Dient vermeden te worden' (should be avoided) is the FAQ's recommendation; the archived Codex contains no general ban on removing moss as such, only the tool and blasting bans of art. VI.3-14 (stated with its third-paragraph derogation for removal in lk-ade7ded6-84b9-4c87-af9b-e1e83815a728). In the Flemish Region, the Materials Decree art. 33/2 prohibits cleaning or removing moss from asbestos-cement roof and facade cladding (lk-8bb6576f-b951-46df-8d1e-95e647f9642d, regional law, not part of this federal record).","Codex text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose notes date the wording inserted or replaced by the royal decree of 19 December 2025 from 22 December 2025; force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so some quotes stop before those characters.","The FOD WASO web page 'Vragen en antwoorden over asbest' (fps-asbestos-faq, archived snapshot; the page says it was last updated on 30/06/2026) is guidance by the federal public service, not law. Where it goes beyond or differs from the Codex, the Codex leads; FAQ statements are labelled as guidance in this record.","For Flie: a roofing or cleaning work order on an asbestos-cement roof could show the binding tool ban and the FPS advice to office staff; it is not a block on the worker.","LR5 improvement 2026-12-16: new record from the split of lk-f1b73b2c-49c0-480e-b11e-b46c1d59cf46 (initial reviews run-lr5-opus-w15-9e77-a f1 to f3 and run-lr5-opus-w15-9e77-b f1 and f2): the roof-cleaning advice now rests on Codex arts. VI.3-14 and VI.3-11, the temporary encapsulation allowed by art. VI.3-11, § 2 is an exception, and the FAQ's stricter advice is labelled as guidance; the record is no longer typed as a prohibition.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-f1b73b2c-49c0-480e-b11e-b46c1d59cf46","evidenceIds":["e6","e7","e8"],"note":"Atomic successor: the FAQ's advice on moss removal and re-coating, read with Codex arts. VI.3-11 and VI.3-14."},{"type":"DEPENDS_ON","target":"lk-ade7ded6-84b9-4c87-af9b-e1e83815a728","evidenceIds":["e1","e2"],"note":"The binding tool and blasting ban of art. VI.3-14, with its derogation, is stated in that record."},{"type":"DEPENDS_ON","target":"lk-bcaf6025-1641-4d12-b51f-371bb2d70d05","evidenceIds":["e3","e4"],"note":"The management programme of art. VI.3-11, with the removal priority and temporary alternatives, is stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e11"],"note":"Start of the current wording of Art. VI.3-11, § 2 (priority to removal). An earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c5c9cb77-6b37-473d-b6a5-efad3d3aefb1

- inputSha256: `7864cba35101bb733daa3ba1d5ceb6e7e29764ccb1feb9c69f4f5bdc411b3a2d`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-152c44d500d1e55349e29c46 (context), wellbeing-at-work-code-2017/p-0d91a586090a13282ae8e79e (cited), wellbeing-at-work-code-2017/p-172152fac90cce88f534aa68 (cited), wellbeing-at-work-code-2017/p-9e961403f7e787b53f217d27 (cited), wellbeing-at-work-code-2017/p-138f255c3229d9e166c74051 (cited), wellbeing-at-work-code-2017/p-476c2d6ec445aaf6bd3e89f2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c5c9cb77-6b37-473d-b6a5-efad3d3aefb1","kind":"threshold","title":"Annex I.4-5 sets periodic health assessment frequencies, among them: safety and heightened-vigilance functions every 24 months with interim acts at X + 12 months (the physician may set 12 months from age 50); chemical agents of annex VI.1-4 (poisoning, skin, inhalation) and other chemical agents every 24 months; carcinogenic, mutagenic, reprotoxic and endocrine-disrupting agents including asbestos every 12 months; daily noise of at least 87, 85 and 80 dB(A) every 12, 36 and 60 months; vibration, cold, heat, habitual outdoor work, artificial optical radiation, metal or glass micro-trauma and psychosocial risks every 24 months; manual handling and ergonomic load every 36 months under age 45 and 24 months from 45; the physician may set a higher frequency (Codex annex I.4-5)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0d91a586090a13282ae8e79e","quote":"Een periodieke gezondheidsbeoordeling die uitsluitend door de preventieadviseur-arbeidsarts mag gebeuren"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0d91a586090a13282ae8e79e","quote":"de frequentie hiervan wordt vastgelegd per risico in onderstaande tabel."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0d91a586090a13282ae8e79e","quote":"Veiligheidsfunctie 24 maanden."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0d91a586090a13282ae8e79e","quote":"PAAA kan in functie van individuele kenmerken en arbeidsomstandigheden een frequentie van 12 maanden vastleggen"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0d91a586090a13282ae8e79e","quote":"Functie met verhoogde waakzaamheid 24 maanden."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"inclusief asbest]1 12 maanden"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"Gemiddelde dagelijkse blootstelling ≥ 87dB(A) of piekgeluidsdruk van 140 dB 12 maanden Passend audiogram"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"Gemiddelde dagelijkse blootstelling ≥ 85 dB(A) of piekgeluidsdruk van 137 dB 36 maanden Passend audiogram"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"Gemiddelde dagelijkse blootstelling≥ 80 dB(A) of piekgeluidsdruk van 135 dB 60 maanden Passend audiogram"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"Blootstelling aan trillingen overeenkomstig artikel V.3-3 en V.3-4 24 maanden"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"Werknemers die gewoonlijk buiten tewerkgesteld worden 24 maanden"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0d91a586090a13282ae8e79e","quote":"een hogere frequentie van periodieke gezondheidsbeoordelingen en/of aanvullende medische handelingen vastleggen voor specifieke situaties"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"Blootstelling aan koude wanneer de temperatuur lager is dan 8"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"Blootstelling aan warmte volgens de actiewaarden bedoeld in artikel V.1-3,"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"Blootstelling aan agentia die vergiftigingen kunnen veroorzaken, zoals bepaald in bijlage VI.1-4 24 maanden"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"X + 3/6/9/12 maanden zoals bepaald in bijlage VI.1-4"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"Blootstelling aan agentia die huidziekten kunnen veroorzaken, zoals bepaald in bijlage VI.1-4 24 maanden"},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"Blootstelling aan agentia die door inademing ziekten kunnen veroorzaken, zoals bepaald in bijlage VI.1-4 24 maanden"},{"id":"e19","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"X+ 6/12 maanden zoals bepaald in bijlage VI.1-4"},{"id":"e20","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"X + 3/6/9 maanden zoals bepaald in bijlage VI.1-4"},{"id":"e21","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"Blootstelling aan andere dan hierboven vermelde chemische agentia, bedoeld in art. VI.1-37 24 maanden"},{"id":"e22","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"Blootstelling vanaf 30 dagen aan infratonen of ultratonen 60 maanden"},{"id":"e23","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0d91a586090a13282ae8e79e","quote":"Functie met verhoogde waakzaamheid 24 maanden. Vragenlijsten en/of andere handelingen te bepalen door de PAAA zoals een visustest, een audiogram, een elektrocardiogram, ... Vragenlijsten en/of andere handelingen te bepalen door de PAAA zoals een visustest, een audiogram, een elektrocardiogram, ... X + 12 maanden"},{"id":"e24","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"Blootstelling aan trillingen overeenkomstig artikel V.3-3 en V.3-4 24 maanden / Vragenlijsten en/of andere handelingen te bepalen door de PAAA X + 12 maanden"},{"id":"e25","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"Werknemers die gewoonlijk buiten tewerkgesteld worden 24 maanden / Vragenlijsten en/of andere handelingen te bepalen door de PAAA X + 12 maanden"},{"id":"e26","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9e961403f7e787b53f217d27","quote":"Kunstmatige optische straling 24 maanden"},{"id":"e27","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9e961403f7e787b53f217d27","quote":"Mikrotrauma door deeltjes metaal of glas, glaswol, dierenhuiden, haarfragmenten 24 maanden"},{"id":"e28","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9e961403f7e787b53f217d27","quote":"1.Manueel hanteren van lasten"},{"id":"e29","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9e961403f7e787b53f217d27","quote":"WN < 45 jaar 36 maanden / / /"},{"id":"e30","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9e961403f7e787b53f217d27","quote":"WN ≥ 45 jaar 24 maanden / Vragenlijsten en/of andere handelingen te bepalen door de PAAA X + 12 maanden"},{"id":"e31","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9e961403f7e787b53f217d27","quote":"Blootstelling aan een belasting van ergonomische aard of die verbonden is aan de zwaarte van het werk of aan monotoon en tempo-gebonden werk"},{"id":"e32","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9e961403f7e787b53f217d27","quote":"te wijten aan de verhoogde blootstelling aan psychosociale risico's op het werk 24 maanden"},{"id":"e33","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"met hormoonontregelende eigenschappen, inclusief asbest]1 12 maanden"},{"id":"e35","sourceId":"wellbeing-at-work-code-2017","passageId":"p-138f255c3229d9e166c74051","quote":"<KB 2023-11-16/13, art. 4, 026; Inwerkingtreding : 14-12-2023>"}],"actor":{"text":"Employer whose workers are under periodic health surveillance; the occupational physician (PAAA).","evidenceIds":["e1"]},"action":{"text":"Periodic health assessments are carried out only by the occupational physician at the frequency set per risk in the annex table, with the minimum additional medical acts listed there.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The occupational physician may set a higher frequency for specific situations (risk groups, changes of post, incidents or accidents, exceeded action values).","evidenceIds":["e12"]}],"quantities":[{"text":"Safety function and heightened-vigilance function: 24 months, with interim additional acts at X + 12 months; for workers aged 50 or more the physician may set 12 months.","evidenceIds":["e3","e4","e5","e23"]},{"text":"Chemical agents that can cause poisoning (annex VI.1-4): 24 months, interim acts at X + 3/6/9/12 months as set in annex VI.1-4; agents that can cause skin diseases (annex VI.1-4): 24 months; agents that can cause diseases by inhalation (annex VI.1-4): 24 months, interim acts at X + 6/12 months as set in annex VI.1-4; other chemical agents (art. VI.1-37): 24 months.","evidenceIds":["e15","e16","e17","e18","e19","e21"]},{"text":"Carcinogenic, mutagenic and reprotoxic agents and endocrine disruptors, including asbestos: 12 months, interim acts at X + 3/6/9 months as set in annex VI.1-4.","evidenceIds":["e6","e33","e20"]},{"text":"Noise: average daily exposure of at least 87 dB(A) or peak 140 dB every 12 months; at least 85 dB(A) or peak 137 dB every 36 months; at least 80 dB(A) or peak 135 dB every 60 months, each with an audiogram; infrasound or ultrasound exposure from 30 days: 60 months.","evidenceIds":["e7","e8","e9","e22"]},{"text":"Vibration (arts. V.3-3 and V.3-4), cold below 8 degrees C, heat above the action values, and workers habitually employed outdoors: 24 months, with interim additional acts at X + 12 months for vibration and outdoor work.","evidenceIds":["e10","e11","e13","e14","e24","e25"]},{"text":"Artificial optical radiation: 24 months; micro-trauma from metal or glass particles, glass wool, animal skins or hair fragments: 24 months; identifiable health risk from increased exposure to psychosocial risks: 24 months.","evidenceIds":["e26","e27","e32"]},{"text":"Manual handling of loads, and ergonomic load or load linked to heavy, monotonous or paced work: workers under 45, 36 months; workers aged 45 or more, 24 months with interim acts at X + 12 months.","evidenceIds":["e28","e29","e30","e31"]}],"limitations":["Research package rq-476c5312c81a4d2bf6bedccd635ec521. Passages cited: p-0d91a586090a13282ae8e79e, p-172152fac90cce88f534aa68, p-9e961403f7e787b53f217d27.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","The record is a selection of rows relevant to construction from the three passages cited. Not recorded: ionising radiation (classes I to III), night and shift work, the remaining rows of passage p-9e961403f7e787b53f217d27 and the rows after it (for example biological agents), and the interim-act content and frequencies for the cold and heat rows (their quotes stop before a replacement character). Per the Justel notes at the end of the annex (p-138f255c3229d9e166c74051 and the following passage, read in the second-opinion review), annex I.4-5 was inserted by the royal decree of 14 May 2019 (in force 21 June 2019) and the bracketed rows on carcinogenic, mutagenic and reprotoxic agents were changed by the royal decree of 16 November 2023 (in force 14 December 2023); these notes are annotations, not rule text. For the cold and heat rows the quotes stop before a replacement character, so the \"24 maanden\" of those two rows is read from the passage but not inside the quote. Existing proposition lk-000ce0a7-da59-44f1-bef6-44afa214abb7 covers arts. I.4-32 and I.4-33 (highest frequency for several risks); this one adds the annex values. Flie should let the company enter each worker's next due date from the physician's schedule rather than compute it.","LR5 improvement 2026-12-12: after two blind Opus initial reviews (run-lr5-opus-w4-57b4-a and -b), corrected the limitation that said the chemical-agent rows were outside the passages read (they are in p-172152fac90cce88f534aa68), added the chemical-agent, infrasound, optical-radiation, micro-trauma, psychosocial, manual-handling and ergonomic-load rows (with the age 45 split) and the interim X + 12 months acts for safety and vigilance functions, vibration and outdoor work, named endocrine disruptors in the title, and stated that the record is a selection.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-12-14","evidenceIds":["e35"],"note":"Start of the current row on carcinogenic, mutagenic and reprotoxic agents in annex I.4-5, the latest part of the wording in this record. The rest of the annex has applied since 21 June 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0b854c15-4ac4-4ebc-976f-31588df5be0b

- inputSha256: `40376e82ce4426cdf724292c806048c5607fb69337a7842a864019302b639bd0`
- dependencyDigests: `{}`
- passages: flemish-architect-exemption-decree-2003-05-23/p-b9187d9a8f45d342ee9151c8 (context), flemish-architect-exemption-decree-2003-05-23/p-f048d38230661e950fb4317b (cited), flemish-architect-exemption-decree-2003-05-23/p-20189abb0d64b824fc009c78 (cited), flemish-architect-exemption-decree-2003-05-23/p-c75b3720bc55f90e756b7e99 (context), flemish-architect-exemption-decree-2003-05-23/p-989edd536f53c40fc67599d4 (cited), flemish-architect-exemption-decree-2003-05-23/p-4759d5c5de3c9c595d81c420 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b854c15-4ac4-4ebc-976f-31588df5be0b","kind":"exception","title":"Flemish government decree of 23 May 2003, art. 1/1: no architect is compulsory for interior conversion works and works on the outer surfaces of a permitted building (cladding, window and door openings, roof windows and solar panels, dormers over at most a quarter of the roof, and similar) that neither involve solving a construction problem nor change the building's stability; for small buildings (garden shed, storage, garage, carport, greenhouse, veranda, covered terrace, technical cabin) of at most 40 m², eaves 3 m and ridge 4.50 m; for movable prefabricated or modular constructions of at most 50 m² and 3.5 m; for partition walls and fences, paving, drives and small outdoor pools; and for demolishing detached buildings","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"flemish-architect-exemption-decree-2003-05-23","passageId":"p-f048d38230661e950fb4317b","versionId":"1428823","versionStart":"2021-07-17","quote":"De medewerking van een architect is niet verplicht voor de hiernavolgende handelingen:"},{"id":"e2","sourceId":"flemish-architect-exemption-decree-2003-05-23","passageId":"p-f048d38230661e950fb4317b","versionId":"1428823","versionStart":"2021-07-17","quote":"1° de verbouwings- en inrichtingswerkzaamheden binnen een gebouw of de werkzaamheden voor de geschiktmaking van lokalen voorzover ze noch de oplossing van een constructieprobleem met zich meebrengen, noch de stabiliteit van het gebouw wijzigen;"},{"id":"e3","sourceId":"flemish-architect-exemption-decree-2003-05-23","passageId":"p-f048d38230661e950fb4317b","versionId":"1428823","versionStart":"2021-07-17","quote":"2° de handelingen aan de buitenvlakken van een vergund gebouw, zoals:"},{"id":"e4","sourceId":"flemish-architect-exemption-decree-2003-05-23","passageId":"p-f048d38230661e950fb4317b","versionId":"1428823","versionStart":"2021-07-17","quote":"a) het aanbrengen van een gevelsteen, een bepleistering of een andere gevelbekleding, zonder dat een wijziging van de fundering noodzakelijk is;"},{"id":"e5","sourceId":"flemish-architect-exemption-decree-2003-05-23","passageId":"p-f048d38230661e950fb4317b","versionId":"1428823","versionStart":"2021-07-17","quote":"b) het aanbrengen, wijzigen en dichtmaken van raam- en deuropeningen;"},{"id":"e6","sourceId":"flemish-architect-exemption-decree-2003-05-23","passageId":"p-f048d38230661e950fb4317b","versionId":"1428823","versionStart":"2021-07-17","quote":"c) het aanbrengen van dakvlakvensters en/of fotovoltaïsche zonnepanelen en/of zonneboilers in het dakvlak of op een plat dak;"},{"id":"e7","sourceId":"flemish-architect-exemption-decree-2003-05-23","passageId":"p-f048d38230661e950fb4317b","versionId":"1428823","versionStart":"2021-07-17","quote":"d) het aanbrengen van dakuitbouwen over maximaal één vierde van de dakoppervlakte;"},{"id":"e8","sourceId":"flemish-architect-exemption-decree-2003-05-23","passageId":"p-f048d38230661e950fb4317b","versionId":"1428823","versionStart":"2021-07-17","quote":"voorzover ze noch de oplossing van een constructieprobleem met zich meebrengen, noch de stabiliteit van het gebouw wijzigen;"},{"id":"e9","sourceId":"flemish-architect-exemption-decree-2003-05-23","passageId":"p-f048d38230661e950fb4317b","versionId":"1428823","versionStart":"2021-07-17","quote":"b) een tuinhuisje, een bergplaats, een garage of een carport;"},{"id":"e10","sourceId":"flemish-architect-exemption-decree-2003-05-23","passageId":"p-f048d38230661e950fb4317b","versionId":"1428823","versionStart":"2021-07-17","quote":"d) een veranda of een soortgelijke constructie die bestaat uit minstens 75 % glas of doorzichtig materiaal of een overdekt terras;"},{"id":"e11","sourceId":"flemish-architect-exemption-decree-2003-05-23","passageId":"p-f048d38230661e950fb4317b","versionId":"1428823","versionStart":"2021-07-17","quote":"met een maximumoppervlakte van 40 vierkante meter per gebouw of constructie, een kroonlijsthoogte die beperkt is tot 3 meter en een nokhoogte tot 4,50 meter. Als aan een bestaand gebouw wordt aangebouwd, dan mogen de bouwwerken noch de oplossing van een constructieprobleem met zich meebrengen, noch de stabiliteit van de aanpalende gebouwen wijzigen;"},{"id":"e12","sourceId":"flemish-architect-exemption-decree-2003-05-23","passageId":"p-f048d38230661e950fb4317b","versionId":"1428823","versionStart":"2021-07-17","quote":"3° /1 het plaatsen van een niet-gestapelde, verplaatsbare voorgemonteerde of modulaire constructie, met een maximale oppervlakte van 50 vierkante meter en een maximale hoogte van 3,5 meter. Als aan een bestaand gebouw wordt aangebouwd, dan mogen de bouwwerken noch de oplossing van een constructieprobleem met zich meebrengen, noch de stabiliteit van de aanpalende gebouwen wijzigen;"},{"id":"e13","sourceId":"flemish-architect-exemption-decree-2003-05-23","passageId":"p-20189abb0d64b824fc009c78","versionId":"1428823","versionStart":"2021-07-17","quote":"b) het aanleggen of wijzigen van verhardingen, wegen, opritten of parkeerplaatsen;"},{"id":"e14","sourceId":"flemish-architect-exemption-decree-2003-05-23","passageId":"p-20189abb0d64b824fc009c78","versionId":"1428823","versionStart":"2021-07-17","quote":"f) het aanleggen of wijzigen van een zwembad met een totale oppervlakte van maximum 150 vierkante meter in de open lucht, op minstens twee meter afstand van de perceelsgrenzen en gebouwen;"},{"id":"e15","sourceId":"flemish-architect-exemption-decree-2003-05-23","passageId":"p-20189abb0d64b824fc009c78","versionId":"1428823","versionStart":"2021-07-17","quote":"5° het plaatsen van een scheidingsmuur of een afsluiting;"},{"id":"e16","sourceId":"flemish-architect-exemption-decree-2003-05-23","passageId":"p-20189abb0d64b824fc009c78","versionId":"1428823","versionStart":"2021-07-17","quote":"11° het slopen of verwijderen van vrijstaande gebouwen en constructies;"},{"id":"e17","sourceId":"flemish-architect-exemption-decree-2003-05-23","passageId":"p-20189abb0d64b824fc009c78","versionId":"1428823","versionStart":"2021-07-17","quote":"12° het slopen of verwijderen van zaken die vallen onder de overige bepalingen van dit artikel."},{"id":"e18","sourceId":"flemish-architect-exemption-decree-2003-05-23","passageId":"p-989edd536f53c40fc67599d4","versionId":"1139626","versionStart":"2009-09-01","quote":"Voor de toepassing van dit besluit dient onder handelingen te worden verstaan, de handelingen zoals gedefinieerd in artikel 1.1.2, 7°, van de Vlaamse Codex Ruimtelijke Ordening."},{"id":"e19","sourceId":"flemish-architect-exemption-decree-2003-05-23","passageId":"p-f048d38230661e950fb4317b","versionId":"1428823","versionStart":"2021-07-17","quote":"c) een serre;"},{"id":"e20","sourceId":"flemish-architect-exemption-decree-2003-05-23","passageId":"p-f048d38230661e950fb4317b","versionId":"1428823","versionStart":"2021-07-17","quote":"e) een technische cabine."}],"actor":{"text":"Whoever has the listed acts carried out (the principal); the decree is a Flemish government decree. The link to the architect duty of art. 4 of the Architect Act of 20 February 1939 is made in lk-6d292207-ef99-486d-8fdc-0b5d02c312dc, not in the quoted article.","evidenceIds":["e1"]},"action":{"text":"For the listed acts the cooperation of an architect is not compulsory.","evidenceIds":["e1","e18"]},"conditions":[{"text":"Interior conversion and fitting-out works within a building, or making premises suitable, only so far as they neither involve solving a construction problem nor change the building's stability.","evidenceIds":["e2"]},{"text":"Acts on the outer surfaces of a permitted building, such as façade brick, render or other cladding without a change to the foundations; making, changing or closing window and door openings; roof windows, photovoltaic panels or solar water heaters in the roof plane or on a flat roof; dormers over at most one fourth of the roof area; all only so far as they neither involve solving a construction problem nor change the building's stability.","evidenceIds":["e3","e4","e5","e6","e7","e8"]},{"text":"Small buildings or constructions (among others a garden shed, storage, garage or carport, greenhouse, a veranda or similar construction of at least 75% glass or transparent material or a covered terrace, a technical cabin) with a maximum area of 40 m² per building or construction, eaves height limited to 3 m and ridge height to 4.50 m; when built against an existing building, the works may neither involve solving a construction problem nor change the stability of the adjoining buildings.","evidenceIds":["e9","e10","e11","e19","e20"]},{"text":"Placing a non-stacked, movable prefabricated or modular construction of at most 50 m² and at most 3.5 m high, under the same condition when built against an existing building.","evidenceIds":["e12"]},{"text":"Laying or changing paving, roads, driveways or parking places; an open-air swimming pool of at most 150 m² at least two metres from plot boundaries and buildings; placing a partition wall or a fence.","evidenceIds":["e13","e14","e15"]},{"text":"Demolishing or removing detached buildings and constructions, and demolishing or removing the things covered by the other points of the article.","evidenceIds":["e16","e17"]}],"quantities":[{"text":"Thresholds as quoted: 40 m² per building or construction, eaves 3 m, ridge 4.50 m; modular construction 50 m² and 3.5 m; dormers over at most one fourth of the roof area; verandas of at least 75% glass or transparent material; open-air pool at most 150 m² and at least two metres from boundaries and buildings.","evidenceIds":["e7","e10","e11","e12","e14"]}],"limitations":["Research follow-up of 9 December 2026 for lk-6d292207-ef99-486d-8fdc-0b5d02c312dc (Architect Act art. 4). Passages read: art. 1/1 (p-f048d38230661e950fb4317b, p-20189abb0d64b824fc009c78), art. 1 (p-989edd536f53c40fc67599d4); arts. 2 to 7 read as context.","Source: Codex Vlaanderen consolidated text of the Flemish government decree of 23 May 2003 (Gazette of 16 July 2003, in force 1 September 2003); art. 1/1 in the version in force from 17 July 2021. Later amendments and the text in force on 9 December 2026 were not verified beyond the archived Codex version. Art. 1 still refers to art. 1.1.2, 7°, of the Flemish Spatial Planning Code; how that definition maps to the current omgevingsvergunning was not verified.","The decree only lifts the architect duty; it does not say whether a permit is needed. Whether a given work needs an omgevingsvergunning follows other Flemish rules (not read here). Art. 1/1 also lists further items (animal shelters, antennas, drainage, tanks, garden ponds, silos, manure pits, beehives and others) not repeated in the claims.","Terms such as 'constructieprobleem' and 'stabiliteit' are not defined in the decree; whether a given job meets them is a professional assessment, typically by an architect or engineer.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which ground) as office data; no rule, block or warning is built on this proposition.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-07-17","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e19","e20"],"note":"Start of the archived Codex Vlaanderen version of Art. 1/1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c1df48ca-80fa-46c9-be58-5094d1a54bfd

- inputSha256: `e0845366f21260f0425ed5121cf39e203de43b5b9cbd58a4372ed6c6f2113e56`
- dependencyDigests: `{}`
- passages: flemish-architect-exemption-decree-2003-05-23/p-989edd536f53c40fc67599d4 (context), flemish-architect-exemption-decree-2003-05-23/p-4759d5c5de3c9c595d81c420 (cited), flemish-architect-exemption-decree-2003-05-23/p-8dde0d7dcf9d689ff15a5b86 (cited), flemish-architect-exemption-decree-2003-05-23/p-b9187d9a8f45d342ee9151c8 (cited), flemish-architect-exemption-decree-2003-05-23/p-f048d38230661e950fb4317b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c1df48ca-80fa-46c9-be58-5094d1a54bfd","kind":"exception","title":"Flemish government decree of 23 May 2003, arts. 2 to 4: no architect is compulsory for acts that only a municipal planning regulation makes subject to a permit, for listed technical works that are not buildings (paving, roads, bridges, pipelines, masts, sewers, water and waste works and other technical installations, and their demolition), and for listed other acts (deforestation, felling, significant relief changes, use of land for storage or parking, a listed change of main function or of the number of dwellings without a construction problem or stability change, advertising, recreation grounds that are not buildings)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"flemish-architect-exemption-decree-2003-05-23","passageId":"p-4759d5c5de3c9c595d81c420","versionId":"1139628","versionStart":"2009-09-01","quote":"De medewerking van een architect is niet verplicht voor de handelingen waarvoor de gemeentelijke stedenbouwkundige verordening een vergunning voorschrijft terwijl de decreten en besluiten met betrekking tot de ruimtelijke ordening een dergelijke vergunning niet vereisen."},{"id":"e2","sourceId":"flemish-architect-exemption-decree-2003-05-23","passageId":"p-8dde0d7dcf9d689ff15a5b86","versionId":"1139629","versionStart":"2009-09-01","quote":"De medewerking van een architect is niet verplicht voor de hiernavolgende handelingen, in casu de opgesomde technische werken met hun aanhorigheden, voor zover het geen gebouwen betreft:"},{"id":"e3","sourceId":"flemish-architect-exemption-decree-2003-05-23","passageId":"p-8dde0d7dcf9d689ff15a5b86","versionId":"1139629","versionStart":"2009-09-01","quote":"1° het aanleggen of wijzigen van verhardingen, wegen, parkeerplaatsen, pleinen;"},{"id":"e4","sourceId":"flemish-architect-exemption-decree-2003-05-23","passageId":"p-8dde0d7dcf9d689ff15a5b86","versionId":"1139629","versionStart":"2009-09-01","quote":"10° het aanleggen of wijzigen van collectoren, riolen en rioolwaterzuiveringsinstallaties;"},{"id":"e5","sourceId":"flemish-architect-exemption-decree-2003-05-23","passageId":"p-8dde0d7dcf9d689ff15a5b86","versionId":"1139629","versionStart":"2009-09-01","quote":"14° het slopen of verwijderen van zaken die vallen onder de overige bepalingen van dit artikel."},{"id":"e6","sourceId":"flemish-architect-exemption-decree-2003-05-23","passageId":"p-b9187d9a8f45d342ee9151c8","versionId":"1139630","versionStart":"2009-09-01","quote":"De medewerking van een architect is niet verplicht voor de volgende handelingen:"},{"id":"e7","sourceId":"flemish-architect-exemption-decree-2003-05-23","passageId":"p-b9187d9a8f45d342ee9151c8","versionId":"1139630","versionStart":"2009-09-01","quote":"3° het reliëf van de bodem aanmerkelijk wijzigen;"},{"id":"e8","sourceId":"flemish-architect-exemption-decree-2003-05-23","passageId":"p-b9187d9a8f45d342ee9151c8","versionId":"1139630","versionStart":"2009-09-01","quote":"a) het opslaan van gebruikte of afgedankte voertuigen, van allerhande materialen, materieel of afval;"},{"id":"e9","sourceId":"flemish-architect-exemption-decree-2003-05-23","passageId":"p-b9187d9a8f45d342ee9151c8","versionId":"1139630","versionStart":"2009-09-01","quote":"5° het geheel of gedeeltelijk wijzigen van de hoofdfunctie van een onroerend bebouwd goed met het oog op een nieuwe functie, voorzover deze functiewijziging voorkomt op een door de Vlaamse regering op te stellen lijst van de vergunningsplichtige functiewijzigingen, en voorzover deze functiewijziging noch de oplossing van een constructieprobleem met zich meebrengt, noch de stabiliteit van het gebouw wijzigt;"},{"id":"e10","sourceId":"flemish-architect-exemption-decree-2003-05-23","passageId":"p-b9187d9a8f45d342ee9151c8","versionId":"1139630","versionStart":"2009-09-01","quote":"6° in een gebouw het aantal woongelegenheden wijzigen die bestemd zijn voor de huisvesting van een gezin of een alleenstaande,"},{"id":"e11","sourceId":"flemish-architect-exemption-decree-2003-05-23","passageId":"p-b9187d9a8f45d342ee9151c8","versionId":"1139630","versionStart":"2009-09-01","quote":"voorzover deze wijziging noch de oplossing van een constructieprobleem met zich meebrengt, noch de stabiliteit van het gebouw wijzigt;"},{"id":"e12","sourceId":"flemish-architect-exemption-decree-2003-05-23","passageId":"p-b9187d9a8f45d342ee9151c8","versionId":"1139630","versionStart":"2009-09-01","quote":"7° publiciteitsinrichtingen of uithangborden plaatsen of wijzigen;"},{"id":"e13","sourceId":"flemish-architect-exemption-decree-2003-05-23","passageId":"p-b9187d9a8f45d342ee9151c8","versionId":"1139630","versionStart":"2009-09-01","quote":"8° recreatieve terreinen aanleggen of wijzigen, waaronder een golfterrein, een voetbalterrein, een tennisveld, voorzover het geen gebouwen betreft."}],"actor":{"text":"The building owner (principal) who would otherwise have to call on an architect; the exemption is set by the Flemish government.","evidenceIds":["e1","e2","e6"]},"action":{"text":"For the listed acts the cooperation of an architect is not compulsory.","evidenceIds":["e1","e2","e6"]},"conditions":[{"text":"Acts for which a municipal planning regulation requires a permit while the regional planning decrees and orders do not.","evidenceIds":["e1"]},{"text":"Listed technical works with their appurtenances, only so far as they are not buildings: among others laying or changing paving, roads, parking places and squares; sewers and sewage treatment; and demolishing or removing those works.","evidenceIds":["e2","e3","e4","e5"]},{"text":"Significantly changing the soil relief; habitually using land for storing used vehicles, materials, equipment or waste.","evidenceIds":["e7","e8"]},{"text":"Changing the main function of a built property, only where the change is on the Flemish government's list of permit-requiring function changes and neither involves solving a construction problem nor changes the building's stability.","evidenceIds":["e9"]},{"text":"Changing the number of dwellings in a building, only where the change neither involves solving a construction problem nor changes the building's stability.","evidenceIds":["e10","e11"]},{"text":"Placing or changing advertising installations or signs; laying out or changing recreation grounds so far as they are not buildings.","evidenceIds":["e12","e13"]}],"limitations":["Research follow-up of 9 December 2026 for lk-6d292207-ef99-486d-8fdc-0b5d02c312dc. Passages read: arts. 2 (p-4759d5c5de3c9c595d81c420), 3 (p-8dde0d7dcf9d689ff15a5b86) and 4 (p-b9187d9a8f45d342ee9151c8), in the versions in force from 1 September 2009; art. 1/1 is covered by lk-0b854c15-4ac4-4ebc-976f-31588df5be0b.","Source: Codex Vlaanderen consolidated text of the Flemish government decree of 23 May 2003. Art. 5 (not reproduced in the Codex) is noted as repealing the royal decree of 16 December 1971 setting the works exempt from the architect's involvement, from the building permit or from the delegated official's assenting opinion; this decree thus takes the place of that royal decree in the Flemish Region. The regional competence and the status of the 1971 decree in the other regions were not verified. Force on 9 December 2026 not verified beyond the archived version.","Arts. 3 and 4 list more items than the claims repeat (bridges, tunnels, transport, energy installations and pipelines, masts, water and coastal works, waste works, deforestation and tree felling, caravans, mobile advertising). 9 December 2026 follow-up: the Flemish government decree of 14 April 2000 setting the permit-requiring function changes (flemish-permit-function-changes-decree-2000-04-14) is archived and read in lk-e2c025ea-0afa-4b08-9f0f-b532009be713: art. 2 requires an environmental permit for urban planning acts for a change between ten listed main functions, with exceptions and an exemption for complementary functions of at most 100 square metres in a dwelling building; art. 4, 5°, names no instrument, so taking that decree as the list it refers to is a reading. The repeal of the royal decree of 16 December 1971 is in lk-8ed02982-9ce2-4a39-8fc7-c392d497b816.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which ground) as office data; no rule, block or warning is built on this proposition.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-09-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13"],"note":"Start of the archived Codex Vlaanderen version of Art. 2, Art. 3, Art. 4, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-07072692-523a-4e06-b749-a34be7e14a85

- inputSha256: `a64cf84dbe1cb29298e180c67a1b454cf10a0db94301ec107ad7a6808c7ac366`
- dependencyDigests: `{}`
- passages: flemish-central-heating-maintenance-decree-2006-12-08/p-e2e0fec7625ad7abbc5b792d (context), flemish-central-heating-maintenance-decree-2006-12-08/p-00526488d4926a907a319a47 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-dff0a7c7fb70f6ad900e563d (context), flemish-central-heating-maintenance-decree-2006-12-08/p-4349d07046d77e070535bf8a (context), flemish-central-heating-maintenance-decree-2006-12-08/p-d9bec3a37834d84cdc3003e3 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-b0690b4b4186fac732ddacc4 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-69aadf019756ac9b460fd406 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-07072692-523a-4e06-b749-a34be7e14a85","kind":"definition","title":"Central heating appliances decree (8 December 2006), art. 1 and art. 2, 6° and 9° (art. 2 in the version in force from 11 December 2026, same wording from 1 July 2024): the decree applies to central heating appliances used mainly to heat buildings and optionally to make domestic hot water; a central heating appliance is one with a central boiler (and optionally a separate burner) whose heat is distributed through a ducted system to several separate rooms","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-00526488d4926a907a319a47","versionStart":"2014-10-04","quote":"ART. 1. (vanaf 2014-10-04)"},{"id":"e2","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-00526488d4926a907a319a47","versionStart":"2014-10-04","quote":"De bepalingen van dit besluit zijn van toepassing op de centrale stooktoestellen die in hoofdzaak gebruikt worden voor het verwarmen van gebouwen en optioneel voor het aanmaken van warm verbruikswater."},{"id":"e3","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-d9bec3a37834d84cdc3003e3","versionStart":"2026-12-11","quote":"6° stooktoestel : technisch toestel waarin vaste, vloeibare of gasvormige brandstof verbrand wordt om de gegenereerde warmte te gebruiken voor ruimteverwarming en optioneel voor de aanmaak van warm verbruikswater;"},{"id":"e4","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-d9bec3a37834d84cdc3003e3","versionStart":"2026-12-11","quote":"9° centraal stooktoestel : een stooktoestel met een centrale stookketel, en, optioneel, een aparte brander, waarbij de gegenereerde warmte via een geleid en gekanaliseerd transportsysteem gedistribueerd wordt naar meerdere, afzonderlijke ruimten waar deze warmte aangewend wordt om het binnenklimaat van de betreffende ruimte te conditioneren en, optioneel, naar een voorziening voor de productie van warm verbruikswater;"},{"id":"e5","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-69aadf019756ac9b460fd406","versionStart":"2026-12-11","quote":"40° gebouw : een overdekte constructie met muren waarvoor energie gebruikt wordt om het binnenklimaat te regelen;"},{"id":"e6","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-69aadf019756ac9b460fd406","versionStart":"2026-12-11","quote":"41° nominaal vermogen : het maximale verwarmingsvermogen, uitgedrukt in kW, dat door de fabrikant voor continu gebruik is aangegeven en gegarandeerd, waarbij het door hem aangegeven nuttig rendement wordt gehaald."},{"id":"e7","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-d9bec3a37834d84cdc3003e3","versionStart":"2026-12-11","quote":"ART. 2. (vanaf 2026-12-11)"}],"actor":{"text":"The decree's provisions apply to central heating appliances (owners, users, and the persons who inspect and maintain them).","evidenceIds":["e1","e2"]},"action":{"text":"Defines a heating appliance as a technical appliance burning solid, liquid or gaseous fuel for space heating and optionally domestic hot water, and a central heating appliance as one with a central boiler, optionally a separate burner, distributing heat through a ducted transport system to several separate rooms and optionally to a hot-water facility.","evidenceIds":["e3","e4"]},"conditions":[{"text":"The appliance is mainly used to heat buildings; a building is a covered construction with walls in which energy is used to regulate the indoor climate.","evidenceIds":["e2","e5"]},{"text":"Capacity thresholds elsewhere in the decree use the nominal output: the maximum heating output in kW stated and guaranteed by the manufacturer for continuous use.","evidenceIds":["e6"]}],"timing":[{"text":"Art. 1 in this wording since 4 October 2014; art. 2 is quoted in the version in force from 11 December 2026, whose definitions cited here have the same wording as the version from 1 July 2024 to 10 December 2026.","evidenceIds":["e1","e7"]}],"limitations":["Source: Flemish Government decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water (Belgian Official Gazette 27 April 2007, numac 2007035507) as archived from Codex Vlaanderen open data on 9 December 2026 (SHA-256 33a9bae6…7b8ab3), plain text without version IDs. Codex dates the cited article versions as follows: art. 1 from 4 October 2014; art. 2 from 11 December 2026 (the version quoted). The authentic Gazette texts of the decree and its amending acts, and any later amendment or correction, were not verified.","Whether a given installation is 'central' (heat distributed to several separate rooms) or a local appliance outside the decree, and whether heat pumps, district heating substations or appliances used mainly for process heat fall outside it, is not decided here; the definition is limited to appliances that burn fuel.","Version: the evidence quotes art. 2 in the version in force from 11 December 2026 (passages p-d9bec3a37834d84cdc3003e3, p-69aadf019756ac9b460fd406). The earlier version, from 1 July 2024 to 10 December 2026, differs only in 5° (the supervisor; see lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13); definitions 6°, 9°, 40° and 41° keep the same wording in both, so the reading is the same before and after 11 December 2026.","LR5 improvement 2026-12-11: art. 2 evidence (e3 to e7) re-anchored from the version that ended on 10 December 2026 to the version in force from 11 December 2026; the two versions differ only in 5° (compared line by line), so no claim changed.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, appliance, building or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e3","e4","e5","e6","e7"],"note":"Start of the archived Codex Vlaanderen version of Art. 2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0

- inputSha256: `32d84d64e6f6a01a34f63b368081c6886bce719ff44ceb602056c12a112967b3`
- dependencyDigests: `{"lk-2183b719-5e3f-4007-911a-286df4e5f530": "0e1caf76a62ba97006758c5308f2f9c87425b417967808c963c464d629cd398a"}`
- passages: flemish-central-heating-maintenance-decree-2006-12-08/p-1768a981f56d7b4162ca6d6d (context), flemish-central-heating-maintenance-decree-2006-12-08/p-ac4d97d15bd035a72b5d970f (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-0fecdf90e5ea11102de39a6b (context), flemish-central-heating-maintenance-decree-2006-12-08/p-24437e1e456317a01ab919d1 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-0f5ca7d2af33a96900233515 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-4349d07046d77e070535bf8a (context), flemish-central-heating-maintenance-decree-2006-12-08/p-216254c2b17d185f574fd3a6 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-910ae0620e37d8bb5f03dc27 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-e7c3b8ad68492e012d6b0283 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-ad58c1b1539a112debaa0b2f (context), flemish-central-heating-maintenance-decree-2006-12-08/p-cd6a71735b1c71e642d60cd3 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-9e4b80101451184c3d1708af (context), flemish-central-heating-maintenance-decree-2006-12-08/p-613e820b61420953290a7c64 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-fa551b41682a182ef68991cc (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-a3d94733eea2e54e9ea2cb23 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-b0690b4b4186fac732ddacc4 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-69aadf019756ac9b460fd406 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0","kind":"obligation","title":"Central heating appliances decree, art. 13, § 5 and art. 15, § 6: whoever maintains a gas or liquid-fuel central heating appliance holds a recognition as gas or liquid-fuel technician, and whoever draws up and hands over an inspection report, cleaning or combustion certificate for such an appliance must hold the recognition at the moment of issue; by exception, a chimney sweep, who needs only competence and no recognition under this decree, may clean and check the flue and draw up the cleaning certificate for that part","jurisdiction":"BE-VLG","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ac4d97d15bd035a72b5d970f","versionStart":"2019-10-01","quote":"§ 5. De persoon die belast is met het uitvoeren van het onderhoud van een centraal stooktoestel beschikt over een erkenning als :"},{"id":"e2","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ac4d97d15bd035a72b5d970f","versionStart":"2019-10-01","quote":"1° technicus gasvormige brandstof als het centrale stooktoestel gevoed wordt met gasvormige brandstof;"},{"id":"e3","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ac4d97d15bd035a72b5d970f","versionStart":"2019-10-01","quote":"2° technicus vloeibare brandstof als het centrale stooktoestel gevoed wordt met vloeibare brandstof."},{"id":"e4","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-0f5ca7d2af33a96900233515","versionStart":"2024-07-01","quote":"§6. De persoon die het keuringsrapport, reinigings- of verbrandingsattest opstelt en overhandigt aan de eigenaar of gebruiker van een centraal stooktoestel op gasvormige of vloeibare brandstof, moet op het moment van de uitreikingen daarvan over een erkenning als vermeld in hoofdstuk IV beschikken."},{"id":"e5","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-910ae0620e37d8bb5f03dc27","versionStart":"2019-10-01","quote":"ART. 13. (vanaf 2019-10-01)"},{"id":"e6","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-cd6a71735b1c71e642d60cd3","versionStart":"2024-07-01","quote":"ART. 15. (vanaf 2024-07-01)"},{"id":"e7","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ac4d97d15bd035a72b5d970f","versionStart":"2019-10-01","quote":"Een schoorsteenveger mag het rookgasafvoerkanaal alleen reinigen en controleren."},{"id":"e8","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-0f5ca7d2af33a96900233515","versionStart":"2024-07-01","quote":"Een schoorsteenveger mag alleen een reinigingsattest opstellen voor het gedeelte reinigen en controleren van het rookgasafvoerkanaal."},{"id":"e9","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"Het reinigen en het controleren van het rookgasafvoerkanaal mag steeds door een schoorsteenveger uitgevoerd worden;"},{"id":"e10","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-69aadf019756ac9b460fd406","versionStart":"2026-12-11","quote":"37° schoorsteenveger : persoon, die vakbekwaam is in het reinigen en controleren van het rookgasafvoerkanaal van een stooktoestel;"}],"actor":{"text":"The person maintaining a central heating appliance, and the person who draws up and hands over an inspection report, cleaning certificate or combustion certificate for a gas- or liquid-fuel appliance.","evidenceIds":["e1","e4"]},"action":{"text":"Holds a recognition as gas technician (gas appliances) or liquid-fuel technician (liquid-fuel appliances); for certificates and reports the recognition must be held at the moment they are issued.","evidenceIds":["e2","e3","e4"]},"exceptions":[{"text":"A chimney sweep (a person competent in cleaning and checking the flue of a heating appliance, art. 2, 37°) may clean and check the flue, and may draw up a cleaning certificate for that part only; this decree requires no technician recognition of a chimney sweep. Art. 8, 4° allows the flue cleaning and check always to be done by a chimney sweep. See lk-2183b719-5e3f-4007-911a-286df4e5f530.","evidenceIds":["e7","e8","e9","e10"]}],"timing":[{"text":"At the time of the maintenance and at the moment the report or certificate is issued. Art. 13 since 1 October 2019, art. 15 since 1 July 2024 (art. 8 since 5 September 2016; art. 2 quoted in the version from 11 December 2026).","evidenceIds":["e4","e5","e6"]}],"limitations":["Source: Flemish Government decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water (Belgian Official Gazette 27 April 2007, numac 2007035507) as archived from Codex Vlaanderen open data on 9 December 2026 (SHA-256 33a9bae6…7b8ab3), plain text without version IDs. Codex dates the cited article versions as follows: art. 13 from 1 October 2019; art. 15 from 1 July 2024; art. 8 from 5 September 2016; art. 2 from 11 December 2026 (definition 37° has the same wording in the version from 1 July 2024 to 10 December 2026). The authentic Gazette texts of the decree and its amending acts, and any later amendment or correction, were not verified.","Art. 15, § 6 refers to 'een erkenning als vermeld in hoofdstuk IV', but chapter IV is headed as the obligations of the inspecting and maintaining person and the recognitions themselves are in VLAREL; the reference was not resolved.","The recognition is personal to the technician; whether an employer company needs its own registration or recognition is not stated in this decree. A company tool may record a technician's recognition number and expiry as entered by the company, but must not claim the recognition is valid. Recognition of technicians (categories, levels GI and GII, conditions, training, validity and withdrawal) is governed by VLAREL (decree of 19 November 2010), which this proposition does not read; arts. 16 to 30 of this decree (the former recognition chapters V and VI) appear only as '...' in the archived text.","LR5 improvement 2026-12-11: the chimney-sweep exception added from the same paragraphs (art. 13, § 5, second paragraph, e7; art. 15, § 6, second paragraph, e8; art. 8, 4°, e9; definition art. 2, 37°, e10); the title no longer reads as if a sweep's flue cleaning certificate needs the technician recognition. Raised by both reviews.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, appliance, building or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","Independent correction 2026-12-11 (GPT-6.2): revised research only; independent final-digest review required.","Negative scenario: where required flue cleaning was performed by another person and certificate has not been presented, recognition alone does not permit maintenance to start. Do not duplicate the linked claim or impose it where flue cleaning is not required."],"relationships":[{"type":"DEPENDS_ON","target":"lk-2183b719-5e3f-4007-911a-286df4e5f530","evidenceIds":["e7","e9"],"note":"Where flue cleaning and checking is required and not personally performed by technician, the existing proposition owns the prerequisite of presenting the cleaning certificate before maintenance starts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e10"],"note":"Start of the archived Codex Vlaanderen version of Art. 2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06

- inputSha256: `a3beb879045653f0e3fc2c49cd4f069d945323b142d460724890fadc785ae41e`
- dependencyDigests: `{}`
- passages: flemish-central-heating-maintenance-decree-2006-12-08/p-cd6a71735b1c71e642d60cd3 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-9e4b80101451184c3d1708af (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-d5a022ca93d454d31e0ef82d (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-5acedb64a5058babe22b88ee (context), flemish-central-heating-maintenance-decree-2006-12-08/p-4db5ba1e0c0dba5fe9fc1e62 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-24437e1e456317a01ab919d1 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-0f5ca7d2af33a96900233515 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-ad58c1b1539a112debaa0b2f (context), flemish-central-heating-maintenance-decree-2006-12-08/p-5b1ebba03d7c0f35c00e493f (context), flemish-central-heating-maintenance-decree-2006-12-08/p-7f5340122ad94406b7018ebc (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-ef8d1be09c7566dd253abf29 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-b0690b4b4186fac732ddacc4 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-69aadf019756ac9b460fd406 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06","kind":"obligation","title":"Central heating appliances decree, art. 15, §§ 1, 2 and 5: the inspecting technician hands the owner a properly completed inspection report and combustion certificate; the person who did a partial or full maintenance hands the user the properly completed cleaning and/or combustion certificate; each keeps a duplicate available to the supervisor for at least one year; a report or certificate is valid only if properly completed with at least the data of the annex III model in legible characters","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-9e4b80101451184c3d1708af","versionStart":"2024-07-01","quote":"§1. De persoon die de keuring van een nieuw centraal stooktoestel, bedoeld in artikel 7, uitvoert, overhandigt aan de eigenaar een behoorlijk ingevuld keuringsrapport en een verbrandingsattest. Een duplicaat ervan houdt hij gedurende minstens één jaar ter beschikking van de toezichthouder."},{"id":"e2","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-d5a022ca93d454d31e0ef82d","versionStart":"2024-07-01","quote":"§2. De persoon die de gedeeltelijke of de volledige onderhoudsbeurt van artikel 8, 4°, heeft uitgevoerd overhandigt aan de gebruiker van het centrale stooktoestel het behoorlijk ingevulde reinigingsattest en/of het behoorlijk ingevulde verbrandingsattest. Een duplicaat ervan houdt hij gedurende minstens één jaar ter beschikking van de toezichthouder."},{"id":"e3","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-24437e1e456317a01ab919d1","versionStart":"2024-07-01","quote":"§5. Een behoorlijk ingevuld reinigingsattest, verbrandingsattest of keuringsrapport bevat minstens de gegevens, gevraagd in het toepasselijke model uit bijlage III in duidelijk leesbare alfanumerieke tekens. Een rapport of attest is enkel geldig indien het behoorlijk werd ingevuld."},{"id":"e4","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-cd6a71735b1c71e642d60cd3","versionStart":"2024-07-01","quote":"ART. 15. (vanaf 2024-07-01)"},{"id":"e5","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-cd6a71735b1c71e642d60cd3","versionStart":"2024-07-01","quote":"Afgeven en ter beschikking houden van attesten en rapporten"},{"id":"e6","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-7f5340122ad94406b7018ebc","versionStart":"2019-10-01","quote":"Modellen van attesten en rapporten"},{"id":"e7","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-7f5340122ad94406b7018ebc","versionStart":"2019-10-01","quote":"I. Model van het reiningingsattest"},{"id":"e8","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-7f5340122ad94406b7018ebc","versionStart":"2019-10-01","quote":"II. Model van het verbrandingsattest"},{"id":"e9","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-7f5340122ad94406b7018ebc","versionStart":"2019-10-01","quote":"III. Model van het keuringsrapport"},{"id":"e10","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-69aadf019756ac9b460fd406","versionStart":"2026-12-11","quote":"32° reinigingsattest: het attest dat opgemaakt wordt na het beëindigen van de reinigingsbeurt van het centrale stooktoestel of het rookgasafvoerkanaal;"},{"id":"e11","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-69aadf019756ac9b460fd406","versionStart":"2026-12-11","quote":"33° verbrandingsattest: het attest dat opgemaakt wordt na de verbrandingscontrole van het centrale stooktoestel;"}],"actor":{"text":"The person who carries out the first-use inspection, and the person who carries out a partial or full maintenance of art. 8, 4°.","evidenceIds":["e1","e2"]},"action":{"text":"Hands over the properly completed documents (inspection report and combustion certificate to the owner after a first-use inspection; cleaning and/or combustion certificate to the user after maintenance) and keeps a duplicate available to the supervisor.","evidenceIds":["e1","e2","e10","e11"]},"conditions":[{"text":"A document is properly completed when it contains at least the data required by the applicable annex III model (cleaning certificate, combustion certificate, inspection report) in clearly legible alphanumeric characters; otherwise it is not valid.","evidenceIds":["e3","e6","e7","e8","e9"]}],"timing":[{"text":"Duplicates kept for at least one year. Art. 15 in this wording since 1 July 2024; annex III since 1 October 2019.","evidenceIds":["e1","e2","e4","e5"]}],"quantities":[{"text":"Retention of the technician's duplicate: at least one year.","evidenceIds":["e1","e2"]}],"limitations":["Source: Flemish Government decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water (Belgian Official Gazette 27 April 2007, numac 2007035507) as archived from Codex Vlaanderen open data on 9 December 2026 (SHA-256 33a9bae6…7b8ab3), plain text without version IDs. Codex dates the cited article versions as follows: art. 15 from 1 July 2024; annex III from 1 October 2019; art. 2 from 11 December 2026 (the version quoted). The authentic Gazette texts of the decree and its amending acts, and any later amendment or correction, were not verified.","The annex III model forms are not reproduced in the archived plain text (only their titles); the required fields were not read. A Flie certificate template must not be presented as an official model until a human compares it with the published annex.","Art. 15, §§ 3 and 4 appear as '...' (repealed or not shown). Whether the duty to keep a duplicate falls on the individual technician or on the employing company is not stated; 'hij' refers to the person who carried out the work.","Keeping duplicates for at least one year is a minimum; it is not a maximum retention period under data-protection law, which was not assessed.","LR5 improvement 2026-12-11: art. 2 evidence (e10 and e11) re-anchored from the version that ended on 10 December 2026 to the version in force from 11 December 2026; the two versions differ only in 5° (compared line by line), so no claim changed.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, appliance, building or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","Update, 9 December 2026: the annex III models (Gazette of 26 September 2019, art. 221 of the decree of 3 May 2019) are now archived as `flemish-central-heating-annex-iii-forms-gazette-2019-09-26`; their fields, read from the rendered pages, are in lk-d8b8d156-fe8d-408f-8d33-b7554df10b6c.","Version: the evidence quotes art. 2 in the version in force from 11 December 2026 (passage p-69aadf019756ac9b460fd406). The earlier version, from 1 July 2024 to 10 December 2026, differs only in 5° (the supervisor; see lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13); definitions 32° and 33° keep the same wording in both, so the reading is the same before and after 11 December 2026."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e10","e11"],"note":"Start of the archived Codex Vlaanderen version of Art. 2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-030d6808-eb3e-4e6d-b681-86201c0065db

- inputSha256: `bd4bcd6a0e61fd680f92284f9de361c346c3f29990944c1ef999d64a4fe942b1`
- dependencyDigests: `{}`
- passages: flemish-central-heating-maintenance-decree-2006-12-08/p-4349d07046d77e070535bf8a (context), flemish-central-heating-maintenance-decree-2006-12-08/p-d9bec3a37834d84cdc3003e3 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-b0690b4b4186fac732ddacc4 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-178b902654ab8d3bc7127a93 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-42d23617a98176e931166fb4 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-67cafe0ca06abf01d37d0bd7 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-dff0a7c7fb70f6ad900e563d (context), flemish-central-heating-maintenance-decree-2006-12-08/p-438ff8416e5252361bc1ca61 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-c0244687648bdc1e30819462 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-030d6808-eb3e-4e6d-b681-86201c0065db","kind":"definition","title":"Central heating appliances decree, art. 2, 10° and 11° (version in force from 11 December 2026, same wording from 1 July 2024) with art. 45: a 'new' central heating appliance is one that, after the decree's entry into force (1 June 2007), was first put into use, had its boiler or burner replaced, was rebuilt or was moved; every other central heating appliance is 'existing'","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-d9bec3a37834d84cdc3003e3","versionStart":"2026-12-11","quote":"10° nieuw centraal stooktoestel : een centraal stooktoestel dat na de inwerkingtreding van dit besluit een van onderstaande handelingen heeft ondergaan :"},{"id":"e2","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-d9bec3a37834d84cdc3003e3","versionStart":"2026-12-11","quote":"a) het stooktoestel werd voor het eerst in gebruik genomen;"},{"id":"e3","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-d9bec3a37834d84cdc3003e3","versionStart":"2026-12-11","quote":"b) de ketel of brander van het stooktoestel werd vervangen;"},{"id":"e4","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-d9bec3a37834d84cdc3003e3","versionStart":"2026-12-11","quote":"c) het stooktoestel werd verbouwd;"},{"id":"e5","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-d9bec3a37834d84cdc3003e3","versionStart":"2026-12-11","quote":"d) het stooktoestel werd verplaatst."},{"id":"e6","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-d9bec3a37834d84cdc3003e3","versionStart":"2026-12-11","quote":"11° bestaand centraal stooktoestel : een centraal stooktoestel dat niet beantwoordt aan de definitie van een nieuw centraal stooktoestel;"},{"id":"e7","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-42d23617a98176e931166fb4","versionStart":"2007-06-01","quote":"Dit besluit treedt in werking op de eerste dag van de tweede maand die volgt op de maand waarin het in het Belgisch Staatsblad is bekendgemaakt."},{"id":"e8","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-42d23617a98176e931166fb4","versionStart":"2007-06-01","quote":"ART. 45. (vanaf 2007-06-01)"},{"id":"e9","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-438ff8416e5252361bc1ca61","versionStart":"2014-10-04","quote":"§ 1. De eigenaar van een nieuw centraal stooktoestel zorgt ervoor dat de goede en veilige staat van werking van het toestel, vóór de ingebruikname door de gebruiker, gekeurd wordt."},{"id":"e10","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-438ff8416e5252361bc1ca61","versionStart":"2014-10-04","quote":"In afwijking van het bepaalde in het eerste lid is de eigenaar van een nieuw centraal stooktoestel gevoed met gasvormige brandstof dat in gebruik werd genomen vóór 1 juni 2010, niet verplicht tot keuring voor eerste ingebruikname."}],"actor":{"text":"Owners and users of central heating appliances, and installers who first commission, replace the boiler or burner of, rebuild or move one.","evidenceIds":["e1"]},"action":{"text":"Classifies a central heating appliance as 'new' when, after the decree's entry into force, it was first put into use, its boiler or burner was replaced, it was rebuilt or it was moved; all others are 'existing'. The 'new' status triggers the inspection before first use (art. 7).","evidenceIds":["e1","e2","e3","e4","e5","e6","e9"]},"exceptions":[{"text":"The 'new' status does not always lead to the inspection before first use: by derogation, the owner of a new gas-fired central heating appliance that was put into use before 1 June 2010 is not required to have it inspected before first use (art. 7, § 1, second paragraph).","evidenceIds":["e9","e10"]}],"timing":[{"text":"The decree entered into force on the first day of the second month after its publication; with publication in the Gazette of 27 April 2007 Codex dates that as 1 June 2007.","evidenceIds":["e7","e8"]}],"limitations":["Source: Flemish Government decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water (Belgian Official Gazette 27 April 2007, numac 2007035507) as archived from Codex Vlaanderen open data on 9 December 2026 (SHA-256 33a9bae6…7b8ab3), plain text without version IDs. Codex dates the cited article versions as follows: art. 2 from 11 December 2026 (the version quoted); art. 45 from 1 June 2007; art. 7 from 4 October 2014. The authentic Gazette texts of the decree and its amending acts, and any later amendment or correction, were not verified.","The text does not define 'verbouwd' (rebuilt); which interventions short of replacing the boiler or burner (for example replacing a heat exchanger, control unit or fan) make an appliance 'new' is not decided here.","Version: the evidence quotes art. 2 in the version in force from 11 December 2026 (passage p-d9bec3a37834d84cdc3003e3). The earlier version, from 1 July 2024 to 10 December 2026, differs only in 5° (the supervisor; see lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13); definitions 10° and 11° keep the same wording in both, so the reading is the same before and after 11 December 2026.","LR5 improvement 2026-12-11: art. 2 evidence (e1 to e6) re-anchored from the version that ended on 10 December 2026 to the version in force from 11 December 2026; the two versions differ only in 5° (compared line by line), so no claim changed.","LR5 improvement 2026-12-11: the art. 7, § 1, second paragraph derogation (no inspection before first use for a new gas-fired appliance put into use before 1 June 2010) added as an exception (e10), after both reviews and the trial review raised it.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, appliance, building or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of Art. 2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-00b63d79-caa6-485a-a2cf-d518d1bc842d

- inputSha256: `7b826568b8b0d1775cb4e97ae7b4174e920a5d5527c182015492b91a73ae4ae8`
- dependencyDigests: `{}`
- passages: flemish-central-heating-maintenance-decree-2006-12-08/p-613e820b61420953290a7c64 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-fa551b41682a182ef68991cc (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-a3d94733eea2e54e9ea2cb23 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-b0690b4b4186fac732ddacc4 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-69aadf019756ac9b460fd406 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-d9bec3a37834d84cdc3003e3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-00b63d79-caa6-485a-a2cf-d518d1bc842d","kind":"obligation","title":"Central heating appliances decree, art. 8, 4° (from 5 September 2016): the user has the central heating appliance maintained periodically: solid fuel every year by a trained professional (geschoolde vakman); liquid fuel of 20 kW or more every year by a recognised liquid-fuel technician; gas of 20 kW or more every two years ('tweejaarlijks') by a recognised gas technician, level GI or GII for non-premix or premix burners and level GII for boilers with a fan burner","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"ART. 8. (vanaf 2016-09-05)"},{"id":"e2","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"De gebruiker van een centraal stooktoestel moet :"},{"id":"e3","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"4° Het centraal stooktoestel periodiek een onderhoudsbeurt laten geven in overeenstemming met de bepalingen in onderstaande tabel :"},{"id":"e4","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"Centraal stooktoestel gevoed met | Nominaal vermogen V | Onderhoudsfrequentie | Onderhoud moet worden uitgevoerd door"},{"id":"e5","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"Vaste brandstof | Alle | Jaarlijks | geschoolde vakman"},{"id":"e6","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"Vloeibare brandstof | >= 20 kW | Jaarlijks | erkende technicus vloeibare brandstof"},{"id":"e7","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"Gasvormige brandstof | >= 20 kW | Tweejaarlijks | erkende technicus gasvormige brandstof gasketels met niet-premix- of premixbrander : niveau GI of GII, gasketels met ventilatorbrander : niveau GII"},{"id":"e8","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-69aadf019756ac9b460fd406","versionStart":"2026-12-11","quote":"38° geschoolde vakman : persoon die vakbekwaam is in het onderhouden van een centraal stooktoestel, gevoed met vaste brandstof;"},{"id":"e9","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-b0690b4b4186fac732ddacc4","versionStart":"2026-12-11","quote":"26° erkende technicus vloeibare brandstof : een technicus erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor verbrandingscontrole en onderhoud van centrale stooktoestellen, gevoed met vloeibare brandstof;"},{"id":"e10","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-b0690b4b4186fac732ddacc4","versionStart":"2026-12-11","quote":"28° erkende technicus gasvormige brandstof : een technicus erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor verbrandingscontrole en onderhoud van centrale stooktoestellen, gevoed met gasvormige brandstof;"},{"id":"e11","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-69aadf019756ac9b460fd406","versionStart":"2026-12-11","quote":"44° ketel met ventilatorbrander: een ketel met brander die los van de verwarmingsketel verkocht mag worden, waarbij de verbrandingslucht wordt aangevoerd met behulp van een ventilator."},{"id":"e12","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-69aadf019756ac9b460fd406","versionStart":"2026-12-11","quote":"43° premix-brander: een brander waarbij alle verbrandingslucht gemengd wordt met de brandstof vóór de aanvang van de verbranding;"}],"actor":{"text":"The user (gebruiker) of a central heating appliance.","evidenceIds":["e2"]},"action":{"text":"Has the appliance periodically maintained according to the table in art. 8, 4°, by the type of person the table names for the fuel.","evidenceIds":["e3","e4"]},"conditions":[{"text":"Solid fuel, any output: annual maintenance by a trained professional (a person competent to maintain solid-fuel central heating appliances).","evidenceIds":["e5","e8"]},{"text":"Liquid fuel, nominal output of 20 kW or more: annual maintenance by a technician recognised under VLAREL for combustion checks and maintenance of liquid-fuel appliances.","evidenceIds":["e6","e9"]},{"text":"Gaseous fuel, nominal output of 20 kW or more: maintenance by a technician recognised under VLAREL for gas appliances; level GI or GII for boilers with a non-premix or premix burner, level GII for boilers with a fan burner (a burner that may be sold separately from the boiler, with combustion air supplied by a fan).","evidenceIds":["e7","e10","e11","e12"]}],"timing":[{"text":"Annual for solid and liquid fuel; every two years ('tweejaarlijks') for gaseous fuel. Art. 8 in this wording since 5 September 2016.","evidenceIds":["e1","e5","e6","e7"]}],"quantities":[{"text":"Capacity threshold of 20 kW nominal output for liquid and gaseous fuel; no threshold for solid fuel ('Alle').","evidenceIds":["e5","e6","e7"]}],"limitations":["Source: Flemish Government decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water (Belgian Official Gazette 27 April 2007, numac 2007035507) as archived from Codex Vlaanderen open data on 9 December 2026 (SHA-256 33a9bae6…7b8ab3), plain text without version IDs. Codex dates the cited article versions as follows: art. 8 from 5 September 2016; art. 2 from 11 December 2026 (the version quoted). The authentic Gazette texts of the decree and its amending acts, and any later amendment or correction, were not verified.","'Tweejaarlijks' means once every two years (twice a year would be 'halfjaarlijks'); confirmed by the project owner on 9 December 2026, and consistent with the maximum-interval rule in the same article (frequency plus three months).","The table lists no row for liquid-fuel or gas appliances below 20 kW; whether such appliances have no periodic maintenance duty under this decree, or are covered elsewhere (for example by the Energy Decree or a product rule), is not established here.","For gas boilers with a fan burner the table requires level GII only; what levels GI and GII cover, and the conditions for each, are in VLAREL and were not read. Recognition of technicians (categories, levels GI and GII, conditions, training, validity and withdrawal) is governed by VLAREL (decree of 19 November 2010), which this proposition does not read; arts. 16 to 30 of this decree (the former recognition chapters V and VI) appear only as '...' in the archived text.","Version: the evidence quotes art. 2 in the version in force from 11 December 2026 (passages p-b0690b4b4186fac732ddacc4, p-69aadf019756ac9b460fd406). The earlier version, from 1 July 2024 to 10 December 2026, differs only in 5° (the supervisor; see lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13); definitions 26°, 28°, 38°, 43° and 44° keep the same wording in both, so the reading is the same before and after 11 December 2026.","LR5 improvement 2026-12-11: art. 2 evidence (e8 to e12) re-anchored from the version that ended on 10 December 2026 to the version in force from 11 December 2026; the two versions differ only in 5° (compared line by line), so no claim changed.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, appliance, building or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e8","e9","e10","e11","e12"],"note":"Start of the archived Codex Vlaanderen version of Art. 2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2183b719-5e3f-4007-911a-286df4e5f530

- inputSha256: `0e1caf76a62ba97006758c5308f2f9c87425b417967808c963c464d629cd398a`
- dependencyDigests: `{}`
- passages: flemish-central-heating-maintenance-decree-2006-12-08/p-613e820b61420953290a7c64 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-fa551b41682a182ef68991cc (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-a3d94733eea2e54e9ea2cb23 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-1768a981f56d7b4162ca6d6d (context), flemish-central-heating-maintenance-decree-2006-12-08/p-ac4d97d15bd035a72b5d970f (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-0fecdf90e5ea11102de39a6b (context), flemish-central-heating-maintenance-decree-2006-12-08/p-b0690b4b4186fac732ddacc4 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-69aadf019756ac9b460fd406 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-24437e1e456317a01ab919d1 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-0f5ca7d2af33a96900233515 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-4349d07046d77e070535bf8a (context), flemish-central-heating-maintenance-decree-2006-12-08/p-216254c2b17d185f574fd3a6 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-910ae0620e37d8bb5f03dc27 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-e7c3b8ad68492e012d6b0283 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-ad58c1b1539a112debaa0b2f (context), flemish-central-heating-maintenance-decree-2006-12-08/p-cd6a71735b1c71e642d60cd3 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-9e4b80101451184c3d1708af (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2183b719-5e3f-4007-911a-286df4e5f530","kind":"obligation","title":"Central heating appliances decree, art. 8, 4° and art. 13, § 5: a chimney sweep may always clean and check the flue but nothing else; where the flue must be cleaned and checked during maintenance it is done before the appliance is cleaned, and a technician who does not clean and check the flue himself starts the maintenance only after the flue cleaning certificate has been shown to him","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"Het reinigen en het controleren van het rookgasafvoerkanaal mag steeds door een schoorsteenveger uitgevoerd worden;"},{"id":"e2","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"Als bij de onderhoudsbeurt, vermeld in artikel 13, het rookgasafvoerkanaal gereinigd en gecontroleerd moet worden, zal dat voorafgaand aan de reinigingsbeurt van het centrale stooktoestel gebeuren. Als de technicus de reiniging en controle van het rookgasafvoerkanaal niet zelf uitvoert, zal het reinigingsattest daarvan aan de erkende technicus worden voorgelegd."},{"id":"e3","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ac4d97d15bd035a72b5d970f","versionStart":"2019-10-01","quote":"Een schoorsteenveger mag het rookgasafvoerkanaal alleen reinigen en controleren. Als de technicus het rookgasafvoerkanaal niet zelf reinigt en controleert, vat hij het onderhoud pas aan nadat hem het reinigingsattest is voorgelegd."},{"id":"e4","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-69aadf019756ac9b460fd406","versionStart":"2026-12-11","quote":"37° schoorsteenveger : persoon, die vakbekwaam is in het reinigen en controleren van het rookgasafvoerkanaal van een stooktoestel;"},{"id":"e5","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-0f5ca7d2af33a96900233515","versionStart":"2024-07-01","quote":"Een schoorsteenveger mag alleen een reinigingsattest opstellen voor het gedeelte reinigen en controleren van het rookgasafvoerkanaal."},{"id":"e6","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-910ae0620e37d8bb5f03dc27","versionStart":"2019-10-01","quote":"ART. 13. (vanaf 2019-10-01)"},{"id":"e7","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"ART. 8. (vanaf 2016-09-05)"},{"id":"e8","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-cd6a71735b1c71e642d60cd3","versionStart":"2024-07-01","quote":"ART. 15. (vanaf 2024-07-01)"},{"id":"e9","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"Vaste brandstof | Alle | Jaarlijks | geschoolde vakman"},{"id":"e10","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ac4d97d15bd035a72b5d970f","versionStart":"2019-10-01","quote":"§ 5. De persoon die belast is met het uitvoeren van het onderhoud van een centraal stooktoestel beschikt over een erkenning als :"},{"id":"e11","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"De gebruiker van een centraal stooktoestel moet :"}],"actor":{"text":"The recognised technician carrying out the maintenance, a chimney sweep (a person competent to clean and check the flue of a heating appliance) and the user.","evidenceIds":["e2","e3","e4","e11"]},"action":{"text":"The flue is cleaned and checked before the appliance itself is cleaned; if the technician does not do this himself, the chimney sweep's cleaning certificate is shown to him and he starts the maintenance only after that.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Applies where the flue has to be cleaned and checked as part of the maintenance under art. 13.","evidenceIds":["e2"]}],"exceptions":[{"text":"A chimney sweep may only clean and check the flue, and may only draw up a cleaning certificate for that part; the rest of the maintenance stays with the recognised technician or, for solid fuel, the trained professional.","evidenceIds":["e1","e3","e5","e9","e10"]}],"timing":[{"text":"Art. 8 since 5 September 2016, art. 13 since 1 October 2019, art. 15 since 1 July 2024.","evidenceIds":["e6","e7","e8"]}],"limitations":["Source: Flemish Government decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water (Belgian Official Gazette 27 April 2007, numac 2007035507) as archived from Codex Vlaanderen open data on 9 December 2026 (SHA-256 33a9bae6…7b8ab3), plain text without version IDs. Codex dates the cited article versions as follows: art. 8 from 5 September 2016; art. 13 from 1 October 2019; art. 15 from 1 July 2024; art. 2 from 11 December 2026 (the version quoted). The authentic Gazette texts of the decree and its amending acts, and any later amendment or correction, were not verified.","The decree sets no qualification or recognition for chimney sweeps beyond competence ('vakbekwaam'); any recognition or professional-access rule for chimney sweeps elsewhere was not checked.","Version: the evidence quotes art. 2 in the version in force from 11 December 2026 (passage p-69aadf019756ac9b460fd406). The earlier version, from 1 July 2024 to 10 December 2026, differs only in 5° (the supervisor; see lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13); definition 37° keeps the same wording in both, so the reading is the same before and after 11 December 2026.","LR5 improvement 2026-12-11: art. 2 evidence (e4) re-anchored from the version that ended on 10 December 2026 to the version in force from 11 December 2026; the two versions differ only in 5° (compared line by line), so no claim changed.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, appliance, building or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-daa0e76b-514b-46f0-b462-984821d3cbda

- inputSha256: `20cedc7676f06a44eecd0845b6cf9cc37c7fe4d6d039ff3452b0332dd630bc96`
- dependencyDigests: `{}`
- passages: flemish-dabm-decree-1995/p-abbc33b81a3039a84007e011 (context), flemish-dabm-decree-1995/p-9d7d2265382e386e5e1f5221 (cited), flemish-dabm-decree-1995/p-d60612676836646d7070e158 (context), flemish-dabm-decree-1995/p-726c8a726f96d8ab662d07fe (cited), flemish-dabm-decree-1995/p-3ba4554a7fab5e107f0d3313 (cited), flemish-dabm-decree-1995/p-291f56bf02cf85c506305669 (context), flemish-dabm-decree-1995/p-84e5359dabbc4990780a137a (cited), flemish-dabm-decree-1995/p-6a099354249c1d25f63e3842 (cited), flemish-dabm-decree-1995/p-9fc061322dd01a0afa67f13e (cited), flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context), flemish-permit-decree-2014/p-103a38127a43ca8a930e4cff (context), flemish-permit-decree-2014/p-a988ff2ba70d9badaf727b30 (cited), flemish-permit-decree-2014/p-214c512c385875e4b989eda8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-daa0e76b-514b-46f0-b462-984821d3cbda","kind":"obligation","title":"DABM art. 5.2.1 § 6 (version from 23 February 2017) with Environmental Permit Decree art. 6 (version from 3 November 2020): operating or changing a classified installation or activity of the first or second class requires an environmental permit, and of the third class a notification (meldingsakte); the class follows from the classification list and §§ 3-5 (a classified installation is first class if it contains at least one first-class installation, second class if it contains a second-class but no first-class one, third class if it contains only third-class ones)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-dabm-decree-1995","passageId":"p-9d7d2265382e386e5e1f5221","versionStart":"2017-02-23","quote":"ART. 5.2.1. (vanaf 2017-02-23)"},{"id":"e2","sourceId":"flemish-dabm-decree-1995","passageId":"p-3ba4554a7fab5e107f0d3313","versionStart":"2017-02-23","quote":"§ 6. Voor de exploitatie van een ingedeelde inrichting of activiteit van de eerste of de tweede klasse of voor de verandering ervan is een omgevingsvergunning vereist als vermeld in artikel 6, eerste lid, van het decreet van 25 april 2014 betreffende de omgevingsvergunning."},{"id":"e3","sourceId":"flemish-dabm-decree-1995","passageId":"p-3ba4554a7fab5e107f0d3313","versionStart":"2017-02-23","quote":"Voor de exploitatie van een ingedeelde inrichting of activiteit van de derde klasse of voor de verandering ervan is een meldingsakte vereist als vermeld in artikel 6, tweede lid, van het voormelde decreet."},{"id":"e4","sourceId":"flemish-dabm-decree-1995","passageId":"p-6a099354249c1d25f63e3842","versionStart":"2017-02-23","quote":"§ 3. Een ingedeelde inrichting of activiteit is van de eerste klasse als ze bestaat uit minstens één inrichting of activiteit die van de eerste klasse is."},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-9fc061322dd01a0afa67f13e","versionStart":"2017-02-23","quote":"§ 4. Een ingedeelde inrichting of activiteit is van de tweede klasse als ze bestaat uit minstens één inrichting of activiteit die van de tweede klasse is, maar geen inrichting of activiteit omvat die van de eerste klasse is."},{"id":"e6","sourceId":"flemish-dabm-decree-1995","passageId":"p-726c8a726f96d8ab662d07fe","versionStart":"2017-02-23","quote":"§ 5. Een ingedeelde inrichting of activiteit van de derde klasse bestaat uitsluitend uit inrichtingen of activiteiten van de derde klasse."},{"id":"e7","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"4° exploitant: de natuurlijke persoon of rechtspersoon die een ingedeelde inrichting exploiteert of voor de rekening van wie ze wordt geëxploiteerd;"},{"id":"e8","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"5° exploiteren: het installeren, in werking stellen, gebruiken of in stand houden van ingedeelde inrichtingen of het aanvangen en uitvoeren van ingedeelde activiteiten;"},{"id":"e9","sourceId":"flemish-permit-decree-2014","passageId":"p-a988ff2ba70d9badaf727b30","versionId":"1376577","versionStart":"2020-11-03","quote":"Niemand mag zonder voorafgaande omgevingsvergunning een project dat bij of krachtens de decreten, vermeld in artikel 5, is onderworpen aan vergunningsplicht uitvoeren, exploiteren, verkavelen of een vergunningsplichtige verandering eraan doen."},{"id":"e10","sourceId":"flemish-permit-decree-2014","passageId":"p-a988ff2ba70d9badaf727b30","versionId":"1376577","versionStart":"2020-11-03","quote":"Niemand mag zonder voorafgaande uitdrukkelijke of stilzwijgende aktename een project dat bij of krachtens de decreten, vermeld in artikel 5, is onderworpen aan meldingsplicht uitvoeren, exploiteren of een meldingsplichtige verandering eraan doen."},{"id":"e11","sourceId":"flemish-dabm-decree-1995","passageId":"p-84e5359dabbc4990780a137a","versionStart":"2017-02-23","quote":"§ 2. In de indelingslijst bepaalt de Vlaamse Regering voor elke inrichting of activiteit of ze van de eerste, tweede of derde klasse is."}],"actor":{"text":"The operator: the natural or legal person who operates a classified installation or activity, or for whose account it is operated (art. 5.1.1, 4°); operating covers installing, putting into service, using or maintaining it, or starting and carrying out a classified activity (5°).","evidenceIds":["e7","e8"]},"action":{"text":"Obtains an environmental permit before operating or changing a first- or second-class classified installation or activity, and makes a notification (with prior express or tacit acknowledgement, aktename) before operating or changing a third-class one.","evidenceIds":["e2","e3","e9","e10"]},"conditions":[{"text":"The class of each installation or activity is set by the Flemish Government in the classification list; the class of a classified installation or activity as a whole follows §§ 3 to 5.","evidenceIds":["e4","e5","e6","e11"]}],"timing":[{"text":"Art. 5.2.1 applies in its version from 23 February 2017 (no later version in the archived copy); Environmental Permit Decree art. 6 in its Codex version from 3 November 2020. The permit or acknowledgement must precede the operation or change.","evidenceIds":["e1","e9","e10"]}],"limitations":["Source: decree of 5 April 1995 containing general provisions on environmental policy (DABM, Numac 1995035716, Belgian Official Gazette 3 June 1995), Codex Vlaanderen consolidated text as archived on 9 December 2026 (SHA-256 a2208b62…0428eb), plain text without version IDs; the article headings carry Codex validity dates ('vanaf …'), and later versions are listed under 'TOEKOMSTIGE ARTIKELVERSIES'. The authentic Gazette texts of the amending decrees were not checked.","Environmental Permit Decree (decree of 25 April 2014) art. 6 is quoted from the Codex Vlaanderen open-data copy (flemish-permit-decree-2014); which projects art. 5 of that decree subjects to a permit or notification, and the exemptions and procedures in that decree (including those for temporary or mobile installations), were not read for this record.","The definitions of temporary and of mobile or movable installations are recorded in lk-af5c7917-954b-4905-9632-a034005128a9 and lk-f1ffdb17-24da-49e0-959a-ad0ee7b98344; neither exempts an installation from this requirement. Which rubrics fall in which class is in annex 1 to VLAREM II, not read for this record.","The criminal and administrative sanctions for operating without a permit are in DABM title XVI (art. 16.6.1; art. 16.6.6 § 1, 4° excludes a breach of the permit duty from the administrative 'inbreuken'); see lk-97ada61c-8b3d-46bc-92f9-edfe7a853afb.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","LR5 improvement 2026-12-16: split from the compound record lk-52700450-92a7-4988-a02d-52a21845f344, which two blind LR5 reviews (run-lr5-opus-w22-ecb0-a and -b, ATOMICITY, MAJOR) found joined independently amendable rules with different triggers or consequences. This successor records the permit and notification requirement of art. 5.2.1 § 6 (with the class rules of §§ 3-5 and the corresponding prohibition of Environmental Permit Decree art. 6, now cited), which the original folded into a definition record. Quotations come from the original or from the same archived article, re-read in the archived text; the original keeps its text, evidence and history."],"relationships":[{"type":"SPLIT_FROM","target":"lk-52700450-92a7-4988-a02d-52a21845f344","evidenceIds":["e2","e3"],"note":"Atomic successor: the permit and notification requirement of art. 5.2.1 § 6, which the original stated at the end of its title and action."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e7","e8"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.1.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-331b0af5-e153-4feb-981b-27a79009c904

- inputSha256: `19fb5b95f4e78d0b7867b70414cf33d54a649da5cab516764c5dff288a26ff40`
- dependencyDigests: `{}`
- passages: flemish-dabm-decree-1995/p-9095d8253c34e62c4af7afc6 (context), flemish-dabm-decree-1995/p-ec5cdcd0879c053c42d62abb (cited), flemish-dabm-decree-1995/p-3b57ac1f77ff500201bafa40 (context), flemish-dabm-decree-1995/p-3a49a2d9e5741f0b96f72a60 (context), flemish-dabm-decree-1995/p-962389b581952e79fff3a6cf (cited), flemish-dabm-decree-1995/p-38040630e4c3320c10889f11 (context), flemish-dabm-decree-1995/p-c5fa2d4f2314a2431a290322 (context), flemish-dabm-decree-1995/p-43ffda9e49109558b53fef89 (cited), flemish-dabm-decree-1995/p-f6829d39e0ca6ea184be2d68 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-331b0af5-e153-4feb-981b-27a79009c904","kind":"obligation","title":"DABM art. 9.2.1 (from 11 December 2026, replacing art. 2.2.8): during the alarm phase of the Government's scheme for temporary episodes of increased air pollution caused by special weather conditions, operators and competent authorities take, for significant sources of pollution, the short-term emission-reducing measures the Flemish Government sets in view of the seriousness of the situation; in the information phase authorities only inform the public and advise","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-dabm-decree-1995","passageId":"p-ec5cdcd0879c053c42d62abb","versionStart":"2026-12-11","quote":"ART 9.2.1. (vanaf 2026-12-11)"},{"id":"e2","sourceId":"flemish-dabm-decree-1995","passageId":"p-ec5cdcd0879c053c42d62abb","versionStart":"2026-12-11","quote":"Gedurende de alarmfase wordt de volledige bevolking gealarmeerd over de nadelige gezondheidseffecten van luchtvervuiling en nemen de exploitanten en de overheden die daarvoor bevoegd zijn, voor de betekenisvolle bronnen van verontreiniging emissiereducerende kortetermijnmaatregelen die de Vlaamse Regering bepaalt met inachtneming van de ernst van de situatie."},{"id":"e3","sourceId":"flemish-dabm-decree-1995","passageId":"p-ec5cdcd0879c053c42d62abb","versionStart":"2026-12-11","quote":"Tijdens de informatiefase wordt de bevolking, met bijzondere aandacht voor de meest gevoelige bevolkingsgroepen en kwetsbare groepen, geïnformeerd over de nadelige gezondheidseffecten van luchtvervuiling en geven de betrokken overheden adviezen over emissiereducerende kortetermijnmaatregelen om de luchtverontreiniging te beperken."},{"id":"e4","sourceId":"flemish-dabm-decree-1995","passageId":"p-962389b581952e79fff3a6cf","versionStart":"2026-12-11","quote":"6° exploitant: de natuurlijke persoon of rechtspersoon die een ingedeelde inrichting exploiteert of voor de rekening van wie ze wordt geëxploiteerd;"},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-ec5cdcd0879c053c42d62abb","versionStart":"2026-12-11","quote":"De regeling, vermeld in het eerste lid, omvat de informatie- en alarmdrempels voor luchtverontreiniging van de Intergewestelijke Cel voor het Leefmilieu waarvan de overschrijding, naargelang van het geval, aanleiding geeft tot de inwerkingstelling van de informatiefase, vermeld in het derde lid, of de alarmfase, vermeld in het vierde lid."},{"id":"e6","sourceId":"flemish-dabm-decree-1995","passageId":"p-43ffda9e49109558b53fef89","versionStart":"2026-12-11","quote":"ART. 2.2.8. (vanaf 2026-12-11)"}],"actor":{"text":"Operators of classified installations that are significant sources of air pollution.","evidenceIds":["e2","e4"]},"action":{"text":"During the alarm phase, take the short-term emission-reducing measures for significant pollution sources that the Flemish Government determines in view of the seriousness of the situation.","evidenceIds":["e2"]},"conditions":[{"text":"Applies only when the alarm phase is set in motion by exceedance of the alert thresholds for air pollution of the Interregional Cell for the Environment (Intergewestelijke Cel voor het Leefmilieu) that the Government's scheme includes; the information phase only informs the public and gives advice.","evidenceIds":["e2","e3","e5"]}],"timing":[{"text":"Art. 9.2.1 applies from 11 December 2026; from that day art. 2.2.8 has a new version (see limitations).","evidenceIds":["e1","e6"]}],"limitations":["Source: decree of 5 April 1995 containing general provisions on environmental policy (DABM, Numac 1995035716, Belgian Official Gazette 3 June 1995), Codex Vlaanderen consolidated text as archived on 9 December 2026 (SHA-256 a2208b62…0428eb), plain text without version IDs; the article headings carry Codex validity dates ('vanaf …'), and later versions are listed under 'TOEKOMSTIGE ARTIKELVERSIES'. The authentic Gazette texts of the amending decrees were not checked.","Title IX was archived as a future version on 9 December 2026 (in force 11 December 2026); its inserting decree (13 May 2026 according to lk-4c0f421c) was not archived. Which sources count as 'significant' and which measures apply are in the Government's implementing scheme (VLAREM II part 2 as amended on 1 October 2026), not in the DABM.","The previous art. 2.2.8 § 4 had a similar duty for operators of significant sources during the alarm phase; the differences were not analysed.","Construction sites are not classified installations as such; whether a site's generators, crushers or other classified equipment are 'significant sources' was not established.","Period: every quotation is from versions that start on 11 December 2026. The previous art. 2.2.8 (heading 'ART. 2.2.8. (vanaf 1995-06-03 tot 2026-12-10)', passage p-7910c11216aeb1b8bd4a234e) applies until 10 December 2026 and is not quoted, so this proposition says nothing about the rule before 11 December 2026.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of Art. 9.2.1, Art. 9.1.1, Art. 2.2.8, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### wellbeing-at-work-code-2017 p-319475e52cbc181e01660161 (cited by lk-073e3662-5a0c-4a3f-bedb-9573e382c1ed)

```text
Art. I.4-83.� 1. Het gezondheidsdossier van de werknemer bestaat uit de opslag van alle relevante informatie betreffende de werknemer die de [1 preventieadviseur-arbeidsarts]1 in staat stelt het gezondheidstoezicht uit te voeren en de doeltreffendheid te meten van de preventie- en beschermingsmaatregelen die in de onderneming individueel en collectief worden toegepast.
� 2. De verwerking van de medische persoonsgegevens en van de blootstellinggegevens voor wetenschappelijk onderzoek, epidemiologische registratie, onderwijs en voortgezette vorming moet gebeuren met eerbiediging van de voorwaarden en de nadere regels bedoeld in [2 de regelgeving die van toepassing is inzake de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2024-05-12/20, art. 37, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-32b2a5beb7699e1c909c1d7f (cited by lk-073e3662-5a0c-4a3f-bedb-9573e382c1ed)

```text
Art. I.4-84.De [1 preventieadviseur-arbeidsarts]1 staat in voor de samenstelling en het bijhouden van het gezondheidsdossier voor elke werknemer die hij moet onderzoeken.
De afdeling of het departement belast met het medisch toezicht bepaalt de procedureregels betreffende de samenstelling en het bijhouden van het gezondheidsdossier, overeenkomstig de bepalingen van dit hoofdstuk.
Deze procedures maken deel uit van het [2 kwaliteitssysteem]2 van de afdeling belast met het medisch toezicht.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2024-05-12/20, art. 38, 029; Inwerkingtreding : 20-06-2024>
Afdeling 2. - Inhoud
```

### wellbeing-at-work-code-2017 p-c47cdfbd38b2c1a0bb5060c7 (context by lk-073e3662-5a0c-4a3f-bedb-9573e382c1ed)

```text
Art. I.4-85.� 1. Het gezondheidsdossier omvat een geheel van gestructureerde en duidelijk geordende gegevens en een aantal documenten. Het bestaat uit vier verschillende delen :
a) de sociaal-administratieve gegevens betreffende de identificatie van de werknemer en zijn werkgever;
b) de beroepsanamnese en de objectieve medische persoonsgegevens, bedoeld in artikel I.4-86, die zijn vastgesteld aan de hand van de verplichte handelingen verricht tijdens de preventieve medische onderzoeken. Deze persoonsgegevens houden verband met de werkpost of de activiteit van de werknemer;
c) de specifieke gegevens van persoonlijke aard vastgesteld door de [1 preventieadviseur-arbeidsarts]1 tijdens de preventieve medische onderzoeken en die aan laatstgenoemde arts zijn voorbehouden;
d) de blootstellinggegevens, bedoeld in artikel I.4-87, van elke werknemer die is tewerkgesteld op een werkpost of aan een activiteit waarbij hij blootstaat aan biologische, fysische of chemische agentia.
� 2. Het gezondheidsdossier bevat geen informatie over de medewerking aan programma's inzake volksgezondheid die geen verband houden met het beroep.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-66c4bfce2f9579065216590d (context by lk-073e3662-5a0c-4a3f-bedb-9573e382c1ed)

```text
Art. I.4-87. De in artikel I.4-85, � 1, d) bedoelde blootstellinggegevens van de betrokken werknemer bevatten :
1� de lijst van de chemische stoffen ge�dentificeerd aan de hand van hun CAS-, EINECS-, of ELINCS- nummer, of aan de hand van alle andere informatie die een nauwkeurige identificatie mogelijk maakt;
2� de kwalitatieve, kwantitatieve en representatieve gegevens in verband met de aard, de intensiteit, de duur en de frequentie van de blootstelling van de werknemer aan chemische of fysische agentia;
3� de datum en het blootstellingniveau in geval de grenswaarden worden overschreden;
4� de lijst van de biologische agentia en van de eventuele incidenten of ongevallen.
Afdeling 3. - Wijze van bewaren
```

### wellbeing-at-work-code-2017 p-bb617b144e325f8bd9b87a46 (cited by lk-073e3662-5a0c-4a3f-bedb-9573e382c1ed)

```text
Art. I.4-88.Het gezondheidsdossier wordt al naargelang het geval bijgehouden binnen de afdeling of het departement belast met het medisch toezicht of op het gewestelijk centrum voor onderzoek van de externe dienst.
Alleen de [1 preventieadviseur-arbeidsarts]1, verantwoordelijk voor de afdeling of voor het departement van het medisch toezicht, en die er de beheerder van is, is belast met de bewaring ervan en is er exclusief verantwoordelijk voor en hij alleen kan een of meerdere leden van het personeel die hem bijstaan en die onderworpen zijn aan het beroepsgeheim aanduiden om er uitsluitend toegang toe te hebben.
In afwijking van het eerste lid, mag voor de werkgevers van groepen A en B, zoals bepaald in artikel II.1-2, waar de aanwezigheid van de [1 preventieadviseur-arbeidsarts]1 permanent is, het gezondheidsdossier bijgehouden worden in de onderneming.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-35550366a06e290a841c1d65 (context by lk-073e3662-5a0c-4a3f-bedb-9573e382c1ed)

```text
Art. I.4-89. � 1. Het departement of de afdeling belast met het medisch toezicht bewaart het dossier van de werknemer die geen deel meer uitmaakt van het personeel dat onderworpen is aan het gezondheidstoezicht, in goede staat, volledig en goed gerangschikt in zijn archieven en onder voorwaarden die het medisch geheim waarborgen, behalve indien hij het overeenkomstig artikel I.4-92 doorstuurt aan een ander departement of een andere afdeling belast met het medisch toezicht. Dit dossier bevat de gegevens bedoeld in artikel I.4-85, � 1, a), b) en d).
� 2. Het dossier wordt daar, ten minste vijftien jaar na het vertrek van de werknemer bewaard. Eens die tijd verstreken mag de afdeling of het departement belast met het medisch toezicht het dossier vernietigen, of het aan de door de werknemer aangewezen arts bezorgen, indien deze werknemer dit bijtijds gevraagd heeft na op de hoogte te zijn gebracht van deze mogelijkheid.
� 3. Nochtans, wanneer het dossier in de gevallen bepaald door de specifieke bepalingen van de codex, langer dan vijftien jaar moet worden bewaard, bewaart de afdeling of het departement belast met het medisch toezicht het in het archief vanaf de dag dat de werknemer geen deel meer uitmaakt van het aan het gezondheidstoezicht onderworpen personeel.
Na verloop van deze termijn wordt het dossier noch vernietigd, noch overhandigd aan de werknemer of aan om het even welke instelling, maar wordt het gestuurd naar de algemene directie TWW.
```

### wellbeing-at-work-code-2017 p-7653e162771f7c3918b41c78 (context by lk-073e3662-5a0c-4a3f-bedb-9573e382c1ed)

```text
Art. I.4-82/1.[1 � 1. In toepassing van artikel 34 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gaat de preventieadviseur-arbeidsarts op vraag van de werkgever of van de werknemer na of het voor de werknemer die sinds minstens [2 6]2 maanden ononderbroken arbeidsongeschikt is zoals bedoeld in voornoemd artikel 34, definitief onmogelijk is om het overeengekomen werk te verrichten.
� 2. Zodra de preventieadviseur-arbeidsarts de kennisgeving ontvangt van de intentie om na te gaan of het voor de werknemer definitief onmogelijk is om het overeengekomen werk te verrichten, zoals bedoeld in artikel 34, � 2, eerste lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, nodigt hij de werknemer uit voor een onderzoek dat ten vroegste 10 kalenderdagen na de kennisgeving plaatsheeft, en voert hij indien nodig een onderzoek van de werkpost uit. De uitnodiging van de preventieadviseur-arbeidsarts maakt melding van het recht van de werknemer om zich tijdens deze procedure te laten bijstaan door de vakbondsafvaardiging van de onderneming.
Als de werknemer 3 keer niet ingaat op de uitnodiging van de preventieadviseur-arbeidsarts in een periode van 3 maanden, waarbij er telkens minstens 14 kalenderdagen tussen de uitnodigingen zit, deelt de preventieadviseur-arbeidsarts dit mee aan de werkgever.
Mits toestemming van de werknemer, kan de preventieadviseur-arbeidsarts overleggen met de behandelend arts van de werknemer, de arts die het geneeskundig getuigschrift heeft opgemaakt, en/of de adviserend arts. Op basis hiervan gaat de preventieadviseur-arbeidsarts na of het voor de werknemer definitief onmogelijk is het overeengekomen werk te verrichten. Als hij vaststelt dat het voor de werknemer definitief onmogelijk is het overeengekomen werk te verrichten, neemt hij de medische verantwoording voor deze vaststelling op in het gezondheidsdossier van de werknemer.
De preventieadviseur-arbeidsarts bezorgt zo snel mogelijk, en uiterlijk binnen een termijn van 3 maanden na ontvangst van de kennisgeving, zijn vaststelling aan de werkgever en aan de werknemer door middel van een aangetekende zending, en vermeldt de mogelijkheid om in voorkomend geval een beroep in te stellen tegen deze vaststelling overeenkomstig � 4. Hij vermeldt hierin ook of de werknemer heeft gevraagd de mogelijkheden voor aangepast of ander werk te onderzoeken, en in voorkomend geval eveneens de voorwaarden en modaliteiten voor het aangepast of ander werk, met toepassing van � 3, eerste en tweede lid.
Als de preventieadviseur-arbeidsarts vaststelt dat het voor de werknemer definitief onmogelijk is het overeengekomen werk te verrichten, bezorgt hij deze vaststelling ook aan de adviserend arts.
� 3. Tijdens het onderzoek bedoeld in � 2, geeft de werknemer schriftelijk aan of hij wenst dat de voorwaarden en modaliteiten worden onderzocht waaraan het aangepast of ander werk moet beantwoorden op basis van zijn huidige gezondheidstoestand en mogelijkheden.
Als de preventieadviseur-arbeidsarts heeft vastgesteld dat het voor de werknemer definitief onmogelijk is om het overeengekomen werk te verrichten, en als de werknemer dit wenst, neemt de preventieadviseur-arbeidsarts de nodige stappen opgenomen in artikel I.4-73, � 3 tot � 5, om de voorwaarden en modaliteiten te bepalen waaraan het aangepast of ander werk moet beantwoorden, zoals bedoeld in artikel I.4-73, � 4, eerste lid, b), 2�.
Als de werknemer tijdens het onderzoek bedoeld in � 2 heeft aangegeven dat hij niet wenst dat de voorwaarden en modaliteiten voor aangepast of ander werk worden onderzocht, kan hij uiterlijk binnen 7 kalenderdagen na ontvangst van de vaststelling bedoeld in � 2, vierde lid, door middel van een aangetekende zending aan de werkgever en aan de preventieadviseur-arbeidsarts, gemotiveerd vragen dat hij wenst dat de voorwaarden en modaliteiten voor aangepast of ander werk alsnog worden onderzocht. In dat geval nodigt de preventieadviseur-arbeidsarts de werknemer, indien nodig, uit voor een onderzoek van de voorwaarden en modaliteiten van het aangepast of ander werk, en neemt hij de nodige stappen opgenomen in artikel I.4-73, � 3 tot � 5. Hij bezorgt aan de werkgever en aan de werknemer uiterlijk binnen 30 kalenderdagen na ontvangst van de vraag van de werknemer, de voorwaarden en modaliteiten voor het aangepast of ander werk.
In voorkomend geval onderzoekt de werkgever de mogelijkheden voor aangepast of ander werk conform de procedure bepaald in de artikelen I.4-74 tot I.4-78.
� 4. De werknemer die niet akkoord gaat met de vaststelling van zijn definitieve ongeschiktheid voor het overeengekomen werk zoals bedoeld in � 2, kan hiertegen een beroep instellen aan de hand van de procedure bepaald in artikel I.4-80.
� 5. Als de preventieadviseur-arbeidsarts, of de arts sociaal inspecteur in het kader van de beroepsprocedure bedoeld in artikel I.4-80, niet heeft vastgesteld dat de werknemer definitief ongeschikt is voor het overeengekomen werk, kan er een re-integratietraject worden opgestart.]1
----------
(1)<Ingevoegd bij KB 2022-09-11/03, art. 19, 020; Inwerkingtreding : 28-11-2022>
(2)<KB 2025-12-17/05, art. 14, 032; Inwerkingtreding : 01-01-2026>
HOOFDSTUK VII. - Het gezondheidsdossier
Afdeling 1. - Doelstellingen
```

### wellbeing-at-work-code-2017 p-fa4441e58160e9a9a7f76a53 (context by lk-073e3662-5a0c-4a3f-bedb-9573e382c1ed)

```text
Artikel I.1-1. De codex over het welzijn op het werk is inzonderheid de omzetting van de richtlijnen van de Europese Unie vastgesteld in uitvoering van artikel 153 van het verdrag betreffende de werking van de Europese Unie op de wijze vastgesteld in bijlage I.1-1.
HOOFDSTUK II. - Toepassingsgebied
```

### wellbeing-at-work-code-2017 p-5ff3104d6d2f6932944fab0c (cited by lk-073e3662-5a0c-4a3f-bedb-9573e382c1ed)

```text
Art. I.1-2. Onverminderd de bijzondere bepalingen van de codex die een specifiek toepassingsgebied vaststellen, is de codex over het welzijn op het werk van toepassing op de werkgevers en de werknemers en op de daarmee gelijkgestelde personen bedoeld in artikel 2, � 1 van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.
HOOFDSTUK III. - Definities
```

### wellbeing-at-work-code-2017 p-0701321eb9b851f63a8831d9 (context by lk-073e3662-5a0c-4a3f-bedb-9573e382c1ed)

```text
Art. I.1-3.Voor de toepassing van de bepalingen van de codex worden de volgende begrippen verkort geciteerd :
1� de wet : de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;
2� de codex : de codex over het welzijn op het werk;
3� de Minister : de Minister tot wiens bevoegdheid het welzijn van de werknemers bij de uitvoering van hun werk behoort;
4� de algemene directie HUA : de algemene directie Humanisering van de Arbeid van de [1 FOD Werkgelegenheid]1;
5� de leidend ambtenaar HUA : de ambtenaar belast met de leiding van de algemene directie HUA of zijn afgevaardigde;
6� de algemene directie TWW : de algemene directie Toezicht op het Welzijn op het Werk van de [1 FOD Werkgelegenheid]1;
7� de plaatselijke directie TWW : de voor de plaats waar het werk wordt uitgevoerd bevoegde directie van de afdeling van het regionaal toezicht van de algemene directie TWW;
8� de leidend ambtenaar TWW : de ambtenaar belast met de leiding van de algemene directie TWW of zijn afgevaardigde;
9� de met het toezicht belaste ambtenaar : de ambtenaar die in toepassing van artikel 17 van het Sociaal Strafwetboek werd aangewezen om toezicht te houden op de naleving van de wet en de uitvoeringsbesluiten ervan;
10� de interne dienst : de interne dienst voor preventie en bescherming op het werk;
11� de externe dienst : de externe dienst voor preventie en bescherming op het werk;
12� EDTC : externe dienst voor technische controles op de werkplaats als bedoeld in artikel 40, � 2, van de wet;
13� het erkend laboratorium : het laboratorium of de dienst erkend voor het uitvoeren van bepaalde metingen in verband met biologische, chemische en fysische agentia;
14� het Comit� : het Comit� voor Preventie en Bescherming op het Werk, bij ontstentenis van een comit�, de vakbondsafvaardiging, en bij ontstentenis van een vakbondsafvaardiging, de werknemers zelf, overeenkomstig de bepalingen van artikel 53 van de wet;
15� de Hoge Raad : de Hoge Raad voor Preventie en Bescherming op het Werk;
16� de Vaste Operationele Commissie : de vaste operationele commissie opgericht bij de Hoge Raad in toepassing van artikel 47bis van de wet;
17� ARAB : het Algemeen Reglement voor de Arbeidsbescherming, goedgekeurd bij de besluiten van de Regent van 11 februari 1946 en 27 september 1947;
18� Verordening (EG) nr. 1272/2008 : Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels, tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG, en tot wijziging van Verordening (EG) nr. 1907/2006;
19� Verordening (EG) nr. 1907/2006 : Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad van 18 december 2006 inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie;
```

### royal-decree-2001-01-25 p-6b45302ac7ae0b5313aa89e7 (cited by lk-1f3599a1-759a-4db5-8c58-3f92d3387bbe, lk-a75d3fb0-0fbe-41b0-925a-de231cae1166)

```text
§ 2. Wanneer het bouwwerk voor professioneel (, winstgevend,) of commercieel gebruik bestemd is, is de
opdrachtgever ertoe gehouden : <KB 2005-01-19/31, art. 33, 004; Inwerkingtreding : 27-01-2005>
1° bij de toepassing van (de artikelen 4octies of 13), de bepalingen van het veiligheids- en gezondheidsplan die
op hem, in de hoedanigheid van opdrachtgever, van toepassing zijn, na te leven; <KB 2005-01-19/31, art. 33,
004; Inwerkingtreding : 27-01-2005>
2° erover te waken dat de aannemer de nodige informatie ontvangt met betrekking tot de risico's inzake het
welzijn van de betrokken personen op de plaats waar de werken worden uitgevoerd;
3° indien de werken in een inrichting van een werkgever worden uitgevoerd, erover te waken dat de activiteiten
op de plaats van uitvoering van de werken worden gecoördineerd en dat met de aannemer wordt samengewerkt
bij de uitvoering van de maatregelen inzake veiligheid en gezondheid van de personen betrokken bij het uitvoeren
van de werken;
4° in de andere dan de onder 3° bedoelde gevallen, de activiteiten op de plaats van uitvoering van de werken te
coördineren en met de aannemer samen te werken bij de uitvoering van de maatregelen inzake veiligheid en
gezondheid van de personen betrokken bij het uitvoeren van de werken.
Pagina 14 van 37 Copyright Belgisch S taatsblad 18-04-2023
```

### royal-decree-2001-01-25 p-29476fafd3f85bfec811bf57 (cited by lk-1f3599a1-759a-4db5-8c58-3f92d3387bbe, lk-a75d3fb0-0fbe-41b0-925a-de231cae1166)

```text
§ 3. De aannemer is ertoe gehouden :
1° bij toepassing van § 2, aan de opdrachtgever de nodige informatie te verstrekken over de risico's eigen aan
die werken;
2° zijn medewerking te verlenen aan de coördinatie en samenwerking bedoeld in § 2, 3° en 4°.
```

### royal-decree-2001-01-25 p-9f3653943dfd66a9d9aa70fe (cited by lk-1f3599a1-759a-4db5-8c58-3f92d3387bbe, lk-a75d3fb0-0fbe-41b0-925a-de231cae1166)

```text
§ 4. Bij de toepassing van § 2, 3°, is de werkgever, in wiens inrichting de werken worden verricht, ertoe
gehouden zijn medewerking te verlenen aan de coördinatie en samenwerking.
```

### royal-decree-2001-01-25 p-b27006bf5fe25ee48ff5b273 (context by lk-1f3599a1-759a-4db5-8c58-3f92d3387bbe, lk-a75d3fb0-0fbe-41b0-925a-de231cae1166)

```text
Art. 42. § 1. Bij de toepassing van (de artikelen 4octies of 13) is de opdrachtgever ertoe gehouden een
exemplaar van het veiligheids- en gezondheidsplan aan de aannemer over te maken. <KB 2005-01-19/31, art.
33, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-a2bab809481e2feeaeecc42e (context by lk-1f3599a1-759a-4db5-8c58-3f92d3387bbe, lk-a75d3fb0-0fbe-41b0-925a-de231cae1166)

```text
Art. 40. De coördinator-verwezenlijking zit de coördinatiestructuur voor.
Hij roept ze samen op eigen initiatief of op het gemotiveerd verzoek van een lid of van de met het toezicht
belaste ambtenaar.
Afdeling V. - Bouwplaatsen waar de werken door één enkele aannemer worden uitgevoerd.
```

### royal-decree-2001-01-25 p-a7ed52e1eba652d83769d8a4 (cited by lk-1f3599a1-759a-4db5-8c58-3f92d3387bbe, lk-a75d3fb0-0fbe-41b0-925a-de231cae1166)

```text
Art. 41. De bepalingen van deze afdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen waar de
werken worden uitgevoerd door één enkele aannemer.
```

### royal-decree-2001-01-25 p-6b6a8712294abc2b1d4bb171 (cited by lk-1f3599a1-759a-4db5-8c58-3f92d3387bbe, lk-5c660fc9-e689-480d-b878-5a2caaebc3eb, lk-a75d3fb0-0fbe-41b0-925a-de231cae1166)

```text
18° afwerkingswerkzaamheden behorende bij één of meer werken bedoeld in de punten 1° tot 17°.
```

### royal-decree-2001-01-25 p-34cdaf24face9d2c58c859b6 (cited by lk-1f3599a1-759a-4db5-8c58-3f92d3387bbe, lk-5c660fc9-e689-480d-b878-5a2caaebc3eb, lk-a75d3fb0-0fbe-41b0-925a-de231cae1166)

```text
§ 2. Dit besluit is niet van toepassing op :
1° de boor- en winningswerkzaamheden in de winningsindustrieën;
2° de montage van installaties, inzonderheid, productie-, transformatie-, transport- en behandelingsinstallaties
en de tussenkomsten op deze installaties, met uitzondering van de werken bedoeld in § 1, 6°, en van de werken
Pagina 3 van 37 Copyright Belgisch S taatsblad 18-04-2023
die betrekking hebben op de funderingen, op de beton- en de metselwerken en op de dragende structuren;
3° de werken bedoeld in § 1 die door één enkele aannemer worden uitgevoerd in een inrichting waar de
opdrachtgever werknemers tewerkstelt.
De bepalingen van afdeling VI zijn evenwel van toepassing op de werken bedoeld in het eerste lid, 3°.
```

### royal-decree-2001-01-25 p-4f77171c3a75f2a18bd8f873 (context by lk-1f3599a1-759a-4db5-8c58-3f92d3387bbe, lk-5c660fc9-e689-480d-b878-5a2caaebc3eb, lk-a75d3fb0-0fbe-41b0-925a-de231cae1166)

```text
Art. 3. Voor de toepassing van dit besluit, wordt verstaan onder :
1° "wet" : de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun
werk;
2° "tussenkomende partij" : elke persoon bedoeld in artikel 14 van de wet, met uitzondering van de
werknemers;
3° "coördinator-ontwerp" : "coördinator inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het
ontwerp van het bouwwerk", bedoeld in de wet;
4° "coördinator-verwezenlijking" : "coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het
bouwwerk", bedoeld in de wet.
(5° "totale oppervlakte van een bouwwerk" : de som van de horizontaal gemeten oppervlaktes van de
verschillende niveaus van het te verwezenlijken bouwwerk.
Maken deel uit van eenzelfde bouwwerk, alle al dan niet aan elkaar palende constructies die deel uitmaken van
eenzelfde project.
De oppervlakte van de niveaus wordt berekend tussen de buitenwanden, de oppervlakte ingenomen door de
wanden zelf inbegrepen.
Op de niveaus waar de buitenwanden van een bouwwerk of van een deel ervan, geheel of gedeeltelijk afwezig
zijn, of in de gevallen waar het bouwwerk van dergelijke aard is dat het niet toelaat één of meer niveaus te
definiëren, worden de oppervlaktes begrensd door de verticale projectie van de buitenste contouren van het
bouwwerk.
Op de plaatsen waar openingen in de vloer van een niveau zijn aangebracht, inzonderheid voor de
```

### royal-decree-2001-01-25 p-2b0ced39872dcafd6ed0587d (context by lk-5c660fc9-e689-480d-b878-5a2caaebc3eb)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers en de werknemers en de daarmee gelijkgestelde
personen bedoeld in artikel 2, § 1, van de wet, evenals op de personen die betrokken zijn bij de werkzaamheden
betreffende tijdelijke of mobiele bouwplaatsen bedoeld in artikel 2, § 2, en artikel 14 van de wet.
```

### royal-decree-2001-01-25 p-9cb2071bf41fe9e9ee327f83 (cited by lk-5c660fc9-e689-480d-b878-5a2caaebc3eb)

```text
Art. 2. § 1. Dit besluit is van toepassing op de tijdelijke of mobiele bouwplaatsen, namelijk de plaatsen waar de
volgende bouwwerken of werken van burgerlijke bouwkunde worden uitgevoerd :
1° graafwerken;
2° grondwerken;
3° funderings- en verstevigingswerken;
4° waterbouwkundige werken;
5° wegenwerken;
6° plaatsing van nutsleidingen, inzonderheid, riolen, gasleidingen, elektriciteitskabels, en tussenkomsten op
deze leidingen, voorafgegaan door andere in deze paragraaf bedoelde werken;
7° bouwwerken;
8° montage en demontage van, inzonderheid, geprefabriceerde elementen, liggers en kolommen;
9° inrichtings- of uitrustingswerken;
10° verbouwingswerken;
11° vernieuwbouw;
12° herstellingswerken;
13° ontmantelingswerken;
14° sloopwerken;
15° instandhoudingswerken;
16° onderhouds-, schilder- en reinigingswerken;
17° saneringswerken;
```

### royal-decree-2001-01-25 p-c991d05c6ff8dd53b9f60246 (context by lk-5c660fc9-e689-480d-b878-5a2caaebc3eb)

```text
§ 3. De in § 1 bedoelde opleiding wordt aan de werknemer verstrekt, indien mogelijk vooraleer de
werkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van één
maand nadat deze werknemer de werkzaamheden heeft aangevat.
De basisveiligheidsopleiding wordt op regelmatige tijdstippen herhaald, tenzij de werkgever kan aantonen dat de
kennis van de werknemers actueel blijft, door middel van regelmatige of continue opleiding en
informatieverstrekking, en door praktijkervaring.
```

### royal-decree-2001-01-25 p-7d9f59110285e28a51b491d7 (cited by lk-5c660fc9-e689-480d-b878-5a2caaebc3eb)

```text
§ 4. In elk geval zorgt de werkgever ervoor dat de werknemers, voorafgaand aan de tewerkstelling op de
bouwplaats, de nodige informatie over de risico's en preventiemaatregelen verbonden aan het werken op een
tijdelijke of mobiele bouwplaats hebben ontvangen en kan hij aantonen dat de werknemers deze informatie wel
degelijk hebben ontvangen en begrepen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-17981b81b30bf843149fd866 (context by lk-5c660fc9-e689-480d-b878-5a2caaebc3eb)

```text
Art. 50ter. [1 De bepaling van artikel 50bis doet geen afbreuk aan de strengere regels of praktijken die van
toepassing zijn:
1° in een bepaalde sector of onderneming;
2° op de werknemers van een opdrachtgever die werkzaamheden verrichten op een tijdelijke of mobiele
bouwplaats die zich bevindt in de inrichting van de opdrachtgever.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### fps-asbestos-faq p-b14af07954ba181225daf47c (context by lk-69ee58be-74b0-4427-bb6b-d565d62f5f0f)

```text
Eerst en vooral: deze vraag is breder dan louter werken met asbest (ze geldt in feite voor alle tijdelijke en mobiele bouwplaatsen): hoe kan een zelfstandige aannemer zonder personeel weten of er nog actoren op de werf komen?
Een goede eerste stap is altijd om aan de opdrachtgever te vragen of de asbestverwijdering deel uitmaakt van een groter project.
Bijvoorbeeld: wanneer een asbesthoudend dak wordt verwijderd, is het logisch dat er daarna een nieuw dak moet worden geplaatst.
De asbestverwijderaar kan dus informeren wie dat nieuwe dak zal plaatsen en of daarbij werknemers worden ingezet. Wanneer alle werken tot één project behoren én er na de asbestverwijdering nog werknemers aanwezig zullen zijn, is Titel 3 van toepassing.
Bovendien, als het zou gaan om sloopwerken van asbest aan een bouwwerk, hebben wij onmiddellijk te maken met een tijdelijke mobiele bouwplaats. Wanneer meerdere aannemers op zo’n bouwplaats actief zijn, tegelijk of na elkaar, moet er een veiligheidscoördinator aangesteld worden, zeker als er werknemers aanwezig zullen zijn. De veiligheidscoördinator zal contact opnemen met de asbestverwijderaar en hem informeren dat er nog werknemers op de werf zullen aanwezig zijn.
Een aannemer die met zijn personeel een nieuw dak komt leggen, zal trouwens ook op de hoogte zijn van de reglementering inzake bouwplaatsen met alle mogelijke risico’s die zich daar kunnen voordoen. Die aannemer zal dan normaal gezien aan de opdrachtgever de vraag stellen wie het dak heeft verwijderd en of er asbest mee gemoeid was.
Dus, de asbestverwijderaar kan zelf de vraag stellen aan de opdrachtgever, bij alle soorten van asbestverwijdering, om zeker te zijn dat er niemand na hem komt of hij kan ervan op de hoogte gebracht worden door een andere partij op de werf.
Het is ook altijd een goede praktijk om de vraag schriftelijk te stellen en het antwoord bij te houden. Dat kan heel eenvoudig via een korte email tijdens de voorbereidingen van de werken. De opdrachtgever kan verklaren dat hij niet van plan is om nog andere werken te laten uitvoeren, of als wel, dat hij niet weet of de volgende aannemer personeel zal meenemen. Hij kan dan ook de contactgegevens van die aannemer doorgeven aan de asbestverwijderaar, dan kan hij zelf bij die persoon informeren .
Wat zijn de termijnen waarbinnen een aanvraag tot erkenning voor asbestverwijdering of een opname in de lijst voor eenvoudige handelingen behandeld worden?
Erkenning : de tijd tussen de indiening van een erkenningsaanvraag en de beslissing om de erkenning al dan niet toe te kennen, bedraagt gemiddeld 3 tot 6 maanden. Deze doorlooptijd is een schatting en hangt af van de volledigheid en complexiteit van de aanvraag.
Opname in de lijst van ondernemingen die sloop- of verwijderingswerkzaamheden mogen uitvoeren door middel van de techniek van de eenvoudige handelingen : de tijd tussen de indiening van de melding en de opname in de lijst bedraagt gemiddeld enkele dagen.
Deze schattingen van doorlooptijd kan u op de website vinden in de procedures voor erkenning en opname in lijsten.
Opleiding
Hoe kan ik opgenomen worden in de lijst van organisatoren van opleidingen en bijscholingen inzake asbestverwijdering?
Via het formulier ‘Melding m.b.t. de opname in de lijst van organisatoren van opleidingen en bijscholingen inzake asbestverwijdering (DOCX, 115.89 KB)’. Vul dit formulier in en stuur het naar het adres dat op het formulier vermeld staat.
Voor werknemers die enkel “eenvoudige handelingen” uitvoeren is een opleiding van 8 uur voldoende; zijn er ook jaarlijkse bijscholingen? Moeten werknemers uit ander EU-landen eenzelfde opleiding volgen?
Jaarlijkse bijscholing is nodig.
Buitenlandse firma’s die in België werken moeten de Belgische regelgeving respecteren. Hun werknemers moeten dus ook de door de Belgische regelgeving verplichte opleiding volgen.
In het buitenland gevolgde opleidingen met equivalente inhoud zijn toegelaten, mits er een bijkomende opleiding wordt verstrekt over de Belgische reglementering (onder de vorm van een bijscholing).
Het koninklijk besluit van 19 december 2025 legt nieuwe eisen op met betrekking tot opleiding. Moeten mijn werknemers opnieuw een basisopleiding volgen, of – wanneer zij minder dan een jaar geleden een bijscholing hebben gevolgd – opnieuw een bijscholing?
```

### fps-asbestos-faq p-f7c58fa66ea5eba14fffd84c (cited by lk-69ee58be-74b0-4427-bb6b-d565d62f5f0f)

```text
Neen. De basisopleiding en de bijscholingen die werden gegeven in het vorige systeem blijven geldig.
Mag ik als externe organisator lesgeven in de lokalen van een bedrijf dat op mij beroep doet om haar werknemers op te leiden?
Ja. Indien je opgenomen bent in de lijst van lijst van organisatoren van opleidingen en bijscholingen inzake asbestverwijdering, en voldoet aan de bepalingen van artikel VI.3-70 van de codex. De lokalen moeten geschikt zijn voor de opleiding, en er moet geschikt lesmateriaal ter plaatse beschikbaar zijn. Voor de praktijkoefeningen betekent dit dat de werkomstandigheden van een bouwplaats voor de sloop of verwijdering van asbest of asbesthoudende materialen kunnen worden gesimuleerd, zonder dat hiervoor asbest of asbesthoudende materialen worden gebruikt: m.a.w. praktijkopleiding op een werf is niet toegelaten. De met toezicht belaste ambtenaren moeten toegang hebben tot deze sites.
Dienen de veiligheidscoördinatoren (die op werven in aanraking kunnen komen met asbest) ook de opleiding van asbest te volgen, zo ja welke dient hiervoor te worden gevolgd?
Werknemers die blootgesteld kunnen worden aan asbest, maar die geen asbest verwijderen kunnen een opleiding intern in het bedrijf volgen. Die opleiding voldoet aan de voorwaarden van art. VI.3-37 van de codex (waaronder afstemming op de taken van de werknemers).
Word ik als een externe organisator beschouwd als ik als asbest-deskundige in mijn eigen bedrijf lesgeef?
Neen.
Diverse praktische vragen
Is het verplicht om de ter beschikking gestelde template te gebruiken voor bijvoorbeeld de melding van de werken, de asbestinventaris, … of mag een bedrijf een eigen template opstellen waarin minimaal dezelfde informatie is opgenomen?
We vragen dat de templates op onze website zo veel mogelijk gebruikt worden, maar in principe kan een onderneming ook een eigen template opstellen. Als zij daarvoor kiest, draagt zij wel de verantwoordelijkheid voor de volledige overeenstemming tussen de gebruikte documenten en de templates die ter beschikking worden gesteld door de FOD Werkgelegenheid (art. I.1-5, § 2 van de Codex over het welzijn op het werk).
In ons bedrijf is er in een lokaal met losgebonden asbest in zeer slechte staat (gedeeltelijk afgebrokkeld). Wat moet daarmee gebeuren?
Indien dit vastgesteld wordt dient de bevoegde preventiedienst, de hiërarchische lijn en de werkgever geïnformeerd te worden.
Dit lokaal moet onmiddellijk worden afgesloten zodat er geen werknemers meer kunnen worden blootgesteld.
Gezien het ernstig en onmiddellijk gevaar van een dergelijke situatie, hebben werknemers het recht deze zone te verlaten zoals bepaald in art. I.2-26 van de codex.
Het beheersprogramma moet geactualiseerd worden zodat er prioriteit gegeven worden aan verwijdering. Het asbest moet zo snel mogelijk verwijderd worden door een erkende verwijderaar.
Hoe worden asbesthoudende vinyltegels verwijderd?
Indien bij de plaatsing van deze tegels geen asbesthoudende lijm werd gebruikt, kunnen deze tegels worden verwijderd volgens de methode van eenvoudige handelingen, op voorwaarde dat aan alle daarbij horende voorwaarden kan worden voldaan.
Zodra de lijm echter wel asbest bevat, moet de verwijdering van zowel de tegels als de bijhorende asbesthoudende lijm plaatsvinden in een hermetisch afgesloten zone.
Verwijdering van asbestbevattende bitumineuze lijm:
De techniek van de eenvoudige behandeling wordt enkel toegepast in geval van werkzaamheden waarbij hechtgebonden asbest wordt verwijderd dat niet beschadigd is, of wanneer er geen zichtbare vrije vezels aanwezig zijn en wanneer de verwijdering geen wijziging van de toestand veroorzaakt .
```

### fps-asbestos-faq p-8136b1120603cd08b80ac256 (context by lk-69ee58be-74b0-4427-bb6b-d565d62f5f0f)

```text
Het beitelen of het verdunnen van de lijm met een chemisch middel brengt echter wel een wijziging van de toestand teweeg.
De verwijdering van bitumineuze lijm die asbest bevat, moet bijgevolg worden uitgevoerd door een erkend bedrijf met behulp van de techniek van een hermetisch afgesloten zone
Verwijdering van tegels die asbest bevatten en die zijn geplaatst met asbestbevattende bitumineuze lijm:
Gelet op het bovenstaande, moet de verwijdering van vinyltegels die asbest bevatten, en geplaatst zijn met asbestbevattende bitumineuze lijm, worden uitgevoerd door een erkend bedrijf met behulp van de techniek van de hermetisch afgesloten zone.
Verwijdering van tegels die asbest bevatten die niet geplaatst werden met asbestbevattende bitumineuze lijm:
De verwijdering van vloerplaten (vinyl) die asbest bevatten maar niet zijn geplaatst met behulp van asbestbevattende bitumineuze lijm, kan echter worden uitgevoerd volgens de techniek van de eenvoudige handelingen, door een onderneming die opgenomen is in de lijst van ondernemingen die sloop- of verwijderingswerkzaamheden mogen uitvoeren door middel van de techniek van de eenvoudige handelingen of door een onderneming, erkend voor sloop- of verwijderingswerkzaamheden waarbij belangrijke hoeveelheden asbest kunnen vrijkomen , onder de voorwaarden zoals vastgelegd in bijlage VI.3-2‑B.
Welke rustpauzes moeten er gerespecteerd worden bij het dragen van een volgelaatsmaker? Worden die pauzes beschouwd als arbeidstijd?
Ja, deze rustpauzes worden beschouwd als arbeidstijd. De frequentie en duur van de rustpauzes wordt bepaald op basis van de resultaten van de risicoanalyse (inclusief informatie i.v.m. beperkingen van de fabrikant indien beschikbaar). Bij deze risicoanalyse moet ook rekening worden gehouden met de invloed van overmatige warmte, e.d. in combinatie met het werken met een volgelaatsmasker (thermische omgevingsfactoren).
Mag bij een fittest de Singh Thattha-techniek gebruikt worden?
Conform de bepalingen van de Codex Boek VI, titel 3 (Asbest) dient de werkgever ervoor te zorgen dat de ademhalingstoestellen individueel aangepast zijn en gaat hij na of ze goed aansluiten, met name door het nauwgezet uitvoeren van de gepaste jaarlijkse fit tests, evenals de gepaste fit checks vóór elk gebruik.
De Singh Thattha-techniek is vernoemd naar een chirurg uit het Verenigd Koninkrijk die een soort van baard-band heeft ontwikkeld die de baard kan bedekken om een gladder oppervlak te creëren voor een masker. Deze techniek is ontwikkeld in Covid 19 periode, door de Sikh-gemeenschap, die omwille van religieuze redenen een baard hebben. Het is ontwikkeld vanuit de ziekenhuissector en voor tandartsen die omwille van praktische redenen niet zomaar een Versaflosysteem met helm kunnen gebruiken (zoals ook in het wetenschappelijk artikel (*) aangehaald). Het gaat dus om een vrij specifieke sector en is ontwikkeld voor een specifieke doelgroep.
De AD TWW aanvaard het gebruik van deze techniek niet bij het gebruik van nauw aansluitende ademhalingsbescherming. Hiervoor kunnen verschillende redenen aangehaald te worden:
De gepubliceerde studies hierrond leveren slechts beperkt bewijs dat een goede afsluiting tegen het gezicht wordt bereikt en behouden blijft, of dat de afsluiting en bescherming voorspelbaar en betrouwbaar is waarbij de werknemer hierdoor voldoende wordt beschermd.
De techniek zelf is in tegenspraak met de bepalingen van de internationale norm (ISO 16975-3:2017 Ademhalingsbeschermingsmiddelen – Selectie, gebruik en onderhoud), waarin in deel 3: ‘Procedures voor het testen van de pasvorm’ staat: “6.3.2 Vreemde voorwerpen – Er mag geen pasvormtest worden uitgevoerd als er vreemde voorwerpen of stoffen aanwezig zijn tussen het afdichtingsvlak van het ademhalingsmasker en het gezicht of de hals”;
De techniek is ook in strijd met de gebruiksaanwijzingen van de fabrikanten van nauwaansluitende maskers met betrekking tot de goede aansluiting.
Het ‘National Institute of Safety & Health’ (NIOSH) en de ‘Health & Safety Executive’ (HSE) uit het VK bevelen deze praktijk ook niet aan.
(*)Under-mask beard cover (Singh Thattha technique) for donning respirator masks in COVID-19 patient care
R. Singh a, *, H.S. Safri a, S. Singh b, B.S. Ubhi c, G. Singh c, G.S. Alg d, G. Randhawa e, S. Gill a
Regelgeving
Codex - Boek VI - Titel 3 – Asbest (PDF, 342.63 KB)
```

### wellbeing-at-work-code-2017 p-2d82f22ddfead13acfa39e12 (context by lk-69ee58be-74b0-4427-bb6b-d565d62f5f0f, lk-b0e1cca2-ab3e-45d3-8946-54669694b528)

```text
Art. VI.3-10.[1 � 1. De werkgever van een onderneming van buitenaf die bij een werkgever, een zelfstandige of een particulier onderhoudswerken of herstellingswerken, verwijderingswerken van materialen of sloopwerken komt uitvoeren treft, vooraleer de werken aan te vatten, alle nodige maatregelen om de materialen te identificeren waarvan vermoed wordt dat ze asbest bevatten.
Wanneer hij deze werken voor een werkgever uitvoert vraagt hij aan deze werkgever de delen van de inventaris, bedoeld in artikel VI.3-4, die relevant zijn voor het vermijden van de blootstelling aan asbest van de personen die de werken uitvoeren, en van andere personen die zich in de nabijheid van deze werkzaamheden bevinden.
Het is hem verboden de werkzaamheden aan te vatten, zolang de relevante delen van de inventaris hem niet ter beschikking zijn gesteld.
Indien er ook maar de geringste twijfel bestaat over de aanwezigheid van asbest in een materiaal of constructie, past hij de bepalingen van deze titel toe.
� 2. Indien tijdens de uitvoering van de werkzaamheden bedoeld in � 1, de aanwezigheid wordt vastgesteld van mogelijk asbesthoudend materiaal dat niet in de inventaris is vermeld, meldt de werkgever van de onderneming van buitenaf dit onmiddellijk aan de opdrachtgever.
De werkgever van de onderneming van buitenaf legt de werkzaamheden stil in alle zones waar, op basis van deze vaststelling, mogelijk niet ge�nventariseerd asbesthoudend materiaal kan voorkomen, en in alle mogelijk gecontamineerde zones. Deze zones worden duidelijk aangegeven en afgebakend overeenkomstig de bepalingen inzake de veiligheids- en gezondheidssignalering van titel 6 van boek III, en er worden gepaste maatregelen genomen om de toegang aan niet bevoegde personen te ontzeggen.
Het is hem verboden de werkzaamheden te hervatten tot dit materiaal is geanalyseerd, de inventaris en het beheersprogramma zijn bijgewerkt [2 , het werkplan, zoals bedoeld in de artikelen VI.3-43 en VI.3-51, indien nodig, is aangepast, en de ter bescherming van de betrokken werknemers adequate maatregelen zijn genomen]2.
Indien er ook maar de geringste twijfel bestaat over de aanwezigheid van asbest in dit materiaal, past hij de bepalingen van deze titel toe.]1
----------
(1)<KB 2023-02-12/02, art. 5, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2025-12-19/29, art. 9, 033; Inwerkingtreding : 22-12-2025>
HOOFDSTUK III. - Beheersprogramma
```

### wellbeing-at-work-code-2017 p-c900bfec86466fd81b3f7f47 (cited by lk-69ee58be-74b0-4427-bb6b-d565d62f5f0f, lk-b0e1cca2-ab3e-45d3-8946-54669694b528)

```text
Art. VI.3-11.� 1. De werkgever die uit de inventaris opmaakt dat er asbest aanwezig is in zijn onderneming, stelt een beheersprogramma op.
Dit programma heeft tot doel de blootstelling aan asbest van de werknemers, die al dan niet behoren tot het personeel van de onderneming, zo laag mogelijk te houden.
Dit programma wordt regelmatig bijgewerkt.
� 2. Het beheersprogramma omvat :
1� een regelmatige beoordeling, minstens eenmaal per jaar, door middel van visuele inspectie van de toestand van het asbest en het asbesthoudend materiaal;
2� de toe te passen preventiemaatregelen;
3� de maatregelen die genomen worden met een overeenkomstige werkplanning wanneer blijkt dat het asbest en het asbesthoudend materiaal in slechte staat verkeert of zich bevindt op plaatsen waar het beroerd of beschadigd kan worden.
[1 Prioriteit wordt toegekend aan de verwijdering van asbesthoudend materiaal. Andere maatregelen, die kunnen inhouden dat het asbesthoudend materiaal wordt gefixeerd, ingekapseld, onderhouden of hersteld, zijn tijdelijk toegelaten indien de risicoanalyse bedoeld in artikel VI.3-15 aantoont dat deze een betere bescherming bieden in afwachting van verwijdering, en indien de verwijdering achteraf niet wordt bemoeilijkt door de toepassing van deze maatregelen.]1
----------
(1)<KB 2025-12-19/29, art. 10, 033; Inwerkingtreding : 22-12-2025>
Art.VI.3-12 .Na advies van de preventieadviseur arbeidsveiligheid en de [1 preventieadviseur-arbeidsarts]1 wordt het beheersprogramma aangepast aan de evolutie van de toestand en wordt het voor advies voorgelegd aan het Comit�.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
HOOFDSTUK IV. - Verbodsbepalingen
```

### wellbeing-at-work-code-2017 p-f7374c7f111037c04ec86788 (context by lk-69ee58be-74b0-4427-bb6b-d565d62f5f0f, lk-b0e1cca2-ab3e-45d3-8946-54669694b528)

```text
Art. VI.3-13. Onder voorbehoud van de toepassing van de bepalingen van bijlage XVII van Verordening (EG) nr. 1907/2006 en van het koninklijk besluit van 23 oktober 2001 zijn de activiteiten die de werknemers aan asbestvezels blootstellen bij de winning van asbest, de vervaardiging en de verwerking van asbestproducten, dan wel de vervaardiging en de verwerking van producten die doelbewust toegevoegde asbest bevatten, verboden.
In afwijking van het eerste lid zijn het behandelen en storten van materialen die afkomstig zijn van sloop- en asbestverwijderingswerken toegelaten.
```

### unemployment-royal-decree-1991 p-b9e0d9e7c15c333cbc355a35 (context by lk-82be730d-22cb-4c07-b5a9-6385be482921)

```text
Art. 45bis. <Ingevoegd bij KB 2006-07-28/33, art. 2; Inwerkingtreding : 01-08-2006> § 1. Een uitkeringsgerechtigde werkloze kan, in afwijking van de artikelen 44, 45 en 46 met behoud van uitkeringen vrijwilligerswerk in de zin van de wet van 3 juli 2005 betreffende de rechten van vrijwilligers uitoefenen, op voorwaarde dat hij dit voorafgaandelijk schriftelijk aangeeft bij het werkloosheidsbureau.
De voorafgaandelijke aangifte vermeldt de identiteit van de werkloze en van de organisatie, de aard, de duur, de frequentie en de plaats van het werk en de toegekende materiële of financiële voordelen. Zij wordt door beide partijen ondertekend.
Deze voorafgaandelijke aangifte kan terzijde geschoven worden wanneer zij door ernstige, nauwkeurige en overeenstemmende vermoedens wordt tegengesproken.
§ 2. De directeur kan de uitoefening van de activiteit verbieden of slechts aanvaarden binnen bepaalde perken indien hij vaststelt dat één of meer van de volgende punten vervuld is :
1° de activiteit niet of niet langer de kenmerken vertoont van vrijwilligerswerk als bedoeld in de voormelde wet;
2° de activiteit gezien haar aard, omvang en frequentie of gezien het kader waarin zij wordt uitgeoefend, niet of niet langer de kenmerken vertoont van een activiteit die in het verenigingsleven gewoonlijk door vrijwilligers wordt verricht;
3° de toegekende materiële of financiële voordelen, overeenkomstig de voormelde wet van 3 juli 2005, of van de fiscale wetgeving, niet geneutraliseerd kunnen worden;
4° de beschikbaarheid voor de arbeidsmarkt van de werkloze beduidend zou verminderen, behalve indien de werkloze vrijgesteld is van de verplichting beschikbaar te zijn voor de arbeidsmarkt.5
Het akkoord van de directeur geldt voor onbepaalde duur, behalve indien :
1° de activiteit volgens de aangifte slechts uitgeoefend wordt gedurende een bepaalde duur, in welk geval het akkoord voor een bepaalde duur geldt;
2° de directeur het noodzakelijk acht na verloop van 12 maanden in functie van de criteria opgenomen in het eerste lid opnieuw na te gaan of de activiteit nog als vrijwilligerswerk kan beschouwd worden, in welk geval de aangifte geldt voor een periode van twaalf maanden. In geval van verdere uitoefening van het vrijwilligerswerk na deze twaalf maanden moet de werkloze een nieuwe aangifte indienen overeenkomstig § 1.
Bij gebrek aan beslissing binnen een termijn van 12 werkdagen na de ontvangst van een volledige aangifte, wordt de uitoefening van de onbezoldigde activiteit met behoud van uitkeringen, geacht aanvaard te zijn.
Een eventuele beslissing houdende een verbod of een beperking, heeft slechts gevolgen voor de toekomst, behalve indien de activiteit niet onbezoldigd was.
De directeur maakt een kopie van zijn beslissing over aan de werkloze en aan de organisatie bedoeld in § 1, tweede lid.
§ 3. Indien de Rijksdienst op eigen initiatief of op vraag van een belanghebbende, op algemene wijze vaststelt dat de betreffende activiteiten beantwoorden aan de definitie van vrijwilligerswerk, dat de uitoefening van de activiteit de beschikbaarheid voor de arbeidsmarkt niet in de weg staat en dat de toegekende materiële of financiële voordelen geen beletsel vormen voor de toekenning van werkloosheidsuitkeringen, dan kan hij op algemene voorafgaandelijke wijze de uitoefening van het vrijwilligerswerk toelaten en vrijstelling van aangifte van de betreffende activiteiten overeenkomstig § 1 verlenen.
```

### unemployment-royal-decree-1991 p-754a243ed6ab447205274a03 (cited by lk-82be730d-22cb-4c07-b5a9-6385be482921)

```text
Art. 46.<KB 2006-07-28/33, art. 3, 154; Inwerkingtreding : 01-08-2006> § 1. Wordt voor de toepassing van artikel 44 inzonderheid als loon beschouwd :
1° het loon gewaarborgd door de wetgeving met betrekking tot de arbeidsovereenkomsten, door een collectieve arbeidsovereenkomst die de onderneming bindt en door de wetgeving betreffende de bezoldiging door een openbare overheid;
2° het loon voor feestdagen, vervangingsdagen van een feestdag en feestdagen of vervangingsdagen tijdens een periode van tijdelijke werkloosheid;
3° het vakantiegeld;
4° de bezoldiging voor een schoolvakantieperiode, ontvangen door de leerkracht, tewerkgesteld in een onderwijsinstelling, opgericht of gesubsidieerd door een Gemeenschap;
5° de vergoeding waarop de werknemer aanspraak kan maken uit hoofde van de beëindiging van de arbeidsovereenkomst, [4 met inbegrip van de vergoedingen in het kader van het niet-concurrentiebeding en van de uitwinningsvergoeding,]4 met uitzondering van de vergoeding wegens morele schade en de vergoeding die toegekend wordt ter aanvulling van de werkloosheidsuitkering;
6° [5 de voordelen die worden toegekend aan de werknemer in het kader van, tijdens of ten gevolge van een opleiding, studies, een stage of een leertijd, ongeacht de betalingswijze en het tijdstip waarop deze voordelen worden toegekend;]5
[3 7° de vergoeding bedoeld in artikel 19, § 1, vijfde lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]3
De Minister kan na advies van het beheerscomité bepalen :
1° het tijdstip waarop de werkloze de dagen gedekt door vakantiegeld of door de bezoldiging bedoeld in het eerste lid, 3° en 4° moet uitputten alsmede de wijze waarop het aantal dagen dat door deze bezoldiging gedekt is wordt berekend;
2° in welke gevallen en onder welke voorwaarden het voordeel bedoeld in het eerste lid, 6°, niet als loon wordt beschouwd.
Voor de toepassing van het eerste lid, 5°, wordt beschouwd als een vergoeding voor morele schade, de vergoeding toegekend ter compensatie van de extra-patrimoniale schade die het gevolg is van een foutief gedrag in hoofde van de gewezen werkgever, en die dus niet in de plaats kan treden van de voordelen toegekend in het kader van een normale ontslagregeling.
Voor de toepassing van het eerste lid, 5°, wordt beschouwd als een vergoeding die toegekend wordt ter aanvulling van de werkloosheidsuitkering, de vergoeding of het gedeelte van de vergoeding, toegekend ingevolge de uitdiensttreding van een onvrijwillig werkloze, indien de navermelde voorwaarden vervuld zijn :
- de vergoeding werd door de partijen niet als opzeggingsvergoeding aangemerkt;
- de vergoeding of het gedeelte van de vergoeding kan niet in de plaats treden van de voordelen toegekend in het kader van een normale ontslagregeling, aangezien deze laatste voordelen daadwerkelijk werden toegekend.
[4 ...]4
§ 2. Voor de toepassing van artikel 44 wordt de werknemer geacht een loon te hebben ontvangen voor de dagen inhaalrust.
De mobiliteitsvergoeding die toegekend wordt aan de werkman die ressorteert onder het paritair comité van het bouwbedrijf, wordt niet als loon beschouwd, indien zij betrekking heeft op een dag waarvoor de werkman die het werk niet kan aanvatten, krachtens de uitvoeringsbesluiten van artikel 27, tweede lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, geen recht heeft op loon.
§ 3. Worden voor de toepassing van artikel 44 niet beschouwd als loon, de inkomsten voortvloeiend uit :
1° een mandaat van gemeenteraadslid of een mandaat van provincieraadslid;
```

### unemployment-royal-decree-1991 p-d7957e4052cbcde3a8e9c21c (cited by lk-82be730d-22cb-4c07-b5a9-6385be482921)

```text
2° een mandaat van lid van een openbaar centrum voor maatschappelijk welzijn;
3° een functie van rechter in sociale zaken;
4° [8 ...]8
5° de voogdij over niet-begeleide minderjarige vreemdelingen zoals bedoeld in het koninklijk besluit van 22 december 2003 tot uitvoering van Titel XIII, Hoofdstuk 6 " Voogdij over niet-begeleide minderjarige vreemdelingen " van de programmawet van 24 december 2002, voor zover de voogdij beperkt blijft tot het equivalent van twee voltijdse voogdijschappen;
[6 6° een mandaat van lid van het bijzonder comité voor de sociale dienst, krachtens het Vlaams decreet over het lokaal bestuur van 22 december 2017;]6
[7 7° een mandaat als lid van een adviesorgaan in de culturele sectoren aangewezen door de gemeenschappen krachtens de decreten die die sectoren regelen, of een mandaat als lid van de Commissie Kunstenaars ingesteld bij de programmawet (I) van 24 december 2002, tot een totaalbedrag van 1225,32 euro per jaar toegekend voor één of meerdere mandaten.
Het mandaat wordt aangegeven volgens de regels bepaald door de Rijksdienst op het ogenblik van de uitkeringsaanvraag of later, uiterlijk op de laatste dag van de kalendermaand die volgt op deze van de eerste uitoefening van het mandaat in de loop van een maand waarvoor een werkloosheidsuitkering wordt gevraagd.
Het bedrag van 1225,32 euro wordt gekoppeld aan de spilindex 103,14, geldend op 1 juni 1999 (basis 1996 = 100), volgens de regels bepaald in artikel 113.]7
[1 § 4. Voor de toepassing van § 1, eerste lid, 5°, wordt de vergoeding waarop de werknemer aanspraak kan maken uit hoofde van de beëindiging van de arbeidsovereenkomst, met uitzondering van de vergoeding wegens morele schade en de vergoeding toegekend ter aanvulling van de werkloosheidsuitkering, geacht een aantal maanden te dekken dat wordt vastgesteld overeenkomstig deze paragraaf.
[3 De door de werkgever verschuldigde bedragen, in voorkomend geval samengeteld]3, exclusief het bedrag dat in voorkomend geval toegekend wordt aan de werknemer in toepassing van de wetgeving inzake jaarlijkse vakantie, en exclusief het bedrag dat betrekking heeft op een eindejaarspremie, wordt gedeeld door het normale loon waarop de werknemer gerechtigd zou zijn voor een tewerkstelling gedurende één maand.
Het voormelde resultaat wordt geproportioneerd indien het bedrag betrekking heeft op een periode waarvoor de werknemer normaal recht zou gehad hebben op één van de hierna vermelde uitkeringen, indien de arbeidsovereenkomst niet ware beëindigd :
1° een onderbrekingsuitkering ingevolge een vermindering van de arbeidsprestaties, voor zover de vergoeding die aan de werknemer verschuldigd is, niet werd berekend op het loon dat vooraf gaat aan de vermindering;
2° de deeltijdse werknemer met behoud van rechten die een inkomensgarantie-uitkering geniet;
3° [2 de vrijwillig deeltijdse werknemer die gedurende de werkhervatting in toepassing van artikel 104, § 1bis, gerechtigd is op een inkomensgarantie-uitkering;]2
4° de deeltijdse werknemer bedoeld in het koninklijk besluit van 30 juli 1994 betreffende het halftijds brugpensioen.
De proportionering geschiedt door het voormelde resultaat :
1° te vermenigvuldigen met de factor Q, zoals bedoeld in artikel 99, 1°, en te delen door de wekelijkse arbeidsduur die voorafging aan de vermindering, in de hypothese bedoeld in het vorige lid, 1°;
2° te vermenigvuldigen met de tewerkstellingsbreuk Q/S, zoals bedoeld in artikel 99, 1° en 2°, die geldt op het tijdstip van de uitdiensttreding in de hypotheses bedoeld in het vorige lid, 2° en 4°;
3° te vermenigvuldigen met Q/(S x n/12), in functie van de tewerkstellingsbreuk Q/S, zoals bedoeld in artikel 99, 1° en 2°, die geldt op het tijdstip van de uitdiensttreding, in de hypotheses bedoeld in het vorige lid, 3°. In dit geval correspondeert "n" met het aantal halve uitkeringen waarop de werknemer gerechtigd is overeenkomstig artikel 103.
De rest van het resultaat van de berekening overeenkomstig de vorige leden wordt omgezet naar een aantal kalenderdagen door vermenigvuldiging met 30, waarbij het resultaat van deze laatste berekening wordt afgerond naar de hogere eenheid.]1
```

### unemployment-royal-decree-1991 p-94f5c05ae0656c9f494f1443 (cited by lk-82be730d-22cb-4c07-b5a9-6385be482921)

```text
[3 § 5. De bepalingen van § 4 zijn van toepassing op de vergoeding bedoeld in § 1, eerste lid, 7°.]3
----------
(1)<KB 2013-05-21/09, art. 1, 215; Inwerkingtreding : 01-04-2013>
(2)<KB 2013-06-07/03, art. 1, 216; Inwerkingtreding : 01-07-2013>
(3)<KB 2013-10-24/02, art. 1, 222; Inwerkingtreding : 01-11-2013>
(4)<KB 2013-12-26/16, art. 1, 223; Inwerkingtreding : 01-11-2013>
(5)<KB 2017-10-08/07, art. 4, 270; Inwerkingtreding : 16-11-2017>
(6)<KB 2019-09-10/03, art. 1, 292; Inwerkingtreding : 01-01-2019>
(7)<KB 2021-12-02/09, art. 1, 300; Inwerkingtreding : 15-12-2021>
(8)<W 2025-07-18/06, art. 115, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-7ca8cf1784f7e5a8fdca5010 (context by lk-82be730d-22cb-4c07-b5a9-6385be482921)

```text
Art. 47. De werknemer die de vergoeding of schadevergoeding waarop hij eventueel aanspraak kan maken wegens beëindiging van zijn arbeidsovereenkomst, niet of slechts gedeeltelijk ontvangen heeft, kan voorlopig uitkeringen genieten gedurende de periode die gedekt zou zijn door deze vergoeding, indien de volgende voorwaarden vervuld zijn:
1° zich ertoe verbinden van zijn werkgever de betaling te eisen, indien nodig langs gerechtelijke weg, van de vergoeding of schadevergoeding waarop hij eventueel recht heeft;
2° zich ertoe verbinden de voorlopig ontvangen uitkeringen terug te storten van zodra hij de vergoeding of de schadevergoeding verkregen heeft;
3° zich ertoe verbinden de Rijksdienst op de hoogte te brengen van elke schuldbekentenis die zijn werkgever doet of van elke gerechtelijke beslissing die wordt genomen met betrekking tot de vergoeding of de schadevergoeding;
4° aan de Rijksdienst de vergoeding of de schadevergoeding, waarvan het recht hem is erkend, over te dragen ten belope van het bedrag van de voorlopig toegekende uitkeringen.
Indien de werknemer binnen het jaar dat volgt op het einde van zijn arbeidsovereenkomst geen rechtsvordering heeft ingesteld bij het bevoegde gerecht ten einde de vergoeding of de schadevergoeding te verkrijgen, wordt hij uitgesloten van het recht op uitkeringen vanaf de datum van de beëindiging van de overeenkomst en voor de periode gedekt door de wettelijke minimum opzeggingstermijnen die gelden in zijn geval.
```

### royal-decree-2001-01-25 p-4b469f829a0567f0f3901665 (context by lk-a75d3fb0-0fbe-41b0-925a-de231cae1166)

```text
Art. 43. § 1. (Een postinterventiedossier wordt opgesteld overeenkomstig de bepalingen van artikel 36.) <KB
2005-01-19/31, art. 34, 004; Inwerkingtreding : 27-01-2005>
```

### wellbeing-at-work-code-2017 p-79646b20a768223b3f102023 (context by lk-a9c68ca8-c641-49b3-bb71-e86c80a19e24)

```text
Art. VI.1-34. Het is verboden berylliumverbindingen te gebruiken bij de fabricage van verlichtingslampen, buislampen en fluorescerende schermen, alsmede bij elektronische buizen.
```

### wellbeing-at-work-code-2017 p-8f1b5c443e8eea0f3617b32a (cited by lk-a9c68ca8-c641-49b3-bb71-e86c80a19e24)

```text
Art. VI.1-35.� 1. Het is verboden bij straalbewerkings- en ontzandingswerkzaamheden zand of andere korrels te gebruiken die meer dan 1% vrij [1 kristallijn]1 siliciumdioxide bevatten.
Voor de toepassing van deze bepalingen wordt verstaan onder :
1� stralen : het met grote snelheid spuiten van korrels van ��n of andere stof op voorwerpen, met het doel het oppervlak ervan te reinigen of te bewerken, met uitzondering van bewerkingen die tot doel hebben er een laag materie op aan te brengen;
2� ontzanden : van aanhangend zand ontdoen door het stralen van voorwerpen.
� 2. [1 Onverminderd de bepalingen van artikel VI.2-4, zijn de straalbewerkings- en ontzandingswerkzaamheden in open lucht, waarbij zand of andere korrels worden gebruikt die meer dan 1 % vrij kristallijn siliciumdioxide bevatten, evenwel niet verboden bij gebruik van straalbewerkingsproc�d�s met inherent watergebruik.]1
� 3. [1 ...]1
----------
(1)<KB 2019-06-17/06, art. 1, 010; Inwerkingtreding : 01-08-2019>
HOOFDSTUK VIII. [1 - Productie en gebruik met interne registratieplicht]1
----------
(1)<KB 2018-02-07/05, art. 4, 003; Inwerkingtreding : 08-03-2018>
```

### wellbeing-at-work-code-2017 p-d3daaf80c2ad935e4bc24e58 (context by lk-a9c68ca8-c641-49b3-bb71-e86c80a19e24)

```text
Art. VI.1-36.[1 Bij productie en gebruik van waterstofcyanide, zijn organische en anorganische cyaanverbindingen en de mengsels die deze stoffen bevatten, en, voor zover deze stoffen en mengsels aan de voorwaarden voldoen om te worden ingedeeld in ��n of meer van de gevarenklassen en categorie�n bedoeld in het tweede lid met ��n of meer van de aldaar vermelde gevarenaanduidingen, als bedoeld in verordening (EG) nr. 1272/2008, neemt de werkgever de gegevens bedoeld in het derde lid op in een register dat ter beschikking wordt gehouden van de met het toezicht belaste ambtenaren.
De gevarenklassen en -categorie�n bedoeld in het eerste lid, zijn de volgende:
a) acute toxiciteit categorie 1,2 of 3 (H300, H301, H310, H311, H330, H331);
b) kankerverwekkendheid categorie 1A of 1B (H350);
c) mutageniteit in geslachtscellen categorie 1A of 1B (H340);
d) voortplantingstoxiciteit categorie 1A of 1B (H360);
e) specifieke doelorgaantoxiciteit bij eenmalige blootstelling categorie 1 (H370);
f) specifieke doelorgaantoxiciteit bij herhaalde blootstelling categorie 1 (H372).
Het in het eerste lid bedoelde register bevat de volgende gegevens:
1� de naam van de stof;
2� de activiteit waarbij de stof wordt gebruikt en het adres waar de activiteit wordt verricht;
3� per werknemer die bij deze activiteit betrokken is, de aard, de graad en de duur van de blootstelling evenals de ten aanzien van die werknemer getroffen preventiemaatregelen;
4� de beschrijving van de in artikel VI. 1-21 bedoelde maatregelen bij ongevallen, incidenten en noodsituaties.]1
----------
(1)<KB 2018-02-07/05, art. 4, 003; Inwerkingtreding : 08-03-2018>
HOOFDSTUK IX. - Gezondheidstoezicht
```

### royal-decree-2001-01-25 p-26bab6f7ae781f263688144a (context by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 61. (Opgeheven) <KB 2005-01-19/31, art. 37, 004; Inwerkingtreding : 27-01-2005>
Adjunct-coördinatoren. <Ingevoegd bij KB 2001-12-19/43, art. 2; Inwerkingtreding : 09-02-2002>
```

### royal-decree-2001-01-25 p-2e1b8eddbbce43ae1fb570d9 (cited by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 62. (§ 1. In afwijking van de bepalingen van de artikelen 8, tweede lid en 19, tweede lid, kunnen personen
op tijdelijke of mobiele bouwplaatsen een coördinator, onder zijn leiding en zijn verantwoordelijkheid, als adjunct
bijstaan, indien zij aan elk van de volgende voorwaarden voldoen :
1° houder zijn van één van de diploma's bedoeld in artikel 56, § 1;
2° geslaagd zijn in het in artikel 58, § 1, 3° bedoeld erkend specifiek examen voor coördinatoren inzake
veiligheid en gezondheid op de tijdelijke of mobiele bouwplaatsen of met vrucht een erkende cursus hebben
beëindigd :
a) hetzij, van aanvullende vorming en een erkende cursusmodule " aanvulling tot coördinator ", bedoeld in artikel
58, § 1, 1°, waarbij de vrijstelling bedoeld in artikel 63 van toepassing is;
b) hetzij, van de specifieke aanvullende vorming voor coördinatoren inzake veiligheid en gezondheid op tijdelijke
of mobiele bouwplaatsen bedoeld in artikel 58, § 1, 2°.
Voor de toepassing van het eerste lid, mogen adjuncten die houder zijn van een bewijs geslaagd te zijn in een
erkend specifiek examen van niveau A of van een bewijs met vrucht een erkende cursus te hebben beëindigd
van, hetzij, de aanvullende vorming van het eerste niveau, hetzij, de specifieke aanvullende vorming van niveau A,
uitsluitend coördinatoren bijstaan die eveneens houder zijn van één van deze bewijzen.) <KB 2001-12-19/43, art.
3, 002; Inwerkingtreding : 02-02-2002>
```

### royal-decree-2001-01-25 p-7d2aebdffb36deb7682291fa (cited by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
§ 2. In afwijking van de bepalingen van artikel 56, § 1, mogen de personen bedoeld in § 1 die een coördinator als
adjunct hebben bijgestaan, na de minimumduur vereist door het tweede lid van deze paragraaf, de functie van
coördinator-ontwerp of van coördinator-verwezenlijking uitoefenen, afhankelijk van de nuttige beroepservaring
Pagina 22 van 37 Copyright Belgisch S taatsblad 18-04-2023
die zij in hun hoedanigheid van adjunct hebben opgedaan inzake de opdrachten van een coördinator-ontwerp,
van een coördinator-verwezenlijking, of van beiden.
Om de functie van coördinator uit te oefenen, wordt de vereiste ervaring als adjunct-coördinator, als volgt
vastgesteld :
1° twee jaar voor de houders van een in artikel 56, § 1, 1° bedoeld diploma;
2° vijf jaar voor de houders van een in artikel 56, § 1, 2° bedoeld diploma;
3° tien jaar voor de houders van een in artikel 56, § 1, 3° bedoeld diploma.
Overgangsmaatregelen. <KB 2005-01-19/31, art. 37, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-3229828eb06091a7070d25c6 (context by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 63. <KB 2001-12-19/43, art. 4, 002; Inwerkingtreding : 02-02-2002> De personen die aan de bepalingen
van de artikelen 56 en 59 voldoen en in staat zijn binnen een termijn van drie jaar na de datum van
inwerkingtreding van dit besluit het bewijs te leveren, bedoeld in artikel 58, § 1, 1°, a, zijn voor de uitoefening van
de functie van coördinator vrijgesteld van het leveren van het bewijs bedoeld in artikel 58, § 1, 1°, b.
In afwijking van de bepalingen van de artikelen 56, § 1, 58, § 3, 5°, a en 58, § 4, 5°, a, mogen de personen die
niet voldoen aan de diplomavereisten, bedoeld in artikel 56, zich binnen een termijn van 3 jaar na de datum van
inwerkingtreding van dit besluit inschrijven voor het volgen van een erkende cursus van specifieke aanvullende
vorming, bedoeld in artikel 58, § 1, 2°, of deelnemen aan een erkend specifiek examen, bedoeld in artikel 58, § 1,
3°, op voorwaarde dat zij voldoen aan de bepalingen van artikel 59 en dat zij het bewijs kunnen leveren te
beschikken over een beroepservaring, bedoeld in artikel 57, van ten minste 15 jaar.
```

### royal-decree-2001-01-25 p-8dc5a8e266dad7e6fb41da6b (context by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
art. 36, 004; Inwerkingtreding : 27-01-2005>
De in vorig lid bedoelde kennisgeving wordt gedaan binnen de vijftien kalenderdagen na de dag van het ongeval
en omvat ten minste volgende elementen :
1° de naam, de voornaam en het adres van het slachtoffer;
2° de datum van het ongeval;
3° het adres van de tijdelijke of mobiele bouwplaats, waar het ongeval zich heeft voorgedaan;
Pagina 18 van 37 Copyright Belgisch S taatsblad 18-04-2023
4° een bondige beschrijving van de opgelopen letsels;
5° een bondige beschrijving van de wijze waarop het ongeval is gebeurd;
6° de vermoedelijke duur van de arbeidsongeschiktheid.
(Voor de toepassing van dit artikel wordt onder ernstig arbeidsongeval verstaan, het ernstig arbeidsongeval
omschreven in artikel 26 van het koninklijk besluit van 27 maart 1998 betreffende het beleid inzake het welzijn
van de werknemers bij de uitvoering van hun werk.) <KB 2005-01-19/31, art. 36, 004; Inwerkingtreding : 27-01-
2005>
Afdeling VII. - Voorwaarden voor de uitoefening van de functie van coördinator.
Onderafdeling I. - (Tijdelijke of mobiele bouwplaatsen met een totale oppervlakte gelijk aan of groter dan 500
m2.) <KB 2005-01-19/31, art. 37, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-d6b91f0492a224ec7ee81bcd (cited by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 55. <Nieuw art. 55 ingevoegd bij KB 2005-01-19/31, art. 37, 004; Inwerkingtreding : 27-01-2005> De
bepalingen van deze onderafdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen met een totale
oppervlakte gelijk aan of groter dan 500 m2.
Basisvorming en nuttige beroepservaring. <Ingevoegd bij KB 2005-01-19/31, art. 37; Inwerkingtreding : 27-01-
2005>
```

### royal-decree-2001-01-25 p-36c7df92215318a0b2340204 (context by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 56. § 1. De personen die de functie van coördinator willen uitoefenen op een tijdelijke of mobiele bouwplaats
waar een veiligheids- en gezondheidsplan vereist is in toepassing van artikel 26, § 1 of § 2, moeten het bewijs
kunnen leveren dat zij voldoen aan de volgende vereisten inzake nuttige beroepservaring en diploma's :
1° twee jaar beroepservaring voor de houders van een diploma van ingenieur of een einddiploma van het hoger
technisch onderwijs van universitair niveau of van het hoger technisch of kunstonderwijs van het lange type;
2° vijf jaar beroepservaring voor de houders van een einddiploma van het hoger technisch onderwijs van het
korte type;
3° tien jaar beroepservaring voor de houders van een diploma van het hoger secundair onderwijs.
```

### royal-decree-2001-01-25 p-913872b327d5a9814302c3ad (context by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 65bis. <Ingevoegd bij KB 2005-01-19/31, art. 37, 14°, 004; Inwerkingtreding : 27-01-2005> De bepalingen
van deze onderafdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen met een totale oppervlakte
kleiner dan 500 m2.
Pagina 23 van 37 Copyright Belgisch S taatsblad 18-04-2023
Tijdelijke of mobiele bouwplaatsen waarvoor de medewerking van een architect wettelijk vereist is. <Ingevoegd
bij KB 2005-01-19/31, art. 37, 14°, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-0f4606835126f87e9d3f74f4 (cited by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 65ter. <Ingevoegd bij KB 2005-01-19/31, art. 37, 14°, 004; Inwerkingtreding : 27-01-2005> § 1. Voor de
tijdelijke of mobiele bouwplaatsen waarvoor de medewerking van een architect wettelijk vereist is, wordt de
functie van coördinator-ontwerp en van coördinator-verwezenlijking uitgeoefend door personen die voldoen aan
de voorwaarden van de onderafdeling I, (de certificatie uitgezonderd en) met dien verstande dat de personen
bedoeld in artikel 56, § 2, slechts deze functies mogen uitoefenen op bouwplaatsen waar geen werkzaamheden
uitgevoerd worden opgesomd in artikel 26, § 1 en waarvan de omvang kleiner dan de omvang gedefinieerd in
```

### royal-decree-2001-01-25 p-7092f955a5290a0809fe068b (cited by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
artikel 26, § 2. <KB 2006-03-22/45, art. 9, 006; Inwerkingtreding : 22-04-2006>
```

### royal-decree-2001-01-25 p-0e98fc6e754304c9ea7b8e16 (context by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
§ 2. Zonder afbreuk te doen aan de verantwoordelijkheden van de verschillende tussenkomende partijen, zien
de (opdrachtgevers) erop toe dat de verschillende tussenkomende partijen samenwerken en hun activiteiten
coördineren, teneinde aan de coördinator de bevoegdheid, de middelen en de informatie te verzekeren, nodig
voor de goede uitvoering van zijn opdrachten.<KB 2005-01-19/31, art. 7, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-471abab28fdb1cc188d0a930 (cited by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 8. De aangeduide coördinator-ontwerp kan bijgestaan worden door één of meerdere adjuncten.
Deze adjuncten zijn voor het vervullen van hun opdracht onderworpen aan dezelfde bepalingen als de
coördinator-ontwerp.
```

### royal-decree-2001-01-25 p-9f9e4f0e979d8de52f1c6fef (context by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 9. <KB 2005-01-19/31, art. 8, 004; Inwerkingtreding : 27-01-2005> De aanstelling van de coördinator-
ontwerp maakt het voorwerp uit van een schriftelijke overeenkomst, gesloten tussen deze coördinator en de
Pagina 8 van 37 Copyright Belgisch S taatsblad 18-04-2023
opdrachtgevers.
Wanneer de coördinator-ontwerp een werknemer is van een opdrachtgever, maakt zijn aanstelling het
voorwerp uit van een document dat door de coördinator en deze opdrachtgever is ondertekend en, in de
gevallen van meerdere opdrachtgevers, tevens van een schriftelijke overeenkomst gesloten tussen de werkgever
van de coördinator en de andere opdrachtgevers.
```

### royal-decree-2001-01-25 p-b710cc6b390a169c526b72e5 (context by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 18. De functies van coördinator-ontwerp en van coördinator-verwezenlijking mogen door een zelfde
persoon vervuld worden.
```

### royal-decree-2001-01-25 p-63c7c0348ca4aa4489acd35d (cited by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 19. De aangeduide coördinator-verwezenlijking kan bijgestaan worden door één of meerdere adjuncten.
Deze adjuncten zijn voor het vervullen van hun opdracht onderworpen aan dezelfde bepalingen als de
coördinator-verwezenlijking.
```

### royal-decree-2001-01-25 p-4d9deb5d2b9167ced6f4fabe (context by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 20. <KB 2005-01-19/31, art. 14, 004; Inwerkingtreding : 27-01-2005> De aanstelling van de coördinator-
verwezenlijking maakt het voorwerp uit van een schriftelijke overeenkomst, gesloten tussen deze coördinator en
de opdrachtgevers.
Wanneer de coördinator-verwezenlijking een werknemer is van een opdrachtgever, maakt zijn aanstelling het
voorwerp uit van een document dat door de coördinator en deze opdrachtgever is ondertekend en, in de
gevallen van meerdere opdrachtgevers, tevens van een schriftelijke overeenkomst gesloten tussen de werkgever
van de coördinator en de andere opdrachtgevers.
```

### royal-decree-2001-01-25 p-3d77d0624c7c5b29482aa6be (context by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
§ 2. In afwijking van de bepalingen van § 1 mag de functie van coördinator-verwezenlijking uitgeoefend worden
door personen die aan de volgende voorwaarden voldoen :
1° op een tijdelijke of mobiele bouwplaats bedoeld in artikel 26, § 1, of artikel 26, § 2, voldoen zij aan de
bepalingen van artikel 65quater, § 2;
2° op een tijdelijke of mobiele bouwplaats bedoeld in artikel 26, § 3, voldoen zijn aan de bepalingen van artikel
65quater, § 2 of artikel 65quinquies.
Tijdelijke of mobiele bouwplaatsen waarvoor de medewerking van een architect wettelijk niet vereist is.
<Ingevoegd bij KB 2005-01-19/31, art. 37, 14°, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-e8766fc70822f688ad426252 (cited by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 65quater. <Ingevoegd bij KB 2005-01-19/31, art. 37, 14°, 004; Inwerkingtreding : 27-01-2005> § 1. Op de
tijdelijke of mobiele bouwplaatsen waarvoor de medewerking van een architect wettelijk niet vereist is en waar
ofwel werkzaamheden uitgevoerd worden opgesomd in artikel 26, § 1, ofwel de omvang van de werkzaamheden
ten minste gelijk is aan de omvang gedefinieerd in artikel 26, § 2, wordt de functie van coördinator-ontwerp en
van coördinator-verwezenlijking uitgeoefend door de personen bedoeld in artikel 65ter, § 1, met uitzondering van
de personen bedoeld in artikel 56, § 2.
```

### royal-decree-2001-01-25 p-1c89fb9740f93ddd442484ba (context by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
§ 2. In afwijking van de bepalingen van § 1 mag de functie van coördinator-ontwerp en van coördinator-
verwezenlijking uitgeoefend worden door de natuurlijke persoon die één van de betrokken bouwdirecties belast
met de uitvoering leidt, of door één van zijn werknemers, indien aan de volgende voorwaarde voldaan is :
1° de persoon die de functie van coördinator uitoefent moet het bewijs kunnen leveren dat hij voldoet aan de
volgende vereisten en, wat betreft c), levert naast de werknemer ook de natuurlijke persoon van de werkgever
dit bewijs :
a) ten minste tien jaar nuttige beroepservaring bezitten inzake de soorten werken, bedoeld in artikel 26, § 1,
waarvoor de functie van coördinator wordt uitgeoefend, alsook kennis van de uitvoerings- en
risicopreventietechnieken van de andere werken die het voorwerp van dezelfde coördinatieopdracht uitmaken;
b) gedurende ten minste vijf jaar een onderneming hebben geleid die één of meer van de in artikel 2, § 1,
bedoelde werken als voorwerp had, of een even lange praktische beroepservaring bezitten in verband met de
leiding van een tijdelijke of mobiele bouwplaats of met het beheer en de opvolging van de werken op zulke
bouwplaats;
c) gedurende de in punt b) bedoelde periode, of, gedurende de laatste vijf jaar op de tijdelijke of mobiele
bouwplaatsen waar hij de functie van coördinator heeft uitgeoefend, en wegens inbreuken op de voorschriften
betreffende het welzijn van de werknemers bij de uitvoering van hun werk, niet het voorwerp hebben uitgemaakt
van :
- hetzij, een definitief geworden veroordeling;
- hetzij, een administratieve geldboete;
- hetzij, een niet vernietigd bevel tot stopzetting der werken in toepassing van de bepalingen van artikel 3 van de
```

### royal-decree-2001-01-25 p-fe5b462100e76de2a78c8a2f (context by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
dat hij aan één of meer van de voorwaarden niet langer beantwoordt.
Pagina 24 van 37 Copyright Belgisch S taatsblad 18-04-2023
Bij de uitoefening van haar in vorig lid opgedragen taak, kan de Algemene Directie een aannemer horen op het
kantoor van haar buitendienst, bevoegd voor de hoofdzetel van de aannemer.
De aannemer die van de lijst is verwijderd om reden van een onverenigbaarheid met één of meer van de onder
1° opgesomde voorwaarden, kan slechts opnieuw in de lijst opgenomen worden, na het indienen van een nieuwe
aanvraag na afloop van de termijn vermeld in de voorwaarde die de reden vormde van de verwijdering.
```

### royal-decree-2001-01-25 p-e0d7bb72320a1928f7dde419 (cited by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 65quinquies. <Ingevoegd bij KB 2005-01-19/31, art. 37, 14°, 004; Inwerkingtreding : 27-01-2005> Op de
tijdelijke of mobiele bouwplaatsen waarvoor de medewerking van een architect wettelijk niet vereist is, waar geen
werkzaamheden uitgevoerd worden opgesomd in artikel 26, § 1 en waarvan de omvang kleiner is dan de omvang
gedefinieerd in artikel 26, § 2, wordt de functie van coördinator-ontwerp en van coördinator-verwezenlijking
uitgeoefend door :
1° hetzij een persoon bedoeld in artikel 65ter, § 1;
2° hetzij een persoon bedoeld in artikel 65quater, § 2;
3° hetzij de persoon die één van de betrokken bouwdirecties belast met de uitvoering leidt, op voorwaarde dat
hij in staat is om een attest voor te leggen dat algemeen door de bouwsector aanvaard wordt als bewijs dat hij
met gunstig gevolg een opleiding heeft beëindigd van ten minste 12 uur, de duur van het examen inbegrepen,
betreffende de maatregelen, de technieken en de regelgeving inzake de veiligheid en de gezondheid op de
tijdelijke of mobiele bouwplaatsen.
Onderafdeling III. - Voorwaarden geldend voor alle coördinatoren inzake veiligheid en gezondheid op tijdelijke of
mobiel bouwplaatsen. <Ingevoegd bij KB 2005-01-19/31, art. 37, 15°, 004; Inwerkingtreding : 27-01-2005>
Burgerlijke aansprakelijkheidsverzekering. <Ingevoegd bij KB 2005-01-19/31, art. 37, 15°, 004;
Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-3c00d35ecc1ad58212fc7ae8 (context by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 65sexies.
<Opgeheven bij W 2019-05-09/16, art. 21, 011; Inwerkingtreding : 01-07-2019>
Bijscholing. <Ingevoegd bij KB 2005-01-19/31, art. 37, 15°, 004; Inwerkingtreding : 27-01-2005>
```

### wellbeing-at-work-code-2017 p-a951546ba7c47a5e220f9a98 (cited by lk-b0e1cca2-ab3e-45d3-8946-54669694b528)

```text
Art. VI.3-14.Het gebruik van mechanische werktuigen met grote snelheid, hogewaterdrukreinigers, luchtcompressoren, schuurschijven, en slijpmachines voor het bewerken, snijden of schoonmaken van objecten of ondergronden in asbesthoudend materiaal of bekleed met asbesthoudend materiaal, of voor het verwijderen van asbest, is verboden.
Het gebruik van droge straalmiddelen voor dezelfde werkzaamheden is eveneens verboden.
[1 In afwijking van het eerste en tweede lid mogen werktuigen die bij gebruik fijne deeltjes vormen uitsluitend gebruikt worden voor de verwijdering van asbesthoudende toepassingen zoals bedoeld in hoofdstuk X, afdeling 5 van deze titel indien de volgende voorwaarden vervuld zijn:
1� het werktuig is uitgerust met ge�ntegreerde afzuiging met absoluutfilter, aangebracht door de fabrikant, die de verspreiding van vezels maximaal beperkt;
2� de gebruiksaanwijzing van de fabrikant wordt gevolgd;
3� uit de risicoanalyse blijkt dat het gebruik van dit gereedschap een betere bescherming van de werknemers garandeert dan elk ander werktuig;
4� de afwijking en de omstandige motivering ervan zijn opgenomen in de melding bedoeld in art. VI.3-27.]1
----------
(1)<KB 2025-12-19/29, art. 11, 033; Inwerkingtreding : 22-12-2025>
HOOFDSTUK V. - Risicoanalyse
```

### wellbeing-at-work-code-2017 p-0a5742afa6b430aa41ef3eab (context by lk-b0e1cca2-ab3e-45d3-8946-54669694b528)

```text
Art. VI.3-15. Bij alle werkzaamheden waarbij het gevaar van blootstelling aan asbest kan bestaan, wordt het risico beoordeeld, ten einde de aard, de mate en de duur van de blootstelling van de werknemers aan asbest vast te stellen.
Deze risicoanalyse wordt uitgevoerd volgens de bepalingen van artikel VI.2-3.
```

### fps-asbestos-faq p-a7d0cc0dfef8d6f3972b62e3 (context by lk-b0e1cca2-ab3e-45d3-8946-54669694b528)

```text
Indien u als zelfstandige loodgieter/elektricien/bouwvakker/klusjesman/ ... in een bedrijf een opdracht gaat uitvoeren, is de werkgever van dat bedrijf verplicht u te informeren over de risico’s, en over de maatregelen die in dat bedrijf genomen worden om het welzijn van de werknemers te beschermen. U moet rekening houden met deze risico’s en de in het bedrijf geldende beschermingsmaatregelen ook naleven.
De werken mogen niet gestart worden zolang de relevante delen van de inventaris niet ter beschikking zijn gesteld.
Inventaris en beheersprogramma
Moet er altijd een inventaris worden opgemaakt? Wie moet dat doen?
Inventaris
De werkgever is verplicht een inventaris te laten opmaken van al het asbest en alle asbesthoudende materialen in alle delen van de gebouwen, met uitzondering van de moeilijk bereikbare gedeelten die onder normale omstandigheden geen blootstelling aan asbest kunnen veroorzaken. Daarnaast worden ook de asbestbevattende arbeidsmiddelen en beschermingsmiddelen op de arbeidsplaats in deze inventaris vermeld. De asbestinventarisverplichting voor werkgevers bestaat sinds 1995.
Voor het opstellen of uitbreiden van de inventaris moet de werkgever een beroep doen op een expert-asbestinventariseerder, namelijk:
een bevoegd persoon van een laboratorium dat erkend is voor de identificatie van asbestvezels in materialen, met actuele en grondige kennis van asbestmaterialen, toepassingen in gebouwen en technische installaties, en risicobeheersmaatregelen bij monsterneming;
een preventieadviseur gespecialiseerd in arbeidshygiëne, met dezelfde vereiste kennis en expertise;
een persoon die op basis van andere regelgeving, waaronder gewestelijke regelgeving (bijvoorbeeld een OVAM-asbestdeskundige), bevoegd is om asbest te inventariseren.
Een asbestinventaris mag intern worden opgesteld, op voorwaarde dat de inventariseerder onder één van bovenstaande categorieën valt.
Inventarissen die werden opgesteld vóór het in werking treden van het KB van 19 december 2025, blijven geldig.
Voor gebouwen die na 2001 zijn gebouwd, volstaat doorgaans een correcte vermelding van het bouwjaar om aan te tonen dat er bij de constructie geen asbesthoudende materialen werden gebruikt. Indien zich in het gebouw ook geen asbestverdachte arbeidsmiddelen of objecten bevinden, is geen verdere actie vereist.
In de thematische toelichting vindt u meer informatie over het beheer en de opvolging van de inventaris, en de bouwjaargebonden proportionaliteit.
Beheersprogramma
Wanneer uit deze inventaris blijkt dat er asbest in de onderneming aanwezig is, stelt de werkgever een beheersprogramma op. Dit programma heeft tot doel de blootstelling aan asbest van de werknemers, die al dan niet behoren tot het personeel van de onderneming, zo laag mogelijk te houden. Het beheersprogramma omvat: een regelmatige beoordeling, minstens eenmaal per jaar, door middel van visuele inspectie van de toestand van het asbest en het asbesthoudend materiaal; de toe te passen preventiemaatregelen; de maatregelen die genomen worden met een overeenkomstige werkplanning wanneer blijkt dat het asbesthoudend materiaal in slechte staat verkeert of zich bevindt op plaatsen waar het beroerd of beschadigd kan worden (b.v. verwijderen, fixeren, inkapselen, onderhouden, herstellen of). De prioriteit moet liggen bij verwijdering.
Ik ben aannemer en ga een privéwoning renoveren. Mogen mijn werknemers de werken zonder meer starten?
Neen. Een werkgever die bij een particulier onderhoudswerken of herstellingswerken, verwijderingswerken van materialen of sloopwerken komt uitvoeren treft, vooraleer de werken aan te vangen, alle nodige maatregelen om de materialen te identificeren waarvan vermoed wordt dat ze asbest bevatten. Het gaat dan wel enkel over de materialen die blootstelling voor de werknemers kunnen veroorzaken (bijvoorbeeld: bij de verwijdering van een asbestdak hoeft geen inventaris van het hele gebouw te worden opgesteld).
Er zijn twee mogelijkheden:
Duidelijk afgebakende werkzaamheden aan welomlijnde structuren, uitgevoerd door vakmensen die gespecialiseerd zijn in die structuren . Voorbeeld: verwijdering van een asbestverdacht dak.
```

### fps-asbestos-faq p-90de5414319118468b365f02 (cited by lk-b0e1cca2-ab3e-45d3-8946-54669694b528)

```text
Indien beschikbaar kunnen identificaties, opgesteld in uitvoering van gewestelijke milieuregelgeving, worden gebruikt.
Men kan ook nagaan of er een post-interventie-dossier bouw ter beschikking is en of hier informatie m.b.t. asbest in terug te vinden is (Koninklijk Besluit van 25 januari 2001 betreffende de tijdelijke of mobiele bouwplaatsen, artikelen 34 t.e.m. 36 (en 36bis).
Men kan aannemen dat een aantal particulieren die (nog) niet over een asbestinventaris beschikken het dak vooraf laten analyseren (bij een erkend asbestlaboratorium) om zekerheid te krijgen over de aard van het materiaal, gezien de hogere kost van asbestverwijdering.
ndien er geen twijfel is:
omdat het overduidelijk om een asbesthoudende toepassing gaat, dan wordt het als asbesthoudend verwijderd;
omdat het gebouw dateert van na 2001 en geen asbest bevat, dan zijn er geen asbestmaatregelen nodig.
In geval van twijfel dan dienen de betrokken toepassingen geïnventariseerd worden door een expert inventariseerder. De aannemer kan voor deze identificatie zelf een beroep doen op een erkend laboratorium voor de analyse van asbest in materialen (opgenomen in definitie expert-inventariseerder).
Grotere of complexere renovaties/afbraakwerken waarbij meerdere structuren of uiteenlopende materialen worden beroerd .
Indien beschikbaar kunnen identificaties, opgesteld in uitvoering van gewestelijke milieuregelgeving, worden gebruikt.
Indien niet, moet voorafgaand aan de werken een erkend asbestinventariseerder aangesteld worden om de delen van het gebouw waar interventies zullen gebeuren te inventariseren.
Vallen ook monsternemers (als deeltaak van de asbestinventariseerders) onder de bepalingen van de eenvoudige handelingen en de desbetreffende maatregelen?
Neen. Een monstername in het kader van een asbestinventaris heeft uitsluitend tot doel vast te stellen of het betrokken materiaal al dan niet asbest bevat. Het betreft een diagnostische handeling waarbij slechts zeer beperkte hoeveelheden materiaal worden verwijderd. Dit vormt geen verwijderingsactiviteit in de zin van hoofdstuk X van titel 3 van boek VI van de codex. De algemene bepalingen van deze titel zijn wél van toepassing op werkzaamheden die dergelijke monsternames omvatten.
Verbodsbepalingen
Mag mos verwijderd worden van daken met asbestcementen golfplaten of leien?
Veel asbesthoudende daken op basis van asbestcement golfplaten of leien hebben hun levensduur van 30 tot 50 jaar reeds bereikt of overschreden en zijn verweerd onder invloed van de weersomstandigheden. Door uitloging van de cementmatrix door de weerselementen kunnen asbestvezels losraken of uit de matrix worden verwijderd. Zelfs het gebruik van water met een gewone tuinslang bij het reinigen kan leiden tot het vrijstellen van zeer kleine druppeltjes van de spuitnevel die asbestvezels bevatten en dit kan ook leiden tot contaminatie van oppervlakken in de omgeving met asbestvezels.
Asbestcementdaken zijn vaak begroeid met mos en korstmossen. Mos- en korstmosgroei kan ook de vezelvrijgave beperken. Door laboratoriumanalyses worden regelmatig vezels in mos aangetroffen. Het verwijderen van mos kan juist vezels losmaken en verspreiden. Om de mogelijke blootstelling aan asbestvezels te beperken dient verwijderen van het mos vermeden te worden. De beste oplossing is om asbestcementdaken te verwijderen en zeker niet te reinigingen en opnieuw in te kapselen door het aanbrengen van een coating. Immers, bij het beheer van asbesthoudende materialen dient prioriteit gegeven te worden aan verwijdering, zoals bepaald in artikel VI.3-11 van de codex.
Moet een dak van asbestcement (golfplaten/leien) dat niet zichtbaar beschadigd is verwijderd worden?
Dergelijk dak moet niet onmiddellijk verwijderd worden. Echter, veel asbestcementen daken (golfplaten of leien) hebben hun levensduur van 30 tot 50 jaar reeds bereikt of overschreden en zijn verweerd onder invloed van de weersomstandigheden. Door uitloging van de cementmatrix door de weerselementen kunnen asbestvezels losraken of uit de matrix worden verwijderd.
Dit dak moet in de asbestinventaris vermeld worden, en er moet een jaarlijkse visuele inspectie plaatsvinden van de toestand van het dak. De werknemers moeten op de hoogte zijn van de aanwezigheid van asbest en weten dat bepaalde manipulaties blootstelling aan asbest kunnen veroorzaken en preventiemaatregelen vereisen.
In het beheersplan moeten maatregelen worden vermeld die genomen worden met een overeenkomstige werkplanning wanneer blijkt dat het asbest en het asbesthoudend materiaal in slechte staat verkeert of zich bevindt op plaatsen waar het beroerd of beschadigd kan worden. Hierbij wordt prioriteit toegekend aan de verwijdering van asbesthoudend materiaal.
```

### fps-asbestos-faq p-2a17b2c439684ba793cd5277 (context by lk-b0e1cca2-ab3e-45d3-8946-54669694b528)

```text
Melding
Moet de jaarlijkse melding voor asbestinventariseringswerkzaamheden, metingen van de asbestvezelconcentratie in de werkplaatsatmosfeer, analyses van asbest in materialen en ontvangst en/of verwerking van asbestafval in recyclagefaciliteiten in het kader van Art. VI.3-27, § 3 gebeuren t.o.v. alle regionale directies waar mogelijke activiteiten plaatsvinden?
Neen.
Het volstaat om de jaarmelding te richten aan één regionale directie van Toezicht op het Welzijn op het Werk, namelijk die waar de sociale zetel van uw onderneming gevestigd is.
Metingen
Wie kan de blootstelling aan asbest meten? Kan ik een meting aanvragen en over de resultaten ervan geïnformeerd worden?
De werkgever is verantwoordelijk voor de meting van de blootstelling aan asbest. Hij doet daarvoor een beroep op een erkend laboratorium. Vanaf 21 december 2029 zal dit een erkend en geaccrediteerd laboratorium moeten zijn.
Werknemers krijgen inzage in de resultaten van de verrichte metingen en krijgen uitleg over de betekenis ervan.
Wanneer u zich afvraagt of er metingen moeten gebeuren, kan u zich in eerste instantie via uw hiërarchische lijn informeren.
Indien dat geen bevredigend resultaat oplevert, kan u zich wenden tot het Comité voor preventie en bescherming op het werk van uw bedrijf (of, indien dat er niet is, de vakbondsafvaardiging), of tot de diensten voor Preventie en Bescherming op het werk, die allen betrokken zijn bij het risicobeheersingssysteem in uw bedrijf en u steeds over de resultaten van de risicoanalyse kunnen inlichten.
In het geval u na contact met bovengenoemde instanties nog twijfels hebt, kan u met uw vragen steeds terecht bij de regionale directie van het Toezicht op het Welzijn op het Werk die bevoegd is voor uw werkgever.
Is het toegestaan om voor luchtmetingen op asbestvezels de monsternemingen te laten uitvoeren door de Externe Preventiedienst, indien de analyse van de monsters gebeurt door een erkend laboratorium?
Neen, titel 3 betreffende asbest van boek VI van de codex (art. VI.3-2, 7°) zegt duidelijk dat de meting bestaat uit de monsterneming, de analyse, en de berekening van het resultaat.
Wanneer een meting door een erkend laboratorium vereist is wil dat dus zeggen dat datzelfde labo de monsterneming moet uitvoeren.
Asbestverwijdering: Eenvoudige handelingen
Hoe kan ik opgenomen worden in de lijst van ondernemingen die sloop- of verwijderingswerkzaamheden mogen uitvoeren door middel van de techniek van de eenvoudige handelingen?
Via het formulier ‘Melding m.b.t. de opname in de lijst van ondernemingen die sloop- of verwijderingswerkzaamheden mogen uitvoeren door middel van de techniek van de eenvoudige handelingen (DOCX, 105.54 KB)’. Vul dit formulier in en stuur het naar het adres dat op het formulier vermeld staat.
Moet een onderneming die op de lijst voor eenvoudige handelingen wil komen ook over een kwaliteitsborgingssysteem beschikken?
Een dergelijke onderneming moet niet over een formeel kwaliteitssysteem beschikken; de naleving van het referentieel in bijlage VI.4-2 garandeert een bepaalde kwaliteitsgarantie.
Verwijderen van hechtgebonden asbest binnenshuis (asbestcement) vastgehecht d.m.v. schroeven: mag dat volgens de techniek van de eenvoudige handelingen gebeuren?
```

### wellbeing-at-work-code-2017 p-152c44d500d1e55349e29c46 (context by lk-c5c9cb77-6b37-473d-b6a5-efad3d3aefb1)

```text
Art. NI.4-4.
<Opgeheven bij KB 2024-05-12/20, art. 132, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-0d91a586090a13282ae8e79e (cited by lk-c5c9cb77-6b37-473d-b6a5-efad3d3aefb1)

```text
Art. NI.4-5. [1 Bijlage I.4-5.
FREQUENTIE EN INHOUD VAN HET PERIODIEK GEZONDHEIDSTOEZICHT
Principes
Deze bijlage bepaalt hoe het periodiek gezondheidstoezicht eruitziet voor de werknemers die hieraan onderworpen zijn als gevolg van de risico's waaraan zij blootgesteld zijn tijdens de uitvoering van hun werk, zoals omschreven in de codex over het welzijn op het werk.
Het periodiek gezondheidstoezicht bestaat uit:
1. Een periodieke gezondheidsbeoordeling die uitsluitend door de preventieadviseur-arbeidsarts mag gebeuren (art. I.4-30, � 1, 1� ): de frequentie hiervan wordt vastgelegd per risico in onderstaande tabel.
2. in functie van het risico waaraan de werknemer wordt blootgesteld, wordt deze periodieke gezondheidsbeoordeling aangevuld met aanvullende medische handelingen (art. I.4-30, � 1, 2� ), die in voorkomend geval gerichte onderzoeken en tests omvatten, die worden uitgevoerd door de preventieadviseur-arbeidsarts, of door verpleegkundig personeel onder verantwoordelijkheid van de preventieadviseur-arbeidsarts, en waarvan de resultaten door de preventieadviseur-arbeidsarts ge�nterpreteerd moeten worden. De minimale aanvullende medische handelingen en hun frequentie worden vastgelegd in onderstaande tabel, en vinden plaats:
a. Voorafgaand aan de gezondheidsbeoordeling (*): hetzij onmiddellijk voorafgaand aan de gezondheidsbeoordeling, hetzij enige tijd vooraf, maar in elk geval op het meest geschikte moment van de dag/week/jaar voor het uitvoeren van deze handelingen in functie van het risico. In elk geval mag er geen (te) lange periode verstrijken tussen het uitvoeren van de voorafgaande aanvullende medische handelingen en de gezondheidsbeoordeling (bv. 1 of 2 weken, max. 1 maand). Als de resultaten van de aanvullende medische handelingen (nog) niet bekend zijn tijdens de gezondheidsbeoordeling en deze vertonen een ongewoon resultaat, dan neemt de preventieadviseur-arbeidsarts contact op met de betrokken werknemer om na te gaan of een gezondheidsbeoordeling noodzakelijk is.
b. Tussentijds in de periode tussen twee periodieke gezondheidsbeoordelingen (**), d.w.z. dat er voldoende tijd moet zitten tussen de periodieke gezondheidsbeoordeling (die in de tabel wordt aangeduid als X) en de tussentijdse aanvullende medische handeling (die plaatsvindt 6, 12, 24 enz. maanden na X, conform de tabel), wat toelaat om de evolutie van de gezondheidstoestand van de werknemer van nabij op te volgen. De resultaten van de tussentijdse aanvullende medische handelingen moeten worden beoordeeld door de preventieaviseur-arbeidsarts: als deze resultaten ongewoon zijn of als de werknemer erom vraagt, moet de preventieadviseur-arbeidsarts de werknemer contacteren om na te gaan of een gezondheidsbeoordeling noodzakelijk is. Deze (eventuele) tussentijdse gezondheidsbeoordeling wijzigt de frequentie van gezondheidsbeoordelingen niet.
De bepalingen van deze bijlage doen geen afbreuk aan de mogelijkheid voor de werknemer om aan de preventieadviseur-arbeidsarts een spontane raadpleging te vragen overeenkomstig artikel I.4-37. Zij doen evenmin afbreuk aan de verplichtingen van de werkgever bedoeld in artikel I.4-4, � 2.
Uit de gezondheidsbeoordeling kan volgen dat er preventiemaatregelen nodig zijn. Deze preventiemaatregelen kunnen de gezondheid van de werknemers betreffen, maar kunnen ook betrekking hebben op het ergonomisch of psychosociaal welzijn van de werknemers, in welk geval zij geen deel uitmaken van het gezondheidstoezicht noch dit vervangen.
BELANGRIJK: overeenkomstig artikel I.4-32, � 3, kan de preventieadviseur-arbeidsarts, in afwijking van de frequentie bedoeld in onderstaande bijlage, al dan niet tijdelijk, een hogere frequentie van periodieke gezondheidsbeoordelingen en/of aanvullende medische handelingen vastleggen voor specifieke situaties die volgens zijn oordeel een negatieve impact hebben of kunnen hebben op de gezondheid van de werknemer, bijvoorbeeld omdat de werknemer behoort tot een specifieke risicogroep, of omwille van wijzigingen aan de werkpost of activiteit, of wegens incidenten of ongevallen die zich hebben voorgedaan, of omwille van een overschrijding van actiewaarden, bv. bij musculoskeletale aandoeningen, bij biologische agentia, ....
Aard van het algemeen en specifiek risico zoals omschreven in de codex over het welzijn op het werk Periodieke gezondheids-beoordeling
PAAA (X) Minimale aanvullende medische handelingen voorafgaand aan de periodieke gezondheidsbeoordeling* Minimale tussentijdse aanvullende medische handelingen**
Frequentie Welke handelingen? Welke handelingen? Frequentie
Veiligheidsfunctie
Veiligheidsfunctie 24 maanden. Vragenlijsten* * * en/of andere handelingen te bepalen door de PAAA zoals een visustest, een audiogram, een elektrocardiogram, ... Vragenlijsten en/of andere handelingen te bepalen door de PAAA zoals een visustest, een audiogram, een elektrocardiogram, ... X + 12 maanden
Veiligheidsfunctie WN ≥ 50 jaar PAAA kan in functie van individuele kenmerken en arbeidsomstandigheden een frequentie van 12 maanden vastleggen / /
Functie met verhoogde waakzaamheid
Functie met verhoogde waakzaamheid 24 maanden. Vragenlijsten en/of andere handelingen te bepalen door de PAAA zoals een visustest, een audiogram, een elektrocardiogram, ... Vragenlijsten en/of andere handelingen te bepalen door de PAAA zoals een visustest, een audiogram, een elektrocardiogram, ... X + 12 maanden
```

### wellbeing-at-work-code-2017 p-172152fac90cce88f534aa68 (cited by lk-c5c9cb77-6b37-473d-b6a5-efad3d3aefb1)

```text
Functie met verhoogde waakzaamheid WN ≥ 50 jaar PAAA kan in functie van individuele kenmerken en arbeidsomstandigheden een frequentie van 12 maanden vastleggen / /
Activiteit met welbepaald risico
[1 Blootstelling aan chemische, kankerverwekkende, mutagene en reprotoxische agentia en agentia met hormoonontregelende eigenschappen]1
Blootstelling aan agentia die vergiftigingen kunnen veroorzaken, zoals bepaald in bijlage VI.1-4 24 maanden Minstens de handelingen zoals bepaald in bijlagen VI.1-2 en VI.1-4 Minstens de handelingen zoals bepaald in bijlage VI.1-2 en VI.1-4 X + 3/6/9/12 maanden zoals bepaald in bijlage VI.1-4
Blootstelling aan agentia die huidziekten kunnen veroorzaken, zoals bepaald in bijlage VI.1-4 24 maanden Minstens de handelingen zoals bepaald in de bijlage VI.1-4 Minstens de handelingen zoals bepaald in de bijlage VI.1-4 X + 12 maanden
Blootstelling aan agentia die door inademing ziekten kunnen veroorzaken, zoals bepaald in bijlage VI.1-4 24 maanden Minstens de handelingen zoals bepaald in de bijlage VI.1-4 Minstens de handelingen zoals bepaald in de bijlage VI.1-4 X+ 6/12 maanden zoals bepaald in bijlage VI.1-4
[1 Blootstelling aan kankerverwekkende, mutagene en reprotoxische agentia en agentia met hormoonontregelende eigenschappen, inclusief asbest]1 12 maanden Minstens de handelingen zoals bepaald in bijlage VI.1-4 Minstens de handelingen zoals bepaald in bijlage VI.1-4 X + 3/6/9 maanden zoals bepaald in bijlage VI.1-4
Blootstelling aan andere dan hierboven vermelde chemische agentia, bedoeld in art. VI.1-37 24 maanden / Vragenlijsten en/of andere handelingen te bepalen door de PAAA X + 12 maanden
Blootstelling aan fysische agentia
1.Lawaai
Gemiddelde dagelijkse blootstelling ≥ 87dB(A) of piekgeluidsdruk van 140 dB 12 maanden Passend audiogram / /
Gemiddelde dagelijkse blootstelling ≥ 85 dB(A) of piekgeluidsdruk van 137 dB 36 maanden Passend audiogram / /
Gemiddelde dagelijkse blootstelling≥ 80 dB(A) of piekgeluidsdruk van 135 dB 60 maanden Passend audiogram / /
Blootstelling vanaf 30 dagen aan infratonen of ultratonen 60 maanden / Vragenlijsten, gericht onderzoek van het zenuwstelstel en/of andere handelingen te bepalen door de PAAA X+12/24/36/48
2.Trillingen
Blootstelling aan trillingen overeenkomstig artikel V.3-3 en V.3-4 24 maanden / Vragenlijsten en/of andere handelingen te bepalen door de PAAA X + 12 maanden
3.Thermische omgevingsfactoren
Blootstelling aan koude wanneer de temperatuur lager is dan 8� C overeenkomstig artikel V.1-14, � 1, 1� 24 maanden / Vragenlijsten en/of andere handelingen te bepalen door de PAAA X + 12 maanden
Blootstelling aan warmte volgens de actiewaarden bedoeld in artikel V.1-3, � 2, overeenkomstig artikel V.1-14, � 1, 2� 24 maanden / Vragenlijsten en/of andere handelingen te bepalen door de PAAA X + 12 maanden
Werknemers die gewoonlijk buiten tewerkgesteld worden 24 maanden / Vragenlijsten en/of andere handelingen te bepalen door de PAAA X + 12 maanden
```

### wellbeing-at-work-code-2017 p-9e961403f7e787b53f217d27 (cited by lk-c5c9cb77-6b37-473d-b6a5-efad3d3aefb1)

```text
4.Kunstmatige optische straling
Kunstmatige optische straling 24 maanden / Vragenlijsten en/of andere handelingen te bepalen door de PAAA X + 12 maanden
5.Ioniserende straling
Inrichtingen van Klasse I 12 maanden Handelingen voorzien in artikel V.5-6 Vragenlijsten en/of handelingen voorzien in artikel V.5-6 Vanaf een blootstelling gelijk of hoger dan 6 mSv
Inrichtingen van klasse II 12 maanden Handelingen voorzien in artikel V.5-6 / /
Inrichtingen van klasse III 24 maanden Handelingen voorzien in artikel V.5-6 Vragenlijsten en/of handelingen voorzien in artikel V.5-6 X + 12 maanden
Alle inrichtingen (klasse I, II, III) PAAA kan in functie van de gemeten, berekende of geschatte blootstelling een verhoogde frequentie vastleggen / / /
6.Fysische agentia die huidproblemen kunnen veroorzaken
Mikrotrauma door deeltjes metaal of glas, glaswol, dierenhuiden, haarfragmenten 24 maanden / Vragenlijsten en/of andere handelingen te bepalen door de PAAA X + 12 maanden
Musculoskeletale belasting
1.Manueel hanteren van lasten
WN < 45 jaar 36 maanden / / /
WN ≥ 45 jaar 24 maanden / Vragenlijsten en/of andere handelingen te bepalen door de PAAA X + 12 maanden
2. Blootstelling aan een belasting van ergonomische aard of die verbonden is aan de zwaarte van het werk of aan monotoon en tempo-gebonden werk en die een identificeerbaar risico op een fysieke of mentale werkbelasting met zich kan brengen
WN < 45 jaar 36 maanden / / /
WN ≥ 45 jaar 24 maanden / Vragenlijsten en/of andere handelingen te bepalen door de PAAA X + 12 maanden
Verhoogde blootstelling aan psychosociale risico's op het werk
Een identificeerbaar risico voor de gezondheid van de werknemer, te wijten aan de verhoogde blootstelling aan psychosociale risico's op het werk 24 maanden / Vragenlijsten en/of andere handelingen te bepalen door de PAAA X + 12 maanden
Nachtarbeid en arbeid in wisselende ploegen (volcontinu - 6/2 en 2/10)
Zonder bijzondere risico's 36 maanden / / /
```

### wellbeing-at-work-code-2017 p-138f255c3229d9e166c74051 (cited by lk-c5c9cb77-6b37-473d-b6a5-efad3d3aefb1)

```text
WN ≥ 50 jaar zonder bijzondere risico's 12 maanden op vraag van de werknemer
Met bijzondere risico's of lichamelijke of geestelijke spanningen zoals bedoeld in artikel X.1-2 24 maanden / Vragenlijsten en/of andere handelingen te bepalen door de PAAA X + 12 maanden
WN ≥ 50 jaar met bijzondere risico's of lichamelijke of geestelijke spanningen zoals bedoeld in artikel X.1-2 en bij wie de PAAA problemen vaststelt 12 maanden
Op vraag van het comit� PAAA kan de frequentie verhogen naar 12 maanden
Blootstelling aan biologische agentia
Blootstelling aan biologische agentia die: - hardnekkige en latente infecties veroorzaken;
- Infecties veroorzaken die ondanks behandeling gedurende lange tijd steeds opnieuw de kop opsteken;
- Infecties veroorzaken die een ernstige nasleep kunnen hebben. 24 maanden Gerichte onderzoeken bedoeld in artikel VII.1-44, tweede en derde lid Gerichte onderzoeken bedoeld in artikel VII.1-44, derde lid X + 12 maanden
Inentingen en/of tuberculinetests Volgens het schema van de Hoge Gezondheidsraad & de PAAA
Blootstelling aan andere dan de hierboven vermelde biologische agentia PAAA bepaalt de frequentie na advies van het Comit� Gerichte onderzoeken bedoeld in artikel VII.1-44, tweede en derde lid Gerichte onderzoeken bedoeld in artikel VII.1-44, tweede en derde lid PAAA bepaalt de frequentie na advies van het Comit�
Inentingen Volgens het schema van de Hoge Gezondheidsraad & de PAAA
Blootstelling aan agentia die een overgevoeligheid van de ademhalingswegen of een aandoening van de longen veroorzaken
Blootstelling aan producten van plantaardige of animale oorsprong: haren, leders, pluimen, katoen, hennep, linnen, jute, sisal, parelmoer, melasse, stof 24 maanden Passende longfunctietests Passende longfunctietests X + 12 maanden
Werkzaamheden in een hyperbare omgeving
Caissonarbeid 12 maanden Gerichte onderzoeken bedoeld in artikel V.4-16, derde lid Vragenlijsten en/of andere handelingen te bepalen door de PAAA X + 6 maanden
Duikwerkzaamheden
Blootstelling aan elektromagnetische velden
Blootstelling aan elektromagnetische velden 24 maanden / Vragenlijsten en/of andere handelingen te bepalen door de PAAA X + 12 maanden
(1)<KB 2023-11-16/13, art. 4, 026; Inwerkingtreding : 14-12-2023>
* * * Vragenlijsten = de individuele medische vragenlijsten bedoeld in artikel I.4-30 van de Codex.]1
```

### wellbeing-at-work-code-2017 p-476c2d6ec445aaf6bd3e89f2 (context by lk-c5c9cb77-6b37-473d-b6a5-efad3d3aefb1)

```text
----------
(1)<Ingevoegd bij KB 2019-05-14/07, art. 12, 008; Inwerkingtreding : 21-06-2019>
```

### flemish-architect-exemption-decree-2003-05-23 p-b9187d9a8f45d342ee9151c8 (cited by lk-0b854c15-4ac4-4ebc-976f-31588df5be0b, lk-c1df48ca-80fa-46c9-be58-5094d1a54bfd)

```text
De medewerking van een architect is niet verplicht voor de volgende handelingen:
1° ontbossen in de zin van het bosdecreet van 13 juni 1990 van alle met bomen begroeide oppervlakten bedoeld in artikel 3, § 1 en § 2 van dat decreet;
2° hoogstammige bomen vellen, alleenstaand, in groeps- of lijnverband, voorzover ze geen deel uitmaken van met bomen begroeide oppervlakten in de zin van artikel 3, § 1 en § 2, van het bosdecreet van 13 juni 1990;
3° het reliëf van de bodem aanmerkelijk wijzigen;
4° een grond gewoonlijk gebruiken, aanleggen of inrichten voor:
a) het opslaan van gebruikte of afgedankte voertuigen, van allerhande materialen, materieel of afval;
b) het parkeren van voertuigen, wagens of aanhangwagens;
c) het plaatsen van één of meer verplaatsbare inrichtingen die voor bewoning kunnen worden gebruikt, zoals woonwagens, kampeerwagens, afgedankte voertuigen, tenten;
d) het plaatsen van één of meer verplaatsbare inrichtingen of rollend materieel die hoofdzakelijk voor publicitaire doeleinden worden gebruikt;
5° het geheel of gedeeltelijk wijzigen van de hoofdfunctie van een onroerend bebouwd goed met het oog op een nieuwe functie, voorzover deze functiewijziging voorkomt op een door de Vlaamse regering op te stellen lijst van de vergunningsplichtige functiewijzigingen, en voorzover deze functiewijziging noch de oplossing van een constructieprobleem met zich meebrengt, noch de stabiliteit van het gebouw wijzigt;
6° in een gebouw het aantal woongelegenheden wijzigen die bestemd zijn voor de huisvesting van een gezin of een alleenstaande, ongeacht of het gaat om een eensgezinswoning, een etagewoning, een flatgebouw, een studio of een al dan niet gemeubileerde kamer, voorzover deze wijziging noch de oplossing van een constructieprobleem met zich meebrengt, noch de stabiliteit van het gebouw wijzigt;
7° publiciteitsinrichtingen of uithangborden plaatsen of wijzigen;
8° recreatieve terreinen aanleggen of wijzigen, waaronder een golfterrein, een voetbalterrein, een tennisveld, voorzover het geen gebouwen betreft.
```

### flemish-architect-exemption-decree-2003-05-23 p-f048d38230661e950fb4317b (cited by lk-0b854c15-4ac4-4ebc-976f-31588df5be0b, lk-c1df48ca-80fa-46c9-be58-5094d1a54bfd)

```text
De medewerking van een architect is niet verplicht voor de hiernavolgende handelingen:
1° de verbouwings- en inrichtingswerkzaamheden binnen een gebouw of de werkzaamheden voor de geschiktmaking van lokalen voorzover ze noch de oplossing van een constructieprobleem met zich meebrengen, noch de stabiliteit van het gebouw wijzigen;
2° de handelingen aan de buitenvlakken van een vergund gebouw, zoals:
a) het aanbrengen van een gevelsteen, een bepleistering of een andere gevelbekleding, zonder dat een wijziging van de fundering noodzakelijk is;
b) het aanbrengen, wijzigen en dichtmaken van raam- en deuropeningen;
c) het aanbrengen van dakvlakvensters en/of fotovoltaïsche zonnepanelen en/of zonneboilers in het dakvlak of op een plat dak;
d) het aanbrengen van dakuitbouwen over maximaal één vierde van de dakoppervlakte;
e) verluchtings-, luchtbehandelings-, rookafzuig- of luchtafzuiginstallaties;
f) zonnetenten of markiezen, die ingeklapt, opgevouwen of ingerold kunnen worden;
g) schotelantennes;
voorzover ze noch de oplossing van een constructieprobleem met zich meebrengen, noch de stabiliteit van het gebouw wijzigen;
3° de volgende bouwwerken:
a) een hok voor dieren met bijbehorende afrastering, een duiventil of een volière;
b) een tuinhuisje, een bergplaats, een garage of een carport;
c) een serre;
d) een veranda of een soortgelijke constructie die bestaat uit minstens 75 % glas of doorzichtig materiaal of een overdekt terras;
e) een technische cabine.
met een maximumoppervlakte van 40 vierkante meter per gebouw of constructie, een kroonlijsthoogte die beperkt is tot 3 meter en een nokhoogte tot 4,50 meter. Als aan een bestaand gebouw wordt aangebouwd, dan mogen de bouwwerken noch de oplossing van een constructieprobleem met zich meebrengen, noch de stabiliteit van de aanpalende gebouwen wijzigen;
3° /1 het plaatsen van een niet-gestapelde, verplaatsbare voorgemonteerde of modulaire constructie, met een maximale oppervlakte van 50 vierkante meter en een maximale hoogte van 3,5 meter. Als aan een bestaand gebouw wordt aangebouwd, dan mogen de bouwwerken noch de oplossing van een constructieprobleem met zich meebrengen, noch de stabiliteit van de aanpalende gebouwen wijzigen;
4° de volgende handelingen:
```

### flemish-architect-exemption-decree-2003-05-23 p-20189abb0d64b824fc009c78 (cited by lk-0b854c15-4ac4-4ebc-976f-31588df5be0b)

```text
a) het plaatsen van antennes;
b) het aanleggen of wijzigen van verhardingen, wegen, opritten of parkeerplaatsen;
c) het aanleggen of wijzigen van siervijvers, op minstens een meter afstand van de perceelsgrenzen; d) het draineren van gronden;
d) het draineren van gronden;
e) het plaatsen van onder- en bovengrondse gas-, brandstof- of stookolietanks;
f) het aanleggen of wijzigen van een zwembad met een totale oppervlakte van maximum 150 vierkante meter in de open lucht, op minstens twee meter afstand van de perceelsgrenzen en gebouwen;
5° het plaatsen van een scheidingsmuur of een afsluiting;
6° het plaatsen van sleufsilo's of plastiektunnels;
7° het plaatsen van een mestzak met een maximumvolume van 2 000 kubieke meter;
8° het plaatsen van een ingegraven watervoorraad of drinkplaats voor vee;
9° het plaatsen van een niet overdekt terras aan een horecazaak;
10° het oprichten van bijenstallen of bijenkorven;
11° het slopen of verwijderen van vrijstaande gebouwen en constructies;
12° het slopen of verwijderen van zaken die vallen onder de overige bepalingen van dit artikel.
```

### flemish-architect-exemption-decree-2003-05-23 p-c75b3720bc55f90e756b7e99 (context by lk-0b854c15-4ac4-4ebc-976f-31588df5be0b)

```text
De Vlaamse minister, bevoegd voor de ruimtelijke ordening, is belast met de uitvoering van dit besluit.
```

### flemish-architect-exemption-decree-2003-05-23 p-989edd536f53c40fc67599d4 (cited by lk-0b854c15-4ac4-4ebc-976f-31588df5be0b, lk-c1df48ca-80fa-46c9-be58-5094d1a54bfd)

```text
Voor de toepassing van dit besluit dient onder handelingen te worden verstaan, de handelingen zoals gedefinieerd in artikel 1.1.2, 7°, van de Vlaamse Codex Ruimtelijke Ordening.
```

### flemish-architect-exemption-decree-2003-05-23 p-4759d5c5de3c9c595d81c420 (cited by lk-0b854c15-4ac4-4ebc-976f-31588df5be0b, lk-c1df48ca-80fa-46c9-be58-5094d1a54bfd)

```text
De medewerking van een architect is niet verplicht voor de handelingen waarvoor de gemeentelijke stedenbouwkundige verordening een vergunning voorschrijft terwijl de decreten en besluiten met betrekking tot de ruimtelijke ordening een dergelijke vergunning niet vereisen.
```

### flemish-architect-exemption-decree-2003-05-23 p-8dde0d7dcf9d689ff15a5b86 (cited by lk-c1df48ca-80fa-46c9-be58-5094d1a54bfd)

```text
De medewerking van een architect is niet verplicht voor de hiernavolgende handelingen, in casu de opgesomde technische werken met hun aanhorigheden, voor zover het geen gebouwen betreft:
1° het aanleggen of wijzigen van verhardingen, wegen, parkeerplaatsen, pleinen;
2° het bouwen of verbouwen van bruggen, tunnels, viaducten of aquaducten;
3° de werken ten behoeve van het vervoer zoals tram- of spoorwegen of metrolijnen en ieder vervoer met vaste steunpunten zoals zweef- of kabelspoorwegen, ...; de aanleg of wijziging van luchtvaartterreinen en start- of landingsbanen voor vliegtuigen;
4° het bouwen of wijzigen van industriële installaties voor de productie, het transport, de omzetting en de verdeling van elektriciteit, voor de productie en het transport van gas, stoom, warm water, en in het algemeen energie of grondstoffen; installaties voor de opslag van aardgas, gasvormige brandstoffen, fossiele brandstoffen, omvormings- of drukstations;
5° het aanleggen of wijzigen van transportleidingen voor energie of grondstoffen, zoals elektriciteitsleidingen, gas-, olie-, chemicaliën- en andere pijpleidingen, televerbindingen, ...;
6° het bouwen van masten en antennes;
7° de waterbeheersings- of waterbouwkundige werken, zoals de bouw of wijziging van constructies voor het stuwen of voor langere termijn opslaan van water of ten behoeve van de scheepvaart; de bouw of wijziging van waterwegen, kanalen, havens, sluizen of dijken; de bouw van aanlegsteigers, kaaimuren of haveninstallaties; dijkverhogings- en dijkverstevigingswerken; het inrichten of wijzigen van overstromingsgebieden; het inrichten of wijzigen van vispassages;
8° kustverdedigingswerken, zoals de aanleg of wijziging van dijken, pieren, havenhoofden, zand- en grindsuppleties, strandsuppleties, golfbrekers...;
9° de werken ten behoeve van de waterproductie, -distributie en -zuivering, zoals stuwdammen, spaarbekkens, wachtkommen, waterzuiveringsinstallaties, installaties voor het onttrekken of kunstmatig aanvullen van grondwater,...;
10° het aanleggen of wijzigen van collectoren, riolen en rioolwaterzuiveringsinstallaties;
11° de werken ten behoeve van de afvalverwijdering of -verwerking, zoals stortterreinen, containerparken of verwerkingsinstallaties, ...;
12° andere cultuurtechnische werken, zoals afwaterings- of bemalingswerken, drainagewerken, grondverbete-ringswerken, ruilverkavelingswerken, ...;
13° het bouwen of wijzigen van andere technische installaties, zoals raffinaderijen, installaties voor chemie en petrochemie, overslaginstallaties, installaties voor groeven, dagbouwmijnen of ondergrondse mijnbouw, installaties voor de winning van windenergie voor de energieproductie, installaties voor de behandeling en de opslag van radioactief afval, technische installaties van benzinestations of geluidwerende installaties, ...;
14° het slopen of verwijderen van zaken die vallen onder de overige bepalingen van dit artikel.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-e2e0fec7625ad7abbc5b792d (context by lk-07072692-523a-4e06-b749-a34be7e14a85)

```text
ART. 40. (vanaf 2013-09-01)
...
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-00526488d4926a907a319a47 (cited by lk-07072692-523a-4e06-b749-a34be7e14a85)

```text
ART. 1. (vanaf 2014-10-04)
De bepalingen van dit besluit zijn van toepassing op de centrale stooktoestellen die in hoofdzaak gebruikt worden voor het verwarmen van gebouwen en optioneel voor het aanmaken van warm verbruikswater.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-dff0a7c7fb70f6ad900e563d (context by lk-07072692-523a-4e06-b749-a34be7e14a85, lk-030d6808-eb3e-4e6d-b681-86201c0065db)

```text
ART. 7. (vanaf 2014-10-04)
Keuring voor de eerste ingebruikname van een nieuw centraal stooktoestel
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-4349d07046d77e070535bf8a (context by lk-07072692-523a-4e06-b749-a34be7e14a85, lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0, lk-030d6808-eb3e-4e6d-b681-86201c0065db, lk-2183b719-5e3f-4007-911a-286df4e5f530)

```text
§7. De persoon die de keuring of de volledige onderhoudsbeurt heeft uitgevoerd of zijn aangestelde doet melding van de kenmerken van het centraal stooktoestel zoals het type toestel, de locatie, het vermogen, de brandstof, de brandertechnologie, het bouwjaar en de kenmerken van de keuring of de volledige onderhoudsbeurt, zoals het type activiteit, de datum van uitvoering van de activiteit en de eindbeoordeling, en dit via de webapplicatie van het VEKA in de databank, vermeld in artikel 12.5.1 van het Energiedecreet van 8 mei 2009. De voormelde melding gebeurt volgens het formaat dat het VEKA vastlegt. De voormelde melding gebeurt binnen dertig dagen na de uitvoering van de keuring of de volledige onderhoudsbeurt.
TOEKOMSTIGE ARTIKELVERSIES
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-d9bec3a37834d84cdc3003e3 (cited by lk-07072692-523a-4e06-b749-a34be7e14a85, lk-030d6808-eb3e-4e6d-b681-86201c0065db, lk-00b63d79-caa6-485a-a2cf-d518d1bc842d)

```text
ART. 2. (vanaf 2026-12-11)
Voor de toepassing van dit besluit wordt verstaan onder :
1° de minister : de Vlaamse minister, bevoegd voor het leefmilieu;
2° ...;
3° titel I van het Vlarem : het besluit van de Vlaamse Regering van 6 februari 1991 houdende vaststelling van het Vlaams reglement betreffende de milieuvergunning;
4° titel II van het Vlarem : het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne;
5° de toezichthouder : de toezichthouder, vermeld in artikel 2, 10° van het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving;
6° stooktoestel : technisch toestel waarin vaste, vloeibare of gasvormige brandstof verbrand wordt om de gegenereerde warmte te gebruiken voor ruimteverwarming en optioneel voor de aanmaak van warm verbruikswater;
7° stooktoestel aangesloten als type B (open stooktoestel): een stooktoestel aangesloten op een rookgasafvoerkanaal, waarbij de verbrandingslucht ontnomen wordt uit het stooklokaal;
8° stooktoestel aangesloten als type C (gesloten stooktoestel): een stooktoestel, waarvan de verbrandingskamer gesloten is ten opzichte van het stooklokaal. De leidingen voor de aanvoer van de verbrandingslucht en de afvoer van de rookgassen en het eindstuk vormen een geheel met het toestel;
9° centraal stooktoestel : een stooktoestel met een centrale stookketel, en, optioneel, een aparte brander, waarbij de gegenereerde warmte via een geleid en gekanaliseerd transportsysteem gedistribueerd wordt naar meerdere, afzonderlijke ruimten waar deze warmte aangewend wordt om het binnenklimaat van de betreffende ruimte te conditioneren en, optioneel, naar een voorziening voor de productie van warm verbruikswater;
10° nieuw centraal stooktoestel : een centraal stooktoestel dat na de inwerkingtreding van dit besluit een van onderstaande handelingen heeft ondergaan :
a) het stooktoestel werd voor het eerst in gebruik genomen;
b) de ketel of brander van het stooktoestel werd vervangen;
c) het stooktoestel werd verbouwd;
d) het stooktoestel werd verplaatst.
11° bestaand centraal stooktoestel : een centraal stooktoestel dat niet beantwoordt aan de definitie van een nieuw centraal stooktoestel;
12° gasvormige brandstof : elke brandstof die bij een temperatuur van 15 °C onder een druk van 1 bar (0,1 MPa) in een gasvormige toestand verkeert;
13° gastoestel : een centraal stooktoestel, gevoed met gasvormige brandstof;
14° categorie : categorie waartoe een gastoestel behoort naargelang de gebruikte gasvormige brandstof en de technologische kenmerken, overeenkomstig de Europese norm EN 437 en addendum 1 - 1993;
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-b0690b4b4186fac732ddacc4 (cited by lk-07072692-523a-4e06-b749-a34be7e14a85, lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0, lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06, lk-030d6808-eb3e-4e6d-b681-86201c0065db, lk-00b63d79-caa6-485a-a2cf-d518d1bc842d, lk-2183b719-5e3f-4007-911a-286df4e5f530)

```text
15° ...
16° ...
17° ...
18° rookgasafvoerkanaal : constructie, bedoeld voor het afvoeren van de rookgassen;
19° stooklokaal : het lokaal waarin het stooktoestel zich bevindt;
20° bouwjaar : Het bouwjaar van het toestel, bepaald uit de informatie vermeld op de kenplaat van de ketel of brander. Indien geen kenplaat aanwezig is of indien de kenplaat onleesbaar is, dan wordt het bouwjaar van het toestel afgeleid uit de factuur van plaatsing, uit het keuringsrapport of uit de technische documentatie van de ketel. Indien het bouwjaar van de ketel verschilt van het bouwjaar van de brander, wordt het bouwjaar van het stooktoestel gelijkgesteld aan het bouwjaar van de ketel;
21° rookgassen (of verbrandingsproducten) : de gasvormige uitstoot van een stooktoestel als resultaat van de verbranding, met daarin vaste, vloeibare en gasvormige emissies;
22° controleproeven omtrent de goede werking : de controleproeven, beschreven in bijlage I bij dit besluit;
23° rookindex : maat voor de zwarting van de rookgassen van een stooktoestel, gevoed met vloeibare brandstof; het getal dat met de rookindexpomp wordt gemeten tijdens de controleproeven omtrent de goede staat van werking;
24° verbrandingsrendement : het verbrandingsrendement, berekend volgens de formule van Siegert;
25° code van goede praktijk : een geheel van geschreven en publiek toegankelijke regels over de bouw, de plaatsing, de aansluiting, het gebruik en het onderhoud van stooktoestellen, met inbegrip van de
toepasselijke productnormen en de algemeen aanvaarde regels van goed vakmanschap bij de beroepscategorieën in kwestie. Als code van goede praktijk gelden in elk geval :
a) de toepasselijke bepalingen in Belgische wetten en koninklijke besluiten, en in Vlaamse decreten en besluiten;
b) de bij het Belgisch Instituut voor Normalisatie geregistreerde toepasselijke normen;
c) de toepasselijke Europese normen;
d) de regels, uitgegeven door de beroepsfederaties van de fabrikanten en distributeurs van stooktoestellen.
Bij tegenstrijdigheden is de opgegeven volgorde bepalend;
26° erkende technicus vloeibare brandstof : een technicus erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor verbrandingscontrole en onderhoud van centrale stooktoestellen, gevoed met vloeibare brandstof;
27° erkend opleidingscentrum vloeibare brandstof : een opleidingscentrum erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof;
28° erkende technicus gasvormige brandstof : een technicus erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor verbrandingscontrole en onderhoud van centrale stooktoestellen, gevoed met gasvormige brandstof;
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-69aadf019756ac9b460fd406 (cited by lk-07072692-523a-4e06-b749-a34be7e14a85, lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0, lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06, lk-00b63d79-caa6-485a-a2cf-d518d1bc842d, lk-2183b719-5e3f-4007-911a-286df4e5f530)

```text
29° erkend opleidingscentrum gasvormige brandstof : een opleidingscentrum erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof;
30° ...;
31° ...;
32° reinigingsattest: het attest dat opgemaakt wordt na het beëindigen van de reinigingsbeurt van het centrale stooktoestel of het rookgasafvoerkanaal;
33° verbrandingsattest: het attest dat opgemaakt wordt na de verbrandingscontrole van het centrale stooktoestel;
34° keuringsrapport: het rapport dat opgemaakt wordt na de keuring voor de eerste ingebruikname van het centrale stooktoestel;
35° ...;
36° ...;
37° schoorsteenveger : persoon, die vakbekwaam is in het reinigen en controleren van het rookgasafvoerkanaal van een stooktoestel;
38° geschoolde vakman : persoon die vakbekwaam is in het onderhouden van een centraal stooktoestel, gevoed met vaste brandstof;
39° energieaudit : audit uitgevoerd conform het besluit van de Vlaamse Regering van 11 januari 2008 houdende de invoering van het energieprestatiecertificaat residentiële gebouwen bij verkoop en verhuur en de uitvoering van de energieaudit;
40° gebouw : een overdekte constructie met muren waarvoor energie gebruikt wordt om het binnenklimaat te regelen;
41° nominaal vermogen : het maximale verwarmingsvermogen, uitgedrukt in kW, dat door de fabrikant voor continu gebruik is aangegeven en gegarandeerd, waarbij het door hem aangegeven nuttig rendement wordt gehaald.
42° niet-premix-brander: een brander waarbij maar een deel van de verbrandingslucht gemengd wordt met de brandstof vóór de aanvang van de verbranding;
43° premix-brander: een brander waarbij alle verbrandingslucht gemengd wordt met de brandstof vóór de aanvang van de verbranding;
44° ketel met ventilatorbrander: een ketel met brander die los van de verwarmingsketel verkocht mag worden, waarbij de verbrandingslucht wordt aangevoerd met behulp van een ventilator. De ketel beantwoordt aan de norm EN 676 voor gasvormige brandstoffen en aan de norm EN 267 voor vloeibare brandstoffen;
45° toestel type B1: toestel type B uitgerust met een valwindafleider/trekonderbreker, dat zijn verbrandingslucht haalt uit het lokaal waar het geplaatst is en dat aangesloten dient te worden op een leiding voor de afvoer voor verbrandingsgassen met natuurlijke trek.
.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-1768a981f56d7b4162ca6d6d (context by lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0, lk-2183b719-5e3f-4007-911a-286df4e5f530)

```text
§4. Bij een centraal stooktoestel, gevoed met vaste brandstof, bestaat de onderhoudsbeurt, vermeld in artikel 8, 4°, uit:
1° het controleren van de algemene staat van het centrale stooktoestel, met inbegrip van het controleren van de verluchting in het lokaal waarin het centrale stooktoestel staat, en van de aanvoer van de verbrandingslucht.
2° het reinigen en het controleren van het rookgasafvoerkanaal: het mechanisch vegen van het rookgasafvoerkanaal en van het verbindingsstuk tussen het rookgasafvoerkanaal en het centrale stooktoestel, het nakijken van de algemene staat van het rookgasafvoerkanaal, en van het verbindingsstuk tussen het rookgasafvoerkanaal en het centrale stooktoestel en het controleren van de goede werking van het rookgasafvoerkanaal (onder meer de druk);
3° het reinigen van de inwendige delen van het centrale stooktoestel: het reinigen van de warmtewisselaar en alle andere inwendige delen die in contact komen met de rookgassen of de brandstof.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-ac4d97d15bd035a72b5d970f (cited by lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0, lk-2183b719-5e3f-4007-911a-286df4e5f530)

```text
§ 5. De persoon die belast is met het uitvoeren van het onderhoud van een centraal stooktoestel beschikt over een erkenning als :
1° technicus gasvormige brandstof als het centrale stooktoestel gevoed wordt met gasvormige brandstof;
2° technicus vloeibare brandstof als het centrale stooktoestel gevoed wordt met vloeibare brandstof.
Een schoorsteenveger mag het rookgasafvoerkanaal alleen reinigen en controleren. Als de technicus het rookgasafvoerkanaal niet zelf reinigt en controleert, vat hij het onderhoud pas aan nadat hem het reinigingsattest is voorgelegd.
BIJLAGE I (vanaf 2019-10-01)
Controleproeven omtrent de goede staat van werking : Meetvoorschriften - Meetapparatuur
HOOFDSTUK I. - Meetvoorschriften
1 Inleiding
De controleproeven omtrent de goede staat van werking van centrale stooktoestellen, gevoed met vloeibare brandstof, en van centrale stooktoestellen, gevoed met gasvormige brandstof, worden uitgevoerd:
1° tijdens elke periodieke onderhoudsbeurt;
2° na elke interventie aan het verbrandingsgedeelte van het centrale stooktoestel;
3° vóór de ingebruikname van een nieuw centraal stooktoestel, als onderdeel van de keuring.
Daar waar dit besluit het toelaat, kan voor sommige bestaande, centrale stooktoestellen, gevoed met gasvormige brandstof, het uitvoeren van de controleproeven omtrent de goede staat van werking wegvallen.
Deze controleproeven omvatten minstens het volgende :
1° Voor centrale stooktoestellen, gevoed met vloeibare brandstof :
a) de bepaling van de rookindex van de rookgassen;
b) de bepaling van het gehalte aan zuurstof (O2) in de rookgassen;
c) de bepaling van het gehalte aan koolstofdioxide (CO2) in de rookgassen (het gehalte aan CO2 mag ook berekend worden vanaf de brandstofkarakteristieken en het O2-gehalte);
d) de bepaling van het gehalte aan koolstofmonoxide (CO) in de rookgassen;
e) de bepaling van de temperatuur van de rookgassen.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-0fecdf90e5ea11102de39a6b (context by lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0, lk-2183b719-5e3f-4007-911a-286df4e5f530)

```text
2° Voor centrale stooktoestellen, gevoed met gasvormige brandstof :
a) de bepaling van het gehalte aan zuurstof (O2) in de rookgassen;
b) de bepaling van het gehalte aan koolstofdioxide (CO2) in de rookgassen (het gehalte aan CO2 mag ook berekend worden vanaf de brandstofkarakteristieken en het bepaalde O2-gehalte);
c) de bepaling van het gehalte aan koolstofmonoxide (CO) in de rookgassen;
d) de meting van de temperatuur van de rookgassen.
Verder worden alle variabelen bepaald die noodzakelijk zijn voor het volledig en correct invullen van het reinigingsattest en het verbrandingsattest (o.a. de druk in het rookgasafvoerkanaal, het rookgasrendement, de omgevingstemperatuur, de druk in de vuurhaard, de olie- of gasdruk of het oliedebiet,...) en het beoordelen van de goede en veilige staat van werking en de algemene staat.
2 Uitvoering van de metingen
2.1 Algemeenheden
De metingen worden uitgevoerd met apparatuur die voldoet aan de technische vereisten van hoofdstuk II van deze bijlage.
De sonde voor het meten en het trekken van het rookgasmonster wordt in de kernstroom gebracht via de door de fabrikant van het stooktoestel daarvoor bestemde meetpunten. Als deze meetpunten niet aanwezig zijn, wordt een meetopening aangebracht volgens de code van goede praktijk.
Bij stooktoestellen aangesloten als type C (gesloten stooktoestellen) moet een meetpunt aanwezig zijn op de aansluiting van de verbrandingsgassen en op de aansluiting van de verbrandingslucht. Indien de verbrandingsluchttoevoer en verbrandingsgasafvoer via een concentrische buis gebeurt, moet hierbij een meetelement met twee meetpunten aanwezig zijn. Een meetpunt zal dienen om de rookgassen (verbrandingsproducten) te meten, het andere om de temperatuur van de verbrandingslucht te meten. Dit houdt in dat de meetapparatuur twee temperatuurvoelers moet kunnen ontvangen om het juiste verbrandingsrendement te kunnen bepalen.
Bij het trekken van het rookgasmonster en tijdens de verbrandingscontroleproeven worden alle maatregelen genomen om het aanzuigen van parasitaire lucht, die de meetresultaten kan beïnvloeden, te voorkomen.
Er worden minstens twee meetreeksen uitgevoerd : een initiële meetreeks en een eindmeetreeks.
1° Initiële meetreeks : Bij aankomst stelt de erkende technicus het stooktoestel in werking, en meet de verschillende parameters nog voor enige onderhouds- of vervangingsactiviteit heeft plaatsgevonden. De meet- en rekenresultaten worden op het verbrandingsattest genoteerd in de kolom 'Proef I : Initiële meting'.
2° Eindmeetreeks : Afhankelijk van de brander worden op het einde van de onderhoudsbeurt, na de reinigingsbeurt en de verbrandingscontrole, een of meerdere meetreeksen uitgevoerd :
a) voor "ketels met een nominaal vermogen lager dan 1 MW en" "alles of niets"-branders : een meetreeks tijdens de periode van continue werking van de brander;
b) voor "alles of weinig"-branders (ketels met een nominaal vermogen vanaf 1 MW): een meetreeks bij maximaal gebruiksvermogen en een meetreeks bij minimaal gebruiksvermogen;
c) voor branders met een door de gebruiker regelbaar gebruiksvermogen (ketels met een nominaal vermogen vanaf 1 MW): een meetreeks bij maximaal gebruiksvermogen, een meetreeks bij minimaal gebruiksvermogen, en drie meetreeksen bij tussenliggend gebruiksvermogen, respectievelijk op 75%, 50% en 25% van het regelbereik.
Deze meetreeksen gebeuren in normale bedrijfsomstandigheden, dit wil zeggen bij normale bedrijfstemperatuur, in afgesloten stooklokaal, en, indien van toepassing, met de branderkap of beschermkap geplaatst.
Tussen de initiële meetreeks en de eindmeetreeks staat het de technicus vrij zo veel metingen uit te voeren als hij nodig en nuttig acht om het centrale stooktoestel in goede staat van werking te kunnen brengen.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-24437e1e456317a01ab919d1 (cited by lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0, lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06, lk-2183b719-5e3f-4007-911a-286df4e5f530)

```text
§5. Een behoorlijk ingevuld reinigingsattest, verbrandingsattest of keuringsrapport bevat minstens de gegevens, gevraagd in het toepasselijke model uit bijlage III in duidelijk leesbare alfanumerieke tekens. Een rapport of attest is enkel geldig indien het behoorlijk werd ingevuld.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-0f5ca7d2af33a96900233515 (cited by lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0, lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06, lk-2183b719-5e3f-4007-911a-286df4e5f530)

```text
§6. De persoon die het keuringsrapport, reinigings- of verbrandingsattest opstelt en overhandigt aan de eigenaar of gebruiker van een centraal stooktoestel op gasvormige of vloeibare brandstof, moet op het moment van de uitreikingen daarvan over een erkenning als vermeld in hoofdstuk IV beschikken.
Een schoorsteenveger mag alleen een reinigingsattest opstellen voor het gedeelte reinigen en controleren van het rookgasafvoerkanaal.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-216254c2b17d185f574fd3a6 (context by lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0, lk-2183b719-5e3f-4007-911a-286df4e5f530)

```text
§ 5. Bij de plaatsing of de vervanging van een stooktoestel moet het ventilatiesysteem in het lokaal waar dit stooktoestel geplaatst wordt, voldoen aan de van toepassing zijnde normen NBN B 61-001, NBN B 61-002, NBN D 51-003, NBN D 51-004 en NBN D 51-006.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-910ae0620e37d8bb5f03dc27 (cited by lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0, lk-2183b719-5e3f-4007-911a-286df4e5f530)

```text
ART. 13. (vanaf 2019-10-01)
Uitvoeren onderhoudsbeurt
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-e7c3b8ad68492e012d6b0283 (context by lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0, lk-2183b719-5e3f-4007-911a-286df4e5f530)

```text
§ 1. De erkende technicus voert de onderhoudsbeurt van een centraal stooktoestel uit volgens de regels van goed vakmanschap. Hij houdt rekening met de onderhoudsinstructies van de fabrikant van het stooktoestel.
De controleproeven omtrent de goede staat van werking, opgenomen in hoofdstuk I van bijlage I bij dit besluit, voert hij uit volgens de instructies van de fabrikant, met apparatuur die minstens voldoet aan de technische specificaties, opgenomen in hoofdstuk II van bijlage I bij dit besluit. Hij houdt daarbij rekening met de voorschriften van hoofdstuk I van bijlage I bij dit besluit.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-ad58c1b1539a112debaa0b2f (context by lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0, lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06, lk-2183b719-5e3f-4007-911a-286df4e5f530)

```text
ART. 14. (vanaf 2024-07-01)
...
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-cd6a71735b1c71e642d60cd3 (cited by lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0, lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06, lk-2183b719-5e3f-4007-911a-286df4e5f530)

```text
ART. 15. (vanaf 2024-07-01)
Afgeven en ter beschikking houden van attesten en rapporten
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-9e4b80101451184c3d1708af (cited by lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0, lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06, lk-2183b719-5e3f-4007-911a-286df4e5f530)

```text
§1. De persoon die de keuring van een nieuw centraal stooktoestel, bedoeld in artikel 7, uitvoert, overhandigt aan de eigenaar een behoorlijk ingevuld keuringsrapport en een verbrandingsattest. Een duplicaat ervan houdt hij gedurende minstens één jaar ter beschikking van de toezichthouder.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-613e820b61420953290a7c64 (context by lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0, lk-00b63d79-caa6-485a-a2cf-d518d1bc842d, lk-2183b719-5e3f-4007-911a-286df4e5f530)

```text
ART. 37. (vanaf 2014-10-04)
...
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-fa551b41682a182ef68991cc (cited by lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0, lk-00b63d79-caa6-485a-a2cf-d518d1bc842d, lk-2183b719-5e3f-4007-911a-286df4e5f530)

```text
ART. 8. (vanaf 2016-09-05)
Gebruik en onderhoud van een centraal stooktoestel
De gebruiker van een centraal stooktoestel moet :
1° uitsluitend de brandstof gebruiken waarvoor dit toestel gebouwd en afgesteld is;
2° het nodige doen om dit toestel steeds in goede en veilige staat van werking te houden;
3° de gebruikersinstructies van de fabrikant van het centrale stooktoestel respecteren;
4° Het centraal stooktoestel periodiek een onderhoudsbeurt laten geven in overeenstemming met de bepalingen in onderstaande tabel :
Centraal stooktoestel gevoed met | Nominaal vermogen V | Onderhoudsfrequentie | Onderhoud moet worden uitgevoerd door
Vaste brandstof | Alle | Jaarlijks | geschoolde vakman
Vloeibare brandstof | >= 20 kW | Jaarlijks | erkende technicus vloeibare brandstof
Gasvormige brandstof | >= 20 kW | Tweejaarlijks | erkende technicus gasvormige brandstof gasketels met niet-premix- of premixbrander : niveau GI of GII, gasketels met ventilatorbrander : niveau GII
De tijd tussen twee opeenvolgende onderhoudsbeurten mag niet langer zijn dan de weergegeven onderhoudsfrequentie, vermeerderd met 3 maanden. Die vermeerdering verstoort de onderhoudsfrequentie, vermeld in het eerste lid, niet.
Het reinigen en het controleren van het rookgasafvoerkanaal mag steeds door een schoorsteenveger uitgevoerd worden;
Als bij de onderhoudsbeurt, vermeld in artikel 13, het rookgasafvoerkanaal gereinigd en gecontroleerd moet worden, zal dat voorafgaand aan de reinigingsbeurt van het centrale stooktoestel gebeuren. Als de technicus de reiniging en controle van het rookgasafvoerkanaal niet zelf uitvoert, zal het reinigingsattest daarvan aan de erkende technicus worden voorgelegd.
5° zodanig stoken dat de hinder en de uitstoot aan verontreinigende stoffen zo klein mogelijk is.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-a3d94733eea2e54e9ea2cb23 (context by lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0, lk-00b63d79-caa6-485a-a2cf-d518d1bc842d, lk-2183b719-5e3f-4007-911a-286df4e5f530)

```text
ART. 4. (vanaf 2019-10-01)
Goede en veilige staat van werking van een centraal stooktoestel, gevoed met vloeibare brandstof
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-d5a022ca93d454d31e0ef82d (cited by lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06)

```text
§2. De persoon die de gedeeltelijke of de volledige onderhoudsbeurt van artikel 8, 4°, heeft uitgevoerd overhandigt aan de gebruiker van het centrale stooktoestel het behoorlijk ingevulde reinigingsattest en/of het behoorlijk ingevulde verbrandingsattest. Een duplicaat ervan houdt hij gedurende minstens één jaar ter beschikking van de toezichthouder.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-5acedb64a5058babe22b88ee (context by lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06)

```text
§3. ...
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-4db5ba1e0c0dba5fe9fc1e62 (context by lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06)

```text
§4. ....
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-5b1ebba03d7c0f35c00e493f (context by lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06)

```text
3 Vloeibare brandstof : conversie van het CO-gehalte in de rookgassen De emissiegrenswaarde voor het CO-gehalte in de rookgassen (zie artikel 4) is bepaald in massa per kilowatt-uur (mg/kWh) uitgaande van een zuurstofgehalte in de rookgassen van 0 volumepercent. Om het gemeten CO-gehalte in de rookgassen te kunnen vergelijken met de emissiegrenswaarde moet het eerst van het gemeten zuurstofpercentage in de rookgassen teruggebracht worden naar het referentiezuurstofpercentage van 0 %, en dan geconverteerd worden naar de eenheid mg/kWh.
3.1 Omrekening van het gemeten gehalte bij de gemeten zuurstofovermaat naar het gehalte bij de referentiezuurstofovermaat
W (g %O2) = [(21-g) / (21 - Y)] * M
met | W = gewenste emissiewaarde bij gewenste zuurstofovermaat g M = gemeten emissiewaarde bij de gemeten zuurstofovermaat y Y = gemeten zuurstofovermaat g = gewenste zuurstofovermaat
3.2 Conversie naar een andere eenheid bij de referentiezuurstofovermaat van 0 %
| O2 = 0 % | CO
| | 1 ppm = 1 mg/m3 | 1,101 mg/kWh 0,889 mg/kWh
4 Berekening van het verbrandingsrendement Het verbrandingsrendement (η Hi) wordt berekend met de volgende formule: η Hi = 100 - [(tg -ta) * (A2/(21 - %O2) + B)]
met | %O2 = zuurstofpercentage gemeten in de verbrandingsgassen (volumeprocent) tg = temperatuur van de verbrandingsgassen ta = temperatuur van de verbrandingslucht (omgevingstemperatuur) A2 en B = parameters afhankelijk van de brandstof:
brandstof | A2 | B
aardgas | 0,65 | 0,009
propaan | 0,63 | 0,008
stookolie | 0,68 | 0,007
5 Gasvormige brandstof : conversie van het gemeten CO-gehalte in de rookgassen De emissiegrenswaarde voor het CO-gehalte in de rookgassen (zie artikel 5) is bepaald in massa per kilowatt-uur (mg/kWh) uitgaande van een zuurstofgehalte in de rookgassen van 0 volumepercent. Om het gemeten CO-gehalte in de rookgassen te kunnen vergelijken met de emissiegrenswaarde moet het eerst van het gemeten zuurstofpercentage in de rookgassen teruggebracht worden naar het referentiezuurstofpercentage van 0 %, en dan geconverteerd worden naar de eenheid mg/kWh.
5.1 Omrekening van het gemeten gehalte bij de gemeten zuurstofovermaat naar het gehalte bij de referentiezuurstofovermaat
W (g% O2) = [ (21 - g) / (21 - y) *M
met | W = gewenste emissiewaarde bij gewenste zuurstofovermaat g M = gemeten emissiewaarde bij de gemeten zuurstofovermaat y y = gemeten zuurstofovermaat g = gewenste zuurstofovermaat
5.2 Conversie naar een andere eenheid bij de referentiezuurstofovermaat van 0 %
O2 = 0% | CO | Aardgas (G20) | Aardgas (G25) | LPG (G30)
1 ppm = 1 mg/m3 | 1,074 mg/kWh 0,859 mg/kWh | 1,095 mg/kWh 0,875 mg/kWh | 1,091 mg/kWh 0,872 mg/kWh
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-7f5340122ad94406b7018ebc (cited by lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06)

```text
Art. (vanaf 2019-10-01)
Modellen van attesten en rapporten
I. Model van het reiningingsattest
Reinigingsattest
II. Model van het verbrandingsattest
Verbrandingsattest
III. Model van het keuringsrapport
Keuringsrapport
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-ef8d1be09c7566dd253abf29 (context by lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06)

```text
ART. 31. (vanaf 2023-08-28)
In afwijking van artikel 15, §7, in fine, gebeurt de melding voor het eerst vanaf 1 september 2023.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-178b902654ab8d3bc7127a93 (context by lk-030d6808-eb3e-4e6d-b681-86201c0065db)

```text
ART. 44. (vanaf 2007-06-01)
Opheffingsbepalingen
Het koninklijk besluit van 6 januari 1978 tot voorkoming van luchtverontreiniging bij het verwarmen van gebouwen met vaste of vloeibare brandstof wordt opgeheven.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-42d23617a98176e931166fb4 (cited by lk-030d6808-eb3e-4e6d-b681-86201c0065db)

```text
ART. 45. (vanaf 2007-06-01)
Datum van inwerkingtreding
Dit besluit treedt in werking op de eerste dag van de tweede maand die volgt op de maand waarin het in het Belgisch Staatsblad is bekendgemaakt.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-67cafe0ca06abf01d37d0bd7 (context by lk-030d6808-eb3e-4e6d-b681-86201c0065db)

```text
ART. 46. (vanaf 2007-06-01)
Uitvoering
De Vlaamse minister, bevoegd voor het leefmilieu, en de Vlaamse minister, bevoegd voor het energiebeleid, zijn, elk voor wat hun bevoegdheid betreft, belast met de uitvoering van dit besluit.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-438ff8416e5252361bc1ca61 (cited by lk-030d6808-eb3e-4e6d-b681-86201c0065db)

```text
§ 1. De eigenaar van een nieuw centraal stooktoestel zorgt ervoor dat de goede en veilige staat van werking van het toestel, vóór de ingebruikname door de gebruiker, gekeurd wordt.
In afwijking van het bepaalde in het eerste lid is de eigenaar van een nieuw centraal stooktoestel gevoed met gasvormige brandstof dat in gebruik werd genomen vóór 1 juni 2010, niet verplicht tot keuring voor eerste ingebruikname.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-c0244687648bdc1e30819462 (context by lk-030d6808-eb3e-4e6d-b681-86201c0065db)

```text
§ 2. Bij een centraal stooktoestel, gevoed met vloeibare of gasvormige brandstof, wordt de keuring, bedoeld onder § 1, uitgevoerd door respectievelijk een erkende technicus vloeibare brandstof en een erkende technicus gasvormige brandstof. In geval van een centraal stooktoestel, gevoed met vaste brandstof, kan eveneens een geschoolde vakman de keuring, bedoeld onder § 1, uitvoeren.
```

### flemish-dabm-decree-1995 p-abbc33b81a3039a84007e011 (context by lk-daa0e76b-514b-46f0-b462-984821d3cbda)

```text
ART. 5.1.3. (vanaf 2017-02-23)
Deze titel heeft tot doel:
1° de mens en het milieu te beschermen tegen onaanvaardbare risico's en hinder, afkomstig van de exploitatie van ingedeelde inrichtingen en activiteiten.
De hinder en risico's omvatten:
a) de hinder en risico's als gevolg van de directe of indirecte inbreng van stoffen, trillingen, warmte, licht of geluid in lucht, water of bodem die de gezondheid van de mens of de milieukwaliteit kunnen aantasten;
b) de risico's op ongevallen als gevolg van de exploitatie en de gevolgen daarvan voor de gezondheid van de mens en het milieu;
c) de risico's en de hinder door uitputting van hernieuwbare en niet-hernieuwbare hulpbronnen, de verspilling van materialen en energie in het algemeen alsook de schadelijke gevolgen voor mens en milieu, verbonden aan materiaalgebruik en -verbruik;
d) mobiliteitshinder.
De bescherming geldt eveneens ten aanzien van personen die zich binnen de inrichting bevinden en die niet dezelfde bescherming genieten als de werknemers of hun gelijkgestelden, vermeld in artikel 2 van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitoefening van hun werk;
2° een erkenning in te stellen voor het uitoefenen van bepaalde functies, het verstrekken van opleidingen, het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses door rechtspersonen of natuurlijke personen.
Deze titel draagt bij tot de realisatie van de doelstellingen omschreven in artikel 1.2.1 van dit decreet.
Deze titel beoogt tevens een proces van permanente verbetering aan te moedigen bij de exploitatie van ingedeelde inrichtingen en activiteiten.
```

### flemish-dabm-decree-1995 p-9d7d2265382e386e5e1f5221 (cited by lk-daa0e76b-514b-46f0-b462-984821d3cbda)

```text
ART. 5.2.1. (vanaf 2017-02-23)
```

### flemish-dabm-decree-1995 p-d60612676836646d7070e158 (context by lk-daa0e76b-514b-46f0-b462-984821d3cbda)

```text
§ 1. De Vlaamse Regering stelt de indelingslijst vast.
```

### flemish-dabm-decree-1995 p-726c8a726f96d8ab662d07fe (cited by lk-daa0e76b-514b-46f0-b462-984821d3cbda)

```text
§ 5. Een ingedeelde inrichting of activiteit van de derde klasse bestaat uitsluitend uit inrichtingen of activiteiten van de derde klasse.
```

### flemish-dabm-decree-1995 p-3ba4554a7fab5e107f0d3313 (cited by lk-daa0e76b-514b-46f0-b462-984821d3cbda)

```text
§ 6. Voor de exploitatie van een ingedeelde inrichting of activiteit van de eerste of de tweede klasse of voor de verandering ervan is een omgevingsvergunning vereist als vermeld in artikel 6, eerste lid, van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
Voor de exploitatie van een ingedeelde inrichting of activiteit van de derde klasse of voor de verandering ervan is een meldingsakte vereist als vermeld in artikel 6, tweede lid, van het voormelde decreet.
```

### flemish-dabm-decree-1995 p-291f56bf02cf85c506305669 (context by lk-daa0e76b-514b-46f0-b462-984821d3cbda)

```text
ART. 5.2.2. (vanaf 2017-02-23)
De Vlaamse overheid houdt een databank bij van de omgevingsvergunningen die toelating verlenen voor de exploitatie van ingedeelde inrichtingen en activiteiten.
De Vlaamse Regering bepaalt de inhoud van die databank, de gegevens die door de gemeenten en de provincies aan de voormelde afdeling worden aangeleverd en de wijze waarop dat gebeurt.
```

### flemish-dabm-decree-1995 p-84e5359dabbc4990780a137a (cited by lk-daa0e76b-514b-46f0-b462-984821d3cbda)

```text
§ 2. In de indelingslijst bepaalt de Vlaamse Regering voor elke inrichting of activiteit of ze van de eerste, tweede of derde klasse is. Van de eerste klasse zijn de inrichtingen of activiteiten met de grootste risico's of hinder. Van de derde klasse zijn de inrichtingen of activiteiten met de minste risico's of hinder.
In de indelingslijst wijst de Vlaamse Regering ook de inrichtingen en activiteiten aan die tijdelijk, mobiel of verplaatsbaar zijn.
```

### flemish-dabm-decree-1995 p-6a099354249c1d25f63e3842 (cited by lk-daa0e76b-514b-46f0-b462-984821d3cbda)

```text
§ 3. Een ingedeelde inrichting of activiteit is van de eerste klasse als ze bestaat uit minstens één inrichting of activiteit die van de eerste klasse is.
In voorkomend geval omvat een ingedeelde inrichting of activiteit van de eerste klasse ook alle inrichtingen of activiteiten van de tweede en de derde klasse die samen op de locatie worden geëxploiteerd.
```

### flemish-dabm-decree-1995 p-9fc061322dd01a0afa67f13e (cited by lk-daa0e76b-514b-46f0-b462-984821d3cbda)

```text
§ 4. Een ingedeelde inrichting of activiteit is van de tweede klasse als ze bestaat uit minstens één inrichting of activiteit die van de tweede klasse is, maar geen inrichting of activiteit omvat die van de eerste klasse is.
In voorkomend geval omvat een ingedeelde inrichting of activiteit van de tweede klasse ook alle inrichtingen of activiteiten van de derde klasse die samen op de locatie worden geëxploiteerd.
```

### flemish-dabm-decree-1995 p-be03bb96565b3f776998d094 (context by lk-daa0e76b-514b-46f0-b462-984821d3cbda)

```text
ART. 3.5.3. (vanaf 2026-11-03)
De Vlaamse Regering kan bepalen dat het verstrekken van gegevens, voorgeschreven door de regelgeving inzake leefmilieu, aan de Vlaamse Regering of aan rechtspersonen die van het Vlaamse Gewest afhangen, door middel van een milieujaarverslag gebeurt.
De Vlaamse Regering bepaalt de inhoud van het milieujaarverslag, alsmede de wijze waarop en de termijn waarbinnen het wordt medegedeeld. Ze bepaalt aan welke instelling of dienst het milieujaarverslag wordt medegedeeld. Zij kan aan die instelling of dienst opdragen het gehele of gedeeltelijke verslag of de gehele of gedeeltelijke inhoud ervan aan andere instellingen of diensten te bezorgen. Zij kan de verplichting tot het opstellen van een milieujaarverslag gefaseerd invoeren.
```

### flemish-dabm-decree-1995 p-a3b8677900575155d26288ba (cited by lk-daa0e76b-514b-46f0-b462-984821d3cbda)

```text
ART. 5.1.1. (vanaf 2026-11-03)
In deze titel wordt verstaan onder:
1° activiteiten: de werken en handelingen, vermeld in de indelingslijst;
2° decreet van 25 april 2014: het decreet van 25 april 2014 betreffende de omgevingsvergunning;
3° emissie: de directe of indirecte uitstoot van stoffen, trillingen, warmte, licht of geluid uit puntbronnen of diffuse bronnen van inrichtingen en activiteiten in de lucht, het water of de bodem;
4° exploitant: de natuurlijke persoon of rechtspersoon die een ingedeelde inrichting exploiteert of voor de rekening van wie ze wordt geëxploiteerd;
5° exploiteren: het installeren, in werking stellen, gebruiken of in stand houden van ingedeelde inrichtingen of het aanvangen en uitvoeren van ingedeelde activiteiten;
6° GPBV-installatie: een vaste technische eenheid waarin een of meer van de activiteiten en processen, vermeld in de indelingslijst, en aangeduid met de letter X in de vierde kolom van de indelingslijst, alsook andere op dezelfde locatie ten uitvoer gebrachte en daarmee rechtstreeks samenhangende activiteiten plaatsvinden die technisch in verband staan met de voormelde activiteiten en die gevolgen kunnen hebben voor de emissies en de verontreiniging;
7° indelingslijst: de lijst, vastgesteld door de Vlaamse Regering bestaande uit rubrieken die een omschrijving omvatten van de inrichtingen en activiteiten die ernstige risico's of hinder voor de mens en het milieu kunnen inhouden;
8° ingedeelde inrichting of activiteit: één inrichting of activiteit en de aanhorigheden ervan op een bepaalde locatie of, in voorkomend geval, meerdere inrichtingen of activiteiten en de aanhorigheden ervan op een bepaalde locatie die voor hun exploitatie als een samenhangend technisch geheel moeten worden beschouwd. Het feit dat verschillende inrichtingen en activiteiten een verschillend eigendomsstatuut hebben belet niet dat ze door hun onderlinge technische samenhang als één ingedeelde inrichting of activiteit kunnen worden beschouwd;
9° inrichtingen: de bedrijven, werkplaatsen, opslagplaatsen, installaties, machines en toestellen, als omschreven in de indelingslijst;
10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;
11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;
12° veranderen van een ingedeelde inrichting of activiteit:
a) het wijzigen: het verplaatsen binnen de vergunde of gemelde ingedeelde inrichting of activiteit, of het aanwenden van een andere exploitatiemethode;
b) het uitbreiden: het vergroten in capaciteit, in drijfkracht of in oppervlakte op percelen waarop de geldende vergunning of meldingsakte betrekking heeft;
c) het toevoegen: het vergroten in opslagcapaciteit, in drijfkracht of in oppervlakte op percelen waarop de geldende vergunning of meldingsakte geen betrekking heeft;
d) het splitsen van een ingedeelde inrichting of activiteit in meerdere ingedeelde inrichtingen of activiteiten voor zover geen afbreuk wordt gedaan aan de definitie van een ingedeelde inrichting of activiteit, vermeld in punt 8°.
13° verontreiniging: de directe of indirecte inbreng door menselijke activiteiten van stoffen, trillingen, warmte, geluid of geur in lucht, water of bodem, die de gezondheid van de mens of de milieukwaliteit kunnen aantasten, schade kunnen toebrengen aan materiële goederen, of de belevingswaarde van het milieu of een ander rechtmatig milieugebruik kunnen aantasten of in de weg kunnen staan.
```

### flemish-dabm-decree-1995 p-b310363f8e6cd87ad77ae885 (context by lk-daa0e76b-514b-46f0-b462-984821d3cbda)

```text
ART. 5.6.4. (vanaf 2026-11-03)
```

### flemish-permit-decree-2014 p-103a38127a43ca8a930e4cff (context by lk-daa0e76b-514b-46f0-b462-984821d3cbda)

```text
§ 5. De Vlaamse Regering bepaalt de organieke regels die van toepassing zijn op het financiële en materiële beheer van het Omgevingsfonds.
```

### flemish-permit-decree-2014 p-a988ff2ba70d9badaf727b30 (cited by lk-daa0e76b-514b-46f0-b462-984821d3cbda)

```text
Niemand mag zonder voorafgaande omgevingsvergunning een project dat bij of krachtens de decreten, vermeld in artikel 5, is onderworpen aan vergunningsplicht uitvoeren, exploiteren, verkavelen of een vergunningsplichtige verandering eraan doen.
Niemand mag zonder voorafgaande uitdrukkelijke of stilzwijgende aktename een project dat bij of krachtens de decreten, vermeld in artikel 5, is onderworpen aan meldingsplicht uitvoeren, exploiteren of een meldingsplichtige verandering eraan doen.
```

### flemish-permit-decree-2014 p-214c512c385875e4b989eda8 (context by lk-daa0e76b-514b-46f0-b462-984821d3cbda)

```text
§ 1. Met behoud van de toepassing van artikel 5.2.1, § 3 en § 4, van het DABM, geldt de omgevingsvergunning als aktename voor het deel van het project dat meldingsplichtig is, als het project zowel aan de meldings- als aan de vergunningsplicht wordt onderworpen.
```

### flemish-dabm-decree-1995 p-9095d8253c34e62c4af7afc6 (context by lk-331b0af5-e153-4feb-981b-27a79009c904)

```text
ART 9.1.4. (vanaf 2026-12-11)
Overeenkomstig artikel 10.2.3, §2, is de VMM de bevoegde autoriteit die belast is met de coördinatie en organisatie van het luchtbeleid.
```

### flemish-dabm-decree-1995 p-ec5cdcd0879c053c42d62abb (cited by lk-331b0af5-e153-4feb-981b-27a79009c904)

```text
ART 9.2.1. (vanaf 2026-12-11)
De Vlaamse Regering stelt een regeling vast voor tijdelijke situaties van verhoogde luchtverontreiniging door bijzondere meteorologische omstandigheden.
De regeling, vermeld in het eerste lid, omvat de informatie- en alarmdrempels voor luchtverontreiniging van de Intergewestelijke Cel voor het Leefmilieu waarvan de overschrijding, naargelang van het geval, aanleiding geeft tot de inwerkingstelling van de informatiefase, vermeld in het derde lid, of de alarmfase, vermeld in het vierde lid.
Tijdens de informatiefase wordt de bevolking, met bijzondere aandacht voor de meest gevoelige bevolkingsgroepen en kwetsbare groepen, geïnformeerd over de nadelige gezondheidseffecten van luchtvervuiling en geven de betrokken overheden adviezen over emissiereducerende kortetermijnmaatregelen om de luchtverontreiniging te beperken.
Gedurende de alarmfase wordt de volledige bevolking gealarmeerd over de nadelige gezondheidseffecten van luchtvervuiling en nemen de exploitanten en de overheden die daarvoor bevoegd zijn, voor de betekenisvolle bronnen van verontreiniging emissiereducerende kortetermijnmaatregelen die de Vlaamse Regering bepaalt met inachtneming van de ernst van de situatie.
De Vlaamse Regering bepaalt de wijze waarop het publiek wordt ingelicht, en de maatregelen die ten opzichte van het publiek kunnen worden getroffen door de overheden die daarvoor bevoegd zijn.
```

### flemish-dabm-decree-1995 p-3b57ac1f77ff500201bafa40 (context by lk-331b0af5-e153-4feb-981b-27a79009c904)

```text
ART 9.3.1. (vanaf 2026-12-11)
```

### flemish-dabm-decree-1995 p-3a49a2d9e5741f0b96f72a60 (context by lk-331b0af5-e153-4feb-981b-27a79009c904)

```text
§1. Deze titel voorziet in de gedeeltelijke omzetting van de richtlijn (EU) 2016/2284 van het Europees Parlement en de Raad van 14 december 2016 betreffende de vermindering van de nationale emissies van bepaalde luchtverontreinigende stoffen, tot wijziging van Richtlijn 2003/35/EG en tot intrekking van Richtlijn 2001/81/EG, en van de richtlijn (EU) 2024/2881 van het Europees Parlement en de Raad van 23 oktober 2024 betreffende de luchtkwaliteit en schonere lucht voor Europa (herschikking).
```

### flemish-dabm-decree-1995 p-962389b581952e79fff3a6cf (cited by lk-331b0af5-e153-4feb-981b-27a79009c904)

```text
§2. In deze titel wordt verstaan onder:
1° emissieplafond: de emissiereductie die ten minste moet worden bereikt in een vooropgesteld kalenderjaar, weergegeven als een percentage van de totale vrijgekomen emissies tijdens het referentiejaar 2005;
2° emissiereductieprogramma: een programma ter beheersing van de luchtverontreiniging om de vastgelegde emissieplafonds tijdig te behalen;
3° gebied: geografisch afgebakende zone met een verhoogde luchtverontreiniging;
4° gevoelige bevolkingsgroepen en kwetsbare groepen: de bevolkingsgroepen die permanent of tijdelijk gevoeliger of kwetsbaarder zijn voor de gevolgen van luchtverontreiniging dan de gemiddelde bevolking, vanwege specifieke kenmerken die de gevolgen van blootstelling voor de gezondheid groter maken of omdat zij een hogere gevoeligheid of een lagere drempelwaarde voor gezondheidseffecten hebben of minder goed in staat zijn zichzelf te beschermen;
5° kortetermijnactieplan: een plan met noodmaatregelen die op korte termijn moeten worden genomen om het onmiddellijke risico of de duur van de overschrijding van de alarmdrempels te verminderen;
6° exploitant: de natuurlijke persoon of rechtspersoon die een ingedeelde inrichting exploiteert of voor de rekening van wie ze wordt geëxploiteerd;
7° luchtkwaliteitsnormen: de grenswaarden, de streefwaarden, de verplichting om de gemiddelde blootstelling te verminderen, de concentratiedoelstellingen voor gemiddelde blootstelling, de kritieke niveaus, de alarmdrempels, de informatiedrempels en de langetermijndoelstellingen;
8° luchtkwaliteitsplan: een plan met beleidslijnen en maatregelen om de grenswaarden, streefwaarden of verplichtingen om de gemiddelde blootstelling te verminderen na te leven als die worden overschreden;
9° luchtverontreiniging: de verontreiniging, vermeld in artikel 1.1.2, §1, 5°, van de atmosfeer;
10° routekaart inzake luchtkwaliteit: een luchtkwaliteitsplan dat is vastgesteld vóór het tijdstip waarop aan de grenswaarden en streefwaarden moet worden voldaan, met beleidslijnen en maatregelen om uiterlijk op dat tijdstip aan die grenswaarden en streefwaarden te voldoen;
11° sector: een categorie van economische en maatschappelijke activiteiten die bijdragen aan luchtverontreiniging;
12° verontreinigende stof: een stof die zich in de lucht bevindt en die waarschijnlijk schadelijke gevolgen voor de gezondheid van de mens of het milieu heeft;
13° VMM: de Vlaamse Milieumaatschappij, opgericht bij artikel 10.2.1.
```

### flemish-dabm-decree-1995 p-38040630e4c3320c10889f11 (context by lk-331b0af5-e153-4feb-981b-27a79009c904)

```text
ART 9.1.2. (vanaf 2026-12-11)
Deze titel is van toepassing op het luchtbeleid, vermeld in artikel 9.1.3, in het Vlaamse Gewest.
```

### flemish-dabm-decree-1995 p-c5fa2d4f2314a2431a290322 (context by lk-331b0af5-e153-4feb-981b-27a79009c904)

```text
§6. Een project dat met een specifiek decreet wordt aangenomen, kan door het decreet in kwestie vrijgesteld worden van de bepalingen over de openbare raadpleging over het project-MER, zoals vastgelegd in hoofdstuk 4 van deze titel, als aan de doelstellingen, vermeld in artikel 4.2.1, wordt voldaan.
Als het project aanzienlijke grens- of gewestgrensoverschrijdende milieueffecten kan hebben of als de bevoegde autoriteiten van de betrokken staten of gewesten daarom verzoeken, worden de betrokken bevoegde autoriteiten vóór de vergunningsbeslissing wordt genomen op de hoogte gebracht van de vrijstelling, vermeld in het eerste lid.
Vanaf 16 mei 2025 brengt het Vlaams expertisecentrum m.e.r. om de twee jaar de Europese Commissie op de hoogte van elk geval waarin de vrijstelling, vermeld in het eerste lid, is verleend.
```

### flemish-dabm-decree-1995 p-43ffda9e49109558b53fef89 (cited by lk-331b0af5-e153-4feb-981b-27a79009c904)

```text
ART. 2.2.8. (vanaf 2026-12-11)
...
```

### flemish-dabm-decree-1995 p-f6829d39e0ca6ea184be2d68 (context by lk-331b0af5-e153-4feb-981b-27a79009c904)

```text
ART 9.1.1. (vanaf 2026-12-11)
```

