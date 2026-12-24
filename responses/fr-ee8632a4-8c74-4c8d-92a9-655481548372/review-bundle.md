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
  "seconds": 10.6,
  "detail": "run by the remote factory executor at e8b29d153c8d24b7bc494eaf4ca3ffea30432a88"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.2,
  "detail": "run by the remote factory executor at e8b29d153c8d24b7bc494eaf4ca3ffea30432a88"
 }
]
```

## lk-8659edb3-2f01-4f72-ad55-65078dd96266

- inputSha256: `7cf727cde29fd11e84fc7699b8a24948accb58f96f07f43b7f0c16f4c2d0e1fd`
- dependencyDigests: `{}`
- passages: unemployment-ministerial-decree-1991/p-c0bebb8786b29194abc3f076 (context), unemployment-ministerial-decree-1991/p-88da1d317f85b3d1a10bb0d3 (cited), unemployment-ministerial-decree-1991/p-cc3750937ef31ef23af1cefa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8659edb3-2f01-4f72-ad55-65078dd96266","kind":"obligation","title":"Temporarily unemployed worker must register as job seeker after the first three months","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-88da1d317f85b3d1a10bb0d3","quote":"De werknemer die tijdelijk werkloos wordt in toepassing van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, moet na de eerste drie maanden ingeschreven zijn bij de bevoegde gewestelijke dienst voor arbeidsbemiddeling"},{"id":"e2","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-88da1d317f85b3d1a10bb0d3","quote":"Een periode van volledige werkhervatting gedurende twee opeenvolgende weken stuit de voormelde periode van drie maanden."},{"id":"e3","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-88da1d317f85b3d1a10bb0d3","quote":"<W 2025-07-18/06, art. 197, 134; Inwerkingtreding : 01-03-2026>"}],"actor":{"text":"A worker who becomes temporarily unemployed under the Law of 3 July 1978 on employment contracts.","evidenceIds":["e1"]},"action":{"text":"Must be registered with the competent regional employment service after the first three months of temporary unemployment.","evidenceIds":["e1"]},"conditions":[{"text":"The temporary unemployment arises under the Law of 3 July 1978 on employment contracts (for example the bad-weather or economic schemes of that law).","evidenceIds":["e1"]}],"timing":[{"text":"The obligation applies after the first three months.","evidenceIds":["e1"]},{"text":"A period of full resumption of work for two consecutive weeks interrupts (stuit) the three-month period.","evidenceIds":["e2"]},{"text":"The current wording was amended by the Law of 18 July 2025, art. 197, recorded as in force on 1 March 2026.","evidenceIds":["e3"]}],"quantities":[{"text":"Three months; two consecutive weeks of full work resumption.","evidenceIds":["e1","e2"]}],"limitations":["Archived consolidated Justel text of the ministerial decree of 26 November 1991 (text updated to 23-10-2026); the passage has no recorded versionId. Verify the current consolidated version, later amendments and transitional rules (including those of the Law of 18 July 2025 in force 1 March 2026) and the authentic Belgian Official Gazette publication before relying on it.","The passage does not say how the three months are counted (calendar period versus days of temporary unemployment) or how 'volledige werkhervatting' is assessed; the royal decree of 25 November 1991 and RVA/ONEM instructions were not checked.","The obligation rests on the worker, not the employer. For Flie this is at most an informational signal derived from internal temporary-unemployment records; it must not be presented as an official RVA/ONEM determination.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e3"],"note":"Ministerial decree of 26 November 1991: the article on registration as a job seeker takes its wording from the Act of 18 July 2025, art. 197, in force on 1 March 2026. An earlier wording applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6ed06e9e-ebb8-4ee9-a708-ac393040338b

- inputSha256: `5e675ef6ed0e7bc2f1a0d0ae00035ed5b4a040b4ffcc04bf6ed6e38fbcfa6a2d`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-4d3cc8d4c7d076c12e25573c (context), unemployment-royal-decree-1991/p-77552b50fdb7796780024d7c (cited), unemployment-royal-decree-1991/p-547fe6500b55acaf9ba760a5 (context), working-time-definitions-royal-decree-2001/p-2d14446d5496aa26a5d2f123 (context), working-time-definitions-royal-decree-2001/p-332ed8e7de355e7016f93c8a (cited), working-time-definitions-royal-decree-2001/p-bcf6620a77a44ab2732e4f4b (context), rva-infosheet-e14-c4-unemployment-certificate/p-01a35b63e5140c00c6b3e13a (context), rva-infosheet-e14-c4-unemployment-certificate/p-6d781c37cbb6ac87f6a2e5aa (cited), rva-infosheet-e14-c4-unemployment-certificate/p-4fb926edbb3ee39a36117c9a (context), rva-infosheet-e14-c4-unemployment-certificate/p-ec09eca6d69bc61f6eb297a4 (context), rva-infosheet-e14-c4-unemployment-certificate/p-2a71af94c932a92db69df341 (cited), rva-infosheet-e14-c4-unemployment-certificate/p-164d370b9fa5ebb41a8df422 (context), rva-infosheet-e14-c4-unemployment-certificate/p-c37c50a1004146795235031a (cited), rva-infosheet-e14-c4-unemployment-certificate/p-ad5fe6eb4244821b0ae9f4aa (cited), rva-infosheet-e14-c4-unemployment-certificate/p-eac9044017ecc2ce9862b614 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6ed06e9e-ebb8-4ee9-a708-ac393040338b","kind":"definition","title":"Unemployment royal decree art. 28: a full-time worker is one whose normal contractual working time equals the undertaking's legal maximum and who is paid for a full working week","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-77552b50fdb7796780024d7c","quote":"wordt de werknemer wiens normale contractuele arbeidsduur overeenstemt met de maximale arbeidsduur die in de onderneming geldt krachtens wet, en wiens loon overeenstemt met dat verschuldigd voor een volledige werkweek, geacht een voltijdse werknemer te zijn."},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-77552b50fdb7796780024d7c","quote":"de werknemer die normaal gemiddeld een maandloon ontvangt dat ten minste gelijk is aan het refertemaandloon"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-77552b50fdb7796780024d7c","quote":"(1)<W 2025-07-18/06, art. 96, 329; Inwerkingtreding : 01-03-2026>"},{"id":"e4","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-332ed8e7de355e7016f93c8a","quote":"de werknemer wiens normale contractuele arbeidsduur overeenstemt met de maximale arbeidsduur die in de onderneming geldt krachtens wet;"},{"id":"e5","sourceId":"rva-infosheet-e14-c4-unemployment-certificate","passageId":"p-6d781c37cbb6ac87f6a2e5aa","quote":"Laatste update : 21.10.2025"},{"id":"e6","sourceId":"rva-infosheet-e14-c4-unemployment-certificate","passageId":"p-2a71af94c932a92db69df341","quote":"U vermeldt hier de normale gemiddelde wekelijkse arbeidsduur van een voltijdse werknemer, met inbegrip van de bezoldigde inhaalrust in het kader van een arbeidsduurvermindering."},{"id":"e7","sourceId":"rva-infosheet-e14-c4-unemployment-certificate","passageId":"p-c37c50a1004146795235031a","quote":"Voor een voltijdse werknemer is de factor Q gelijk aan de factor S."},{"id":"e8","sourceId":"rva-infosheet-e14-c4-unemployment-certificate","passageId":"p-ad5fe6eb4244821b0ae9f4aa","quote":"Q = S = 48 weken * 40 u (inclusief betaalde rust) / 48 = 40 uur"},{"id":"e9","sourceId":"rva-infosheet-e14-c4-unemployment-certificate","passageId":"p-ad5fe6eb4244821b0ae9f4aa","quote":"Dit is de situatie in de bouwsector."}],"actor":{"text":"Workers assessed for unemployment benefits.","evidenceIds":["e1"]},"action":{"text":"A worker whose normal contractual working time corresponds to the maximum legal working time applying in the undertaking, and whose wage corresponds to that due for a full working week, is deemed a full-time worker.","evidenceIds":["e1"]},"conditions":[{"text":"A worker normally earning on average at least the reference monthly wage set by the Minister is assimilated to a full-time worker if he meets the admission conditions as a full-time worker and registers as a full-time job seeker (unless exempt).","evidenceIds":["e2"]},{"text":"Art. 9 of the royal decree of 10 June 2001, from which § 1 derogates, defines a full-time worker for social security data by working time alone (normal contractual working time equal to the maximum applying in the undertaking by law; it also covers certain new working-time arrangements and teachers). Art. 28 § 1 of the unemployment decree adds the second element: a wage for a full working week.","evidenceIds":["e4"]},{"text":"How the RVA has employers express this on forms (leaflet E14 on the form C4; guidance, not law; last update 21 October 2025): factor S is the normal average weekly working time of a full-time worker, the reference person, including paid compensatory rest under a working-time reduction; factor Q is the same figure for the worker concerned; for a full-time worker Q equals S and for a part-time worker Q is lower. 'Normal' means the theoretical contractual average, without overtime, sickness or temporary unemployment. The leaflet's construction example gives Q = S = 40 (40 hours a week with 12 paid rest days a year).","evidenceIds":["e6","e7","e5","e8","e9"]}],"timing":[{"text":"§ 3, 3° (one of the assimilated categories, next to port workers and sea fishermen) was removed by the Act of 18 July 2025 with effect from 1 March 2026; its earlier content was not read.","evidenceIds":["e3"]}],"limitations":["Research package rq-5f5a793b0325b657f423f7349f963c58 (p-77552b50fdb7796780024d7c).","Consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived; the ministerial decree of 26 November 1991, RVA instructions and later amendments were not read unless stated. Legislation. The archived extraction replaces characters such as §, ° and accented letters with U+FFFD; quotes keep the text exactly as extracted.","9 December 2026 follow-up: art. 9 of the royal decree of 10 June 2001 is archived (source working-time-definitions-royal-decree-2001) and is now recorded. The reference monthly wage of § 2 is set by the Minister (ministerial decree of 26 November 1991, source unemployment-ministerial-decree-1991) and was not looked up. For Flie, the contract's weekly hours compared with the maximum working time applying in the undertaking by law, together with a wage for a full working week, are the two elements of § 1; no status is derived here.","9 December 2026, later saved texts: the RVA employer leaflet E14 on the form C4 is archived (source rva-infosheet-e14-c4-unemployment-certificate; guidance, not law; last update 21 October 2025) and its section on factors Q and S was read and recorded as a condition. It describes how the working-time element of art. 28 § 1 is declared; it does not define a full-time worker and says nothing on the wage element or on the reference monthly wage of § 2, which was still not looked up.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e3"],"note":"Unemployment royal decree of 25 November 1991, art. 28: latest marker is the Act of 18 July 2025, art. 96, in force on 1 March 2026 (it removed § 3, 3°). Later than necessary for § 1 (1 January 2003) and § 2 (1 December 1995), which are older. Art. 9 of the royal decree of 10 June 2001 carries no marker."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ab054304-95f8-4a0c-bf06-5ed5f10ee800

- inputSha256: `2c1c394d0d7339c8fa3c3a5e9688b7ccb7ec8702e1d1d495a03502521c9735fd`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-0541fd01236f3fa3885c1cd5 (context), unemployment-royal-decree-1991/p-a0e0627ebf739fc0a4dc3ffc (cited), unemployment-royal-decree-1991/p-c6de0f74d3c973cd4c67215e (context), unemployment-royal-decree-1991/p-90b85c92bfebe1b9111e44f0 (context), unemployment-royal-decree-1991/p-45ec64ecdcf1d9b6961944c6 (cited), unemployment-royal-decree-1991/p-807cc1441d20d77b54aacf99 (context), unemployment-ministerial-decree-1991/p-c0bebb8786b29194abc3f076 (context), unemployment-ministerial-decree-1991/p-88da1d317f85b3d1a10bb0d3 (cited), unemployment-ministerial-decree-1991/p-cc3750937ef31ef23af1cefa (cited), unemployment-ministerial-decree-1991/p-9052439fbf696a9503bbf2e1 (context), unemployment-ministerial-decree-1991/p-bda9bb1286c9aad27e70357c (context), unemployment-ministerial-decree-1991/p-e3eec33325796ce02194f1cd (cited), unemployment-ministerial-decree-1991/p-9af6a3142ff68e0e3195c4ae (context), unemployment-ministerial-decree-1991-11-26-fr/p-388179032202870e6f079387 (context), unemployment-ministerial-decree-1991-11-26-fr/p-f55d861bce5b7cd2f26e957c (cited), unemployment-ministerial-decree-1991-11-26-fr/p-d4c321c988f470b0a08d7b18 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ab054304-95f8-4a0c-bf06-5ed5f10ee800","kind":"reference","title":"Unemployment royal decree arts. 57 and 59: the Minister decides when a temporarily unemployed worker must be available for the labour market and registered as a job seeker","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-a0e0627ebf739fc0a4dc3ffc","quote":"in welke gevallen de tijdelijk werkloze beschikbaar moet zijn voor de arbeidsmarkt en verplicht is elke passende dienstbetrekking te aanvaarden."},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-45ec64ecdcf1d9b6961944c6","quote":"bepaalt de Minister in welke gevallen de tijdelijk werkloze werkzoekend moet zijn en als dusdanig moet ingeschreven zijn en blijven."},{"id":"e3","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-88da1d317f85b3d1a10bb0d3","quote":"De werknemer die tijdelijk werkloos wordt in toepassing van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, moet na de eerste drie maanden ingeschreven zijn bij de bevoegde gewestelijke dienst voor arbeidsbemiddeling"},{"id":"e4","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-88da1d317f85b3d1a10bb0d3","quote":"Een periode van volledige werkhervatting gedurende twee opeenvolgende weken stuit de voormelde periode van drie maanden."},{"id":"e5","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-cc3750937ef31ef23af1cefa","quote":"De tijdelijk werkloze die in toepassing van artikel 34 ingeschreven moet zijn als werkzoekende is ertoe gehouden actief mee te werken met de gewestelijke dienst voor arbeidsbemiddeling"},{"id":"e6","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-e3eec33325796ce02194f1cd","quote":"Bepalingen genomen ter uitvoering van de artikelen 57, 58, 59, 59bis, 59quater en 59quinquies van het koninklijk besluit, betreffende de beschikbaarheid voor de arbeidsmarkt."},{"id":"e7","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-88da1d317f85b3d1a10bb0d3","quote":"(2)<W 2025-07-18/06, art. 197, 134; Inwerkingtreding : 01-03-2026>"},{"id":"e8","sourceId":"unemployment-ministerial-decree-1991-11-26-fr","passageId":"p-f55d861bce5b7cd2f26e957c","quote":"fait courir une nouvelle p"}],"actor":{"text":"Temporarily unemployed workers.","evidenceIds":["e1","e2"]},"action":{"text":"Availability for suitable jobs and job-seeker registration apply to temporarily unemployed workers only in the cases set by the Minister (ministerial decree), not by this royal decree itself.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The Minister used the delegation in chapter VII of the ministerial decree of 26 November 1991 (implementing arts. 57 to 59). For temporarily unemployed workers that chapter holds two rules: a worker temporarily unemployed under the Employment Contracts Act must be registered with the competent regional employment service after the first three months, a full resumption of work for two consecutive weeks interrupting that period (art. 34; the Dutch text says the resumption 'stuit' the three months, the French text that it makes a new period of three months run, so the count starts again after such a resumption); and a worker who must be registered cooperates actively with that service in a proposed trajectory (art. 35). The chapter's other articles in force (36 to 38; art. 38bis is repealed) address the fully unemployed; none of them obliges a temporarily unemployed worker to accept suitable employment elsewhere.","evidenceIds":["e3","e4","e5","e6","e8"]}],"timing":[{"text":"Art. 34 of the ministerial decree in its current wording applies from 1 March 2026 (amended by art. 197 of the Act of 18 July 2025).","evidenceIds":["e7"]}],"limitations":["Research package rq-bc5698f6af6207e72211f52345173031 (p-a0e0627ebf739fc0a4dc3ffc, p-45ec64ecdcf1d9b6961944c6).","Consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived; the ministerial decree of 26 November 1991, RVA instructions and later amendments were not read unless stated. Legislation. The archived extraction replaces characters such as §, ° and accented letters with U+FFFD; quotes keep the text exactly as extracted.","This proposition only records the delegation. The ministerial decree of 26 November 1991 is archived (source unemployment-ministerial-decree-1991); its chapter VII implements arts. 57 to 59. Its art. 34 (p-88da1d317f85b3d1a10bb0d3) requires a worker temporarily unemployed under the Employment Contracts Act to be registered with the regional employment service after the first three months, and art. 35 requires cooperation with that service; see proposition lk-8659edb3-2f01-4f72-ad55-65078dd96266. 9 December 2026 follow-up: chapter VII of the ministerial decree was read in full for the words 'tijdelijk werkloos'; only arts. 34 and 35 concern temporarily unemployed workers, and they are now quoted. No article of the ministerial decree was found that states an art. 57 duty to accept suitable employment for them. Whether the three months of art. 34 run per employer or per worker is not said in the Dutch text (see the later line on the French text).","9 December 2026, later saved texts: the French text of the ministerial decree of 26 November 1991 is archived (source unemployment-ministerial-decree-1991-11-26-fr) and arts. 34 and 35 were read. It settles what the Dutch 'stuit' means: two consecutive weeks of full work resumption start a new period of three months. Like the Dutch text it speaks of 'le travailleur qui devient chômeur temporaire' without naming the employer, so whether the three months are counted per employer or per worker is still not said in either language version.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e7"],"note":"Unemployment royal decree arts. 57 and 59 leave the rule to the Minister; the ministerial decree of 26 November 1991 takes its wording from the Act of 18 July 2025, art. 197, in force on 1 March 2026. An earlier wording applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-021bdd9d-86ad-4c09-98bd-d284b15f484f

- inputSha256: `88d2f3d47089c3bb2a72e2fbf149c1550a2e8938c3955b9d3c8e15e05cc7e0ce`
- dependencyDigests: `{}`
- passages: various-fiscal-provisions-act-2024-05-12/p-3fc22224053c28b59405f098 (context), various-fiscal-provisions-act-2024-05-12/p-b218c8ac26173a1d41ad8b4c (cited), various-fiscal-provisions-act-2024-05-12/p-bf68cab2f662f9119f7ff798 (cited), various-fiscal-provisions-act-2024-05-12/p-7f0846c235af92d978c9f98b (context), various-fiscal-provisions-act-2024-05-12/p-71ee8c68a67ce870175d79c4 (cited), various-fiscal-provisions-act-2024-05-12/p-c53bcc1adedd27f6d3e8864c (context), various-fiscal-provisions-act-2024-05-12/p-f569f5b9083047b408544d26 (context), various-fiscal-provisions-act-2024-05-12/p-2e52c0e755d75f1cb22e805e (cited), various-fiscal-provisions-act-2024-05-12/p-9f30eebd9ceed97e322bcf61 (context), income-tax-ratifying-act-2025-12-11/p-d234d78c6211c3874b8f8148 (context), income-tax-ratifying-act-2025-12-11/p-0668fdb8f0f54bfd25dffa8e (cited), income-tax-ratifying-act-2025-12-11/p-67620345ae8a910abb8dfc79 (context), various-fiscal-provisions-act-2024-05-12/p-63cfa357cc38ec4a633e9a60 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-021bdd9d-86ad-4c09-98bd-d284b15f484f","kind":"exception","title":"Basic investment deduction excluded for fixed assets based on or using climate- and environment-harmful substances, unless no economically comparable carbon-free alternative exists, according to a royal-decree exclusion list (Income Tax Code art. 75, 7°, Act of 12 May 2024)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-b218c8ac26173a1d41ad8b4c","quote":"bedoelde basisaftrek, vaste activa gebaseerd op of die gebruik maken van voor het milieu en klimaat schadelijke stoffen, met uitzondering van de vaste activa waarvoor er geen economisch vergelijkbaar koolstofemissievrij alternatief is."},{"id":"e2","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-b218c8ac26173a1d41ad8b4c","quote":"welke investeringen onder de in het eerste lid, 7"},{"id":"e3","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-b218c8ac26173a1d41ad8b4c","quote":"Deze lijst wordt de \"klimaat- en milieu-uitsluitingslijst\" genoemd."},{"id":"e4","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-71ee8c68a67ce870175d79c4","quote":"De artikelen 3 tot 17 en 20 zijn van toepassing op vanaf 1 januari 2025 verkregen of tot stand gebrachte vaste activa."},{"id":"e5","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-2e52c0e755d75f1cb22e805e","quote":"1 januari 2025 (Art.19) (Art.2) (Art.20) (Art.3-Art.17)"},{"id":"e6","sourceId":"income-tax-ratifying-act-2025-12-11","passageId":"p-0668fdb8f0f54bfd25dffa8e","quote":"Worden bekrachtigd met ingang van hun respectieve datum van inwerkingtreding:"},{"id":"e7","sourceId":"income-tax-ratifying-act-2025-12-11","passageId":"p-0668fdb8f0f54bfd25dffa8e","quote":"het koninklijk besluit van 20 december 2024 ter invoering van de investeringslijsten en de klimaat- en milieu-uitsluitingslijst bedoeld in de artikelen 69/1 en 75, tweede lid, van het Wetboek van de inkomstenbelastingen 1992"},{"id":"e8","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-bf68cab2f662f9119f7ff798","quote":"Bij gebreke van deze bekrachtiging binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad worden de lijsten en besluiten geacht nooit uitwerking te hebben gehad."}],"actor":{"text":"Taxpayer claiming the basic investment deduction.","evidenceIds":["e1"]},"action":{"text":"Cannot claim the basic deduction for fixed assets based on or using substances harmful to the environment and climate that appear on the King's exclusion list.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The exclusion list ('klimaat- en milieu-uitsluitingslijst') was set by the royal decree of 20 December 2024 and ratified, with effect from its entry into force, by art. 2, 2° of the Act of 11 December 2025; art. 77 as amended by the Act of 12 May 2024 makes such a list deemed never to have had effect unless ratified by law within twelve months of its publication.","evidenceIds":["e6","e7","e8"]}],"exceptions":[{"text":"Assets for which no economically comparable carbon-free alternative exists stay eligible.","evidenceIds":["e1"]}],"timing":[{"text":"Applies to assets acquired or created from 1 January 2025.","evidenceIds":["e4","e5"]}],"limitations":["Research package rq-d496edc4bf8cd9af906c0fe50a9dba69.","Source: Act of 12 May 2024 on various fiscal provisions (various-fiscal-provisions-act-2024-05-12), Justel consolidated Dutch text with updates to 27 February 2026. The passages have no version ID; force on the research date (8 December 2026) and later amendments of the Income Tax Code were not verified against the Belgian Official Gazette. The Income Tax Code 1992 itself is not archived in consolidated form, so the amended articles were read only as quoted by this act.","The extracted Justel text replaces accented letters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them, so some stop mid-phrase. Read the original before relying on wording or numbers.","The 'klimaat- en milieu-uitsluitingslijst' itself (royal decree of 20 December 2024, ratified by the Act of 11 December 2025, art. 2, 2°) is not archived; which construction machines or vehicles (for example fossil-fuel equipment) it covers is unknown.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: both reviews (MINOR) noted that the archived Act of 11 December 2025 (income-tax-ratifying-act-2025-12-11, p-0668fdb8f0f54bfd25dffa8e) ratifies the royal decree of 20 December 2024 that sets the exclusion list, and that art. 77 (p-bf68cab2f662f9119f7ff798) makes ratification within twelve months a condition of the list's effect. Added as a condition; the list's content stays unknown."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e4"],"note":"Article 21 of the Act of 12 May 2024 on various fiscal provisions applies the new investment deduction to assets acquired or created from 1 January 2025. The Royal Decree of 20 December 2024 with the lists of assets is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-84486baa-81aa-489d-ac00-1d108aa03a32

- inputSha256: `4cdd259afb5fa0b6a667c54b609ec089a36673ad9d2e567a456897676715ab1b`
- dependencyDigests: `{}`
- passages: various-fiscal-provisions-act-2024-05-12/p-13beed4942e931556e450e3c (context), various-fiscal-provisions-act-2024-05-12/p-195f694d210cc512c4eabe1f (cited), various-fiscal-provisions-act-2024-05-12/p-fd4c1ff28a7aaa8db8471ea1 (cited), various-fiscal-provisions-act-2024-05-12/p-80dfc4e7429931ce2672dc1a (context), various-fiscal-provisions-act-2024-05-12/p-e9de9bc0fd3c9e764f8854db (cited), various-fiscal-provisions-act-2024-05-12/p-6d0a7b7df4409dd9d8e021d3 (context), various-fiscal-provisions-act-2024-05-12/p-b218c8ac26173a1d41ad8b4c (context), various-fiscal-provisions-act-2024-05-12/p-bf68cab2f662f9119f7ff798 (cited), various-fiscal-provisions-act-2024-05-12/p-63cfa357cc38ec4a633e9a60 (context), various-fiscal-provisions-act-2024-05-12/p-f569f5b9083047b408544d26 (context), various-fiscal-provisions-act-2024-05-12/p-2e52c0e755d75f1cb22e805e (cited), various-fiscal-provisions-act-2024-05-12/p-9f30eebd9ceed97e322bcf61 (context), act-2025-12-18-various-tax/p-ca98e79192a2fc61350d8360 (context), act-2025-12-18-various-tax/p-544b34955ca80de6070dfbd2 (cited), act-2025-12-18-various-tax/p-bddd69355bb8ff1ec4a53771 (context), act-2025-12-18-various-tax/p-f33bd478095efa17cae6c7f7 (context), act-2025-12-18-various-tax/p-626f54d8ec1376615154d5eb (cited), act-2025-12-18-various-tax/p-d066038afa56a7850ea5b762 (context), various-fiscal-provisions-act-2024-05-12/p-7f0846c235af92d978c9f98b (context), various-fiscal-provisions-act-2024-05-12/p-71ee8c68a67ce870175d79c4 (cited), various-fiscal-provisions-act-2024-05-12/p-c53bcc1adedd27f6d3e8864c (context), income-tax-ratifying-act-2025-12-11/p-d234d78c6211c3874b8f8148 (context), income-tax-ratifying-act-2025-12-11/p-0668fdb8f0f54bfd25dffa8e (cited), income-tax-ratifying-act-2025-12-11/p-67620345ae8a910abb8dfc79 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-84486baa-81aa-489d-ac00-1d108aa03a32","kind":"financial","title":"Increased thematic investment deduction (Income Tax Code arts. 69/1 and 69/3, Act of 12 May 2024): four themes (energy, zero-emission transport, environment, supporting digital) defined by royal-decree lists valid three years; not for undertakings in difficulty or with an outstanding recovery order, and only with a motivated certificate from the competent authority attached to the tax return","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-195f694d210cc512c4eabe1f","quote":"kent volgende thema's waarbinnen de investeringen moeten gebeuren:"},{"id":"e2","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-195f694d210cc512c4eabe1f","quote":"investering in koolstofemissievrij vervoer;"},{"id":"e3","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-195f694d210cc512c4eabe1f","quote":"De verhoogde thematische aftrek kan niet worden toegepast door ondernemingen in moeilijkheden of door een onderneming waarvoor een bevel tot terugvordering uitstaat"},{"id":"e4","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-195f694d210cc512c4eabe1f","quote":"De verhoogde thematische aftrek kan bovendien enkel worden toegepast op vaste activa waarvoor geen gewestelijke steun wordt aangevraagd, behalve in de gevallen die door de Koning worden bepaald."},{"id":"e5","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-195f694d210cc512c4eabe1f","quote":"De energie-investeringslijst, een wijziging of een latere toevoeging eraan is drie jaar geldig."},{"id":"e6","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-fd4c1ff28a7aaa8db8471ea1","quote":"betreft aanschaffingen van digitale vaste activa ter ondersteuning van de in paragraaf 1, eerste lid, 1"},{"id":"e7","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-fd4c1ff28a7aaa8db8471ea1","quote":"De investeringslijst voor digitale ondersteuning, een wijziging of een latere toevoeging eraan is drie jaar geldig."},{"id":"e8","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-e9de9bc0fd3c9e764f8854db","quote":"bedoelde investeringsaftrek moet de belastingplichtige een attest bij de aangifte voegen van het door dit artikel aangewezen gewest of de door dit artikel aangewezen federale minister."},{"id":"e9","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-e9de9bc0fd3c9e764f8854db","quote":"bedoelde investeringsaftrek wordt niet verleend indien de investering onredelijke schade voor het leefmilieu met zich meebrengt of als er geen conformiteit is met een investering op de respectievelijke lijst."},{"id":"e10","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-e9de9bc0fd3c9e764f8854db","quote":"wordt beoordeeld op basis van de lijst die van kracht is op het moment van de indiening van de aanvraag van de attestering."},{"id":"e11","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-bf68cab2f662f9119f7ff798","quote":"De Koning kan in de in artikel 69/1"},{"id":"e12","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-bf68cab2f662f9119f7ff798","quote":"Bij gebreke van deze bekrachtiging binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad worden de lijsten en besluiten geacht nooit uitwerking te hebben gehad."},{"id":"e13","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-2e52c0e755d75f1cb22e805e","quote":"1 januari 2025 (Art.19) (Art.2) (Art.20) (Art.3-Art.17)"},{"id":"e14","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-195f694d210cc512c4eabe1f","quote":"nt energieverbruik en hernieuwbare energie;"},{"id":"e15","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-195f694d210cc512c4eabe1f","quote":"milieuvriendelijke investering;"},{"id":"e16","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-195f694d210cc512c4eabe1f","quote":"ondersteunende digitale investering."},{"id":"e17","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-e9de9bc0fd3c9e764f8854db","quote":"Er wordt een attest uitgereikt door de bevoegde overheid waarin wordt gemotiveerd waarom aan de specificaties vermeld in de lijsten bedoeld in artikel 69/1 is voldaan."},{"id":"e18","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-195f694d210cc512c4eabe1f","quote":"nmalig met een termijn van twee jaar verlengen."},{"id":"e19","sourceId":"act-2025-12-18-various-tax","passageId":"p-544b34955ca80de6070dfbd2","quote":"ingevoegd bij de wet van 12 mei 2024, wordt het derde lid opgeheven."},{"id":"e20","sourceId":"act-2025-12-18-various-tax","passageId":"p-626f54d8ec1376615154d5eb","quote":"zijn van toepassing op activa verkregen of tot stand gebracht vanaf 1 januari 2025."},{"id":"e21","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-71ee8c68a67ce870175d79c4","quote":"De artikelen 3 tot 17 en 20 zijn van toepassing op vanaf 1 januari 2025 verkregen of tot stand gebrachte vaste activa."},{"id":"e22","sourceId":"income-tax-ratifying-act-2025-12-11","passageId":"p-0668fdb8f0f54bfd25dffa8e","quote":"Worden bekrachtigd met ingang van hun respectieve datum van inwerkingtreding:"},{"id":"e23","sourceId":"income-tax-ratifying-act-2025-12-11","passageId":"p-0668fdb8f0f54bfd25dffa8e","quote":"het koninklijk besluit van 20 december 2024 ter invoering van de investeringslijsten en de klimaat- en milieu-uitsluitingslijst bedoeld in de artikelen 69/1 en 75, tweede lid, van het Wetboek van de inkomstenbelastingen 1992"}],"actor":{"text":"Taxpayer claiming the increased thematic investment deduction.","evidenceIds":["e8"]},"action":{"text":"Attaches to its tax return a certificate from the competent region or federal minister showing that the asset meets the specifications of the applicable list.","evidenceIds":["e8","e10","e17"]},"conditions":[{"text":"The asset must fall within one of the four themes and appear on the relevant royal-decree list (for example the transport list for zero-emission vehicles).","evidenceIds":["e1","e2","e6","e9","e14","e15","e16"]},{"text":"Conformity is judged on the list in force when the certificate is requested; the deduction is refused if the investment causes unreasonable environmental harm or does not conform to the list.","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"Not available to undertakings in difficulty or with an outstanding recovery order following a Commission decision declaring aid granted by Belgium unlawful and incompatible with the internal market.","evidenceIds":["e3"]}],"timing":[{"text":"Each list is valid three years, and the King extends it once by two years if no new list is adopted in time; lists must be confirmed by statute within 12 months of publication or are deemed never to have had effect. Applies to assets acquired or created from 1 January 2025 (art. 21 of the Act of 12 May 2024).","evidenceIds":["e5","e7","e12","e13","e18","e21"]},{"text":"History: the third paragraph of art. 69/1, § 1 as inserted in 2024 allowed the deduction only for assets for which no regional aid is requested, save cases set by the King. Art. 30 of the Act of 18 December 2025 repealed that paragraph, and art. 33 applies the repeal to assets acquired or created from 1 January 2025, so the regional-aid exclusion does not apply to any asset under this regime.","evidenceIds":["e4","e19","e20","e21"]},{"text":"The royal decree of 20 December 2024 introducing the investment lists of art. 69/1 was ratified by art. 2, 2° of the Act of 11 December 2025, with effect from its own entry into force.","evidenceIds":["e22","e23"]}],"quantities":[{"text":"The King may enter a maximum amount for specific assets in the lists.","evidenceIds":["e11"]}],"limitations":["Research package rq-d496edc4bf8cd9af906c0fe50a9dba69.","Source: Act of 12 May 2024 on various fiscal provisions (various-fiscal-provisions-act-2024-05-12), Justel consolidated Dutch text with updates to 27 February 2026. The passages have no version ID; force on the research date (8 December 2026) and later amendments of the Income Tax Code were not verified against the Belgian Official Gazette. The Income Tax Code 1992 itself is not archived in consolidated form, so the amended articles were read only as quoted by this act.","The extracted Justel text replaces accented letters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them, so some stop mid-phrase. Read the original before relying on wording or numbers.","The royal-decree lists and the certificate procedure are not archived; the list contents, and whether a given asset is on a list in force, are unknown. The ratification of the royal decree of 20 December 2024 by the Act of 11 December 2025 is recorded under timing.","For Flie: no product rule; noted because zero-emission vans and machines may qualify and their purchase records sit with the company's vehicle data.","LR5 improvement 2026-12-11: the regional-aid exclusion was removed from the title and exceptions and recorded as repealed history (Act of 18 December 2025 arts. 30 and 33, archived as act-2025-12-18-various-tax); the 2025 application date is now cited to art. 21 of the Act of 12 May 2024; the stale limitation on statutory confirmation was replaced by the ratification in art. 2, 2° of the Act of 11 December 2025.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e21"],"note":"Article 21 of the Act of 12 May 2024 on various fiscal provisions applies the changed text to assets acquired or created from 1 January 2025. The repeal of the paragraph on regional aid follows the same date. The Royal Decree of 20 December 2024 with the lists of assets is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c6551a35-e746-449d-97b1-056aa1a05aed

- inputSha256: `3dfc5891c78bd1c7bca0eef6e71b54af5aa84aa8641abc3c130f0b37b1a122bd`
- dependencyDigests: `{}`
- passages: various-fiscal-provisions-act-2024-05-12/p-924741af4a76964f41180d40 (context), various-fiscal-provisions-act-2024-05-12/p-7bc26b44e3ad9c5eec0a0592 (cited), various-fiscal-provisions-act-2024-05-12/p-f638a208a56c21ea2f6d2fd2 (context), various-fiscal-provisions-act-2024-05-12/p-f569f5b9083047b408544d26 (context), various-fiscal-provisions-act-2024-05-12/p-2e52c0e755d75f1cb22e805e (cited), various-fiscal-provisions-act-2024-05-12/p-9f30eebd9ceed97e322bcf61 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c6551a35-e746-449d-97b1-056aa1a05aed","kind":"obligation","title":"Insurance operations tax: policyholder pays and files when the insurer has no responsible representative or the tax is unpaid (Code of various duties and taxes art. 179/2 § 2)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-7bc26b44e3ad9c5eec0a0592","quote":"Bij gebrek aan aansprakelijke vertegenwoordiger of in geval van afwezigheid van betaling van de taks, is de verzekeringnemer of, indien de verzekeringnemer een rechtspersoon is, de Belgische inrichting op wie het contract van toepassing is, gehouden tot het betalen van de taks binnen een termijn van drie maanden te rekenen vanaf de vastgestelde vervaldatum voor elke premie."},{"id":"e2","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-7bc26b44e3ad9c5eec0a0592","quote":"De aangifte wordt ingediend uiterlijk de laatste werkdag voorafgaand aan de uiterste betaaldatum."},{"id":"e3","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-7bc26b44e3ad9c5eec0a0592","quote":"Indien de aangifte niet binnen de bepaalde termijn wordt ingediend, wordt een boete verbeurd van 12,50 euro per week vertraging. Iedere begonnen week wordt voor een gehele week aangerekend."},{"id":"e4","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-7bc26b44e3ad9c5eec0a0592","quote":"De verzekeringsonderneming en zijn aansprakelijke vertegenwoordiger zijn hoofdelijk aansprakelijk voor de betaling van elke verschuldigde som met betrekking tot de belastbare verzekeringsverrichtingen."},{"id":"e5","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-2e52c0e755d75f1cb22e805e","quote":"8 juni 2024 (Art.108) (Art.109) (Art.81) (Art.82)"}],"actor":{"text":"Policyholder, or for a legal person the Belgian establishment the insurance contract concerns, for example a construction company insured with an insurer that has no responsible representative in Belgium.","evidenceIds":["e1"]},"action":{"text":"Pays the annual tax on insurance operations within three months of each premium due date and files a return by the last working day before that deadline.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies where either (a) the insurer has no responsible representative, or (b) the tax is not paid. The existence of a responsible representative does not relieve the policyholder when the tax is not paid; the insurer and its responsible representative are jointly and severally liable for every sum due (§ 1 second paragraph), which is not an exception to the policyholder's liability under § 2.","evidenceIds":["e1","e4"]}],"timing":[{"text":"Article 82 applies from 8 June 2024 per the Justel commencement list.","evidenceIds":["e5"]}],"quantities":[{"text":"Late filing fine EUR 12.50 per week; each started week counts in full.","evidenceIds":["e3"]}],"limitations":["Research package rq-645dcf00dcd4ad09db88966566de31fb.","Source: Act of 12 May 2024 on various fiscal provisions (various-fiscal-provisions-act-2024-05-12), Justel consolidated Dutch text with updates to 27 February 2026. The passages have no version ID.","The extracted Justel text replaces accented letters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them, so some stop mid-phrase. Read the original before relying on wording or numbers.","The article number appears in the extract as '1792' because a superscript is lost; it is read here as art. 179/2 (or 179²) of the Code of various duties and taxes, which was not verified. The tax rates and the Code itself are not archived. § 2 itself lists the return's minimum content (identification of the taxpayer and any agent, period, taxable base, exemptions, set-offs and balance due); the further rules, form and content set by the King are not archived.","For Flie: no product rule; relevant to the company's insurance administration only.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: removed the insurer/representative joint liability from exceptions (it does not relieve the policyholder) and stated it inside the alternative condition; corrected the note on the return's content; shortened the title. Payment, return and late-filing fine stay in one record because they form one paragraph with one trigger. Independent review of the new digest is required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-08","evidenceIds":["e5"],"note":"The official header of the Act of 12 May 2024 on various fiscal provisions gives 8 June 2024 as the start of article 82. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0bd52087-75a0-4a4d-ae07-ce93a3ee209f

- inputSha256: `94847fff5a2e2b6c8c6252b89380d8d0d816d103c4731f6264542b6b2f8a7ddd`
- dependencyDigests: `{}`
- passages: vat-act-2026-02-10/p-5424daf1f0344eb3783a22be (context), vat-act-2026-02-10/p-cad6861e02310a49256f9c3e (cited), vat-act-2026-02-10/p-4a9b6c16c720085d11b7d486 (context), vat-act-2026-02-10/p-f65a4ea652866942ff4fd61a (cited), vat-act-2026-02-10/p-a180a895b1261956e3574b5e (context), vat-act-2026-02-10/p-73004f4e18877244839cbedf (context), vat-act-2026-02-10/p-8bd2777ad890a4792ee54968 (cited), vat-act-2026-02-10/p-1bec9bfa82f88c052b0a04fe (context), vat-act-2026-02-10/p-d249ef38fefd9ee28450a294 (context), vat-act-2026-02-10/p-4b897e01956cfb4b2be81cb2 (cited), vat-act-2026-02-10/p-90b4e65f5c88de141a3c65d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0bd52087-75a0-4a4d-ae07-ce93a3ee209f","kind":"obligation","title":"VAT credit refund (VAT Code art. 76, § 1 as replaced by the Act of 10 February 2026): on express request, an excess of deductible over due VAT in a periodic return is refunded by the end of the third month after the return period, only if all returns of the preceding six months and that return were filed on time; otherwise it goes to the VAT provision account, and it is withheld, whether or not a refund was requested, for disputed debts, suspected incorrect returns or unanswered information requests (no moratorium interest during that withholding)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-act-2026-02-10","passageId":"p-cad6861e02310a49256f9c3e","quote":"het overschot op uitdrukkelijk verzoek van de belastingplichtige of van zijn in artikel 55,"},{"id":"e2","sourceId":"vat-act-2026-02-10","passageId":"p-cad6861e02310a49256f9c3e","quote":"uiterlijk op het einde van de derde maand volgend op het aangiftetijdvak van de in artikel 53,"},{"id":"e3","sourceId":"vat-act-2026-02-10","passageId":"p-cad6861e02310a49256f9c3e","quote":"bedoelde aangiften met betrekking tot de laatste zes maanden die voorafgaan aan het aangiftetijdvak van de aangifte die aanleiding heeft gegeven tot het overschot, alsmede die laatste aangifte, zijn ingediend binnen de termijn en volgens de nadere regels, opgelegd in uitvoering van die bepaling."},{"id":"e4","sourceId":"vat-act-2026-02-10","passageId":"p-cad6861e02310a49256f9c3e","quote":"wordt dat overschot naar de in artikel 83bis bedoelde Provisierekening btw van de belastingplichtige overgeschreven"},{"id":"e5","sourceId":"vat-act-2026-02-10","passageId":"p-cad6861e02310a49256f9c3e","quote":"tot beloop van een aan te zuiveren belastingschuld van die belastingplichtige in het voordeel van de administratie, indien die belastingschuld geen schuldvordering vormt die geheel of gedeeltelijk zeker, opeisbaar en vaststaand is;"},{"id":"e6","sourceId":"vat-act-2026-02-10","passageId":"p-cad6861e02310a49256f9c3e","quote":"wanneer de belastingplichtige niet binnen de in artikel 62, tweede lid,"},{"id":"e7","sourceId":"vat-act-2026-02-10","passageId":"p-cad6861e02310a49256f9c3e","quote":"De in het zesde lid bedoelde inhouding geldt als bewarend beslag onder derden in de zin van artikel 1445 van het Gerechtelijk Wetboek."},{"id":"e8","sourceId":"vat-act-2026-02-10","passageId":"p-f65a4ea652866942ff4fd61a","quote":"Er is echter geen moratoriuminterest verschuldigd:"},{"id":"e9","sourceId":"vat-act-2026-02-10","passageId":"p-f65a4ea652866942ff4fd61a","quote":"uiterlijk tot op het einde van de derde maand volgend op de maand waarin de belastingplichtige de in artikel 76,"},{"id":"e10","sourceId":"vat-act-2026-02-10","passageId":"p-cad6861e02310a49256f9c3e","quote":"wanneer er ernstige vermoedens of bewijzen bestaan dat"},{"id":"e11","sourceId":"vat-act-2026-02-10","passageId":"p-8bd2777ad890a4792ee54968","quote":"treden in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e12","sourceId":"vat-act-2026-02-10","passageId":"p-4b897e01956cfb4b2be81cb2","quote":"Publicatie: 20 februari 2026"},{"id":"e13","sourceId":"vat-act-2026-02-10","passageId":"p-cad6861e02310a49256f9c3e","quote":"De Koning bepaalt de gevallen waarin de in het eerste lid bedoelde termijn van drie maanden kan worden verminderd, alsook de termijn waarbinnen het overschot wordt teruggegeven."}],"actor":{"text":"VAT-registered taxable person filing periodic VAT returns whose deductible VAT exceeds the VAT due in a period.","evidenceIds":["e1"]},"action":{"text":"Obtains a refund of the excess by express request, paid by the end of the third month after the return period, or else sees it transferred to its VAT provision account.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"All periodic returns for the six months before the period that produced the excess, and that return itself, must have been filed on time and in the prescribed manner.","evidenceIds":["e3"]}],"exceptions":[{"text":"The excess is withheld up to a tax debt that is not yet certain, due and fixed; where there are serious indications that earlier returns are incorrect; or where requested information was not provided within the art. 62 deadline. The withholding counts as a conservatory garnishment.","evidenceIds":["e5","e6","e7","e10"]}],"timing":[{"text":"Chapter 4 (arts. 11 to 14) entered into force on publication day, 20 February 2026. No moratorium interest runs during a withholding for missing information at the latest until the end of the third month after the month in which the information is provided.","evidenceIds":["e8","e9","e11","e12"]}],"quantities":[{"text":"Refund deadline: end of the third month after the return period (the King may shorten it).","evidenceIds":["e2","e13"]}],"limitations":["Research package rq-2c3b35d1fea45c733f08cff7bb255e9f.","Source: Act of 10 February 2026 with various provisions on VAT (vat-act-2026-02-10), Justel Dutch text (published 20 February 2026; general commencement 2 March 2026). The passages have no version ID; force on 8 December 2026 and later amendments were not verified against the Belgian Official Gazette.","The extracted Justel text replaces accented letters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them. Read the original before relying on wording.","The royal decree conditions for the refund are in royal decree no. 4 on VAT restitutions, art. 8/1, archived in the unofficial FisconetPlus collection (vat-royal-decrees-fisconet-collection-2026-02; see lk-021841b3-b280-41bf-a585-b52795f6cd1c) and not re-read here. Circular 2025/C/32 on the new VAT chain is not archived. Art. 334 of the Programme Act of 27 December 2004 (offset against other debts) is reserved and was not read.","For Flie: no product rule; VAT returns are outside Flie's scope.","LR5 improvement 2026-12-11: the title now says the excess is withheld (art. 76, § 1, sixth paragraph: \"wordt ingehouden\"), whether or not a refund was requested, instead of \"can be withheld\".","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-02-20","evidenceIds":["e11","e12"],"note":"Chapter 4 (arts. 11 to 14) of the Act of 10 February 2026 entered into force on the day of publication, 20 February 2026 (art. 22). The clause does not say from which return, invoice or period the new wording first applies. An earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6cdf2ad2-a1eb-4587-8bd7-ea9f9c9930dd

- inputSha256: `1afed472bb85d0109037df7052fce2cca1c284c7e9e85ff62c1b42fa766e46b4`
- dependencyDigests: `{}`
- passages: vat-act-2026-02-10/p-bd75ecab2b482174aef4a08a (context), vat-act-2026-02-10/p-5424daf1f0344eb3783a22be (cited), vat-act-2026-02-10/p-cad6861e02310a49256f9c3e (context), vat-act-2026-02-10/p-73004f4e18877244839cbedf (context), vat-act-2026-02-10/p-8bd2777ad890a4792ee54968 (cited), vat-act-2026-02-10/p-1bec9bfa82f88c052b0a04fe (context), vat-act-2026-02-10/p-d249ef38fefd9ee28450a294 (context), vat-act-2026-02-10/p-4b897e01956cfb4b2be81cb2 (cited), vat-act-2026-02-10/p-90b4e65f5c88de141a3c65d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6cdf2ad2-a1eb-4587-8bd7-ea9f9c9930dd","kind":"obligation","title":"New VAT chain: a proposal for a replacement VAT return is notified by ordinary letter, effective on the third working day after it is handed to the universal postal provider unless the addressee proves otherwise; if the taxable person files no return within the stated deadline, the replacement return and the tax set in it become final and are notified the same way (VAT Code art. 53, § 1ter as amended by art. 11 of the Act of 10 February 2026)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-act-2026-02-10","passageId":"p-5424daf1f0344eb3783a22be","quote":"wordt aan de in het eerste lid bedoelde belastingplichtige ter kennis gebracht bij gewone brief, en heeft uitwerking op de derde werkdag die volgt op die waarop de brief aan de aanbieder van de universele postdienst overhandigd werd, tenzij de geadresseerde het tegendeel bewijst."},{"id":"e2","sourceId":"vat-act-2026-02-10","passageId":"p-5424daf1f0344eb3783a22be","quote":"Wanneer de in het eerste lid bedoelde belastingplichtige de in het vijfde lid bedoelde aangifte niet heeft ingediend binnen de erin vermelde termijn, wordt de vervangende aangifte definitief"},{"id":"e3","sourceId":"vat-act-2026-02-10","passageId":"p-5424daf1f0344eb3783a22be","quote":"aan de in het eerste lid bedoelde belastingplichtige ter kennis gebracht bij gewone brief die de in het vierde lid bedoelde vermeldingen omvat."},{"id":"e4","sourceId":"vat-act-2026-02-10","passageId":"p-8bd2777ad890a4792ee54968","quote":"treden in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e5","sourceId":"vat-act-2026-02-10","passageId":"p-4b897e01956cfb4b2be81cb2","quote":"Publicatie: 20 februari 2026"}],"actor":{"text":"VAT administration and the taxable person that did not file a periodic VAT return.","evidenceIds":["e1"]},"action":{"text":"The administration notifies the proposed replacement return by ordinary letter; if the taxable person does not file its own return within the deadline, the replacement return and the tax due become final and are notified by ordinary letter.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Notification takes effect on the third working day after the letter is handed to the universal postal service provider, unless the addressee proves otherwise. Chapter 4 entered into force on 20 February 2026.","evidenceIds":["e1","e4","e5"]}],"limitations":["Research package rq-2c3b35d1fea45c733f08cff7bb255e9f.","Source: Act of 10 February 2026 with various provisions on VAT (vat-act-2026-02-10), Justel Dutch text (published 20 February 2026; general commencement 2 March 2026). The passages have no version ID; force on 8 December 2026 and later amendments were not verified against the Belgian Official Gazette.","The extracted Justel text replaces accented letters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them. Read the original before relying on wording.","The first, fifth and other paragraphs of art. 53, § 1ter (who receives a proposal, the deadline to file) are not quoted in this act and were not read; vat-code-art-53 holds the consolidated text.","For Flie: no product rule.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-02-20","evidenceIds":["e4","e5"],"note":"Art. 11 (chapter 4) of the Act of 10 February 2026 entered into force on the day of publication, 20 February 2026 (art. 22). The clause does not say from which return, invoice or period the new wording first applies. An earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6dff05d7-c47b-43ad-b81c-e090b4e9b3b1

- inputSha256: `36dafbea4e7dc76cc392886ae1c23f8c969ddb9eba6be9ee4a42879b4bdebc98`
- dependencyDigests: `{}`
- passages: vat-act-2026-02-10/p-949ff5293894432b66514bd2 (context), vat-act-2026-02-10/p-d9d5b6332b4e8f674b6b1eaa (cited), vat-act-2026-02-10/p-ba4eeb05295827d8b3a1607b (context), vat-act-2026-02-10/p-73004f4e18877244839cbedf (context), vat-act-2026-02-10/p-8bd2777ad890a4792ee54968 (cited), vat-act-2026-02-10/p-1bec9bfa82f88c052b0a04fe (context), vat-act-2026-02-10/p-d249ef38fefd9ee28450a294 (context), vat-act-2026-02-10/p-4b897e01956cfb4b2be81cb2 (cited), vat-act-2026-02-10/p-90b4e65f5c88de141a3c65d9 (context), vat-act-2026-02-10/p-92ff3abffed41989e68a496c (cited), vat-act-2026-02-10/p-436e7592a2d5d4f68a68dcee (context), vat-code-art-53/p-ebd5ebb2410ca74994b04280 (context), vat-code-art-53/p-c9b411e2e9d0e3a98e4a8e2c (cited), vat-code-art-53/p-e4fca6f1cff90b5854bc330c (context), vat-circular-2026-c-65/p-c62b5b71c46ce72f4b59d53e (context), vat-circular-2026-c-65/p-bcd6b8695ca8039bd783595e (cited), vat-circular-2026-c-65/p-fc238f2657e4633dc80711e6 (context), vat-code-art-53/p-052e48d15b0e5f08c85e3cfc (context), vat-code-art-53/p-72f5aef3b5b710f5b8d1cbdc (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-6dff05d7-c47b-43ad-b81c-e090b4e9b3b1","kind":"exception","title":"No duty to issue a structured electronic invoice when the recipient cannot receive one for technical reasons, but an ordinary invoice under VAT Code art. 53, § 2 must still be issued (art. 53, § 2bis as supplemented by art. 4 of the Act of 10 February 2026, in force 20 February 2026)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-act-2026-02-10","passageId":"p-d9d5b6332b4e8f674b6b1eaa","quote":"De in het eerste lid bedoelde belastingplichtige is er niet toe gehouden een gestructureerde elektronische factuur uit te reiken of te laten uitreiken wanneer de bestemmeling van die in deze paragraaf bedoelde gestructureerde elektronische factuur om technische redenen niet in staat is om die factuur zelf of via een derde in zijn naam en voor zijn rekening te ontvangen."},{"id":"e2","sourceId":"vat-act-2026-02-10","passageId":"p-d9d5b6332b4e8f674b6b1eaa","quote":"De in het eerste lid bedoelde belastingplichtige blijft in dat geval echter onderworpen aan de verplichting om een factuur uit te reiken overeenkomstig paragraaf 2."},{"id":"e3","sourceId":"vat-act-2026-02-10","passageId":"p-d9d5b6332b4e8f674b6b1eaa","quote":"de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU"},{"id":"e4","sourceId":"vat-act-2026-02-10","passageId":"p-8bd2777ad890a4792ee54968","quote":"treden in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e5","sourceId":"vat-act-2026-02-10","passageId":"p-4b897e01956cfb4b2be81cb2","quote":"Publicatie: 20 februari 2026"},{"id":"e6","sourceId":"vat-act-2026-02-10","passageId":"p-92ff3abffed41989e68a496c","quote":"wat de invoering van de verplichting tot elektronische facturering betreft, wordt het tweede lid opgeheven."},{"id":"e7","sourceId":"vat-code-art-53","passageId":"p-c9b411e2e9d0e3a98e4a8e2c","quote":"Art. 53, met ingang van 20.02.2026 (Art.4 en Art.11 ,W. 10.02.2026, B.S. 20.02.2026, Numac: 2026001291)"},{"id":"e8","sourceId":"vat-circular-2026-c-65","passageId":"p-bcd6b8695ca8039bd783595e","quote":"In dat geval kan de ontvanger zijn recht op aftrek uitoefenen op basis van de factuur die hem door zijn leverancier of dienstverrichter in een andere vorm (op papier of in een andere elektronische vorm) wordt uitgereikt."},{"id":"e9","sourceId":"vat-code-art-53","passageId":"p-72f5aef3b5b710f5b8d1cbdc","quote":"mag van die normen afwijken mits akkoord tussen de betrokken partijen en op voorwaarde dat hij de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU in acht neemt."}],"actor":{"text":"Belgian-established VAT-registered supplier otherwise obliged to issue a structured electronic invoice (art. 53, § 2bis, first paragraph).","evidenceIds":["e1"]},"action":{"text":"Is not required to issue a structured electronic invoice to a recipient that, for technical reasons, cannot receive it itself or through a third party, but must then issue an invoice under art. 53, § 2.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The recipient is technically unable to receive the structured invoice itself or via a third party acting in its name and for its account.","evidenceIds":["e1"]},{"text":"Not a condition of this exception (context from the same amending article): Art. 4 also replaces, in the second paragraph, the reference to EN 16931-1 and CEN/TS 16931-2 by 'the European standard on electronic invoicing and its list of syntaxes under Directive 2014/55/EU': in the consolidated art. 53, § 2bis that is the minimum a supplier must respect when the parties agree to deviate from the standards set by the King (see lk-99e8ade9-067c-49b8-9429-8d0eca0867d0).","evidenceIds":["e3","e9"]}],"exceptions":[{"text":"Not an exception to the supplier's duty but a consequence for the recipient, from guidance only (circular 2026/C/65, not law): the recipient may then deduct VAT on the invoice issued on paper or in another electronic form.","evidenceIds":["e8"]}],"timing":[{"text":"Art. 4 entered into force on the day of publication in the Belgian Official Gazette, 20 February 2026; FisconetPlus shows art. 53 in this version from 20 February 2026.","evidenceIds":["e4","e5","e7"]},{"text":"Art. 6 repeals the second paragraph of art. 6 (commencement) of the Act of 6 February 2024 on e-invoicing.","evidenceIds":["e6"]}],"limitations":["Research package rq-2c3b35d1fea45c733f08cff7bb255e9f (art. 4 is context passage p-d9d5b6332b4e8f674b6b1eaa, outside the package; art. 6 p-92ff3abffed41989e68a496c is in it).","Source: Act of 10 February 2026 with various provisions on VAT (vat-act-2026-02-10), Justel Dutch text (published 20 February 2026; general commencement 2 March 2026). The passages have no version ID; force on 8 December 2026 and later amendments were not verified against the Belgian Official Gazette.","The extracted Justel text replaces accented letters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them. Read the original before relying on wording.","Art. 4 also replaces the reference to EN 16931-1 and CEN/TS 16931-2 with 'the European standard on electronic invoicing and its list of syntaxes under Directive 2014/55/EU' (e3) and deletes 'of 3°' in the first and fifth paragraphs; the effect of that deletion was not traced. Art. 6 repeals the second paragraph of art. 6 of the Act of 6 February 2024 (e6); the repealed text is no longer in the archived consolidation and was not read.","How a supplier must establish the recipient's technical inability, and whether the e-invoicing royal decree's agreed-alternative and Peppol-capability rules interact with this exception, are not stated here. Guidance (circular 2026/C/65, not law) says the recipient may then deduct VAT on the paper or other electronic invoice (e8).","For Flie: an invoice export would need a fallback PDF or paper invoice path and a record of why a structured invoice was not sent; Flie does not issue invoices in its current scope.","LR5 improvement 2026-12-11: the guidance statement on the recipient's deduction and the EN-standard change are now labelled as not being an exception or condition of this rule; they were kept in place because each evidence item of a schema 1.1.0 record must be cited by a claim.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-02-20","evidenceIds":["e4","e5"],"note":"Art. 4 of the Act of 10 February 2026 entered into force on the day of publication, 20 February 2026 (art. 22). The duty to issue structured electronic invoices itself is older. Circular 2026/C/65, also quoted, is guidance. The clause does not say from which return, invoice or period the new wording first applies. An earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b8197c50-63e2-4699-9875-4d3fb60f6e37

- inputSha256: `295c6588a531a45b15ab800abad417d6002126871cb061b0826c3226482c0dc9`
- dependencyDigests: `{}`
- passages: vat-act-2026-02-10/p-f65a4ea652866942ff4fd61a (context), vat-act-2026-02-10/p-a180a895b1261956e3574b5e (cited), vat-act-2026-02-10/p-6bce7ad427c991fd006443ab (cited), vat-act-2026-02-10/p-000d5f514736cb776de06719 (context), vat-act-2026-02-10/p-73004f4e18877244839cbedf (context), vat-act-2026-02-10/p-8bd2777ad890a4792ee54968 (cited), vat-act-2026-02-10/p-1bec9bfa82f88c052b0a04fe (context), vat-act-2026-02-10/p-d249ef38fefd9ee28450a294 (context), vat-act-2026-02-10/p-4b897e01956cfb4b2be81cb2 (cited), vat-act-2026-02-10/p-90b4e65f5c88de141a3c65d9 (context), vat-circular-2026-c-65/p-017285ab0be381d6a725d583 (context), vat-circular-2026-c-65/p-01ca55602f2ddb2e5fa8375c (cited), vat-circular-2026-c-65/p-24ec53ddf59c1b9fb1ea6d14 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b8197c50-63e2-4699-9875-4d3fb60f6e37","kind":"exception","title":"Small-enterprise VAT exemption scheme (VAT Code arts. 56bis and 56ter as amended by the Act of 10 February 2026): a taxable person under the scheme cannot deduct VAT on goods and services used for its exempt supplies; the turnover threshold is reduced pro rata when activity starts during a calendar year, and the intention to apply the scheme must be notified to the VAT administration in advance","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-act-2026-02-10","passageId":"p-a180a895b1261956e3574b5e","quote":"De belastingplichtigen die de vrijstellingsregeling genieten, kunnen de belasting geheven van de goederen en diensten die ze gebruiken om hun handelingen te verrichten met vrijstelling van de belasting, niet in aftrek brengen."},{"id":"e2","sourceId":"vat-act-2026-02-10","passageId":"p-6bce7ad427c991fd006443ab","quote":"Wanneer de in het eerste lid bedoelde belastingplichtige zijn activiteit aanvangt in de loop van een kalenderjaar, wordt het in het eerste lid bedoelde bedrag verminderd in evenredigheid met het aantal verlopen dagen tussen 1 januari van het betrokken kalenderjaar en de datum van aanvang van de activiteit."},{"id":"e3","sourceId":"vat-act-2026-02-10","passageId":"p-6bce7ad427c991fd006443ab","quote":"De in het eerste lid bedoelde belastingplichtige die de vrijstellingsregeling wenst toe te passen, stelt voorafgaandelijk de administratie belast met de belasting over de toegevoegde waarde in kennis van zijn voornemen."},{"id":"e4","sourceId":"vat-act-2026-02-10","passageId":"p-8bd2777ad890a4792ee54968","quote":"De artikelen 3, 4, hoofdstukken 3 en 4, en artikel 16, 1"},{"id":"e5","sourceId":"vat-act-2026-02-10","passageId":"p-4b897e01956cfb4b2be81cb2","quote":"Inwerkingtreding : 2 maart 2026"},{"id":"e6","sourceId":"vat-circular-2026-c-65","passageId":"p-01ca55602f2ddb2e5fa8375c","quote":"'het totale jaarlijkse bedrag van de leveringen van goederen en diensten, exclusief btw, die door een belastingplichtige gedurende een kalenderjaar in België worden verricht', ongeacht welke belastingregeling de belastingplichtige geniet."}],"actor":{"text":"Small taxable person (for example a self-employed tradesperson) applying the VAT exemption scheme for small enterprises.","evidenceIds":["e1","e3"]},"action":{"text":"Cannot deduct input VAT on goods and services used for its exempt supplies; notifies the VAT administration in advance of its intention to apply the scheme.","evidenceIds":["e1","e3"]},"conditions":[{"text":"When activity starts during a calendar year, the turnover amount of art. 56ter, § 1, first paragraph is reduced in proportion to the days elapsed between 1 January and the start date.","evidenceIds":["e2"]}],"timing":[{"text":"Art. 16, 1° (pro rata) entered into force on publication, 20 February 2026; the other provisions, including art. 15 and art. 16, 2°, from 2 March 2026 per the Justel note.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"Guidance (circular 2026/C/65, not law): annual turnover in Belgium for the scheme is the total of supplies excluding VAT, whatever tax regime applies to them.","evidenceIds":["e6"]}],"limitations":["Research package rq-2c3b35d1fea45c733f08cff7bb255e9f (art. 16 context passage p-6bce7ad427c991fd006443ab; circular passage from rq-965acff777a457c876d7632fb4f5394f).","Source: Act of 10 February 2026 with various provisions on VAT (vat-act-2026-02-10), Justel Dutch text (published 20 February 2026; general commencement 2 March 2026). The passages have no version ID; force on 8 December 2026 and later amendments were not verified against the Belgian Official Gazette.","The extracted Justel text replaces accented letters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them. Read the original before relying on wording.","The threshold amount and the first paragraphs of arts. 56bis and 56ter are not in the archived act; the VAT Code articles are not archived. The labels '56bis' (scheme definitions, cited by the circular) and '56ter' (threshold, cited by the act) are taken from the texts as written.","For Flie: subcontractors under the scheme issue invoices without VAT; whether such a subcontractor is VAT-exempt is a fact the company must record from the subcontractor, not derive.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-02","evidenceIds":["e5"],"note":"Latest start among the parts stated here: arts. 15 and 16, 2°, of the Act of 10 February 2026 are not in the list of provisions in force on publication (art. 22) and start on 2 March 2026, the general date shown by Justel. The pro rata rule (art. 16, 1°) applies from 20 February 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dab51813-7748-4a65-8d75-0f5f42be934a

- inputSha256: `869f7c908ae7eb765d963fdc84ed244cf99b8a778abc6b23eb1df1d733bfea4e`
- dependencyDigests: `{}`
- passages: vat-act-2026-02-10/p-436e7592a2d5d4f68a68dcee (cited), vat-act-2026-02-10/p-4cb92cf77a1fe016c0779f72 (cited), vat-act-2026-02-10/p-c7237647668338b16dbde07e (cited), vat-act-2026-02-10/p-bd75ecab2b482174aef4a08a (cited), vat-act-2026-02-10/p-92ff3abffed41989e68a496c (context), vat-act-2026-02-10/p-d431da4db69d7a00969c917a (context), vat-act-2026-02-10/p-39a38a7d117e5053f09d4720 (cited), vat-act-2026-02-10/p-9aa43e973bc1b92dada8ad67 (context), vat-act-2026-02-10/p-5424daf1f0344eb3783a22be (context), vat-act-2026-02-10/p-73004f4e18877244839cbedf (context), vat-act-2026-02-10/p-8bd2777ad890a4792ee54968 (cited), vat-act-2026-02-10/p-1bec9bfa82f88c052b0a04fe (context), vat-act-2026-02-10/p-d249ef38fefd9ee28450a294 (context), vat-act-2026-02-10/p-4b897e01956cfb4b2be81cb2 (cited), vat-act-2026-02-10/p-90b4e65f5c88de141a3c65d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dab51813-7748-4a65-8d75-0f5f42be934a","kind":"definition","title":"Capital goods for VAT deduction revision include services used durably as working tools or operating means, excluding packaging, small equipment, small tools and office supplies meeting ministerial criteria; the 15-year period covers tax on building works, building acquisitions and real rights and on immovable works whose effects last as long as a new building, and 25 years applies to such buildings let under art. 44, § 3, 2°, d) (royal decree no. 3, arts. 6 and 9 as replaced by the Act of 10 February 2026, in force 20 February 2026)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-act-2026-02-10","passageId":"p-4cb92cf77a1fe016c0779f72","quote":"Voor de toepassing van dit besluit wordt verstaan onder bedrijfsmiddelen, de bedrijfsmiddelen en de diensten die kenmerken hebben die vergelijkbaar zijn met de kenmerken die doorgaans aan bedrijfsmiddelen worden toegeschreven"},{"id":"e2","sourceId":"vat-act-2026-02-10","passageId":"p-4cb92cf77a1fe016c0779f72","quote":"en de diensten die bestemd zijn om op een duurzame wijze te worden gebruikt als werkinstrumenten of exploitatiemiddelen."},{"id":"e3","sourceId":"vat-act-2026-02-10","passageId":"p-4cb92cf77a1fe016c0779f72","quote":"In het eerste lid worden niet bedoeld, verpakkingsmiddelen, klein materieel, klein gereedschap en kantoorbehoeften, wanneer die goederen voldoen aan de door de minister van Financi"},{"id":"e4","sourceId":"vat-act-2026-02-10","passageId":"p-c7237647668338b16dbde07e","quote":"de handelingen die strekken of bijdragen tot de oprichting van gebouwen of gedeelten van gebouwen;"},{"id":"e5","sourceId":"vat-act-2026-02-10","passageId":"p-c7237647668338b16dbde07e","quote":"de verkrijging van gebouwen of gedeelten van gebouwen, desgevallend met het bijhorend terrein;"},{"id":"e6","sourceId":"vat-act-2026-02-10","passageId":"p-c7237647668338b16dbde07e","quote":"bedoelde werken in onroerende staat op gebouwen of gedeelten van gebouwen waarvan de gevolgen een economische levensduur hebben die overeenkomt met die van een nieuw opgericht gebouw."},{"id":"e7","sourceId":"vat-act-2026-02-10","passageId":"p-c7237647668338b16dbde07e","quote":"bedraagt het herzieningstijdvak vijfentwintig jaar ten aanzien van de belasting geheven van gebouwen of gedeelten van gebouwen"},{"id":"e8","sourceId":"vat-act-2026-02-10","passageId":"p-436e7592a2d5d4f68a68dcee","quote":"beloopt het herzieningstijdperk evenwel vijftien jaar en heeft de herziening elk jaar plaats tot beloop van een vijftiende van het bedrag van die belasting."},{"id":"e9","sourceId":"vat-act-2026-02-10","passageId":"p-39a38a7d117e5053f09d4720","quote":"Herziening van de in aftrek gebrachte btw met betrekking tot bedrijfsmiddelen en diensten die kenmerken hebben die vergelijkbaar zijn met de kenmerken die doorgaans aan bedrijfsmiddelen worden toegeschreven"},{"id":"e10","sourceId":"vat-act-2026-02-10","passageId":"p-bd75ecab2b482174aef4a08a","quote":"De Koning kan de artikelen 6 en 9 van het koninklijk besluit nr. 3 van 10 december 1969"},{"id":"e11","sourceId":"vat-act-2026-02-10","passageId":"p-8bd2777ad890a4792ee54968","quote":"treden in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e12","sourceId":"vat-act-2026-02-10","passageId":"p-4b897e01956cfb4b2be81cb2","quote":"Publicatie: 20 februari 2026"},{"id":"e13","sourceId":"vat-act-2026-02-10","passageId":"p-c7237647668338b16dbde07e","quote":"bedoeld zakelijk recht op gebouwen of gedeelten van gebouwen, desgevallend met het bijhorend terrein;"}],"actor":{"text":"VAT-registered taxable person deducting input VAT on durable assets and services, and its customers for building works (the revision applies to the customer's deduction).","evidenceIds":["e1"]},"action":{"text":"Treats as capital goods subject to revision the tangible goods, real rights and services intended for durable use as working tools or operating means, and applies the 15- or 25-year period to the listed building-related tax.","evidenceIds":["e1","e2","e4","e5","e6","e7","e8","e13"]},"conditions":[{"text":"15 years: tax on operations contributing to the construction of buildings, acquisition of buildings or real rights on them, and immovable works on buildings whose effects have an economic life equal to a newly built building.","evidenceIds":["e4","e5","e6","e8","e13"]},{"text":"25 years: the same categories for buildings let under the conditions of VAT Code art. 44, § 3, 2°, d).","evidenceIds":["e7"]}],"exceptions":[{"text":"Packaging, small equipment, small tools and office supplies are not capital goods when they meet criteria set by the Minister of Finance.","evidenceIds":["e3"]}],"timing":[{"text":"Chapter 3 (arts. 7 to 10) entered into force on publication day, 20 February 2026; the King may later amend arts. 6 and 9 of royal decree no. 3.","evidenceIds":["e9","e10","e11","e12"]}],"limitations":["Research package rq-2c3b35d1fea45c733f08cff7bb255e9f (art. 10 context passage p-bd75ecab2b482174aef4a08a).","Source: Act of 10 February 2026 with various provisions on VAT (vat-act-2026-02-10), Justel Dutch text (published 20 February 2026; general commencement 2 March 2026). The passages have no version ID; force on 8 December 2026 and later amendments were not verified against the Belgian Official Gazette.","The extracted Justel text replaces accented letters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them. Read the original before relying on wording.","The ministerial criteria for small equipment and tools are not archived. The archived vat-royal-decree-3 records art. 6 'as in force from 20 February 2026' and was not re-read. Whether the 15-year rule for renovation works 'equal to a new building' applies to a given job depends on facts the customer must assess.","For Flie: renovation works invoiced to business customers may trigger a 15-year revision period on the customer's side; this is the customer's matter, no product rule.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-02-20","evidenceIds":["e11","e12"],"note":"Chapter 3 (arts. 7 to 10) of the Act of 10 February 2026 entered into force on the day of publication, 20 February 2026 (art. 22). The clause does not say from which return, invoice or period the new wording first applies. An earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-687789ed-2829-454a-8fe8-2083193b1790

- inputSha256: `b737417e7a910031b9f596af19aadbf90f05c04f5e1947bbf6508438a515401c`
- dependencyDigests: `{}`
- passages: vat-circular-2026-c-65/p-6c236ae48f9366154363e657 (context), vat-circular-2026-c-65/p-89ad560760af4f41ee5c70ab (cited), vat-circular-2026-c-65/p-bb678aea8b490750331a57d0 (context), vat-circular-2026-c-65/p-fb3dd034031eaf9961aeaef4 (context), vat-circular-2026-c-65/p-1281c64232d56765f7b5be76 (cited), vat-circular-2026-c-65/p-8c8fcf096ce8a00621db39d5 (context), vat-circular-2026-c-65/p-017285ab0be381d6a725d583 (context), vat-circular-2026-c-65/p-01ca55602f2ddb2e5fa8375c (cited), vat-circular-2026-c-65/p-24ec53ddf59c1b9fb1ea6d14 (context), vat-royal-decree-2025-12-17/p-fd84332dfad42fd30e11b317 (context), vat-royal-decree-2025-12-17/p-35f808d90113ec6067d56a1d (cited), vat-royal-decree-2025-12-17/p-224d83d3a509d91fbc955463 (context), vat-royal-decree-2025-12-17/p-39a95f95d8c2e9065d30d211 (context), vat-royal-decree-2025-12-17/p-764c6c3b3c9ace797186c718 (cited), vat-royal-decree-2025-12-17/p-1806d8d4486f191da8e1c44a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-687789ed-2829-454a-8fe8-2083193b1790","kind":"threshold","title":"Royal decree of 17 December 2025, art. 2 (explained by circular 2026/C/65, guidance): from 10 January 2026 taxable persons keeping a daily receipts book must enter separately only sales of goods priced above EUR 500 (was EUR 250) per usual commercial unit including VAT (royal decree no. 1, art. 15, § 4, second paragraph); daily totals per business seat are still required","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-circular-2026-c-65","passageId":"p-89ad560760af4f41ee5c70ab","quote":"'In artikel 15, § 4, tweede lid, van het koninklijk besluit nr. 1 van 29 december 1992"},{"id":"e2","sourceId":"vat-circular-2026-c-65","passageId":"p-89ad560760af4f41ee5c70ab","quote":"worden de woorden \"250 EUR\" vervangen door de woorden \"500 euro\".'"},{"id":"e3","sourceId":"vat-circular-2026-c-65","passageId":"p-1281c64232d56765f7b5be76","quote":"Dat bedrag zal derhalve worden opgetrokken van 250 euro naar 500 euro."},{"id":"e4","sourceId":"vat-circular-2026-c-65","passageId":"p-1281c64232d56765f7b5be76","quote":"Deze administratieve vereenvoudiging doet uiteraard geen afbreuk aan de verplichting om het totale bedrag van hun dagontvangsten van dag tot dag in hun dagboek van ontvangsten in te schrijven."},{"id":"e5","sourceId":"vat-circular-2026-c-65","passageId":"p-1281c64232d56765f7b5be76","quote":"Die verplichting geldt echter niet als de belastingplichtige verantwoordingsstukken opstelt en bewaart die, niet alleen de ontvangst maar ook de aard van de verkochte goederen nauwkeurig vermelden."},{"id":"e6","sourceId":"vat-circular-2026-c-65","passageId":"p-01ca55602f2ddb2e5fa8375c","quote":"Het koninklijk besluit van 17.12.2025 treedt in werking op de tiende dag na de publicatie in het Belgisch Staatsblad, d.w.z. op 10.01.2026."},{"id":"e7","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-35f808d90113ec6067d56a1d","quote":"In artikel 15, "},{"id":"e8","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-35f808d90113ec6067d56a1d","quote":"tweede lid, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, gewijzigd bij het koninklijk besluit van 20 juli 2000, worden de woorden \"250 EUR\" vervangen door de woorden \"500 euro\"."},{"id":"e9","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-764c6c3b3c9ace797186c718","quote":"Publicatie: 31 december 2025"},{"id":"e10","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-764c6c3b3c9ace797186c718","quote":"Inwerkingtreding : 10 januari 2026"}],"actor":{"text":"Taxable person required to keep a daily receipts book (typically retailers selling mostly to private persons).","evidenceIds":["e4"]},"action":{"text":"Enters each day the total receipts per business seat and enters separately, with the nature of the goods, sales of goods whose price per usual commercial unit exceeds EUR 500 including VAT.","evidenceIds":["e1","e2","e4","e8"]},"exceptions":[{"text":"No separate entry is needed if supporting documents recording the receipt and the nature of the goods are drawn up and kept.","evidenceIds":["e5"]}],"timing":[{"text":"From 10 January 2026: the decree was published on 31 December 2025 and Justel records its entry into force on 10 January 2026; the circular gives the same date.","evidenceIds":["e6","e9","e10"]}],"quantities":[{"text":"Threshold raised from EUR 250 to EUR 500 per unit, VAT included.","evidenceIds":["e2","e3","e7","e8"]}],"limitations":["Research package rq-965acff777a457c876d7632fb4f5394f.","Circular 2026/C/65 of FPS Finance (5 June 2026) is administrative guidance (INSTRUCTION), not law. The binding text is art. 2 of the royal decree of 17 December 2025 (vat-royal-decree-2025-12-17, p-35f808d90113ec6067d56a1d), now cited; the decree governs, the circular only binds the administration as far as its own practice goes. The decree-based record lk-3286fe95-48b3-4249-875d-1d57c923554d states the EUR 500 threshold from royal decree no. 1, art. 15.","Construction companies invoicing immovable works must issue invoices also to private persons, so the receipts book is rarely their main record; who must keep one is in art. 14, § 2 of royal decree no. 1, archived in consolidated form as vat-royal-decree-1-1992 (Justel text updated to 31 December 2025) and not cited here.","For Flie: no product rule.","LR5 improvement 2026-12-11: art. 2 and the Justel header (publication 31 December 2025, entry into force 10 January 2026) of the royal decree of 17 December 2025 were added as binding evidence for the threshold and date; the circular stays as explanation; companion lk-3286fe95-48b3-4249-875d-1d57c923554d named.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-10","evidenceIds":["e10"],"note":"The royal decree of 17 December 2025 on VAT is in force from 10 January 2026, the start shown in its Justel header."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7e4cb249-958d-4de6-be58-09be5efd730f

- inputSha256: `8c5f2175d62d9a52eb8d30e9939f35d027d18eb5ccade85712ec36cb6619edf9`
- dependencyDigests: `{}`
- passages: vat-circular-2026-c-65/p-7be29a94454daa8cd93fda1c (context), vat-circular-2026-c-65/p-3ad57f798f800d9554a0d429 (cited), vat-circular-2026-c-65/p-94f2264294c05130d4eb9c02 (cited), vat-circular-2026-c-65/p-268dcf88499f0600231375dd (context), vat-circular-2026-c-65/p-a58103cbfce9507bb3201488 (cited), vat-circular-2026-c-65/p-b2e2703c8f7d06fc535e923f (context), vat-circular-2026-c-65/p-c62b5b71c46ce72f4b59d53e (cited), vat-circular-2026-c-65/p-bcd6b8695ca8039bd783595e (cited), vat-circular-2026-c-65/p-fc238f2657e4633dc80711e6 (context), vat-circular-2026-c-65/p-017285ab0be381d6a725d583 (context), vat-circular-2026-c-65/p-01ca55602f2ddb2e5fa8375c (cited), vat-circular-2026-c-65/p-24ec53ddf59c1b9fb1ea6d14 (context), vat-royal-decree-2025-12-17/p-706534472942a08b3606bbbe (cited), vat-royal-decree-2025-12-17/p-6ad713955179c29b278b6615 (cited), vat-royal-decree-2025-12-17/p-8327c79033a12f2ce2455064 (context), vat-royal-decree-2025-12-17/p-e2e461d262c23b930a855970 (context), vat-royal-decree-2025-12-17/p-30443adcd3e7263ffa111c65 (context), vat-royal-decree-2025-12-17/p-5d92e9d8e6bb36917069d1f6 (cited), vat-royal-decree-2025-12-17/p-48445c5e7dbca5a043e5a67a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7e4cb249-958d-4de6-be58-09be5efd730f","kind":"obligation","title":"Guidance (circular 2026/C/65, not law): since 1 January 2026 the customer needs, in principle, the structured e-invoice to deduct VAT where one is required, and credit or debit notes correcting such invoices follow the same structured route; an invoice in another form, for example when the customer cannot technically receive a structured invoice, still allows deduction if it holds all mandatory details, though non-compliance may be fined","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-circular-2026-c-65","passageId":"p-3ad57f798f800d9554a0d429","quote":"om gestructureerde elektronische facturen uit te reiken en te ontvangen."},{"id":"e2","sourceId":"vat-circular-2026-c-65","passageId":"p-3ad57f798f800d9554a0d429","quote":"Deze verplichting vervangt grotendeels de huidige verplichting om een factuur uit te reiken en af te leveren (op papier of in een eenvoudige elektronische vorm mits akkoord van de partijen) voor de handelingen tussen belastingplichtigen."},{"id":"e3","sourceId":"vat-circular-2026-c-65","passageId":"p-3ad57f798f800d9554a0d429","quote":"om een verbeterend document ('creditnota' of 'debetnota') uit te reiken wanneer de oorspronkelijke factuur moet worden gewijzigd."},{"id":"e4","sourceId":"vat-circular-2026-c-65","passageId":"p-a58103cbfce9507bb3201488","quote":"'In artikel 12, § 1, van het koninklijk besluit nr. 1 van 29 december 1992"},{"id":"e5","sourceId":"vat-circular-2026-c-65","passageId":"p-94f2264294c05130d4eb9c02","quote":"in principe over zo'n gestructureerde elektronische factuur moet beschikken om zijn recht op aftrek te kunnen uitoefenen."},{"id":"e6","sourceId":"vat-circular-2026-c-65","passageId":"p-c62b5b71c46ce72f4b59d53e","quote":"in het bezit moet zijn van een factuur uitgereikt overeenkomstig de artikelen 53, § 2 of § 2bis en 53decies, § 2, van het Btw-Wetboek waarop de vermeldingen voorkomen bedoeld in artikel 5, § 1, van het koninklijk besluit nr. 1"},{"id":"e7","sourceId":"vat-circular-2026-c-65","passageId":"p-bcd6b8695ca8039bd783595e","quote":"In dat geval kan de ontvanger zijn recht op aftrek uitoefenen op basis van de factuur die hem door zijn leverancier of dienstverrichter in een andere vorm (op papier of in een andere elektronische vorm) wordt uitgereikt."},{"id":"e8","sourceId":"vat-circular-2026-c-65","passageId":"p-bcd6b8695ca8039bd783595e","quote":"kan het niet-naleven door één van de partijen van de verplichting om gestructureerde elektronische facturen uit te reiken en te ontvangen inderdaad niet beletten dat de belastingplichtige die beschikt over een (in een andere vorm opgestelde) factuur die alle wettelijk verplichte vermeldingen bevat, zijn recht op aftrek uitoefent, ook al kan zo'n niet-naleving wel aanleiding geven tot bepaalde administratieve sancties."},{"id":"e9","sourceId":"vat-circular-2026-c-65","passageId":"p-bcd6b8695ca8039bd783595e","quote":"Volledigheidshalve wordt er op gewezen dat de belastingplichtige, bij gebreke van een dergelijke factuur, zijn recht op aftrek onder dezelfde voorwaarde kan uitoefenen op grond van het bedoelde stuk in artikel 9, § 1, van het koninklijk besluit nr. 1"},{"id":"e10","sourceId":"vat-circular-2026-c-65","passageId":"p-01ca55602f2ddb2e5fa8375c","quote":"Hoofdstuk 4 ('Gestructureerde elektronische facturen') van dat besluit treedt evenwel in werking op 01.01.2026."},{"id":"e11","sourceId":"vat-circular-2026-c-65","passageId":"p-94f2264294c05130d4eb9c02","quote":"Die voorwaarde geldt zowel in het geval waarin de leverancier of dienstverrichter schuldenaar is van de belasting"},{"id":"e12","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-6ad713955179c29b278b6615","quote":"in de bepaling onder 1"},{"id":"e13","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-6ad713955179c29b278b6615","quote":"worden de woorden \"of "},{"id":"e14","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-706534472942a08b3606bbbe","quote":"van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, vervangen bij het koninklijk besluit van 19 december 2012, worden de volgende wijzigingen aangebracht:"},{"id":"e15","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-5d92e9d8e6bb36917069d1f6","quote":"Hoofdstuk 4 van dit besluit treedt in werking op 1 januari 2026."}],"actor":{"text":"Supplier issuing, and VAT-registered customer receiving, invoices for transactions between taxable persons.","evidenceIds":["e1","e2"]},"action":{"text":"The supplier issues a corrective credit or debit note when an invoice must be changed, also for structured e-invoices (royal decree no. 1, art. 12, § 1 as amended by art. 8 of the royal decree of 17 December 2025); the customer holds an invoice issued under art. 53, § 2 or § 2bis with the details of art. 5, § 1 of royal decree no. 1 to deduct VAT (royal decree no. 3, art. 3, § 1, 1° and 7° as amended by art. 9 of that decree). That the customer needs in principle the structured e-invoice where one is required is the circular's reading, not the decree's wording.","evidenceIds":["e3","e4","e5","e6","e12","e13","e14"]},"conditions":[{"text":"Applies both when the supplier owes the VAT and under reverse charge (customer self-accounts; the self-billing document of art. 9, § 1 of royal decree no. 1 may serve when no invoice exists).","evidenceIds":["e6","e9","e11"]}],"exceptions":[{"text":"Where the supplier issued an invoice in another form, notably because the customer lacks the technical means to receive a structured invoice, the customer may deduct on that invoice if it contains all mandatory details; administrative sanctions for non-compliance remain possible.","evidenceIds":["e7","e8"]}],"timing":[{"text":"Chapter 4 of the royal decree of 17 December 2025 (structured electronic invoices, including arts. 8 and 9) enters into force on 1 January 2026 (art. 33).","evidenceIds":["e10","e15"]}],"limitations":["Research package rq-965acff777a457c876d7632fb4f5394f.","Circular 2026/C/65 of FPS Finance (5 June 2026) is administrative guidance (INSTRUCTION), not law. The binding texts are arts. 8, 9 and 33 of the royal decree of 17 December 2025 (vat-royal-decree-2025-12-17), now cited; the decree governs, the circular only binds the administration as far as its own practice goes. Decree-based records: lk-a06d2f80-2afd-4ded-b225-aefc0d143dfd (deduction requires an invoice under art. 53, § 2 or § 2bis) and lk-7eb9ae45-e540-4716-8705-ad7411eaf88f (corrective documents).","The circular states that the structured e-invoice obligation 'largely' replaces the paper or simple electronic invoice between taxable persons; the scope exceptions are in VAT Code art. 53, § 2bis and the e-invoicing royal decree (separate propositions). The 'substance over form' reading is the administration's, based on EU case law it does not name.","For Flie: a corrected invoice must be a separate credit or debit note, not an edit of the issued invoice; Flie does not issue invoices in its current scope.","LR5 improvement 2026-12-11: arts. 8, 9 and 33 of the royal decree of 17 December 2025 were added as binding evidence; the action now marks 'in principle the structured e-invoice' as the circular's reading, the decree accepting an invoice under art. 53, § 2 or § 2bis; companions lk-a06d2f80 and lk-7eb9ae45 named.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e15"],"note":"Chapter 4 of the royal decree of 17 December 2025 on VAT is in force from 1 January 2026. The tax administration's readings quoted with it are guidance and do not set this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cdb64af2-6b6b-4f70-aa39-0c73e06f3d7c

- inputSha256: `b1b08f3f4bb1b44ad2b7f1433dd7821d43a98902c32b5772c2f3352e159b2c1a`
- dependencyDigests: `{}`
- passages: vat-circular-2026-c-65/p-89ad560760af4f41ee5c70ab (context), vat-circular-2026-c-65/p-bb678aea8b490750331a57d0 (cited), vat-circular-2026-c-65/p-fb3dd034031eaf9961aeaef4 (cited), vat-circular-2026-c-65/p-1281c64232d56765f7b5be76 (context), vat-circular-2026-c-65/p-8c8fcf096ce8a00621db39d5 (cited), vat-circular-2026-c-65/p-1368c077f6c6d7da44e1ddcf (cited), vat-circular-2026-c-65/p-fb81b596f2204f7dfd26b631 (cited), vat-circular-2026-c-65/p-0e632bedfde2a64d39a789fb (context), vat-circular-2026-c-65/p-017285ab0be381d6a725d583 (context), vat-circular-2026-c-65/p-01ca55602f2ddb2e5fa8375c (cited), vat-circular-2026-c-65/p-24ec53ddf59c1b9fb1ea6d14 (context), vat-circular-2026-c-65/p-268dcf88499f0600231375dd (cited), vat-circular-2026-c-65/p-a58103cbfce9507bb3201488 (context), vat-royal-decree-2025-12-17/p-39a95f95d8c2e9065d30d211 (context), vat-royal-decree-2025-12-17/p-764c6c3b3c9ace797186c718 (cited), vat-royal-decree-2025-12-17/p-1806d8d4486f191da8e1c44a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cdb64af2-6b6b-4f70-aa39-0c73e06f3d7c","kind":"obligation","title":"Guidance (circular 2026/C/65, not law): since January 2026 a taxable person records the required details of goods sent temporarily to another EU member state (register of non-transfers, for example equipment used there for its own services) and of goods received for work (register of received materials) in its accounting, which counts as keeping those registers (royal decree no. 1, art. 27 as replaced)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-circular-2026-c-65","passageId":"p-bb678aea8b490750331a57d0","quote":"'Artikel 27 van hetzelfde besluit wordt vervangen als volgt:"},{"id":"e2","sourceId":"vat-circular-2026-c-65","passageId":"p-bb678aea8b490750331a57d0","quote":"Art. 27. De belastingplichtigen nemen in hun boekhouding de in artikelen 24 en 26 voorgeschreven vermeldingen op. Het opnemen van die vermeldingen geldt als het houden van de in artikelen 23 en 25 bedoelde registers."},{"id":"e3","sourceId":"vat-circular-2026-c-65","passageId":"p-8c8fcf096ce8a00621db39d5","quote":"het tijdelijk gebruik van deze goederen op het grondgebied van de lidstaat van aankomst ten behoeve van een dienst die door de in België gevestigde belastingplichtige wordt verricht"},{"id":"e4","sourceId":"vat-circular-2026-c-65","passageId":"p-8c8fcf096ce8a00621db39d5","quote":"Sinds 10.06.2026 geldt als principe dat de belastingplichtige de in het register verplichte vermeldingen opneemt in zijn boekhouding."},{"id":"e5","sourceId":"vat-circular-2026-c-65","passageId":"p-8c8fcf096ce8a00621db39d5","quote":"Sinds 10.01.2026 geldt evenwel als principe dat de belastingplichtige de in artikel 24 koninklijk besluit nr. 1 voorgeschreven vermeldingen opneemt in zijn boekhouding."},{"id":"e6","sourceId":"vat-circular-2026-c-65","passageId":"p-8c8fcf096ce8a00621db39d5","quote":"- de datum van de handeling;"},{"id":"e7","sourceId":"vat-circular-2026-c-65","passageId":"p-1368c077f6c6d7da44e1ddcf","quote":"- de datum van terugkeer van de goederen;"},{"id":"e8","sourceId":"vat-circular-2026-c-65","passageId":"p-1368c077f6c6d7da44e1ddcf","quote":"- de hoeveelheid van de goederen die niet zijn teruggekeerd, alsook de reden van niet terugkeer;"},{"id":"e9","sourceId":"vat-circular-2026-c-65","passageId":"p-1368c077f6c6d7da44e1ddcf","quote":"Bijgevolg zal het register van niet-overbrengingen slechts als dusdanig daadwerkelijk formeel moeten worden gehouden door belastingplichtigen die nog geen boekhouding voeren overeenkomstig de momenteel algemeen gangbare standaarden."},{"id":"e10","sourceId":"vat-circular-2026-c-65","passageId":"p-1368c077f6c6d7da44e1ddcf","quote":"aan hen worden toevertrouwd met het oog op het verrichten van een maakloonwerk"},{"id":"e11","sourceId":"vat-circular-2026-c-65","passageId":"p-fb81b596f2204f7dfd26b631","quote":"De opname van die vermeldingen in de boekhouding geldt dan als het houden van het register (artikel 27 van het koninklijk besluit nr. 1)."},{"id":"e12","sourceId":"vat-circular-2026-c-65","passageId":"p-1368c077f6c6d7da44e1ddcf","quote":"(BS 31.12.2026)"},{"id":"e13","sourceId":"vat-circular-2026-c-65","passageId":"p-01ca55602f2ddb2e5fa8375c","quote":"Het koninklijk besluit van 17.12.2025 treedt in werking op de tiende dag na de publicatie in het Belgisch Staatsblad, d.w.z. op 10.01.2026."},{"id":"e14","sourceId":"vat-circular-2026-c-65","passageId":"p-1368c077f6c6d7da44e1ddcf","quote":"- de waarde van de verzonden of vervoerde goederen zoals bepaald in artikel 33, § 1, 1°, van het Btw-Wetboek (zie 5.3.5.);"},{"id":"e15","sourceId":"vat-circular-2026-c-65","passageId":"p-268dcf88499f0600231375dd","quote":"Artikel 4 van het koninklijk besluit van 17.12.2025 neemt die uitsluiting bijgevolg expliciet op in artikel 28, § 1, eerste lid, van het koninklijk besluit nr. 1."},{"id":"e16","sourceId":"vat-circular-2026-c-65","passageId":"p-fb3dd034031eaf9961aeaef4","quote":"met uitzondering van de bromfietsen van klasse A, de bromfietsen van klasse B en de Speed Pedelecs"},{"id":"e17","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-764c6c3b3c9ace797186c718","quote":"Publicatie: 31 december 2025"},{"id":"e18","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-764c6c3b3c9ace797186c718","quote":"Inwerkingtreding : 10 januari 2026"}],"actor":{"text":"Belgian taxable person that temporarily sends goods to another member state for the cases of VAT Code art. 12bis (for example its own equipment used there to perform a service), or receives goods for work on them.","evidenceIds":["e3","e10"]},"action":{"text":"Records in its accounting the details required by arts. 24 and 26 of royal decree no. 1 (sequence number, dates, recipient, quantities, value, return date and non-returned goods with the reason, invoice references); doing so counts as keeping the registers.","evidenceIds":["e1","e2","e6","e7","e8","e11","e14"]},"conditions":[{"text":"A separate formal register is in practice needed only by taxable persons whose accounting does not follow current standards, according to the report to the King as quoted by the circular.","evidenceIds":["e9"]}],"exceptions":[{"text":"The motor-vehicle register of art. 28 (garages) excludes class A and B mopeds and speed pedelecs.","evidenceIds":["e15","e16"]}],"timing":[{"text":"The decree applies from 10 January 2026. The circular states the principle as applying 'since 10.06.2026' in one sentence and 'since 10.01.2026' in others, and cites the report to the King as 'BS 31.12.2026'; the Justel record of the decree gives publication on 31 December 2025 and entry into force on 10 January 2026, so the January 2026 date is the decree's own.","evidenceIds":["e4","e5","e12","e13","e17","e18"]}],"limitations":["Research package rq-965acff777a457c876d7632fb4f5394f.","Circular 2026/C/65 of FPS Finance (5 June 2026) is administrative guidance (INSTRUCTION), not law. It comments on the royal decree of 17 December 2025 (archived separately as vat-royal-decree-2025-12-17, not re-read here); the decree governs, the circular only binds the administration as far as its own practice goes.","Conflict inside the guidance: '10.06.2026' versus '10.01.2026' (and 'BS 31.12.2026' versus the decree's publication on 31 December 2025). Both readings are recorded; the Justel header of the royal decree of 17 December 2025 (vat-royal-decree-2025-12-17) was read in the second opinion and gives publication on 31 December 2025 and entry into force on 10 January 2026, so the circular's '10.06.2026' and 'BS 31.12.2026' are slips of the guidance. The decree-based proposition lk-9e60ca81-e92b-4a3b-83ae-b0180006a77d states the same rule from royal decree no. 1. The underlying duty to keep the non-transfer register comes from VAT Code art. 54bis, which is not archived.","For Flie: equipment or vehicle movements to a site in another member state could be logged with dates, quantities and return; no product rule.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-10","evidenceIds":["e18","e13"],"note":"The royal decree of 17 December 2025 on VAT is in force from 10 January 2026, as its Justel header shows and the VAT circular 2026/C/65 confirms."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f7aa8072-ce90-4fc5-92e1-1b6c54681068

- inputSha256: `79448b2f499dbe1c7babfe4c4dd510e3c962fa234d657767ef384c161764d793`
- dependencyDigests: `{}`
- passages: vat-circular-2026-c-65/p-b2e2703c8f7d06fc535e923f (context), vat-circular-2026-c-65/p-7be29a94454daa8cd93fda1c (cited), vat-circular-2026-c-65/p-3ad57f798f800d9554a0d429 (cited), vat-circular-2026-c-65/p-94f2264294c05130d4eb9c02 (context), vat-circular-2026-c-65/p-bcd6b8695ca8039bd783595e (context), vat-circular-2026-c-65/p-fc238f2657e4633dc80711e6 (cited), vat-circular-2026-c-65/p-6c43ba119e032874bec3cd2b (cited), vat-circular-2026-c-65/p-6e8c5acf3ac53e710b00c5c1 (cited), vat-circular-2026-c-65/p-94a299ae631c122c80863500 (context), vat-circular-2026-c-65/p-017285ab0be381d6a725d583 (context), vat-circular-2026-c-65/p-01ca55602f2ddb2e5fa8375c (cited), vat-circular-2026-c-65/p-24ec53ddf59c1b9fb1ea6d14 (cited), vat-royal-decree-2025-12-17/p-6ad713955179c29b278b6615 (context), vat-royal-decree-2025-12-17/p-8327c79033a12f2ce2455064 (cited), vat-royal-decree-2025-12-17/p-1818cdd815e78e481c157441 (cited), vat-royal-decree-2025-12-17/p-97d4ad30523fd3fb1f7690ea (context), vat-royal-decree-2025-12-17/p-30443adcd3e7263ffa111c65 (context), vat-royal-decree-2025-12-17/p-5d92e9d8e6bb36917069d1f6 (cited), vat-royal-decree-2025-12-17/p-48445c5e7dbca5a043e5a67a (context), vat-royal-decree-2025-12-17/p-39a95f95d8c2e9065d30d211 (context), vat-royal-decree-2025-12-17/p-764c6c3b3c9ace797186c718 (cited), vat-royal-decree-2025-12-17/p-1806d8d4486f191da8e1c44a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f7aa8072-ce90-4fc5-92e1-1b6c54681068","kind":"obligation","title":"Royal decree of 17 December 2025, arts. 10 and 11 (explained by circular 2026/C/65, guidance): for structured e-invoices under VAT Code art. 53, § 2bis, VAT rounding follows the rules built into the European e-invoicing standard and its syntaxes (royal decree no. 8, art. 1, new fourth paragraph), replacing both the rounding method and the rounding level of the first to third paragraphs; the 8 July 2025 amendment to the third paragraph was repealed","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-circular-2026-c-65","passageId":"p-7be29a94454daa8cd93fda1c","quote":"gelden voor krachtens artikel 53, § 2bis, van het Wetboek uitgereikte gestructureerde elektronische facturen de afrondingsregels die onderdeel uitmaken van in de in artikel 13ter van het koninklijk besluit nr. 1"},{"id":"e2","sourceId":"vat-circular-2026-c-65","passageId":"p-3ad57f798f800d9554a0d429","quote":"'Artikel 4 van het koninklijk besluit van 8 juli 2025 tot wijziging van de koninklijke besluiten nrs. 1, 8 en 44 met betrekking tot de belasting over de toegevoegde waarde wat gestructureerde elektronische facturen betreft wordt opgeheven.'"},{"id":"e3","sourceId":"vat-circular-2026-c-65","passageId":"p-fc238f2657e4633dc80711e6","quote":"wanneer het bedrag van de verschuldigde belasting een fractie van een euro met meer dan twee decimalen bevat, moet die fractie op de hogere of op de lagere cent worden afgerond, al naargelang de derde decimaal al dan niet vijf bereikt."},{"id":"e4","sourceId":"vat-circular-2026-c-65","passageId":"p-6c43ba119e032874bec3cd2b","quote":"de in het eerste lid van dat artikel bedoelde afronding van de verschuldigde btw moet worden verricht 'per stuk' (en dus per factuur) telkens wanneer het bedrag van de belasting moet worden vermeld op een factuur."},{"id":"e5","sourceId":"vat-circular-2026-c-65","passageId":"p-6e8c5acf3ac53e710b00c5c1","quote":"Om die reden wordt zowel afgeweken van het eerste lid (afrondingswijze) als van het tweede en het derde lid (afrondingsniveau) van artikel 1 van het koninklijk besluit nr. 8, ook al wordt qua afrondingswijze binnen de voormelde Europese norm op dit moment ook voorzien dat wordt afgerond op twee decimalen."},{"id":"e6","sourceId":"vat-circular-2026-c-65","passageId":"p-6e8c5acf3ac53e710b00c5c1","quote":"om redenen van boekhoudorganisatie mag het verschuldigde btw-bedrag op de factuur met name worden afgerond per goed of per dienst, per tarief of anderszins."},{"id":"e7","sourceId":"vat-circular-2026-c-65","passageId":"p-01ca55602f2ddb2e5fa8375c","quote":"Hoofdstuk 4 ('Gestructureerde elektronische facturen') van dat besluit treedt evenwel in werking op 01.01.2026."},{"id":"e8","sourceId":"vat-circular-2026-c-65","passageId":"p-24ec53ddf59c1b9fb1ea6d14","quote":"van dat besluit treedt in werking op de dag van de bekendmaking van het besluit in het Belgisch Staatsblad, d.w.z. op 31.12.2025."},{"id":"e9","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-8327c79033a12f2ce2455064","quote":"In afwijking van het eerste tot en met het derde lid, gelden voor krachtens artikel 53, "},{"id":"e10","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-8327c79033a12f2ce2455064","quote":"van het Wetboek uitgereikte gestructureerde elektronische facturen, de afrondingsregels die onderdeel uitmaken van in de in artikel 13ter van het koninklijk besluit nr. 1 van 29 december 1992"},{"id":"e11","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-1818cdd815e78e481c157441","quote":"Artikel 4 van het koninklijk besluit van 8 juli 2025 tot wijziging van de koninklijke besluiten nrs. 1, 8 en 44 met betrekking tot de belasting over de toegevoegde waarde wat gestructureerde elektronische facturen betreft wordt opgeheven."},{"id":"e12","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-5d92e9d8e6bb36917069d1f6","quote":"Hoofdstuk 4 van dit besluit treedt in werking op 1 januari 2026."},{"id":"e13","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-5d92e9d8e6bb36917069d1f6","quote":"In afwijking van het eerste lid, treedt artikel 11 in werking op de dag van de bekendmaking van dit besluit in het Belgisch Staatsblad."},{"id":"e14","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-764c6c3b3c9ace797186c718","quote":"Publicatie: 31 december 2025"}],"actor":{"text":"Supplier issuing structured electronic invoices under VAT Code art. 53, § 2bis.","evidenceIds":["e1"]},"action":{"text":"Rounds the VAT stated on a structured e-invoice according to the rounding rules contained in the European e-invoicing standard and its syntaxes, not according to the general rounding method and level of royal decree no. 8.","evidenceIds":["e1","e5","e9","e10"]},"conditions":[{"text":"General rule for other invoices: round to the cent depending on whether the third decimal reaches five, per document (per invoice), with an optional deviation per item, per rate or otherwise for accounting reasons.","evidenceIds":["e3","e4","e6"]}],"timing":[{"text":"Chapter 4 of the decree (including art. 10) applies from 1 January 2026; art. 11, repealing art. 4 of the royal decree of 8 July 2025, entered into force on the day of publication in the Belgian Official Gazette, 31 December 2025 (art. 33; the circular gives the same dates).","evidenceIds":["e2","e7","e8","e11","e12","e13","e14"]}],"quantities":[{"text":"The European standard currently also rounds to two decimals, according to the circular.","evidenceIds":["e5"]}],"limitations":["Research package rq-965acff777a457c876d7632fb4f5394f (context passage p-6e8c5acf3ac53e710b00c5c1).","Circular 2026/C/65 of FPS Finance (5 June 2026) is administrative guidance (INSTRUCTION), not law. The binding texts are arts. 10, 11 and 33 of the royal decree of 17 December 2025 (vat-royal-decree-2025-12-17), now cited; the decree governs, the circular only binds the administration as far as its own practice goes.","Related existing proposition lk-ad49bad6-2270-4b3b-b268-50cc670ed884 records the original explanatory report and repeal marker from the e-invoicing royal decree; this one records the administration's later explanation. The archived vat-royal-decree-8-art-1 holds the decree text and was not re-read here. The EN 16931 rounding rules themselves are not archived; Peppol BIS (peppol-bis-billing-3) requires amounts with at most two decimals (UBL-DT-01).","For Flie: an invoice export should compute VAT per the EN 16931/Peppol calculation rules, not per-line rounding of its own choosing.","LR5 improvement 2026-12-11: arts. 10, 11 and 33 and the publication date of the royal decree of 17 December 2025 were added as binding evidence for the rounding rule and its dates; the circular stays as explanation. The art. 10 passage refers to the standards of royal decree no. 1, art. 13ter; that the rounding level is also set aside, the European standard's two decimals and the general rounding method are the circular's explanation.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e12"],"note":"Chapter 4 of the royal decree of 17 December 2025 on VAT is in force from 1 January 2026. Art. 11, quoted with it, was already in force from 31 December 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-29be79a8-b292-4b5e-9239-581b6fb1c1b4

- inputSha256: `b101ada175234b81b71f45a348256dee90796e2a9f403ce28fb18ac13a48e539`
- dependencyDigests: `{}`
- passages: vat-code-art-48/p-1838973958ed2cc477a36142 (cited), vat-code-art-48/p-174c631a244a1b6753c40969 (cited), vat-code-art-48/p-d6123de06cb880d9d1728730 (cited), vat-code-art-48/p-68f005cbd83876636c1297e7 (cited), vat-code-art-48/p-6847a81fabcdd4f0a2e89dbc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-29be79a8-b292-4b5e-9239-581b6fb1c1b4","kind":"obligation","title":"VAT deduction revision (VAT Code art. 48, text from 20 February 2026): a provisional partial deduction is revised after the year ends; deductions on capital goods and comparable services are revised over 5 years, 15 years for immovable capital goods designated by the King and 25 years for the tax determined by the King on buildings let under art. 44, § 3, 2°, d) and on comparable services relating to them","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-code-art-48","passageId":"p-174c631a244a1b6753c40969","quote":"In geval van gedeeltelijke aftrek wordt een voorlopig af te trekken bedrag bepaald. Dat bedrag wordt herzien na het verstrijken van het jaar waarin het recht op aftrek is ontstaan."},{"id":"e2","sourceId":"vat-code-art-48","passageId":"p-d6123de06cb880d9d1728730","quote":"De aftrek van de belasting geheven van bedrijfsmiddelen en diensten die kenmerken hebben die vergelijkbaar zijn met de kenmerken die doorgaans aan bedrijfsmiddelen worden toegeschreven is onderworpen aan herziening gedurende een tijdvak van vijf jaar. De herziening wordt elk jaar verricht tot beloop van een vijfde van het bedrag van die belasting, wanneer enige wijziging is ingetreden in de factoren die aan de berekening van de aftrek ten grondslag liggen."},{"id":"e3","sourceId":"vat-code-art-48","passageId":"p-d6123de06cb880d9d1728730","quote":"beloopt het herzieningstijdperk evenwel vijftien jaar en heeft de herziening elk jaar plaats tot beloop van een vijftiende van het bedrag van die belasting."},{"id":"e4","sourceId":"vat-code-art-48","passageId":"p-d6123de06cb880d9d1728730","quote":"beloopt het herzieningstijdvak vijfentwintig jaar ten aanzien van de door de Koning bepaalde belasting geheven van gebouwen of gedeelten van gebouwen"},{"id":"e5","sourceId":"vat-code-art-48","passageId":"p-d6123de06cb880d9d1728730","quote":"wanneer die gebouwen of gedeelten van gebouwen worden verhuurd onder de voorwaarden van artikel 44, § 3, 2°, d), en wordt de herziening elk jaar, al naargelang het geval, verricht tot beloop van een vijfde of een vijfentwintigste van het bedrag van die belasting."},{"id":"e6","sourceId":"vat-code-art-48","passageId":"p-1838973958ed2cc477a36142","quote":"Tekst met ingang van 20.02.2026"},{"id":"e7","sourceId":"vat-code-art-48","passageId":"p-68f005cbd83876636c1297e7","quote":"Art. 48, met ingang van 20.02.2026 (Art.7 ,W. 10.02.2026, B.S. 20.02.2026, Numac: 2026001291)"},{"id":"e8","sourceId":"vat-code-art-48","passageId":"p-d6123de06cb880d9d1728730","quote":"Voor de door de Koning bepaalde belasting geheven van onroerende bedrijfsmiddelen en diensten die kenmerken hebben die vergelijkbaar zijn met de kenmerken die doorgaans aan onroerende bedrijfsmiddelen worden toegeschreven"}],"actor":{"text":"VAT-registered taxable person that deducted input VAT, for example a construction company on its own equipment, vehicles or buildings.","evidenceIds":["e2"]},"action":{"text":"Revises a provisional partial deduction after the year in which the right to deduct arose, and revises deductions on capital goods and services with comparable characteristics each year by a fraction when the factors behind the deduction change.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Annual revision applies when any change occurs in the factors on which the deduction was calculated.","evidenceIds":["e2"]}],"timing":[{"text":"Text in force from 20 February 2026, as amended by art. 7 of the Act of 10 February 2026 (published 20 February 2026).","evidenceIds":["e6","e7"]},{"text":"Revision period: 5 years (one fifth a year); 15 years (one fifteenth a year) for tax on immovable capital goods and comparable services determined by the King; 25 years for the tax determined by the King on buildings or parts of buildings (including the land and services relating to them with characteristics comparable to immovable capital goods) let under art. 44, § 3, 2°, d) (one fifth or one twenty-fifth a year).","evidenceIds":["e2","e3","e4","e5","e8"]}],"quantities":[{"text":"Fractions: 1/5, 1/15 or 1/25 of the deducted tax per year, depending on the category.","evidenceIds":["e2","e3","e5"]}],"limitations":["Research package rq-9f95dfafef57653727413a9365ef0de6.","Source: VAT Code art. 48 as published on FisconetPlus (vat-code-art-48), with its version history. The registry records no effective dates and the passages have no version ID; force on the research date (8 December 2026) was not verified against the Belgian Official Gazette.","Which immovable goods fall under the 15-year period is set by the King (royal decree no. 3, art. 9; see the proposition on the Act of 10 February 2026, arts. 8-9). The duty mainly concerns the company's own deductions, not the invoices it issues.","For Flie: invoicing scope only; Flie does not compute VAT deductions or revisions.","LR5 improvement 2026-12-11: the 25-year period is now stated as covering the tax determined by the King on let buildings and on comparable services relating to them, as in the text in force from 20 February 2026 (p-d6123de06cb880d9d1728730).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-02-20","evidenceIds":["e7","e6"],"note":"The archived version of art. 48 of the VAT Code states that it applies from 20 February 2026 (Act of 10 February 2026). Large parts of the rule are older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7d4e5829-4f3d-4f5d-8b7b-cf981cb12c37

- inputSha256: `058661225f391bee60023300ccc91bec1fd863ebcbceb5f7f3f514e676057653`
- dependencyDigests: `{}`
- passages: vat-code-art-49/p-b9c245460cf6346615356d33 (cited), vat-code-art-49/p-ea50801f4dcfae94418523ad (context), vat-code-art-49/p-14d6c6bd6c3f4329281c9309 (context), vat-code-art-49/p-4cd16e0ada7385754e5a5e1a (cited), vat-code-art-49/p-a7c0cc2e25f9bca5615527b5 (cited), vat-code-art-49/p-521e3ef2678a2240972ddcb6 (cited), vat-code-art-49/p-9d9726dbcc47f68a956f7667 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-7d4e5829-4f3d-4f5d-8b7b-cf981cb12c37","kind":"reference","title":"VAT Code art. 49 (current text from 11 December 2023): the King sets when the right to deduct arises, the deadlines and rules for deduction and revision, mixed-use (art. 46, § 1) calculations, revisions for let buildings and how special ratios are reported","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-code-art-49","passageId":"p-b9c245460cf6346615356d33","quote":"De Koning regelt de toepassing van de artikelen 45 tot 48 door te bepalen :"},{"id":"e2","sourceId":"vat-code-art-49","passageId":"p-b9c245460cf6346615356d33","quote":"1° het tijdstip waarop het recht op aftrek ontstaat;"},{"id":"e3","sourceId":"vat-code-art-49","passageId":"p-b9c245460cf6346615356d33","quote":"2° de termijnen waarbinnen en de regelen volgens welke de aftrek plaatsheeft, berekend wordt en herzien wordt;"},{"id":"e4","sourceId":"vat-code-art-49","passageId":"p-b9c245460cf6346615356d33","quote":"6° de wijze waarop de bijzondere verhoudingsgetallen worden meegedeeld aan de administratie"},{"id":"e5","sourceId":"vat-code-art-49","passageId":"p-b9c245460cf6346615356d33","quote":"(Actuele tekst, met ingang van 11.12.2023)"},{"id":"e6","sourceId":"vat-code-art-49","passageId":"p-4cd16e0ada7385754e5a5e1a","quote":"(De tekst van art. 49, inleidende zin werd gewijzigd; punt 4° werd vervangen en punt 6° werd ingevoegd met ingang van 11.12.2023 (Art. 8, W 23.11.2023, B.S. 01.12.2023, pg. 111953, Numac: 2023047474))"},{"id":"e7","sourceId":"vat-code-art-49","passageId":"p-a7c0cc2e25f9bca5615527b5","quote":"(De tekst van art. 49, 5°, werd ingevoegd met ingang van 01.01.2019"},{"id":"e8","sourceId":"vat-code-art-49","passageId":"p-521e3ef2678a2240972ddcb6","quote":"(De tekst van art. 49, 3°, werd vervangen met ingang van 01.01.2012 (Art. 54, W 28.12.2011, B.S. 30.12.2011))"},{"id":"e9","sourceId":"vat-code-art-49","passageId":"p-9d9726dbcc47f68a956f7667","quote":"(De tekst van art. 49, werd gewijzigd met ingang van 01.01.1978 (Art. 26, W 27.12.1977))"},{"id":"e10","sourceId":"vat-code-art-49","passageId":"p-b9c245460cf6346615356d33","quote":"4° de wijze waarop en de mate waarin de aftrek en de herziening worden verricht overeenkomstig artikel 46, § 1"},{"id":"e11","sourceId":"vat-code-art-49","passageId":"p-b9c245460cf6346615356d33","quote":"5° de wijze waarop herzieningen moeten worden verricht ten aanzien van de belasting geheven van gebouwen of gedeelten van gebouwen, desgevallend met inbegrip van het bijbehorend terrein, verhuurd onder de voorwaarden van artikel 44, § 3, 2°, d):"}],"actor":{"text":"The King (royal decrees implementing the VAT Code, notably royal decree no. 3 on deductions).","evidenceIds":["e1"]},"action":{"text":"Regulates the application of arts. 45 to 48 of the VAT Code by setting the moment the right to deduct arises, the deadlines and rules for deduction and revision, and related calculation and reporting rules.","evidenceIds":["e1","e2","e3","e4","e10","e11"]},"timing":[{"text":"Current text from 11 December 2023 (art. 8 of the Act of 23 November 2023: introductory words changed, 4° replaced and 6° inserted). Earlier versions: from 1 January 1978, 1 January 2012 (3° replaced) and 1 January 2019 (5° inserted).","evidenceIds":["e5","e6","e7","e8","e9"]}],"limitations":["Research package rq-8c66e02db4e2f5bb0946d1960efa47ec.","Source: VAT Code art. 49 on FisconetPlus (vat-code-art-49); force on 8 December 2026 not verified. The current introductory sentence dropped 'onder meer' (among other things), so the list now reads as exhaustive; the effect of that change was not researched.","A delegation provision: it places no duty on a company by itself. The duties are in royal decree no. 3 (archived as vat-royal-decree-3 and vat-royal-decree-3-art-11, not re-read here).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-12-11","evidenceIds":["e5","e6"],"note":"The current text of article 49 of the VAT Code applies from 11 December 2023 (Act of 23 November 2023, article 8). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-56c2b033-175e-4bc8-89f4-5c291d49f29f

- inputSha256: `61f8bb69082d07267ccd3a6d54f9fa0df3ce15016a93662d1940aa36ff481999`
- dependencyDigests: `{}`
- passages: vat-code-art-53/p-fe67593fad1c912f204d1f6e (context), vat-code-art-53/p-052e48d15b0e5f08c85e3cfc (cited), vat-code-art-53/p-72f5aef3b5b710f5b8d1cbdc (cited), vat-code-art-53/p-ebd5ebb2410ca74994b04280 (context), vat-code-art-53/p-c9b411e2e9d0e3a98e4a8e2c (context), vat-code-art-53/p-e4fca6f1cff90b5854bc330c (cited), vat-code-art-53/p-6e56090e44a1729b2f6b7b43 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-56c2b033-175e-4bc8-89f4-5c291d49f29f","kind":"obligation","title":"VAT Code art. 53, § 2 (FisconetPlus text from 20 February 2026): a taxable person issues an invoice for non-exempt supplies to taxable persons and non-taxable legal persons, and for advance payments that make VAT chargeable before the supply; customer self-billing needs prior agreement and an acceptance procedure, a document that amends and specifically refers to an invoice counts as an invoice, an electronic invoice needs the customer's acceptance, and the King may extend the invoicing duty to other supplies","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-code-art-53","passageId":"p-052e48d15b0e5f08c85e3cfc","quote":"reikt een factuur uit aan zijn medecontractant of zorgt ervoor dat in zijn naam en voor zijn rekening, door zijn medecontractant of een derde een factuur wordt uitgereikt:"},{"id":"e2","sourceId":"vat-code-art-53","passageId":"p-052e48d15b0e5f08c85e3cfc","quote":"1° wanneer hij een levering van goederen of een dienst heeft verricht voor een belastingplichtige of een niet-belastingplichtige rechtspersoon;"},{"id":"e3","sourceId":"vat-code-art-53","passageId":"p-052e48d15b0e5f08c85e3cfc","quote":"4° wanneer de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handeling, bij toepassing van de artikelen 17, § 1, derde lid en § 4 en 22bis, § 1, derde lid, § 2, tweede lid en § 4, vooraleer een levering van een goed of een dienst bedoeld in 1° en 2°, wordt verricht."},{"id":"e4","sourceId":"vat-code-art-53","passageId":"p-052e48d15b0e5f08c85e3cfc","quote":"wordt toegestaan op voorwaarde dat er een voorafgaandelijk akkoord is tussen beide partijen en dat iedere factuur het voorwerp uitmaakt van een procedure van aanvaarding door de belastingplichtige die de levering van het goed of de dienst verricht."},{"id":"e5","sourceId":"vat-code-art-53","passageId":"p-052e48d15b0e5f08c85e3cfc","quote":"Ieder document dat wijzigingen aanbrengt in en specifiek en ondubbelzinnig verwijst naar de oorspronkelijke factuur geldt als factuur."},{"id":"e6","sourceId":"vat-code-art-53","passageId":"p-052e48d15b0e5f08c85e3cfc","quote":"Het gebruik van een elektronische factuur is toegestaan mits aanvaarding door de afnemer."},{"id":"e7","sourceId":"vat-code-art-53","passageId":"p-052e48d15b0e5f08c85e3cfc","quote":"De Koning kan aan de belastingplichtigen de verplichting opleggen een factuur uit te reiken voor de leveringen van goederen of dienstverrichtingen, andere dan deze bedoeld in het eerste lid."},{"id":"e8","sourceId":"vat-code-art-53","passageId":"p-052e48d15b0e5f08c85e3cfc","quote":"andere leveringen van goederen of diensten verricht dan die welke krachtens artikel 44 zijn vrijgesteld en andere dan die welke bedoeld zijn in artikel 135, lid 1, punten a) tot g) van Richtlijn 2006/112/EG"},{"id":"e9","sourceId":"vat-code-art-53","passageId":"p-72f5aef3b5b710f5b8d1cbdc","quote":"In afwijking van paragraaf 2, eerste en vierde lid, reikt de in België gevestigde belastingplichtige"},{"id":"e10","sourceId":"vat-code-art-53","passageId":"p-72f5aef3b5b710f5b8d1cbdc","quote":"2° kan geen beroep doen op het bepaalde in paragraaf 2, vierde lid."},{"id":"e11","sourceId":"vat-code-art-53","passageId":"p-e4fca6f1cff90b5854bc330c","quote":"Art. 53, met ingang van 01.01.2026 [§ 2, eerste lid, inleidende zin wordt vervangen; § 2bis wordt ingevoegd en § 3 wordt vervangen"}],"actor":{"text":"A taxable person supplying goods or services not exempt under VAT Code art. 44 (nor exempt under art. 135(1)(a)-(g) of Directive 2006/112/EC).","evidenceIds":["e8"]},"action":{"text":"Issues an invoice to the customer, or has it issued in its name by the customer or a third party, when it supplies a taxable person or a non-taxable legal person, and when VAT becomes chargeable on all or part of the price before the supply (advance invoices).","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Self-billing by the customer requires a prior agreement and an acceptance procedure by the supplier for every invoice.","evidenceIds":["e4"]},{"text":"A document that amends the original invoice and refers to it specifically and unambiguously (such as a credit note) counts as an invoice.","evidenceIds":["e5"]},{"text":"Under § 2 an electronic invoice requires the customer's acceptance; § 2bis derogates from that fourth paragraph for structured e-invoices, and a VAT-identified recipient of a structured e-invoice cannot rely on it.","evidenceIds":["e6","e9","e10"]}],"exceptions":[{"text":"The King may impose invoicing for other supplies than those listed (the duty for immovable work for private persons is set by royal decree, not read here).","evidenceIds":["e7"]}],"limitations":["Research package rq-12f78bc09ee861fcd5eb1185f4f10f69 (context passage p-052e48d15b0e5f08c85e3cfc, the current § 2, is not itself in the package; it was read with the assigned § 2bis passages p-72f5aef3b5b710f5b8d1cbdc and p-f4bce07e4d4a1e9671870154).","Source: VAT Code art. 53 as published on FisconetPlus (vat-code-art-53): the current Dutch text 'met ingang van 20.02.2026' followed by earlier versions and a history list. It is an administrative consolidation, not the Official Gazette text; the passages have no version ID, and force on 8 December 2026 and later amendments were not verified.","This resolves the open reading in lk-38ee60ca-eb06-425c-a465-a1efd1f8c8cf: '§ 2, fourth paragraph' is the sentence that an electronic invoice needs the customer's acceptance. The structured e-invoicing duty itself is covered by lk-15218c55-c49b-4153-8f07-45df833ba8ed and lk-38ee60ca-eb06-425c-a465-a1efd1f8c8cf.","Points 2° and 3° (distance sales and new means of transport) are omitted as irrelevant to construction. The invoicing duty for works for private persons (royal decree no. 1) and the invoice content rules are not in this article.","For Flie: a credit note in Flie should always reference the original invoice it corrects; self-billing is not a Flie feature.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e11"],"note":"Start of the present wording of Art. 53 § 2, first paragraph, and of § 2bis of the VAT Code (Act of 6 February 2024). All quotes stand in the version of 1 January 2026. § 2bis was changed again on 20 February 2026 in parts this record does not quote."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-76d5f678-00bd-4e93-8886-5ec0caf0b0f0

- inputSha256: `73fe65298e3b4b215be2a71ed8caba75a2f8187b5d0756fe7c6d361733edb38a`
- dependencyDigests: `{}`
- passages: vat-code-art-53/p-72f5aef3b5b710f5b8d1cbdc (context), vat-code-art-53/p-ebd5ebb2410ca74994b04280 (cited), vat-code-art-53/p-c9b411e2e9d0e3a98e4a8e2c (context), vat-code-art-53/p-f4bce07e4d4a1e9671870154 (context), vat-code-art-53/p-357ac86d2ae359237d293e2f (cited), vat-code-art-53/p-cc2b1ccc557d712b920b4e0c (context), vat-code-art-53/p-465c507cea3f90ba25c426cc (context), vat-code-art-53/p-27d95ba32baf843d295a5716 (cited), vat-code-art-53/p-3e2fafca7a694cebcd38b2cd (context), vat-code-art-53/p-e4fca6f1cff90b5854bc330c (cited), vat-code-art-53/p-6e56090e44a1729b2f6b7b43 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-76d5f678-00bd-4e93-8886-5ec0caf0b0f0","kind":"obligation","title":"VAT Code art. 53, § 3 (from 1 January 2026, FisconetPlus): within a VAT unit, a member supplying goods or services to another member issues a special document and draws up a copy when no invoice under § 2 or § 2bis was issued; the self-billing conditions and, where a structured e-invoice would otherwise have been due, the § 2bis format rules apply to these documents","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-code-art-53","passageId":"p-ebd5ebb2410ca74994b04280","quote":"In het kader van een btw-eenheid in de zin van artikel 4, § 2, is het lid dat goederen of diensten verschaft aan een ander lid ertoe gehouden een bijzonder stuk uit te reiken aan dat lid en een kopie daarvan op te stellen"},{"id":"e2","sourceId":"vat-code-art-53","passageId":"p-ebd5ebb2410ca74994b04280","quote":"als de in paragraaf 2 of 2bis bedoelde factuur niet werd uitgereikt."},{"id":"e3","sourceId":"vat-code-art-53","passageId":"p-ebd5ebb2410ca74994b04280","quote":"De in paragraaf 2bis, tweede tot en met vierde lid, bedoelde voorwaarden zijn van toepassing op de in het eerste lid bedoelde facturen en bijzondere stukken wanneer een gestructureerde elektronische factuur had moeten worden uitgereikt"},{"id":"e4","sourceId":"vat-code-art-53","passageId":"p-ebd5ebb2410ca74994b04280","quote":"De in paragraaf 2, tweede lid, bedoelde voorwaarden zijn van toepassing wanneer het in het eerste lid bedoelde stuk wordt uitgereikt door de medecontractant"},{"id":"e5","sourceId":"vat-code-art-53","passageId":"p-357ac86d2ae359237d293e2f","quote":"De Koning kan andere verplichtingen bepalen om de juiste heffing van de belasting te waarborgen en om de fraude te vermijden."},{"id":"e6","sourceId":"vat-code-art-53","passageId":"p-27d95ba32baf843d295a5716","quote":"als de in paragraaf 2 bedoelde factuur niet werd uitgereikt."},{"id":"e7","sourceId":"vat-code-art-53","passageId":"p-e4fca6f1cff90b5854bc330c","quote":"Art. 53, met ingang van 01.01.2026 [§ 2, eerste lid, inleidende zin wordt vervangen; § 2bis wordt ingevoegd en § 3 wordt vervangen"}],"actor":{"text":"A member of a VAT unit (art. 4, § 2) supplying goods or services to another member.","evidenceIds":["e1"]},"action":{"text":"Issues a special document to the other member and draws up a copy, or has this done in its name and for its account by the other member or a third party, when no invoice under § 2 or § 2bis was issued.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Self-billing by the receiving member follows the § 2 conditions; the § 2bis format conditions apply where a structured e-invoice would have been due if the recipient had not been a member of the same VAT unit.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"The King may set other obligations.","evidenceIds":["e5"]}],"timing":[{"text":"Before 1 January 2026 the text referred only to a § 2 invoice and had no § 2bis conditions.","evidenceIds":["e6"]}],"limitations":["Research package rq-12f78bc09ee861fcd5eb1185f4f10f69: p-ebd5ebb2410ca74994b04280, p-357ac86d2ae359237d293e2f and p-27d95ba32baf843d295a5716 (version from 1 January 2025).","Source: VAT Code art. 53 as published on FisconetPlus (vat-code-art-53): the current Dutch text 'met ingang van 20.02.2026' followed by earlier versions and a history list. It is an administrative consolidation, not the Official Gazette text; the passages have no version ID, and force on 8 December 2026 and later amendments were not verified.","For Flie: low relevance; a construction company in a VAT unit would invoice group members as its accountant directs. Flie does not model VAT units.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e7"],"note":"Start of the present wording of Art. 53 §§ 2, 2bis and 3 of the VAT Code (Act of 6 February 2024). All quotes stand in the version of 1 January 2026. A later change of 20 February 2026 concerns parts this record does not quote."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### unemployment-ministerial-decree-1991 p-c0bebb8786b29194abc3f076 (context by lk-8659edb3-2f01-4f72-ad55-65078dd96266, lk-ab054304-95f8-4a0c-bf06-5ed5f10ee800)

```text
Art. 33.De werknemer die van oordeel is dat hij lichamelijk of mentaal niet of niet meer geschikt is om een bepaalde dienstbetrekking te vervullen moet dit uiterlijk verklaren op het ogenblik van het verhoor bedoeld in artikel 144 van het koninklijk besluit.
[1 ...]1.
De werknemer moet zo spoedig mogelijk, overeenkomstig de procedure voorzien in artikel 141 van het koninklijk besluit, onderworpen worden aan een onderzoek uitgevoerd door de voor het werkloosheidsbureau aangewezen geneesheer.
(...). <MB 2007-06-14/38, art. 1, 083; Inwerkingtreding : 29-06-2007>
----------
(1)<MB 2015-07-17/07, art. 3, 106; Inwerkingtreding : 01-08-2015. Zie ook art. 5>
HOOFDSTUK VII. - (Bepalingen genomen ter uitvoering van de artikelen 57, 58, 59, 59bis, 59quater en 59quinquies van het koninklijk besluit, betreffende de beschikbaarheid voor de arbeidsmarkt.) <MB 2004-07-05/30, art. 1, 065 ; Inwerkingtreding : 01-07-2004>
```

### unemployment-ministerial-decree-1991 p-88da1d317f85b3d1a10bb0d3 (cited by lk-8659edb3-2f01-4f72-ad55-65078dd96266, lk-ab054304-95f8-4a0c-bf06-5ed5f10ee800)

```text
Art. 34.[1 [2 De werknemer die tijdelijk werkloos wordt in toepassing van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, moet na de eerste drie maanden ingeschreven zijn bij de bevoegde gewestelijke dienst voor arbeidsbemiddeling]2.
Een periode van volledige werkhervatting gedurende twee opeenvolgende weken stuit de voormelde periode van drie maanden.]1
----------
(1)<MB 2022-09-09/06, art. 1, 124; Inwerkingtreding : 01-09-2022>
(2)<W 2025-07-18/06, art. 197, 134; Inwerkingtreding : 01-03-2026>
```

### unemployment-ministerial-decree-1991 p-cc3750937ef31ef23af1cefa (cited by lk-8659edb3-2f01-4f72-ad55-65078dd96266, lk-ab054304-95f8-4a0c-bf06-5ed5f10ee800)

```text
Art. 35.[1 De tijdelijk werkloze die in toepassing van artikel 34 ingeschreven moet zijn als werkzoekende is ertoe gehouden actief mee te werken met de gewestelijke dienst voor arbeidsbemiddeling in het kader van een hem voorgesteld traject met het oog op een betere inschakeling op de arbeidsmarkt.]1
----------
(1)<MB 2022-09-09/06, art. 2, 124; Inwerkingtreding : 01-09-2022>
```

### unemployment-royal-decree-1991 p-4d3cc8d4c7d076c12e25573c (context by lk-6ed06e9e-ebb8-4ee9-a708-ac393040338b)

```text
(7)<KB 2017-10-08/07, art. 1, 270; Inwerkingtreding : 16-11-2017>
(8)<KB 2019-05-06/04, art. 1, 286; Inwerkingtreding : 01-07-2019>
(9)<KB 2022-07-30/10, art. 1, 305; Inwerkingtreding : 01-10-2022>
(10)<KB 2024-06-20/02, art. 1, 321; Inwerkingtreding : 01-10-2022>
(11)<W 2025-07-18/06, art. 95, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-77552b50fdb7796780024d7c (cited by lk-6ed06e9e-ebb8-4ee9-a708-ac393040338b)

```text
Art. 28.(§ 1. In afwijking van artikel 9 van het koninklijk besluit van 10 juni 2001 tot eenvormige definiëring van begrippen met betrekking tot arbeidstijdgegevens ten behoeve van de sociale zekerheid, met toepassing van artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt de werknemer wiens normale contractuele arbeidsduur overeenstemt met de maximale arbeidsduur die in de onderneming geldt krachtens wet, en wiens loon overeenstemt met dat verschuldigd voor een volledige werkweek, geacht een voltijdse werknemer te zijn.) <KB 2001-06-10/60, art. 58, 097; Inwerkingtreding : 01-01-2003>
§ 2. (Wordt gelijkgesteld met een voltijdse werknemer, de werknemer die normaal gemiddeld een maandloon ontvangt dat ten minste gelijk is aan het refertemaandloon, vastgesteld door de Minister na advies van het beheerscomité, op voorwaarde dat de werknemer de toelaatbaarheidsvoorwaarden om aanspraak te kunnen maken op uitkeringen als voltijdse werknemer vervult en dat hij zich, behoudens indien hij ervan vrijgesteld is, inschrijft als werkzoekende voor een voltijdse arbeidsregeling op het tijdstip van de uitkeringsaanvraag). <KB 1995-11-22/31, art. 1, 051; Inwerkingtreding : 01-12-1995>
§ 3. Worden gelijkgesteld met voltijdse werknemers:
1° de havenarbeiders van Antwerpen, Gent, Oostende, Brussel en Vilvoorde, Brugge en Zeebrugge, die een regeling voor bestaanszekerheid genieten of door het bevoegd paritair comité worden aangezien als behorende tot het havenbedrijf;
2° (opgeheven) <KB 1994-11-09/31, art. 3, 039; Inwerkingtreding : 14-11-1994>
3° [1 ...]1
4° (de erkende zeevissers, de vislossers en de vissorteerders die vallen onder het paritair comité voor de zeevisserij.) <KB 1995-03-14/32, art. 1, 044; Inwerkingtreding : 01-04-1995>
----------
(1)<W 2025-07-18/06, art. 96, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-547fe6500b55acaf9ba760a5 (context by lk-6ed06e9e-ebb8-4ee9-a708-ac393040338b)

```text
Art. 29.<KB 1993-05-25/30, art. 1, 021; Inwerkingtreding : 01-03-1993> § 1. (opgeheven) <KB 1995-11-22/31, art. 2, 051; Inwerkingtreding : 01-01-1996>
§ 2. (Wordt vanaf de aanvang van zijn deeltijdse betrekking, geacht een deeltijdse werknemer met behoud van rechten te zijn, de werknemer die in een arbeidsregeling getreden is die niet beantwoordt aan de bepalingen van artikel 28, §§ 1 of 3 en waarvan de wekelijkse duur [2 [3 beantwoordt aan de bepalingen van artikel 11bis, vijfde en volgende leden van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten]3]2 indien hij) : <KB 1995-11-22/31, art. 2, 051; Inwerkingtreding : 01-01-1996>
1° a) [1 ofwel alle toelaatbaarheids- en toekenningsvoorwaarden om aanspraak te kunnen maken op uitkeringen als voltijdse werknemer vervult op het tijdstip dat hij in de deeltijdse arbeidsregeling treedt, ofwel op het tijdstip van de uitkeringsaanvraag indien het een jonge werknemer betreft die studies of een leertijd beëindigd heeft of een werknemer betreft die de overgangsuitkering voorzien in de pensioenregelgeving heeft genoten en waarvoor gelijkgestelde dagen in toepassing van artikel 38, § 3, in rekening werden gebracht ter gelegenheid van de toelating tot het recht op grond van artikel 30;]1
b) ofwel in de deeltijdse arbeidsregeling treedt gedurende een periode gedekt door een verbrekingsvergoeding in een voltijdse betrekking in de zin van artikel 28 op voorwaarde dat hij aantoont dat hij op het einde van de periode gedekt door deze verbrekingsvergoeding, de toelaatbaarheids- en toekenningsvoorwaarden zou vervuld hebben om aanspraak te kunnen maken op uitkeringen als voltijdse werknemer indien hij deze deeltijdse betrekking niet aanvaard had;
c) ofwel in de deeltijdse arbeidsregeling treedt in de periode gelegen tussen de dag waarop hem de opzeg in een voltijdse betrekking in de zin van artikel 28 werd betekend en de dag waarop de opzeg ten einde liep, op voorwaarde dat hij aantoont dat hij op het einde van deze opzeggingsperiode, alle toelaatbaarheids- en toekenningsvoorwaarden zou vervuld hebben om aanspraak te maken op uitkeringen als voltijdse werknemer, indien hij deze deeltijdse betrekking niet aanvaard had;
d) ofwel overgegaan is van een voltijdse arbeidsregeling in de zin van artikel 28 naar een deeltijdse arbeidsregeling, binnen het kader van een herstructureringsplan goedgekeurd door de Minister, in zoverre hij op het ogenblik waarop hij in deze deeltijdse arbeidsregeling treedt de toelaatbaarheidsvoorwaarden als voltijdse werknemer vervult.
(e) overgegaan is van een voltijdse arbeidsregeling in de zin van artikel 28 naar een deeltijdse arbeidsregeling, binnen het kader :
- ofwel van een bedrijfsplan tot herverdeling van de arbeid gesloten in overeenstemming met de bepalingen van titel IV van het koninklijk besluit van 24 december 1993 tot uitvoering van de wet van 6 januari 1989 tot vrijwaring van 's lands concurrentievermogen;
- ofwel van een tewerkstellingsakkoord gesloten in overeenstemming met de bepalingen van de wet van 3 april 1995 houdende maatregelen ter bevordering van de tewerkstelling en met de bepalingen van de collectieve arbeidsovereenkomst nr. 60 van 20 december 1994 gesloten in de Nationale Arbeidsraad;
- [2 ...]2
- [2 ...]2
- ofwel van een bedrijfsplan tot herverdeling van de arbeid in de openbare sector dat beantwoordt aan de bepalingen bedoeld in de wet van 10 april 1995, betreffende de herverdeling van de arbeid in de openbare sector
in zoverre hij op het ogenblik waarop hij in deze deeltijdse arbeidsregeling treedt de toelaatbaarheidsvoorwaarden als voltijdse werknemer vervult.) <KB 1997-12-22/50, art. 1, 056; Inwerkingtreding : 01-01-1997>
2° een aanvraag indient tot het verkrijgen van de hoedanigheid van deeltijdse werknemer met behoud van rechten binnen een termijn van twee maanden die een aanvang neemt de dag na die waarop hij zijn deeltijdse betrekking aanvangt, behalve indien hij binnen dezelfde termijn een aanvraag tot het bekomen van een inkomensgarantie-uitkering indient.
(§ 2bis. De werknemer die voldoet aan de voorwaarden van § 2, 1 , en die geen aanvraag tot het verkrijgen van de hoedanigheid heeft ingediend binnen de termijn vastgesteld in § 2, 2 , wordt beschouwd als deeltijdse werknemer met behoud van rechten indien hij tegelijkertijd aan de volgende voorwaarden voldoet :
1° een aanvraag indienen tot het verkrijgen van de hoedanigheid van deeltijdse werknemer met behoud van rechten;
2° op het ogenblik van de aanvraag de toelaatbaarheidsvoorwaarden vervullen om toegelaten te worden tot het recht op uitkeringen als voltijdse werknemer.
De toekenning van de hoedanigheid van deeltijds werknemer met behoud van rechten en toepassing van onderhavige paragraaf heeft ten vroegste uitwerking vanaf de dag waarop de aanvraag voor het verkrijgen van de hoedanigheid op het werkloosheidsbureau toekomt.) <KB 1995-04-07/75, art. 1, 050; Inwerkingtreding : 18-05-1995>
(§ 3. Worden beschouwd als deeltijdse werknemers met behoud van rechten zoals bedoeld in § 2 :
1° (opgeheven) <KB 2001-06-13/31, art. 1, 096; Inwerkingtreding : 01-01-2001>
```

### working-time-definitions-royal-decree-2001 p-2d14446d5496aa26a5d2f123 (context by lk-6ed06e9e-ebb8-4ee9-a708-ac393040338b)

```text
Art. 8. Onder " normaal werkrooster van de betrokken werknemer " wordt verstaan een rooster waarin aangeduid worden de dagen en uren waarop de betrokken werknemer normaal geacht wordt arbeid te verrichten en te rusten.
```

### working-time-definitions-royal-decree-2001 p-332ed8e7de355e7016f93c8a (cited by lk-6ed06e9e-ebb8-4ee9-a708-ac393040338b)

```text
Art. 9. Onder " voltijdse werknemer " wordt verstaan :
1° de werknemer wiens normale contractuele arbeidsduur overeenstemt met de maximale arbeidsduur die in de onderneming geldt krachtens wet;
2° de werknemer die tewerkgesteld is krachtens een arbeidsregeling in toepassing van het koninklijk besluit nr. 179 van 30 december 1982 betreffende de experimenten voor aanpassing van de arbeidstijd in de ondernemingen met het oog op een herverdeling van de beschikbare arbeid of in toepassing van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen en de collectieve arbeidsovereenkomst nr. 42 van 2 juni 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen en die recht heeft op een loon dat overeenstemt met het loon van de maatpersoon;
3° de leerkracht tewerkgesteld in een onderwijsinstelling, opgericht of gesubsidieerd door een Gemeenschap of door een orgaan waaraan de Gemeenschap haar bevoegdheden als inrichtende macht heeft opgedragen, krachtens een arbeidsregeling die normaal gemiddeld per week een aantal uren omvat dat gelijk is aan dat van een volledig lesrooster.
```

### working-time-definitions-royal-decree-2001 p-bcf6620a77a44ab2732e4f4b (context by lk-6ed06e9e-ebb8-4ee9-a708-ac393040338b)

```text
Art. 10. Onverminderd artikel 9, 2°, wordt onder " deeltijdse werknemer " verstaan de werknemer wiens normale contractuele arbeidsduur gemiddeld lager is dan de arbeidsduur van de maatpersoon.
```

### rva-infosheet-e14-c4-unemployment-certificate p-01a35b63e5140c00c6b3e13a (context by lk-6ed06e9e-ebb8-4ee9-a708-ac393040338b)

```text
Het formulier C4-WERKLOOSHEIDSBEWIJS
```

### rva-infosheet-e14-c4-unemployment-certificate p-6d781c37cbb6ac87f6a2e5aa (cited by lk-6ed06e9e-ebb8-4ee9-a708-ac393040338b)

```text
Inhoud van deze pagina
E14
Laatste update : 21.10.2025
Snelle toegang
```

### rva-infosheet-e14-c4-unemployment-certificate p-4fb926edbb3ee39a36117c9a (context by lk-6ed06e9e-ebb8-4ee9-a708-ac393040338b)

```text
Waarover gaat dit infoblad
In bepaalde situaties bent u verplicht om een formulier C4 af te leveren aan uw werknemer.
Als werkgever kunt u kiezen voor een papieren formulier C4 of een elektronisch formulier C4 (de aangifte van sociaal risico, ASR, scenario 1).
Dit infoblad moet u helpen om het papieren formulier C4 in te vullen dat u aan uw werknemer moet overhandigen.
Dit infoblad bevat geen instructies voor het invullen van het elektronische formulier C4 (= de ASR WECH scenario 1, zie hieronder voor meer informatie). Voor het elektronische formulier kunt u de instructies voor werkgevers raadplegen die beschikbaar zijn op de portaalsite van de sociale zekerheid: www.socialsecurity.be ® onderneming ® ASR-aangifte sociale risico’s ® werkloosheid ® scenario 1 ® instructies voor de werkgever.
Dit infoblad geeft geen uitleg over wat de werknemer moet doen nadat u hem zijn formulier C4 hebt overhandigd.
```

### rva-infosheet-e14-c4-unemployment-certificate p-ec09eca6d69bc61f6eb297a4 (context by lk-6ed06e9e-ebb8-4ee9-a708-ac393040338b)

```text
Factor Q
U vult hier de normale gemiddelde wekelijkse arbeidsduur in van uw werknemer, met inbegrip van de bezoldigde inhaalrust in het kader van een arbeidsduurvermindering.
Onder ‘gemiddelde’ wordt begrepen: het gemiddelde van de arbeidscyclus die een afgesloten geheel vormt, samengesteld uit werkdagen en rustdagen, en die zich volgens eenzelfde patroon herhaalt. In flexibele arbeidsregelingen kan die cyclus zich uitstrekken over twaalf maanden.
Onder ‘normale’ wordt begrepen: de theoretische gemiddelde wekelijkse arbeidsduur, zoals die is voorzien in de arbeidsovereenkomst en in de eventuele aanpassingen daarvan. Bij het bepalen van de normale arbeidsduur mag dus geen rekening worden gehouden met gepresteerde overuren, afwezigheden wegens ziekte, tijdelijke werkloosheid, (ongewettigde) afwezigheden ...
```

### rva-infosheet-e14-c4-unemployment-certificate p-2a71af94c932a92db69df341 (cited by lk-6ed06e9e-ebb8-4ee9-a708-ac393040338b)

```text
Factor S
U vermeldt hier de normale gemiddelde wekelijkse arbeidsduur van een voltijdse werknemer, met inbegrip van de bezoldigde inhaalrust in het kader van een arbeidsduurvermindering.
Het gaat hier om de zgn. ‘referentiepersoon’, als zijnde de persoon die voltijds tewerkgesteld is in uw onderneming of in dezelfde activiteitstak, in een functie analoog aan die van uw werknemer.
Onder ‘gemiddelde’ wordt begrepen: het gemiddelde van de arbeidscyclus die een afgesloten geheel vormt, samengesteld uit werkdagen en rustdagen, en die zich volgens eenzelfde patroon herhaalt. In flexibele arbeidsregelingen kan die cyclus zich uitstrekken over twaalf maanden.
Onder ‘normale’ wordt begrepen: de theoretische gemiddelde wekelijkse arbeidsduur, zoals die is voorzien in de arbeidsovereenkomst en in de eventuele aanpassingen daarvan. Bij het bepalen van de normale arbeidsduur mag dus geen rekening worden gehouden met gepresteerde overuren, afwezigheden wegens ziekte, tijdelijke werkloosheid, (ongewettigde) afwezigheden ...
```

### rva-infosheet-e14-c4-unemployment-certificate p-164d370b9fa5ebb41a8df422 (context by lk-6ed06e9e-ebb8-4ee9-a708-ac393040338b)

```text
Hoe kunt u de tewerkstellingsbreuk (factor Q/S) bepalen van uw werknemer?
```

### rva-infosheet-e14-c4-unemployment-certificate p-c37c50a1004146795235031a (cited by lk-6ed06e9e-ebb8-4ee9-a708-ac393040338b)

```text
Algemene regel
Het gemiddeld aantal uur per week van de werknemer gedeeld door het gemiddeld aantal uur per week van de referentiepersoon bepaalt de tewerkstellingsbreuk van de werknemer.
Voor een voltijdse werknemer is de factor Q gelijk aan de factor S.
Voor een deeltijdse werknemer bedraagt de factor Q minder dan de factor S.
De arbeidsduur drukt u decimaal uit door de minuten te delen door 60 (tot 2 cijfers na de komma). 7 uur 40 minuten wordt bijvoorbeeld 7,66 (enkel de eerste 2 cijfers na de komma worden behouden).
Opgelet! Indien het tewerkstellingsregime onbetaalde inhaalrust bevat worden deze uren in de aangifte DMFA niet in aanmerking genomen voor het bepalen van de factor Q/S. Hierdoor zal bijvoorbeeld het aantal per week te presteren uren opgenomen in de arbeidsovereenkomst niet overeenstemmen met de factor Q/S in de aangifte DMFA.
Voorbeeld 1
De referentiepersoon werkt 40 uur per week (5 dagen van 8 uur) en heeft 10 rustdagen op jaarbasis die niet betaald worden op het ogenblik dat ze opgenomen worden (al dan niet vrij te kiezen). Er wordt rekening gehouden met 48 arbeidsweken per jaar (52 weken min 4 weken vakantie).
Q = [(40 uur * 48 weken) – (10 dagen * 8 uur)] / 48 weken
Q = S = 38,33 uur
Voorbeeld 2
Een deeltijdse werknemer in hetzelfde bedrijf werkt 20 uur per week (5 dagen van 4 uur). De deeltijdse werknemers hebben geen recht op inhaalrust. Er wordt rekening gehouden met 48 arbeidsweken per jaar (52 weken min 4 weken vakantie).
Q = (20 uur * 48 weken) / 48 weken = 20 uur
S = 40 uur
Het gemiddeld aantal uren per week van de referentiepersoon moet berekend worden alsof op de referentiepersoon dezelfde arbeidsregeling van toepassing zou zijn als op de deeltijdse werknemer.
Voorbeeld 3
Een deeltijdse werknemer in hetzelfde bedrijf werkt 20 uur per week (5 dagen van 4 uur) en heeft 1 inhaalrustdag om de 4 weken die niet betaald wordt op het moment dat hij wordt genomen.
Q = (20 +20 + 20 + 16) / 4 weken = 19 uur
S = (40 + 40 + 40 + 32) / 4 = 38 uur
Voorbeeld 4
```

### rva-infosheet-e14-c4-unemployment-certificate p-ad5fe6eb4244821b0ae9f4aa (cited by lk-6ed06e9e-ebb8-4ee9-a708-ac393040338b)

```text
Een deeltijdse werknemer in hetzelfde bedrijf werkt 20 uur per week (5 dagen van 4 uur) en heeft 1 inhaalrustdag per 4 weken die betaald wordt op het moment dat hij wordt genomen.
Q = (20 + 20 + 20 + 20) / 4 weken = 20 uur
S = (40 + 40 + 40 + 40) / 4 = 40 uur
Voorbeeld 5
De referentiepersoon werkt 40 uur per week (5 dagen van 8 uur) en heeft 6 niet-betaalde rustdagen per jaar. De arbeidsduur wordt verminderd naar 5 dagen van 7,6 uur met een verhoogd uurloon en de inhaalrust wordt geschrapt.
Q = S = 5 * 7,6 = 38 uur
Voorbeeld 6
De referentiepersoon werkt 40 uur per week – 5 dagen van 8 uur – en heeft 12 betaalde rustdagen per jaar.
Q = S = 48 weken * 40 u (inclusief betaalde rust) / 48 = 40 uur
Dit is de situatie in de bouwsector.
```

### rva-infosheet-e14-c4-unemployment-certificate p-eac9044017ecc2ce9862b614 (context by lk-6ed06e9e-ebb8-4ee9-a708-ac393040338b)

```text
En als uw werknemer minder dan een week werkt?
Uit de gegevens Q en S kan de verhouding tussen het aantal uur per week van de werknemer en van de referentiepersoon worden afgeleid. Het aantal uur van de referentiepersoon heeft altijd betrekking op een week. Die voorwaarde geldt ook voor de werknemer. Dit betekent dat, indien uw werknemer slechts één of twee dagen in dienst is, u het gemiddeld aantal uur per week moet berekenen alsof hij voor een langere periode in dienst zou zijn geweest.
Voorbeeld 1
De werknemer wordt in dienst genomen met een voltijdse arbeidsovereenkomst voor 2 dagen van 7,6 uur per dag. De arbeidsregeling van de referentiepersoon is 7,6 uur per dag van maandag tot vrijdag.
Q = 7,6 u * 5 = 38 uur
S = 38 uur
Voorbeeld 2
De werknemer wordt in dienst genomen met een voltijdse arbeidsovereenkomst voor 2 dagen van 8 uur per dag. De arbeidsregeling van de referentiepersoon is 8 uur per dag van maandag tot donderdag en 6 uur op vrijdag.
Q = [(8 u * 4) + 6 u] = 38 uur
S = 38 uur
Voorbeeld 3
De werknemer wordt in dienst genomen met een deeltijdse arbeidsovereenkomst voor 2 dagen: een dag van 4 uur en een dag van 6 uur. De arbeidsregeling van de referentiepersoon bedraagt 38 uur.
Q = [(4u+6u) / 2dagen)] * 5 = 25 uur
S = 38 uur
```

### unemployment-royal-decree-1991 p-0541fd01236f3fa3885c1cd5 (context by lk-ab054304-95f8-4a0c-bf06-5ed5f10ee800)

```text
Art. 56/6. [1 Wanneer de werkloze bedoeld in artikel 56/2 verhuist en de gemeente van zijn nieuwe hoofdverblijfplaats tot het ambtsgebied behoort van een andere bevoegde gewestinstelling, houdt die instelling rekening met de evaluaties die al werden uitgevoerd door de gewestinstelling die bevoegd was vóór de verhuis.
De gewestinstelling die bevoegd was vóór de verhuizing maakt het volledige dossier van de werkloze over aan de bevoegde gewestinstelling, indien die instelling daarom vraagt.
In afwijking van het eerste lid, blijft de gewestinstelling die, op basis van de hoofdverblijfplaats van de werkloze, bevoegd was op het ogenblik van de evaluatie bevoegd om, zelfs na de verhuizing van de werkloze naar het ambtsgebied van een andere gewestinstelling, een beslissing te nemen in toepassing van artikel 56/5 op basis van die evaluatie, op voorwaarde dat de evaluatiebeslissing werd meegedeeld of betekend aan de werkloze binnen een termijn van 3 maanden te tellen vanaf de datum van de evaluatie.]1
----------
(1)<Ingevoegd bij KB 2015-12-14/05, art. 3, 247; Inwerkingtreding : 01-01-2016>
```

### unemployment-royal-decree-1991 p-a0e0627ebf739fc0a4dc3ffc (cited by lk-ab054304-95f8-4a0c-bf06-5ed5f10ee800)

```text
Art. 57. De Minister bepaalt, na advies van het beheerscomité, in welke gevallen de tijdelijk werkloze beschikbaar moet zijn voor de arbeidsmarkt en verplicht is elke passende dienstbetrekking te aanvaarden.
```

### unemployment-royal-decree-1991 p-c6de0f74d3c973cd4c67215e (context by lk-ab054304-95f8-4a0c-bf06-5ed5f10ee800)

```text
Art. 58.§ 1. [2 Om uitkeringen te genieten moet de volledig werkloze actief zoeken naar werk en moet hij als werkzoekende ingeschreven zijn en blijven. Het bewijs van die inschrijving moet worden geleverd door de werkloze.
De volledig werkloze voldoet aan de verplichting om actief naar werk te zoeken bedoeld in het eerste lid als hij kan aantonen dat hij, tijdens de volledige duur van zijn werkloosheid:
1° actief en positief deelneemt en meewerkt aan de acties op het vlak van begeleiding, opleiding, beroepservaring of inschakeling die hem worden voorgesteld door de bevoegde gewestelijke dienst voor arbeidsbemiddeling, in het bijzonder in het kader van het individueel actieplan dat is overeengekomen met de tewerkstellingsconsulent van de voormelde gewestelijke dienst;
2° zelf actief naar werk zoekt door regelmatig zelf gevarieerde acties te ondernemen.
De volledig werkloze is vrijgesteld van de verplichting bedoeld in het tweede lid, 2° tijdens de duur van het specifieke of aangepaste begeleidingstraject dat hem werd voorgesteld door de bevoegde gewestelijke dienst voor arbeidsbemiddeling, indien hij voldoet aan een van de volgende twee voorwaarden:
1° de werkloze wordt door de bevoegde gewestelijke dienst beschouwd als zijnde verwijderd van de arbeidsmarkt omwille van een combinatie van psycho-medisch-sociale factoren die zijn gezondheid en/of zijn sociale inschakeling duurzaam aantasten, en daardoor zijn professionele inschakeling, met als gevolg dat hij binnen de 12 maanden die volgen niet in staat is om te werken in het gewone economische circuit of in het kader van een al dan niet betaalde aangepaste en omkaderde arbeidsplaats, en hij volgt een intensief specifiek begeleidingstraject met een duur van maximum 21 maanden, met het oog op psycho-medisch-sociale remediëring, met professionele inschakeling als doel.
[3 De volledig werkloze wordt vrijgesteld van de verplichting bedoeld in het tweede lid, 2°, gedurende een periode van hoogstens twee jaar, eventueel hernieuwbaar, waarin hij door de bevoegde gewestelijke dienst voor arbeidsbemiddeling wordt erkend als niet-toeleidbare werkzoekende in de zin van artikel 27, 19°.]3
Op het niveau van elk gewest of elke Gemeenschap, mag op elk tijdstip maximaal 15 % van het totaal aantal volledig werklozen, vergoed of in de beroepsinschakelingstijd, sinds ten minste 3 maanden als ze jonger zijn dan 25 jaar of 6 maanden indien ze 25 jaar of ouder zijn, worden opgenomen in een specifiek begeleidingstraject.
Het specifieke begeleidingstraject kan eenmalig vernieuwd of verlengd worden voor een bijkomende periode van maximaal 18 maanden, en dit voor ten hoogste 4 % van het totaal aantal vergoede volledig werklozen of werkzoekenden in hun beroepsinschakelingstijd, sinds ten minste 3 maanden indien ze jonger zijn dan 25 jaar of ten minste 6 maanden indien ze 25 jaar of ouder zijn.
2° de werkloze rechtvaardigt een blijvende arbeidsongeschiktheid van ten minste 33 %, erkend door de erkend geneesheer van de RVA conform de procedure voorzien in artikel 141 en hij volgt een intensief begeleidingstraject aangepast aan zijn gezondheidstoestand, met een maximale duur van 12 maanden;
De werkloze kan niet langer genieten van uitkeringen vanaf de dag waarop zijn inschrijving als werkzoekende ambtshalve werd geschrapt door de bevoegde gewestelijke dienst voor arbeidsbemiddeling, inzonderheid ten gevolge van het feit dat hij :
1° niet langer beschikbaar is voor de arbeidsmarkt;
2° zich niet bij die dienst heeft aangemeld wanneer hij opgeroepen werd;
3° die dienst niet op de hoogte heeft gesteld van zijn adresverandering;
4° de formaliteiten niet vervuld heeft die die dienst vereist, teneinde de inschrijving als werkzoekende te behouden.
De beslissing tot uitsluiting op grond van het vierde lid, genomen door de gewestinstelling die ingevolge artikel 6, § 1, IX, 5° van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen bevoegd is voor het controleren van de passieve beschikbaarheid van werklozen, heeft evenwel slechts uitwerking vanaf de eerste dag van de vierde week volgend op de week waarin de gewestinstelling de beslissing meedeelt aan de werkloze en aan de Rijksdienst.
De uitsluiting geldt vanaf de uitwerking van de beslissing, voor zover de werkloze niet vrijgesteld is van de verplichting ingeschreven te zijn als werkzoekende
1° voor de periode van de schrapping als werkzoekende, bedoeld in het [4 vijfde lid]4, gesitueerd vanaf de dag van uitwerking :
2° voor een periode die overeenstemt met de duur van de schrapping als werkzoekende, bedoeld in het vierde lid, voorafgaand aan de dag waarop de beslissing wordt genomen; deze periode kan samenvallen met de in 1° vermelde periode.]2
§ 2. Na advies van het beheerscomité bepaalt de Minister:
```

### unemployment-royal-decree-1991 p-90b85c92bfebe1b9111e44f0 (context by lk-ab054304-95f8-4a0c-bf06-5ed5f10ee800)

```text
Art. 58/12. [1 In afwijking van artikel 58/1, tweede lid, zijn de artikelen 58/2 tot 58/11 ook van toepassing op de controle van de actieve beschikbaarheid van de volledig werklozen die, op het ogenblik waarop de bevoegde gewestinstelling de operationele uitoefening overneemt van die controle, onderworpen zijn aan een lopende opvolgingsprocedure in toepassing van de artikelen 59bis tot 59decies of de artikelen 59bis/1 tot 59quinquies/2.
Voor de toepassing van het eerste lid worden beschouwd als zijnde onderworpen aan een lopende opvolgingsprocedure, de werklozen die vóór het ogenblik waarop de bevoegde gewestinstelling de operationele uitoefening overneemt van de controle van de actieve beschikbaarheid :
1° een verwittigingsbrief hebben ontvangen in toepassing van artikel 59ter of de mededeling van een positieve evaluatie met de aankondiging van een toekomstige nieuwe evaluatie, zonder dat die verwittigingsbrief of de mededeling van de positieve evaluatie werd gevolgd door een positief evaluatiegesprek;
2° een informatiebrief hebben ontvangen in toepassing van artikel 59ter/1.
Voor de toepassing van de artikelen 58/2 tot 58/11 op de werklozen bedoeld in het eerste lid, houdt de bevoegde gewestinstelling rekening met de evaluaties die werden uitgevoerd en de beslissingen die werden genomen door de directeur van het bevoegde werkloosheidsbureau in toepassing van de artikelen 59bis tot 59decies of de artikelen 59bis/1 tot 59quinquies/2.
Voor de volledig werklozen die zijn onderworpen aan een lopende procedure in toepassing van de artikelen 59bis tot 59decies, deelt de Rijksdienst desgevallend aan de bevoegde gewestinstelling de inhoud mee van de afgesloten overeenkomsten in toepassing van de artikelen 59quater, § 5, of 59quinquies, § 5, zoals ze van kracht waren tot 30 juni 2014, die nog niet werden geëvalueerd op het ogenblik waarop de bevoegde gewestinstelling de operationele uitoefening van de controle van de actieve beschikbaarheid overneemt.]1
----------
(1)<Ingevoegd bij KB 2015-12-14/05, art. 5, 247; Inwerkingtreding : 01-01-2016>
```

### unemployment-royal-decree-1991 p-45ec64ecdcf1d9b6961944c6 (cited by lk-ab054304-95f8-4a0c-bf06-5ed5f10ee800)

```text
Art. 59. Na advies van het beheerscomité bepaalt de Minister in welke gevallen de tijdelijk werkloze werkzoekend moet zijn en als dusdanig moet ingeschreven zijn en blijven.
```

### unemployment-royal-decree-1991 p-807cc1441d20d77b54aacf99 (context by lk-ab054304-95f8-4a0c-bf06-5ed5f10ee800)

```text
Art. 59bis.
<Opgeheven bij W 2025-07-18/06, art. 126, 329; Inwerkingtreding : 01-03-2026>
Art. 59bis/1.
<Opgeheven bij W 2025-07-18/06, art. 127, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-ministerial-decree-1991 p-9052439fbf696a9503bbf2e1 (context by lk-ab054304-95f8-4a0c-bf06-5ed5f10ee800)

```text
Art. 36.De [1 volledig]1 werkloze moet het bewijs van de inschrijving als werkzoekende leveren door middel van een attest, afgeleverd door de bevoegde gewestelijke dienst voor arbeidsbemiddeling, dat de datum vermeldt waarop de inschrijving plaatsvond.
(Het attest kan vervangen worden door een vermelding die dit gegeven bevat, aangebracht op het " werkloosheidsbewijs voor de inactiviteitsuren " of op de controlekaart.) <MB 1993-05-27/30, art. 3, 013; Inwerkingtreding : 01-06-1993>
----------
(1)<MB 2022-09-09/06, art. 3, 124; Inwerkingtreding : 01-09-2022>
```

### unemployment-ministerial-decree-1991 p-bda9bb1286c9aad27e70357c (context by lk-ab054304-95f8-4a0c-bf06-5ed5f10ee800)

```text
Art. 22-32, 32bis, 32ter, 32quater
Afdeling III. - Procedure welke dient gevolgd te worden in geval van betwisting over de lichamelijke of mentale geschiktheid van de werknemer om een dienstbetrekking uit te oefenen.
```

### unemployment-ministerial-decree-1991 p-e3eec33325796ce02194f1cd (cited by lk-ab054304-95f8-4a0c-bf06-5ed5f10ee800)

```text
Art. 33
HOOFDSTUK VII. - (Bepalingen genomen ter uitvoering van de artikelen 57, 58, 59, 59bis, 59quater en 59quinquies van het koninklijk besluit, betreffende de beschikbaarheid voor de arbeidsmarkt.) <MB 2004-07-05/30, art. 1, 065 ; Inwerkingtreding : 01-07-2004>
```

### unemployment-ministerial-decree-1991 p-9af6a3142ff68e0e3195c4ae (context by lk-ab054304-95f8-4a0c-bf06-5ed5f10ee800)

```text
Art. 34-38, 38bis
HOOFDSTUK VIII. - Bepalingen ter uitvoering van artikel 66 van het koninklijk besluit, betreffende de voorwaarden waaronder uitkeringen toegekend kunnen worden aan de werkloze die niet effectief in België verblijft.
```

### unemployment-ministerial-decree-1991-11-26-fr p-388179032202870e6f079387 (context by lk-ab054304-95f8-4a0c-bf06-5ed5f10ee800)

```text
Art. 33.Le travailleur qui estime n'être pas ou n'être plus physiquement ou mentalement apte à l'exercice d'un emploi déterminé doit le déclarer au plus tard au moment de l'audition visée à l'article 144 de l'arrêté royal.
[1 ...]1.
Conformément à la procédure prévue à l'article 141 de l'arrêté royal, le travailleur doit être soumis dans le plus bref délai à un examen pratiqué par le médecin affecté au bureau du chômage.
(...). <AM 2007-06-14/38, art. 1, 083; En vigueur : 29-06-2007>
----------
(1)<AM 2015-07-17/07, art. 3, 106; En vigueur : 01-08-2015. Voir également l'art. 5>
CHAPITRE VII. (Dispositions prises en exécution des articles 57, 58, 59, 59bis, 59quater et 59quinquies de l'arrêté royal, relatives à la disponibilité pour le marché de l'emploi.) <AM 2004-07-05/30, art. 1, 065; En vigueur : 01-07-2004>
```

### unemployment-ministerial-decree-1991-11-26-fr p-f55d861bce5b7cd2f26e957c (cited by lk-ab054304-95f8-4a0c-bf06-5ed5f10ee800)

```text
Art. 34.[1 [2 Le travailleur qui devient chômeur temporaire en application de la loi du 3 juillet 1978 relative aux contrats de travail doit, après les trois premiers mois, être inscrit auprès du service régional de l'emploi compétent]2.
Une période de reprise complète du travail pendant deux semaines consécutives fait courir une nouvelle période de trois mois.]1
----------
(1)<AM 2022-09-09/06, art. 1, 124; En vigueur : 01-09-2022>
(2)<L 2025-07-18/06, art. 197, 134; En vigueur : 01-03-2026>
```

### unemployment-ministerial-decree-1991-11-26-fr p-d4c321c988f470b0a08d7b18 (context by lk-ab054304-95f8-4a0c-bf06-5ed5f10ee800)

```text
Art. 35.[1 Le chômeur temporaire qui, en application de l'article 34, doit être inscrit comme demandeur d'emploi est tenu de collaborer activement avec le service régional de l'emploi dans le cadre du trajet qui lui est proposé en vue d'une meilleure insertion sur le marché de l'emploi.]1
----------
(1)<AM 2022-09-09/06, art. 2, 124; En vigueur : 01-09-2022>
```

### various-fiscal-provisions-act-2024-05-12 p-3fc22224053c28b59405f098 (context by lk-021bdd9d-86ad-4c09-98bd-d284b15f484f)

```text
Art. 10. In artikel 74 van hetzelfde Wetboek, gewijzigd bij de wet van 4 mei 1999, worden de woorden "artikel 69, § 1, eerste lid, 2° " vervangen door de woorden "artikel 69, eerste lid, 2° en 3° ".
```

### various-fiscal-provisions-act-2024-05-12 p-b218c8ac26173a1d41ad8b4c (cited by lk-021bdd9d-86ad-4c09-98bd-d284b15f484f, lk-84486baa-81aa-489d-ac00-1d108aa03a32)

```text
Art. 11. In artikel 75 van hetzelfde Wetboek, laatstelijk gewijzigd bij de wet 13 december 2012, worden de volgende wijzigingen aangebracht:
1° in de bepaling onder 6° wordt het woord "produktiekosten" vervangen door het woord "productiekosten";
2° het artikel wordt aangevuld met een bepaling onder 7°, luidende:
"7° voor wat betreft de in artikel 69, eerste lid, 1°, bedoelde basisaftrek, vaste activa gebaseerd op of die gebruik maken van voor het milieu en klimaat schadelijke stoffen, met uitzondering van de vaste activa waarvoor er geen economisch vergelijkbaar koolstofemissievrij alternatief is.";
3° het artikel wordt aangevuld met vier leden, luidende:
"De Koning bepaalt, wijzigt of vervangt, in een besluit vastgelegd na overleg in de Ministerraad welke investeringen onder de in het eerste lid, 7°, bedoelde uitsluiting vallen op basis van de noodwendigheden van de markt, de stand van de technologie en de rentabiliteit voor de investeerder in een te actualiseren lijst. Deze lijst wordt de "klimaat- en milieu-uitsluitingslijst" genoemd.
De klimaat- en milieu-uitsluitingslijst wordt opgemaakt of gewijzigd na voorafgaandelijk advies gevraagd door de minister van Financiën aan de bij samenwerkingsakkoord opgerichte thematische overleggroepen of, bij gebrek daaraan, aan de interministeriële conferentie in de zin van artikel 31bis van de gewone wet tot hervorming instellingen van 9 augustus 1980 binnen de bevoegdheden energie en omgeving, en aan de minister bevoegd voor Mobiliteit.
Indien de in het derde lid aangeduide overleggroepen en minister geen advies overmaken binnen de drie maanden na de vraag van de minister van Financiën wordt de adviesvraag opnieuw gesteld aan de verschillende ministers van Leefmilieu en Energie in België, net als aan de minister bevoegd voor Mobiliteit, met een antwoordtermijn van een maand.
Indien, in het vierde lid bedoelde geval, één of meerdere van de bevoegde ministers geen antwoord op de adviesvraag geven binnen de termijn van een maand, kan de Ministerraad zonder hun advies overgaan tot de overlegging van het ontwerp van besluit houdende de opmaak, wijziging of vervanging van de klimaat- en milieu-uitsluitingslijst."
```

### various-fiscal-provisions-act-2024-05-12 p-bf68cab2f662f9119f7ff798 (cited by lk-021bdd9d-86ad-4c09-98bd-d284b15f484f, lk-84486baa-81aa-489d-ac00-1d108aa03a32)

```text
Art. 12. In artikel 77 van hetzelfde Wetboek, laatstelijk gewijzigd bij de wet van 10 augustus 2015, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "ingevolge artikel 69, § 1, eerste lid, 2°, f)" telkens vervangen door de woorden "bedoeld in artikel 69, derde lid";
2° tussen het eerste lid en het tweede lid, dat het derde lid wordt, wordt een lid ingevoegd, luidende:
"De Koning kan in de in artikel 69/1, §§ 2 tot 5 bedoelde lijsten een maximumbedrag inschrijven voor één of meerdere specifieke vaste activa die in aanmerking komen voor de verhoogde thematische aftrek.";
3° het vroegere tweede lid, dat het derde lid wordt, wordt vervangen als volgt:
"De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de in de artikelen 69/1, §§ 2 tot 5, en 75 bedoelde lijsten en hun eventuele éénmalige verlenging met inbegrip van de in het tweede lid bedoelde maximumbedragen, en van de in uitvoering van het eerste lid, eerste streepje, genomen besluiten. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad worden de lijsten en besluiten geacht nooit uitwerking te hebben gehad."
4° in het vroegere derde lid, dat het vierde lid wordt, worden de woorden "op de verhoogde aftrek ingevolge artikel 69, § 1, eerste lid, 2°, a) tot e) en 3° " vervangen door de woorden "op de aftrekken bedoeld in artikel 69, eerste lid, 2° en 3° ";
5° het artikel wordt aangevuld met een lid, luidende:
"De Koning bepaalt de aanvraagprocedure, de vorm en inhoud van het in artikel 69/3 bedoelde attest dat de bevoegde ministers moeten afleveren."
```

### various-fiscal-provisions-act-2024-05-12 p-7f0846c235af92d978c9f98b (context by lk-021bdd9d-86ad-4c09-98bd-d284b15f484f, lk-84486baa-81aa-489d-ac00-1d108aa03a32)

```text
Art. 20. In titel X van hetzelfde Wetboek, wordt een artikel 552 ingevoegd, luidende:
"Art. 552. Voor de activa die werden verkregen of tot stand gebracht voor 1 januari 2025, worden de artikelen 69 tot 77, 201 en 289quater tot novies toegepast zoals deze bestonden voor te zijn vervangen of gewijzigd door de wet van 12 mei 2024 houdende diverse fiscale bepalingen."
```

### various-fiscal-provisions-act-2024-05-12 p-71ee8c68a67ce870175d79c4 (cited by lk-021bdd9d-86ad-4c09-98bd-d284b15f484f, lk-84486baa-81aa-489d-ac00-1d108aa03a32)

```text
Art. 21. Artikel 2 treedt in werking op 1 januari 2025 en is van toepassing vanaf aanslagjaar 2026 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2025.
De artikelen 3 tot 17 en 20 zijn van toepassing op vanaf 1 januari 2025 verkregen of tot stand gebrachte vaste activa.
```

### various-fiscal-provisions-act-2024-05-12 p-c53bcc1adedd27f6d3e8864c (context by lk-021bdd9d-86ad-4c09-98bd-d284b15f484f, lk-84486baa-81aa-489d-ac00-1d108aa03a32)

```text
Artikel 18 treedt in werking vanaf aanslagjaar 2024.
```

### various-fiscal-provisions-act-2024-05-12 p-f569f5b9083047b408544d26 (context by lk-021bdd9d-86ad-4c09-98bd-d284b15f484f, lk-84486baa-81aa-489d-ac00-1d108aa03a32, lk-c6551a35-e746-449d-97b1-056aa1a05aed)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2024051211
Naar boven
Naar boven
```

### various-fiscal-provisions-act-2024-05-12 p-2e52c0e755d75f1cb22e805e (cited by lk-021bdd9d-86ad-4c09-98bd-d284b15f484f, lk-84486baa-81aa-489d-ac00-1d108aa03a32, lk-c6551a35-e746-449d-97b1-056aa1a05aed)

```text
Titel
2024004641
12 MEI 2024. - Wet houdende diverse fiscale bepalingen(NOTA : Raadpleging van vroegere versies vanaf 29-05-2024 en tekstbijwerking tot 27-02-2026)
Bron: Financiën
Publicatie: 29 mei 2024
Nummer: 2024004641
bladzijde: 65677
Dossiernummer: 2024-05-12/11
Inwerkingtreding :
1 januari 2021 (Art.68-Art.69)
27 december 2021 (Art.64)
1 januari 2023 (Art.18) (Art.22)
31 december 2023 (Art.29) (Art.29-Art.45) (Art.30) (Art.31) (Art.32) (Art.33) (Art.34) (Art.35) (Art.36) (Art.37) (Art.39) (Art.40) (Art.41) (Art.42) (Art.43) (Art.44) (Art.45)
1 januari 2024 (Art.23) (Art.24-Art.26) (Art.47-Art.50) (Art.52-Art.54) (Art.56-Art.60) (Art.74-Art.75)
1 juni 2024 (Art.114) (Art.62) (Art.64-Art.66)
8 juni 2024 (Art.108) (Art.109) (Art.81) (Art.82)
1 januari 2025 (Art.19) (Art.2) (Art.20) (Art.3-Art.17)
1 januari 2026 (Art.51)
1 januari 2028 (Art.100) (Art.101) (Art.102) (Art.103) (Art.104) (Art.105) (Art.106) (Art.107) (Art.83) (Art.83-Art.107) (Art.84) (Art.85) (Art.86) (Art.87) (Art.88) (Art.89) (Art.90) (Art.91) (Art.92) (Art.93) (Art.94) (Art.95) (Art.96) (Art.97) (Art.98) (Art.99)
Erratum :Publicatie van 8 juli 2024, nummer 2024006422, bladzijde 81276, Rechtzetting beeld van de officiële publicatie
```

### various-fiscal-provisions-act-2024-05-12 p-9f30eebd9ceed97e322bcf61 (context by lk-021bdd9d-86ad-4c09-98bd-d284b15f484f, lk-84486baa-81aa-489d-ac00-1d108aa03a32, lk-c6551a35-e746-449d-97b1-056aa1a05aed)

```text
Deze tekst heeft de volgende teksten gewijzigd:
1970072012 2024004641 1936033102 2021043625 1927030201 2004021170 2023048529
3 gearchiveerde versies
1 uitvoeringbesluit
```

### income-tax-ratifying-act-2025-12-11 p-d234d78c6211c3874b8f8148 (context by lk-021bdd9d-86ad-4c09-98bd-d284b15f484f, lk-84486baa-81aa-489d-ac00-1d108aa03a32)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
```

### income-tax-ratifying-act-2025-12-11 p-0668fdb8f0f54bfd25dffa8e (cited by lk-021bdd9d-86ad-4c09-98bd-d284b15f484f, lk-84486baa-81aa-489d-ac00-1d108aa03a32)

```text
Art. 2. Worden bekrachtigd met ingang van hun respectieve datum van inwerkingtreding:
1° het koninklijk besluit van 12 december 2024 tot wijziging van het KB/WIB 92, op het stuk van de bedrijfsvoorheffing;
2° het koninklijk besluit van 20 december 2024 ter invoering van de investeringslijsten en de klimaat- en milieu-uitsluitingslijst bedoeld in de artikelen 69/1 en 75, tweede lid, van het Wetboek van de inkomstenbelastingen 1992 en ter vaststelling van digitale investeringen die in aanmerking komen voor de in artikel 69, derde lid, van het Wetboek van de inkomstenbelastingen 1992 bedoelde verhoogde basisaftrek;
3° het koninklijk besluit van 17 mei 2025 tot wijziging van de bijlage III van het KB/WIB 92 op het stuk van studentenarbeid;
4° het koninklijk besluit van 12 juni 2025 tot wijziging van het KB/WIB 92 met het oog op de uitbreiding van het toepassingsgebied van de vrijstelling van de bezoldigingen voor prestaties in het kader van een flexi-job naar de sector van de zeevisserij.
```

### income-tax-ratifying-act-2025-12-11 p-67620345ae8a910abb8dfc79 (context by lk-021bdd9d-86ad-4c09-98bd-d284b15f484f, lk-84486baa-81aa-489d-ac00-1d108aa03a32)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : K56-1189 Integraal verslag: 4 december 2025.
```

### various-fiscal-provisions-act-2024-05-12 p-63cfa357cc38ec4a633e9a60 (context by lk-021bdd9d-86ad-4c09-98bd-d284b15f484f, lk-84486baa-81aa-489d-ac00-1d108aa03a32)

```text
Art. 13. In artikel 201 van hetzelfde Wetboek, vervangen bij de wet van 28 juli 1992 en laatstelijk gewijzigd bij de programmawet van 26 december 2022, worden de volgende wijzigingen aangebracht:
1° de inleidende zin van paragraaf 1, eerste lid, wordt vervangen als volgt:
" § 1. De in artikel 69, eerste lid, 1°, bedoelde basisaftrek van de investeringsaftrek bedraagt:";
2° paragraaf 1, eerste lid, 1°, wordt vervangen als volgt:
"1° voor vaste activa verkregen of tot stand gebracht door een vennootschap die als kleine vennootschap wordt aangemerkt voor het aanslagjaar dat verbonden is aan het belastbare tijdperk waarin die investeringen worden verricht, 10 pct. van de aanschaffings- of beleggingswaarde van de nieuwe materiële of immateriële vaste activa voor zover deze vaste activa rechtstreeks verband houden met de bestaande of geplande economische werkzaamheid die door de vennootschap werkelijk wordt uitgeoefend. Evenwel wordt dit basispercentage verhoogd met 10 percentpunten als het digitale vaste activa betreft;";
3° in paragraaf 1, derde lid, worden de woorden "en met betrekking tot de van 1 januari 2019 tot 31 december 2021 verkregen of tot stand gebrachte vaste activa, in de twee volgende belastbare tijdperken" opgeheven;
4° in paragraaf 1, worden het vierde, vijfde en zesde lid opgeheven;
5° in paragraaf 1, zevende lid, dat het vierde lid wordt, worden de woorden "artikelen 69, § 1, eerste lid, 2°, a) en b) en 70, eerste lid, 1°, " vervangen door de woorden "artikelen 69, eerste lid, 2° en 3°, en 70,";
6° paragraaf 2 wordt vervangen als volgt:
" § 2. Het percentage van de verhoogde thematische aftrek bedoeld in artikel 69, eerste lid, 2°, bedraagt 30 pct. voor vennootschappen die niet als kleine vennootschappen worden aangemerkt voor het aanslagjaar dat verbonden is aan het belastbare tijdperk waarin die investeringen worden verricht."
```

### various-fiscal-provisions-act-2024-05-12 p-13beed4942e931556e450e3c (context by lk-84486baa-81aa-489d-ac00-1d108aa03a32)

```text
Art. 4. Artikel 69 van hetzelfde Wetboek, vervangen bij de wet van 28 juli 1992 en laatstelijk gewijzigd bij de wet van 25 november 2021, wordt vervangen als volgt:
"Art. 69. De investeringsaftrek komt in mindering van de winst of de baten van het belastbare tijdperk waarin de vaste activa zijn verkregen of tot stand gebracht en kent volgende aftrekcategorieën:
1° de basisaftrek van 10 pct.;
2° de verhoogde thematische aftrek van 40 pct.;
3° de technologie-aftrek van 13,5 pct.
De belastingplichtige kan voor éénzelfde vast actief slechts één aftrekcategorie kiezen.
De in het eerste lid, 1°, bedoelde basisaftrek wordt verhoogd met 10 percentpunten indien het digitale vaste activa betreft."
```

### various-fiscal-provisions-act-2024-05-12 p-195f694d210cc512c4eabe1f (cited by lk-84486baa-81aa-489d-ac00-1d108aa03a32)

```text
Art. 5. In titel II, hoofdstuk II, afdeling IV, onderafdeling III, onderdeel B, 2°, van hetzelfde Wetboek, wordt een artikel 69/1 ingevoegd, luidende:
"Art. 69/1. § 1. De verhoogde thematische aftrek bedoeld in artikel 69, eerste lid, 2°, kent volgende thema's waarbinnen de investeringen moeten gebeuren:
1° investering in efficiënt energieverbruik en hernieuwbare energie;
2° investering in koolstofemissievrij vervoer;
3° milieuvriendelijke investering;
4° ondersteunende digitale investering.
De verhoogde thematische aftrek kan niet worden toegepast door ondernemingen in moeilijkheden of door een onderneming waarvoor een bevel tot terugvordering uitstaat ingevolge een besluit van de Commissie die een door België verleende steun onrechtmatig en onverenigbaar met de interne markt heeft verklaard.
De verhoogde thematische aftrek kan bovendien enkel worden toegepast op vaste activa waarvoor geen gewestelijke steun wordt aangevraagd, behalve in de gevallen die door de Koning worden bepaald.
§ 2. De aftrek voor investeringen in efficiënt energieverbruik en hernieuwbare energie bedoeld in paragraaf 1, eerste lid, 1°, betreffen aanschaffingen van vaste activa voor de productie van hernieuwbare energie en het efficiënt verbruik van energie.
De Koning bepaalt, wijzigt of vervangt in een besluit vastgelegd na overleg in de Ministerraad, op basis van het energiebeleid en de budgettaire impact, de lijst van de in het eerste lid bedoelde vaste activa, na voorafgaandelijk advies van de Overleggroep Staat-Gewesten voor de energie ingericht door het samenwerkingsakkoord van 18 december 1991 tussen de Staat, het Waals gewest, het Vlaams gewest en het Brussels gewest betreffende de coördinatie van de activiteiten verbonden aan Energie. Deze lijst wordt de "energie-investeringslijst" genoemd.
Het in het tweede lid bedoelde advies wordt verwacht binnen de drie maanden na de vraag van de minister van Financiën tot advies.
Indien de in het tweede lid bedoelde overleggroep geen advies overmaakt binnen de drie maanden, wordt door de minister van Financiën een adviesvraag gesteld aan de verschillende ministers van Energie in België afzonderlijk, met een antwoordtermijn van één maand.
Indien in het vierde lid bedoelde geval, één of meerdere van de bevoegde ministers van Energie geen antwoord op de adviesvraag geven binnen de termijn van een maand, kan zonder hun advies overgegaan worden tot de overlegging van het ontwerp van besluit houdende de opmaak, wijziging of vervanging van de energie-investeringslijst.
De energie-investeringslijst, een wijziging of een latere toevoeging eraan is drie jaar geldig.
Bij gebrek aan een tijdige aanneming van een nieuwe lijst zal de Koning de geldigheidstermijn van de energie-investeringslijst éénmalig met een termijn van twee jaar verlengen.
§ 3. De aftrek voor investeringen in koolstofemissievrij vervoer bedoeld in paragraaf 1, eerste lid, 2°, betreffen aanschaffingen van vaste activa voor vervoersmiddelen die geen CO2 uitstoten.
De Koning bepaalt, wijzigt of vervangt in een besluit vastgelegd na overleg in de Ministerraad, op basis van het transportbeleid en de budgettaire impact, de lijst van de in het eerste lid bedoelde vaste activa, na voorafgaandelijk advies gevraagd aan de minister bevoegd voor Mobiliteit. Deze lijst wordt de "vervoer-investeringslijst" genoemd.
Het in het tweede lid bedoelde advies wordt verwacht binnen de drie maanden na de vraag van de minister van Financiën tot advies.
Indien de minister bevoegd voor Mobiliteit geen antwoord op de adviesvraag geeft binnen de drie maanden, kan, in afwijking van het tweede lid, zonder voorafgaandelijk advies overgegaan worden tot de overlegging van het ontwerp van besluit houdende de opmaak, wijziging of vervanging van de vervoer-investeringslijst.
De vervoer-investeringslijst, een wijziging of een latere toevoeging eraan is drie jaar geldig.
```

### various-fiscal-provisions-act-2024-05-12 p-fd4c1ff28a7aaa8db8471ea1 (cited by lk-84486baa-81aa-489d-ac00-1d108aa03a32)

```text
Bij gebrek aan een tijdige aanneming van een nieuwe lijst zal de Koning de geldigheidstermijn van de vervoer-investeringslijst éénmalig met een termijn van twee jaar verlengen.
§ 4. De aftrek voor milieuvriendelijke investeringen bedoeld in paragraaf 1, eerste lid, 3°, betreft aanschaffingen van vaste activa die een gunstige milieu-impact hebben buiten de in de paragrafen 2 en 3 bedoelde specifieke gevallen.
De Koning bepaalt, wijzigt of vervangt in een besluit vastgelegd na overleg in de Ministerraad, op basis van het milieubeleid en de budgettaire impact, de lijst van de in het eerste lid bedoelde vaste activa, na voorafgaandelijk advies van de bij samenwerkingsakkoord opgerichte thematische overleggroepen binnen de bevoegdheden Leefmilieu en Omgeving, of van de Interministeriële conferentie leefmilieu opgericht overeenkomstig artikel 31bis van de gewone wet van 9 augustus 1980 tot hervorming der instellingen. Deze lijst wordt de "milieu-investeringslijst" genoemd.
Het in het tweede lid bedoelde advies wordt verwacht binnen de drie maanden na de vraag van de minister van Financiën tot advies.
Indien de in het tweede lid bedoelde overleggroepen geen advies overmaken binnen de drie maanden, wordt opnieuw een adviesvraag gesteld aan de verschillende ministers bevoegd voor Leefmilieu afzonderlijk, met een antwoordtermijn van één maand.
Indien, in het vierde lid bedoelde geval, één of meerdere van de bevoegde ministers geen antwoord op de adviesvraag geven binnen de termijn van een maand, kan zonder hun advies overgegaan worden tot de overlegging van het ontwerp van besluit houdende de opmaak, wijziging of vervanging van de milieu-investeringslijst.
De milieu-investeringslijst, een wijziging of een latere toevoeging eraan is drie jaar geldig.
Bij gebrek aan een tijdige aanneming van een nieuwe lijst zal de Koning de geldigheidstermijn van de milieu-investeringslijst éénmalig met een termijn van twee jaar verlengen.
§ 5. De investeringsaftrek voor ondersteunende digitale investeringen bedoeld in paragraaf 1, eerste lid, 4°, betreft aanschaffingen van digitale vaste activa ter ondersteuning van de in paragraaf 1, eerste lid, 1° tot 3° bedoelde investeringen.
De Koning bepaalt, wijzigt of vervangt, in een besluit vastgelegd na overleg in de Ministerraad, op basis van de budgettaire impact, de lijst van de in het eerste lid bedoelde vaste activa, na voorafgaandelijk advies van de minister bevoegd voor Digitalisering. Deze lijst wordt de "investeringslijst voor digitale ondersteuning" genoemd.
Het in het tweede lid bedoelde advies wordt verwacht binnen de drie maanden na de vraag van de minister van Financiën tot advies.
Indien de minister bevoegd voor Digitalisering geen antwoord op de adviesvraag geeft binnen de drie maanden, kan, in afwijking van het tweede lid, zonder voorafgaandelijk advies overgegaan worden tot de overlegging van het ontwerp van besluit houdende de opmaak, wijziging of vervanging van de investeringslijst voor digitale ondersteuning.
De investeringslijst voor digitale ondersteuning, een wijziging of een latere toevoeging eraan is drie jaar geldig.
Bij gebrek aan een tijdige aanneming van een nieuwe lijst zal de Koning de geldigheidstermijn van de investeringslijst voor digitale ondersteuning éénmalig met een termijn van twee jaar verlengen."
```

### various-fiscal-provisions-act-2024-05-12 p-80dfc4e7429931ce2672dc1a (context by lk-84486baa-81aa-489d-ac00-1d108aa03a32)

```text
Art. 6. In titel II, hoofdstuk II, afdeling IV, onderafdeling III, onderdeel B, 2°, van hetzelfde Wetboek, wordt een artikel 69/2 ingevoegd, luidende:
"Art. 69/2. De technologieaftrek bedoeld in artikel 69, eerste lid, 3°, wordt toegekend voor:
1° octrooien;
2° vaste activa die worden gebruikt ter bevordering van het onderzoek en de ontwikkeling van nieuwe producten en toekomstgerichte technologieën die geen effect hebben op het leefmilieu of die beogen het negatieve effect op het leefmilieu van bestaande producten en technologieën zoveel mogelijk te beperken."
```

### various-fiscal-provisions-act-2024-05-12 p-e9de9bc0fd3c9e764f8854db (cited by lk-84486baa-81aa-489d-ac00-1d108aa03a32)

```text
Art. 7. In titel II, hoofdstuk II, afdeling IV, onderafdeling III, onderdeel B, 2°, van hetzelfde Wetboek, wordt een artikel 69/3 ingevoegd, luidende:
"Art. 69/3. § 1. Om te kunnen genieten van de in artikel 69/1, § 1, bedoelde investeringsaftrek moet de belastingplichtige een attest bij de aangifte voegen van het door dit artikel aangewezen gewest of de door dit artikel aangewezen federale minister.
§ 2. De overheid die instaat voor de attestering van het vast actief opgenomen in de energie-investeringslijst bedoeld in artikel 69/1, § 2, en de milieu-investeringslijst bedoeld in artikel 69/1, § 4, is deze die door de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen als bevoegd wordt aangewezen.
Voor vaste activa opgenomen op de lijsten bedoeld in artikel 69/1 in de zeegebieden onder Belgische rechtsbevoegdheid, staat de federale overheid in.
Voor vaste activa opgenomen in de vervoer-investeringslijst bedoeld in artikel 69/1, § 3, staat de federale overheid in.
Voor vaste activa opgenomen in de investeringslijst voor digitale ondersteuning bedoeld in artikel 69/1, § 5, staat de federale overheid in.
§ 3. De minister die instaat voor de attestering van de investeringen die door paragraaf 2 toegewezen is aan de federale overheid is:
- voor de investeringen op de energie-investeringslijst: de minister van Energie;
- voor de investeringen op de vervoer-investeringslijst: de minister van Mobiliteit;
- voor de investeringen op de milieu-investeringslijst: de minister van Leefmilieu;
- voor de investeringen op de investeringslijst voor digitale ondersteuning: de minister van Digitalisering.
De materieel bevoegde minister of instantie voor investeringen die door de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen toegewezen zijn aan de gewesten, wordt bepaald in een samenwerkingsakkoord.
De in artikel 69/1 bedoelde investeringsaftrek wordt niet verleend indien de investering onredelijke schade voor het leefmilieu met zich meebrengt of als er geen conformiteit is met een investering op de respectievelijke lijst.
§ 4. Er wordt een attest uitgereikt door de bevoegde overheid waarin wordt gemotiveerd waarom aan de specificaties vermeld in de lijsten bedoeld in artikel 69/1 is voldaan. Bij gebrek aan een motivering waaruit blijkt dat de investering aan deze specificaties werd getoetst, is het attest niet tegenstelbaar aan de administratie, tenzij de belastingplichtige alsnog aantoont dat aan de specificaties is voldaan.
Onverminderd de gebruikelijke rechtsmiddelen, heeft de verwerping van de attestering de weigering van de investeringsaftrek tot gevolg.
§ 5. De conformiteit van het vast actief met de lijsten bedoeld in artikel 69/1 wordt beoordeeld op basis van de lijst die van kracht is op het moment van de indiening van de aanvraag van de attestering."
```

### various-fiscal-provisions-act-2024-05-12 p-6d0a7b7df4409dd9d8e021d3 (context by lk-84486baa-81aa-489d-ac00-1d108aa03a32)

```text
Art. 8. In artikel 70 van hetzelfde Wetboek, vervangen bij de wet van 25 december 2017, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "die worden gebruikt ter bevordering van het onderzoek en de ontwikkeling van nieuwe producten en toekomstgerichte technologieën die geen effect op het leefmilieu hebben of die het negatieve effect op het leefmilieu zoveel mogelijk proberen te beperken" vervangen door de woorden "bedoeld in artikel 69/2, 2°, ";
2° in het tweede lid worden de woorden "op het in artikel 69, § 1, eerste lid, 2°, bedoelde basispercentage verhoogd met 17 percentpunten" vervangen door de woorden "op 20,5 pct.";
3° het derde lid wordt opgeheven.
```

### act-2025-12-18-various-tax p-ca98e79192a2fc61350d8360 (context by lk-84486baa-81aa-489d-ac00-1d108aa03a32)

```text
Artikel 23, 5°, treedt in werking op 1 januari 2030.
Afdeling 5. - Investeringsaftrek
```

### act-2025-12-18-various-tax p-544b34955ca80de6070dfbd2 (cited by lk-84486baa-81aa-489d-ac00-1d108aa03a32)

```text
Art. 30. In artikel 69/1, § 1, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 12 mei 2024, wordt het derde lid opgeheven.
```

### act-2025-12-18-various-tax p-bddd69355bb8ff1ec4a53771 (context by lk-84486baa-81aa-489d-ac00-1d108aa03a32)

```text
Art. 31. In artikel 72 van hetzelfde Wetboek, gewijzigd bij het koninklijk besluit van 20 juli 2000, zelf gewijzigd bij het koninklijk besluit van 13 juli 2001, wordt het tweede lid opgeheven.
```

### act-2025-12-18-various-tax p-f33bd478095efa17cae6c7f7 (context by lk-84486baa-81aa-489d-ac00-1d108aa03a32)

```text
Art. 32. In artikel 201 van hetzelfde Wetboek, vervangen bij de wet van 28 juli 1992 en laatstelijk gewijzigd bij de wet van 12 mei 2024, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, eerste lid, inleidende zin, worden de woorden "artikel 69, eerste lid, 1° " vervangen door de woorden "artikel 69, eerste lid, 1°, en derde lid";
2° in paragraaf 1, eerste lid, 1°, worden de woorden "Evenwel wordt dit basispercentage verhoogd met 10 percentpunten als het digitale vaste activa betreft" opgeheven;
3° in paragraaf 1, eerste lid, wordt een bepaling onder 1° /1 ingevoegd, luidende:
"1/1° voor digitale vaste activa verkregen of tot stand gebracht door een vennootschap die als kleine vennootschap wordt aangemerkt voor het aanslagjaar dat verbonden is aan het belastbare tijdperk waarin die investeringen worden verricht, het basispercentage, zoals bedoeld in de bepaling onder 1°, verhoogd met 10 percentpunten;";
4° in paragraaf 1, eerste lid, 2°, worden de woorden "in de bepaling onder 1° " vervangen door de woorden "in de bepalingen onder 1° en 1° /1";
5° in paragraaf 1 wordt het derde lid opgeheven;
6° in paragraaf 1, in het vroegere vierde lid, dat het derde lid wordt, worden de woorden "artikelen 69, eerste lid, 2° en 3°, en 70" vervangen door de woorden "artikelen 69, eerste lid, 3°, en 70" en worden de woorden "en voor die belastingplichtige, worden de in artikel 72, tweede lid, bedoelde bedragen van 620.000 euro en 2.480.000 euro respectievelijk op 310.000 euro en 1.240.000 euro bepaald. Deze bedragen worden jaarlijks aan het indexcijfer van de consumptieprijzen van het Rijk aangepast. Die aanpassing gebeurt met behulp van de in artikel 178, § 3, eerste lid, 2°, bepaalde coëfficiënt" opgeheven;
7° paragraaf 2 wordt opgeheven;
8° in paragraaf 1, eerste lid, inleidende zin, worden de woorden " § 1. De in artikel 69" vervangen door de woorden "De in artikel 69".
```

### act-2025-12-18-various-tax p-626f54d8ec1376615154d5eb (cited by lk-84486baa-81aa-489d-ac00-1d108aa03a32)

```text
Art. 33. De artikelen 30, 31 en 32, 1° tot 6°, zijn van toepassing op activa verkregen of tot stand gebracht vanaf 1 januari 2025.
```

### act-2025-12-18-various-tax p-d066038afa56a7850ea5b762 (context by lk-84486baa-81aa-489d-ac00-1d108aa03a32)

```text
Artikel 32, 7° en 8°, treedt in werking vanaf aanslagjaar 2027.
Afdeling 6. - Onderhoudsuitkeringen
```

### various-fiscal-provisions-act-2024-05-12 p-924741af4a76964f41180d40 (context by lk-c6551a35-e746-449d-97b1-056aa1a05aed)

```text
Art. 81. In artikel 177 van het Wetboek diverse rechten en taksen wordt de bepaling onder 3°, vervangen bij de wet van 27 december 2005, vervangen als volgt:
"3° door de verzekeringnemers of, indien de verzekeringnemer een rechtspersoon is, de Belgische inrichting waarop het contract betrekking heeft in de in artikel 1792, § 2, bedoelde gevallen."
```

### various-fiscal-provisions-act-2024-05-12 p-7bc26b44e3ad9c5eec0a0592 (cited by lk-c6551a35-e746-449d-97b1-056aa1a05aed)

```text
Art. 82. Artikel 1792 van hetzelfde Wetboek, gewijzigd bij de wetten van 11 juli 1960, 27 december 2005 en 28 december 2023, wordt vervangen als volgt:
"Art. 1792. § 1. De artikelen 1791 en 180 zijn van toepassing op de aansprakelijke vertegenwoordiger bedoeld in artikel 178, eerste en tweede lid.
De verzekeringsonderneming en zijn aansprakelijke vertegenwoordiger zijn hoofdelijk aansprakelijk voor de betaling van elke verschuldigde som met betrekking tot de belastbare verzekeringsverrichtingen.
§ 2. Bij gebrek aan aansprakelijke vertegenwoordiger of in geval van afwezigheid van betaling van de taks, is de verzekeringnemer of, indien de verzekeringnemer een rechtspersoon is, de Belgische inrichting op wie het contract van toepassing is, gehouden tot het betalen van de taks binnen een termijn van drie maanden te rekenen vanaf de vastgestelde vervaldatum voor elke premie.
De aangifte wordt ingediend uiterlijk de laatste werkdag voorafgaand aan de uiterste betaaldatum. De aangifte vermeldt voor de belastingschuldige en, in voorkomend geval, zijn lasthebber, de naam, het adres, het ondernemingsnummer in geval van rechtspersonen, het rijksregisternummer in geval van natuurlijke personen, alsook met name de periode waarop de aangifte betrekking heeft, de belastbare basis, de vrijstellingen, de verrekeningen en het verschuldigd saldo.
De nadere regels, de vorm en de inhoud van de aangifte worden door de Koning vastgesteld.
Indien de aangifte niet binnen de bepaalde termijn wordt ingediend, wordt een boete verbeurd van 12,50 euro per week vertraging. Iedere begonnen week wordt voor een gehele week aangerekend."
HOOFDSTUK 2. - Modernisering van de aangifte-, controle-, verreken- en teruggaveformulieren en -procedures voor de taksen opgenomen in het Wetboek diverse rechten en taksen
```

### various-fiscal-provisions-act-2024-05-12 p-f638a208a56c21ea2f6d2fd2 (context by lk-c6551a35-e746-449d-97b1-056aa1a05aed)

```text
Art. 83. In artikel 125 van hetzelfde Wetboek, vervangen bij de wet van 25 december 2016 en gewijzigd bij de wet van 20 november 2022, worden de volgende wijzigingen aangebracht:
a) paragraaf 1 wordt vervangen als volgt:
" § 1. De belastingschuldige dient alvorens de taks te betalen bij de bevoegde dienst een aangifte in met vermelding voor de belastingschuldige en, in voorkomend geval, zijn aansprakelijke vertegenwoordiger of hun lasthebber, van de naam, het adres, het ondernemingsnummer in geval van rechtspersonen of het rijksregisternummer in geval van natuurlijke personen, alsook met name de periode waarop de aangifte betrekking heeft, de belastbare basis, de vrijstellingen, de verrekeningen en het verschuldigd saldo.
De Koning bepaalt de nadere regels, de vorm en de inhoud van de aangifte.
De aangifte wordt uiterlijk de laatste werkdag ingediend:
1° van de tweede maand die volgt op die waarin de verrichting werd aangegaan of uitgevoerd, wanneer de ordergever de belastingschuldige is;
2° van de maand die volgt op die waarin de verrichting werd aangegaan of uitgevoerd, in de andere gevallen.
De taks is betaalbaar uiterlijk op de dag waarop de indieningstermijn van de aangifte verstrijkt.";
b) in paragraaf 2, eerste lid wordt het woord "opgave" vervangen door het woord "aangifte";
c) in paragraaf 2 wordt het tweede lid vervangen als volgt:
"Iedere onjuistheid of onvolledigheid in de aangifte bedoeld in paragraaf 1 met betrekking tot de belastbare verrichtingen wordt gestraft met een boete gelijk aan vijf maal de ontdoken taks zonder dat ze minder dan 250 euro kan bedragen.";
d) in paragraaf 2, wordt tussen het tweede en derde lid een lid ingevoegd luidende:
"Iedere onjuistheid of onvolledigheid in de in paragraaf 1 bedoelde aangifte met betrekking tot de vrijgestelde verrichtingen wordt bestraft met een niet-proportionele fiscale boete van 80 euro tot 500 euro per inbreuk. Het bedrag van deze boete wordt bepaald volgens de aard en de ernst van de inbreuk volgens een schaal waarvan de trappen door de Koning worden vastgesteld.";
e) paragraaf 3 wordt opgeheven.
```

### vat-act-2026-02-10 p-5424daf1f0344eb3783a22be (cited by lk-0bd52087-75a0-4a4d-ae07-ce93a3ee209f, lk-6cdf2ad2-a1eb-4587-8bd7-ea9f9c9930dd, lk-dab51813-7748-4a65-8d75-0f5f42be934a)

```text
Art. 11. In artikel 53, § 1ter, van het Wetboek van de belasting over de toegevoegde waarde, ingevoegd bij de wet van 12 maart 2023, worden de volgende wijzigingen aangebracht:
1° de inleidende zin van het vierde lid wordt vervangen als volgt:
"Het in het eerste lid bedoelde voorstel van vervangende aangifte wordt aan de in het eerste lid bedoelde belastingplichtige ter kennis gebracht bij gewone brief, en heeft uitwerking op de derde werkdag die volgt op die waarop de brief aan de aanbieder van de universele postdienst overhandigd werd, tenzij de geadresseerde het tegendeel bewijst. Het bevat de volgende vermeldingen:";
2° het zesde lid wordt vervangen als volgt:
"Wanneer de in het eerste lid bedoelde belastingplichtige de in het vijfde lid bedoelde aangifte niet heeft ingediend binnen de erin vermelde termijn, wordt de vervangende aangifte definitief en worden die aangifte en het verschuldigde bedrag aan belasting zoals vastgesteld in het in het eerste lid bedoelde voorstel van vervangende aangifte, aan de in het eerste lid bedoelde belastingplichtige ter kennis gebracht bij gewone brief die de in het vierde lid bedoelde vermeldingen omvat. Die kennisgeving heeft uitwerking op de derde werkdag die volgt op die waarop de brief aan de aanbieder van de universele postdienst overhandigd werd, tenzij de geadresseerde het tegendeel bewijst.".
```

### vat-act-2026-02-10 p-cad6861e02310a49256f9c3e (cited by lk-0bd52087-75a0-4a4d-ae07-ce93a3ee209f, lk-6cdf2ad2-a1eb-4587-8bd7-ea9f9c9930dd)

```text
Art. 12. In artikel 76 van hetzelfde Wetboek, vervangen bij de wet van 28 december 1992 en laatstelijk gewijzigd bij de wet van 22 december 2023, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt vervangen als volgt:
" § 1. Onverminderd de toepassing van artikel 334 van de programmawet van 27 december 2004, wordt, wanneer het bedrag van de belasting dat overeenkomstig de artikelen 45 tot en met 48 voor aftrek in aanmerking komt tijdens het aangiftetijdvak van de in artikel 53, § 1, eerste lid, 2°, bedoelde aangifte in dat tijdvak meer bedraagt dan het bedrag aan belastingen dat verschuldigd is door de overeenkomstig artikel 50 voor btw-doeleinden geïdentificeerde belastingplichtige die tot indiening van die aangifte gehouden is, het overschot op uitdrukkelijk verzoek van de belastingplichtige of van zijn in artikel 55, §§ 1 of 2, bedoelde aansprakelijke vertegenwoordiger teruggegeven, onder de door de Koning bepaalde voorwaarden en nadere regels, uiterlijk op het einde van de derde maand volgend op het aangiftetijdvak van de in artikel 53, § 1, eerste lid, 2°, bedoelde aangifte.
De Koning bepaalt de gevallen waarin de in het eerste lid bedoelde termijn van drie maanden kan worden verminderd, alsook de termijn waarbinnen het overschot wordt teruggegeven.
Het in het eerste lid bedoelde overschot wordt evenwel slechts teruggegeven wanneer alle in artikel 53, § 1, eerste lid, 2°, bedoelde aangiften met betrekking tot de laatste zes maanden die voorafgaan aan het aangiftetijdvak van de aangifte die aanleiding heeft gegeven tot het overschot, alsmede die laatste aangifte, zijn ingediend binnen de termijn en volgens de nadere regels, opgelegd in uitvoering van die bepaling.
Indien het een belastingplichtige betreft die wordt vertegenwoordigd door een overeenkomstig artikel 55, § 3, tweede lid, vooraf erkende persoon, wordt het in het eerste lid bedoelde verzoek ingediend door die vooraf erkende persoon.
Wanneer het in het eerste lid bedoelde overschot niet wordt teruggevraagd of wanneer geheel of gedeeltelijk niet aan de voorwaarden voor teruggaaf is voldaan, wordt dat overschot naar de in artikel 83bis bedoelde Provisierekening btw van de belastingplichtige overgeschreven, voor zover dat overschot niet voorafgaandelijk wordt aangewend ter aanzuivering van een belastingschuld van die belastingplichtige, die in hoofde van de administratie een zekere, opeisbare en vaststaande schuldvordering vormt, of niet het voorwerp uitmaakt van een in het zesde lid bedoelde inhouding.
Het in het eerste lid bedoelde overschot, zonder onderscheid al naargelang de belastingplichtige al dan niet geopteerd heeft voor de teruggaaf, wordt ingehouden:
1° tot beloop van een aan te zuiveren belastingschuld van die belastingplichtige in het voordeel van de administratie, indien die belastingschuld geen schuldvordering vormt die geheel of gedeeltelijk zeker, opeisbaar en vaststaand is;
2° wanneer er ernstige vermoedens of bewijzen bestaan dat één of meerdere aangiften bedoeld in artikel 53, § 1, eerste lid, 2°, voor daaraan voorafgaande aangiftetijdvakken gegevens bevatten die onjuist zijn en een belastingschuld in het vooruitzicht stellen zonder dat een daadwerkelijke bepaling ervan vóór het tijdstip van de ordonnancering ervan of de verrichting gelijkgesteld met een betaling kan gebeuren, om de administratie belast met de belasting over de toegevoegde waarde toe te laten de waarachtigheid van die gegevens na te gaan;
3° wanneer de belastingplichtige niet binnen de in artikel 62, tweede lid, 2°, bedoelde termijn de door de ambtenaren van de administratie belast met de belasting over de toegevoegde waarde gevraagde inlichtingen heeft verstrekt die toelaten om de waarachtigheid van dat overschot te verantwoorden.
Voor de toepassing van de in het zesde lid bedoelde inhouding, wordt, behoudens tegenbewijs, de door artikel 1413 van het Gerechtelijk Wetboek opgelegde voorwaarde geacht vervuld te zijn.
De in het zesde lid bedoelde inhouding geldt als bewarend beslag onder derden in de zin van artikel 1445 van het Gerechtelijk Wetboek. De Koning bepaalt de nadere regels voor de toepassing van deze inhouding.";
2° in paragraaf 2 wordt het derde lid vervangen als volgt:
"Het voor teruggaaf vatbaar overschot wordt ingehouden:
1° tot beloop van een aan te zuiveren belastingschuld van die persoon in het voordeel van de administratie, indien die belastingschuld geen schuldvordering vormt die geheel of gedeeltelijk zeker, opeisbaar en vaststaand is;
2° wanneer er ernstige vermoedens of bewijzen bestaan dat één of meerdere aangiften bedoeld in artikel 53ter, 1°, voor daaraan voorafgaande aangiftetijdvakken gegevens bevatten die onjuist zijn en een belastingschuld in het vooruitzicht stellen zonder dat een daadwerkelijke bepaling ervan vóór het tijdstip van de ordonnancering ervan of de verrichting gelijkgesteld met een betaling kan gebeuren, om de administratie belast met de belasting over de toegevoegde waarde toe te laten de waarachtigheid van die gegevens na te gaan;
3° wanneer de persoon niet binnen de in artikel 62, tweede lid, 2°, bedoelde termijn de door de ambtenaren van de administratie belast met de belasting over de toegevoegde waarde gevraagde inlichtingen heeft verstrekt die toelaten om de waarachtigheid van dat overschot te verantwoorden.".
```

### vat-act-2026-02-10 p-4a9b6c16c720085d11b7d486 (context by lk-0bd52087-75a0-4a4d-ae07-ce93a3ee209f)

```text
Art. 13. In artikel 83bis, eerste lid, 1°, van hetzelfde Wetboek, ingevoegd bij de wet van 12 maart 2023, worden de woorden "een in artikel 76, § 1, zesde lid, bedoelde inhouding" vervangen door de woorden "een in artikel 76, § 1, vijfde of zesde lid, bedoelde aanwending of inhouding".
```

### vat-act-2026-02-10 p-f65a4ea652866942ff4fd61a (cited by lk-0bd52087-75a0-4a4d-ae07-ce93a3ee209f, lk-b8197c50-63e2-4699-9875-4d3fb60f6e37)

```text
Art. 14. In artikel 91 van hetzelfde Wetboek, vervangen bij de wet van 20 november 2022 en gewijzigd bij de wet van 28 december 2023, worden de volgende wijzigingen aangebracht:
1° in paragraaf 4, wordt het vierde lid vervangen als volgt:
"Er is echter geen moratoriuminterest verschuldigd:
1° voor de periode vanaf het tijdstip dat de terug te geven belasting het voorwerp uitmaakt van een in artikel 76, § 1, zesde lid, 3°, of § 2, derde lid, 3°, bedoelde inhouding uiterlijk tot op het einde van de derde maand volgend op de maand waarin de belastingplichtige de in artikel 76, § 1, zesde lid, 3°, of § 2, derde lid, 3°, bedoelde gegevens heeft meegedeeld;
2° wanneer de administratie niet over de noodzakelijke gegevens beschikt om de terug te betalen sommen te vereffenen overeenkomstig het eerste lid, 1°, voor de periode vanaf het tijdstip waarop de sommen hadden moeten zijn uitbetaald indien de administratie over de voormelde gegevens had beschikt, tot het einde van de maand volgend op de maand waarin die noodzakelijke gegevens aan de administratie zijn meegedeeld.";
2° in paragraaf 5 wordt het vierde lid vervangen als volgt:
"Er is echter geen moratoriuminterest verschuldigd wanneer:
1° de teruggave voortvloeit uit de kwijtschelding of de vermindering van een geldboete, verleend bij wijze van genade;
2° de belasting waarvan de teruggaaf het voorwerp uitmaakt van de in het eerste lid bedoelde ingebrekestelling, het voorwerp uitmaakt van een in artikel 76, § 1, zesde lid, 3°, bedoelde inhouding, voor de periode vanaf de eerste dag van de maand volgend op deze ingebrekestelling uiterlijk tot op het einde van de derde maand volgend op de maand waarin de belastingplichtige de in artikel 76, § 1, zesde lid, 3°, bedoelde gegevens heeft meegedeeld;
3° de administratie niet over de noodzakelijke gegevens beschikt om de terug te betalen sommen te vereffenen overeenkomstig het eerste lid en deze gegevens door haar niet met redelijke inspanningen kunnen worden verkregen, voor de periode vanaf de eerste dag van de maand volgend op deze waarin de sommen hadden moeten zijn uitbetaald op grond van een ingebrekestelling van de administratie indien zij over de noodzakelijke gegevens had beschikt, tot het einde van de maand volgend op de maand waarin de noodzakelijke gegevens om de terug te betalen sommen te vereffenen aan de administratie zijn meegedeeld.".
HOOFDSTUK 5. - Bijzondere vrijstellingsregeling van belasting voor kleine ondernemingen
```

### vat-act-2026-02-10 p-a180a895b1261956e3574b5e (cited by lk-0bd52087-75a0-4a4d-ae07-ce93a3ee209f, lk-b8197c50-63e2-4699-9875-4d3fb60f6e37)

```text
Art. 15. Artikel 56bis van hetzelfde Wetboek, ingevoegd bij de wet van 15 mei 2014 en vervangen bij de wet van 21 maart 2024, wordt aangevuld met een paragraaf 4, luidende:
" § 4. De belastingplichtigen die de vrijstellingsregeling genieten, kunnen de belasting geheven van de goederen en diensten die ze gebruiken om hun handelingen te verrichten met vrijstelling van de belasting, niet in aftrek brengen.".
```

### vat-act-2026-02-10 p-73004f4e18877244839cbedf (context by lk-0bd52087-75a0-4a4d-ae07-ce93a3ee209f, lk-6cdf2ad2-a1eb-4587-8bd7-ea9f9c9930dd, lk-6dff05d7-c47b-43ad-b81c-e090b4e9b3b1, lk-b8197c50-63e2-4699-9875-4d3fb60f6e37, lk-dab51813-7748-4a65-8d75-0f5f42be934a)

```text
Art. 21. In de Nederlandse tekst van rubriek XXXVII, § 7, derde lid, van tabel A van de bijlage bij het koninklijk besluit nr. 20 van 20 juli 1970 tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en de diensten bij die tarieven, ingevoegd bij de wet van 27 december 2006 en vervangen bij de wet van 18 juli 2025, worden de woorden "wordt ten aanzien van elke individuele wooneenheid van het project slechts in aanmerking genomen in evenredigheid met aan het aantal wooneenheden van het project" vervangen door de woorden "wordt ten aanzien van elke individuele wooneenheid van het project slechts in aanmerking genomen in evenredigheid met het aantal wooneenheden van het project".
HOOFDSTUK 8. - Inwerkingtreding
```

### vat-act-2026-02-10 p-8bd2777ad890a4792ee54968 (cited by lk-0bd52087-75a0-4a4d-ae07-ce93a3ee209f, lk-6cdf2ad2-a1eb-4587-8bd7-ea9f9c9930dd, lk-6dff05d7-c47b-43ad-b81c-e090b4e9b3b1, lk-b8197c50-63e2-4699-9875-4d3fb60f6e37, lk-dab51813-7748-4a65-8d75-0f5f42be934a)

```text
Art. 22. De artikelen 3, 4, hoofdstukken 3 en 4, en artikel 16, 1°, treden in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
```

### vat-act-2026-02-10 p-1bec9bfa82f88c052b0a04fe (context by lk-0bd52087-75a0-4a4d-ae07-ce93a3ee209f, lk-6cdf2ad2-a1eb-4587-8bd7-ea9f9c9930dd, lk-6dff05d7-c47b-43ad-b81c-e090b4e9b3b1, lk-b8197c50-63e2-4699-9875-4d3fb60f6e37, lk-dab51813-7748-4a65-8d75-0f5f42be934a)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers ( www.dekamer.be ) Stukken : K56-1205 Integraal verslag: 5 februari 2026.
```

### vat-act-2026-02-10 p-d249ef38fefd9ee28450a294 (context by lk-0bd52087-75a0-4a4d-ae07-ce93a3ee209f, lk-6cdf2ad2-a1eb-4587-8bd7-ea9f9c9930dd, lk-6dff05d7-c47b-43ad-b81c-e090b4e9b3b1, lk-b8197c50-63e2-4699-9875-4d3fb60f6e37, lk-dab51813-7748-4a65-8d75-0f5f42be934a)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2026021004
Naar boven
Naar boven
```

### vat-act-2026-02-10 p-4b897e01956cfb4b2be81cb2 (cited by lk-0bd52087-75a0-4a4d-ae07-ce93a3ee209f, lk-6cdf2ad2-a1eb-4587-8bd7-ea9f9c9930dd, lk-6dff05d7-c47b-43ad-b81c-e090b4e9b3b1, lk-b8197c50-63e2-4699-9875-4d3fb60f6e37, lk-dab51813-7748-4a65-8d75-0f5f42be934a)

```text
Titel
2026001291
10 FEBRUARI 2026. - Wet houdende diverse bepalingen inzake belasting over de toegevoegde waarde
Bron: Financiën
Publicatie: 20 februari 2026
Nummer: 2026001291
bladzijde: 8927
Dossiernummer: 2026-02-10/04
Inwerkingtreding : 2 maart 2026
Deze tekst heeft de volgende teksten gewijzigd:
1969121005 2024001635 1970072012 1969070305
```

### vat-act-2026-02-10 p-90b4e65f5c88de141a3c65d9 (context by lk-0bd52087-75a0-4a4d-ae07-ce93a3ee209f, lk-6cdf2ad2-a1eb-4587-8bd7-ea9f9c9930dd, lk-6dff05d7-c47b-43ad-b81c-e090b4e9b3b1, lk-b8197c50-63e2-4699-9875-4d3fb60f6e37, lk-dab51813-7748-4a65-8d75-0f5f42be934a)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepalingen
```

### vat-act-2026-02-10 p-bd75ecab2b482174aef4a08a (cited by lk-6cdf2ad2-a1eb-4587-8bd7-ea9f9c9930dd, lk-dab51813-7748-4a65-8d75-0f5f42be934a)

```text
Art. 10. De Koning kan de artikelen 6 en 9 van het koninklijk besluit nr. 3 van 10 december 1969 met betrekking tot de aftrekregeling voor de toepassing van de belasting over de toegevoegde waarde, zoals vervangen of gewijzigd bij de artikelen 8 en 9, wijzigen, aanvullen, vervangen of opheffen.
HOOFDSTUK 4. - Nieuwe btw-ketting
```

### vat-act-2026-02-10 p-949ff5293894432b66514bd2 (context by lk-6dff05d7-c47b-43ad-b81c-e090b4e9b3b1)

```text
Art. 3. Artikel 1bis van het Wetboek van de belasting over de toegevoegde waarde, ingevoegd bij de wet van 16 oktober 2022 en laatstelijk gewijzigd bij de wet van 23 november 2023, wordt aangevuld met de bepaling onder 12°, luidende:
"12° Richtlijn 2014/55/EU: de Richtlijn 2014/55/EU van het Europees Parlement en de Raad van 16 april 2014 inzake elektronische facturering bij overheidsopdrachten.".
```

### vat-act-2026-02-10 p-d9d5b6332b4e8f674b6b1eaa (cited by lk-6dff05d7-c47b-43ad-b81c-e090b4e9b3b1)

```text
Art. 4. In artikel 53, § 2bis, van hetzelfde Wetboek, ingevoegd bij de wet van 6 februari 2024, worden de volgende wijzigingen aangebracht:
1° in het eerste lid, 1°, a), worden de woorden "of 3° " opgeheven;
2° in het tweede lid, worden de woorden "de Europese semantische en syntactische normen EN 16931-1 en CEN/TS 16931-2" vervangen door de woorden "de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU";
3° in het vijfde lid, worden de woorden "of 3° " opgeheven;
4° de paragraaf wordt aangevuld met een lid, luidende:
"De in het eerste lid bedoelde belastingplichtige is er niet toe gehouden een gestructureerde elektronische factuur uit te reiken of te laten uitreiken wanneer de bestemmeling van die in deze paragraaf bedoelde gestructureerde elektronische factuur om technische redenen niet in staat is om die factuur zelf of via een derde in zijn naam en voor zijn rekening te ontvangen. De in het eerste lid bedoelde belastingplichtige blijft in dat geval echter onderworpen aan de verplichting om een factuur uit te reiken overeenkomstig paragraaf 2.".
```

### vat-act-2026-02-10 p-ba4eeb05295827d8b3a1607b (context by lk-6dff05d7-c47b-43ad-b81c-e090b4e9b3b1)

```text
Art. 5. In artikel 53quater, § 1, tweede lid, ingevoegd bij de wet van 7 maart 2002 en vervangen bij de wet van 23 november 2023, wordt de bepaling onder 3° vervangen als volgt:
"3° de leveringen van goederen en de diensten die plaatsvinden in België maar die uitsluitend worden verricht voor een buiten België gevestigde inrichting van de in het eerste lid bedoelde belastingplichtigen, tenzij die belastingplichtigen in België zijn gevestigd;".
```

### vat-act-2026-02-10 p-92ff3abffed41989e68a496c (cited by lk-6dff05d7-c47b-43ad-b81c-e090b4e9b3b1, lk-dab51813-7748-4a65-8d75-0f5f42be934a)

```text
Art. 6. In artikel 6 van de wet van 6 februari 2024 tot wijziging van het Wetboek van de belasting over de toegevoegde waarde en het Wetboek van de inkomstenbelastingen 1992 wat de invoering van de verplichting tot elektronische facturering betreft, wordt het tweede lid opgeheven.
HOOFDSTUK 3. - Herziening van de in aftrek gebrachte btw met betrekking tot bedrijfsmiddelen en diensten die kenmerken hebben die vergelijkbaar zijn met de kenmerken die doorgaans aan bedrijfsmiddelen worden toegeschreven
```

### vat-act-2026-02-10 p-436e7592a2d5d4f68a68dcee (cited by lk-6dff05d7-c47b-43ad-b81c-e090b4e9b3b1, lk-dab51813-7748-4a65-8d75-0f5f42be934a)

```text
Art. 7. In artikel 48, § 2, van het Wetboek van de belasting over de toegevoegde waarde, vervangen bij de wet van 14 oktober 2018, worden het tweede en het derde lid vervangen als volgt:
"Voor de door de Koning bepaalde belasting geheven van onroerende bedrijfsmiddelen en diensten die kenmerken hebben die vergelijkbaar zijn met de kenmerken die doorgaans aan onroerende bedrijfsmiddelen worden toegeschreven, beloopt het herzieningstijdperk evenwel vijftien jaar en heeft de herziening elk jaar plaats tot beloop van een vijftiende van het bedrag van die belasting.
In afwijking van het eerste en het tweede lid, beloopt het herzieningstijdvak vijfentwintig jaar ten aanzien van de door de Koning bepaalde belasting geheven van gebouwen of gedeelten van gebouwen, desgevallend met inbegrip van het bijhorend terrein en van diensten die betrekking hebben op die gebouwen of gedeelten van gebouwen die kenmerken hebben die vergelijkbaar zijn met de kenmerken die doorgaans aan onroerende bedrijfsmiddelen worden toegeschreven, wanneer die gebouwen of gedeelten van gebouwen worden verhuurd onder de voorwaarden van artikel 44, § 3, 2°, d), en wordt de herziening elk jaar, al naargelang het geval, verricht tot beloop van een vijfde of een vijfentwintigste van het bedrag van die belasting.".
```

### vat-code-art-53 p-ebd5ebb2410ca74994b04280 (cited by lk-6dff05d7-c47b-43ad-b81c-e090b4e9b3b1, lk-56c2b033-175e-4bc8-89f4-5c291d49f29f, lk-76d5f678-00bd-4e93-8886-5ec0caf0b0f0)

```text
§ 3. In het kader van een btw-eenheid in de zin van artikel 4, § 2, is het lid dat goederen of diensten verschaft aan een ander lid ertoe gehouden een bijzonder stuk uit te reiken aan dat lid en een kopie daarvan op te stellen of ervoor te zorgen dat in zijn naam en voor zijn rekening, door het lid in zijn hoedanigheid van medecontractant of door een derde dergelijke stukken worden uitgereikt of opgesteld, als de in paragraaf 2 of 2bis bedoelde factuur niet werd uitgereikt.
De in paragraaf 2, tweede lid, bedoelde voorwaarden zijn van toepassing wanneer het in het eerste lid bedoelde stuk wordt uitgereikt door de medecontractant in naam en voor rekening van het lid dat de goederen levert of de diensten verricht.
De in paragraaf 2bis, tweede tot en met vierde lid, bedoelde voorwaarden zijn van toepassing op de in het eerste lid bedoelde facturen en bijzondere stukken wanneer een gestructureerde elektronische factuur had moeten worden uitgereikt overeenkomstig paragraaf 2bis, eerste lid, als de bestemmeling van de factuur geen lid was geweest van dezelfde btw-eenheid in de zin van artikel 4, § 2.
De Koning kan andere verplichtingen bepalen om de juiste heffing van de belasting te waarborgen en om de fraude te vermijden.
[Top]
Historiek van de wijzigingen
```

### vat-code-art-53 p-c9b411e2e9d0e3a98e4a8e2c (cited by lk-6dff05d7-c47b-43ad-b81c-e090b4e9b3b1, lk-56c2b033-175e-4bc8-89f4-5c291d49f29f, lk-76d5f678-00bd-4e93-8886-5ec0caf0b0f0)

```text
Art. 53, met ingang van 20.02.2026 (Art.4 en Art.11 ,W. 10.02.2026, B.S. 20.02.2026, Numac: 2026001291)
```

### vat-code-art-53 p-e4fca6f1cff90b5854bc330c (cited by lk-6dff05d7-c47b-43ad-b81c-e090b4e9b3b1, lk-56c2b033-175e-4bc8-89f4-5c291d49f29f, lk-76d5f678-00bd-4e93-8886-5ec0caf0b0f0)

```text
Art. 53, met ingang van 01.01.2026 [§ 2, eerste lid, inleidende zin wordt vervangen; § 2bis wordt ingevoegd en § 3 wordt vervangen (Art. 3, W 06.02.2024, B.S. 20.02.2024, pg. 24025, Numac: 2024001635) met ingang van 01.01.2026 (Art. 6, eerste lid, W 06.02.2024).
```

### vat-circular-2026-c-65 p-c62b5b71c46ce72f4b59d53e (cited by lk-6dff05d7-c47b-43ad-b81c-e090b4e9b3b1, lk-7e4cb249-958d-4de6-be58-09be5efd730f)

```text
Artikel 3, § 1, 1°, van het koninklijk besluit nr. 3 wordt gewijzigd zodat om zijn recht op aftrek te kunnen uitoefenen de belastingplichtige ten aanzien van de belasting geheven van de aan hem geleverde goederen en verleende diensten, in het bezit moet zijn van een factuur uitgereikt overeenkomstig de artikelen 53, § 2 of § 2bis en 53decies, § 2, van het Btw-Wetboek waarop de vermeldingen voorkomen bedoeld in artikel 5, § 1, van het koninklijk besluit nr. 1 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde.
```

### vat-circular-2026-c-65 p-bcd6b8695ca8039bd783595e (cited by lk-6dff05d7-c47b-43ad-b81c-e090b4e9b3b1, lk-7e4cb249-958d-4de6-be58-09be5efd730f, lk-f7aa8072-ce90-4fc5-92e1-1b6c54681068)

```text
Artikel 3, § 1, 7°, van datzelfde koninklijk besluit nr. 3 wordt gewijzigd zodat om zijn recht op aftrek te kunnen uitoefenen de belastingplichtige ten aanzien van de belasting geheven van de handelingen waarvoor hij, bij toepassing van artikel 51, § 2, eerste lid, 1°, 2°, 5° en 6° of § 4, of van artikel 55, § 6, van het Btw-Wetboek, ertoe gehouden is zelf de opeisbare belasting te voldoen, in het bezit moet zijn van een factuur uitgereikt overeenkomstig de artikelen 53, § 2 of § 2bis en 53decies, § 2, van het Btw-Wetboek en de verschuldigde belasting moet opnemen in de aangifte met betrekking tot het tijdvak waarin ze opeisbaar wordt. Volledigheidshalve wordt er op gewezen dat de belastingplichtige, bij gebreke van een dergelijke factuur, zijn recht op aftrek onder dezelfde voorwaarde kan uitoefenen op grond van het bedoelde stuk in artikel 9, § 1, van het koninklijk besluit nr. 1 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde of in artikel 5, § 2, van het koninklijk besluit nr. 31 met betrekking tot de toepassingsmodaliteiten van de belasting over de toegevoegde waarde ten aanzien van de handelingen verricht door niet in België gevestigde belastingplichtigen.
De aangebrachte wijziging maakt het aldus mogelijk voor de belastingplichtige klant om zijn recht op aftrek uit te oefenen wanneer hij beschikt over een gestructureerde elektronische factuur die door zijn leverancier werd uitgereikt, en vermijdt dus de beperking van die formele voorwaarde tot de aflevering van een factuur (op papier of in een andere elektronische vorm) op basis van artikel 53, § 2, van het Wetboek.
Er moet evenwel rekening worden gehouden met de situatie waarin, ondanks de principiële verplichting om een gestructureerde elektronische factuur uit te reiken en te ontvangen, de leverancier of dienstverrichter toch een factuur in een andere vorm heeft uitgereikt in het bijzonder omdat zijn medecontractant niet beschikt over de technische middelen om een dergelijke factuur te ontvangen. In dat geval kan de ontvanger zijn recht op aftrek uitoefenen op basis van de factuur die hem door zijn leverancier of dienstverrichter in een andere vorm (op papier of in een andere elektronische vorm) wordt uitgereikt.
Gelet op de rechtspraak van het Hof van Justitie van de Europese Unie en het beginsel 'substance over form', kan het niet-naleven door één van de partijen van de verplichting om gestructureerde elektronische facturen uit te reiken en te ontvangen inderdaad niet beletten dat de belastingplichtige die beschikt over een (in een andere vorm opgestelde) factuur die alle wettelijk verplichte vermeldingen bevat, zijn recht op aftrek uitoefent, ook al kan zo'n niet-naleving wel aanleiding geven tot bepaalde administratieve sancties.
In die context, en rekening houdend met het feit dat niet alle handelingen noodzakelijkerwijze het voorwerp moeten uitmaken van een gestructureerde elektronische factuur, moet de verwijzing naar het bezit van een factuur 'uitgereikt overeenkomstig de artikelen 53, § 2 (…) van het Wetboek' behouden blijven in artikel 3 van koninklijk besluit nr. 3.
3.2.2. Afrondingsregels
De artikelen 10 en 11 van dit besluit wijzigen de in het koninklijk besluit nr. 8 opgenomen afrondingsregels, in zoverre die betrekking hebben op de verschuldigde btw vermeld op de gestructureerde elektronische facturen die moeten worden uitgereikt op grond van artikel 53, § 2bis, van het Btw-Wetboek en die derhalve, op grond van artikel 13ter van het koninklijk besluit nr. 1, moeten voldoen aan de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU van het Europese Parlement en de Raad van 16 april 2014 inzake elektronische facturering bij overheidsopdrachten (al naargelang de omstandigheden al dan niet geconcretiseerd in het formaat Peppol BIS in de UBL-versie).
```

### vat-circular-2026-c-65 p-fc238f2657e4633dc80711e6 (cited by lk-6dff05d7-c47b-43ad-b81c-e090b4e9b3b1, lk-7e4cb249-958d-4de6-be58-09be5efd730f, lk-f7aa8072-ce90-4fc5-92e1-1b6c54681068)

```text
Artikel 1, eerste lid, van het koninklijk besluit nr. 8 bepaalt vooreerst hoe de afronding moet gebeuren, i.e. op hoeveel decimalen moet worden afgerond: wanneer het bedrag van de verschuldigde belasting een fractie van een euro met meer dan twee decimalen bevat, moet die fractie op de hogere of op de lagere cent worden afgerond, al naargelang de derde decimaal al dan niet vijf bereikt.
Vervolgens bepalen het tweede en het derde lid van artikel 1 van het koninklijk besluit nr. 8 op welk niveau die afronding moet of mag worden uitgevoerd.
```

### vat-code-art-53 p-052e48d15b0e5f08c85e3cfc (cited by lk-6dff05d7-c47b-43ad-b81c-e090b4e9b3b1, lk-56c2b033-175e-4bc8-89f4-5c291d49f29f)

```text
§ 2. De belastingplichtige die andere leveringen van goederen of diensten verricht dan die welke krachtens artikel 44 zijn vrijgesteld en andere dan die welke bedoeld zijn in artikel 135, lid 1, punten a) tot g) van Richtlijn 2006/112/EG, reikt een factuur uit aan zijn medecontractant of zorgt ervoor dat in zijn naam en voor zijn rekening, door zijn medecontractant of een derde een factuur wordt uitgereikt:
1° wanneer hij een levering van goederen of een dienst heeft verricht voor een belastingplichtige of een niet-belastingplichtige rechtspersoon;
2° wanneer hij een levering van goederen heeft verricht bedoeld in artikel 15, §§ 1, 2 of 2bis, voor elke niet-belastingplichtige natuurlijke persoon, behalve wanneer hij gebruikmaakt van de bijzondere regeling bedoeld in titel XII, hoofdstuk 6, afdeling 3, van de richtlijn 2006/112/EG;
3° wanneer hij een levering van goederen, zoals bedoeld in artikel 39bis, eerste lid, 2°, heeft verricht voor elke niet-belastingplichtige persoon;
4° wanneer de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handeling, bij toepassing van de artikelen 17, § 1, derde lid en § 4 en 22bis, § 1, derde lid, § 2, tweede lid en § 4, vooraleer een levering van een goed of een dienst bedoeld in 1° en 2°, wordt verricht.
De uitreiking van facturen door de medecontractant, in naam en voor rekening van de leverancier of de dienstverrichter, wordt toegestaan op voorwaarde dat er een voorafgaandelijk akkoord is tussen beide partijen en dat iedere factuur het voorwerp uitmaakt van een procedure van aanvaarding door de belastingplichtige die de levering van het goed of de dienst verricht.
Ieder document dat wijzigingen aanbrengt in en specifiek en ondubbelzinnig verwijst naar de oorspronkelijke factuur geldt als factuur.
Het gebruik van een elektronische factuur is toegestaan mits aanvaarding door de afnemer.
De Koning kan aan de belastingplichtigen de verplichting opleggen een factuur uit te reiken voor de leveringen van goederen of dienstverrichtingen, andere dan deze bedoeld in het eerste lid.
```

### vat-code-art-53 p-72f5aef3b5b710f5b8d1cbdc (cited by lk-6dff05d7-c47b-43ad-b81c-e090b4e9b3b1, lk-56c2b033-175e-4bc8-89f4-5c291d49f29f, lk-76d5f678-00bd-4e93-8886-5ec0caf0b0f0)

```text
§ 2bis. In afwijking van paragraaf 2, eerste en vierde lid, reikt de in België gevestigde belastingplichtige, met uitsluiting van de belastingplichtigen op wie de in artikel 56 bedoelde regeling van toepassing is en van de gefailleerde belastingplichtigen ten aanzien van de activiteit waarvoor ze failliet zijn verklaard, aan zijn medecontractant een gestructureerde elektronische factuur uit of laat hij in zijn naam en voor zijn rekening, door zijn medecontractant of door een derde, een dergelijke factuur uitreiken:
1° wanneer hij, onder zijn krachtens artikel 50, § 1, eerste lid, 1°, toegekende btw-identificatienummer of, in geval van een btw-eenheid in de zin van artikel 4, § 2, onder het krachtens artikel 50, § 1, eerste lid, 6°, aan één van zijn leden toegekende sub-btw-identificatienummer, andere leveringen van goederen of diensten verricht dan die die krachtens artikel 44 zijn vrijgesteld, voor:
a) ofwel, een belastingplichtige die voor die handeling zijn btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 1°,moet meedelen overeenkomstig artikel 53quater, § 1, eerste lid;
b) ofwel, een btw-eenheid in de zin van artikel 4, § 2, wanneer één van haar leden voor die handeling zijn sub-btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 6°, moet meedelen overeenkomstig artikel 53quater, § 4, eerste lid;
2° wanneer de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handelingen bedoeld in de bepaling onder 1° krachtens de artikelen 17, § 1, derde lid, en § 4, en artikel 22bis, § 1, derde lid, en § 4.".
De in het eerste lid bedoelde facturen beantwoorden aan de door de Koning vastgelegde normen inzake semantiek, syntaxis en wijze van overdracht. De in het eerste lid bedoelde belastingplichtige die gehouden is tot het uitreiken van een gestructureerde elektronische factuur mag van die normen afwijken mits akkoord tussen de betrokken partijen en op voorwaarde dat hij de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU in acht neemt.
Ieder document dat wijzigingen aanbrengt in en specifiek en ondubbelzinnig verwijst naar de oorspronkelijke in het eerste en het tweede lid bedoelde factuur geldt als gestructureerde elektronische factuur en wordt uitgereikt in hetzelfde formaat als de oorspronkelijke factuur.
De uitreiking, overeenkomstig het eerste lid, van een gestructureerde elektronische factuur door de medecontractant, in naam en voor rekening van de leverancier of dienstverrichter, wordt enkel toegestaan op voorwaarde dat er een voorafgaandelijk akkoord is tussen beide partijen en dat iedere factuur het voorwerp uitmaakt van een procedure van aanvaarding door de belastingplichtige die de levering van het goed of de dienst verricht.
De bestemmeling van een overeenkomstig deze paragraaf uitgereikte gestructureerde elektronische factuur, die overeenkomstig artikel 50, § 1, eerste lid, 1°, voor btw-doeleinden is geïdentificeerd:
1° is in staat, zelf of via een derde in zijn naam en voor zijn rekening, die factuur te ontvangen in het formaat waarin ze werd uitgereikt;
2° kan geen beroep doen op het bepaalde in paragraaf 2, vierde lid.
De in het eerste lid bedoelde belastingplichtige is er niet toe gehouden een gestructureerde elektronische factuur uit te reiken of te laten uitreiken wanneer de bestemmeling van die in deze paragraaf bedoelde gestructureerde elektronische factuur om technische redenen niet in staat is om die factuur zelf of via een derde in zijn naam en voor zijn rekening te ontvangen. De in het eerste lid bedoelde belastingplichtige blijft in dat geval echter onderworpen aan de verplichting om een factuur uit te reiken overeenkomstig paragraaf 2.
```

### vat-act-2026-02-10 p-6bce7ad427c991fd006443ab (cited by lk-b8197c50-63e2-4699-9875-4d3fb60f6e37)

```text
Art. 16. In artikel 56ter, § 1, van hetzelfde Wetboek, ingevoegd bij de wet van 21 maart 2024, worden de volgende wijzigingen aangebracht:
1° tussen het eerste en het tweede lid wordt een lid ingevoegd, luidende:
"Wanneer de in het eerste lid bedoelde belastingplichtige zijn activiteit aanvangt in de loop van een kalenderjaar, wordt het in het eerste lid bedoelde bedrag verminderd in evenredigheid met het aantal verlopen dagen tussen 1 januari van het betrokken kalenderjaar en de datum van aanvang van de activiteit.";
2° het vierde lid, dat het vijfde lid wordt, wordt vervangen als volgt:
"De in het eerste lid bedoelde belastingplichtige die de vrijstellingsregeling wenst toe te passen, stelt voorafgaandelijk de administratie belast met de belasting over de toegevoegde waarde in kennis van zijn voornemen.".
```

### vat-act-2026-02-10 p-000d5f514736cb776de06719 (context by lk-b8197c50-63e2-4699-9875-4d3fb60f6e37)

```text
Art. 17. In artikel 56undecies van hetzelfde Wetboek, ingevoegd bij de wet van 21 maart 2024, worden de woorden "56ter, § 1, vierde lid" vervangen door de woorden "56ter, § 1, vijfde lid".
HOOFDSTUK 6. - Bijzondere regeling voor landbouwondernemers
```

### vat-circular-2026-c-65 p-017285ab0be381d6a725d583 (context by lk-b8197c50-63e2-4699-9875-4d3fb60f6e37, lk-687789ed-2829-454a-8fe8-2083193b1790, lk-7e4cb249-958d-4de6-be58-09be5efd730f, lk-cdb64af2-6b6b-4f70-aa39-0c73e06f3d7c, lk-f7aa8072-ce90-4fc5-92e1-1b6c54681068)

```text
Artikel 4 van het koninklijk besluit nr. 53 bepaalt dat 'Voor de leveringen van goederen onderworpen aan de bijzondere regeling van belastingheffing over de winstmarge […] de omzet [wordt] gevormd door de totale winstmarge die de belastingplichtige wederverkoper realiseert in de loop van een jaar, verminderd met het bedrag van de belasting die in de winstmarge is begrepen.'. In werkelijkheid is deze opvatting van de omzet onjuist, omdat de omzet noodzakelijkerwijs bestaat uit het totale bedrag van de door de belastingplichtige verrichte uitgaande handelingen. Het feit dat deze omzet geheel of gedeeltelijk wordt gerealiseerd onder de regeling van de winstmarge, doet geen afbreuk aan dit beginsel.
De vaststelling van de omzet is bijzonder belangrijk in het kader van de toepassing van de bijzondere vrijstellingsregeling van belasting waarin de artikelen 56bis tot en met 56undecies van het Btw-Wetboek voorzien.
```

### vat-circular-2026-c-65 p-01ca55602f2ddb2e5fa8375c (cited by lk-b8197c50-63e2-4699-9875-4d3fb60f6e37, lk-687789ed-2829-454a-8fe8-2083193b1790, lk-7e4cb249-958d-4de6-be58-09be5efd730f, lk-cdb64af2-6b6b-4f70-aa39-0c73e06f3d7c, lk-f7aa8072-ce90-4fc5-92e1-1b6c54681068)

```text
Artikel 56bis, § 1, 1°, van het Btw-Wetboek definieert overigens 'jaaromzet in België' als 'het totale jaarlijkse bedrag van de leveringen van goederen en diensten, exclusief btw, die door een belastingplichtige gedurende een kalenderjaar in België worden verricht', ongeacht welke belastingregeling de belastingplichtige geniet.
Het Hof van Justitie van de Europese Unie heeft deze analyse overigens bevestigd in zijn arrest van 29.07.2019, zaak C-388/18, B., EU:C:2019:642, waarin het voor recht heeft verklaard dat:
'Artikel 288, eerste alinea, punt 1, van richtlijn 2006/112/EG van de Raad van 28 november 2006 betreffende het gemeenschappelijke stelsel van belasting over de toegevoegde waarde moet aldus worden uitgelegd dat het zich verzet tegen een nationale regeling of bestuurspraktijk op grond waarvan bij de berekening van de omzet die als maatstaf dient voor de toepasselijkheid van de bijzondere regeling voor kleine ondernemingen op een belastingplichtige die onder de bijzondere winstmargeregeling voor belastingplichtige wederverkopers valt, overeenkomstig artikel 315 van die richtlijn uitsluitend rekening wordt gehouden met de gerealiseerde winstmarge. Die omzet moet worden vastgesteld op basis van alle door die belastingplichtige wederverkoper ontvangen of te ontvangen bedragen, de belasting over de toegevoegde waarde niet inbegrepen, ongeacht de wijze waarop die bedragen daadwerkelijk zullen worden belast.'
De administratie past deze rechtspraak sindsdien ook toe.
Derhalve heft artikel 32 van het koninklijk besluit van 17.12.2025 artikel 4 van het koninklijk besluit nr. 53, dat irrelevant is geworden, op.
7. Inwerkingtreding
Het koninklijk besluit van 17.12.2025 treedt in werking op de tiende dag na de publicatie in het Belgisch Staatsblad, d.w.z. op 10.01.2026.
Hoofdstuk 4 ('Gestructureerde elektronische facturen') van dat besluit treedt evenwel in werking op 01.01.2026.
```

### vat-circular-2026-c-65 p-24ec53ddf59c1b9fb1ea6d14 (cited by lk-b8197c50-63e2-4699-9875-4d3fb60f6e37, lk-687789ed-2829-454a-8fe8-2083193b1790, lk-7e4cb249-958d-4de6-be58-09be5efd730f, lk-cdb64af2-6b6b-4f70-aa39-0c73e06f3d7c, lk-f7aa8072-ce90-4fc5-92e1-1b6c54681068)

```text
Artikel 11 (dat artikel 4 van het koninklijk besluit van 8 juli 2025 tot wijziging van de koninklijke besluiten nrs. 1, 8 en 44 met betrekking tot de belasting over de toegevoegde waarde wat gestructureerde elektronische facturen betreft opheft) van dat besluit treedt in werking op de dag van de bekendmaking van het besluit in het Belgisch Staatsblad, d.w.z. op 31.12.2025.
Interne ref.: 142.761
```

### vat-act-2026-02-10 p-4cb92cf77a1fe016c0779f72 (cited by lk-dab51813-7748-4a65-8d75-0f5f42be934a)

```text
Art. 8. Artikel 6 van het koninklijk besluit nr. 3 van 10 december 1969 met betrekking tot de aftrekregeling voor de toepassing van de belasting over de toegevoegde waarde, vervangen bij de programmawet van 27 april 2007, wordt vervangen als volgt:
"Art. 6. Voor de toepassing van dit besluit wordt verstaan onder bedrijfsmiddelen, de bedrijfsmiddelen en de diensten die kenmerken hebben die vergelijkbaar zijn met de kenmerken die doorgaans aan bedrijfsmiddelen worden toegeschreven, waarvoor de aftrek van belasting onderworpen is aan herziening overeenkomstig artikel 48, § 2, van het Wetboek.
In het eerste lid worden bedoeld, de lichamelijke goederen, de zakelijke rechten bedoeld in artikel 9, tweede lid, 2°, van het Wetboek en de diensten die bestemd zijn om op een duurzame wijze te worden gebruikt als werkinstrumenten of exploitatiemiddelen.
In het eerste lid worden niet bedoeld, verpakkingsmiddelen, klein materieel, klein gereedschap en kantoorbehoeften, wanneer die goederen voldoen aan de door de minister van Financiën gestelde criteria.
De in dit artikel bedoelde bepalingen gelden eveneens voor de toepassing van de artikelen 12, § 1, en 19, § 2, van het Wetboek.".
```

### vat-act-2026-02-10 p-c7237647668338b16dbde07e (cited by lk-dab51813-7748-4a65-8d75-0f5f42be934a)

```text
Art. 9. In artikel 9 van hetzelfde besluit, vervangen bij het koninklijk besluit van 12 mei 2019 en gewijzigd bij het koninklijk besluit van 11 december 2019, worden de paragrafen 2 en 3 vervangen als volgt:
" § 2. Ten aanzien van de belasting geheven van onroerende bedrijfsmiddelen en van diensten die kenmerken hebben die vergelijkbaar zijn met de kenmerken die doorgaans aan onroerende bedrijfsmiddelen worden toegeschreven, wordt dit tijdvak evenwel op vijftien jaar gebracht overeenkomstig artikel 48, § 2, tweede lid, van het Wetboek.
Voor de toepassing van het eerste lid, wordt bedoeld de belasting geheven van:
1° de handelingen die strekken of bijdragen tot de oprichting van gebouwen of gedeelten van gebouwen;
2° de verkrijging van gebouwen of gedeelten van gebouwen, desgevallend met het bijhorend terrein;
3° de verkrijging van een in artikel 9, tweede lid, 2°, van het Wetboek bedoeld zakelijk recht op gebouwen of gedeelten van gebouwen, desgevallend met het bijhorend terrein;
4° de in artikel 19, § 2, derde lid, van het Wetboek bedoelde werken in onroerende staat op gebouwen of gedeelten van gebouwen waarvan de gevolgen een economische levensduur hebben die overeenkomt met die van een nieuw opgericht gebouw.
§ 3. In afwijking van de paragrafen 1 en 2, bedraagt het herzieningstijdvak vijfentwintig jaar ten aanzien van de belasting geheven van gebouwen of gedeelten van gebouwen, desgevallend met het bijhorend terrein en van diensten op die gebouwen of gedeelten van gebouwen die kenmerken hebben die vergelijkbaar zijn met de kenmerken die doorgaans aan onroerende bedrijfsmiddelen worden toegeschreven, die worden verhuurd onder de voorwaarden van artikel 44, § 3, 2°, d), van het Wetboek.
Voor de toepassing van het eerste lid, wordt bedoeld de belasting geheven van:
1° de handelingen die strekken of bijdragen tot de oprichting van een gebouw of gedeelten van gebouwen;
2° de verkrijging van gebouwen of gedeelten van gebouwen, desgevallend met het bijhorend terrein;
3° de verkrijging van een in artikel 9, tweede lid, 2°, van het Wetboek bedoeld zakelijk recht op gebouwen of gedeelten van gebouwen, desgevallend met het bijhorend terrein;
4° de werken in onroerende staat in de zin van artikel 19, § 2, derde lid, van het Wetboek op gebouwen of gedeelten van gebouwen waarvan de gevolgen een economische levensduur hebben die overeenkomt met die van een nieuw opgericht gebouw.".
```

### vat-act-2026-02-10 p-d431da4db69d7a00969c917a (context by lk-dab51813-7748-4a65-8d75-0f5f42be934a)

```text
Art. 1-2
HOOFDSTUK 2. - Verplichtingen met betrekking tot de uitreiking van gestructureerde elektronische facturen
```

### vat-act-2026-02-10 p-39a38a7d117e5053f09d4720 (cited by lk-dab51813-7748-4a65-8d75-0f5f42be934a)

```text
Art. 3-6
HOOFDSTUK 3. - Herziening van de in aftrek gebrachte btw met betrekking tot bedrijfsmiddelen en diensten die kenmerken hebben die vergelijkbaar zijn met de kenmerken die doorgaans aan bedrijfsmiddelen worden toegeschreven
```

### vat-act-2026-02-10 p-9aa43e973bc1b92dada8ad67 (context by lk-dab51813-7748-4a65-8d75-0f5f42be934a)

```text
Art. 7-10
HOOFDSTUK 4. - Nieuwe btw-ketting
```

### vat-circular-2026-c-65 p-6c236ae48f9366154363e657 (context by lk-687789ed-2829-454a-8fe8-2083193b1790)

```text
- het koninklijk besluit nr. 10 van 29.12.1992 met betrekking tot de uitoefeningsmodaliteiten van de keuzen, bedoeld in de artikelen 15, § 2, vierde lid, 21bis, § 2, 9°, vierde lid, 25ter, § 1, tweede lid, 2°, tweede lid en 44, § 3, 2°, d), van het Wetboek van de belasting over de toegevoegde waarde, de aangiften van aanvang, wijziging, stopzetting van activiteit en de voorafgaande kennisgevingen inzake de belasting over de toegevoegde waarde
- het koninklijk besluit nr. 18 van 29.12.1992 met betrekking tot de vrijstellingen ten aanzien van de uitvoer van goederen en diensten naar een plaats buiten de Gemeenschap, op het stuk van de belasting over de toegevoegde waarde
- het koninklijk besluit nr. 19 van 15.12.2024 met betrekking tot de vrijstellingsregeling van belasting over de toegevoegde waarde in het voordeel van kleine ondernemingen
- het koninklijk besluit nr. 22 van 15.09.1970 met betrekking tot de bijzondere regeling voor landbouwondernemers inzake belasting over de toegevoegde waarde
- het koninklijk besluit nr. 27 van 26.06.1973 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, ten aanzien van vlees van slachtdieren
- het koninklijk besluit nr. 41 van 30.01.1987 tot vaststelling van het bedrag van de proportionele fiscale geldboeten op het stuk van de belasting over de toegevoegde waarde
- het koninklijk besluit nr. 44 van 09.07.2012 tot vaststelling van het bedrag van de niet-proportionele fiscale geldboeten op het stuk van de belasting over de toegevoegde waarde
- het koninklijk besluit nr. 53 van 23.12.1994 met betrekking tot de bijzondere regeling van belastingheffing over de winstmarge voor gebruikte goederen, kunstvoorwerpen, voorwerpen voor verzamelingen en antiquiteiten
- het koninklijk besluit nr. 59 van 18.05.2020 met betrekking tot de onttrekking van handelsgeschenken van geringe waarde en de onttrekking voor liefdadigheidsdoeleinden van voedingsmiddelen en levensnoodzakelijke niet-voedingsmiddelen andere dan goederen die op duurzame wijze kunnen worden gebruikt, wat de belasting over de toegevoegde waarde betreft.
De hiervoor aangehaalde wijzigingen worden toegelicht in deze circulaire, met uitzondering evenwel van de commentaar op de artikelen 6 en 7 opgenomen onder hoofdstuk 3 ('Periodiciteit voor de indiening van de periodieke btw-aangifte en de bezwaarprocedure in het kader van de nieuwe btw-ketting') van het koninklijk besluit van 17.12.2025. Deze bepalingen wijzigen de circulaire 2025/C/6 betreffende de modernisering van de Btw-ketting en worden nader toegelicht in een afzonderlijke circulaire (circulaire 2025/C/32).
2. Vereenvoudigingen inzake het houden van bepaalde btw-registers
2.1. Reglementaire bepalingen
2.1.1. Wijzigingen van het koninklijk besluit nr. 1
```

### vat-circular-2026-c-65 p-89ad560760af4f41ee5c70ab (cited by lk-687789ed-2829-454a-8fe8-2083193b1790, lk-cdb64af2-6b6b-4f70-aa39-0c73e06f3d7c)

```text
Artikel 2 van het koninklijk besluit van 17.12.2025 luidt als volgt:
'In artikel 15, § 4, tweede lid, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, gewijzigd bij het koninklijk besluit van 20 juli 2000, worden de woorden "250 EUR" vervangen door de woorden "500 euro".'
```

### vat-circular-2026-c-65 p-bb678aea8b490750331a57d0 (cited by lk-687789ed-2829-454a-8fe8-2083193b1790, lk-cdb64af2-6b6b-4f70-aa39-0c73e06f3d7c)

```text
Artikel 3 van het koninklijk besluit van 17.12.2025 luidt als volgt:
'Artikel 27 van hetzelfde besluit wordt vervangen als volgt:
"Art. 27. De belastingplichtigen nemen in hun boekhouding de in artikelen 24 en 26 voorgeschreven vermeldingen op. Het opnemen van die vermeldingen geldt als het houden van de in artikelen 23 en 25 bedoelde registers.”.'
```

### vat-circular-2026-c-65 p-fb3dd034031eaf9961aeaef4 (cited by lk-687789ed-2829-454a-8fe8-2083193b1790, lk-cdb64af2-6b6b-4f70-aa39-0c73e06f3d7c)

```text
Artikel 4 van het koninklijk besluit van 17.12.2025 luidt als volgt:
'In artikel 28, § 1, eerste lid, inleidende zin, van hetzelfde besluit, vervangen bij het koninklijk besluit van 6 februari 2002, worden de woorden ", met uitzondering van de bromfietsen van klasse A, de bromfietsen van klasse B en de Speed Pedelecs,” ingevoegd tussen de woorden "de motorvoertuigen" en de woorden "die in zijn inrichting aanwezig zijn".'.
2.1.2. Wijziging van het koninklijk besluit nr. 27
```

### vat-circular-2026-c-65 p-1281c64232d56765f7b5be76 (cited by lk-687789ed-2829-454a-8fe8-2083193b1790, lk-cdb64af2-6b6b-4f70-aa39-0c73e06f3d7c)

```text
Artikel 5 van het koninklijk besluit van 17.12.2025 luidt als volgt:
'Artikel 1, § 2, van het koninklijk besluit nr. 27 van 26 juni 1973 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, ten aanzien van vlees van slachtdieren, laatstelijk gewijzigd bij het koninklijk besluit van 24 januari 2015, wordt aangevuld met een lid, luidende:
"Het in het eerste lid bedoelde register mag op elektronische wijze worden gehouden, in welk geval het tweede lid niet van toepassing is.".'
2.2. Commentaar
Het koninklijk besluit van 17.12.2025 brengt verschillende wijzigingen aan in de koninklijke besluiten nr. 1 en nr. 27 met betrekking tot het houden van bepaalde btw-registers.
Deze maatregelen houden vereenvoudigingen in die tegemoetkomen aan het punt van het regeerakkoord dat bepaalt dat: 'Het dagontvangstenboek, diverse btw-registers ... zal de regering schrappen, bijsturen, of vereenvoudigen. Daarbij zal rekening gehouden worden met de bestaande controlemogelijkheden en de informatie waarover de fiscale administratie reeds beschikt.'.
2.2.1. Het dagboek van ontvangsten
De eerste maatregel betreft de versoepeling van de afzonderlijke inschrijving van bepaalde ontvangsten in het dagontvangstenboek dat bepaalde belastingplichtigen moeten bijhouden. Artikel 15, § 4, eerste en tweede lid, van het koninklijk besluit nr. 1 bepalen:
'Per bedrijfszetel wordt het totale bedrag van de dagontvangsten van dag tot dag ingeschreven in het dagboek van ontvangsten of wordt dagelijks geregistreerd door het gebruik van het elektronisch kasregister bedoeld in artikel 14, § 2, 3°, derde lid.
Een afzonderlijke inschrijving met vermelding van de aard van de verkochte goederen is evenwel noodzakelijk voor de ontvangsten die voortkomen van de levering van goederen waarvan de prijs, per in de handel gebruikelijke eenheid, meer bedraagt dan 250 EUR, belasting over de toegevoegde waarde inbegrepen.'.
Als principe geldt derhalve dat het totaalbedrag van de gedurende de dag gerealiseerde handelingen van dag tot dag en per bedrijfszetel in het dagboek van ontvangsten wordt ingeschreven. Voor belangrijkere handelingen is evenwel een afzonderlijke inschrijving per handeling vereist, met name voor de levering van goederen waarvan de prijs per in de handel gebruikelijke eenheid, inclusief btw, meer dan 250 euro bedraagt. Die verplichting geldt echter niet als de belastingplichtige verantwoordingsstukken opstelt en bewaart die, niet alleen de ontvangst maar ook de aard van de verkochte goederen nauwkeurig vermelden. (artikel 15, § 4, derde lid, van het koninklijk besluit nr. 1).
Om die verplichting tot afzonderlijke inschrijving van dergelijke handelingen in het dagboek van ontvangsten te versoepelen, verhoogt artikel 2 van het koninklijk besluit van 17.12.2025 het minimumbedrag van de prijs per in de handel gebruikelijke eenheid van de goederen waarvan de levering afzonderlijk in het dagboek van ontvangsten moet worden ingeschreven. Dat bedrag zal derhalve worden opgetrokken van 250 euro naar 500 euro. Op die manier zal er minder systematisch tot een dergelijke individuele inschrijving moeten worden overgegaan, met name door kleine detailhandelaars (die doorgaans verplicht zijn een dagboek van ontvangsten bij te houden omdat zij het merendeel van hun handelingen voor particulieren verrichten).
Deze administratieve vereenvoudiging doet uiteraard geen afbreuk aan de verplichting om het totale bedrag van hun dagontvangsten van dag tot dag in hun dagboek van ontvangsten in te schrijven.
2.2.2. Het register van niet-overbrengingen en het register van ontvangen materialen
2.2.2.1. inleiding
De tweede maatregel voert een administratieve vereenvoudiging in met betrekking tot het houden van de in artikelen 23 en 25 van het koninklijk besluit nr. 1 bedoelde registers. Dit betreft:
- het zogenaamde ‘register van niet-overbrengingen' dat betrekking heeft op de goederen die werden verzonden of vervoerd naar een andere lidstaat om die daar in principe tijdelijk te gebruiken voor bepaalde handelingen of werkzaamheden (artikel 54bis, § 1, eerste lid van het Btw-Wetboek en artikel 23 van het koninklijk besluit nr. 1)
- het zogenaamde ‘register van ontvangen materialen’ dat enerzijds betrekking heeft op de goederen die door een andere belastingplichtige aan de belastingplichtige werden toevertrouwd om voor eerstgenoemde een maakloonwerk te verrichten in de zin van artikel 1, § 22, van het Btw-Wetboek en anderzijds op de goederen die naar de belastingplichtige worden verstuurd door een belastingplichtige die voor btw-doeleinden is geïdentificeerd in een andere lidstaat van waaruit de goederen werden vervoerd en die het voorwerp uitmaken van een expertise of een ander materieel werk dan een maakloonwerk (artikel 54bis, § 1, tweede lid en § 2, van het Btw-Wetboek en artikel 25 van het koninklijk besluit nr. 1).
Op grond van de artikelen 24 en 26 van het koninklijk besluit nr. 1, moet de belastingplichtige die die registers houdt daarin een reeks vermeldingen inschrijven. Die vermeldingen hebben met name betrekking op de oorsprong van de goederen, hun kenmerken of de identificatiegegevens van de belastingplichtige die die goederen heeft toevertrouwd of vervoerd.
Tenslotte preciseert artikel 27 van het koninklijk besluit nr. 1 dat de belastingplichtigen die een boekhouding voeren waarin de bedoelde vermeldingen met betrekking tot de in de artikelen 23 en 25 bedoelde registers voorkomen, ervan ontheven zijn die registers te houden.
```

### vat-circular-2026-c-65 p-8c8fcf096ce8a00621db39d5 (cited by lk-687789ed-2829-454a-8fe8-2083193b1790, lk-cdb64af2-6b6b-4f70-aa39-0c73e06f3d7c)

```text
De in artikel 3 van het koninklijk besluit van 17.12.2025 opgenomen vereenvoudigingsmaatregel strekt ertoe de in dat artikel 27 opgenomen regel te veralgemenen en aldus als principe voorop te stellen dat die vermeldingen worden opgenomen in de boekhouding van de belastingplichtige die er in principe toe gehouden is de in artikelen 23 en 25 bedoelde registers te houden. Momenteel beschikt het merendeel van de belastingplichtigen over een boekhouding die het hen mogelijk maakt die vermeldingen daarin op te nemen. Bijgevolg zullen de in de artikelen 23 en 25 bedoelde registers slechts als dusdanig daadwerkelijk formeel moeten worden gehouden door belastingplichtigen die nog geen boekhouding voeren overeenkomstig de momenteel algemeen gangbare standaarden.
2.2.2.2. Wijzigingen aan circulaire 2020/C/50 van 02.04.2020 betreffende het btw-stelsel van het B2B intracommunautair handelsverkeer van goederen
De vijfde alinea van punt 5.3.7 van circulaire 2020/C/50 wordt als volgt aangevuld:
“Sinds 10.06.2026 geldt als principe dat de belastingplichtige de in het register verplichte vermeldingen opneemt in zijn boekhouding. Dit geldt als het houden van het register van niet-overbrengingen.”
Punt 5.3.9 van circulaire 2020/C/50 wordt vervangen als volgt:
“Krachtens artikel 54bis, § 1, eerste lid, van het Btw-Wetboek moet iedere belastingplichtige, met uitsluiting van de btw-eenheden, evenals de leden van de btw-eenheid een register bijhouden van de goederen die zij hebben verzonden of vervoerd, of die voor hun rekening werden verzonden of vervoerd, naar een andere lidstaat voor de handelingen bedoeld in artikel 12bis, tweede lid, 4° tot 6°, van het Btw-Wetboek.
In deze gevallen van niet-overbrenging waarin een belastingplichtige (of desgevallend een lid van een btw-eenheid) voor bedrijfsdoeleinden tijdelijk goederen vervoert of verzendt (of voor zijn rekening laat vervoeren of verzenden) naar een andere lidstaat, is hij verplicht om de goederen op te nemen in een register. Dit register moet de verantwoording van de tijdelijke afwezigheid en de opvolging van de goederen mogelijk maken.
Dit register wordt het register van niet-overbrengingen genoemd (zie artikelen 23 en 24 van het koninklijk besluit nr. 1 van 29.12.1992; zie ook artikel 29 van het koninklijk besluit dat de modaliteiten bepaalt waarbij wordt opgemerkt dat de verplichting om het register voor te leggen om geviseerd en geparafeerd te worden op het bevoegde kantoor opgeschort is bij administratieve tolerantie).
Het gaat om de volgende gevallen van niet-overbrenging, waarbij de goederen door of voor rekening van de belastingplichtige tijdelijk naar een andere lidstaat worden vervoerd of verzonden:
- de goederen ondergaan een dienst in verband met expertises of werkzaamheden betreffende deze goederen, die daadwerkelijk worden verricht in de lidstaat van aankomst, voor zover de goederen na expertise of bewerking opnieuw worden verzonden naar de belastingplichtige in België van waar zij oorspronkelijk werden verzonden of vervoerd (zie artikel 12bis, tweede lid, 4°, van het Btw-Wetboek en 5.3.7.4.);
- het tijdelijk gebruik van deze goederen op het grondgebied van de lidstaat van aankomst ten behoeve van een dienst die door de in België gevestigde belastingplichtige wordt verricht (zie artikel 12bis, tweede lid, 5°, van het Btw-Wetboek en 5.3.7.5.);
- het tijdelijk gebruik van deze goederen voor een periode van ten hoogste 24 maanden op het grondgebied van een andere lidstaat, waar de invoer van dezelfde goederen uit een derde land met het oog op tijdelijk gebruik in aanmerking zou komen voor de regeling tijdelijke invoer met volledige vrijstelling van invoerrechten (zie artikel 12bis, tweede lid, 6°, van het Btw-Wetboek en 5.3.7.6.).
Vóór 10.01.2026 gold reeds dat de belastingplichtigen die een boekhouding voeren waarin de in artikel 24 van het koninklijk besluit nr. 1 bedoelde vermeldingen voorkomen, ervan ontheven zijn om het register van niet-overbrengingen te houden.
Sinds 10.01.2026 geldt evenwel als principe dat de belastingplichtige de in artikel 24 koninklijk besluit nr. 1 voorgeschreven vermeldingen opneemt in zijn boekhouding. Het betreft de volgende vermeldingen:
- een volgnummer;
- de datum van de handeling;
- de naam en het adres van de bestemmeling van de betrokken goederen;
- in voorkomend geval, het btw-identificatienummer van die bestemmeling en de plaats van bestemming van de betrokken goederen;
- de hoeveelheid van de verzonden of vervoerde goederen en de gebruikelijke benaming van deze goederen;
- hun nummers of identificatietekens wanneer deze ervan voorzien zijn;
```

### vat-royal-decree-2025-12-17 p-fd84332dfad42fd30e11b317 (context by lk-687789ed-2829-454a-8fe8-2083193b1790)

```text
Artikel 1. Dit koninklijk besluit voorziet in de gedeeltelijke omzetting van Richtlijn 2006/112/EG van de Raad van 28 november 2006 betreffende het gemeenschappelijke stelsel van belasting over de toegevoegde waarde.
HOOFDSTUK 2. - Vereenvoudigingen inzake het houden van bepaalde btw-registers
```

### vat-royal-decree-2025-12-17 p-35f808d90113ec6067d56a1d (cited by lk-687789ed-2829-454a-8fe8-2083193b1790)

```text
Art. 2. In artikel 15, § 4, tweede lid, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, gewijzigd bij het koninklijk besluit van 20 juli 2000, worden de woorden "250 EUR" vervangen door de woorden "500 euro".
```

### vat-royal-decree-2025-12-17 p-224d83d3a509d91fbc955463 (context by lk-687789ed-2829-454a-8fe8-2083193b1790)

```text
Art. 3. Artikel 27 van hetzelfde besluit wordt vervangen als volgt:
"Art. 27. De belastingplichtigen nemen in hun boekhouding de in artikelen 24 en 26 voorgeschreven vermeldingen op. Het opnemen van die vermeldingen geldt als het houden van de in artikelen 23 en 25 bedoelde registers.".
```

### vat-royal-decree-2025-12-17 p-39a95f95d8c2e9065d30d211 (context by lk-687789ed-2829-454a-8fe8-2083193b1790, lk-cdb64af2-6b6b-4f70-aa39-0c73e06f3d7c, lk-f7aa8072-ce90-4fc5-92e1-1b6c54681068)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2025121706
Naar boven
Naar boven
```

### vat-royal-decree-2025-12-17 p-764c6c3b3c9ace797186c718 (cited by lk-687789ed-2829-454a-8fe8-2083193b1790, lk-cdb64af2-6b6b-4f70-aa39-0c73e06f3d7c, lk-f7aa8072-ce90-4fc5-92e1-1b6c54681068)

```text
Titel
2025009888
17 DECEMBER 2025. - Koninklijk besluit tot wijziging van de koninklijke besluiten nrs. 1, 2, 3, 4, 8, 10, 18, 19, 22, 27, 41, 44, 53 en 59 met betrekking tot de belasting over de toegevoegde waarde
Bron: Financiën
Publicatie: 31 december 2025
Nummer: 2025009888
bladzijde: 99208
Dossiernummer: 2025-12-17/06
Inwerkingtreding : 10 januari 2026
Deze tekst heeft de volgende teksten gewijzigd:
1969122905 1970031203 1970091501 1973062603 1987003130 1992003823 1992003826 1992003830 1994003760 2012003213 2018015734 2020041182 2024011567 2025005169 1969121005
```

### vat-royal-decree-2025-12-17 p-1806d8d4486f191da8e1c44a (context by lk-687789ed-2829-454a-8fe8-2083193b1790, lk-cdb64af2-6b6b-4f70-aa39-0c73e06f3d7c, lk-f7aa8072-ce90-4fc5-92e1-1b6c54681068)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepaling
```

### vat-circular-2026-c-65 p-7be29a94454daa8cd93fda1c (cited by lk-7e4cb249-958d-4de6-be58-09be5efd730f, lk-f7aa8072-ce90-4fc5-92e1-1b6c54681068)

```text
Artikel 10 van het koninklijk besluit van 17.12.2025 luidt als volgt:
'Artikel 1 van het koninklijk besluit nr. 8 van 12 maart 1970 tot vaststelling van de wijze van afronding van de verschuldigde, de aftrekbare of de voor teruggaaf vatbare belasting over de toegevoegde waarde, laatstelijk gewijzigd bij het koninklijk besluit van 20 februari 2004, wordt aangevuld met een lid, luidende:
"In afwijking van het eerste tot en met het derde lid, gelden voor krachtens artikel 53, § 2bis, van het Wetboek uitgereikte gestructureerde elektronische facturen de afrondingsregels die onderdeel uitmaken van in de in artikel 13ter van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde bedoelde normen.".'
```

### vat-circular-2026-c-65 p-3ad57f798f800d9554a0d429 (cited by lk-7e4cb249-958d-4de6-be58-09be5efd730f, lk-f7aa8072-ce90-4fc5-92e1-1b6c54681068)

```text
Artikel 11 van het koninklijk besluit van 17.12.2025 luidt als volgt:
'Artikel 4 van het koninklijk besluit van 8 juli 2025 tot wijziging van de koninklijke besluiten nrs. 1, 8 en 44 met betrekking tot de belasting over de toegevoegde waarde wat gestructureerde elektronische facturen betreft wordt opgeheven.'
3.2. Commentaar
3.2.1. Technische wijzigingen
De artikelen 8 en 9 van het koninklijk besluit van 17.12.2025 brengen eerder technische wijzigingen aan in, respectievelijk, artikel 12 van het koninklijk besluit nr. 1 en in artikel 3 van het koninklijk besluit nr. 3. Deze wijzigingen zijn noodzakelijk ingevolge de invoering, vanaf 01.01.2026, van de verplichting voor de meeste belastingplichtigen die in België zijn gevestigd en voor btw-doeleinden zijn geïdentificeerd, om gestructureerde elektronische facturen uit te reiken en te ontvangen.
Deze verplichting vervangt grotendeels de huidige verplichting om een factuur uit te reiken en af te leveren (op papier of in een eenvoudige elektronische vorm mits akkoord van de partijen) voor de handelingen tussen belastingplichtigen.
In die context brengt artikel 8 van het koninklijk besluit van 17.12.2025 twee identieke wijzigingen aan in artikel 12, § 1, van koninklijk besluit nr. 1. Dat artikel legt de verplichting vast voor de leverancier of dienstverrichter (of zijn medecontractant, wanneer de partijen hebben gekozen voor het mechanisme van self billing) om een verbeterend document ('creditnota' of 'debetnota') uit te reiken wanneer de oorspronkelijke factuur moet worden gewijzigd. Dit principe, dat is erkend in artikel 53, § 2, derde lid, van het Btw-Wetboek met betrekking tot facturen, moet worden uitgebreid naar de gestructureerde elektronische facturen en naar de documenten die in dezelfde vorm worden uitgereikt om die te wijzigen krachtens artikel 53, § 2bis, derde lid (verbeterend document uitgereikt door de leverancier of dienstverrichter) of vierde lid (verbeterend document uitgereikt door de medecontractant van de leverancier of dienstverrichter).
```

### vat-circular-2026-c-65 p-94f2264294c05130d4eb9c02 (cited by lk-7e4cb249-958d-4de6-be58-09be5efd730f, lk-f7aa8072-ce90-4fc5-92e1-1b6c54681068)

```text
Artikel 9 van dit besluit brengt op zijn beurt twee gelijkaardige wijzigingen aan in artikel 3, § 1, van koninklijk besluit nr. 3. Deze bepaling legt de voorwaarden vast die een belastingplichtige moet in acht nemen om zijn recht op btw-aftrek te kunnen uitoefenen overeenkomstig artikel 45 van het Btw-Wetboek.
Een van deze voorwaarden bestaat erin dat hij beschikt over een factuur die is uitgereikt overeenkomstig de artikelen 53, § 2, en 53decies, § 2, van het Btw-Wetboek en die de in artikel 5, § 1, van koninklijk besluit nr. 1 bedoelde vermeldingen bevat.
Toegepast in het kader van de verplichting om een gestructureerde elektronische factuur uit te reiken en te ontvangen, houdt die voorwaarde in dat de belastingplichtige klant, wat de handelingen betreft waarvoor een dergelijke gestructureerde elektronische factuur moet worden uitgereikt, in principe over zo'n gestructureerde elektronische factuur moet beschikken om zijn recht op aftrek te kunnen uitoefenen. Die voorwaarde geldt zowel in het geval waarin de leverancier of dienstverrichter schuldenaar is van de belasting (artikel 3, § 1, 1°, van koninklijk besluit nr. 3) als in het geval waarin de medecontractant-belastingplichtige schuldenaar is van die belasting (regeling van de verlegging van heffing - artikel 3, § 1, 7°, van koninklijk besluit nr. 3).
```

### vat-circular-2026-c-65 p-268dcf88499f0600231375dd (cited by lk-7e4cb249-958d-4de6-be58-09be5efd730f, lk-cdb64af2-6b6b-4f70-aa39-0c73e06f3d7c)

```text
Artikel 4 van het koninklijk besluit van 17.12.2025 neemt die uitsluiting bijgevolg expliciet op in artikel 28, § 1, eerste lid, van het koninklijk besluit nr. 1.
2.2.4. Het slachthuisregister
De vierde en laatste maatregel heeft tenslotte betrekking op het register dat moet worden gehouden in elk slachthuis voor de dieren die in het slachthuis binnenkomen om te worden geslacht. Dat register, waarin wordt voorzien in artikel 1, § 2, van het koninklijk besluit nr. 27, bevat een hele reeks gegevens met betrekking tot de classificatie van het dier, de herkomst van het dier, de eigenaar(s) van het dier, de informatie inzake de slachting van het dier, het gewicht van het dier na de slacht en andere vereiste gegevens.
Momenteel wordt voorzien dat dat register wordt gehouden volgens een (papieren) model bepaald door de Minister van Financiën of zijn gemachtigde, dat elke bladzijde van dat register wordt genummerd en dat de eerste bladzijde wordt ondertekend door de exploitant van het slachthuis.
Dit formalisme is niet meer aangepast aan de huidige manier van functioneren van die slachthuizen die veelal volledig geïnformatiseerd zijn, al is het maar op grond van de sanitaire regels die momenteel op hen van toepassing zijn. Bijgevolg vult artikel 5 van het koninklijk besluit van 17.12.2025 artikel 1, § 2, van het koninklijk besluit nr. 27 aan met een derde lid dat bepaalt dat dat register door de exploitant van het slachthuis op elektronische wijze mag worden gehouden (middels zijn computerboekhouding).
3. Gestructureerde elektronische facturen
3.1. Reglementaire bepalingen
```

### vat-circular-2026-c-65 p-a58103cbfce9507bb3201488 (cited by lk-7e4cb249-958d-4de6-be58-09be5efd730f, lk-cdb64af2-6b6b-4f70-aa39-0c73e06f3d7c)

```text
Artikel 8 van het koninklijk besluit van 17.12.2025 luidt als volgt:
'In artikel 12, § 1, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, vervangen bij het koninklijk besluit van 19 december 2012, worden de volgende wijzigingen aangebracht:
1° in het eerste lid, worden de woorden "of § 2bis, derde lid," ingevoegd tussen de woorden "53, § 2, derde lid," en de woorden "van het Wetboek";
2° in de tweede lid, worden de woorden "of § 2bis, vierde lid," ingevoegd tussen de woorden "53, § 2, tweede lid," en de woorden "van het Wetboek".'
```

### vat-circular-2026-c-65 p-b2e2703c8f7d06fc535e923f (context by lk-7e4cb249-958d-4de6-be58-09be5efd730f, lk-f7aa8072-ce90-4fc5-92e1-1b6c54681068)

```text
Artikel 9 van het koninklijk besluit van 17.12.2025 luidt als volgt:
'In artikel 3, § 1, van het koninklijk besluit nr. 3 van 10 december 1969 met betrekking tot de aftrekregeling voor de toepassing van de belasting over de toegevoegde waarde, laatstelijk gewijzigd bij het koninklijk besluit van 18 december 2015, worden de volgende wijzigingen aangebracht:
a) in de bepaling onder 1°, worden de woorden "of § 2bis" ingevoegd tussen de woorden "53, § 2" en de woorden "en 53decies, § 2";
b) in de bepaling onder 7°, worden de woorden "of § 2bis" ingevoegd tussen de woorden "53, § 2" en de woorden "en 53decies, § 2".'
```

### vat-royal-decree-2025-12-17 p-706534472942a08b3606bbbe (cited by lk-7e4cb249-958d-4de6-be58-09be5efd730f)

```text
Art. 8. In artikel 12, § 1, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, vervangen bij het koninklijk besluit van 19 december 2012, worden de volgende wijzigingen aangebracht:
1° in het eerste lid, worden de woorden "of § 2bis, derde lid," ingevoegd tussen de woorden "53, § 2, derde lid," en de woorden "van het Wetboek";
2° in de tweede lid, worden de woorden "of § 2bis, vierde lid," ingevoegd tussen de woorden "53, § 2, tweede lid," en de woorden "van het Wetboek".
```

### vat-royal-decree-2025-12-17 p-6ad713955179c29b278b6615 (cited by lk-7e4cb249-958d-4de6-be58-09be5efd730f, lk-f7aa8072-ce90-4fc5-92e1-1b6c54681068)

```text
Art. 9. In artikel 3, § 1, van het koninklijk besluit nr. 3 van 10 december 1969 met betrekking tot de aftrekregeling voor de toepassing van de belasting over de toegevoegde waarde, laatstelijk gewijzigd bij het koninklijk besluit van 18 december 2015, worden de volgende wijzigingen aangebracht:
a) in de bepaling onder 1°, worden de woorden "of § 2bis" ingevoegd tussen de woorden "53, § 2" en de woorden "en 53decies, § 2";
b) in de bepaling onder 7°, worden de woorden "of § 2bis" ingevoegd tussen de woorden "53, § 2" en de woorden "en 53decies, § 2".
```

### vat-royal-decree-2025-12-17 p-8327c79033a12f2ce2455064 (cited by lk-7e4cb249-958d-4de6-be58-09be5efd730f, lk-f7aa8072-ce90-4fc5-92e1-1b6c54681068)

```text
Art. 10. Artikel 1 van het koninklijk besluit nr. 8 van 12 maart 1970 tot vaststelling van de wijze van afronding van de verschuldigde, de aftrekbare of de voor teruggaaf vatbare belasting over de toegevoegde waarde, laatstelijk gewijzigd bij het koninklijk besluit van 20 februari 2004, wordt aangevuld met een lid, luidende:
"In afwijking van het eerste tot en met het derde lid, gelden voor krachtens artikel 53, § 2bis, van het Wetboek uitgereikte gestructureerde elektronische facturen, de afrondingsregels die onderdeel uitmaken van in de in artikel 13ter van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde bedoelde normen.".
```

### vat-royal-decree-2025-12-17 p-e2e461d262c23b930a855970 (context by lk-7e4cb249-958d-4de6-be58-09be5efd730f)

```text
Art. 7. In artikel 17bis, § 1, van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 29 september 2024, worden de volgende wijzigingen aangebracht:
1° het tweede lid wordt vervangen als volgt:
"Het in het eerste lid bedoelde bezwaar wordt ingediend op het door de minister van Financiën of zijn gemachtigde bepaalde elektronische adres en bevat, voor de betrokken aangifteperiode, de bedragen die vermeld hadden moeten worden in de in artikel 53, § 1, eerste lid, 2°, van het Wetboek bedoelde aangifte die niet werd ingediend en die aanleiding heeft gegeven tot de definitieve vervangende aangifte.";
2° het derde lid wordt opgeheven.
HOOFDSTUK 4. - Gestructureerde elektronische facturen
```

### vat-royal-decree-2025-12-17 p-30443adcd3e7263ffa111c65 (context by lk-7e4cb249-958d-4de6-be58-09be5efd730f, lk-f7aa8072-ce90-4fc5-92e1-1b6c54681068)

```text
Art. 32. Artikel 4 van het koninklijk besluit nr. 53 van 23 december 1994 met betrekking tot de bijzondere regeling van belastingheffing over de winstmarge voor gebruikte goederen, kunstvoorwerpen, voorwerpen voor verzamelingen en antiquiteiten wordt opgeheven.
HOOFDSTUK 8. - Slotbepalingen
```

### vat-royal-decree-2025-12-17 p-5d92e9d8e6bb36917069d1f6 (cited by lk-7e4cb249-958d-4de6-be58-09be5efd730f, lk-f7aa8072-ce90-4fc5-92e1-1b6c54681068)

```text
Art. 33. Hoofdstuk 4 van dit besluit treedt in werking op 1 januari 2026.
In afwijking van het eerste lid, treedt artikel 11 in werking op de dag van de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### vat-royal-decree-2025-12-17 p-48445c5e7dbca5a043e5a67a (context by lk-7e4cb249-958d-4de6-be58-09be5efd730f, lk-f7aa8072-ce90-4fc5-92e1-1b6c54681068)

```text
Art. 34. De minister bevoegd voor Financiën is belast met de uitvoering van dit besluit.
```

### vat-circular-2026-c-65 p-1368c077f6c6d7da44e1ddcf (cited by lk-cdb64af2-6b6b-4f70-aa39-0c73e06f3d7c)

```text
- de waarde van de verzonden of vervoerde goederen zoals bepaald in artikel 33, § 1, 1°, van het Btw-Wetboek (zie 5.3.5.);
- de datum van terugkeer van de goederen;
- de hoeveelheid en de gebruikelijke benaming van de teruggekeerde goederen, wanneer deze verschillen van die van de verzonden of vervoerde goederen;
- de hoeveelheid van de goederen die niet zijn teruggekeerd, alsook de reden van niet terugkeer;
- de datum en het inschrijvingsnummer in de factuurboeken van de facturen of de als zodanig geldende stukken en van de creditnota's die hij heeft ontvangen of uitgereikt met betrekking tot deze handelingen.
De opname van die vermeldingen in de boekhouding geldt dan als het houden van het register (artikel 27 van het koninklijk besluit nr. 1).”
In het verslag aan de Koning bij het koninklijk besluit van 17.12.2025 (BS 31.12.2026) wordt met betrekking tot de wijziging van artikel 27 van het koninklijk besluit nr. 1 verduidelijkt dat het merendeel van de belastingplichtigen momenteel over een boekhouding beschikt die het hen mogelijk maakt om de hierboven bedoelde vermeldingen daarin op te nemen. Bijgevolg zal het register van niet-overbrengingen slechts als dusdanig daadwerkelijk formeel moeten worden gehouden door belastingplichtigen die nog geen boekhouding voeren overeenkomstig de momenteel algemeen gangbare standaarden.”
Punt 5.4.10 van circulaire 2020/C/50 wordt vervangen als volgt:
“Krachtens artikel 54bis, § 1, tweede lid, en § 2, van het Btw-Wetboek moet iedere belastingplichtige, met uitsluiting van de btw-eenheden in de zin van artikel 4,§ 2 van het Btw-Wetboek, evenals de leden van een btw-eenheid een register bijhouden van de goederen die:
– aan hen worden toevertrouwd met het oog op het verrichten van een maakloonwerk in de zin van artikel 1, § 22, van het Btw-Wetboek (artikel 25, § 1, van het koninklijk besluit nr. 1). Het is van geen belang of de goederen naar hem worden verzonden vanuit België of vanuit een andere lidstaat;
– aan hen vanuit een andere lidstaat werden toegezonden door of voor rekening van een in die andere lidstaat voor btw-doeleinden geïdentificeerde belastingplichtige en die het voorwerp uitmaken van een expertise of van een materieel werk ander dan een maakloonwerk (artikel 25, § 2, van het koninklijk besluit nr. 1).
Dit register wordt het register van ontvangen materialen genoemd (zie artikelen 25 en 26 van het koninklijk besluit nr. 1 van 29.12.1992; zie ook artikel 29 van het koninklijk besluit dat de modaliteiten bepaalt, waarbij wordt opgemerkt dat de verplichting om het register voor te leggen om geviseerd en geparafeerd te worden op het bevoegde kantoor opgeschort is bij administratieve tolerantie).
Goederen moeten niet in dit register worden ingeschreven als ze reeds moeten worden ingeschreven in het register van motorvoertuigen zoals bedoeld in artikel 28 van het koninklijk besluit nr. 1 van 29.12.1992 (artikel 25, § 4, van het koninklijk besluit nr. 1 van 29.12.1992).
Vóór 10.01.2026 gold reeds dat de belastingplichtigen die een boekhouding voeren waarin de in artikel 26 van het koninklijk besluit nr. 1 bedoelde vermeldingen voorkomen, ervan ontheven zijn om het register van ontvangen materialen te houden.
Sinds 10.01.2026 geldt evenwel als principe dat de belastingplichtige de in artikel 26 koninklijk besluit nr. 1 voorgeschreven vermeldingen opneemt in zijn boekhouding. Het betreft de volgende vermeldingen:
– een volgnummer;
– de datum van ontvangst van de goederen;
– de naam en het adres van de opdrachtgever;
– het btw-identificatienummer van de opdrachtgever;
– de hoeveelheid van de goederen die aan de belastingplichtige zijn toevertrouwd;
```

### vat-circular-2026-c-65 p-fb81b596f2204f7dfd26b631 (cited by lk-cdb64af2-6b6b-4f70-aa39-0c73e06f3d7c)

```text
– de gebruikelijke benaming van die goederen en hun nummer of identificatiekentekens wanneer ze ervan voorzien zijn;
– dadelijk na voltooiing van de expertise of van het materieel werk, de datum van verzending of van het vervoer van de goederen die het voorwerp hebben uitgemaakt van de dienstverrichting;
– per verzending, de hoeveelheid van de verzonden goederen alsook de gebruikelijk benaming ervan;
– de hoeveelheid en de gebruikelijke benaming van de goederen die hem zijn toevertrouwd en die niet aan de opdrachtgever worden teruggegeven;
– de datum en het inschrijvingsnummer in het boek voor uitgaande facturen van de facturen en de creditnota's die hij met betrekking tot de verrichte dienst heeft uitgereikt.
De opname van die vermeldingen in de boekhouding geldt dan als het houden van het register (artikel 27 van het koninklijk besluit nr. 1).
In het verslag aan de Koning bij het koninklijk besluit van 17.12.2025 (BS 31.12.2026) wordt met betrekking tot de wijziging van artikel 27 van het koninklijk besluit nr. 1 verduidelijkt dat het merendeel van de belastingplichtigen momenteel over een boekhouding beschikt die het hen mogelijk maakt om de hierboven bedoelde vermeldingen daarin op te nemen. Bijgevolg zal het register van ontvangen materialen slechts als dusdanig daadwerkelijk formeel moeten worden gehouden door belastingplichtigen die nog geen boekhouding voeren overeenkomstig de momenteel algemeen gangbare standaarden.”
2.2.3. Het register van motorvoertuigen
De derde maatregel heeft betrekking op het register van motorvoertuigen dat overeenkomstig artikel 28 van het koninklijk besluit nr. 1 wordt gehouden door de garagisten.
```

### vat-circular-2026-c-65 p-0e632bedfde2a64d39a789fb (context by lk-cdb64af2-6b6b-4f70-aa39-0c73e06f3d7c)

```text
Artikel 4 van het koninklijk besluit van 17.12.2025 strekt ertoe om in de reglementering de administratieve tolerantie te verankeren die voortvloeit uit de circulaire 2018/C/47 van 19 april 2018 met betrekking tot het btw-register van de motorvoertuigen, op grond waarvan 'De bromfietsen van klasse A, de bromfietsen van klasse B en de Speed Pedelecs [...] niet beoogd [worden] door de verplichting tot inschrijving in het register.' (punt 6, in fine, van de circulaire).
```

### vat-circular-2026-c-65 p-6c43ba119e032874bec3cd2b (cited by lk-f7aa8072-ce90-4fc5-92e1-1b6c54681068)

```text
Artikel 1, tweede lid, 1°, van dat besluit legt vooreerst een algemene regel vast voor de verschuldigde btw die moet worden vermeld op facturen of andere stukken: de in het eerste lid van dat artikel bedoelde afronding van de verschuldigde btw moet worden verricht 'per stuk' (en dus per factuur) telkens wanneer het bedrag van de belasting moet worden vermeld op een factuur.
```

### vat-circular-2026-c-65 p-6e8c5acf3ac53e710b00c5c1 (cited by lk-f7aa8072-ce90-4fc5-92e1-1b6c54681068)

```text
Artikel 1, derde lid, van dat besluit voorziet vervolgens in een (facultatieve) afwijking op dat afrondingsniveau: om redenen van boekhoudorganisatie mag het verschuldigde btw-bedrag op de factuur met name worden afgerond per goed of per dienst, per tarief of anderszins. Op grond van de wijziging aangebracht bij artikel 4 van het koninklijk besluit van 08.07.2025 tot wijziging van de koninklijke besluiten nrs. 1, 8 en 44 met betrekking tot de belasting over de toegevoegde waarde wat gestructureerde elektronische facturen betreft, zou die afwijking evenwel niet gelden voor een gestructureerde elektronische factuur uitgereikt in een formaat dat voldoet aan de Europese semantische en syntactische normen inzake elektronische facturering.
De artikelen 10 en 11 van dit besluit strekken ertoe om de draagwijdte van de bijzondere regeling voor de afronding van de verschuldigde btw vermeld op gestructureerde elektronische facturen te verduidelijken en te nuanceren. Tegelijk is het de bedoeling om ervoor te zorgen dat er geen conflict zou kunnen ontstaan tussen de in het koninklijk besluit nr. 8 geldende afrondingsregels en de eventuele toekomstige wijzigingen van de afrondingsregels die al inherent besloten liggen in de in artikel 13ter van het koninklijk besluit nr. 1 bedoelde normen, met name de voormelde Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU van het Europese Parlement en de Raad van 16.04.2014 inzake elektronische facturering bij overheidsopdrachten, al dan niet geconcretiseerd in Peppol BIS. Om die reden wordt zowel afgeweken van het eerste lid (afrondingswijze) als van het tweede en het derde lid (afrondingsniveau) van artikel 1 van het koninklijk besluit nr. 8, ook al wordt qua afrondingswijze binnen de voormelde Europese norm op dit moment ook voorzien dat wordt afgerond op twee decimalen.
Bijgevolg wordt bij artikel 11 van het koninklijk besluit van 17.12.2025 de bij het koninklijk besluit van 08.07.2025 tot wijziging van de koninklijke besluiten nrs. 1, 8 en 44 met betrekking tot de belasting over de toegevoegde waarde wat gestructureerde elektronische facturen betreft aangebrachte wijziging van artikel 1, derde lid, van het koninklijk besluit nr. 8 opgeheven, terwijl artikel 10 van dit besluit een nieuw vierde lid invoegt in artikel 1 van het koninklijk besluit nr. 8.
De door artikel 10 van het koninklijk besluit van 17.12.2025 ingevoegde tekst van het derde lid van artikel 1 van het koninklijk besluit nr. 8 grijpt aldus terug naar een algemene formulering van de afwijkende regel inzake het afrondingsniveau (overeenkomstig de toepasselijke formulering vóór de voormelde wijziging van dat lid) terwijl een nieuw vierde lid wordt toegevoegd dat qua afrondingsniveau in algemene termen geldt voor gestructureerde elektronische facturen die worden uitgereikt krachtens artikel 53, § 2bis, van het Btw-Wetboek.
Daarbij wordt een meer abstracte maar rechtstreekse verwijzing gehanteerd naar de afrondingsregels die besloten liggen in de voormelde Europese norm. Er wordt tevens van de gelegenheid gebruik gemaakt om de formulering van de verwijzing terminologisch ook volledig af te stemmen op de in artikel 13ter van het koninklijk besluit nr. 1 gehanteerde terminologie die zelf teruggaat op de formulering die wordt gehanteerd in de Richtlijn (EU) 2025/516 van de Raad van 11.03.2025 tot wijziging van Richtlijn 2006/112/EG wat betreft de btw-regels voor het digitale tijdperk.
4. Aangiftesysteem voor de uitvoer van goederen
4.1. Reglementaire bepalingen
```

### vat-circular-2026-c-65 p-94a299ae631c122c80863500 (context by lk-f7aa8072-ce90-4fc5-92e1-1b6c54681068)

```text
Artikel 12 van het koninklijk besluit van 17.12.2025 luidt als volgt:
'Artikel 2 van het koninklijk besluit nr. 18 van 29 december 1992 met betrekking tot de vrijstellingen ten aanzien van de uitvoer van goederen en diensten naar een plaats buiten de Gemeenschap, op het stuk van de belasting over de toegevoegde waarde wordt vervangen als volgt:
"Art. 2. De verkoper die zich beroept op de in artikel 39, § 1, 1°, van het Wetboek bedoelde vrijstelling, neemt in de overeenkomstig de douanereglementering inzake uitvoer ingediende aangifte ten uitvoer een referentie op naar de verkoopfactuur of, bij ontstentenis van een verkoopfactuur, naar een verzendingsstuk met betrekking tot de uitgevoerde goederen dat alle gegevens van een verkoopfactuur bevat.
De in het eerste lid bedoelde verkoper legt op ieder verzoek van de ambtenaren van de administratie belast met douane en accijnzen, de factuur of het verzendingsstuk, bedoeld in het eerste lid, voor.".'
```

### vat-royal-decree-2025-12-17 p-1818cdd815e78e481c157441 (cited by lk-f7aa8072-ce90-4fc5-92e1-1b6c54681068)

```text
Art. 11. Artikel 4 van het koninklijk besluit van 8 juli 2025 tot wijziging van de koninklijke besluiten nrs. 1, 8 en 44 met betrekking tot de belasting over de toegevoegde waarde wat gestructureerde elektronische facturen betreft wordt opgeheven.
HOOFDSTUK 5. - Aangiftesysteem voor de uitvoer van goederen
```

### vat-royal-decree-2025-12-17 p-97d4ad30523fd3fb1f7690ea (context by lk-f7aa8072-ce90-4fc5-92e1-1b6c54681068)

```text
Art. 12. Artikel 2 van het koninklijk besluit nr. 18 van 29 december 1992 met betrekking tot de vrijstellingen ten aanzien van de uitvoer van goederen en diensten naar een plaats buiten de Gemeenschap, op het stuk van de belasting over de toegevoegde waarde wordt vervangen als volgt:
"Art. 2. De verkoper die zich beroept op de in artikel 39, § 1, 1°, van het Wetboek bedoelde vrijstelling, neemt in de overeenkomstig de douanereglementering inzake uitvoer ingediende aangifte ten uitvoer een referentie op naar de verkoopfactuur of, bij ontstentenis van een verkoopfactuur, naar een verzendingsstuk met betrekking tot de uitgevoerde goederen dat alle gegevens van een verkoopfactuur bevat.
De in het eerste lid bedoelde verkoper legt op ieder verzoek van de ambtenaren van de administratie belast met douane en accijnzen, de factuur of het verzendingsstuk, bedoeld in het eerste lid, voor.".
```

### vat-code-art-48 p-1838973958ed2cc477a36142 (cited by lk-29be79a8-b292-4b5e-9239-581b6fb1c1b4)

```text
Artikel 48
Tekst met ingang van 20.02.2026 [historiek]
```

### vat-code-art-48 p-174c631a244a1b6753c40969 (cited by lk-29be79a8-b292-4b5e-9239-581b6fb1c1b4)

```text
§ 1. In geval van gedeeltelijke aftrek wordt een voorlopig af te trekken bedrag bepaald. Dat bedrag wordt herzien na het verstrijken van het jaar waarin het recht op aftrek is ontstaan.
```

### vat-code-art-48 p-d6123de06cb880d9d1728730 (cited by lk-29be79a8-b292-4b5e-9239-581b6fb1c1b4)

```text
§ 2. De aftrek van de belasting geheven van bedrijfsmiddelen en diensten die kenmerken hebben die vergelijkbaar zijn met de kenmerken die doorgaans aan bedrijfsmiddelen worden toegeschreven is onderworpen aan herziening gedurende een tijdvak van vijf jaar. De herziening wordt elk jaar verricht tot beloop van een vijfde van het bedrag van die belasting, wanneer enige wijziging is ingetreden in de factoren die aan de berekening van de aftrek ten grondslag liggen.
Voor de door de Koning bepaalde belasting geheven van onroerende bedrijfsmiddelen en diensten die kenmerken hebben die vergelijkbaar zijn met de kenmerken die doorgaans aan onroerende bedrijfsmiddelen worden toegeschreven, beloopt het herzieningstijdperk evenwel vijftien jaar en heeft de herziening elk jaar plaats tot beloop van een vijftiende van het bedrag van die belasting.
In afwijking van het eerste en het tweede lid, beloopt het herzieningstijdvak vijfentwintig jaar ten aanzien van de door de Koning bepaalde belasting geheven van gebouwen of gedeelten van gebouwen, desgevallend met inbegrip van het bijhorend terrein en van diensten die betrekking hebben op die gebouwen of gedeelten van gebouwen die kenmerken hebben die vergelijkbaar zijn met de kenmerken die doorgaans aan onroerende bedrijfsmiddelen worden toegeschreven, wanneer die gebouwen of gedeelten van gebouwen worden verhuurd onder de voorwaarden van artikel 44, § 3, 2°, d), en wordt de herziening elk jaar, al naargelang het geval, verricht tot beloop van een vijfde of een vijfentwintigste van het bedrag van die belasting.
[Top]
Historiek van de wijzigingen
```

### vat-code-art-48 p-68f005cbd83876636c1297e7 (cited by lk-29be79a8-b292-4b5e-9239-581b6fb1c1b4)

```text
Art. 48, met ingang van 20.02.2026 (Art.7 ,W. 10.02.2026, B.S. 20.02.2026, Numac: 2026001291)
```

### vat-code-art-48 p-6847a81fabcdd4f0a2e89dbc (context by lk-29be79a8-b292-4b5e-9239-581b6fb1c1b4)

```text
Art. 48, met ingang van 01.01.2019 [het artikel werd vervangen (Art. 6, W 14.10.2018, B.S. 25.10.2018, pg 81448. Erratum Franse tekst B.S. 30.11.2018, pg. 91.362)]
```

### vat-code-art-49 p-b9c245460cf6346615356d33 (cited by lk-7d4e5829-4f3d-4f5d-8b7b-cf981cb12c37)

```text
Artikel 49
(Actuele tekst, met ingang van 11.12.2023) [historiek]
De Koning regelt de toepassing van de artikelen 45 tot 48 door te bepalen :
1° het tijdstip waarop het recht op aftrek ontstaat;
2° de termijnen waarbinnen en de regelen volgens welke de aftrek plaatsheeft, berekend wordt en herzien wordt;
3° de wijze waarop de aftrek en de herziening plaatshebben en berekend worden wanneer iemand de hoedanigheid van belastingplichtige verliest of wanneer er bij een belastingplichtige enige wijziging is ingetreden in de factoren die aan de berekening van de aftrek ten grondslag hebben gelegen;
4° de wijze waarop en de mate waarin de aftrek en de herziening worden verricht overeenkomstig artikel 46, § 1, met inbegrip van de handelingen die uit het in artikel 46, § 1, bedoelde verhoudingsgetal moeten worden gesloten opdat dat niet tot ongelijkheid in de heffing van de belasting zou leiden;
5° de wijze waarop herzieningen moeten worden verricht ten aanzien van de belasting geheven van gebouwen of gedeelten van gebouwen, desgevallend met inbegrip van het bijbehorend terrein, verhuurd onder de voorwaarden van artikel 44, § 3, 2°, d):
a) bij gehele of gedeeltelijke leegstand van het gebouw of gedeelte van het gebouw;
b) bij gehele of gedeeltelijke overdracht van bedoelde gebouwen of gedeelten van gebouwen tijdens de looptijd van de huurovereenkomst en bij overdracht van de huur;
c) bij het sluiten of beëindigen van de huurovereenkomst.
6° de wijze waarop de bijzondere verhoudingsgetallen worden meegedeeld aan de administratie belast met de belasting over de toegevoegde waarde door de belastingplichtigen die ook werkzaamheden of handelingen verrichten die niet als in artikel 2 bedoelde handelingen worden aangemerkt."
[Top]
Historiek van de wijzigingen
```

### vat-code-art-49 p-ea50801f4dcfae94418523ad (context by lk-7d4e5829-4f3d-4f5d-8b7b-cf981cb12c37)

```text
Art. 49, met ingang van 11.12.2023 (actuele versie) [de inleidende zin werd gewijzigd; punt 4° werd vervangen en punt 6° werd ingevoegd (Art. 8, W 23.11.2023, B.S. 01.12.2023, pg. 111953, Numac: 2023047474)]
```

### vat-code-art-49 p-14d6c6bd6c3f4329281c9309 (context by lk-7d4e5829-4f3d-4f5d-8b7b-cf981cb12c37)

```text
Art. 49, met ingang van 01.01.1978 [het artikel werd gewijzigd (Art. 26, W 27.12.1977)]
```

### vat-code-art-49 p-4cd16e0ada7385754e5a5e1a (cited by lk-7d4e5829-4f3d-4f5d-8b7b-cf981cb12c37)

```text
Artikel 49 (actuele versie)
(De tekst van art. 49, inleidende zin werd gewijzigd; punt 4° werd vervangen en punt 6° werd ingevoegd met ingang van 11.12.2023 (Art. 8, W 23.11.2023, B.S. 01.12.2023, pg. 111953, Numac: 2023047474))
De Koning regelt de toepassing van de artikelen 45 tot 48 door […..] te bepalen :
1° het tijdstip waarop het recht op aftrek ontstaat;
2° de termijnen waarbinnen en de regelen volgens welke de aftrek plaatsheeft, berekend wordt en herzien wordt;
3° de wijze waarop de aftrek en de herziening plaatshebben en berekend worden wanneer iemand de hoedanigheid van belastingplichtige verliest of wanneer er bij een belastingplichtige enige wijziging is ingetreden in de factoren die aan de berekening van de aftrek ten grondslag hebben gelegen;
4° de wijze waarop en de mate waarin de aftrek en de herziening worden verricht overeenkomstig artikel 46, § 1, met inbegrip van de handelingen die uit het in artikel 46, § 1, bedoelde verhoudingsgetal moeten worden gesloten opdat dat niet tot ongelijkheid in de heffing van de belasting zou leiden;
5° de wijze waarop herzieningen moeten worden verricht ten aanzien van de belasting geheven van gebouwen of gedeelten van gebouwen, desgevallend met inbegrip van het bijbehorend terrein, verhuurd onder de voorwaarden van artikel 44, § 3, 2°, d):
a) bij gehele of gedeeltelijke leegstand van het gebouw of gedeelte van het gebouw;
b) bij gehele of gedeeltelijke overdracht van bedoelde gebouwen of gedeelten van gebouwen tijdens de looptijd van de huurovereenkomst en bij overdracht van de huur;
c) bij het sluiten of beëindigen van de huurovereenkomst.
6° de wijze waarop de bijzondere verhoudingsgetallen worden meegedeeld aan de administratie belast met de belasting over de toegevoegde waarde door de belastingplichtigen die ook werkzaamheden of handelingen verrichten die niet als in artikel 2 bedoelde handelingen worden aangemerkt."
[Top]
```

### vat-code-art-49 p-a7c0cc2e25f9bca5615527b5 (cited by lk-7d4e5829-4f3d-4f5d-8b7b-cf981cb12c37)

```text
Artikel 49
(De tekst van art. 49, 5°, werd ingevoegd met ingang van 01.01.2019 (Art. 7, W 14.10.2018, B.S. 25.10.2018, pg. 81448. Erratum Nederlandse tekst B.S. 30.11.2018, pg. 91362))
De Koning regelt de toepassing van de artikelen 45 tot 48 door onder meer te bepalen :
1° het tijdstip waarop het recht op aftrek ontstaat;
2° de termijnen waarbinnen en de regelen volgens welke de aftrek plaatsheeft, berekend wordt en herzien wordt;
3° de wijze waarop de aftrek en de herziening plaatshebben en berekend worden wanneer iemand de hoedanigheid van belastingplichtige verliest of wanneer er bij een belastingplichtige enige wijziging is ingetreden in de factoren die aan de berekening van de aftrek ten grondslag hebben gelegen;
4° de factoren die uit de in artikel 46, § 1, bedoelde breuk dienen te worden gesloten opdat deze niet tot ongelijkheid in de heffing van de belasting zou leiden.
5° de wijze waarop herzieningen moeten worden verricht ten aanzien van de belasting geheven van gebouwen of gedeelten van gebouwen, desgevallend met inbegrip van het bijbehorend terrein, verhuurd onder de voorwaarden van artikel 44, § 3, 2°, d):
a) bij gehele of gedeeltelijke leegstand van het gebouw of gedeelte van het gebouw;
b) bij gehele of gedeeltelijke overdracht van bedoelde gebouwen of gedeelten van gebouwen tijdens de looptijd van de huurovereenkomst en bij overdracht van de huur;
c) bij het sluiten of beëindigen van de huurovereenkomst.
[Top]
```

### vat-code-art-49 p-521e3ef2678a2240972ddcb6 (cited by lk-7d4e5829-4f3d-4f5d-8b7b-cf981cb12c37)

```text
Artikel 49
(De tekst van art. 49, 3°, werd vervangen met ingang van 01.01.2012 (Art. 54, W 28.12.2011, B.S. 30.12.2011))
De Koning regelt de toepassing van de artikelen 45 tot 48 door onder meer te bepalen :
1° het tijdstip waarop het recht op aftrek ontstaat;
2° de termijnen waarbinnen en de regelen volgens welke de aftrek plaatsheeft, berekend wordt en herzien wordt;
3° de wijze waarop de aftrek en de herziening plaatshebben en berekend worden wanneer iemand de hoedanigheid van belastingplichtige verliest of wanneer er bij een belastingplichtige enige wijziging is ingetreden in de factoren die aan de berekening van de aftrek ten grondslag hebben gelegen;
4° de factoren die uit de in artikel 46, § 1, bedoelde breuk dienen te worden gesloten opdat deze niet tot ongelijkheid in de heffing van de belasting zou leiden.
[Top]
```

### vat-code-art-49 p-9d9726dbcc47f68a956f7667 (cited by lk-7d4e5829-4f3d-4f5d-8b7b-cf981cb12c37)

```text
Artikel 49
(De tekst van art. 49, werd gewijzigd met ingang van 01.01.1978 (Art. 26, W 27.12.1977))
De Koning regelt de toepassing van de artikelen 45 tot 48 door onder meer te bepalen :
1° het tijdstip waarop het recht op aftrek ontstaat;
2° de termijnen waarbinnen en de regelen volgens welke de aftrek plaatsheeft, berekend wordt en herzien wordt;
3° de wijze waarop de aftrek en de herziening plaatshebben en berekend worden wanneer iemand de hoedanigheid van belastingplichtige verkrijgt of verliest, of wanneer een belastingplichtige een andere werkzaamheid gaat uitoefenen;
4° de factoren die uit de in artikel 46, § 1, bedoelde breuk dienen te worden gesloten opdat deze niet tot ongelijkheid in de heffing van de belasting zou leiden.
[Top]
```

### vat-code-art-53 p-fe67593fad1c912f204d1f6e (context by lk-56c2b033-175e-4bc8-89f4-5c291d49f29f)

```text
§ 1ter. De administratie belast met de belasting over de toegevoegde waarde brengt aan de belastingplichtige die gehouden is tot het indienen van de in paragraaf 1, eerste lid, 2°, bedoelde aangifte een voorstel van vervangende aangifte ter kennis, na het verstrijken van een termijn van drie maanden volgend op het aangiftetijdvak, wanneer de in paragraaf 1, eerste lid, 2°, bedoelde aangifte niet binnen de vereiste termijn werd ingediend, behalve in de volgende gevallen:
1° wanneer de belastingplichtige niet als zodanig voor btw-doeleinden is geïdentificeerd overeenkomstig artikel 50;
2° wanneer de belastingplichtige de in de paragraaf 1, eerste lid, 2°, bedoelde aangifte heeft ingediend vóór de kennisgeving van deze vervangende aangifte;
3° wanneer de rechten van de Schatkist in gevaar zijn.
Het voorstel van vervangende aangifte bedoeld in het eerste lid herneemt het hoogste verschuldigde bedrag aan belasting opgenomen in de in paragraaf 1, eerste lid, 2°, bedoelde aangiften met betrekking tot de twaalf maanden voorafgaand aan het aangiftetijdvak van de niet binnen de vereiste termijn ingediende aangifte.
Bij gebrek aan een eerder ingediende aangifte in de loop van een aangiftetijdvak dat maximaal twaalf maanden aan het aangiftetijdvak van de niet-ingediende aangifte voorafgaat, of wanneer het in het tweede lid bedoelde bedrag lager is dan 2.100 euro, legt het in het eerste lid bedoelde voorstel van vervangende aangifte het verschuldigde bedrag aan belasting vast op 2.100 euro.
Het in het eerste lid bedoelde voorstel van vervangende aangifte wordt aan de in het eerste lid bedoelde belastingplichtige ter kennis gebracht bij gewone brief, en heeft uitwerking op de derde werkdag die volgt op die waarop de brief aan de aanbieder van de universele postdienst overhandigd werd, tenzij de geadresseerde het tegendeel bewijst. Het bevat de volgende vermeldingen:
1° de vermelding "voorstel van vervangende aangifte";
2° het aangiftetijdvak waarvoor de belastingplichtige geen aangifte heeft ingediend;
3° het verschuldigde bedrag aan belasting die, al naargelang het geval, overeenstemt met:
a) het hoogste verschuldigde bedrag aan belasting opgenomen in de in het tweede lid bedoelde aangiften, wanneer dat bedrag hoger is of gelijk aan 2.100 euro;
b) 2.100 euro, bij gebrek aan in het tweede lid bedoelde aangiften of wanneer het hoogste verschuldigde bedrag aan belasting opgenomen in de in het tweede lid bedoelde aangiften lager is dan 2.100 euro;
4° de wettelijke grondslag waarop de administratie zich steunt om het bedrag van de verschuldigde belasting vast te stellen.
De in het eerste lid bedoelde belastingplichtige kan de in paragraaf 1, eerste lid, 2°, bedoelde niet ingediende aangifte indienen binnen een termijn van een maand vanaf de datum van uitwerking van de in het eerste lid bedoelde kennisgeving van het voorstel van vervangende aangifte om het voorstel van vervangende aangifte te betwisten. De indiening van die aangifte maakt een einde aan de procedure van voorstel van vervangende aangifte.
Wanneer de in het eerste lid bedoelde belastingplichtige de in het vijfde lid bedoelde aangifte niet heeft ingediend binnen de erin vermelde termijn, wordt de vervangende aangifte definitief en worden die aangifte en het verschuldigde bedrag aan belasting zoals vastgesteld in het in het eerste lid bedoelde voorstel van vervangende aangifte, aan de in het eerste lid bedoelde belastingplichtige ter kennis gebracht bij gewone brief die de in het vierde lid bedoelde vermeldingen omvat. Die kennisgeving heeft uitwerking op de derde werkdag die volgt op die waarop de brief aan de aanbieder van de universele postdienst overhandigd werd, tenzij de geadresseerde het tegendeel bewijst.
De belastingplichtige kan bezwaar indienen tegen de in het zesde lid bedoelde definitieve vervangende aangifte op het elektronische adres, binnen de termijn en volgens de modaliteiten, zoals bepaald door de Koning.
De kennisgeving van de definitieve vervangende aangifte doet geen afbreuk aan het recht van de administratie belast met de belasting over de toegevoegde waarde om de correcte toepassing na te gaan van de verschuldigde belasting ten aanzien van het aangiftetijdvak dat betrekking heeft op de vervangende aangifte en om desgevallend het bedrag ervan te corrigeren.
De in het eerste lid bedoelde belastingplichtige, voldoet zonder uitstel het in het zesde lid bedoelde verschuldigde bedrag aan belasting alsook de overeenkomstig artikel 91, § 1, eerste lid, 1° verschuldigde nalatigheidsinteresten.
```

### vat-code-art-53 p-6e56090e44a1729b2f6b7b43 (context by lk-56c2b033-175e-4bc8-89f4-5c291d49f29f, lk-76d5f678-00bd-4e93-8886-5ec0caf0b0f0)

```text
Art. 53, met ingang van 01.01.2025 [1. § 1ter, werd ingevoegd (Art. 3, W 12.03.2023, B.S. 23.03.2023, pg. 33328, Numac: 2023041020) met ingang van 01.01.2024 (Art. 21, 1° lid, W 12.03.2023). De datum van inwerkingtreding van de wet van 12.03.2023 werd met een jaar uitgesteld tot 01.01.2025 (art. 35, KB 17.12.2023, B.S. 22.12.2023, pg. 120969, Numac: 2023048329). 2. De tekst van art. 53, § 1, tweede lid, werd gewijzigd (Art. 7, W 21.03.2024, B.S. 09.04.2024, pg. 40955, Numac: 2024002757) eveneens met ingang van 01.01.2025 (Art. 26, W 21.03.2024)]
```

### vat-code-art-53 p-f4bce07e4d4a1e9671870154 (context by lk-76d5f678-00bd-4e93-8886-5ec0caf0b0f0)

```text
§ 2bis. In afwijking van paragraaf 2, eerste en vierde lid, reikt de in België gevestigde belastingplichtige, met uitsluiting van de belastingplichtigen op wie de in artikel 56 bedoelde regeling van toepassing is en van de gefailleerde belastingplichtigen ten aanzien van de activiteit waarvoor ze failliet zijn verklaard, aan zijn medecontractant een gestructureerde elektronische factuur uit of laat hij in zijn naam en voor zijn rekening, door zijn medecontractant of door een derde, een dergelijke factuur uitreiken:
1° wanneer hij, onder zijn krachtens artikel 50, § 1, eerste lid, 1°, toegekende btw-identificatienummer of, in geval van een btw-eenheid in de zin van artikel 4, § 2, onder het krachtens artikel 50, § 1, eerste lid, 6°, aan één van zijn leden toegekende sub-btw-identificatienummer, andere leveringen van goederen of diensten verricht dan die die krachtens artikel 44 zijn vrijgesteld, voor:
a) ofwel, een belastingplichtige die voor die handeling zijn btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 1° of 3°,moet meedelen overeenkomstig artikel 53quater, § 1, eerste lid;
b) ofwel, een btw-eenheid in de zin van artikel 4, § 2, wanneer één van haar leden voor die handeling zijn sub-btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 6°, moet meedelen overeenkomstig artikel 53quater, § 4, eerste lid;
2° wanneer de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handelingen bedoeld in de bepaling onder 1° krachtens de artikelen 17, § 1, derde lid, en § 4, en artikel 22bis, § 1, derde lid, en § 4.".
De in het eerste lid bedoelde facturen beantwoorden aan de door de Koning vastgelegde normen inzake semantiek, syntaxis en wijze van overdracht. De in het eerste lid bedoelde belastingplichtige die gehouden is tot het uitreiken van een gestructureerde elektronische factuur mag van die normen afwijken mits akkoord tussen de betrokken partijen en op voorwaarde dat hij de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU in acht neemt.
Ieder document dat wijzigingen aanbrengt in en specifiek en ondubbelzinnig verwijst naar de oorspronkelijke in het eerste en het tweede lid bedoelde factuur geldt als gestructureerde elektronische factuur en wordt uitgereikt in hetzelfde formaat als de oorspronkelijke factuur.
De uitreiking, overeenkomstig het eerste lid, van een gestructureerde elektronische factuur door de medecontractant, in naam en voor rekening van de leverancier of dienstverrichter, wordt enkel toegestaan op voorwaarde dat er een voorafgaandelijk akkoord is tussen beide partijen en dat iedere factuur het voorwerp uitmaakt van een procedure van aanvaarding door de belastingplichtige die de levering van het goed of de dienst verricht.
De bestemmeling van een overeenkomstig deze paragraaf uitgereikte gestructureerde elektronische factuur, die overeenkomstig artikel 50, § 1, eerste lid, 1° of 3°, voor btw-doeleinden is geïdentificeerd:
1° is in staat, zelf of via een derde in zijn naam en voor zijn rekening, die factuur te ontvangen in het formaat waarin ze werd uitgereikt;
2° kan geen beroep doen op het bepaalde in paragraaf 2, vierde lid.
De in het eerste lid bedoelde belastingplichtige is er niet toe gehouden een gestructureerde elektronische factuur uit te reiken of te laten uitreiken wanneer de bestemmeling van die in deze paragraaf bedoelde gestructureerde elektronische factuur om technische redenen niet in staat is om die factuur zelf of via een derde in zijn naam en voor zijn rekening te ontvangen. De in het eerste lid bedoelde belastingplichtige blijft in dat geval echter onderworpen aan de verplichting om een factuur uit te reiken overeenkomstig paragraaf 2.
```

### vat-code-art-53 p-357ac86d2ae359237d293e2f (cited by lk-76d5f678-00bd-4e93-8886-5ec0caf0b0f0)

```text
§ 3. In het kader van een btw-eenheid in de zin van artikel 4, § 2, is het lid dat goederen of diensten verschaft aan een ander lid ertoe gehouden een bijzonder stuk uit te reiken aan dat lid en een kopie daarvan op te stellen of ervoor te zorgen dat in zijn naam en voor zijn rekening, door het lid in zijn hoedanigheid van medecontractant of door een derde dergelijke stukken worden uitgereikt of opgesteld, als de in paragraaf 2 of 2bis bedoelde factuur niet werd uitgereikt.
De in paragraaf 2, tweede lid, bedoelde voorwaarden zijn van toepassing wanneer het in het eerste lid bedoelde stuk wordt uitgereikt door de medecontractant in naam en voor rekening van het lid dat de goederen levert of de diensten verricht.
De in paragraaf 2bis, tweede tot en met vierde lid, bedoelde voorwaarden zijn van toepassing op de in het eerste lid bedoelde facturen en bijzondere stukken wanneer een gestructureerde elektronische factuur had moeten worden uitgereikt overeenkomstig paragraaf 2bis, eerste lid, als de bestemmeling van de factuur geen lid was geweest van dezelfde btw-eenheid in de zin van artikel 4, § 2.
De Koning kan andere verplichtingen bepalen om de juiste heffing van de belasting te waarborgen en om de fraude te vermijden.
[Top]
```

### vat-code-art-53 p-cc2b1ccc557d712b920b4e0c (context by lk-76d5f678-00bd-4e93-8886-5ec0caf0b0f0)

```text
Artikel 53
(De tekst van art. 53, § 2, eerste lid, inleidende zin wordt vervangen; § 2bis wordt ingevoegd en § 3 wordt vervangen (Art. 3, W 06.02.2024, B.S. 20.02.2024, pg. 24025, Numac: 2024001635) met ingang van 01.01.2026 (Art. 6, eerste lid, W 06.02.2024).
```

### vat-code-art-53 p-465c507cea3f90ba25c426cc (context by lk-76d5f678-00bd-4e93-8886-5ec0caf0b0f0)

```text
§ 2. De belastingplichtige die andere leveringen van goederen of diensten verricht dan die welke krachtens artikel 44 zijn vrijgesteld en andere dan die welke bedoeld zijn in artikel 135, lid 1, punten a) tot g) van richtlijn 2006/112/EG, dient een factuur uit te reiken aan zijn medecontractant en een kopie ervan op te stellen of ervoor te zorgen dat in zijn naam en voor zijn rekening, door zijn medecontractant of een derde een factuur wordt uitgereikt en een kopie daarvan wordt opgesteld :
1° wanneer hij een levering van goederen of een dienst heeft verricht voor een belastingplichtige of een niet-belastingplichtige rechtspersoon;
2° wanneer hij een levering van goederen heeft verricht bedoeld in artikel 15, §§ 1, 2 of 2bis, voor elke niet-belastingplichtige natuurlijke persoon, behalve wanneer hij gebruikmaakt van de bijzondere regeling bedoeld in titel XII, hoofdstuk 6, afdeling 3, van de richtlijn 2006/112/EG;
3° wanneer hij een levering van goederen, zoals bedoeld in artikel 39bis, eerste lid, 2°, heeft verricht voor elke niet-belastingplichtige persoon;
4° wanneer de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handeling, bij toepassing van de artikelen 17, § 1, derde lid en § 4 en 22bis, § 1, derde lid, § 2, tweede lid en § 4, vooraleer een levering van een goed of een dienst bedoeld in 1° en 2°, wordt verricht.
De uitreiking van facturen door de medecontractant, in naam en voor rekening van de leverancier of de dienstverrichter, wordt toegestaan op voorwaarde dat er een voorafgaandelijk akkoord is tussen beide partijen en dat iedere factuur het voorwerp uitmaakt van een procedure van aanvaarding door de belastingplichtige die de levering van het goed of de dienst verricht.
Ieder document dat wijzigingen aanbrengt in en specifiek en ondubbelzinnig verwijst naar de oorspronkelijke factuur geldt als factuur.
Het gebruik van een elektronische factuur is toegestaan mits aanvaarding door de afnemer.
De Koning kan aan de belastingplichtigen de verplichting opleggen een factuur uit te reiken voor de leveringen van goederen of dienstverrichtingen, andere dan deze bedoeld in het eerste lid.
```

### vat-code-art-53 p-27d95ba32baf843d295a5716 (cited by lk-76d5f678-00bd-4e93-8886-5ec0caf0b0f0)

```text
§ 3. In het kader van een btw-eenheid in de zin van artikel 4, § 2, is het lid dat goederen of diensten verschaft aan een ander lid ertoe gehouden een bijzonder stuk uit te reiken aan dat lid en een kopie daarvan op te stellen of ervoor te zorgen dat in zijn naam en voor zijn rekening, door het lid in zijn hoedanigheid van medecontractant of door een derde dergelijke stukken worden uitgereikt of opgesteld, als de in paragraaf 2 bedoelde factuur niet werd uitgereikt.
De in paragraaf 2, tweede lid, bedoelde voorwaarden zijn van toepassing wanneer het in het eerste lid bedoelde stuk wordt uitgereikt door de medecontractant in naam en voor rekening van het lid dat de goederen of de diensten verschaft.
De Koning kan andere verplichtingen bepalen om de juiste heffing van de belasting te waarborgen en om de fraude te vermijden.
(*) Ten aanzien van de in artikel 53, § 1, eerste lid, 2°, van het Wetboek van de belasting over de toegevoegde waarde bedoelde aangiften waarvan de uiterste indieningsdatum vóór 1 januari 2024 valt en die op 1 januari 2024 nog niet het voorwerp uitgemaakt hebben van een definitieve rechtzetting, kan de administratie belast met de belasting over de toegevoegde waarde de in artikel 53, § 1ter, van hetzelfde Wetboek bedoelde procedure toepassen dan wel de procedure die van toepassing was overeenkomstig de vigerende bepalingen vóór de inwerkingtreding van deze wet [oorspronkelijk 01.01.2024] (Art. 21, 2° lid, W 12.03.2023). De datum van inwerkingtreding van de wet van 12.03.2023 werd met een jaar uitgesteld tot 01.01.2025 (art. 35, KB 17.12.2023, B.S. 22.12.2023, pg. 120969, Numac: 2023048329)
[Top]
```

### vat-code-art-53 p-3e2fafca7a694cebcd38b2cd (context by lk-76d5f678-00bd-4e93-8886-5ec0caf0b0f0)

```text
Artikel 53
(De tekst van art. 53, § 2, eerste lid, 2°, werd gewijzigd (Art. 21, W 27.12.2021, B.S. 31.12.2021 - Ed. 2, pg. 127779, Numac: 2021034489) met ingang van 01.01.2022 (Art. 22, W 27.12.2021))
```

