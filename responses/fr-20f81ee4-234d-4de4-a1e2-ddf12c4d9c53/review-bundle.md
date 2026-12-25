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
  "seconds": 15.8,
  "detail": "run by the remote factory executor at e52387fa01e17a128ec450176d629bf0f83edfe6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.7,
  "detail": "run by the remote factory executor at e52387fa01e17a128ec450176d629bf0f83edfe6"
 }
]
```

## lk-220870bc-dd98-4463-8418-340da28c6e86

- inputSha256: `fe11f41588271725e9a52596f0a74a7fbf379bbd822f4525ee27cf7bb5554787`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-78bc76eedd9c834497c1448d (context), flemish-heritage-government-decree-2014/p-3a22c9fe35168d6061fd595d (cited), flemish-heritage-government-decree-2014/p-96a7a86c085652d1ffc5e498 (context), flemish-heritage-government-decree-2014/p-8206755bd00c21209306e2af (context), flemish-heritage-government-decree-2014/p-1d4e1708303a07c48419d413 (cited), flemish-heritage-government-decree-2014/p-0fd1508f81da67b19dbf755f (context), flemish-heritage-government-decree-2014/p-9c48b2235859a31d683b88d8 (context), flemish-heritage-government-decree-2014/p-292410884955fab14f0c7f0c (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-ef22941f26e87e0ccd86ac9a (context), flemish-heritage-local-policy-amendment-2022-09-02/p-4307bba4e6b3180e441d2cee (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-d4e0a5aac38050c91ea89027 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-0eefb82614809b2ef57333d2 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-f7d867b6e6d497f3834b8af2 (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-b699a71b0a1e79c1537ffc8a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-220870bc-dd98-4463-8418-340da28c6e86","kind":"deadline","title":"Subsidised heritage municipality: yearly financial report on the use of the cooperation-agreement subsidy by 30 April","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3a22c9fe35168d6061fd595d","versionId":"1456008","versionStart":"2023-01-01","quote":"Het agentschap oefent het jaarlijkse toezicht uit op de aanwending van de subsidie en kan hiervoor alle initiatieven nemen die het nodig acht."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3a22c9fe35168d6061fd595d","versionId":"1456008","versionStart":"2023-01-01","quote":"Met het oog op het toezicht, vermeld in het eerste lid, dient de erkende onroerenderfgoedgemeente een financiële rapportering in bij het agentschap uiterlijk op 30 april."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1d4e1708303a07c48419d413","versionId":"1455999","versionStart":"2023-01-01","quote":"Om gesubsidieerd te worden in het kader van een samenwerkingsovereenkomst moet een gemeente erkend zijn overeenkomstig artikel 3.2.4."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-292410884955fab14f0c7f0c","versionId":"1455997","versionStart":"2023-01-01","quote":"een subsidie toekennen aan een erkende onroerenderfgoedgemeente in het kader van een samenwerkingsovereenkomst."},{"id":"e5","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-4307bba4e6b3180e441d2cee","quote":"Dit besluit treedt in werking op 1 januari 2023, met uitzondering van:"},{"id":"e6","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-f7d867b6e6d497f3834b8af2","quote":"wordt een onderafdeling 3, die bestaat uit artikel 10.1.29 tot en met 10.1.42, toegevoegd, die luidt als volgt:"}],"actor":{"text":"Recognised heritage municipality that receives a subsidy under a cooperation agreement","evidenceIds":["e1","e2","e4"]},"action":{"text":"Submit a financial report to the agency for its yearly supervision of the use of the subsidy.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The municipality receives a subsidy under a cooperation agreement. Recognition is a condition for that subsidy; the report serves the supervision of its use.","evidenceIds":["e1","e2","e3","e4"]}],"timing":[{"text":"By 30 April at the latest.","evidenceIds":["e2"]}],"limitations":["Draft reading of archived Article 10.1.40. (Codex version 1456008; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The subsidy condition follows from the purpose of the report (supervision of the use of the subsidy); the second paragraph itself names only the recognised municipality. The article does not say which financial year the report covers. The yearly report for the evaluation of the agreement (Article 10.1.41) is a separate duty.","Negative scenario: a recognised heritage municipality without a subsidy has no subsidy whose use can be supervised, so this record does not state a report duty for it.","LR5 improvement 2026-12-23: subsidy condition, purpose of the supervision and deadline made explicit (review claude-20261223-rv16b, package lp-b66b36060381a050959c1fb3)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Art. 63 of the Flemish Government decree of 2 September 2022 added arts. 10.1.29 to 10.1.42, and under art. 94 it entered into force on 1 January 2023. The subsidy scheme for heritage municipalities in these articles is new from that date. The first report could fall due only after a first subsidy; the text does not say which year it covers."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-3d025e88-6a6d-4030-a982-7ca43277b72e

- inputSha256: `768318dfaa98e1fb5b5fac611a4b86ce4eea12f022e698172baf57fc09e0eb0b`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-88d1ea528aeab3aa6e4a394b (context), flemish-heritage-government-decree-2014/p-09a3ae04210ae970cfde3361 (cited), flemish-heritage-government-decree-2014/p-d1c40e98803deaf7add4df47 (context), flemish-heritage-government-decree-2014/p-92786868a0052424e84000c9 (context), flemish-heritage-government-decree-2014/p-85d41d0c735a9dffb9b88126 (cited), flemish-heritage-government-decree-2014/p-9a35cbd4771ae8af9758125d (context), flemish-heritage-local-policy-amendment-2022-09-02/p-ef22941f26e87e0ccd86ac9a (context), flemish-heritage-local-policy-amendment-2022-09-02/p-4307bba4e6b3180e441d2cee (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-d4e0a5aac38050c91ea89027 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-d29a5e78a696545d82768f07 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-a3d6cf2a6c380f3082b19468 (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-130bdc0a47aa27db63465d6e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3d025e88-6a6d-4030-a982-7ca43277b72e","kind":"financial","title":"Heritage depot subsidy base and adjustment criteria","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-09a3ae04210ae970cfde3361","versionId":"1455993","versionStart":"2023-01-01","quote":"De subsidie bevat personeelsmiddelen voor eigen personeel."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-09a3ae04210ae970cfde3361","versionId":"1455993","versionStart":"2023-01-01","quote":"De jaarlijkse basissubsidie bedraagt minstens 85.000 euro en wordt vermeerderd met een bedrag dat is gekoppeld aan de volgende criteria, met als referentiedatum 1 januari van het jaar waarin de ontvankelijke subsidieaanvraag is goedgekeurd:"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-09a3ae04210ae970cfde3361","versionId":"1455993","versionStart":"2023-01-01","quote":"1° het aantal inwoners, ingeschreven in het bevolkingsregister van de gemeenten die deel uitmaken van het gebied waar het onroerenderfgoeddepot zijn receptieve diensten verleent;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-09a3ae04210ae970cfde3361","versionId":"1455993","versionStart":"2023-01-01","quote":"2° de oppervlakte van het gebied waar het onroerenderfgoeddepot zijn receptieve diensten verleent;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-09a3ae04210ae970cfde3361","versionId":"1455993","versionStart":"2023-01-01","quote":"3° de grootte van de collectie."},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-09a3ae04210ae970cfde3361","versionId":"1455993","versionStart":"2023-01-01","quote":"De minister stelt de eenheidsprijzen per criterium vast."},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-85d41d0c735a9dffb9b88126","versionId":"1255548","versionStart":"2015-01-01","quote":"een subsidie toekennen aan een erkend onroerenderfgoeddepot in het kader van een samenwerkingsovereenkomst."},{"id":"e8","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-4307bba4e6b3180e441d2cee","quote":"Dit besluit treedt in werking op 1 januari 2023, met uitzondering van:"},{"id":"e9","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-a3d6cf2a6c380f3082b19468","quote":"\"De subsidie bevat personeelsmiddelen voor eigen personeel\"."}],"actor":{"text":"Recognised heritage depot that receives a subsidy under a cooperation agreement","evidenceIds":["e1","e2","e7"]},"action":{"text":"The yearly base subsidy is at least EUR 85,000, increased by an amount linked to the number of inhabitants and the area of the territory served and to the size of the collection. The subsidy includes staff funds for own personnel.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The minister sets the unit price per criterion.","evidenceIds":["e6"]}],"timing":[{"text":"Reference date for the criteria: 1 January of the year in which the admissible subsidy application is approved.","evidenceIds":["e2"]}],"quantities":[{"text":"Base: at least EUR 85,000 per year, before indexation.","evidenceIds":["e2"]},{"text":"Criteria: (1) inhabitants registered in the population registers of the municipalities in the territory where the depot provides its receptive services; (2) the area of that territory; (3) the size of the collection.","evidenceIds":["e3","e4","e5"]}],"limitations":["Draft reading of archived Article 10.1.24. (Codex version 1455993; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The ministerial decree with the unit prices per criterion is not archived, so the increase above EUR 85,000 is UNKNOWN and cannot be calculated.","The yearly indexation (Article 10.1.43, first paragraph) is in lk-c80a9f6e-c292-4ed7-a8f1-ff0d5b214e1c.","LR5 improvement 2026-12-23: reference date, third criterion and ministerial unit prices added with quotations; indexation record linked (review claude-20261223-rv16b, package lp-b66b36060381a050959c1fb3)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1","e2","e6","e8","e9"],"note":"Art. 59 of the Flemish Government decree of 2 September 2022 replaced the first paragraph of art. 10.1.24 (staff funds), and under art. 94 it entered into force on 1 January 2023. It did not touch the base amount and the criteria in the second paragraph, so these may have applied earlier. The archive has no transitional rule for cooperation agreements that were already running."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-4b7061ce-1e20-47db-91bf-c7077c9bbc57

- inputSha256: `f645f1b6233ea3dd1e6c0180e04d9ba52d6d106a0450cbf97b88c8c8d34a667a`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-09a3ae04210ae970cfde3361 (context), flemish-heritage-government-decree-2014/p-d1c40e98803deaf7add4df47 (cited), flemish-heritage-government-decree-2014/p-75b805081738a7dd016d9f15 (cited), flemish-heritage-government-decree-2014/p-9c48b2235859a31d683b88d8 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-ef22941f26e87e0ccd86ac9a (context), flemish-heritage-local-policy-amendment-2022-09-02/p-4307bba4e6b3180e441d2cee (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-d4e0a5aac38050c91ea89027 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-a3d6cf2a6c380f3082b19468 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-130bdc0a47aa27db63465d6e (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-7061a4adacb34bc3bfc54382 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4b7061ce-1e20-47db-91bf-c7077c9bbc57","kind":"financial","title":"Heritage depot annual advance and balance","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d1c40e98803deaf7add4df47","versionId":"1455994","versionStart":"2023-01-01","quote":"De subsidie wordt gedurende de looptijd van de samenwerkingsovereenkomst jaarlijks beschikbaar gesteld in de vorm van een voorschot en een saldo:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d1c40e98803deaf7add4df47","versionId":"1455994","versionStart":"2023-01-01","quote":"1° een voorschot van 80 % van het jaarlijkse subsidiebedrag wordt uitbetaald uiterlijk op 1 april van het lopende werkingsjaar;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d1c40e98803deaf7add4df47","versionId":"1455994","versionStart":"2023-01-01","quote":"2° een saldo van het jaarlijkse subsidiebedrag wordt uitbetaald na de uitvoering van het jaarlijks toezicht op de aanwending van de subsidie, vermeld in artikel 10.1.26, op basis van verantwoorde kosten."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-75b805081738a7dd016d9f15","versionId":"1455995","versionStart":"2023-01-01","quote":"Als er bij het jaarlijkse toezicht ernstige tekortkomingen worden vastgesteld, wordt het saldo niet of slechts gedeeltelijk uitbetaald."},{"id":"e5","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-4307bba4e6b3180e441d2cee","quote":"Dit besluit treedt in werking op 1 januari 2023, met uitzondering van:"},{"id":"e6","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-130bdc0a47aa27db63465d6e","quote":"1° in punt 1° wordt de zinsnede \"70%\" vervangen door de zinsnede \"80%\";"}],"actor":{"text":"Subsidised heritage depot, as recipient of the payments; the article does not name the paying authority","evidenceIds":["e1","e2","e3"]},"action":{"text":"Receives the yearly subsidy, during the term of the cooperation agreement, as an advance of 80% of the yearly amount and a balance on the basis of substantiated costs.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"If the yearly supervision finds serious shortcomings, the balance is not paid or only partly paid (Article 10.1.26, last paragraph).","evidenceIds":["e4"]}],"timing":[{"text":"Advance: by 1 April of the current operating year at the latest.","evidenceIds":["e2"]},{"text":"Balance: after the yearly supervision of the use of the subsidy under Article 10.1.26.","evidenceIds":["e3"]}],"quantities":[{"text":"Advance: 80% of the yearly subsidy amount.","evidenceIds":["e2"]}],"limitations":["Draft reading of archived Article 10.1.25. (Codex version 1455994; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The text does not define serious shortcomings and sets no date for the payment of the balance.","LR5 improvement 2026-12-23: refusal or reduction of the balance after serious shortcomings added; the recipient distinguished from the unnamed payer (review claude-20261223-rv16b, package lp-b66b36060381a050959c1fb3)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Art. 60 of the Flemish Government decree of 2 September 2022 raised the advance in art. 10.1.25 from 70% to 80%, and under art. 94 it entered into force on 1 January 2023. The advance was therefore lower before this date. The archive has no transitional rule for cooperation agreements that were already running."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-4ee68fb6-1d3a-42f8-b9e6-77b90ec31a60

- inputSha256: `ec1076709f0f763cf08a114b72baa488cdefed44de92ffdc67974b82a3035e20`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-ceb0692427a7f212f24e3c8b (context), flemish-heritage-government-decree-2014/p-27be64831982b30a913b27e0 (cited), flemish-heritage-government-decree-2014/p-3666e905fdaa5f47c6426334 (context), flemish-heritage-permits-premiums-amendment-2020-12-11/p-0803f2502c0a2722d2e7e2cc (cited), flemish-heritage-permits-premiums-amendment-2020-12-11/p-bcaa6be0288119ae01709398 (cited), flemish-heritage-permits-premiums-amendment-2020-12-11/p-230c05153d14bf927fd196b2 (context), flemish-heritage-permits-premiums-amendment-2020-12-11/p-45620aea6c9e4784f608cb2c (context), flemish-heritage-permits-premiums-amendment-2020-12-11/p-f3f971fba217c0b2db4104ca (cited), flemish-heritage-permits-premiums-amendment-2020-12-11/p-c9447da96a385cf6d9cb42f6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4ee68fb6-1d3a-42f8-b9e6-77b90ec31a60","kind":"threshold","title":"Archived standard heritage premium annual and five-year limits","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-27be64831982b30a913b27e0","versionId":"1413721","versionStart":"2020-12-15","quote":"Er kan in hetzelfde kalenderjaar voor hetzelfde beschermde goed, hetzelfde erfgoedlandschap, of een deel ervan dat een opzichzelfstaand geheel vormt, hoogstens één erfgoedpremie aangevraagd worden volgens de standaardprocedure op voorwaarde dat het totaalbedrag van de aanvaarde kostenramingen van de werken of diensten waarvoor een erfgoedpremie volgens de standaardprocedure wordt aangevraagd in een periode van vijf opeenvolgende jaren niet meer dan 500.000 euro is."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-27be64831982b30a913b27e0","versionId":"1413721","versionStart":"2020-12-15","quote":"In afwijking van het eerste lid kan een premienemer in hetzelfde kalenderjaar voor werken of diensten aan hetzelfde beschermde cultuurhistorisch landschap, hetzelfde erfgoedlandschap, of een deel ervan dat een opzichzelfstaand geheel vormt, in aanmerking komen voor twee erfgoedpremies volgens de standaardprocedure"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-27be64831982b30a913b27e0","versionId":"1413721","versionStart":"2020-12-15","quote":"Als blijkt dat het totaalbedrag van de gezamenlijke aanvaarde kostenramingen vermeld in het eerste en tweede lid meer dan 500.000 euro is, zal de aanvaarde kostenraming van de laatst aangevraagde erfgoedpremie volgens de standaardprocedure verlaagd worden."},{"id":"e4","sourceId":"flemish-heritage-permits-premiums-amendment-2020-12-11","passageId":"p-bcaa6be0288119ae01709398","quote":"Dit besluit treedt in werking op de dag van de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e5","sourceId":"flemish-heritage-permits-premiums-amendment-2020-12-11","passageId":"p-f3f971fba217c0b2db4104ca","quote":"Ontvankelijke premieaanvragen, ingediend vóór de datum van inwerkingtreding van dit besluit, worden behandeld conform de regels die golden voorafgaand aan die datum."},{"id":"e6","sourceId":"flemish-heritage-permits-premiums-amendment-2020-12-11","passageId":"p-0803f2502c0a2722d2e7e2cc","quote":"worden enkel aanvragen voor premies volgens de standaardprocedure vanaf de inwerkingtreding van dit besluit in rekening gebracht."}],"actor":{"text":"Applicant for standard-procedure heritage premium","evidenceIds":["e1","e2","e3"]},"action":{"text":"For the same protected property, heritage landscape or independent part, at most one standard-procedure heritage premium may be applied for in the same calendar year, subject to the EUR 500,000 total accepted cost-estimate ceiling over five consecutive years; reduce the accepted cost estimate of the last application if the combined amount exceeds the ceiling.","evidenceIds":["e1","e3"]},"exceptions":[{"text":"For works or services on the same protected cultural-historical landscape, heritage landscape or independent part, a beneficiary may qualify for two standard-procedure premiums in one calendar year, subject to the same EUR 500,000 aggregate accepted cost-estimate ceiling over five consecutive years.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"Generally one application per calendar year; accepted cost estimates not exceeding EUR 500,000 over five consecutive years; latest accepted estimate reduced if exceeded. Not a current entitlement.","evidenceIds":["e1","e2","e3"]}],"limitations":["Unreviewed research from archived Art. 11.2.14; version 1413721 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-20c98630f5e8c42b5c9dd62109c0a5ff. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","The ceiling is on accepted cost estimates, not the amount of premiums actually paid."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-12-15","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Start of the archived version of art. 11.2.14, replaced by art. 19 of the Flemish Government decree of 11 December 2020. That decree entered into force on the day of its publication (art. 76), which the Codex shows as 15 December 2020. Admissible applications filed earlier follow the older rules (art. 73), and only standard-procedure applications from the entry into force count towards the EUR 500,000 (art. 75)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-81c25356-4c21-4aab-9a77-9875111d1d4f

- inputSha256: `052cb90ec0cf1a24ce1e23be71b434230d5c3c9a77accd972e4dfddc16517749`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-d9a2cba640566331b10c008a (cited), flemish-heritage-government-decree-2014/p-4cc720d16bdf288ec3e83d65 (cited), flemish-heritage-government-decree-2014/p-3af2591d9175b9e3374a1020 (context), flemish-heritage-government-decree-2014/p-7eceecaddcf1ae61c5292ef5 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-ce46be4facd1c609f4b68412 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-60af0d4f696b2d05997e535a (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-8d3fc0bc3a7ad6aa5254d4c0 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-ef22941f26e87e0ccd86ac9a (context), flemish-heritage-local-policy-amendment-2022-09-02/p-4307bba4e6b3180e441d2cee (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-d4e0a5aac38050c91ea89027 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-81c25356-4c21-4aab-9a77-9875111d1d4f","kind":"financial","title":"Premium for archaeological investigation of human inhumation remains: 60% of the amount from the ministerial variables, only from EUR 25,000 and up to EUR 500,000","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4cc720d16bdf288ec3e83d65","versionId":"1456027","versionStart":"2023-01-01","quote":"De premie voor archeologisch onderzoek van menselijke inhumatieresten wordt berekend door de variabelen die overeenstemmen met het uitgevoerde onderzoek van menselijke inhumatieresten, toe te passen en dat bedrag te vermenigvuldigen met 60%."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4cc720d16bdf288ec3e83d65","versionId":"1456027","versionStart":"2023-01-01","quote":"De minister stelt de variabelen, vermeld in het eerste lid, vast. Om de premie voor archeologisch onderzoek van menselijke inhumatieresten te berekenen, zijn de variabelen van toepassing die gelden op het moment van de aanvang van de archeologische opgraving."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4cc720d16bdf288ec3e83d65","versionId":"1456027","versionStart":"2023-01-01","quote":"De premie voor archeologisch onderzoek van menselijke inhumatieresten bedraagt maximaal 500.000 euro."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d9a2cba640566331b10c008a","versionId":"1456026","versionStart":"2023-01-01","quote":"Voor archeologische opgravingen bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet kan een premie voor archeologisch onderzoek van menselijke inhumatieresten worden toegekend als aan al de volgende voorwaarden is voldaan:"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d9a2cba640566331b10c008a","versionId":"1456026","versionStart":"2023-01-01","quote":"1° de archeologische opgraving moet uitgevoerd zijn overeenkomstig het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit, de code van goede praktijk en de omschrijving in de archeologienota of nota waarvan akte genomen is;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d9a2cba640566331b10c008a","versionId":"1456026","versionStart":"2023-01-01","quote":"2° de premienemer mag de laatste tien jaar bij definitieve gerechtelijke of bestuurlijke beslissing niet schuldig bevonden zijn aan deelname aan een inbreuk of een misdrijf als vermeld in het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten, het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium, het decreet van 16 april 1996 betreffende de landschapszorg, het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit of erfgoedwetgeving van een lidstaat van de Europese Unie;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d9a2cba640566331b10c008a","versionId":"1456026","versionStart":"2023-01-01","quote":"3° het bedrag van de premie dat is berekend conform artikel 11.11.4 van dit besluit, op basis van het uitgevoerde onderzoek van menselijke inhumatieresten, bedraagt minstens 25.000 euro."},{"id":"e8","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-60af0d4f696b2d05997e535a","quote":"Archeologisch onderzoek van menselijke inhumatieresten komt alleen in aanmerking voor de premie vermeld in artikel 11.11.1 van het Onroerenderfgoedbesluit van 16 mei 2014 als het veldwerk van dat onderzoek aanvangt na 1 januari 2023."},{"id":"e9","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-4307bba4e6b3180e441d2cee","quote":"Dit besluit treedt in werking op 1 januari 2023, met uitzondering van:"}],"actor":{"text":"Authority calculating human inhumation remains research premium","evidenceIds":["e1","e2","e3"]},"action":{"text":"Applies the variables that match the investigation carried out, as fixed by the minister and in force when the archaeological excavation started, and multiplies the result by 60%. The premium is at most EUR 500,000. A calculated premium below EUR 25,000 gives no premium.","evidenceIds":["e1","e2","e3","e4","e7"]},"conditions":[{"text":"The excavation belongs to a project within the scope of Article 5.4.1 of the Heritage Decree.","evidenceIds":["e4"]},{"text":"The calculated amount of the premium is at least EUR 25,000.","evidenceIds":["e4","e7"]},{"text":"The excavation was carried out in accordance with the Heritage Decree of 12 July 2013, the government decree, the code of good practice and the description in the archaeology note or note of which formal notice was taken.","evidenceIds":["e4","e5"]},{"text":"In the last ten years the beneficiary was not found guilty, by a final judicial or administrative decision, of taking part in an infringement or offence under the heritage legislation listed in Article 11.11.2, 2°, or under the heritage legislation of a Member State of the European Union.","evidenceIds":["e4","e6"]},{"text":"The fieldwork of the investigation starts after 1 January 2023 (Article 88 of the Flemish Government decree of 2 September 2022).","evidenceIds":["e8"]}],"quantities":[{"text":"Rate: 60% of the amount that follows from the variables.","evidenceIds":["e1"]},{"text":"Minimum calculated premium: EUR 25,000 (inclusive).","evidenceIds":["e7"]},{"text":"Maximum premium: EUR 500,000.","evidenceIds":["e3"]}],"limitations":["Draft reading of archived Article 11.11.3. (Codex version 1456027; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","Article 11.11.2, 3°, refers for the calculation to Article 11.11.4, but the calculation is in Article 11.11.3; Article 11.11.4 is about other public contributions. The reference is read here as meaning Article 11.11.3. This is an interpretation.","The ministerial decision that fixes the variables is not archived, so the amounts behind the calculation are UNKNOWN. The premium also depends on the available budget (Article 11.11.1). The limit of one premium per compulsory investigation is in lk-21b7f3cc-fb84-4353-8755-f368fdf153d8.","Negative scenario: a calculated premium of EUR 24,000 gives no premium.","LR5 improvement 2026-12-23: the EUR 25,000 minimum, the other cumulative conditions of Article 11.11.2 and the start date of Article 88 added (review claude-20261223-rv2a, package lp-2d95b02d727979f345a396ac)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1","e2","e3","e4","e8","e9"],"note":"Art. 78 of the Flemish Government decree of 2 September 2022 added arts. 11.11.1 to 11.11.9, and under art. 94 it entered into force on 1 January 2023. The premium did not exist before. Under art. 88 it covers only investigations whose fieldwork starts after 1 January 2023, so the first cases come after this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-a648c473-f87d-4f95-9904-21f54f3528fe

- inputSha256: `2b5d90dacb9e669b86a9b680ad63d26ea85020051eb3860079e48c44dd6af83e`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-820345ccf8b2d808f58f2cd6 (context), flemish-heritage-government-decree-2014/p-efe9cf2492bb78ddb18ec208 (cited), flemish-heritage-government-decree-2014/p-cbb746f23df7306ca7cdea96 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a648c473-f87d-4f95-9904-21f54f3528fe","kind":"threshold","title":"One excessive excavation cost premium per compulsory excavation","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-efe9cf2492bb78ddb18ec208","versionId":"1278865","versionStart":"2016-01-01","quote":"In het kader van een verplicht uit te voeren archeologische opgraving kan hoogstens één premie voor buitensporige opgravingskosten toegekend worden."}],"actor":{"text":"Applicant for compulsory archaeological excavation premium","evidenceIds":["e1"]},"action":{"text":"At most one excessive excavation cost premium may be awarded for a compulsory excavation.","evidenceIds":["e1"]},"quantities":[{"text":"At most one premium.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Art. 11.7.6; version 1278865 (2016-01-01T00:00:00 to ?); batch P1-015 package rq-970ceca8982c51b05d3463c37bb52ab4. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-01-01","evidenceIds":["e1"],"note":"Start of the archived version of art. 11.7.6 of the Government decree of 16 May 2014, the only article quoted. The act that inserted it is not archived. The Codex shows the archaeology rules on compulsory excavations of the Heritage Decree only from later dates, so the first awards may have come later."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710

- inputSha256: `269485c9ad98942b5b55c4963bbe72febb856e4a6beabac47c2dac72c454b1c9`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-dfd527d85eb22ef07f06cfcd (cited), flemish-heritage-government-decree-2014/p-fcd64420a76bc80ae93d2bda (cited), flemish-heritage-government-decree-2014/p-605529a659812006b0cb54e0 (context), flemish-heritage-government-decree-2014/p-dc6ebc0dd3e5545dd9f1eda1 (context), flemish-heritage-government-decree-2014/p-fd556e00dc9b31e175109d85 (context), flemish-heritage-government-decree-2014/p-f6e80181ad0c2f1d712c3fef (cited), flemish-heritage-government-decree-2014/p-e1b1e708a57b1e7d67d86582 (context), flemish-heritage-permits-premiums-amendment-2020-12-11/p-0803f2502c0a2722d2e7e2cc (context), flemish-heritage-permits-premiums-amendment-2020-12-11/p-bcaa6be0288119ae01709398 (cited), flemish-heritage-permits-premiums-amendment-2020-12-11/p-230c05153d14bf927fd196b2 (context), flemish-heritage-permits-premiums-amendment-2020-12-11/p-45620aea6c9e4784f608cb2c (context), flemish-heritage-permits-premiums-amendment-2020-12-11/p-f3f971fba217c0b2db4104ca (cited), flemish-heritage-permits-premiums-amendment-2020-12-11/p-c9447da96a385cf6d9cb42f6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710","kind":"deadline","title":"Heritage premium under the standard procedure: notice to the agency at least fifteen days before the start, with the fixed execution term","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fcd64420a76bc80ae93d2bda","versionId":"1413727","versionStart":"2020-12-15","quote":"De premienemer brengt het agentschap minstens vijftien dagen op voorhand schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de start van de werken of diensten en van de vastgelegde uitvoeringstermijn."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fcd64420a76bc80ae93d2bda","versionId":"1413727","versionStart":"2020-12-15","quote":"binnen een termijn van één jaar, die ingaat op de dag na de beslissing vermeld in artikel 11.2.20, eerste lid."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dfd527d85eb22ef07f06cfcd","versionId":"1413726","versionStart":"2020-12-15","quote":"De minister beslist na inhoudelijk akkoord van het agentschap met het premiedossier over de toekenning van de premie binnen een termijn van 120 dagen, die ingaat op de dag na de indiening van de aanvraag van een erfgoedpremie."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dfd527d85eb22ef07f06cfcd","versionId":"1413726","versionStart":"2020-12-15","quote":"Als het premiedossier niet in aanmerking komt voor een erfgoedpremie volgens de standaardprocedure"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f6e80181ad0c2f1d712c3fef","versionId":"1413742","versionStart":"2020-12-15","quote":"De premienemer stelt het agentschap minstens vijftien dagen op voorhand schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de start van de werken of diensten."},{"id":"e6","sourceId":"flemish-heritage-permits-premiums-amendment-2020-12-11","passageId":"p-bcaa6be0288119ae01709398","quote":"Dit besluit treedt in werking op de dag van de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e7","sourceId":"flemish-heritage-permits-premiums-amendment-2020-12-11","passageId":"p-f3f971fba217c0b2db4104ca","quote":"Ontvankelijke premieaanvragen, ingediend vóór de datum van inwerkingtreding van dit besluit, worden behandeld conform de regels die golden voorafgaand aan die datum."}],"actor":{"text":"Beneficiary of a heritage premium under the standard procedure","evidenceIds":["e1","e2","e4"]},"action":{"text":"Notifies the agency, in writing or through the designated digital platform, of the start of the works or services and of the fixed execution term.","evidenceIds":["e1"]},"conditions":[{"text":"The premium was granted by a decision under Article 11.2.20, first paragraph, in the standard procedure for heritage premiums.","evidenceIds":["e2","e3","e4"]}],"exceptions":[{"text":"A heritage premium via call has its own notice rule (Article 11.2.33): also at least fifteen days in advance, but only of the start of the works or services.","evidenceIds":["e5"]}],"timing":[{"text":"At least fifteen days in advance.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Art. 11.2.21; version 1413727 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-20c98630f5e8c42b5c9dd62109c0a5ff. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","The rule stands in the subsection on the standard procedure (Articles 11.2.18 to 11.2.21). The one-year term to start is in lk-21e5db3d-bbee-424c-831f-090c527c9160. The article states no sanction for a late notice.","Negative scenario: the beneficiary of a premium via call does not have to notify the fixed execution term under this article.","LR5 improvement 2026-12-23: scope limited to the standard procedure and the separate rule for calls named (review claude-20261223-rv2a, package lp-2d95b02d727979f345a396ac)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-12-15","evidenceIds":["e1","e2","e3","e5","e6","e7"],"note":"Start of the archived versions of arts. 11.2.20, 11.2.21 and 11.2.33, replaced by the Flemish Government decree of 11 December 2020. That decree entered into force on the day of its publication (art. 76), which the Codex shows as 15 December 2020. Admissible premium applications filed before then follow the older rules (art. 73)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-b6b84d1f-40b7-40e0-b1e0-d8501684c712

- inputSha256: `bffdb5edc65544eb128302985c52c541fac6183808c22f993ff2f04904ecaec6`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-b9ff0c2fda25ee176a8890ea (context), flemish-heritage-government-decree-2014/p-da82019de8efe7b13f5c36e0 (cited), flemish-heritage-government-decree-2014/p-d30d097e1e11ce7d3a2d0d07 (context), flemish-heritage-government-decree-2014/p-3c264baa1597579db3964515 (context), flemish-heritage-government-decree-2014/p-c31c201f78e7f9c2d0345db0 (cited), flemish-heritage-government-decree-2014/p-bb1356f4d7516008a3da5870 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b6b84d1f-40b7-40e0-b1e0-d8501684c712","kind":"obligation","title":"Heritage premium works must follow approved dossier","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-da82019de8efe7b13f5c36e0","versionId":"1255613","versionStart":"2015-01-01","quote":"De premienemer voert de aangevraagde werken volledig en volgens het goedgekeurde dossier uit. Eventuele wijzigingen moeten vooraf voorgelegd worden aan en goedgekeurd worden door het agentschap."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-c31c201f78e7f9c2d0345db0","versionId":"1255746","versionStart":"2015-01-01","quote":"Dit besluit treedt in werking op 1 januari 2015."}],"actor":{"text":"Premium beneficiary","evidenceIds":["e1"]},"action":{"text":"Complete the requested works according to the approved dossier; submit any changes for prior agency approval.","evidenceIds":["e1"]},"limitations":["Unreviewed research from archived Art. 11.2.16; version 1255613 (2015-01-01T00:00:00 to ?); batch P1-015 package rq-8766507e9e0a627984330a6992bdca08. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-01-01","evidenceIds":["e1","e2"],"note":"The archived version of art. 11.2.16 of the Government decree of 16 May 2014 starts on 1 January 2015, the day on which that decree entered into force (art. 13.4.3). The Codex shows no later version of the article."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-e1d6f5cf-f686-45ae-8ee4-8749db063519

- inputSha256: `ee1bb27bbb7b2221482fdf1c8c0c4d67b37b70a3bf0ef7413ac66cb8cb6a4ee2`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-dc6ebc0dd3e5545dd9f1eda1 (context), flemish-heritage-government-decree-2014/p-dfd527d85eb22ef07f06cfcd (cited), flemish-heritage-government-decree-2014/p-fcd64420a76bc80ae93d2bda (context), flemish-heritage-permits-premiums-amendment-2020-12-11/p-0803f2502c0a2722d2e7e2cc (context), flemish-heritage-permits-premiums-amendment-2020-12-11/p-bcaa6be0288119ae01709398 (cited), flemish-heritage-permits-premiums-amendment-2020-12-11/p-230c05153d14bf927fd196b2 (context), flemish-heritage-permits-premiums-amendment-2020-12-11/p-45620aea6c9e4784f608cb2c (context), flemish-heritage-permits-premiums-amendment-2020-12-11/p-f3f971fba217c0b2db4104ca (cited), flemish-heritage-permits-premiums-amendment-2020-12-11/p-c9447da96a385cf6d9cb42f6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e1d6f5cf-f686-45ae-8ee4-8749db063519","kind":"deadline","title":"Heritage premium under the standard procedure: decision on the award within 120 days, by the agency for premiums up to and including EUR 50,000","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dfd527d85eb22ef07f06cfcd","versionId":"1413726","versionStart":"2020-12-15","quote":"De minister beslist na inhoudelijk akkoord van het agentschap met het premiedossier over de toekenning van de premie binnen een termijn van 120 dagen, die ingaat op de dag na de indiening van de aanvraag van een erfgoedpremie."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dfd527d85eb22ef07f06cfcd","versionId":"1413726","versionStart":"2020-12-15","quote":"Het agentschap heeft de delegatie om binnen dezelfde termijn te beslissen over de toekenning van premies tot en met 50.000 euro."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dfd527d85eb22ef07f06cfcd","versionId":"1413726","versionStart":"2020-12-15","quote":"De termijn vermeld in het eerste lid wordt geschorst tijdens de voormelde termijn voor het toevoegen van ontbrekende gegevens of documenten."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dfd527d85eb22ef07f06cfcd","versionId":"1413726","versionStart":"2020-12-15","quote":"Als het premiedossier niet in aanmerking komt voor een erfgoedpremie volgens de standaardprocedure of als de waarborgen voor een vakkundige uitvoering onvoldoende worden geacht, weigert het agentschap de aanvraag binnen een termijn van 120 dagen, die ingaat op de dag na de indiening van de aanvraag van een erfgoedpremie."},{"id":"e5","sourceId":"flemish-heritage-permits-premiums-amendment-2020-12-11","passageId":"p-bcaa6be0288119ae01709398","quote":"Dit besluit treedt in werking op de dag van de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e6","sourceId":"flemish-heritage-permits-premiums-amendment-2020-12-11","passageId":"p-f3f971fba217c0b2db4104ca","quote":"Ontvankelijke premieaanvragen, ingediend vóór de datum van inwerkingtreding van dit besluit, worden behandeld conform de regels die golden voorafgaand aan die datum."}],"actor":{"text":"The minister responsible for immovable heritage, or the heritage agency under its delegation","evidenceIds":["e1","e2"]},"action":{"text":"Decides on the award of the premium. The minister decides after the agency has agreed with the content of the premium file. The agency may itself decide on the award of premiums up to and including EUR 50,000, within the same term.","evidenceIds":["e1","e2"]},"conditions":[{"text":"An application for a heritage premium under the standard procedure was filed.","evidenceIds":["e1","e4"]}],"exceptions":[{"text":"If the agency asks for missing data or documents, the 120-day term is suspended during the period that it sets for adding them (lk-78100c62-a61a-45d2-970a-4e9af96c4b2b).","evidenceIds":["e3"]}],"timing":[{"text":"120 days, starting on the day after the application is filed.","evidenceIds":["e1"]}],"quantities":[{"text":"Delegation to the agency: premiums up to and including EUR 50,000.","evidenceIds":["e2"]}],"limitations":["Read in the archived Codex Vlaanderen text of the heritage government decree of 16 May 2014, article 11.2.20, first paragraph (version 1413726, publisher start 2020-12-15, no end date). The publisher dates are not a verified effective period.","The article states no consequence if no decision is taken within 120 days. The first paragraph also requires the agency to inform the applicant of the decision. The third paragraph separately requires the agency to refuse, within 120 days from the day after filing, a file that does not qualify for the standard procedure or that offers insufficient guarantees of competent execution. This refusal is not stated as a rule in this record.","The decree of 11 December 2020 that produced the archived version, with its transitional articles, is not archived. Whether applications filed before 15 December 2020 follow older rules is UNKNOWN.","Negative scenario: an application for a heritage premium via call does not follow this decision term.","LR5 improvement 2026-12-23: split from the compound record lk-559fbc7d-6a80-42b9-9f31-c0d7914ed312, which the Opus review claude-20261223-rv2c found to join separately amendable rules. This record states only the award decision, its term and the delegation to the agency (article 11.2.20, first paragraph). Quotations were checked against the archived text. The original keeps its text and history.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-559fbc7d-6a80-42b9-9f31-c0d7914ed312","evidenceIds":["e1"],"note":"One-rule successor: the award decision, its term and the delegation to the agency (article 11.2.20, first paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-12-15","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Start of the archived version of art. 11.2.20, replaced by art. 24 of the Flemish Government decree of 11 December 2020. That decree entered into force on the day of its publication (art. 76), which the Codex shows as 15 December 2020. Under art. 73, admissible applications filed before that day are handled under the older rules."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-ea9a2ea4-df26-40a1-aeae-c165fdbc9dda

- inputSha256: `3e0f7d7df1354149ea111c2a954310fc874bb8c839ce5554b11cd11c67ca93fe`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-33d54494d48671aa1c47f521 (context), flemish-heritage-government-decree-2014/p-9c6c9eebe11d3b8765e47091 (cited), flemish-heritage-government-decree-2014/p-7f4cfcc383b2342bb9264844 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ea9a2ea4-df26-40a1-aeae-c165fdbc9dda","kind":"obligation","title":"Recognised archaeologist: notify changes to recognition conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9c6c9eebe11d3b8765e47091","versionId":"1361181","versionStart":"2019-04-01","quote":"In het kader van de opvolging van de aanduiding als erkende archeoloog moet de erkende archeoloog:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9c6c9eebe11d3b8765e47091","versionId":"1361181","versionStart":"2019-04-01","quote":"wijzigingen die betrekking hebben op de erkenningsvoorwaarden, onmiddellijk schriftelijk melden aan het agentschap;"}],"actor":{"text":"Recognised archaeologist","evidenceIds":["e1","e2"]},"action":{"text":"Notify agency immediately in writing of changes to recognition conditions.","evidenceIds":["e1","e2"]},"limitations":["Unreviewed research from archived Art. 3.5.7/1; version 1361181 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-ff7569b0c3070ca2a53f228a8d9f35c9. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1","e2"],"note":"Start of the archived version of art. 3.5.7/1 of the Government decree of 16 May 2014, the only article quoted. The amending decree is not archived, so an earlier article may have held a similar duty to report changes."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-ec3b841c-efc1-412a-b2ca-064f4e7a9017

- inputSha256: `ffe248179e664e1e3527a588e0ae9d0491622409d8e82bb8bfa109398b41288e`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-b50ff6003a30abaf7882105d (context), flemish-heritage-government-decree-2014/p-2b9ceeeb3992dee814ec7b00 (cited), flemish-heritage-government-decree-2014/p-d57c3ca7742d064c053ee521 (context), flemish-heritage-permits-premiums-amendment-2020-12-11/p-0803f2502c0a2722d2e7e2cc (context), flemish-heritage-permits-premiums-amendment-2020-12-11/p-bcaa6be0288119ae01709398 (cited), flemish-heritage-permits-premiums-amendment-2020-12-11/p-230c05153d14bf927fd196b2 (context), flemish-heritage-permits-premiums-amendment-2020-12-11/p-54e803d4f63e7f8d55d2f66c (context), flemish-heritage-permits-premiums-amendment-2020-12-11/p-36f34c8f3abaacac74a848dd (cited), flemish-heritage-permits-premiums-amendment-2020-12-11/p-b2d582306b08289577ba00df (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ec3b841c-efc1-412a-b2ca-064f4e7a9017","kind":"deadline","title":"Multi-year heritage premium agreement application timing","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-2b9ceeeb3992dee814ec7b00","versionId":"1413762","versionStart":"2020-12-15","quote":"De premienemer dient uiterlijk op 1 juni van respectievelijk het tweede of vierde jaar van de legislatuur een aanvraagdossier voor een meerjarenpremieovereenkomst schriftelijk of via het daarvoor voorziene digitale platform bij het agentschap in."},{"id":"e2","sourceId":"flemish-heritage-permits-premiums-amendment-2020-12-11","passageId":"p-bcaa6be0288119ae01709398","quote":"Dit besluit treedt in werking op de dag van de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e3","sourceId":"flemish-heritage-permits-premiums-amendment-2020-12-11","passageId":"p-36f34c8f3abaacac74a848dd","quote":"Artikel 11.4.3 van hetzelfde besluit wordt vervangen door wat volgt:"}],"actor":{"text":"Premium beneficiary","evidenceIds":["e1"]},"action":{"text":"Submit a multi-year premium agreement dossier to the agency in writing or through designated digital platform.","evidenceIds":["e1"]},"timing":[{"text":"No later than 1 June of the second or fourth year of the legislature, as applicable.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Art. 11.4.3; version 1413762 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-20c98630f5e8c42b5c9dd62109c0a5ff. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-12-15","evidenceIds":["e1","e2","e3"],"note":"Start of the archived version of art. 11.4.3, replaced by art. 62 of the Flemish Government decree of 11 December 2020. That decree entered into force on the day of its publication (art. 76), which the Codex shows as 15 December 2020. The deadline works per legislature, so the first 1 June to which it applied is later."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-f8560214-6252-4b42-903e-00f6af2ff878

- inputSha256: `8030f034c13dfdc7c544caf6386d6f2ca845ebaf378316e8e18b95bfbb011eee`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-efb5f03a4245bd41c8ed551e (context), flemish-heritage-government-decree-2014/p-31175e6dd360ca70838c5888 (cited), flemish-heritage-government-decree-2014/p-c908f6d3e7f38c1ddeda3a96 (context), flemish-heritage-permits-premiums-amendment-2020-12-11/p-0803f2502c0a2722d2e7e2cc (context), flemish-heritage-permits-premiums-amendment-2020-12-11/p-bcaa6be0288119ae01709398 (cited), flemish-heritage-permits-premiums-amendment-2020-12-11/p-230c05153d14bf927fd196b2 (context), flemish-heritage-permits-premiums-amendment-2020-12-11/p-4ecbb35274d66474e169f2b4 (context), flemish-heritage-permits-premiums-amendment-2020-12-11/p-b551c7c1817b21ae62239bcf (cited), flemish-heritage-permits-premiums-amendment-2020-12-11/p-abaa72f4aadfc6b8285f96c1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f8560214-6252-4b42-903e-00f6af2ff878","kind":"financial","title":"Final phase heritage premium advance limit","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-31175e6dd360ca70838c5888","versionId":"1413769","versionStart":"2020-12-15","quote":"Voor de laatste fase uit de meerjarenpremieovereenkomst kan alleen een voorschot van 50% gevraagd worden. Het agentschap gaat pas over tot de uitbetaling van het resterende saldo na een volledige controle van het einddossier, dat ingediend moet worden door de premienemer na afloop van de werken of diensten en binnen de termijn die daarvoor vastgesteld is in de meerjarenpremieovereenkomst."},{"id":"e2","sourceId":"flemish-heritage-permits-premiums-amendment-2020-12-11","passageId":"p-bcaa6be0288119ae01709398","quote":"Dit besluit treedt in werking op de dag van de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e3","sourceId":"flemish-heritage-permits-premiums-amendment-2020-12-11","passageId":"p-b551c7c1817b21ae62239bcf","quote":"1° het woord \"meerjarenovereenkomst\" wordt telkens vervangen door het woord \"meerjarenpremieovereenkomst\";"}],"actor":{"text":"Premium beneficiary","evidenceIds":["e1"]},"action":{"text":"Only a 50% advance may be requested for the final phase; remaining payment requires full review of the final dossier.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 11.4.12. (Codex version 1413769; publisher start 2020-12-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-12-15","evidenceIds":["e1","e2","e3"],"note":"Start of the archived version of art. 11.4.12 of the Government decree of 16 May 2014. Art. 69 of the Flemish Government decree of 11 December 2020 changed only terms in this article (such as the name of the agreement), so the 50% limit probably applied before this date. That decree entered into force on the day of its publication (art. 76), which the Codex shows as 15 December 2020."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-584104d7-bb6b-473a-92f4-d55c04729799

- inputSha256: `781fe4dc3860a5f3e56f6ba340ffc1fa3a45473edc65299684d73a4a1c8bf71a`
- dependencyDigests: `{"lk-11bfd28a-e9e7-4a29-8c69-4a80c2e9a1cb": "6c2117e6056a99d7d7a9c6d7c3d6c0b046adc5c89384af374714ae06aef77e0b", "lk-3ec3fcd7-e74e-488d-90dd-382ad30c7b79": "b42298e1c73c555738e1350edf87e4bd2a189c8090becd62e4d45f5111330efd", "lk-4eee22a4-ec53-4c68-9161-a2cb0b29f035": "8e3ee78c632f5f35d5d3745101aed47d5d14aa64c5565ace46e7c68aa125feae", "lk-68851958-996d-434d-a657-c9145198df51": "ca7cea4a1b928b6f48b67f25c5cc0802843716c8ac5292bbae9bbcd66ae73bf4", "lk-79006e0b-a530-4655-89db-580291d939a6": "8cfd56d2b1c2b557bdf741791a12977a8e81b4bca8c3b21287f9b554e720cccb"}`
- passages: flemish-housing-code-government-decree-2021/p-b6ccfdc752996e6e4dccc946 (cited), flemish-housing-code-government-decree-2021/p-36a969a9d0d51b1050f922bf (cited), flemish-housing-code-government-decree-2021/p-9d637a185824b0143cf0c75f (context), flemish-housing-code-decree-amendment-2026-09-04/p-e41b7cfe5ded7e21ecb20b59 (context), flemish-housing-code-decree-amendment-2026-09-04/p-acb582ff4037c2ca3df403d2 (cited), flemish-housing-code-decree-amendment-2026-09-04/p-7e48381fb3cc0cea60774ddd (context), flemish-housing-code-government-decree-2021/p-2f10d5be94d5da96c7657f3f (context), flemish-housing-code-government-decree-2021/p-429e2602aec6ba7f0bd51c67 (cited), flemish-housing-code-government-decree-2021/p-823ddf49734d75f2c08a4e9f (context), flemish-housing-code-government-decree-2021/p-3d6b0d509f8696a2e42d3185 (cited), flemish-housing-code-government-decree-2021/p-0f3a6052d2fa7de8b3f4ac99 (cited), flemish-housing-code-government-decree-2021/p-3262eaeeba0bd192449702e8 (context), flemish-housing-code-government-decree-2021/p-98d5a84e15f9e4cf7077ac81 (cited), flemish-housing-code-government-decree-2021/p-f1812a8e4c031653ae769f61 (context), flemish-housing-code-government-decree-2021/p-50586b24aecd4a95a3122414 (context), flemish-housing-code-decree-amendment-2026-09-04/p-a8b96cfd73df97ec4c7e0b04 (context), flemish-housing-code-decree-amendment-2026-09-04/p-dc6b709e21b3b2e21a1d657a (cited), flemish-housing-code-decree-amendment-2026-09-04/p-330692bb5f0f26c179431019 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-584104d7-bb6b-473a-92f4-d55c04729799","kind":"financial","title":"Besluit Vlaamse Codex Wonen van 2021 art. 5.51 § 1 (version from 10 October 2026, for premiums applied for from that date): for dismantling (ontmanteling) or deep energy renovation the VMSW grants a social housing company EUR 15,000 per closed-type single-family dwelling, EUR 20,000 per semi-detached or detached one and EUR 10,000 per apartment (75% of these for rebuilding); for a deep energy renovation only, increased by EUR 200 per dwelling for an airtightness test showing v50 of at most 3 m³/hm², by EUR 3,000 to 6,400 per dwelling for a heat pump newly installed by a contractor, by EUR 900 to 1,500 per single-family dwelling in projects of 20 or more dwellings, and by EUR 6,000 (single-family) or EUR 4,500 (apartment) when label A is reached from a starting EPC label E or F (D, E or F for apartments); a rebuilding excluded by art. 5.50 gets no premium, and the conditions of art. 5.49 (label C or A after the works, budget, demolition plan, flood safety, 70% reuse or recycling), art. 5.52 (planning rules, EPB, technical conditions) and art. 5.51 § 4 (loan, cap, no cumulation) also apply","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-36a969a9d0d51b1050f922bf","versionId":"1550866","versionStart":"2026-10-10","quote":"§1. De VMSW verstrekt voor een ontmanteling of een ingrijpende energetische renovatie een premie van 15.000 euro per eengezinswoning of niet-gestapelde kamer- of basiskotenwoning van het type gesloten bebouwing, 20.000 euro per eengezinswoning of niet-gestapelde kamer- of basiskotenwoning van het type halfopen of open bebouwing en 10.000 euro per appartement of gestapelde kamer- of basiskotenwoning. Voor een herbouw verstrekt de VMSW 75% van de vermelde bedragen per wooneenheid."},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-36a969a9d0d51b1050f922bf","versionId":"1550866","versionStart":"2026-10-10","quote":"1° 200 euro per woning of kamer- of basiskotenwoning als een luchtdichtheidstest voorgelegd kan worden waarmee een v50 van maximaal 3 m³/hm² voor de woning of kamer- of basiskotenwoning in kwestie kan worden aangetoond. De luchtdichtheid wordt gemeten volgens het kwaliteitskader luchtdichtheidsmetingen, in overeenstemming met bijlage 6 van het ministerieel besluit van 28 december 2018;"},{"id":"e3","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-36a969a9d0d51b1050f922bf","versionId":"1550866","versionStart":"2026-10-10","quote":"2° 4000 euro per woning of kamer- of basiskotenwoning voor een collectieve geothermische warmtepomp die door een aannemer nieuw geplaatst is;"},{"id":"e4","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-36a969a9d0d51b1050f922bf","versionId":"1550866","versionStart":"2026-10-10","quote":"3° 6400 euro per woning of kamer- of basiskotenwoning voor een individuele geothermische warmtepomp die door een aannemer nieuw geplaatst is;"},{"id":"e5","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-36a969a9d0d51b1050f922bf","versionId":"1550866","versionStart":"2026-10-10","quote":"4° 3000 euro per woning of kamer- of basiskotenwoning voor een collectieve lucht-waterwarmtepomp die door een aannemer nieuw geplaatst is;"},{"id":"e6","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-36a969a9d0d51b1050f922bf","versionId":"1550866","versionStart":"2026-10-10","quote":"5° 4800 euro per woning of kamer- of basiskotenwoning voor een individuele lucht-waterwarmtepomp die door een aannemer nieuw geplaatst is;"},{"id":"e7","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-36a969a9d0d51b1050f922bf","versionId":"1550866","versionStart":"2026-10-10","quote":"8° 900 euro per eengezinswoning of niet-gestapelde kamer- of basiskotenwoning voor een premieaanvraag waarbij minstens 20 en maximaal 29 woningen binnen hetzelfde project vervangen of gerenoveerd worden;"},{"id":"e8","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-36a969a9d0d51b1050f922bf","versionId":"1550866","versionStart":"2026-10-10","quote":"10° 1500 euro per eengezinswoning of niet-gestapelde kamer- of basiskotenwoning voor een project waarbij minstens 45 woningen binnen hetzelfde project vervangen of gerenoveerd worden."},{"id":"e9","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-36a969a9d0d51b1050f922bf","versionId":"1550866","versionStart":"2026-10-10","quote":"11° 6000 euro voor een eengezinswoning of niet-gestapelde kamer- of basiskotenwoning als na het beëindigen van de werkzaamheden energielabel A wordt behaald;\n12° 4500 euro voor een appartement of gestapelde kamer- of basiskotenwoning als na het beëindigen van de werkzaamheden energielabel A wordt behaald."},{"id":"e10","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-36a969a9d0d51b1050f922bf","versionId":"1550866","versionStart":"2026-10-10","quote":"Om in aanmerking te komen voor de verhoging van de premie, vermeld in het tweede lid, 11° en 12°, legt de woonmaatschappij bij de aanvraag een geldig EPC voor dat is uitgereikt vanaf 1 januari 2019, waaruit blijkt dat de eengezinswoning of de niet-gestapelde kamer- of basiskotenwoning een energielabel E of F had, of dat het appartement of de gestapelde kamer- of basiskotenwoning een energielabel D, E of F had. Binnen een jaar na het beëindigen van de werkzaamheden beschikt de woonmaatschappij over een nieuw geldig EPC of EPC-bouw."},{"id":"e11","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-36a969a9d0d51b1050f922bf","versionId":"1550866","versionStart":"2026-10-10","quote":"De kosten van de werkzaamheden voor gemeenschappelijke beheerde delen van een appartementsgebouw en waarvoor geen premie als vermeld in het eerste lid, is ontvangen, komen in aanmerking voor de premie, vermeld in paragraaf 2."},{"id":"e12","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-36a969a9d0d51b1050f922bf","versionId":"1550866","versionStart":"2026-10-10","quote":"Voor een ingrijpende energetische renovatie wordt de premie, vermeld in het eerste lid, verhoogd met:"},{"id":"e13","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-36a969a9d0d51b1050f922bf","versionId":"1550866","versionStart":"2026-10-10","quote":"9° 1200 euro per eengezinswoning of niet-gestapelde kamer- of basiskotenwoning voor een premieaanvraag waarbij minstens 30 en maximaal 44 woningen binnen hetzelfde project vervangen of gerenoveerd worden;"},{"id":"e14","sourceId":"flemish-housing-code-decree-amendment-2026-09-04","passageId":"p-acb582ff4037c2ca3df403d2","quote":"Voor de premie die de woonmaatschappij heeft aangevraagd vóór de datum van de inwerkingtreding van artikel 5, 7 tot en met 9 van dit besluit, blijven artikel 5.49, 5.51, 5.53 en 5.54 van het Besluit Vlaamse Codex Wonen van 2021, zoals van kracht op de dag vóór de datum van de inwerkingtreding van artikel 5, 7 tot en met 9 van dit besluit, van toepassing."},{"id":"e15","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-429e2602aec6ba7f0bd51c67","versionId":"1550864","versionStart":"2026-10-10","quote":"De sociale huurwoningen of de basiskotenwoningen hebben na de uitvoering van de werkzaamheden minstens een EPC met energielabel C of een EPC bouw met energielabel A. Het energielabel wordt aangetoond met een rechtsgeldig EPC binnen een jaar nadat de werkzaamheden zijn beëindigd."},{"id":"e16","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-429e2602aec6ba7f0bd51c67","versionId":"1550864","versionStart":"2026-10-10","quote":"kunnen alleen binnen de beschikbare begrotingskredieten aangewend worden"},{"id":"e17","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-3d6b0d509f8696a2e42d3185","versionId":"1550866","versionStart":"2026-10-10","quote":"De premiebedragen, vermeld in paragraaf 1 en 2 kunnen onderling niet worden gecumuleerd. Ze mogen wel met andere energieprestatie-bevorderende voordelen en subsidies gecumuleerd worden, als ze samen de totale gefactureerde kostprijs van de werkzaamheden die betrekking hebben op de subsidiabele maatregelen, exclusief btw, niet overschrijden."},{"id":"e18","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-3d6b0d509f8696a2e42d3185","versionId":"1550866","versionStart":"2026-10-10","quote":"De woonmaatschappij komt alleen in aanmerking voor de premiebedragen, vermeld in paragraaf 1 en 2, als het resterend investeringsbedrag wordt gefinancierd met een marktconforme lening als vermeld in artikel 5.44, §2, en als het leningsbedrag voor de energieprestatie-bevorderende ingrepen minimaal het dubbele bedraagt van het totaal van die premiebedragen."},{"id":"e19","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-98d5a84e15f9e4cf7077ac81","versionId":"1484926","versionStart":"2023-10-15","quote":"7° ingrijpende energetische renovatie: een functiewijziging met een beschermd volume groter dan 800 m3 of een renovatie waarbij minstens de opwekkers om een specifiek binnenklimaat te realiseren volledig worden vervangen en minstens 75% van de bestaande en nieuwe scheidingsconstructies die het beschermde volume omhullen en die grenzen aan de buitenomgeving, wordt geïsoleerd, en die geen renovatie, ontmanteling of herbouw is;"},{"id":"e20","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-98d5a84e15f9e4cf7077ac81","versionId":"1484926","versionStart":"2023-10-15","quote":"11° ontmanteling: het verbouwen van een gebouw met een beschermd volume dat, voorafgaand aan de werkzaamheden, groter dan 3 000 m3 is, waarbij de dragende structuur van het gebouw behouden blijft, maar waarbij de installaties om een specifiek binnenklimaat te realiseren en minstens 75% van de scheidingsconstructies die grenzen aan de buitenomgeving, worden vervangen;"},{"id":"e21","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-b6ccfdc752996e6e4dccc946","versionId":"1550865","versionStart":"2026-10-10","quote":"1° bij de herbouw alleen gebouwen die niet bestemd zijn voor bewoning en die niet zijn bestemd als basiskot, worden gesloopt voor de realisatie van sociale huurwoningen of basiskoten;\n2° niet dezelfde woonmaatschappij de sloop en nieuwbouw laat uitvoeren;\n3° er meer dan vijf jaar verstreken is tussen de datum van de voorlopige oplevering van de sloopwerkzaamheden en de premieaanvraag voor de herbouw."},{"id":"e22","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-b6ccfdc752996e6e4dccc946","versionId":"1550865","versionStart":"2026-10-10","quote":"wordt beperkt tot het laagste van de volgende aantallen:\n1° drie woningen of basiskoten;\n2° 10% van het oorspronkelijke aantal woningen en basiskoten, afgerond op het eerstvolgende natuurlijke getal."},{"id":"e23","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-0f3a6052d2fa7de8b3f4ac99","versionId":"1550867","versionStart":"2026-10-10","quote":"De woonmaatschappij komt in aanmerking voor de premiebedragen, vermeld in artikel 5.51, als voldaan is aan de stedenbouwkundige voorschriften en de EPB-eisen, vermeld in het Energiebesluit van 19 november 2010, en de voorwaarden, vermeld in het tweede lid, 7° tot en met 14°, als het gaat om vergunningsplichtige renovatiewerkzaamheden, ontmanteling en herbouw."},{"id":"e24","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-429e2602aec6ba7f0bd51c67","versionId":"1550864","versionStart":"2026-10-10","quote":"1° bij een herbouw, of bij een renovatie waarbij meer dan 25% van de buitenschil wordt gerenoveerd en de totale bruikbare vloeroppervlakte van de wooneenheden in kwestie meer dan 2000 m² bedraagt, wordt een sloopopvolgingsplan"},{"id":"e25","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-429e2602aec6ba7f0bd51c67","versionId":"1550864","versionStart":"2026-10-10","quote":"2° bij een herbouw, of bij een renovatie waarbij meer dan 25% van de buitenschil wordt gerenoveerd en de totale bruikbare vloeroppervlakte van de wooneenheden in kwestie meer dan 5000 m² bedraagt, ligt het project buiten overstromingsgevoelig gebied of wordt aangetoond dat voldoende maatregelen worden genomen om overstromingsveilig te bouwen;"},{"id":"e26","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-429e2602aec6ba7f0bd51c67","versionId":"1550864","versionStart":"2026-10-10","quote":"3° bij een herbouw, of bij een renovatie waarbij de totale bruikbare vloeroppervlakte van de wooneenheden in kwestie meer dan 2.000 m² bedraagt, wordt na voltooiing van de werkzaamheden aangetoond dat minstens 70% van het niet-gevaarlijke bouw- en sloopafval dat op de bouwplaats ontstaat, uitgedrukt in kilogram, voor hergebruik wordt voorbereid of wordt gerecycleerd."},{"id":"e27","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-429e2602aec6ba7f0bd51c67","versionId":"1550864","versionStart":"2026-10-10","quote":"In afwijking van het vierde lid, 1°, legt de woonmaatschappij voor eengezinswoningen aan de VMSW niet een sloopopvolgingsplan als vermeld in het vierde lid, 1°, voor maar het sjabloon dat de VMSW ter beschikking stelt"},{"id":"e28","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-36a969a9d0d51b1050f922bf","versionId":"1550866","versionStart":"2026-10-10","quote":"§1. De VMSW verstrekt voor een ontmanteling of een ingrijpende energetische renovatie een premie van 15.000 euro per eengezinswoning of niet-gestapelde kamer- of basiskotenwoning van het type gesloten bebouwing, 20.000 euro per eengezinswoning of niet-gestapelde kamer- of basiskotenwoning van het type halfopen of open bebouwing en 10.000 euro per appartement of gestapelde kamer- of basiskotenwoning. Voor een herbouw verstrekt de VMSW 75% van de vermelde bedragen per wooneenheid."},{"id":"e29","sourceId":"flemish-housing-code-decree-amendment-2026-09-04","passageId":"p-dc6b709e21b3b2e21a1d657a","quote":"Artikel 7. ( 10/10/2026 - ... )"}],"actor":{"text":"The VMSW, granting the premium to a social housing company.","evidenceIds":["e1"]},"action":{"text":"Grant a lump-sum premium per dwelling unit for dismantling, deep energy renovation or rebuilding; for a deep energy renovation, add the listed increases.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e12"]},"conditions":[{"text":"The increases of the second paragraph apply only to a deep energy renovation (ingrijpende energetische renovatie), not to dismantling or rebuilding.","evidenceIds":["e12"]},{"text":"Airtightness increase: a test showing v50 of at most 3 m³/hm², measured under the airtightness quality framework of annex 6 to the ministerial decree of 28 December 2018.","evidenceIds":["e2"]},{"text":"Heat-pump increases: the heat pump is newly installed by a contractor (aannemer).","evidenceIds":["e3","e4","e5","e6"]},{"text":"Label A increase: a valid EPC issued from 1 January 2019 shows label E or F (single-family) or D, E or F (apartment) before the works, and a new valid EPC or EPC-bouw is held within one year after the works.","evidenceIds":["e9","e10"]},{"text":"After the works the dwelling has at least an EPC with label C or an EPC-bouw with label A, shown by a valid EPC within one year after the works end (art. 5.49).","evidenceIds":["e15"]},{"text":"Premiums are granted only within the available budget (art. 5.49).","evidenceIds":["e16"]},{"text":"The amounts of §§ 1 and 2 cannot be cumulated with each other; with other energy-performance aid they may not exceed the total invoiced cost excluding VAT (art. 5.51 § 4).","evidenceIds":["e17"]},{"text":"The remaining investment is financed with a market-conform loan of at least twice the premiums (art. 5.51 § 4).","evidenceIds":["e18"]},{"text":"'Dismantling' is not demolition: a building of more than 3,000 m³ is converted, its load-bearing structure stays, and its climate installations and at least 75% of the outer envelope are replaced (art. 5.48, 11°).","evidenceIds":["e20"]},{"text":"'Deep energy renovation': a change of use of more than 800 m³, or a renovation that replaces all climate generators and insulates at least 75% of the envelope, and that is not a renovation, dismantling or rebuilding in the sense of art. 5.48 (7°).","evidenceIds":["e19"]},{"text":"For permit-requiring renovation, dismantling and rebuilding, the urban-planning rules, the EPB requirements of the Energiebesluit and the technical conditions of art. 5.52, second paragraph, 7° to 14° are met; 7° concerns heat pumps.","evidenceIds":["e23"]},{"text":"A rebuilding also needs a demolition follow-up plan (for single-family dwellings the VMSW template), a location outside flood-prone area or proof of sufficient flood-safe measures, and proof after the works that at least 70% of the non-hazardous waste, by weight, is prepared for reuse or recycled (art. 5.49, fourth and fifth paragraphs).","evidenceIds":["e24","e27","e25","e26"]},{"text":"Non-stacked room or basiskot dwellings follow the single-family amounts, stacked ones the apartment amounts.","evidenceIds":["e28"]}],"exceptions":[{"text":"Costs for jointly managed parts of an apartment building that received no § 1 premium may qualify for the § 2 premiums instead.","evidenceIds":["e11"]},{"text":"A rebuilding does not qualify if only buildings that are neither for habitation nor basiskot are demolished, if demolition and new construction are not commissioned by the same social housing company, or if more than five years lie between the provisional acceptance of the demolition works and the premium application (art. 5.50).","evidenceIds":["e21"]},{"text":"Additional new dwellings on the same whole of plots count for the premium only up to the lower of three, or 10% of the original number of dwellings and basiskoten rounded to the next natural number (art. 5.50).","evidenceIds":["e22"]}],"timing":[{"text":"New EPC or EPC-bouw within one year after the end of the works.","evidenceIds":["e10"]},{"text":"These amounts apply to premiums applied for from 10 October 2026. For earlier applications the version in force on 9 October 2026 keeps applying (art. 20 of the amending decree of 4 September 2026).","evidenceIds":["e14"]}],"quantities":[{"text":"EUR 15,000 / 20,000 / 10,000 per unit; 75% for rebuilding; +EUR 200 airtightness; +EUR 4,000 (collective geothermal), 6,400 (individual geothermal), 3,000 (collective air-water), 4,800 (individual air-water) per unit; +EUR 900 (20-29 dwellings), 1,200 (30-44), 1,500 (45 or more) per single-family unit; +EUR 6,000 / 4,500 for label A.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e13"]}],"limitations":["Besluit Vlaamse Codex Wonen van 2021 (Flemish government decree of 11 September 2020), Codex Vlaanderen consolidation archived with SHA-256 01d95548…; art. 5.51 § 1 is quoted in its version from 10 October 2026 (version ID 1550866). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The premium is granted by the VMSW to social housing companies (woonmaatschappijen) for social rental dwellings and student-room units (basiskoten) they own; it is not a premium for private customers. A contractor is concerned only as the party that carries out, invoices and documents the works. Flie never applies for this premium, computes its amount or tells anyone that works qualify.","'Herbouw' (rebuilding) is defined in art. 5.48, 5°, and has several alternatives that are not restated here. 'Basiskot' was not verified for this proposition.","Items 6° and 7° of the second paragraph are repealed ('...').","LR5 improvement 2026-12-24: the transitional rule, the conditions of arts. 5.49 and 5.51 § 4 and the definitions of art. 5.48 are added, and the date of the housing decree is corrected.","LR5 improvement 2026-12-24: the exclusions and the cap for rebuilding of art. 5.50 are added.","The premium is applied for before the works are ordered (art. 5.53 § 1); see lk-d006e1f0-21d3-4a9e-bbf7-74e72565deb3.","LR5 improvement 2026-12-24: the conditions of art. 5.49, fourth and fifth paragraphs, and art. 5.52 are added, and the links point to the current records.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"DEPENDS_ON","target":"lk-68851958-996d-434d-a657-c9145198df51","evidenceIds":["e15"],"note":"That record holds the label and budget conditions of art. 5.49, first to third paragraphs."},{"type":"DEPENDS_ON","target":"lk-3ec3fcd7-e74e-488d-90dd-382ad30c7b79","evidenceIds":["e24"],"note":"That record holds the demolition follow-up plan and the VMSW template."},{"type":"DEPENDS_ON","target":"lk-11bfd28a-e9e7-4a29-8c69-4a80c2e9a1cb","evidenceIds":["e25"],"note":"That record holds the flood condition."},{"type":"DEPENDS_ON","target":"lk-79006e0b-a530-4655-89db-580291d939a6","evidenceIds":["e26"],"note":"That record holds the 70% reuse or recycling condition."},{"type":"DEPENDS_ON","target":"lk-4eee22a4-ec53-4c68-9161-a2cb0b29f035","evidenceIds":["e23"],"note":"That record holds the technical conditions of art. 5.52."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-10","evidenceIds":["e1","e14","e15","e17","e21","e23","e29"],"note":"Start of the archived versions of arts. 5.49 to 5.52 of the Besluit Vlaamse Codex Wonen van 2021, amended by arts. 5 to 8 of the Flemish Government decree of 4 September 2026. Premiums applied for before that date keep the earlier versions of arts. 5.49, 5.51, 5.53 and 5.54 (art. 20 of that decree). Only the definitions of art. 5.48 are older, from 15 October 2023."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-5d0b7a8b-034c-4734-b641-55c8a97c0251

- inputSha256: `888de45f63e3baf7a4f74196b404d6d4bd621a79b2f087a53eedbfa15bfd0dac`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-3262eaeeba0bd192449702e8 (context), flemish-housing-code-government-decree-2021/p-98d5a84e15f9e4cf7077ac81 (cited), flemish-housing-code-government-decree-2021/p-f1812a8e4c031653ae769f61 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5d0b7a8b-034c-4734-b641-55c8a97c0251","kind":"definition","title":"Besluit Vlaamse Codex Wonen art. 5.48 (version from 15 October 2023): definitions for the title on VMSW premiums to housing companies for energy works, distinguishing 'herbouw' (new part over 800 m³ protected volume, a new dwelling unit, or at least 75% of the outer envelope new), 'ingrijpende energetische renovatie' (change of use over 800 m³, or full replacement of the climate installations plus insulation of at least 75% of the envelope), 'ontmanteling' (building over 3000 m³ keeping its structure while installations and 75% of the envelope are replaced), 'renovatie' (other works, including extensions up to 800 m³ without extra units) and prefabricated facade and roof elements","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-98d5a84e15f9e4cf7077ac81","versionId":"1484926","versionStart":"2023-10-15","quote":"Voor de toepassing van deze titel wordt verstaan onder:"},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-98d5a84e15f9e4cf7077ac81","versionId":"1484926","versionStart":"2023-10-15","quote":"4° geprefabriceerd gevel- en dakelement: gestandaardiseerde wanden, wandcomponenten of dakelementen die in een atelier of fabriek in een gecontroleerde omgeving voorbereid worden, vervolgens getransporteerd worden naar de werf en ter plekke gemonteerd worden;"},{"id":"e3","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-98d5a84e15f9e4cf7077ac81","versionId":"1484926","versionStart":"2023-10-15","quote":"5° herbouw: volledige of gedeeltelijke herbouw die geen renovatie is en waarbij het nieuwe deel een beschermd volume heeft dat groter dan 800 m³ is, of minstens een wooneenheid bevat, of waarbij minstens 75% van de scheidingsconstructies die het totale beschermd volume van het gebouw na de werken omhullen en die grenzen aan de buitenomgeving, nieuw is;"},{"id":"e4","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-98d5a84e15f9e4cf7077ac81","versionId":"1484926","versionStart":"2023-10-15","quote":"7° ingrijpende energetische renovatie: een functiewijziging met een beschermd volume groter dan 800 m3 of een renovatie waarbij minstens de opwekkers om een specifiek binnenklimaat te realiseren volledig worden vervangen en minstens 75% van de bestaande en nieuwe scheidingsconstructies die het beschermde volume omhullen en die grenzen aan de buitenomgeving, wordt geïsoleerd, en die geen renovatie, ontmanteling of herbouw is;"},{"id":"e5","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-98d5a84e15f9e4cf7077ac81","versionId":"1484926","versionStart":"2023-10-15","quote":"11° ontmanteling: het verbouwen van een gebouw met een beschermd volume dat, voorafgaand aan de werkzaamheden, groter dan 3 000 m3 is, waarbij de dragende structuur van het gebouw behouden blijft, maar waarbij de installaties om een specifiek binnenklimaat te realiseren en minstens 75% van de scheidingsconstructies die grenzen aan de buitenomgeving, worden vervangen;"},{"id":"e6","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-98d5a84e15f9e4cf7077ac81","versionId":"1484926","versionStart":"2023-10-15","quote":"13° renovatie: als het geen ontmanteling, herbouw of ingrijpende energetische renovatie betreft:\na) het uitvoeren van aanpassingswerkzaamheden aan een bestaand gebouw, met inbegrip van het bouwen van een nieuw deel aan een bestaand gebouw, waarbij het nieuwe deel een beschermd volume heeft dat kleiner is dan of gelijk is aan 800 m3 en geen extra wooneenheden bevat, al dan niet voorafgegaan door sloopwerkzaamheden;\nb) een functiewijziging met een beschermd volume kleiner dan of gelijk aan 800 m3."},{"id":"e7","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-98d5a84e15f9e4cf7077ac81","versionId":"1484926","versionStart":"2023-10-15","quote":"2° EPC bouw: het energieprestatiecertificaat bij de bouw, vermeld in artikel 9.2.11 van het Energiebesluit van 19 november 2010;"}],"actor":{"text":"Applies to the title of the decree in which art. 5.48 stands (VMSW premiums to housing companies); no actor is addressed by the definitions themselves.","evidenceIds":["e1"]},"action":{"text":"Classifies works on a building as herbouw, ingrijpende energetische renovatie, ontmanteling or renovatie, and defines prefabricated facade and roof elements and the EPC bouw.","evidenceIds":["e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Herbouw: new part with protected volume over 800 m³, or containing at least one dwelling unit, or at least 75% of the outer envelope new.","evidenceIds":["e3"]},{"text":"Ingrijpende energetische renovatie: change of use over 800 m³, or full replacement of the climate generators and insulation of at least 75% of the envelope bordering the outside.","evidenceIds":["e4"]},{"text":"Ontmanteling: protected volume over 3000 m³ before the works, load-bearing structure kept, climate installations and at least 75% of the outer envelope replaced.","evidenceIds":["e5"]},{"text":"Renovatie: works on an existing building, including a new part of at most 800 m³ without extra dwelling units, or a change of use of at most 800 m³, when none of the other three applies.","evidenceIds":["e6"]}],"quantities":[{"text":"Thresholds: 800 m³ protected volume, 3000 m³ for ontmanteling, 75% of the envelope.","evidenceIds":["e3","e4","e5","e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Besluit Vlaamse Codex Wonen van 2021 (SHA-256 01d95548…); art. 5.48 is shown in its version from 15 October 2023 (version ID 1484926). Whether these versions are still in force on 9 December 2026, and any later amendment, was not verified.","The premiums that use these definitions (arts. 5.49 to 5.54, which in the archive appear in versions from 10 October 2026, including amounts per m² for insulation placed by a contractor) are outside this batch and were read only as context; their applicability was not checked. The definitions are close to, but are not, the Energiebesluit definitions used for EPB requirements.","A Flie job record could let the office tag the type of works a housing-company client classifies them as; Flie must not classify works itself or claim premium eligibility.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-10-15","evidenceIds":["e1","e3","e4","e5","e6"],"note":"Start of the archived version of art. 5.48 of the Besluit Vlaamse Codex Wonen van 2021, the only article quoted. The amending decree is not archived. The premium articles that use these definitions were amended again from 10 October 2026, but art. 5.48 was not."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-5f17d87f-48cf-4edc-ac8b-d5b40163e6d3

- inputSha256: `cbd744616352e55cbf0dd21e6faa5626f9e9b81891429a41f91e935b247eb788`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-17fe9237a77c4854ec9c37bd (context), flemish-housing-code-government-decree-2021/p-e3990f9b8723454124d66b29 (cited), flemish-housing-code-government-decree-2021/p-d0007deaa6ba4d5e8437d16d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5f17d87f-48cf-4edc-ac8b-d5b40163e6d3","kind":"definition","title":"Besluit Vlaamse Codex Wonen art. 5.47/8 (version from 30 June 2023): for the subsidies of titles 1/1 and 1/2 (social and conventioned rental housing by housing companies and private initiators), a 'grondige renovatie' is an energy renovation, other than a major energy renovation under the Energiebesluit, carried out in the five years before the subsidy application, that improves the dwelling's valid EPC label by at least two labels and to at least label B; for a building that cannot have an EPC, the dwelling must have at least label B after the renovation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-e3990f9b8723454124d66b29","versionId":"1483248","versionStart":"2023-06-30","quote":"In de titel 1/1 en 1/2 wordt verstaan onder grondige renovatie: een energetische renovatie, met uitzondering van een ingrijpende energetische renovatie als vermeld in artikel 1.1.1, §2, 50°, van het Energiebesluit van 19 november 2010, waarvan de initiatiefnemer aantoont dat die in de vijf jaar voorafgaand aan de datum van de subsidieaanvraag, uitgevoerd is, waarbij het label van het geldige energieprestatiecertificaat van de woning, vermeld in artikel 1.1.1, §2, 37°, van het vermelde besluit, verbetert met minstens twee labels en minstens tot label B"},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-e3990f9b8723454124d66b29","versionId":"1483248","versionStart":"2023-06-30","quote":"Als het bestaande gebouw niet in aanmerking komt voor een energieprestatiecertificaat als vermeld in artikel 1.1.1, §2, 37°, van het Energiebesluit van 19 november 2010, is er sprake van een grondige renovatie als de woning na de renovatie, waarvan de initiatiefnemer aantoont dat die in de vijf jaar voorafgaand aan de datum van de subsidieaanvraag, uitgevoerd is, minstens het vermelde label B van het geldige energieprestatiecertificaat van de woning, vermeld in artikel 1.1.1, §2, 37°, van het Energiebesluit van 19 november 2010, heeft."}],"actor":{"text":"Initiator (initiatiefnemer) applying for a subsidy under titles 1/1 or 1/2, who must show the renovation.","evidenceIds":["e1"]},"action":{"text":"Defines 'grondige renovatie' by an EPC label improvement of at least two labels and to at least label B, excluding a major energy renovation.","evidenceIds":["e1"]},"conditions":[{"text":"For an existing building not eligible for an EPC: at least label B after the renovation.","evidenceIds":["e2"]}],"exceptions":[{"text":"A major energy renovation (ingrijpende energetische renovatie, Energiebesluit art. 1.1.1, § 2, 50°) is not a 'grondige renovatie' in this sense.","evidenceIds":["e1"]}],"timing":[{"text":"The renovation was carried out in the five years before the date of the subsidy application.","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Besluit Vlaamse Codex Wonen van 2021 (SHA-256 01d95548…); art. 5.47/8 is shown in its version from 30 June 2023 (version ID 1483248). Whether these versions are still in force on 9 December 2026, and any later amendment, was not verified.","Titles 1/1 and 1/2 are the subsidies for housing companies (art. 5.47/1) and private initiators (art. 5.47/3-5.47/6) that realise conventioned or social rental housing; the Energiebesluit definitions referred to were not read here.","The label is evidenced by EPCs drawn up by energy experts; Flie can store a customer's documents but must not state that a project meets the definition.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-06-30","evidenceIds":["e1","e2"],"note":"Start of the archived version of art. 5.47/8 of the Besluit Vlaamse Codex Wonen van 2021, the only article quoted. The act that inserted or changed it, with any rule for subsidy applications filed earlier, is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7a052e0b-d4e8-496a-9ef6-0f27d2407033

- inputSha256: `a52ccea3de8750858884ede7e5c19501c6ec1df64d21a8815d4fbdfb2a1fa39b`
- dependencyDigests: `{"lk-ab684187-6a0b-48b5-92cd-5d4a9dcb9706": "4135d95587df2ccf199cd191b8747222f4e73ed5f1afffc24b4c8b9f66891177"}`
- passages: flemish-housing-code-government-decree-2021/p-ae008a4f13c92912eeb01d14 (context), flemish-housing-code-government-decree-2021/p-e1129a990aaf95c3582fc549 (cited), flemish-housing-code-government-decree-2021/p-b0fc5d43d00c7b7d45d39a2e (cited), flemish-housing-code-government-decree-2021/p-cdfec301d5909e7120e3380a (context), flemish-housing-code-government-decree-2021/p-3010681a894f7d09f07470be (context), flemish-housing-code-government-decree-2021/p-0022a405b68319ea46e11655 (cited), flemish-housing-code-government-decree-2021/p-6adef4ee871791f69adbffe5 (context), flemish-housing-code-government-decree-2021/p-73cea6099c65273d8e6d19a3 (cited), flemish-housing-code-government-decree-2021/p-8388591caba5324b18fcc817 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7a052e0b-d4e8-496a-9ef6-0f27d2407033","kind":"financial","title":"Besluit Vlaamse Codex Wonen art. 5.191 §§ 2, 3 and 3/1 (version from 1 January 2026): the renovation allowance is computed per category of works on the eligible investment amount and is 50% for a landlord who lets the dwelling for at least nine years to a housing company and for an occupant in income category 4 and 35% for an occupant in income category 3; for replacing glazing in existing joinery (3°, d)) it is 64 euro per m², capped at 50% or 35% of the eligible investment","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-e1129a990aaf95c3582fc549","versionId":"1536102","versionStart":"2026-01-01","quote":"§2. De tegemoetkoming wordt berekend per categorie van werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 6°, op basis van het in aanmerking te nemen investeringsbedrag, vermeld in artikel 5.189, § 6."},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-b0fc5d43d00c7b7d45d39a2e","versionId":"1536102","versionStart":"2026-01-01","quote":"Het percentage, vermeld in het eerste lid, bedraagt:\n1° 50% voor de verhuurder;\n2° 50% voor de bewoner die voldoet aan de inkomensgrenzen van inkomenscategorie 4, vermeld in artikel 5.187, tweede lid, 4°;\n3° 35% voor de bewoner die voldoet aan de inkomensgrenzen van inkomenscategorie 3, vermeld in artikel 5.187, tweede lid, 3°."},{"id":"e3","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-b0fc5d43d00c7b7d45d39a2e","versionId":"1536102","versionStart":"2026-01-01","quote":"§3/1. In afwijking van paragraaf 2 en 3 bedraagt de tegemoetkoming voor de werkzaamheden vermeld in artikel 5.189, §2, eerste lid, 3°, d), 64 euro/m² , begrensd op 50% van het in aanmerking te nemen investeringsbedrag, vermeld in artikel 5.189, §6, voor de verhuurder en voor de bewoner, vermeld in paragraaf 3, tweede lid, 2°, en begrensd op 35% voor de bewoner, vermeld in paragraaf 3, tweede lid, 3°."},{"id":"e4","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-0022a405b68319ea46e11655","versionId":"1448046","versionStart":"2022-07-01","quote":"8° verhuurder: de meerderjarige particulier of vennootschap die de premiewoning op de aanvraagdatum voor de duur van minstens negen jaar verhuurt aan een woonmaatschappij met het oog op de onderverhuring ervan."},{"id":"e5","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-0022a405b68319ea46e11655","versionId":"1448046","versionStart":"2022-07-01","quote":"2° aanvrager:\na) de particulier, houder van het zakelijk recht van de premiewoning, die de aanvraag indient in naam van de bewoner;\nb) de verhuurder, vermeld in punt 8° ;"},{"id":"e6","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-73cea6099c65273d8e6d19a3","versionId":"1536102","versionStart":"2026-01-01","quote":"De tegemoetkoming die wordt toegekend aan de aanvrager, wordt beperkt overeenkomstig het proportionele aandeel dat de premiewoning heeft in de gemeenschappelijke delen van het appartementsgebouw."}],"actor":{"text":"The applicant: the occupant, or a landlord who lets the dwelling for at least nine years to a housing company.","evidenceIds":["e5","e4"]},"action":{"text":"The allowance is a percentage of the eligible investment per category, depending on the applicant's status and income category.","evidenceIds":["e1","e2"]},"conditions":[{"text":"'Landlord' (verhuurder) means only the adult private person or company that lets the premium dwelling for at least nine years to a housing company for subletting; another landlord gets nothing under this rule.","evidenceIds":["e4"]}],"exceptions":[{"text":"Glazing replacement in existing joinery (3°, d)): 64 euro per m², capped at the percentage of the eligible investment.","evidenceIds":["e3"]},{"text":"Works on the common parts of an apartment building: a proportional share, reduced by the corresponding Energiebesluit premiums (§ 5).","evidenceIds":["e6"]}],"quantities":[{"text":"50% (landlord letting to a housing company; occupant in income category 4) or 35% (occupant in income category 3); 64 euro/m² for glazing only.","evidenceIds":["e2","e3","e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Besluit Vlaamse Codex Wonen van 2021 (SHA-256 01d95548…); art. 5.191 is shown in its version from 1 January 2026 (version ID 1536102). Whether these versions are still in force on 9 December 2026, and any later amendment, was not verified.","§ 3/1 second subparagraph (cap when 3°, d) is combined with other joinery works) was read but is not restated in full.","Recorded for context only: under REG-4a1509f9 Flie never computes a premium amount for a customer.","LR5 improvement 2026-12-24: the landlord is limited to the definition of art. 5.186, the applicant is named as actor, and the rule on common parts is mentioned.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"DEPENDS_ON","target":"lk-ab684187-6a0b-48b5-92cd-5d4a9dcb9706","evidenceIds":["e6"],"note":"That record holds the rules on common parts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1","e2","e3","e6"],"note":"Start of the archived version of art. 5.191 of the Besluit Vlaamse Codex Wonen van 2021. The definitions of applicant and landlord (art. 5.186) are from 1 July 2022. The act that made the 2026 version is not archived, so it is not verified which text covers applications filed before 1 January 2026 or which of the amounts are older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### flemish-heritage-government-decree-2014 p-9c48b2235859a31d683b88d8 (context by lk-220870bc-dd98-4463-8418-340da28c6e86, lk-4b7061ce-1e20-47db-91bf-c7077c9bbc57)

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

### flemish-heritage-local-policy-amendment-2022-09-02 p-ef22941f26e87e0ccd86ac9a (context by lk-220870bc-dd98-4463-8418-340da28c6e86, lk-3d025e88-6a6d-4030-a982-7ca43277b72e, lk-4b7061ce-1e20-47db-91bf-c7077c9bbc57, lk-81c25356-4c21-4aab-9a77-9875111d1d4f)

```text
Artikel 93. ( 01/01/2023 - ... )
Het decreet van 10 juni 2022 tot wijziging van het Onroerenderfgoeddecreet van 12 juli 2013, wat betreft de uitvoering van de visienota lokaal erfgoedbeleid en de toekenning van beboetingsbevoegdheid aan de gewestelijke beboetingsentiteit treedt in werking op 1 januari 2023, met uitzondering van artikel 2, 2°, artikel 41, 42, 44, 2°, artikel 45, 46, 2°, 47, 48, 49, 50, 51 en 52 die in werking treden tien dagen na de dag van de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-4307bba4e6b3180e441d2cee (cited by lk-220870bc-dd98-4463-8418-340da28c6e86, lk-3d025e88-6a6d-4030-a982-7ca43277b72e, lk-4b7061ce-1e20-47db-91bf-c7077c9bbc57, lk-81c25356-4c21-4aab-9a77-9875111d1d4f)

```text
Artikel 94. ( 01/01/2023 - ... )
Dit besluit treedt in werking op 1 januari 2023, met uitzondering van:
a) artikel 11 tot en met 18 en artikel 46 tot en met 54 die in werking treden op 1 januari 2026;
b) artikel 80 tot en met 84 die in werking treden tien dagen na de dag van de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-d4e0a5aac38050c91ea89027 (context by lk-220870bc-dd98-4463-8418-340da28c6e86, lk-3d025e88-6a6d-4030-a982-7ca43277b72e, lk-4b7061ce-1e20-47db-91bf-c7077c9bbc57, lk-81c25356-4c21-4aab-9a77-9875111d1d4f)

```text
Artikel 95. ( 01/01/2023 - ... )
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-0eefb82614809b2ef57333d2 (context by lk-220870bc-dd98-4463-8418-340da28c6e86)

```text
Artikel 62. ( 01/01/2023 - ... )
In artikel 10.1.27 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 14 december 2018, wordt tussen het eerste en het tweede lid een lid ingevoegd, dat luidt als volgt:
"Het erkend onroerenderfgoeddepot bezorgt de volgende documenten aan het agentschap voor de evaluaties, vermeld in het eerste lid:
1° een tussentijds inhoudelijk rapport;
2° een inhoudelijk eindrapport.".
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-f7d867b6e6d497f3834b8af2 (cited by lk-220870bc-dd98-4463-8418-340da28c6e86)

```text
Artikel 63. ( 01/01/2023 - ... )
Aan hoofdstuk 10, afdeling 1, van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 14 december 2018, wordt een onderafdeling 3, die bestaat uit artikel 10.1.29 tot en met 10.1.42, toegevoegd, die luidt als volgt:
"Onderafdeling 3. De subsidiëring van erkende onroerenderfgoedgemeenten in het kader van een samenwerkingsovereenkomst
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-b699a71b0a1e79c1537ffc8a (context by lk-220870bc-dd98-4463-8418-340da28c6e86)

```text
Art. 10.1.29. De minister kan overeenkomstig de bepalingen van dit besluit en binnen de perken van de daarvoor bestemde kredieten op de begroting van de Vlaamse Gemeenschap een subsidie toekennen aan een erkende onroerenderfgoedgemeente in het kader van een samenwerkingsovereenkomst.
```

### flemish-heritage-government-decree-2014 p-88d1ea528aeab3aa6e4a394b (context by lk-3d025e88-6a6d-4030-a982-7ca43277b72e)

```text
Uiterlijk op 1 november van het jaar waarin de subsidieaanvraag is goedgekeurd, ondertekenen het agentschap en het erkende onroerenderfgoeddepot waaraan de subsidie is toegekend een samenwerkingsovereenkomst.
De samenwerkingsovereenkomst bevat minstens de volgende elementen:
1° het bedrag van de jaarlijkse subsidie;
2° de looptijd;
3° de rapporteringsverplichtingen met het oog op het jaarlijkse toezicht, vermeld in artikel 10.1.26;
4° de rapporteringsverplichtingen met het oog op de driejaarlijkse evaluatie, vermeld in artikel 10.1.27;
5° een afsprakennota met de te bereiken doelstellingen.
```

### flemish-heritage-government-decree-2014 p-09a3ae04210ae970cfde3361 (cited by lk-3d025e88-6a6d-4030-a982-7ca43277b72e, lk-4b7061ce-1e20-47db-91bf-c7077c9bbc57)

```text
De subsidie bevat personeelsmiddelen voor eigen personeel.
De jaarlijkse basissubsidie bedraagt minstens 85.000 euro en wordt vermeerderd met een bedrag dat is gekoppeld aan de volgende criteria, met als referentiedatum 1 januari van het jaar waarin de ontvankelijke subsidieaanvraag is goedgekeurd:
1° het aantal inwoners, ingeschreven in het bevolkingsregister van de gemeenten die deel uitmaken van het gebied waar het onroerenderfgoeddepot zijn receptieve diensten verleent;
2° de oppervlakte van het gebied waar het onroerenderfgoeddepot zijn receptieve diensten verleent;
3° de grootte van de collectie.
De minister stelt de eenheidsprijzen per criterium vast.
```

### flemish-heritage-government-decree-2014 p-d1c40e98803deaf7add4df47 (cited by lk-3d025e88-6a6d-4030-a982-7ca43277b72e, lk-4b7061ce-1e20-47db-91bf-c7077c9bbc57)

```text
De subsidie wordt gedurende de looptijd van de samenwerkingsovereenkomst jaarlijks beschikbaar gesteld in de vorm van een voorschot en een saldo:
1° een voorschot van 80 % van het jaarlijkse subsidiebedrag wordt uitbetaald uiterlijk op 1 april van het lopende werkingsjaar;
2° een saldo van het jaarlijkse subsidiebedrag wordt uitbetaald na de uitvoering van het jaarlijks toezicht op de aanwending van de subsidie, vermeld in artikel 10.1.26, op basis van verantwoorde kosten.
```

### flemish-heritage-government-decree-2014 p-92786868a0052424e84000c9 (context by lk-3d025e88-6a6d-4030-a982-7ca43277b72e)

```text
Het agentschap beoordeelt de ontvankelijke subsidieaanvraag van de erkende intergemeentelijke onroerenderfgoeddienst en brengt daarover advies uit aan de minister.
```

### flemish-heritage-government-decree-2014 p-85d41d0c735a9dffb9b88126 (cited by lk-3d025e88-6a6d-4030-a982-7ca43277b72e)

```text
De minister kan overeenkomstig de bepalingen van dit besluit en binnen de perken van de daarvoor bestemde kredieten op de begroting van de Vlaamse Gemeenschap een subsidie toekennen aan een erkend onroerenderfgoeddepot in het kader van een samenwerkingsovereenkomst.
```

### flemish-heritage-government-decree-2014 p-9a35cbd4771ae8af9758125d (context by lk-3d025e88-6a6d-4030-a982-7ca43277b72e)

```text
De samenwerkingsovereenkomst heeft een looptijd van zes jaar.
De samenwerkingsovereenkomst vangt aan op 1 januari van het jaar dat volgt op het jaar waarin de subsidieaanvraag is goedgekeurd.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-d29a5e78a696545d82768f07 (context by lk-3d025e88-6a6d-4030-a982-7ca43277b72e)

```text
Artikel 59. ( 01/01/2023 - ... )
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-a3d6cf2a6c380f3082b19468 (cited by lk-3d025e88-6a6d-4030-a982-7ca43277b72e, lk-4b7061ce-1e20-47db-91bf-c7077c9bbc57)

```text
Artikel 10.1.24, eerste lid van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 14 december 2018, wordt vervangen door wat volgt:
"De subsidie bevat personeelsmiddelen voor eigen personeel".
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-130bdc0a47aa27db63465d6e (cited by lk-3d025e88-6a6d-4030-a982-7ca43277b72e, lk-4b7061ce-1e20-47db-91bf-c7077c9bbc57)

```text
Artikel 60. ( 01/01/2023 - ... )
In artikel 10.1.25 van hetzelfde besluit worden de volgende wijzigingen aangebracht:
1° in punt 1° wordt de zinsnede "70%" vervangen door de zinsnede "80%";
2° in punt 2° wordt het woord "toezicht" vervangen door de woorden "toezicht op de aanwending van de subsidie".
```

### flemish-heritage-government-decree-2014 p-75b805081738a7dd016d9f15 (cited by lk-4b7061ce-1e20-47db-91bf-c7077c9bbc57)

```text
Het agentschap oefent het jaarlijkse toezicht uit op de aanwending van de subsidie en kan hiervoor alle initiatieven nemen die het nodig acht.
Met het oog op het toezicht, vermeld in het eerste lid, dient het erkende onroerenderfgoeddepot een financiële rapportering in bij het agentschap uiterlijk op 30 april.
Met het oog op het toezicht, vermeld in het eerste lid, kan de minister nader bepalen welke kosten al dan niet in aanmerking komen voor subsidiëring.
Het agentschap brengt het erkende onroerenderfgoeddepot schriftelijk op de hoogte van de resultaten van het jaarlijkse toezicht.
Als er bij het jaarlijkse toezicht ernstige tekortkomingen worden vastgesteld, wordt het saldo niet of slechts gedeeltelijk uitbetaald.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-7061a4adacb34bc3bfc54382 (context by lk-4b7061ce-1e20-47db-91bf-c7077c9bbc57)

```text
Artikel 61. ( 01/01/2023 - ... )
In artikel 10.1.26, tweede lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 december 2018, wordt de datum "31 mei" vervangen door de datum "30 april".
```

### flemish-heritage-government-decree-2014 p-ceb0692427a7f212f24e3c8b (context by lk-4ee68fb6-1d3a-42f8-b9e6-77b90ec31a60)

```text
...
```

### flemish-heritage-government-decree-2014 p-27be64831982b30a913b27e0 (cited by lk-4ee68fb6-1d3a-42f8-b9e6-77b90ec31a60)

```text
Er kan in hetzelfde kalenderjaar voor hetzelfde beschermde goed, hetzelfde erfgoedlandschap, of een deel ervan dat een opzichzelfstaand geheel vormt, hoogstens één erfgoedpremie aangevraagd worden volgens de standaardprocedure op voorwaarde dat het totaalbedrag van de aanvaarde kostenramingen van de werken of diensten waarvoor een erfgoedpremie volgens de standaardprocedure wordt aangevraagd in een periode van vijf opeenvolgende jaren niet meer dan 500.000 euro is.
In afwijking van het eerste lid kan een premienemer in hetzelfde kalenderjaar voor werken of diensten aan hetzelfde beschermde cultuurhistorisch landschap, hetzelfde erfgoedlandschap, of een deel ervan dat een opzichzelfstaand geheel vormt, in aanmerking komen voor twee erfgoedpremies volgens de standaardprocedure op voorwaarde dat het totaalbedrag van de aanvaarde kostenramingen van de werken en diensten waarvoor een erfgoedpremie volgens de standaardprocedure wordt aangevraagd in een periode van vijf opeenvolgende jaren niet meer is dan 500.000 euro voor hetzelfde beschermde cultuurhistorisch landschap, hetzelfde erfgoedlandschap, of een deel ervan dat een opzichzelfstaand geheel vormt.
Als blijkt dat het totaalbedrag van de gezamenlijke aanvaarde kostenramingen vermeld in het eerste en tweede lid meer dan 500.000 euro is, zal de aanvaarde kostenraming van de laatst aangevraagde erfgoedpremie volgens de standaardprocedure verlaagd worden.
```

### flemish-heritage-government-decree-2014 p-3666e905fdaa5f47c6426334 (context by lk-4ee68fb6-1d3a-42f8-b9e6-77b90ec31a60)

```text
De wijziging van de zakelijkrechthouder van onroerende goederen die het voorwerp vormen van een premieaanvraag is mogelijk. Het agentschap moet daarvan bij het verlijden van de akte of in voorkomend geval bij de vestiging van het vruchtgebruik door de premienemer op de hoogte worden gebracht.
Als de premienemer niet wordt gewijzigd, moet het agentschap in het bezit worden gesteld van de formele bevestiging van de nieuwe eigenaar of van de zakelijkrechthouder dat de oorspronkelijke premienemer met zijn goedkeuring de opdrachtgever blijft van de beheersmaatregelen, werkzaamheden of diensten, en de kosten ervan draagt.
De wijziging van premienemer is mogelijk op voorwaarde dat de nieuwe premienemer de opdrachtgever is van de beheersmaatregelen, werkzaamheden of diensten en dat hij de kosten ervan draagt.
Een premienemer kan nog gewijzigd worden:
1° als het gaat om een aanvraag van een erfgoedpremie volgens de standaardprocedure, tot op het moment van de aanvraag tot uitbetaling van de premie;
2° als het gaat om een aanvraag van een erfgoedpremie via oproep, zolang de geplande werken of diensten nog niet gestart zijn, of zolang er nog geen voorschot is uitbetaald.
De wijziging van premienemer vereist het akkoord van de oorspronkelijke en de nieuwe premienemer en van het agentschap.
Bij de wijziging van premienemer kan geen hoger premiepercentage worden toegekend, ook niet als het statuut van de nieuwe premienemer dat bepaalt. De premie zal echter wel worden verlaagd als het gaat om een verhoogde premie, en als de nieuwe premienemer niet langer voldoet aan de voorwaarden om in aanmerking te komen voor een verhoogde premie.
```

### flemish-heritage-permits-premiums-amendment-2020-12-11 p-0803f2502c0a2722d2e7e2cc (cited by lk-4ee68fb6-1d3a-42f8-b9e6-77b90ec31a60, lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710, lk-e1d6f5cf-f686-45ae-8ee4-8749db063519, lk-ec3b841c-efc1-412a-b2ca-064f4e7a9017, lk-f8560214-6252-4b42-903e-00f6af2ff878)

```text
Artikel 75. ( 15/12/2020 - ... )
Voor de berekening van het totaalbedrag van maximaal 500.000 euro over een periode van vijf opeenvolgende jaren zoals vermeld in artikel 11.2.14, eerste en tweede lid van het Onroerenderfgoedbesluit van 16 mei 2014 worden enkel aanvragen voor premies volgens de standaardprocedure vanaf de inwerkingtreding van dit besluit in rekening gebracht.
```

### flemish-heritage-permits-premiums-amendment-2020-12-11 p-bcaa6be0288119ae01709398 (cited by lk-4ee68fb6-1d3a-42f8-b9e6-77b90ec31a60, lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710, lk-e1d6f5cf-f686-45ae-8ee4-8749db063519, lk-ec3b841c-efc1-412a-b2ca-064f4e7a9017, lk-f8560214-6252-4b42-903e-00f6af2ff878)

```text
Artikel 76. ( 15/12/2020 - ... )
Dit besluit treedt in werking op de dag van de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-heritage-permits-premiums-amendment-2020-12-11 p-230c05153d14bf927fd196b2 (context by lk-4ee68fb6-1d3a-42f8-b9e6-77b90ec31a60, lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710, lk-e1d6f5cf-f686-45ae-8ee4-8749db063519, lk-ec3b841c-efc1-412a-b2ca-064f4e7a9017, lk-f8560214-6252-4b42-903e-00f6af2ff878)

```text
Artikel 77. ( 15/12/2020 - ... )
De Vlaamse minister, bevoegd voor het onroerend erfgoed, is belast met de uitvoering van dit besluit.
Vlaamse Codex, officiële website van de Vlaamse Overheid - https://codex.vlaanderen.be
Geconsolideerde versie die geldt op 24/12/2026
```

### flemish-heritage-permits-premiums-amendment-2020-12-11 p-45620aea6c9e4784f608cb2c (context by lk-4ee68fb6-1d3a-42f8-b9e6-77b90ec31a60, lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710, lk-e1d6f5cf-f686-45ae-8ee4-8749db063519)

```text
Hoofdstuk 2. Slotbepalingen (... - ...)
```

### flemish-heritage-permits-premiums-amendment-2020-12-11 p-f3f971fba217c0b2db4104ca (cited by lk-4ee68fb6-1d3a-42f8-b9e6-77b90ec31a60, lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710, lk-e1d6f5cf-f686-45ae-8ee4-8749db063519)

```text
Artikel 73. ( 15/12/2020 - ... )
Ontvankelijke premieaanvragen, ingediend vóór de datum van inwerkingtreding van dit besluit, worden behandeld conform de regels die golden voorafgaand aan die datum.
```

### flemish-heritage-permits-premiums-amendment-2020-12-11 p-c9447da96a385cf6d9cb42f6 (context by lk-4ee68fb6-1d3a-42f8-b9e6-77b90ec31a60, lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710, lk-e1d6f5cf-f686-45ae-8ee4-8749db063519)

```text
Artikel 74. ( 15/12/2020 - ... )
Vanaf 10 december 2020 kunnen geen aanvragen voor erfgoedpremies volgens de bijzondere procedure worden ingediend.
```

### flemish-heritage-government-decree-2014 p-d9a2cba640566331b10c008a (cited by lk-81c25356-4c21-4aab-9a77-9875111d1d4f)

```text
Voor archeologische opgravingen bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet kan een premie voor archeologisch onderzoek van menselijke inhumatieresten worden toegekend als aan al de volgende voorwaarden is voldaan:
1° de archeologische opgraving moet uitgevoerd zijn overeenkomstig het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit, de code van goede praktijk en de omschrijving in de archeologienota of nota waarvan akte genomen is;
2° de premienemer mag de laatste tien jaar bij definitieve gerechtelijke of bestuurlijke beslissing niet schuldig bevonden zijn aan deelname aan een inbreuk of een misdrijf als vermeld in het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten, het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium, het decreet van 16 april 1996 betreffende de landschapszorg, het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit of erfgoedwetgeving van een lidstaat van de Europese Unie;
3° het bedrag van de premie dat is berekend conform artikel 11.11.4 van dit besluit, op basis van het uitgevoerde onderzoek van menselijke inhumatieresten, bedraagt minstens 25.000 euro.
```

### flemish-heritage-government-decree-2014 p-4cc720d16bdf288ec3e83d65 (cited by lk-81c25356-4c21-4aab-9a77-9875111d1d4f)

```text
De premie voor archeologisch onderzoek van menselijke inhumatieresten wordt berekend door de variabelen die overeenstemmen met het uitgevoerde onderzoek van menselijke inhumatieresten, toe te passen en dat bedrag te vermenigvuldigen met 60%.
De minister stelt de variabelen, vermeld in het eerste lid, vast. Om de premie voor archeologisch onderzoek van menselijke inhumatieresten te berekenen, zijn de variabelen van toepassing die gelden op het moment van de aanvang van de archeologische opgraving.
De premie voor archeologisch onderzoek van menselijke inhumatieresten bedraagt maximaal 500.000 euro.
```

### flemish-heritage-government-decree-2014 p-3af2591d9175b9e3374a1020 (context by lk-81c25356-4c21-4aab-9a77-9875111d1d4f)

```text
Het archeologisch onderzoek van menselijke inhumatieresten mag ook gefinancierd worden met andere overheidsbijdragen. De gezamenlijke overheidsbijdragen, met inbegrip van eventuele Europese middelen, kunnen evenwel niet meer bedragen dan de totale en aangetoonde kostprijs van het archeologisch onderzoek.
```

### flemish-heritage-government-decree-2014 p-7eceecaddcf1ae61c5292ef5 (context by lk-81c25356-4c21-4aab-9a77-9875111d1d4f)

```text
Binnen de perken van de daarvoor op de begroting van de Vlaamse Gemeenschap beschikbare kredieten kan een premie voor archeologisch onderzoek van menselijke inhumatieresten worden toegekend.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-ce46be4facd1c609f4b68412 (context by lk-81c25356-4c21-4aab-9a77-9875111d1d4f)

```text
Artikel 87. ( 01/01/2023 - ... )
Als de archeologienota of de nota vóór 1 januari 2023 werd gemeld voor aktename, wordt de aanvraag voor een premie voor archeologisch vooronderzoek met ingreep in de bodem vermeld in artikel 11.10.2 van het Onroerenderfgoedbesluit van 16 mei 2014 behandeld conform de regels die golden voorafgaand aan die datum.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-60af0d4f696b2d05997e535a (cited by lk-81c25356-4c21-4aab-9a77-9875111d1d4f)

```text
Artikel 88. ( 01/01/2023 - ... )
Archeologisch onderzoek van menselijke inhumatieresten komt alleen in aanmerking voor de premie vermeld in artikel 11.11.1 van het Onroerenderfgoedbesluit van 16 mei 2014 als het veldwerk van dat onderzoek aanvangt na 1 januari 2023.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-8d3fc0bc3a7ad6aa5254d4c0 (context by lk-81c25356-4c21-4aab-9a77-9875111d1d4f)

```text
Artikel 89. ( 01/01/2023 - ... )
Onroerenderfgoedgemeenten die erkend zijn voor de inwerkingtreding van dit besluit of een erkenning aanvragen in 2023, stellen in afwijking van artikel 3.2.1, eerste lid, 10° binnen een jaar na de inwerkingtreding van dit besluit een gemeentelijke verbalisant onroerend erfgoed aan.
```

### flemish-heritage-government-decree-2014 p-820345ccf8b2d808f58f2cd6 (context by lk-a648c473-f87d-4f95-9904-21f54f3528fe)

```text
De archeologische opgraving mag ook gefinancierd worden met andere overheidsbijdragen. De gezamenlijke overheidsbijdragen, met inbegrip van eventuele Europese middelen, kunnen evenwel niet meer bedragen dan het product van de forfaitaire basiskosten en de variabelen die overeenstemmen met de aangetroffen toestand, zoals vastgesteld door de minister.
```

### flemish-heritage-government-decree-2014 p-efe9cf2492bb78ddb18ec208 (cited by lk-a648c473-f87d-4f95-9904-21f54f3528fe)

```text
In het kader van een verplicht uit te voeren archeologische opgraving kan hoogstens één premie voor buitensporige opgravingskosten toegekend worden.
```

### flemish-heritage-government-decree-2014 p-cbb746f23df7306ca7cdea96 (context by lk-a648c473-f87d-4f95-9904-21f54f3528fe)

```text
Een premienemer dient de aanvraag voor een premie voor buitensporige opgravingskosten in bij het agentschap.
Het aanvraagdossier bevat een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap.
De minister kan de nadere regels voor de inhoud van het aanvraagdossier bepalen.
```

### flemish-heritage-government-decree-2014 p-dfd527d85eb22ef07f06cfcd (cited by lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710, lk-e1d6f5cf-f686-45ae-8ee4-8749db063519)

```text
De minister beslist na inhoudelijk akkoord van het agentschap met het premiedossier over de toekenning van de premie binnen een termijn van 120 dagen, die ingaat op de dag na de indiening van de aanvraag van een erfgoedpremie. Het agentschap heeft de delegatie om binnen dezelfde termijn te beslissen over de toekenning van premies tot en met 50.000 euro. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing, in voorkomend geval samen met de beslissing van het agentschap over de toelating voor de aangevraagde handelingen.
Als het premiedossier onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. De termijn vermeld in het eerste lid wordt geschorst tijdens de voormelde termijn voor het toevoegen van ontbrekende gegevens of documenten. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als het premiedossier niet in aanmerking komt voor een erfgoedpremie volgens de standaardprocedure of als de waarborgen voor een vakkundige uitvoering onvoldoende worden geacht, weigert het agentschap de aanvraag binnen een termijn van 120 dagen, die ingaat op de dag na de indiening van de aanvraag van een erfgoedpremie. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-fcd64420a76bc80ae93d2bda (cited by lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710, lk-e1d6f5cf-f686-45ae-8ee4-8749db063519)

```text
De premienemer start op straffe van verval van de premie met de werken of diensten binnen een termijn van één jaar, die ingaat op de dag na de beslissing vermeld in artikel 11.2.20, eerste lid. In uitzonderlijke omstandigheden en na uitdrukkelijke toestemming van het agentschap kan die termijn eenmalig verlengd worden met maximaal één jaar. Daarvoor richt de premienemer vóór de termijn verstreken is, schriftelijk of via het daarvoor voorziene digitale platform een gemotiveerd verzoek aan het agentschap.
De premienemer brengt het agentschap minstens vijftien dagen op voorhand schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de start van de werken of diensten en van de vastgelegde uitvoeringstermijn.
In geval van verval van de premie zoals vermeld in het eerste lid, kan de premienemer voor dezelfde werken of diensten geen nieuwe premie aanvragen gedurende een periode van een jaar, die ingaat op de dag na het verstrijken van de termijn van één jaar of de verlengde termijn vermeld in het eerste lid
```

### flemish-heritage-government-decree-2014 p-605529a659812006b0cb54e0 (context by lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710)

```text
Bij de uitbetaling van de erfgoedpremie volgens de standaardprocedure wordt alleen rekening gehouden met de werken of diensten die werkelijk en volgens de regels van de kunst en volgens de beslissing vermeld in artikel 11.2.20 uitgevoerd zijn, en die, in voorkomend geval, bewezen kunnen worden aan de hand van betalingsbewijzen.
```

### flemish-heritage-government-decree-2014 p-dc6ebc0dd3e5545dd9f1eda1 (context by lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710, lk-e1d6f5cf-f686-45ae-8ee4-8749db063519)

```text
De aanvraag van een erfgoedpremie volgens de standaardprocedure kan gelijktijdig ingediend worden met de aanvraag van de toelating voor de geplande handelingen. Het agentschap stelt hiervoor op de website een gecombineerd aanvraagformulier ter beschikking. Een dergelijke gecombineerde aanvraag wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het agentschap.
In afwijking van artikel 6.3.5, eerste lid, wordt de behandelingstermijn van het agentschap verlengd tot 120 dagen.
In voorkomend geval stuurt het agentschap de aanvraag en de bijhorende documenten door naar de onroerenderfgoedgemeente binnen een termijn van vijf dagen, die ingaat op de dag na de indiening van de aanvraag.
```

### flemish-heritage-government-decree-2014 p-fd556e00dc9b31e175109d85 (context by lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710)

```text
...
```

### flemish-heritage-government-decree-2014 p-f6e80181ad0c2f1d712c3fef (cited by lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710)

```text
De premienemer stelt het agentschap minstens vijftien dagen op voorhand schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de start van de werken of diensten.
```

### flemish-heritage-government-decree-2014 p-e1b1e708a57b1e7d67d86582 (context by lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710)

```text
De premienemer brengt het agentschap minstens vijftien dagen voor de aanvang van de werken schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de start ervan en van de vastgelegde uitvoeringstermijn.
```

### flemish-heritage-government-decree-2014 p-b9ff0c2fda25ee176a8890ea (context by lk-b6b84d1f-40b7-40e0-b1e0-d8501684c712)

```text
De erfgoedpremie bedraagt 40 % van de aanvaarde kostenraming, exclusief btw.
```

### flemish-heritage-government-decree-2014 p-da82019de8efe7b13f5c36e0 (cited by lk-b6b84d1f-40b7-40e0-b1e0-d8501684c712)

```text
De premienemer voert de aangevraagde werken volledig en volgens het goedgekeurde dossier uit. Eventuele wijzigingen moeten vooraf voorgelegd worden aan en goedgekeurd worden door het agentschap.
```

### flemish-heritage-government-decree-2014 p-d30d097e1e11ce7d3a2d0d07 (context by lk-b6b84d1f-40b7-40e0-b1e0-d8501684c712)

```text
Een premienemer is verplicht om op de werf aan te geven dat een erfgoedpremie is toegekend. De minister kan daarover nadere richtlijnen bepalen.
```

### flemish-heritage-government-decree-2014 p-3c264baa1597579db3964515 (context by lk-b6b84d1f-40b7-40e0-b1e0-d8501684c712)

```text
Artikel 12.2.1, 3°, van het Onroerenderfgoeddecreet van 12 juli 2013 treedt in werking op 1 januari 2015 met uitzondering van artikel 1, artikel 3, 1°, 2°, 3°, 5° tot en met 8°, 10° en 11°, artikel 4 tot en met 10, artikel 30, 31, 32, 33, § 1, artikel 34, artikel 35, 1° tot en met 8°, 13° en 14°, artikel 36 en artikel 37 van het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium.
```

### flemish-heritage-government-decree-2014 p-c31c201f78e7f9c2d0345db0 (cited by lk-b6b84d1f-40b7-40e0-b1e0-d8501684c712)

```text
Dit besluit treedt in werking op 1 januari 2015.
```

### flemish-heritage-government-decree-2014 p-bb1356f4d7516008a3da5870 (context by lk-b6b84d1f-40b7-40e0-b1e0-d8501684c712)

```text
De Vlaamse minister, bevoegd voor het onroerend erfgoed, de Vlaamse minister, bevoegd voor Energie, Wonen, Steden en Sociale Economie, de Vlaamse minister, bevoegd voor Leefmilieu, Natuur en Cultuur en de Vlaamse minister, bevoegd voor Financiën, Begroting, Werk, Ruimtelijke Ordening en Sport zijn, ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-heritage-government-decree-2014 p-33d54494d48671aa1c47f521 (context by lk-ea9a2ea4-df26-40a1-aeae-c165fdbc9dda)

```text
Een aanduiding als erkende archeoloog type 1 en 2 is van onbepaalde duur en geldt zolang voldaan wordt aan de toepasselijke erkenningsvoorwaarden, vermeld in artikel 3.5.2, 3.5.2/1, 3.5.3 of 3.5.3/1 en aan de opvolgingsvoorwaarden, vermeld in artikel 3.5.7/1.
```

### flemish-heritage-government-decree-2014 p-9c6c9eebe11d3b8765e47091 (cited by lk-ea9a2ea4-df26-40a1-aeae-c165fdbc9dda)

```text
In het kader van de opvolging van de aanduiding als erkende archeoloog moet de erkende archeoloog:
1° wijzigingen die betrekking hebben op de erkenningsvoorwaarden, onmiddellijk schriftelijk melden aan het agentschap;
2° bij de uitvoering van veldwerk een kopie van zijn legitimatiebewijs van erkende archeoloog kunnen voorleggen;
3° archeologisch onderzoek uitvoeren overeenkomstig de bepalingen van het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit en de code van goede praktijk;
4° minstens 1 maal per twee jaar een bijscholing gevolgd hebben over de code van goede praktijk, die georganiseerd wordt door het agentschap,;
5° bij zijn archeologisch onderzoek voldoende toezicht houden op de aspecten van het onderzoek die hij niet zelf uitvoert;
6° als het een natuurlijk persoon is die aangeduid is als erkende archeoloog type 1, blijven beschikken over een archeologische opgravingservaring van minimaal een jaar gedurende de afgelopen tien jaar;
7° als het een rechtspersoon is die aangeduid is als erkende archeoloog type 1, blijven beschikken over minstens één erkende archeoloog type 1 die beschikt over een opgravingservaring van minstens drie jaar gedurende de afgelopen tien jaar.
```

### flemish-heritage-government-decree-2014 p-7f4cfcc383b2342bb9264844 (context by lk-ea9a2ea4-df26-40a1-aeae-c165fdbc9dda)

```text
Een erkende archeoloog type 1 kan het agentschap schriftelijk verzoeken om zijn erkenning aan te passen naar een aanduiding als erkende archeoloog type 2. Het agentschap bevestigt deze wijziging schriftelijk aan de erkende archeoloog binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van het verzoek. De erkende archeoloog kan vanaf de dag van de kennisgeving van de schriftelijke bevestiging alleen nog de activiteiten uitvoeren van een erkende archeoloog type 2.
```

### flemish-heritage-government-decree-2014 p-b50ff6003a30abaf7882105d (context by lk-ec3b841c-efc1-412a-b2ca-064f4e7a9017)

```text
De aanvraagdossiers die voldoen aan de deelnemingsvoorwaarden worden voor advies voorgelegd aan een jury.
In de oproep bepaalt de Vlaamse Regering de nadere regels over de samenstelling, de werking en de organisatie van de jury. Het advies bevat minstens een evaluatie per aanvraagdossier op basis van de beoordelingscriteria en een rangschikking van de projecten.
De jury beoordeelt de aanvraagdossiers op basis van de volgende beoordelingscriteria:
1° de kwaliteit van het concept en de visie die aan de basis liggen van het project, in het algemeen en binnen het thema van de oproep;
2° de maatschappelijke meerwaarde die de uitvoering van het project genereert;
3° de kwaliteit van de uitvoering;
4° het duurzame karakter en de voorbeeldfunctie van het project, in het algemeen en binnen het thema van de oproep;
5° de mate waarin het project bijdraagt aan innovatie binnen de onroerenderfgoedzorg;
6° de financiële en organisatorische haalbaarheid van het project;
7° de proportionaliteit tussen de gevraagde middelen en het beoogde doel;
8° de samenwerkingsgraad met relevante partners;
9° de erkenning van het beschermde goed of het erfgoedlandschap als UNESCO-werelderfgoed of de opname op de indicatieve lijst met het oog op deze erkenning;
10° de toekenning van een Europees erfgoedlabel of de voordracht om daarvoor in aanmerking te komen;
11° de cofinanciering met dwingende voorwaarden;
12° de ontsluiting van het beschermde goed, het erfgoedlandschap, of minstens een representatief deel ervan.
In de oproep bepaalt de Vlaamse Regering het gewicht van de criteria en kan criteria verduidelijken of bijkomende criteria opnemen. Ze kan daarvoor eventuele bijkomende bewijsdocumenten bepalen in de dossiersamenstelling in de oproep vermeld in artikel 11.4.1.
```

### flemish-heritage-government-decree-2014 p-2b9ceeeb3992dee814ec7b00 (cited by lk-ec3b841c-efc1-412a-b2ca-064f4e7a9017)

```text
De premienemer dient uiterlijk op 1 juni van respectievelijk het tweede of vierde jaar van de legislatuur een aanvraagdossier voor een meerjarenpremieovereenkomst schriftelijk of via het daarvoor voorziene digitale platform bij het agentschap in.
Het aanvraagdossier bevat minstens al de volgende documenten:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een conceptnota waaruit blijkt dat het aanvraagdossier voldoet de deelnemingsvoorwaarden en beoordelingscriteria in de oproep;
3° een globale kostenraming;
4° een financieel plan dat aangeeft hoe de werken of diensten gefinancierd zullen worden;
5° een gedetailleerd toestandsrapport;
6° een faseringsplan dat afgestemd is op het beheersplan, waarbij in voorkomend geval de geplande werken of diensten op elkaar worden afgestemd;
7° een rapport over de publieke toegankelijkheid voor, tijdens en na de werken of diensten en over de eventuele bestemming of herbestemming;
8° in voorkomend geval, de bijkomende stukken vermeld in de dossiersamenstelling in de oproep.
Het agentschap gaat na of het aanvraagdossier voldoet aan de deelnemingsvoorwaarden. Als niet is voldaan aan de deelnemingsvoorwaarden, brengt het agentschap de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
De aanvraagdossiers die voldoen aan de deelnemingsvoorwaarden worden conform artikel 11.4.2/1 voor advies voorgelegd aan een jury.
```

### flemish-heritage-government-decree-2014 p-d57c3ca7742d064c053ee521 (context by lk-ec3b841c-efc1-412a-b2ca-064f4e7a9017)

```text
De Vlaamse Regering beslist op basis van het juryadvies vermeld in artikel 11.4.3, vierde lid uiterlijk op 1 oktober van respectievelijk het tweede of vierde jaar van de legislatuur welke projecten in aanmerking komen voor een meerjarenpremieovereenkomst. Het agentschap brengt de aanvragers schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-permits-premiums-amendment-2020-12-11 p-54e803d4f63e7f8d55d2f66c (context by lk-ec3b841c-efc1-412a-b2ca-064f4e7a9017)

```text
Artikel 62. ( 15/12/2020 - ... )
```

### flemish-heritage-permits-premiums-amendment-2020-12-11 p-36f34c8f3abaacac74a848dd (cited by lk-ec3b841c-efc1-412a-b2ca-064f4e7a9017)

```text
Artikel 11.4.3 van hetzelfde besluit wordt vervangen door wat volgt:
"Art. 11.4.3. De premienemer dient uiterlijk op 1 juni van respectievelijk het tweede of vierde jaar van de legislatuur een aanvraagdossier voor een meerjarenpremieovereenkomst schriftelijk of via het daarvoor voorziene digitale platform bij het agentschap in.
Het aanvraagdossier bevat minstens al de volgende documenten:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een conceptnota waaruit blijkt dat het aanvraagdossier voldoet de deelnemingsvoorwaarden en beoordelingscriteria in de oproep;
3° een globale kostenraming;
4° een financieel plan dat aangeeft hoe de werken of diensten gefinancierd zullen worden;
5° een gedetailleerd toestandsrapport;
6° een faseringsplan dat afgestemd is op het beheersplan, waarbij in voorkomend geval de geplande werken of diensten op elkaar worden afgestemd;
7° een rapport over de publieke toegankelijkheid voor, tijdens en na de werken of diensten en over de eventuele bestemming of herbestemming;
8° in voorkomend geval, de bijkomende stukken vermeld in de dossiersamenstelling in de oproep.
Het agentschap gaat na of het aanvraagdossier voldoet aan de deelnemingsvoorwaarden. Als niet is voldaan aan de deelnemingsvoorwaarden, brengt het agentschap de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
De aanvraagdossiers die voldoen aan de deelnemingsvoorwaarden worden conform artikel 11.4.2/1 voor advies voorgelegd aan een jury.".
```

### flemish-heritage-permits-premiums-amendment-2020-12-11 p-b2d582306b08289577ba00df (context by lk-ec3b841c-efc1-412a-b2ca-064f4e7a9017)

```text
Artikel 63. ( 15/12/2020 - ... )
```

### flemish-heritage-government-decree-2014 p-efb5f03a4245bd41c8ed551e (context by lk-f8560214-6252-4b42-903e-00f6af2ff878)

```text
De bijdrage van het Vlaamse Gewest voor een bepaalde fase kan als voorschot aan de premienemer worden uitbetaald. De premienemer dient daarvoor voor 1 september van het desbetreffende jaar schriftelijk of via het daarvoor voorziene digitale platform een verzoek in tot uitbetaling van de middelen die voor dat jaar vastgelegd zijn bij het agentschap. Na de ontvangst van dat verzoek, en na het akkoord van het agentschap, zal de bijdrage van het Vlaamse Gewest die voor de desbetreffende fase is vastgelegd, integraal als voorschot uitbetaald worden.
```

### flemish-heritage-government-decree-2014 p-31175e6dd360ca70838c5888 (cited by lk-f8560214-6252-4b42-903e-00f6af2ff878)

```text
Voor de laatste fase uit de meerjarenpremieovereenkomst kan alleen een voorschot van 50% gevraagd worden. Het agentschap gaat pas over tot de uitbetaling van het resterende saldo na een volledige controle van het einddossier, dat ingediend moet worden door de premienemer na afloop van de werken of diensten en binnen de termijn die daarvoor vastgesteld is in de meerjarenpremieovereenkomst.
Als de premienemer nalaat een einddossier in te dienen binnen de daarvoor vastgelegde termijn in de meerjarenpremieovereenkomst, kan het agentschap de reeds uitbetaalde voorschotten terugvorderen.
```

### flemish-heritage-government-decree-2014 p-c908f6d3e7f38c1ddeda3a96 (context by lk-f8560214-6252-4b42-903e-00f6af2ff878)

```text
Gedurende de looptijd van een meerjarenpremieovereenkomst voor grote of langdurige werkzaamheden aan of in beschermde goederen of in erfgoedlandschappen kunnen geen andere erfgoedpremies toegekend worden voor de desbetreffende beschermde goederen of erfgoedlandschappen, of de delen ervan die het voorwerp vormen van de overeenkomst.
```

### flemish-heritage-permits-premiums-amendment-2020-12-11 p-4ecbb35274d66474e169f2b4 (context by lk-f8560214-6252-4b42-903e-00f6af2ff878)

```text
Artikel 68. ( 15/12/2020 - ... )
In artikel 11.4.11 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 14 december 2018, wordt de zinssnede "een schriftelijk verzoek" vervangen door de zinssnede "schriftelijk of via het daarvoor voorziene digitale platform een verzoek in".
```

### flemish-heritage-permits-premiums-amendment-2020-12-11 p-b551c7c1817b21ae62239bcf (cited by lk-f8560214-6252-4b42-903e-00f6af2ff878)

```text
Artikel 69. ( 15/12/2020 - ... )
In artikel 11.4.12 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 16 december 2016, worden de volgende wijzigingen aangebracht:
1° het woord "meerjarenovereenkomst" wordt telkens vervangen door het woord "meerjarenpremieovereenkomst";
2° de zinsnede "beheersmaatregelen, werkzaamheden of diensten" wordt vervangen door de woorden "werken of diensten".
```

### flemish-heritage-permits-premiums-amendment-2020-12-11 p-abaa72f4aadfc6b8285f96c1 (context by lk-f8560214-6252-4b42-903e-00f6af2ff878)

```text
Artikel 70. ( 15/12/2020 - ... )
In artikel 11.4.15 van hetzelfde besluit wordt het tweede lid opgeheven.
```

### flemish-housing-code-government-decree-2021 p-b6ccfdc752996e6e4dccc946 (cited by lk-584104d7-bb6b-473a-92f4-d55c04729799)

```text
Een herbouw komt niet in aanmerking voor de premie, vermeld in artikel 5.51, als:
1° bij de herbouw alleen gebouwen die niet bestemd zijn voor bewoning en die niet zijn bestemd als basiskot, worden gesloopt voor de realisatie van sociale huurwoningen of basiskoten;
2° niet dezelfde woonmaatschappij de sloop en nieuwbouw laat uitvoeren;
3° er meer dan vijf jaar verstreken is tussen de datum van de voorlopige oplevering van de sloopwerkzaamheden en de premieaanvraag voor de herbouw.
Bij de berekening van de premie van een herbouw kunnen aaneengesloten percelen die in eigendom zijn van dezelfde woonmaatschappij, als een geheel beschouwd worden. De verhoging van het aantal nieuwe woningen of basiskoten dat op hetzelfde geheel van percelen gerealiseerd wordt en in aanmerking komt voor een premie binnen een herbouwproject wordt beperkt tot het laagste van de volgende aantallen:
1° drie woningen of basiskoten;
2° 10% van het oorspronkelijke aantal woningen en basiskoten, afgerond op het eerstvolgende natuurlijke getal.
```

### flemish-housing-code-government-decree-2021 p-36a969a9d0d51b1050f922bf (cited by lk-584104d7-bb6b-473a-92f4-d55c04729799)

```text
§1. De VMSW verstrekt voor een ontmanteling of een ingrijpende energetische renovatie een premie van 15.000 euro per eengezinswoning of niet-gestapelde kamer- of basiskotenwoning van het type gesloten bebouwing, 20.000 euro per eengezinswoning of niet-gestapelde kamer- of basiskotenwoning van het type halfopen of open bebouwing en 10.000 euro per appartement of gestapelde kamer- of basiskotenwoning. Voor een herbouw verstrekt de VMSW 75% van de vermelde bedragen per wooneenheid.
Voor een ingrijpende energetische renovatie wordt de premie, vermeld in het eerste lid, verhoogd met:
1° 200 euro per woning of kamer- of basiskotenwoning als een luchtdichtheidstest voorgelegd kan worden waarmee een v50 van maximaal 3 m³/hm² voor de woning of kamer- of basiskotenwoning in kwestie kan worden aangetoond. De luchtdichtheid wordt gemeten volgens het kwaliteitskader luchtdichtheidsmetingen, in overeenstemming met bijlage 6 van het ministerieel besluit van 28 december 2018;
2° 4000 euro per woning of kamer- of basiskotenwoning voor een collectieve geothermische warmtepomp die door een aannemer nieuw geplaatst is;
3° 6400 euro per woning of kamer- of basiskotenwoning voor een individuele geothermische warmtepomp die door een aannemer nieuw geplaatst is;
4° 3000 euro per woning of kamer- of basiskotenwoning voor een collectieve lucht-waterwarmtepomp die door een aannemer nieuw geplaatst is;
5° 4800 euro per woning of kamer- of basiskotenwoning voor een individuele lucht-waterwarmtepomp die door een aannemer nieuw geplaatst is;
6° ...;
7° ...;
8° 900 euro per eengezinswoning of niet-gestapelde kamer- of basiskotenwoning voor een premieaanvraag waarbij minstens 20 en maximaal 29 woningen binnen hetzelfde project vervangen of gerenoveerd worden;
9° 1200 euro per eengezinswoning of niet-gestapelde kamer- of basiskotenwoning voor een premieaanvraag waarbij minstens 30 en maximaal 44 woningen binnen hetzelfde project vervangen of gerenoveerd worden;
10° 1500 euro per eengezinswoning of niet-gestapelde kamer- of basiskotenwoning voor een project waarbij minstens 45 woningen binnen hetzelfde project vervangen of gerenoveerd worden.
11° 6000 euro voor een eengezinswoning of niet-gestapelde kamer- of basiskotenwoning als na het beëindigen van de werkzaamheden energielabel A wordt behaald;
12° 4500 euro voor een appartement of gestapelde kamer- of basiskotenwoning als na het beëindigen van de werkzaamheden energielabel A wordt behaald.
Om in aanmerking te komen voor de verhoging van de premie, vermeld in het tweede lid, 11° en 12°, legt de woonmaatschappij bij de aanvraag een geldig EPC voor dat is uitgereikt vanaf 1 januari 2019, waaruit blijkt dat de eengezinswoning of de niet-gestapelde kamer- of basiskotenwoning een energielabel E of F had, of dat het appartement of de gestapelde kamer- of basiskotenwoning een energielabel D, E of F had. Binnen een jaar na het beëindigen van de werkzaamheden beschikt de woonmaatschappij over een nieuw geldig EPC of EPC-bouw.
De kosten van de werkzaamheden voor gemeenschappelijke beheerde delen van een appartementsgebouw en waarvoor geen premie als vermeld in het eerste lid, is ontvangen, komen in aanmerking voor de premie, vermeld in paragraaf 2.
```

### flemish-housing-code-government-decree-2021 p-9d637a185824b0143cf0c75f (context by lk-584104d7-bb6b-473a-92f4-d55c04729799)

```text
§2. Voor alle renovaties en niet-vergunningsplichtige werkzaamheden verstrekt de VMSW de volgende premies aan de woonmaatschappij:
1° een premie van 21 euro per m² voor dak- of zoldervloerisolatie die door een aannemer nieuw geplaatst is, als het geen plat dak is;
2° een premie van 51 euro per m² voor dakisolatie die door een aannemer nieuw geplaatst is, als het een plat dak is;
3° een premie van 16 euro per m² om een bestaande spouwmuur te laten navullen door een aannemer;
4° een premie van 60 euro per m² voor isolatie aan de buitenkant van een buitenmuur bij pleistersystemen, die door een aannemer nieuw geplaatst is;
5° een premie van 115 euro per m² bij andere systemen van isolatie aan de buitenkant van een buitenmuur, dan de systemen vermeld in punt 4°;
6° een premie van 15 euro per m² voor isolatie aan de binnenkant van een buitenmuur, die door een aannemer nieuw geplaatst is;
7° een premie van 20 euro per m² voor vloerisolatie op volle grond die door een aannemer nieuw geplaatst is, of voor isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, die door een aannemer nieuw geplaatst is;
8° een premie van 200 euro per m² voor een raamsysteem dat door een aannemer nieuw geplaatst is. Het raamsysteem wordt gemeten volgens de dagmaat;
9° een premie van 650 euro per wooneenheid die aangesloten is op de geoptimaliseerde collectieve verwarmingsinstallatie;
10° een premie van 4000 euro per woning of kamer- of basiskotenwoning voor een gemeenschappelijke geothermische warmtepomp die door een aannemer nieuw geplaatst is;
11° een premie van 6400 euro per woning of kamer- of basiskotenwoning voor een individuele geothermische warmtepomp die door een aannemer nieuw geplaatst is;
12° een premie van 8000 euro per woning of kamer- of basiskotenwoning voor een gemeenschappelijke geothermische warmtepomp die door een aannemer nieuw geplaatst is in een gebouw waarin de elektrische weerstandsverwarming of stookolieketel vervangen wordt of dat in een gebied zonder aardgasnet ligt;
13° een premie van 9600 euro per woning of kamer- of basiskotenwoning voor een individuele geothermische warmtepomp die door een aannemer nieuw geplaatst is in een woning waarin de elektrische weerstandsverwarming of stookolieketel vervangen wordt, of die in een gebied zonder aardgasnet ligt;
14° een premie van 3000 euro per woning of kamer- of basiskotenwoning voor een gemeenschappelijke lucht-waterwarmtepomp die door een aannemer nieuw geplaatst is;
15° een premie van 4800 euro per woning of kamer- of basiskotenwoning voor een individuele lucht-waterwarmtepomp die door een aannemer nieuw geplaatst is;
16° een premie van 6000 euro per appartement voor een gemeenschappelijke lucht-waterwarmtepomp die door een aannemer nieuw geplaatst is in een gebouw waarin de elektrische weerstandsverwarming of stookolieketel vervangen wordt, of dat in een gebied zonder aardgasnet ligt;
17° een premie van 7200 euro per woning of kamer- of basiskotenwoning voor een individuele lucht-waterwarmtepomp die door een aannemer nieuw geplaatst is in een woning waarin de elektrische weerstandsverwarming of stookolieketel vervangen wordt, of die in een gebied zonder aardgasnet ligt;
18° ...;
19° ...;
```

### flemish-housing-code-decree-amendment-2026-09-04 p-e41b7cfe5ded7e21ecb20b59 (context by lk-584104d7-bb6b-473a-92f4-d55c04729799)

```text
Artikel 19. ( 10/10/2026 - ... )
In artikel 5.90 van hetzelfde besluit wordt paragraaf 1 opgeheven.
```

### flemish-housing-code-decree-amendment-2026-09-04 p-acb582ff4037c2ca3df403d2 (cited by lk-584104d7-bb6b-473a-92f4-d55c04729799)

```text
Artikel 20. ( 10/10/2026 - ... )
Voor de premie die de woonmaatschappij heeft aangevraagd vóór de datum van de inwerkingtreding van artikel 5, 7 tot en met 9 van dit besluit, blijven artikel 5.49, 5.51, 5.53 en 5.54 van het Besluit Vlaamse Codex Wonen van 2021, zoals van kracht op de dag vóór de datum van de inwerkingtreding van artikel 5, 7 tot en met 9 van dit besluit, van toepassing.
```

### flemish-housing-code-decree-amendment-2026-09-04 p-7e48381fb3cc0cea60774ddd (context by lk-584104d7-bb6b-473a-92f4-d55c04729799)

```text
Artikel 21. ( 10/10/2026 - ... )
```

### flemish-housing-code-government-decree-2021 p-2f10d5be94d5da96c7657f3f (context by lk-584104d7-bb6b-473a-92f4-d55c04729799)

```text
Binnen de perken van de kredieten die daarvoor op de begroting van de Vlaamse Gemeenschap vastgelegd zijn, wordt aan een erkende woonmaatschappij een tussenkomst in de huurprijs toegekend voor elke sociale huurwoning die de erkende woonmaatschappij inhuurt en die ze onderverhuurt.
De tussenkomst in de huurprijs van de woning wordt berekend op basis van de volgende formule: M – C – R, waarvan de uitkomst niet lager kan zijn dan 0, en waarbij:
1° M: de marktwaarde van de ingehuurde sociale huurwoning, berekend conform artikel 6.47;
2° C: 10% van M;
3° R: de volledige maandelijkse huurprijs van de huurder van een sociale huurwoning die is berekend met toepassing van boek 6, deel 9, titel 1, hoofdstuk 1, zelfs als de huurder de woning maar gedeeltelijk in die maand betrekt.
De marktwaarde, vermeld in het tweede lid, 1°, verminderd met 10%, en de marktwaarde, vermeld in het vijfde lid, 1°, verminderd met 25%, wordt geplafonneerd op:
1° 610 euro als de woning een kamer is;
2° 762 euro voor een woning met één slaapkamer;
3° 915 euro voor een woning met twee slaapkamers;
4° 1067 euro voor een woning met drie slaapkamers;
5° 1143 euro voor een woning met vier of meer slaapkamers.
De bedragen, vermeld in het derde lid, worden in voorkomend geval verhoogd met 10% als de woning ligt in een van de gemeenten, vermeld in artikel 5.166, §1, vijfde lid. De bedragen vermeld in het derde lid, worden gekoppeld aan het gezondheidsindexcijfer 135,76 van oktober 2025 (basis 2013) en worden jaarlijks op 1 januari aangepast aan het gezondheidsindexcijfer van de maand oktober die voorafgaat aan de aanpassing. Het resultaat wordt naar boven afgerond tot op twee cijfers na de komma.
In afwijking van het tweede lid wordt de tussenkomst in de huurprijs van de woning die wordt ingehuurd met toepassing van boek 5, deel 2, titel 1/2, berekend op basis van de volgende formule: M – C – R, waarvan de uitkomst niet lager kan zijn dan 0, en waarbij:
1° M: de marktwaarde van de ingehuurde sociale huurwoning, berekend conform artikel 5.47/3, §1, zesde lid;
2° C: 25% van M;
3° R: de volledige maandelijkse huurprijs van de huurder van een sociale huurwoning die is berekend met toepassing van boek 6, deel 9, titel 1, hoofdstuk 1, zelfs als de huurder de woning maar gedeeltelijk in die maand betrekt.
```

### flemish-housing-code-government-decree-2021 p-429e2602aec6ba7f0bd51c67 (cited by lk-584104d7-bb6b-473a-92f4-d55c04729799)

```text
De subsidies uit het Vlaams Klimaatfonds en het Sociaal Klimaatfonds die via het begrotingsartikel QF0-1QDB2QK-IS aan de VMSW ter beschikking worden gesteld, om een premie te verstrekken als vermeld in artikel 5.51, kunnen alleen binnen de beschikbare begrotingskredieten aangewend worden voor de energetische renovatie en herbouw van sociale huurwoningen en basiskoten in eigendom van woonmaatschappijen.
De sociale huurwoningen of de basiskotenwoningen hebben na de uitvoering van de werkzaamheden minstens een EPC met energielabel C of een EPC bouw met energielabel A. Het energielabel wordt aangetoond met een rechtsgeldig EPC binnen een jaar nadat de werkzaamheden zijn beëindigd.
De voorwaarden, vermeld in het tweede lid, gelden niet voor het verstrekken van de premie voor een individuele warmtepompboiler als vermeld in artikel 5.51, §2, eerste lid, 23°, en de premie voor elektrische sturing en regeling van elektrische boilers en accumulatoren als vermeld in artikel 5.51, §2, eerste lid, 27°.
Een woonmaatschappij komt in aanmerking voor de premie, vermeld in het eerste lid, als al de volgende voorwaarden zijn vervuld:
1° bij een herbouw, of bij een renovatie waarbij meer dan 25% van de buitenschil wordt gerenoveerd en de totale bruikbare vloeroppervlakte van de wooneenheden in kwestie meer dan 2000 m² bedraagt, wordt een sloopopvolgingsplan als vermeld in artikel 4.3.3 van het besluit van de Vlaamse Regering van 17 februari 2021 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, voorgelegd;
2° bij een herbouw, of bij een renovatie waarbij meer dan 25% van de buitenschil wordt gerenoveerd en de totale bruikbare vloeroppervlakte van de wooneenheden in kwestie meer dan 5000 m² bedraagt, ligt het project buiten overstromingsgevoelig gebied of wordt aangetoond dat voldoende maatregelen worden genomen om overstromingsveilig te bouwen;
3° bij een herbouw, of bij een renovatie waarbij de totale bruikbare vloeroppervlakte van de wooneenheden in kwestie meer dan 2.000 m² bedraagt, wordt na voltooiing van de werkzaamheden aangetoond dat minstens 70% van het niet-gevaarlijke bouw- en sloopafval dat op de bouwplaats ontstaat, uitgedrukt in kilogram, voor hergebruik wordt voorbereid of wordt gerecycleerd. Natuurlijk voorkomend materiaal dat is opgenomen in categorie 17 05 04 van de Europese afvallijst, vastgesteld bij Beschikking 2000/532/EG, wordt daarbij buiten beschouwing gelaten. Aanvulgrond (backfilling) wordt niet beschouwd als voorbereiding voor hergebruik of recycling. Het voormelde percentage wordt aangetoond met een sloopattest als vermeld in artikel 4.3.5 van het voormelde besluit van de Vlaamse Regering, of met gelijkwaardige bewijsstukken, zoals weegbonnen van het afgevoerde materiaal.
In afwijking van het vierde lid, 1°, legt de woonmaatschappij voor eengezinswoningen aan de VMSW niet een sloopopvolgingsplan als vermeld in het vierde lid, 1°, voor maar het sjabloon dat de VMSW ter beschikking stelt en dat is gebaseerd op de verordening (EU) 2020/852 van het Europees Parlement en de Raad van 18 juni 2020 betreffende de totstandbrenging van een kader ter bevordering van duurzame beleggingen en tot wijziging van Verordening (EU) 2019/2088.
Voor de premie, vermeld in artikel 5.51, §2, toont de woonmaatschappij voor een renovatie waarbij meer dan 25% van de buitenschil wordt gerenoveerd en de totale bruikbare vloeroppervlakte van de wooneenheden in kwestie meer dan 2000 m² bedraagt, aan dat de oververhittingsindicator, vermeld in artikel 9.1.12 van het Energiebesluit van 19 november 2010, de grens, vermeld in datzelfde artikel, niet overschrijdt.
```

### flemish-housing-code-government-decree-2021 p-823ddf49734d75f2c08a4e9f (context by lk-584104d7-bb6b-473a-92f4-d55c04729799)

```text
§3. ...
```

### flemish-housing-code-government-decree-2021 p-3d6b0d509f8696a2e42d3185 (cited by lk-584104d7-bb6b-473a-92f4-d55c04729799)

```text
§4. De premiebedragen, vermeld in paragraaf 1 en 2 kunnen onderling niet worden gecumuleerd. Ze mogen wel met andere energieprestatie-bevorderende voordelen en subsidies gecumuleerd worden, als ze samen de totale gefactureerde kostprijs van de werkzaamheden die betrekking hebben op de subsidiabele maatregelen, exclusief btw, niet overschrijden. Als de premiebedragen, gecumuleerd met andere voordelen en subsidies, de totale gefactureerde kostprijs overschrijden, worden de premiebedragen verminderd tot het verschil tussen de totale gefactureerde kostprijs en de gecumuleerde andere voordelen en subsidies.
De woonmaatschappij komt alleen in aanmerking voor de premiebedragen, vermeld in paragraaf 1 en 2, als het resterend investeringsbedrag wordt gefinancierd met een marktconforme lening als vermeld in artikel 5.44, §2, en als het leningsbedrag voor de energieprestatie-bevorderende ingrepen minimaal het dubbele bedraagt van het totaal van die premiebedragen.
```

### flemish-housing-code-government-decree-2021 p-0f3a6052d2fa7de8b3f4ac99 (cited by lk-584104d7-bb6b-473a-92f4-d55c04729799)

```text
De woonmaatschappij komt in aanmerking voor de premiebedragen, vermeld in artikel 5.51, als voldaan is aan de stedenbouwkundige voorschriften en de EPB-eisen, vermeld in het Energiebesluit van 19 november 2010, en de voorwaarden, vermeld in het tweede lid, 7° tot en met 14°, als het gaat om vergunningsplichtige renovatiewerkzaamheden, ontmanteling en herbouw.
De woonmaatschappij komt in aanmerking voor de premiebedragen, vermeld in artikel 5.51, als, in geval van niet-vergunningsplichtige werkzaamheden, al de volgende voorwaarden vervuld zijn:
1° de nieuw toegevoegde dak- of zolderisolatie heeft een Rd-waarde van minstens 4,5 m²K/W en voldoet minstens aan de criteria, vermeld in artikel 2, 1°, van het ministerieel besluit van 20 mei 2022;
2° de na-isolatie van de spouw voldoet minstens aan de criteria, vermeld in artikel 2, 2°, van het ministerieel besluit van 20 mei 2022;
3° de nieuw toegevoegde gevelisolatie aan de buitenkant van de buitenmuur heeft een Rd-waarde van minstens 3 m²K/W en voldoet minstens aan de criteria, vermeld in artikel 2, 3°, van het ministerieel besluit van 20 mei 2022;
4° de nieuw toegevoegde isolatie aan de binnenkant van een buitenmuur heeft een warmteweerstand van minimaal 2 m²K/W en voldoet minstens aan de criteria, vermeld in artikel 2, 4°, van het ministerieel besluit van 20 mei 2022;
5° de nieuw toegevoegde vloerisolatie op volle grond of de nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte heeft een Rd-waarde van minstens 2 m²K/W en voldoet minstens aan de criteria, vermeld in artikel 2, 5°, van het ministerieel besluit van 20 mei 2022;
6° de nieuw geplaatste raamsystemen hebben een maximale gemiddelde Uw-waarde 1,5 W/m²K, berekend als een oppervlaktegewogen gemiddelde van alle transparante scheidingsconstructies per woning, met uitzondering van deuren en poorten, lichte gevels, glasbouwstenen en andere scheidingsconstructies dan glas. Voor opake deuren bedraagt de maximale UD-waarde 2,0 W/m²K. Het glas heeft een maximale Ug-waarde van 1,0 W/m²K. De maximale Up-waarde van het ondoorschijnende vulpaneel bedraagt 1,1 W/m²K. In elk woonlokaal bevindt zich minstens één raamrooster of een gelijkwaardige ventilatievoorziening, conform de ventilatienorm NBN D50-001, tenzij in dat lokaal een andere ventilatievoorziening aanwezig is conform dezelfde norm. Na uitvoering van de werkzaamheden mag in geen van de lokalen van het beschermde volume nog enkele beglazing voorkomen. Ze voldoen minstens aan de criteria, vermeld in artikel 2, 6°, van het ministerieel besluit van 20 mei 2022;
7° de warmtepomp voldoet minstens aan de criteria, vermeld in artikel 3, 2°, van het ministerieel besluit van 20 mei 2022;
8° de warmteverdeelleidingen van het systeem, alsook kleppen, pompen, bochten en alle toebehoren worden geïsoleerd volgens de specificaties van de EPB-regelgeving, vermeld in hoofdstuk 3.3.11 van bijlage 18 bij het ministerieel besluit van 28 december 2018, en hoofdstuk 7.1.2 van bijlage XII bij het Energiebesluit van 19 november 2010;
9° de radiatoren en de vloerverwarming zijn geschikt voor gebruik bij lage temperaturen. De verwarmingsemissies van de radiator worden berekend volgens de norm EN 442, bij een temperatuur van 55°/45° C (kamertemperatuur 20°C). De radiator is voorzien van het CE-merkteken. Voor een vloerverwarming bedraagt de ontwerpvertrektemperatuur maximaal 45°C. Een dimensioneringsnota toont aan dat bij het gekozen temperatuurregime de afgifte-elementen in staat zijn om het berekende warmteverlies te compenseren;
10° de warmtepompboiler voldoet minstens aan de criteria, vermeld in artikel 3, 3°, van het ministerieel besluit van 20 mei 2022;
11° de zonneboiler voldoet minstens aan de criteria, vermeld in artikel 3, 1°, van het ministerieel besluit van 20 mei 2022;
12° het ventilatiesysteem voldoet minstens aan de criteria, vermeld in artikel 3 van het ministerieel besluit van 23 mei 2022;
13° de beoogde sturings- en meetapparatuur biedt minstens de volgende functionaliteiten: energiebesparende vermogensbegrenzing rekening houdend met het tijdstip en de nood aan warmtevraag van het toestel, de verlaging van het piekverbruik, het inspelen op variabele elektriciteitsprijzen, de verhoging van zelfconsumptie van lokale zonne-energie waar beschikbaar en een tool voor het predictieve onderhoud van de toestellen. Het systeem voldoet minstens aan de criteria, vermeld in artikel 4 van het ministerieel besluit van 23 mei 2022;
14° de werkzaamheden voor de verwijdering van asbest voldoen aan de criteria, vermeld in artikel 2, 7°, van het ministerieel besluit van 20 mei 2022.
```

### flemish-housing-code-government-decree-2021 p-3262eaeeba0bd192449702e8 (context by lk-584104d7-bb6b-473a-92f4-d55c04729799, lk-5d0b7a8b-034c-4734-b641-55c8a97c0251)

```text
Als een inwonend gezinslid de huurovereenkomst voortzet na het overlijden van de huurder, wordt dat gezinslid voor de toepassing van deze titel geacht in de rechten van de huurder te treden, op voorwaarde dat:
1° dat gezinslid minstens een jaar voor de voortzetting van de huurovereenkomst gedomicilieerd was op het adres van de huurder;
2° hij voldoet aan de voorwaarden, vermeld in hoofdstuk 3 van deze titel.
Als artikel 5.170, achtste lid, van toepassing was op de huurder, blijft ze ook gelden voor wie de huurovereenkomst voortzet conform het eerste lid, voor zover hij op het ogenblik van de voortzetting van het huurcontract ten minste 65 jaar oud is of erkend is als persoon met een handicap.
```

### flemish-housing-code-government-decree-2021 p-98d5a84e15f9e4cf7077ac81 (cited by lk-584104d7-bb6b-473a-92f4-d55c04729799, lk-5d0b7a8b-034c-4734-b641-55c8a97c0251)

```text
Voor de toepassing van deze titel wordt verstaan onder:
1° energielabel: het label, vermeld in artikel 73, tweede lid, van het ministerieel besluit van 28 december 2018;
2° EPC bouw: het energieprestatiecertificaat bij de bouw, vermeld in artikel 9.2.11 van het Energiebesluit van 19 november 2010;
3° EPC: het energieprestatiecertificaat residentiële gebouwen, vermeld in artikel 1.1.1, §2, 37°, van het Energiebesluit van 19 november 2010;
4° geprefabriceerd gevel- en dakelement: gestandaardiseerde wanden, wandcomponenten of dakelementen die in een atelier of fabriek in een gecontroleerde omgeving voorbereid worden, vervolgens getransporteerd worden naar de werf en ter plekke gemonteerd worden;
5° herbouw: volledige of gedeeltelijke herbouw die geen renovatie is en waarbij het nieuwe deel een beschermd volume heeft dat groter dan 800 m³ is, of minstens een wooneenheid bevat, of waarbij minstens 75% van de scheidingsconstructies die het totale beschermd volume van het gebouw na de werken omhullen en die grenzen aan de buitenomgeving, nieuw is;
6° industrieel gebouw: gebouw dat bestemd is voor de productie, de bewerking, de opslag of manipulatie van goederen;
7° ingrijpende energetische renovatie: een functiewijziging met een beschermd volume groter dan 800 m3 of een renovatie waarbij minstens de opwekkers om een specifiek binnenklimaat te realiseren volledig worden vervangen en minstens 75% van de bestaande en nieuwe scheidingsconstructies die het beschermde volume omhullen en die grenzen aan de buitenomgeving, wordt geïsoleerd, en die geen renovatie, ontmanteling of herbouw is;
8° ministerieel besluit van 28 december 2018: het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten en de certificering van aannemers en installateurs;
9° ministerieel besluit van 20 mei 2022: het ministerieel besluit van 20 mei 2022 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010;
10° ministerieel besluit van 23 mei 2022: het ministerieel besluit van 23 mei 2022 tot vaststelling van de nadere regels en technische vereisten en de hoogten van de premies trajectbegeleidingen en collectieve renovatieprojecten, vermeld in artikel 6.4.1/1/2, 6.4.1/1/3, 6.4.1/1/5, 6.4.1/5/2, 6.4.1/9, 6.4.1/9/1 en 12.3.29 van het Energiebesluit van 19 november 2010;
11° ontmanteling: het verbouwen van een gebouw met een beschermd volume dat, voorafgaand aan de werkzaamheden, groter dan 3 000 m3 is, waarbij de dragende structuur van het gebouw behouden blijft, maar waarbij de installaties om een specifiek binnenklimaat te realiseren en minstens 75% van de scheidingsconstructies die grenzen aan de buitenomgeving, worden vervangen;
12° reductiefactor: de reductiefactor voor vraaggestuurde ventilatie fred, vent, heat als vermeld in bijlage 11 bij het ministerieel besluit van 28 december 2018;
13° renovatie: als het geen ontmanteling, herbouw of ingrijpende energetische renovatie betreft:
a) het uitvoeren van aanpassingswerkzaamheden aan een bestaand gebouw, met inbegrip van het bouwen van een nieuw deel aan een bestaand gebouw, waarbij het nieuwe deel een beschermd volume heeft dat kleiner is dan of gelijk is aan 800 m3 en geen extra wooneenheden bevat, al dan niet voorafgegaan door sloopwerkzaamheden;
b) een functiewijziging met een beschermd volume kleiner dan of gelijk aan 800 m3.
```

### flemish-housing-code-government-decree-2021 p-f1812a8e4c031653ae769f61 (context by lk-584104d7-bb6b-473a-92f4-d55c04729799, lk-5d0b7a8b-034c-4734-b641-55c8a97c0251)

```text
De initiatiefnemer brengt het agentschap via het Projectportaal op de hoogte van een verzoek tot uitvoering van een renovatietoets voor een project dat een investeringsverrichting bevat die betrekking heeft op een deelrenovatie. In de voormelde renovatietoets geeft het agentschap op basis van het kader, vermeld in artikel 2.33/2, eerste lid, 1°, een advies over de rationaliteit van de voorgestelde investeringsverrichting die betrekking heeft op een deelrenovatie.
Binnen een termijn van dertig kalenderdagen, die ingaat op de dag na de melding door de initiatiefnemer, vermeld in het eerste lid, brengt het agentschap een advies uit. Het agentschap voert het advies in het Projectportaal in en brengt de initiatiefnemer op de hoogte.
Als het agentschap door de onvolledigheid van de aanvraag bijkomende documenten of inlichtingen moet opvragen, wordt de vervaltermijn, vermeld in het tweede lid, geschorst. De termijn begint opnieuw te lopen op de zevende kalenderdag nadat het agentschap alle bijkomende documenten of inlichtingen heeft ontvangen.
Als het agentschap een gunstig advies geeft en er voor de investeringsverrichting geen vergunning, melding of verhuisbeweging vereist is, komt de verrichting principieel in aanmerking voor programmatie. Als het agentschap een gunstig advies geeft en het project een investeringsverrichting bevat die betrekking heeft op een deelrenovatie, waarvoor een vergunning, een melding of een verhuisbeweging is vereist, komt de verrichting principieel in aanmerking voor programmatie nadat de lokale woontoets succesvol is doorlopen.
Als het agentschap een ongunstig advies geeft, past de initiatiefnemer die aanspraak blijft maken op financiering, met behoud van de toepassing van artikel 2.33/24 zijn project aan en verzoekt het agentschap een nieuwe renovatietoets uit te voeren.
Als het advies van het agentschap, vermeld in het eerste lid, niet tijdig wordt verleend, wordt de investeringsverrichting die betrekking heeft op een deelrenovatie, geacht een gunstig advies gekregen te hebben. Als voor de investeringsverrichting die betrekking heeft op een deelrenovatie, geen vergunning, melding of verhuisbeweging is vereist, komt de verrichting principieel in aanmerking voor programmatie. Als het project een investeringsverrichting die betrekking heeft op een deelrenovatie, bevat waarvoor een vergunning, een melding of een verhuisbeweging is vereist, komt de verrichting principieel in aanmerking voor programmatie nadat de lokale woontoets succesvol is doorlopen.
```

### flemish-housing-code-government-decree-2021 p-50586b24aecd4a95a3122414 (context by lk-584104d7-bb6b-473a-92f4-d55c04729799)

```text
§1. De woonmaatschappij vraagt de premie, vermeld in artikel 5.51, aan vóór de bestelling van de werkzaamheden en na de opening van de bieding met het typeformulier dat de VMSW ter beschikking stelt.
De VMSW bezorgt een ontvangstbevestiging binnen een maand na de ontvangst van de aanvraag en controleert of de aanvraag volledig is.
De VMSW rangschikt de premieaanvragen in volgorde van indiening. Aan de eerst gerangschikte aanvragen die volledig zijn, wordt een premie verstrekt.
De VMSW betekent de goedkeuring van het aanvraagdossier aan de woonmaatschappij. Die betekening geldt als belofte voor het verstrekken van de premie. Om de premie te kunnen verkrijgen, mogen de werkzaamheden niet worden besteld vóór de betekening van de goedkeuring van het aanvraagdossier.
```

### flemish-housing-code-decree-amendment-2026-09-04 p-a8b96cfd73df97ec4c7e0b04 (context by lk-584104d7-bb6b-473a-92f4-d55c04729799)

```text
Artikel 6. ( 10/10/2026 - ... )
In artikel 5.50 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 8 september 2023 en gewijzigd bij het besluit van de Vlaamse Regering van 17 mei 2024, worden de volgende wijzigingen aangebracht:
1° in het eerste lid, 1°, wordt de zinsnede “een industrieel gebouw of gebouw met als hoofdbestemming landbouw en niet bestemd voor bewoning, wordt” vervangen door de zinsnede “alleen gebouwen die niet bestemd zijn voor bewoning en die niet zijn bestemd als basiskot, worden”;
2° aan het tweede lid wordt de volgende zin toegevoegd:
“De verhoging van het aantal nieuwe woningen of basiskoten dat op hetzelfde geheel van percelen gerealiseerd wordt en in aanmerking komt voor een premie binnen een herbouwproject wordt beperkt tot het laagste van de volgende aantallen:
1° drie woningen of basiskoten;
2° 10% van het oorspronkelijke aantal woningen en basiskoten, afgerond op het eerstvolgende natuurlijke getal.”.
```

### flemish-housing-code-decree-amendment-2026-09-04 p-dc6b709e21b3b2e21a1d657a (cited by lk-584104d7-bb6b-473a-92f4-d55c04729799)

```text
Artikel 7. ( 10/10/2026 - ... )
In artikel 5.51 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 8 september 2023 en gewijzigd bij de besluiten van de Vlaamse Regering van 8 september 2023, 17 mei 2024 en 14 maart 2025, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, eerste lid, wordt de zinsnede “een herbouw,” opgeheven;
2° aan paragraaf 1, eerste lid, wordt de zin toegevoegd: “Voor een herbouw verstrekt de VMSW 75% van de vermelde bedragen per wooneenheid.”.
3° in paragraaf 1, tweede lid, wordt de inleidende zin vervangen door de zin “Voor een ingrijpende energetische renovatie wordt de premie, vermeld in het eerste lid, verhoogd met:”
4° in paragraaf 1, tweede lid, 1°, wordt de zinsnede “V50” vervangen door de zinsnede “v50”;
5° in paragraaf 1, tweede lid, worden punt 6° en punt 7° opgeheven;
6° in paragraaf 1, derde lid, wordt de zin “De verhoging van de premie, vermeld in het eerste lid, 11° en 12°, is niet van toepassing op een herbouw.” opgeheven;
7° in paragraaf 1, derde lid, worden de woorden “eerste lid” vervangen door de woorden “tweede lid”;
8° in paragraaf 2, eerste lid, worden punt 18° tot en met 20° opgeheven;
9° in paragraaf 2, zesde lid, wordt de zinsnede “V50” vervangen door de zinsnede “v50”;
10° paragraaf 3 wordt opgeheven;
11° paragraaf 4 wordt vervangen door wat volgt:
“§4. De premiebedragen, vermeld in paragraaf 1 en 2 kunnen onderling niet worden gecumuleerd. Ze mogen wel met andere energieprestatie-bevorderende voordelen en subsidies gecumuleerd worden, als ze samen de totale gefactureerde kostprijs van de werkzaamheden die betrekking hebben op de subsidiabele maatregelen, exclusief btw, niet overschrijden. Als de premiebedragen, gecumuleerd met andere voordelen en subsidies, de totale gefactureerde kostprijs overschrijden, worden de premiebedragen verminderd tot het verschil tussen de totale gefactureerde kostprijs en de gecumuleerde andere voordelen en subsidies.
De woonmaatschappij komt alleen in aanmerking voor de premiebedragen, vermeld in paragraaf 1 en 2, als het resterend investeringsbedrag wordt gefinancierd met een marktconforme lening als vermeld in artikel 5.44, §2, en als het leningsbedrag voor de energieprestatie-bevorderende ingrepen minimaal het dubbele bedraagt van het totaal van die premiebedragen.”.
```

### flemish-housing-code-decree-amendment-2026-09-04 p-330692bb5f0f26c179431019 (context by lk-584104d7-bb6b-473a-92f4-d55c04729799)

```text
Artikel 8. ( 10/10/2026 - ... )
In artikel 5.52, eerste lid, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 8 september 2023, wordt tussen de zinsnede “19 november 2010,” en de woorden “als het gaat” de zinsnede “en de voorwaarden, vermeld in het tweede lid, 7° tot en met 14°,” ingevoegd.
```

### flemish-housing-code-government-decree-2021 p-17fe9237a77c4854ec9c37bd (context by lk-5f17d87f-48cf-4edc-ac8b-d5b40163e6d3)

```text
De middelen van het Rollend Grondfonds worden aangewend binnen het Vlabinvest-gebied volgens de doelstellingen die krachtens boek 5, deel 1, titel 3, van de Vlaamse Codex Wonen van 2021 geformuleerd zijn.
In de gemeenten buiten het Vlabinvest-gebied die behoren tot het werkingsgebied, vastgesteld bij artikel 4.41, kunnen de middelen van het Rollend Grondfonds op verzoek van een woonmaatschappij aangewend worden om een grondbeleidsmaatregel te financieren als de volgende voorwaarden vervuld zijn:
1° de grondbeleidsmaatregel past in een grootschalig project. Onder een grootschalig project wordt verstaan:
a) in de centrumsteden Aalst, Antwerpen, Brugge, Genk, Gent, Hasselt, Kortrijk, Leuven, Mechelen, Oostende, Roeselare, Sint-Niklaas en Turnhout: een project met een vloeroppervlakte van ten minste 5000 m² of een project met een grondoppervlakte van ten minste 5000 m²;
b) elders in het Vlaamse Gewest: een project met een grondoppervlakte van ten minste 5000 m²;
2° het project heeft een gemengde bestemming. De grondverwerving is gericht op de realisatie van in hoofdzaak een sociaal woonaanbod in combinatie met een andere bestemming, zoals zorgvoorzieningen, studentenhuisvesting, geconventioneerd huuraanbod en andere functiegebonden gebouwen;
3° in de gemeente waar de grondbeleidsmaatregel toegepast wordt, maakt de woonmaatschappij een nota over de reservegronden in die gemeente. Daarbij geeft de woonmaatschappij aan welke visie en ontwikkelingsperspectief die gronden hebben.
Voor ze verbintenissen aangaat voor grondbeleidsmaatregelen als vermeld in het tweede lid, die gefinancierd worden met middelen die afkomstig zijn van het Rollend Grondfonds, beoordeelt de VMSW de opportuniteit van de grondbeleidsmaatregel, waarbij zowel de maatschappelijke als financiële kosten en baten in rekening worden genomen. Daarbij wordt bijzondere aandacht besteed aan het verwachte rendement op projectbasis en aan het rollend karakter van het Rollend Grondfonds in zijn geheel. Als het initiatief voor de grondbeleidsmaatregel uitgaat van de woonmaatschappij, wordt een niet-bindend advies van de gemeente ingewonnen. Als de gemeente haar advies niet verleent binnen dertig kalenderdagen, wordt het geacht gunstig te zijn.
```

### flemish-housing-code-government-decree-2021 p-e3990f9b8723454124d66b29 (cited by lk-5f17d87f-48cf-4edc-ac8b-d5b40163e6d3)

```text
In de titel 1/1 en 1/2 wordt verstaan onder grondige renovatie: een energetische renovatie, met uitzondering van een ingrijpende energetische renovatie als vermeld in artikel 1.1.1, §2, 50°, van het Energiebesluit van 19 november 2010, waarvan de initiatiefnemer aantoont dat die in de vijf jaar voorafgaand aan de datum van de subsidieaanvraag, uitgevoerd is, waarbij het label van het geldige energieprestatiecertificaat van de woning, vermeld in artikel 1.1.1, §2, 37°, van het vermelde besluit, verbetert met minstens twee labels en minstens tot label B als vermeld in artikel 73 van het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten en de certificering van aannemers en installateurs.
Als het bestaande gebouw niet in aanmerking komt voor een energieprestatiecertificaat als vermeld in artikel 1.1.1, §2, 37°, van het Energiebesluit van 19 november 2010, is er sprake van een grondige renovatie als de woning na de renovatie, waarvan de initiatiefnemer aantoont dat die in de vijf jaar voorafgaand aan de datum van de subsidieaanvraag, uitgevoerd is, minstens het vermelde label B van het geldige energieprestatiecertificaat van de woning, vermeld in artikel 1.1.1, §2, 37°, van het Energiebesluit van 19 november 2010, heeft.
```

### flemish-housing-code-government-decree-2021 p-d0007deaa6ba4d5e8437d16d (context by lk-5f17d87f-48cf-4edc-ac8b-d5b40163e6d3)

```text
In deze titel wordt verstaan onder:
1° energiehuis: een energiehuis als vermeld in artikel 1.1.1, §2, 33°/1, van het Energiebesluit van 19 november 2010;
2° verbouwlening: een verbouwlening als vermeld in artikel 1.1.1, §2, 102°/3, van het Energiebesluit van 19 november 2010.
De particulier, niet-commerciële instelling of coöperatieve vennootschap, vermeld in artikel 7.9.2/0/7, § 2, eerste lid, 2°, van het Energiebesluit van 19 november 2010, legt op de aanvraagdatum van de verbouwlening aan het energiehuis een huurbelofte voor. In deze huurbelofte verbindt enerzijds de particulier, niet-commerciële instelling of coöperatieve vennootschap zich om de woning na de uitvoering van de werken waarvoor de verbouwlening wordt aangevraagd, voor een duur van minstens negen jaar te verhuren met een geldig conformiteitsattest, als vermeld in artikel 3.6 van de Vlaamse Codex Wonen van 2021, aan een woonmaatschappij met het oog op de onderverhuring ervan en verklaart anderzijds de woonmaatschappij de woning voor dezelfde duur te huren. De huurbelofte wordt zowel door de particulier, niet-commerciële instelling of coöperatieve vennootschap als de woonmaatschappij ondertekend.
```

### flemish-housing-code-government-decree-2021 p-ae008a4f13c92912eeb01d14 (context by lk-7a052e0b-d4e8-496a-9ef6-0f27d2407033)

```text
§1. Het bedrag van de tegemoetkoming wordt berekend op basis van de facturen die daarvoor voorgelegd zijn op naam van de aanvrager of de meerderjarige persoon of personen met wie de aanvrager samenwoont, of de woonmaatschappij, en die niet dateren van meer dan twee jaar voor de aanvraagdatum, noch van na de aanvraagdatum.
De facturen, vermeld in het eerste lid, hebben betrekking op:
1° werkzaamheden die uitgevoerd zijn door een aannemer die daarvoor facturen afgeeft conform het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde of op werkzaamheden uitgevoerd door een dienst die erkend is voor de lokale diensteneconomie conform artikel 4 van het decreet van 22 december 2006 houdende de lokale diensteneconomie; De facturen bevatten voldoende informatie over de juiste aard en omvang van de werkzaamheden.
2° de aankoop van materialen of uitrustingsgoederen die de aanvrager zelf heeft verwerkt of geplaatst voor werkzaamheden uit te voeren in de categorieën, vermeld in artikel 5.189, § 2, eerste lid, 6° ;
3° ...
```

### flemish-housing-code-government-decree-2021 p-e1129a990aaf95c3582fc549 (cited by lk-7a052e0b-d4e8-496a-9ef6-0f27d2407033)

```text
§2. De tegemoetkoming wordt berekend per categorie van werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 6°, op basis van het in aanmerking te nemen investeringsbedrag, vermeld in artikel 5.189, § 6.
```

### flemish-housing-code-government-decree-2021 p-b0fc5d43d00c7b7d45d39a2e (cited by lk-7a052e0b-d4e8-496a-9ef6-0f27d2407033)

```text
§3. Voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 6°, wordt het bedrag van de tegemoetkoming naargelang het geval vastgesteld op 50% of 35% van het in aanmerking te nemen investeringsbedrag, vermeld in artikel 5.189, § 6.
Het percentage, vermeld in het eerste lid, bedraagt:
1° 50% voor de verhuurder;
2° 50% voor de bewoner die voldoet aan de inkomensgrenzen van inkomenscategorie 4, vermeld in artikel 5.187, tweede lid, 4°;
3° 35% voor de bewoner die voldoet aan de inkomensgrenzen van inkomenscategorie 3, vermeld in artikel 5.187, tweede lid, 3°.
§3/1. In afwijking van paragraaf 2 en 3 bedraagt de tegemoetkoming voor de werkzaamheden vermeld in artikel 5.189, §2, eerste lid, 3°, d), 64 euro/m² , begrensd op 50% van het in aanmerking te nemen investeringsbedrag, vermeld in artikel 5.189, §6, voor de verhuurder en voor de bewoner, vermeld in paragraaf 3, tweede lid, 2°, en begrensd op 35% voor de bewoner, vermeld in paragraaf 3, tweede lid, 3°.
Als de aanvraag van de tegemoetkoming naast de werkzaamheden vermeld in artikel 5.189, §2, eerste lid, 3°, d), ook andere werkzaamheden vermeld in artikel 5.189, §2, eerste lid, 3°, bevat, wordt de tegemoetkoming voor de categorie van werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 3°, begrensd op 50% van het in aanmerking te nemen investeringsbedrag, vermeld in artikel 5.189, §6, tweede lid, 3°, voor de verhuurder en de bewoner, vermeld in paragraaf 3, tweede lid, 2° en op 35% voor de bewoner, vermeld in paragraaf 3, tweede lid, 3°.
```

### flemish-housing-code-government-decree-2021 p-cdfec301d5909e7120e3380a (context by lk-7a052e0b-d4e8-496a-9ef6-0f27d2407033)

```text
§4. ...
```

### flemish-housing-code-government-decree-2021 p-3010681a894f7d09f07470be (context by lk-7a052e0b-d4e8-496a-9ef6-0f27d2407033)

```text
Bouwtechnische en conceptuele richtlijnen voor de realisatie en instandhouding van sociale woningen en voor de infrastructuuraanleg voor sociale woonprojecten als vermeld in artikel 4.3
```

### flemish-housing-code-government-decree-2021 p-0022a405b68319ea46e11655 (cited by lk-7a052e0b-d4e8-496a-9ef6-0f27d2407033)

```text
In dit hoofdstuk wordt verstaan onder:
1° aanvraagdatum: de datum van de digitale indiening van het aanvraagformulier bij het unieke loket;
2° aanvrager:
a) de particulier, houder van het zakelijk recht van de premiewoning, die de aanvraag indient in naam van de bewoner;
b) de verhuurder, vermeld in punt 8° ;
3° bewoner: de particulier, houder van het zakelijk recht over de premiewoning, die de premiewoning op de aanvraagdatum volgens het bevolkingsregister als hoofdverblijfplaats bewoont;
4° gemeenschappelijke delen: de delen van een appartementsgebouw die niet tot het privatieve gedeelte van de premiewoning behoren;
5° het unieke loket: het unieke loket dat is opgericht bij het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021;
6° inkomen: de som van de volgende inkomsten die ontvangen zijn in het jaar waarop het laatst beschikbare aanslagbiljet betrekking heeft:
a) het gezamenlijk belastbaar inkomen en de afzonderlijke belastbare inkomsten;
b) het leefloon;
c) de inkomensvervangende tegemoetkoming aan personen met een handicap;
d) de beroepsinkomsten uit het buitenland die van belasting vrijgesteld zijn, of de beroepsinkomsten die verworven zijn bij een Europese of internationale instelling en die van belasting vrijgesteld zijn;
7° persoon ten laste:
a) het kind dat bij de bewoner gedomicilieerd is en dat minderjarig is of dat recht geeft op gezinsbijslagen;
b) het kind van de bewoner dat niet gedomicilieerd is bij de bewoner, maar op regelmatige basis bij de bewoner verblijft en dat minderjarig is of dat recht geeft op gezinsbijslagen;
c) de persoon die beschouwd wordt als ernstig gehandicapt, of die beschouwd werd als ernstig gehandicapt op het ogenblik van oppensioenstelling;
8° verhuurder: de meerderjarige particulier of vennootschap die de premiewoning op de aanvraagdatum voor de duur van minstens negen jaar verhuurt aan een woonmaatschappij met het oog op de onderverhuring ervan.
Voor de bepaling van het gezamenlijk belastbaar inkomen, vermeld in het eerste lid, 6°, wordt rekening gehouden met de reële eigen beroepsinkomsten.
Om als persoon ten laste als vermeld in het eerste lid, 7°, c), te worden beschouwd, gelden dezelfde voorwaarden als de voorwaarden die bepaald zijn ter uitvoering van artikel 6.1, eerste lid, 4°, c).
```

### flemish-housing-code-government-decree-2021 p-6adef4ee871791f69adbffe5 (context by lk-7a052e0b-d4e8-496a-9ef6-0f27d2407033)

```text
Als een persoon ten laste als vermeld in het eerste lid, 7°, a) of b), ook een persoon ten laste is als vermeld in het eerste lid, 7°, c), telt die persoon voor twee personen ten laste.
```

### flemish-housing-code-government-decree-2021 p-73cea6099c65273d8e6d19a3 (cited by lk-7a052e0b-d4e8-496a-9ef6-0f27d2407033)

```text
§5. Als de tegemoetkoming die overeenkomstig dit hoofdstuk wordt verleend betrekking heeft op werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1° tot en met 6°, die worden uitgevoerd aan de gemeenschappelijke delen in een appartementsgebouw, dient eerst de vereniging van mede-eigenaars de aanvraag in bij het unieke loket. De vereniging van mede-eigenaars voegt alle facturen bij de aanvraag die betrekking hebben op de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1° tot en met 6°, die worden uitgevoerd aan de gemeenschappelijke delen en die niet dateren van meer dan twee jaar voor de aanvraagdatum, noch van na de aanvraagdatum van de aanvraag van de vereniging van mede-eigenaars.
Als er voor het appartementsgebouw geen vereniging van mede-eigenaars werd opgericht, wordt de aanvraag, vermeld in het eerste lid, ingediend door één individuele investeerder, vermeld in artikel 1.1.1, §2, 55/1° van het Energiebesluit van 19 november 2010, samen met het schriftelijk akkoord van alle eigenaars van het appartementsgebouw.
Na ontvangst van de aanvraag, vermeld in het eerste lid, meldt het unieke loket aan de vereniging van mede-eigenaars of aan de investeerder, vermeld in het tweede lid, dat de aanvrager voor de werkzaamheden, vermeld in het eerste lid, een aanvraag kan indienen volgens dit hoofdstuk. De aanvrager kan uiterlijk twee jaar na de datum van deze melding een aanvraag indienen bij het unieke loket voor de werkzaamheden aan de gemeenschappelijke delen in een appartementsgebouw waar de premiewoning deel van uitmaakt. Deze aanvraag zal gekoppeld worden aan de aanvraag, vermeld in het eerste lid. In afwijking van paragraaf 1, zal de tegemoetkoming die wordt toegekend aan de aanvrager, voor de werkzaamheden, vermeld in het eerste lid, die worden uitgevoerd aan de gemeenschappelijke delen, berekend worden op basis van de in aanmerking genomen facturen, gevoegd bij de aanvraag, vermeld in het eerste lid. De tegemoetkoming die wordt toegekend aan de aanvrager, wordt beperkt overeenkomstig het proportionele aandeel dat de premiewoning heeft in de gemeenschappelijke delen van het appartementsgebouw. Artikel 5.189, §6, tweede lid is van overeenkomstige toepassing op het proportioneel in aanmerking genomen investeringsbedrag. De tegemoetkoming wordt vervolgens verminderd met het proportionele aandeel voor die premiewoning in de gemeenschappelijke delen van het appartementsgebouw, in de premies, vermeld in artikel 6.4.1/1 van het Energiebesluit van 19 november 2010, voor die betreffende werkzaamheden aan de gemeenschappelijke delen, die overeenkomstig artikel 6.4.1/2, 1°, van het Energiebesluit van 19 november 2010, werden toegekend aan de vereniging van mede-eigenaars of de investeerder, vermeld in het tweede lid. De minister bepaalt welk bewijsstuk de aanvrager moet voorleggen om het aandeel van de premiewoning in de gemeenschappelijke delen van het appartementsgebouw te kunnen bepalen.
```

### flemish-housing-code-government-decree-2021 p-8388591caba5324b18fcc817 (context by lk-7a052e0b-d4e8-496a-9ef6-0f27d2407033)

```text
§6. ...
```

