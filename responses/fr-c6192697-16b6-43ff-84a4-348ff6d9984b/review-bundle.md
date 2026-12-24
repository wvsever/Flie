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
  "seconds": 12.3,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.2,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 }
]
```

## lk-c7a8b27b-5dcd-42e5-b10d-285c86ed75db

- inputSha256: `99f81136d3f34b46856f76ca5948bec789a594b35e7c2b1ad2f1a721e607d9a7`
- dependencyDigests: `{"lk-439c97e0-9b51-4f52-b673-c04092ea8e1b": "fbf14c93864e3c8554de01fe13836efeb985afc679d244ce0759be3350d02182"}`
- passages: flemish-heritage-government-decree-2014/p-4bfb23d3c2d746b86d67265e (context), flemish-heritage-government-decree-2014/p-0ac0c9d5859e2ebfe4c8210b (cited), flemish-heritage-government-decree-2014/p-3528b61912dac75c02e06467 (context), flemish-heritage-government-decree-2014/p-d9c2c16004c48336cd251d0d (context), flemish-heritage-government-decree-2014/p-3641d4eee29f1692eb6fa4f5 (cited), flemish-heritage-government-decree-2014/p-f31a7d404c83790e195858ed (context), flemish-heritage-government-decree-2014/p-f4a8fd9f820797d657e666aa (context), flemish-heritage-government-decree-2014/p-1215e3a1308454601fa32964 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-c7a8b27b-5dcd-42e5-b10d-285c86ed75db","kind":"deadline","title":"Heritage premium call dossier deadline","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0ac0c9d5859e2ebfe4c8210b","versionId":"1553518","versionStart":"2026-12-03","quote":"De premienemer dient een premiedossier voor de erfgoedpremie via oproep schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap voor de uiterste indieningsdatum vermeld in de oproep."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3641d4eee29f1692eb6fa4f5","versionId":"1456018","versionStart":"2022-09-15","quote":"Projecten worden geselecteerd via een preselectieronde met een jury waarna de geselecteerden een premiedossier kunnen indienen."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1215e3a1308454601fa32964","versionId":"1553532","versionStart":"2026-12-03","quote":"De minister beslist op basis van het juryadvies welke projecten geselecteerd zijn om een premiedossier overeenkomstig artikel 11.2.28 in te dienen."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0ac0c9d5859e2ebfe4c8210b","versionId":"1553518","versionStart":"2026-12-03","quote":"In de oproep bepaalt de minister de nadere regels voor de inhoud en de uiterste indieningsdatum voor het premiedossier."}],"actor":{"text":"Premium applicant whose project was selected under the call procedure","evidenceIds":["e1","e2","e3"]},"action":{"text":"Submit the premium dossier before the deadline in the call in writing or through the designated digital platform.","evidenceIds":["e1"]},"conditions":[{"text":"The minister selected the project, on the advice of the jury after the preselection round, to file a premium dossier (Articles 11.2.27 and 11.2.27/5).","evidenceIds":["e2","e3"]}],"timing":[{"text":"Before the final filing date stated in the call. The minister sets that date in the call.","evidenceIds":["e1","e4"]}],"limitations":["Draft reading of archived Article 11.2.28. (Codex version 1553518; publisher start 2026-12-03T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The preselection dossier and its own deadline are in lk-439c97e0-9b51-4f52-b673-c04092ea8e1b. The contents of the premium dossier (Article 11.2.28, second paragraph) and any further rules in the call are not stated in this record.","The amending decree behind the version of 3 December 2026 is not archived. Whether calls launched before that date keep the earlier rules is UNKNOWN.","Negative scenario: an applicant whose project was not selected in the preselection round cannot open this step by filing a premium dossier on time.","LR5 improvement 2026-12-23: selection after the preselection round added as a condition, with the preselection record linked (review claude-20261223-rv2b, package lp-3def5074889707b34fdc1415)."],"relationships":[{"type":"DEPENDS_ON","target":"lk-439c97e0-9b51-4f52-b673-c04092ea8e1b","evidenceIds":["e2","e3"],"note":"Only a project selected after the preselection dossier of Article 11.2.27/5 may file this premium dossier."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-03","evidenceIds":["e1","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.2.28, Art. 11.2.27/5, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c80a9f6e-c292-4ed7-a8f1-ff0d5b214e1c

- inputSha256: `91310f130df91d8599b94ae220a0fe3bd86a84ae58943050d8b3bb55a0972221`
- dependencyDigests: `{"lk-3d025e88-6a6d-4030-a982-7ca43277b72e": "50094ce0c2550ac30a3e7f8495cd609197f0576b285d95d594369d1f2130aa35"}`
- passages: flemish-heritage-government-decree-2014/p-100a217b849bf0c86c184a95 (context), flemish-heritage-government-decree-2014/p-dc23f07574d91d4100cc3a14 (cited), flemish-heritage-government-decree-2014/p-23f7b6b1cba91cf89d82053b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c80a9f6e-c292-4ed7-a8f1-ff0d5b214e1c","kind":"financial","title":"Flemish heritage depot subsidy: yearly health-index adjustment from 1 January 2023 on the December 2022 base (Government decree Article 10.1.43, first paragraph)","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dc23f07574d91d4100cc3a14","versionId":"1456011","versionStart":"2023-01-01","quote":"Vanaf 1 januari 2023 wordt de subsidie vermeld in artikel 10.1.24, eerste lid jaarlijks geïndexeerd aan de hand van het cijfer van de gezondheidsindex van de maand december van het jaar vóór de vastlegging van de subsidie met als basisindexcijfer het cijfer van de gezondheidsindex van december 2022."}],"actor":{"text":"The authority that calculates the subsidy. The article uses the passive and names no body.","evidenceIds":["e1"]},"action":{"text":"Index the subsidy for recognised heritage depots every year with the health index of December of the year before the subsidy is committed (vastlegging).","evidenceIds":["e1"]},"timing":[{"text":"From 1 January 2023. The index used is that of December of the year before the commitment of the subsidy.","evidenceIds":["e1"]}],"quantities":[{"text":"Base index: the health index of December 2022.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 10.1.43, version 1456011 (publisher start 1 January 2023, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","The paragraph refers to the subsidy in Article 10.1.24, \"first paragraph\", but in the archived text the first paragraph of that article only says that the subsidy includes staff funds; the amount of at least EUR 85,000 is in the second paragraph. The reference is reproduced as it stands. That the indexation covers that amount is a reading, not a statement of the text.","Negative scenario: the subsidies for heritage municipalities and intermunicipal services follow other start dates and base indices.","LR5 improvement 2026-12-23: split from lk-3e61e7b5-90b7-4a3b-839e-af70033f18ad (review claude-20261223-rv16b, package lp-b66b36060381a050959c1fb3).","The article gives no rounding rule and no index figures; none are stated here.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3e61e7b5-90b7-4a3b-839e-af70033f18ad","evidenceIds":["e1"],"note":"Depot part of the compound record; e1 repeats its e1."},{"type":"DEPENDS_ON","target":"lk-3d025e88-6a6d-4030-a982-7ca43277b72e","evidenceIds":["e1"],"note":"Article 10.1.24 sets the depot subsidy that this paragraph indexes."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 10.1.43, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c8256029-bab7-4d1c-959c-d17ef2f3e2ac

- inputSha256: `c1619fae31ca30e79a9dac0eaf908f2a06d60dbd8816af3dfea9c606a11ee6cf`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-5c5171548188f49d7b1cf2f9 (context), flemish-heritage-government-decree-2014/p-6a9b4efaee3e326644b3af5f (cited), flemish-heritage-government-decree-2014/p-ede71d81db053b0529393fd1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c8256029-bab7-4d1c-959c-d17ef2f3e2ac","kind":"deadline","title":"Recognised archaeologist: publish final report under article 5.4.21","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-6a9b4efaee3e326644b3af5f","versionId":"1361332","versionStart":"2019-04-01","quote":"De erkende archeoloog publiceert het eindverslag, vermeld in artikel 5.4.21 van het Onroerenderfgoeddecreet van 12 juli 2013, binnen een termijn van 180 dagen, die ingaat op de dag na de bezorging van het eindverslag aan het agentschap."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-6a9b4efaee3e326644b3af5f","versionId":"1361332","versionStart":"2019-04-01","quote":"Het eindverslag dat de erkende archeoloog publiceert, is identiek aan het eindverslag dat hij aan het agentschap heeft bezorgd, met uitzondering van de privacy- en bedrijfsgevoelige informatie."}],"actor":{"text":"Recognised archaeologist","evidenceIds":["e1","e2"]},"action":{"text":"Publish the final report; the published report must match the one submitted to the agency except privacy- or business-sensitive information.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Exclude privacy- and business-sensitive information.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Within 180 days beginning the day after submission to agency.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Art. 5.4.14; version 1361332 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-ff7569b0c3070ca2a53f228a8d9f35c9. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.4.14, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cd0315b0-0db0-48e4-8cac-220c44013513

- inputSha256: `e9538d10f733aeda987ef234a04316a835ce970e4f4b397f9c7bb065a464c5b6`
- dependencyDigests: `{"lk-055dccd8-5b74-462d-8a48-962287120239": "ef77d163f43f146591a586a4b6b03dafabc0e5f5ba9672b941ec477417270f2c"}`
- passages: flemish-heritage-government-decree-2014/p-8b83b95e7963ac2c938c4ffa (context), flemish-heritage-government-decree-2014/p-e48568e1fc3795054c9f1cbb (cited), flemish-heritage-government-decree-2014/p-d8de9272c119e2af27b3cfbc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cd0315b0-0db0-48e4-8cac-220c44013513","kind":"obligation","title":"Recognised heritage municipality subsidy under a cooperation agreement (Government decree Article 10.1.36, second paragraph): the heritage agency notifies the applicant in writing of the decision of the minister","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e48568e1fc3795054c9f1cbb","versionId":"1456004","versionStart":"2023-01-01","quote":"Het agentschap brengt de erkende onroerenderfgoedgemeente schriftelijk op de hoogte van de beslissing, vermeld in het eerste lid."}],"actor":{"text":"The heritage agency (agentschap).","evidenceIds":["e1"]},"action":{"text":"Inform the recognised heritage municipality in writing of the decision of the minister on the subsidy.","evidenceIds":["e1"]},"conditions":[{"text":"The minister has taken the decision meant in the first paragraph of the article.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 10.1.36, version 1456004 (publisher start 1 January 2023, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","The article sets no period for this notice: 30 April is the date for the decision of the minister (lk-055dccd8-5b74-462d-8a48-962287120239), not for the notice.","The article does not mention a digital platform or a secured dispatch for this notice; whether another rule allows or requires one was not determined.","Negative scenario: a notice sent after 30 April is not late under this article.","LR5 improvement 2026-12-23: split from lk-d231b7e9-9643-422f-b246-e4b31a0b4164 (review claude-20261223-rv2b, package lp-3def5074889707b34fdc1415).","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d231b7e9-9643-422f-b246-e4b31a0b4164","evidenceIds":["e1"],"note":"Notice by the agency; e1 repeats e2 of the compound record."},{"type":"DEPENDS_ON","target":"lk-055dccd8-5b74-462d-8a48-962287120239","evidenceIds":["e1"],"note":"The notice communicates the decision of the first paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 10.1.36, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d1543d87-ced5-4a05-ae7e-bf4b22288e39

- inputSha256: `2947e62e063a822a717a58f54dc4a120a69db6f43561c3223154951b603c6138`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-05a3d3bf92be270be885e6b8 (context), flemish-heritage-government-decree-2014/p-88d1ea528aeab3aa6e4a394b (cited), flemish-heritage-government-decree-2014/p-09a3ae04210ae970cfde3361 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d1543d87-ced5-4a05-ae7e-bf4b22288e39","kind":"deadline","title":"Heritage depot cooperation signature","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-88d1ea528aeab3aa6e4a394b","versionId":"1455992","versionStart":"2023-01-01","quote":"Uiterlijk op 1 november van het jaar waarin de subsidieaanvraag is goedgekeurd, ondertekenen het agentschap en het erkende onroerenderfgoeddepot waaraan de subsidie is toegekend een samenwerkingsovereenkomst."}],"actor":{"text":"Agency and recognized heritage depot","evidenceIds":["e1"]},"action":{"text":"Sign agreement by 1 November of approval year.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 10.1.23. (Codex version 1455992; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 10.1.23, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d36a9547-13c6-4e5e-8baa-94fea956173f

- inputSha256: `d1e97085ac62d43770dc67072526ea33dc2d527a042f9f81cb0d9a47d4569d2a`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-0fd1508f81da67b19dbf755f (context), flemish-heritage-government-decree-2014/p-8fb9997e0e0af8f4e4428df2 (cited), flemish-heritage-government-decree-2014/p-6e303573950ab09ff9096e27 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d36a9547-13c6-4e5e-8baa-94fea956173f","kind":"obligation","title":"Flemish heritage municipality subsidy (Government decree Article 10.1.33, second paragraph): the heritage agency makes a model application form available on its website","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-8fb9997e0e0af8f4e4428df2","versionId":"1456001","versionStart":"2023-01-01","quote":"Het agentschap stelt een modelformulier ter beschikking op zijn website om een subsidie aan te vragen."}],"actor":{"text":"The heritage agency","evidenceIds":["e1"]},"action":{"text":"Makes a model form to apply for the subsidy available on its website.","evidenceIds":["e1"]},"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 10.1.33, version 1456001 (publisher start 2023-01-01, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","The paragraph does not say that use of the model form is compulsory. The required content of the application is in lk-d68d0f49-8903-45c6-a06e-ea2a2a08bb27.","Negative scenario: this duty is on the agency, not on the municipality.","LR5 improvement 2026-12-23: split from lk-8b03454c-a8d3-4347-8f79-7e7d5058fae0 (review claude-20261223-rv2a, package lp-2d95b02d727979f345a396ac).","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-8b03454c-a8d3-4347-8f79-7e7d5058fae0","evidenceIds":["e1"],"note":"Act of the agency; e1 repeats its e2."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 10.1.33, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b

- inputSha256: `8226a8a2cad609d0c0dc2f342350f98a9e99b75e10fe5655f2008440fccd1300`
- dependencyDigests: `{"lk-2378e5c4-7746-4bef-8c61-ef82401d3720": "f68e6b9ed365bd144e734a5d50dca77419b0e91f0ebd4198537dffcfb3839184"}`
- passages: flemish-heritage-government-decree-2014/p-e06504cb59f2890049f8783a (context), flemish-heritage-government-decree-2014/p-46721395f8e96006163e0385 (cited), flemish-heritage-government-decree-2014/p-11cbe1d587dac6ab61569ad9 (context), flemish-enforcement-framework-decree-2023-codex/p-0285498894715760d7c4c60d (context), flemish-enforcement-framework-decree-2023-codex/p-d516645df2e616d08448ed08 (cited), flemish-enforcement-framework-decree-2023-codex/p-8b0209c369ef7cfc46586513 (context), flemish-heritage-decree-2013/p-a68e16dfc10b6682e503019f (context), flemish-heritage-decree-2013/p-8adbc43841ce8955c9f547bb (cited), flemish-heritage-decree-2013/p-dc1d6867b9b90ea6cfc3be94 (context), flemish-heritage-government-decree-2014/p-db8b6f8a68e5627f32f44734 (context), flemish-heritage-government-decree-2014/p-4ef9199cb1359aa130dce4bf (cited), flemish-heritage-government-decree-2014/p-1688a50bc23bd59c321a8563 (context), flemish-heritage-government-decree-2014/p-004aafcaadb25446852234b0 (context), flemish-heritage-government-decree-2014/p-250dc40266384d8e4073a3c0 (cited), flemish-heritage-government-decree-2014/p-d3675e91c6db806c8684cd0f (cited), flemish-heritage-government-decree-2014/p-6460d490eaf7e9a76eaad087 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b","kind":"exception","title":"Heritage enforcement training requirements (article 12.4.1): exemption for staff already in office and early appointees, who must still attend training when summoned","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-46721395f8e96006163e0385","versionId":"1549970","versionStart":"2026-09-08","quote":"De opleidingsvereisten, vermeld in paragraaf 2, 5 en en 6, gelden niet voor de personen, vermeld in artikel 107, eerste en tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, en artikel 12.3.17 van het Onroerenderfgoeddecreet van 12 juli 2013, of voor de personen die vanaf 1 april 2026 zijn aangesteld voordat die opleidingsvereisten van toepassing werden."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-46721395f8e96006163e0385","versionId":"1549970","versionStart":"2026-09-08","quote":"Die personen volgen niettemin de modules en opleidingen, vermeld in dit artikel, als ze daarvoor worden opgeroepen door het Agentschap Justitie en Handhaving of het agentschap."},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-d516645df2e616d08448ed08","versionId":"1483396","versionStart":"2023-09-08","quote":"verkrijgen de personen die voor de van toepassingstelling van dit decreet op basis van Vlaamse regelgeving bevoegd waren om proces-verbaal of verslag van vaststelling met betrekking tot bepaalde misdrijven, inbreuken of normschendingen op te stellen, voor deze misdrijven, inbreuken of normschendingen van rechtswege de hoedanigheid van toezichthouder"},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-d516645df2e616d08448ed08","versionId":"1483396","versionStart":"2023-09-08","quote":"blijven de personen die voor de van toepassingsstelling van dit decreet op basis van Vlaamse regelgeving waren aangesteld als officier van gerechtelijke politie of officier van gerechtelijke politie, hulpofficier van de procureur des Konings"},{"id":"e5","sourceId":"flemish-heritage-decree-2013","passageId":"p-8adbc43841ce8955c9f547bb","versionId":"1507204","versionStart":"2026-04-01","quote":"zijn aangesteld als inspecteurs Onroerend Erfgoed, behouden deze hoedanigheid zolang ze voldoen aan de voorwaarden om in die functie te worden aangesteld"},{"id":"e6","sourceId":"flemish-heritage-decree-2013","passageId":"p-8adbc43841ce8955c9f547bb","versionId":"1507204","versionStart":"2026-04-01","quote":"bevoegd waren voor het geven van raadgevingen, verkrijgen van rechtswege de hoedanigheid van toezichthouder"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ef9199cb1359aa130dce4bf","versionId":"1549970","versionStart":"2026-09-08","quote":"§2. Personen kunnen alleen worden aangewezen als toezichthouder, bevoegd voor de handhaving van het Onroerenderfgoeddecreet van 12 juli 2013, als ze een opleiding hebben gevolgd die al de volgende modules omvat:"},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-250dc40266384d8e4073a3c0","versionId":"1549970","versionStart":"2026-09-08","quote":"§5. Toezichthouders kunnen alleen worden bekleed met de hoedanigheden van officier van gerechtelijke politie of van officier van gerechtelijke politie - hulpofficier van de procureur des Konings, als ze een opleiding hebben gevolgd over het gebruik van de specifieke bevoegdheden die verbonden zijn aan die hoedanigheden"},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d3675e91c6db806c8684cd0f","versionId":"1549970","versionStart":"2026-09-08","quote":"§6. Personeelsleden kunnen alleen als inspecteur Onroerend Erfgoed worden aangewezen als ze de opleidingen, vermeld in paragraaf 2 en 5, hebben gevolgd."}],"actor":{"text":"Persons under article 107, first or second paragraph, of the Flemish Enforcement Framework Decree or article 12.3.17 of the Immovable Heritage Decree, and persons appointed from 1 April 2026 before the training requirements applied","evidenceIds":["e1"]},"action":{"text":"Do not have to meet the training requirements of § 2, § 5 and § 6, but must follow the modules and training of article 12.4.1 when the Justice and Enforcement Agency or the heritage agency summons them.","evidenceIds":["e1","e2","e7","e8","e9"]},"conditions":[{"text":"The person belongs to one of these groups: (a) persons who became supervisor by law because they could already draw up official reports or reports of findings, or who kept their capacity of judicial police officer (article 107, first and second paragraphs, of the framework decree); (b) heritage inspectors already appointed, and agency staff who gave advice and became supervisor by law (article 12.3.17 of the Immovable Heritage Decree); (c) persons appointed from 1 April 2026 before the training requirements applied.","evidenceIds":["e1","e3","e4","e5","e6"]}],"limitations":["Read in the archived Codex Vlaanderen text of the heritage government decree of 16 May 2014, article 12.4.1, § 9, third paragraph (version 1549970, publisher start 2026-09-08, no end date). The publisher dates are not a verified effective period.","Articles 107 and 12.3.17 attach their own conditions and time limits to the capacity of groups (a) and (b), such as the maximum of five years in article 107. Those are not stated here.","The exemption and the duty to attend when summoned are kept in one record because the second sentence only limits the exemption for the same persons. The general in-service training of supervisors in § 12 is a separate rule. The act that changed article 12.4.1 with publisher start 8 September 2026 is not archived, so its entry-into-force clause was not checked.","LR5 improvement 2026-12-23: split from the compound record lk-0b160003-a110-4e16-8016-00000000dcc9, which the Opus review claude-20261223-rv16a found to join separately amendable rules. This record states only the exemption for staff already in office and early appointees (article 12.4.1, § 9, third paragraph). Quotations were checked against the archived text. The original keeps its text and history.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0b160003-a110-4e16-8016-00000000dcc9","evidenceIds":["e1","e2"],"note":"One-rule successor: the exemption for staff already in office and early appointees (article 12.4.1, § 9, third paragraph)."},{"type":"DEPENDS_ON","target":"lk-2378e5c4-7746-4bef-8c61-ef82401d3720","evidenceIds":["e1"],"note":"The date on which the requirements start to apply decides who belongs to the group appointed from 1 April 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-08","evidenceIds":["e1","e2","e7","e8","e9"],"note":"Start of the archived Codex Vlaanderen version of Art. 12.4.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d834f2a6-17e0-4623-90e7-124a3cdadfc5

- inputSha256: `f2ca41347a25038f90259436edd726cf9ba7e14ed08b6a36b5b577023838904b`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-bdd17017c1f2f5d86bccb926 (context), flemish-heritage-government-decree-2014/p-4ae70e6a17960a6029a6dd71 (cited), flemish-heritage-government-decree-2014/p-805fbfb4f46c6145ebb86833 (context), flemish-heritage-government-decree-2014/p-e60c57b5c54c6146e56e8d18 (context), flemish-heritage-government-decree-2014/p-0e5a990d3a474372ddb8b232 (cited), flemish-heritage-government-decree-2014/p-366c27092409ec55fde17112 (context), flemish-heritage-government-decree-2014/p-77f01e3be6e73ec8d363d6ec (context), flemish-heritage-government-decree-2014/p-e4e7c7b945e986d367a33cf4 (cited), flemish-heritage-government-decree-2014/p-f111b6cde5f7ee1fe48ea4be (context), flemish-heritage-decree-2013/p-c8a4a3d264a87226098f1907 (context), flemish-heritage-decree-2013/p-17d70a887ea9bba5ba202708 (cited), flemish-heritage-decree-2013/p-100455ed9a8bc7a3a0d9da3e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d834f2a6-17e0-4623-90e7-124a3cdadfc5","kind":"obligation","title":"Protected works under the separate heritage authorisation procedure: minimum dossier contents","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ae70e6a17960a6029a6dd71","versionId":"1413695","versionStart":"2020-12-15","quote":"De aanvraag bevat minstens al de volgende elementen:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ae70e6a17960a6029a6dd71","versionId":"1413695","versionStart":"2020-12-15","quote":"een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ae70e6a17960a6029a6dd71","versionId":"1413695","versionStart":"2020-12-15","quote":"een beschrijving van de huidige staat van het goed;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ae70e6a17960a6029a6dd71","versionId":"1413695","versionStart":"2020-12-15","quote":"een beschrijving van de geplande handelingen;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ae70e6a17960a6029a6dd71","versionId":"1413695","versionStart":"2020-12-15","quote":"een motivering van de geplande handelingen, die in voorkomend geval uitlegt hoe die handelingen voortbouwen op het goedgekeurde beheersplan;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ae70e6a17960a6029a6dd71","versionId":"1413695","versionStart":"2020-12-15","quote":"de vermelding van de vermoedelijke datum van het begin en het einde van de handelingen."},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ae70e6a17960a6029a6dd71","versionId":"1413695","versionStart":"2020-12-15","quote":"De aanvraag van een toelating voor handelingen aan of in beschermde goederen, vermeld in artikel 6.3.1, tweede lid, wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend"},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0e5a990d3a474372ddb8b232","versionId":"1361343","versionStart":"2019-01-01","quote":"Als voor de handelingen aan of in beschermde goederen geen omgevingsvergunning, geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking zoals vermeld in het eerste lid vereist is, wordt de aanvraag van een toelating voor handelingen aan of in beschermde monumenten, beschermde cultuurhistorische landschappen of beschermde archeologische sites ingediend en behandeld volgens de procedure vermeld in artikel 6.3.2 tot en met 6.3.11 van dit besluit."},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0e5a990d3a474372ddb8b232","versionId":"1361343","versionStart":"2019-01-01","quote":"wordt de aanvraag van een toelating ingediend en behandeld volgens de procedure vermeld in artikel 6.4.4, § 2 en § 3, van het Onroerenderfgoeddecreet van 12 juli 2013."},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e4e7c7b945e986d367a33cf4","versionId":"1455978","versionStart":"2023-01-01","quote":"Om een gebouw of een constructie in een beschermd stads- of dorpsgezicht volledig of gedeeltelijk te slopen, op te trekken, te plaatsen of te herbouwen wordt een toelating gevraagd conform artikel 6.3.2 tot en met 6.3.11."},{"id":"e11","sourceId":"flemish-heritage-decree-2013","passageId":"p-17d70a887ea9bba5ba202708","versionId":"1546587","versionStart":"2026-07-23","quote":"wint de vergunningverlenende overheid in eerste aanleg advies in bij het agentschap"}],"actor":{"text":"Applicant for a separate heritage authorisation for acts on or in protected property","evidenceIds":["e1","e7","e8"]},"action":{"text":"Provide signed complete form, current condition description, planned acts description and justification, and expected start and end dates; justify alignment with approved management plan when applicable.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"The acts require no environmental permit and no permit, authorisation, exemption or derogation as listed in Article 6.3.1, first paragraph (including those under the Forest Decree and the Nature Decree).","evidenceIds":["e7","e8"]},{"text":"The acts concern a protected monument, a protected cultural-historical landscape or a protected archaeological site, or are the demolition, erection, placement or rebuilding of a building or construction in a protected town or village view (Article 6.3.12, last paragraph).","evidenceIds":["e8","e10"]}],"exceptions":[{"text":"Where a permit listed in Article 6.3.1, first paragraph, is required, this dossier does not apply: the application follows Article 6.4.4, §§ 2 and 3, of the Heritage Decree, under which the permit authority asks the heritage agency for advice.","evidenceIds":["e9","e11"]}],"limitations":["Unreviewed research from archived Art. 6.3.2; version 1413695 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-dc985dbce79ae57f42da44e361a8c919. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","Where and how the application is filed is in lk-269e9259-c5dd-404d-9151-02b7cc6e8bbe. \"At least\" in the text means that these five elements are a minimum; the authority can ask for missing data under Article 6.3.3.","The amending decree behind the version of 15 December 2020 is not archived; whether applications filed before that date follow earlier rules is UNKNOWN.","Negative scenario: works on a protected monument that need an environmental permit for urban-planning acts are not applied for with this dossier.","LR5 improvement 2026-12-23: scope limited to the separate authorisation of Article 6.3.1, second paragraph, with the permit route as the other route (review claude-20261223-rv2b, package lp-3def5074889707b34fdc1415)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-23","evidenceIds":["e11"],"note":"Start of the archived Codex Vlaanderen version of Art. 6.4.4, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d89b9b77-59d6-4b76-bafc-5b9423ab9d2d

- inputSha256: `bd5e0a7646963d917fbf47f94962118896cea0d18b6953b41c6ebc3d964421d0`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-e852d30840138a812c833e22 (context), flemish-heritage-government-decree-2014/p-c8860d0190905c1e2f89a303 (cited), flemish-heritage-government-decree-2014/p-1c5fe1719a41a30b19368126 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d89b9b77-59d6-4b76-bafc-5b9423ab9d2d","kind":"threshold","title":"Research premium annual category limit","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-c8860d0190905c1e2f89a303","versionId":"1497986","versionStart":"2025-01-01","quote":"Een premienemer kan in hetzelfde kalenderjaar voor hetzelfde beschermde goed, een erfgoedlandschap, of een deel ervan dat een opzichzelfstaand geheel vormt in aanmerking komen voor hoogstens één onderzoekspremie binnen elk van de volgende categorieën:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-c8860d0190905c1e2f89a303","versionId":"1497986","versionStart":"2025-01-01","quote":"2° historisch en historisch-archivalisch, bouwtechnisch, materiaaltechnisch, of stabiliteitstechnisch voorafgaand onderzoek, of archeologisch vooronderzoek;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-c8860d0190905c1e2f89a303","versionId":"1497986","versionStart":"2025-01-01","quote":"3° voorafgaand onderzoek naar de kwaliteit van houtige beplanting met erfgoedwaarde en de groeiplaats ervan, met inbegrip van de analyse van de impact van geplande ingrepen;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-c8860d0190905c1e2f89a303","versionId":"1497986","versionStart":"2025-01-01","quote":"4° bestemmings- en herbestemmingsonderzoek."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-c8860d0190905c1e2f89a303","versionId":"1497986","versionStart":"2025-01-01","quote":"Voor gebouwen van de rooms-katholieke eredienst, met uitzondering van de kathedralen, kan alleen een onderzoekspremie toegekend worden als ze in een actueel kerkenbeleidsplan aangewezen zijn voor ander gebruik dan de eredienst in de vorm van neven- of herbestemming;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-c8860d0190905c1e2f89a303","versionId":"1497986","versionStart":"2025-01-01","quote":"5° het laten uitvoeren van een energieaudit van een beschermd monument."},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-c8860d0190905c1e2f89a303","versionId":"1497986","versionStart":"2025-01-01","quote":"De minister kan de nadere regels daarvoor bepalen."}],"actor":{"text":"Premium applicant","evidenceIds":["e1"]},"action":{"text":"At most one research premium per category per calendar year for the same protected property, heritage landscape or self-contained part thereof. The four categories are listed under quantities.","evidenceIds":["e1","e2","e3","e4","e6"]},"conditions":[{"text":"Category 4 (use and new-use research), for a building of Roman Catholic worship: a research premium can be granted only if a current church policy plan designates the building for use other than worship, as secondary use or conversion.","evidenceIds":["e4","e5"]},{"text":"Any further rules that the minister sets for this limit also apply.","evidenceIds":["e7"]}],"exceptions":[{"text":"The church policy plan condition of category 4 does not apply to cathedrals.","evidenceIds":["e5"]}],"timing":[{"text":"Counted per calendar year.","evidenceIds":["e1"]}],"quantities":[{"text":"At most one research premium within each category.","evidenceIds":["e1"]},{"text":"Category of point 2: prior historical and historical-archival, structural, material or stability research, or archaeological pre-investigation.","evidenceIds":["e2"]},{"text":"Category of point 3: prior research into the quality of woody planting with heritage value and its growing site, including analysis of the impact of planned interventions.","evidenceIds":["e3"]},{"text":"Category of point 4: research into use and new use.","evidenceIds":["e4"]},{"text":"Category of point 5: having an energy audit of a protected monument carried out.","evidenceIds":["e6"]}],"limitations":["Draft reading of archived Article 11.3.5. (Codex version 1497986; publisher start 2025-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","Point 1 of the list is empty in this version. The minister can set further rules; none are archived here, so their existence and content are UNKNOWN.","The church condition stands in point 4. Whether it also reaches research of the other categories for the same church is not stated; this record limits it to point 4 because of its place in the text.","The amending decree behind the version of 1 January 2025 is not archived; which version governs applications filed before that date is UNKNOWN.","Negative scenario: in one calendar year, a stability study (point 2) and an energy audit (point 5) of the same protected monument do not exclude each other under this limit; separate premiums for a stability study and an archival study would exceed it, because both fall in the category of point 2.","LR5 improvement 2026-12-23: the four categories and the church building condition added with quotations (review claude-20261223-rv2b, package lp-3def5074889707b34fdc1415)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.3.5, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-de4332ca-e6a5-4fcb-909c-f8d335bb6214

- inputSha256: `e42a61369994987add8780163b105909ef05a6730bc8fd71cdc749a22e530c78`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-9c48b2235859a31d683b88d8 (context), flemish-heritage-government-decree-2014/p-292410884955fab14f0c7f0c (cited), flemish-heritage-government-decree-2014/p-8206755bd00c21209306e2af (context)

```json
{"schemaVersion":"1.2.0","id":"lk-de4332ca-e6a5-4fcb-909c-f8d335bb6214","kind":"financial","title":"Recognized heritage municipality subsidy authority","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-292410884955fab14f0c7f0c","versionId":"1455997","versionStart":"2023-01-01","quote":"De minister kan overeenkomstig de bepalingen van dit besluit en binnen de perken van de daarvoor bestemde kredieten op de begroting van de Vlaamse Gemeenschap een subsidie toekennen aan een erkende onroerenderfgoedgemeente in het kader van een samenwerkingsovereenkomst."}],"actor":{"text":"Minister","evidenceIds":["e1"]},"action":{"text":"May award subsidy within budget credits to recognized heritage municipality under cooperation agreement.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 10.1.29. (Codex version 1455997; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 10.1.29, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-df599afe-dc3c-4d02-bbcd-d88683037285

- inputSha256: `b15ea0cb70df03d74061af7302236bb23f4cefb51aad05b7f97853a48b9b44d4`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-8b57fbc51dc9ede74e036a45 (context), flemish-heritage-government-decree-2014/p-65e93c7f5b1092360d61f2f0 (cited), flemish-heritage-government-decree-2014/p-09e529ee3ec0e2e28b53ae70 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-df599afe-dc3c-4d02-bbcd-d88683037285","kind":"obligation","title":"Multi-year heritage premium phase dossier","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-65e93c7f5b1092360d61f2f0","versionId":"1413766","versionStart":"2020-12-15","quote":"Voor de premienemer start met de werken of diensten die aan een bepaalde fase verbonden zijn, dient hij een dossier in overeenkomstig de voorwaarden, vermeld in de meerjarenpremieovereenkomst."}],"actor":{"text":"Premium beneficiary","evidenceIds":["e1"]},"action":{"text":"Submit a dossier compliant with the agreement before beginning the works or services for a phase.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 11.4.8. (Codex version 1413766; publisher start 2020-12-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-12-15","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.4.8, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e0689c36-3e2f-48c8-8b50-d0b94fbd7aa8

- inputSha256: `7a3266ee7a77095a78fe0e0c5221a62bcfc68ceac418aaf302e8bbb029b5bafe`
- dependencyDigests: `{"lk-a3ed4d61-1d33-4e71-8309-f839e82fd2cc": "2c5c64ad969f3ab590231cc490fc3a149b1d691b7fae8aa4400dc10ab25d3729"}`
- passages: flemish-heritage-government-decree-2014/p-96be122a3f1783eeaaccada9 (context), flemish-heritage-government-decree-2014/p-16a66fbf8fb65b92670da869 (cited), flemish-heritage-government-decree-2014/p-6b22a87927cd505a937a3d86 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e0689c36-3e2f-48c8-8b50-d0b94fbd7aa8","kind":"deadline","title":"Heritage research premium: request for missing data within 60 days, and deemed refusal if they are not added in time","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-16a66fbf8fb65b92670da869","versionId":"1413756","versionStart":"2020-12-15","quote":"Als de aanvraag onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-16a66fbf8fb65b92670da869","versionId":"1413756","versionStart":"2020-12-15","quote":"De termijn vermeld in het eerste lid wordt geschorst tijdens de voormelde termijn voor het toevoegen van ontbrekende gegevens of documenten."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-16a66fbf8fb65b92670da869","versionId":"1413756","versionStart":"2020-12-15","quote":"Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-16a66fbf8fb65b92670da869","versionId":"1413756","versionStart":"2020-12-15","quote":"Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-16a66fbf8fb65b92670da869","versionId":"1413756","versionStart":"2020-12-15","quote":"Het agentschap onderzoekt of de aanvraag in aanmerking komt voor een onderzoekspremie"}],"actor":{"text":"The heritage agency, towards the applicant","evidenceIds":["e1"]},"action":{"text":"May ask the applicant, in writing or through the designated digital platform, to add the missing data or documents, and sets the period for doing so. If the applicant does not add them within that period, the application is deemed refused, and the agency informs the applicant of this.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The application is incomplete or does not allow an examination of its substance.","evidenceIds":["e1"]},{"text":"The application is for a research premium.","evidenceIds":["e1","e5"]}],"timing":[{"text":"The agency may ask within 60 days, starting on the day after the application is filed.","evidenceIds":["e1"]},{"text":"The agency itself sets the period for adding the material; the article gives no length. The ninety-day decision term is suspended during that period.","evidenceIds":["e1","e2"]}],"limitations":["Read in the archived Codex Vlaanderen text of the heritage government decree of 16 May 2014, article 11.3.10, third paragraph (version 1413756, publisher start 2020-12-15, no end date). The publisher dates are not a verified effective period.","The article does not say what follows if the agency asks after the 60 days. The compound record mentioned only the suspension; the request and the deemed refusal are added from the same article. The decree of 11 December 2020 that produced the archived version, with its transitional articles, is not archived. Whether applications filed before 15 December 2020 follow older rules is UNKNOWN.","Negative scenario: a complete application that allows an examination of its substance gives no ground for this request or for deemed refusal.","LR5 improvement 2026-12-23: split from the compound record lk-754851ae-3e75-4af0-87c4-5c0cae936f48, which the Opus review claude-20261223-rv2c found to join separately amendable rules. This record states only the request for missing data or documents, its term and the deemed refusal (article 11.3.10, third paragraph). Quotations were checked against the archived text. The original keeps its text and history.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-754851ae-3e75-4af0-87c4-5c0cae936f48","evidenceIds":["e1"],"note":"One-rule successor: the request for missing data or documents, its term and the deemed refusal (article 11.3.10, third paragraph)."},{"type":"EXCEPTION_TO","target":"lk-a3ed4d61-1d33-4e71-8309-f839e82fd2cc","evidenceIds":["e2"],"note":"Suspends the ninety-day decision term during the period set for adding missing data or documents."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-12-15","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.3.10, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e081d3b5-40e6-41b6-a46b-54bb6ff9adda

- inputSha256: `0011e2c72ad1c60a74001af5d7bd4ce5aa66ee5d064f3a6797140b6309049ed5`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-24554707c56825446098b599 (context), flemish-heritage-government-decree-2014/p-c365593bfe7aae58948ea4f0 (cited), flemish-heritage-government-decree-2014/p-d546517aea8fa571e25eedca (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e081d3b5-40e6-41b6-a46b-54bb6ff9adda","kind":"obligation","title":"Research premium works and services: prior approval of changes","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-c365593bfe7aae58948ea4f0","versionId":"1413710","versionStart":"2020-12-15","quote":"De premienemer voert de werken of diensten volledig en volgens het goedgekeurde dossier uit. Eventuele wijzigingen moeten vooraf voorgelegd worden aan en goedgekeurd worden door het agentschap."}],"actor":{"text":"Premium beneficiary","evidenceIds":["e1"]},"action":{"text":"Execute works or services completely and as approved; obtain agency approval of changes in advance.","evidenceIds":["e1"]},"limitations":["Unreviewed research from archived Art. 11.3.7; version 1413710 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-20c98630f5e8c42b5c9dd62109c0a5ff. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-12-15","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.3.7, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b

- inputSha256: `addc53b304a8a3497c1beceb6517de54f561deeeed05bc5f3b129b0124ce5d1e`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-9ddc6951825e94bc7e019cdb (context), flemish-heritage-government-decree-2014/p-c287c84370d725990e92141d (cited), flemish-heritage-government-decree-2014/p-b31cb4cab469d51deb5f5793 (cited), flemish-heritage-government-decree-2014/p-9c82bf749c3857115034677b (context), flemish-heritage-government-decree-2014/p-77f01e3be6e73ec8d363d6ec (context), flemish-heritage-government-decree-2014/p-e4e7c7b945e986d367a33cf4 (cited), flemish-heritage-government-decree-2014/p-f111b6cde5f7ee1fe48ea4be (context), flemish-heritage-decree-2013/p-7e283504d6da9fccb48f70a7 (context), flemish-heritage-decree-2013/p-c8a4a3d264a87226098f1907 (cited), flemish-heritage-decree-2013/p-17d70a887ea9bba5ba202708 (context), flemish-heritage-decree-2013/p-42aa173faa968871440d7e45 (context), flemish-heritage-decree-2013/p-22bf7b174dcee510fb97a0a9 (cited), flemish-heritage-decree-2013/p-1b566d6c40db3b1ec5fca8f6 (context), flemish-heritage-government-decree-2014/p-365b2b3df60c98bd525e365a (context), flemish-heritage-government-decree-2014/p-35603d55157c07652413cd83 (cited), flemish-heritage-government-decree-2014/p-bbfab584d3e0c34ec645c751 (context), flemish-heritage-decree-2013/p-ad3177f226b021df9f48a6ff (cited), flemish-heritage-decree-2013/p-2c2a89c0cfaf26f352d9526a (cited), flemish-heritage-decree-2013/p-e1a07b34808f709a401ae81c (context), flemish-heritage-decree-2013/p-89fbf1022c83923fd00df44a (context), flemish-heritage-decree-2013/p-d0b4bff087e168931329fbce (context), flemish-heritage-decree-2013/p-195bf4a666d85a9101e82877 (cited), flemish-heritage-decree-2013/p-77efab05f3a9ad6abad53142 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b","kind":"reference","title":"Protected townscape structural work notification procedure","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-c287c84370d725990e92141d","versionId":"1455974","versionStart":"2023-01-01","quote":"Voor de volgende handelingen aan of in beschermde stads- en dorpsgezichten geldt de procedure van artikel 6.3.12 van dit besluit:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-c287c84370d725990e92141d","versionId":"1455974","versionStart":"2023-01-01","quote":"2° het verwijderen, vervangen, wijzigen of verstevigen van constructieve elementen;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b31cb4cab469d51deb5f5793","versionId":"1455974","versionStart":"2023-01-01","quote":"Als voor de handelingen, vermeld in het eerste lid, ook een toelating vereist is omwille van een bescherming als monument, cultuurhistorisch landschap of archeologische site, geldt de meldingsprocedure, vermeld in artikel 6.3.12, niet."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e4e7c7b945e986d367a33cf4","versionId":"1455978","versionStart":"2023-01-01","quote":"Voor handelingen aan of in beschermde stads- of dorpsgezichten, als vermeld in artikel 6.2.5 of het beschermingsbesluit die zichtbaar zijn vanaf de openbare weg en niet zijn vrijgesteld van toelating of melding in een goedgekeurd beheersplan als vermeld in artikel 8.1.4, § 1, eerste lid, 9° wordt schriftelijk of via het daartoe voorziene digitale platform een melding ingediend bij het college van burgemeester en schepenen."},{"id":"e5","sourceId":"flemish-heritage-decree-2013","passageId":"p-c8a4a3d264a87226098f1907","versionId":"1546587","versionStart":"2026-07-23","quote":"Handelingen aan of in beschermde goederen die door de Vlaamse Regering opgelijst zijn of die zijn opgenomen in het beschermingsbesluit waarvoor geen omgevingsvergunning of geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, kunnen niet worden aangevat:"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e4e7c7b945e986d367a33cf4","versionId":"1455978","versionStart":"2023-01-01","quote":"Om een gebouw of een constructie in een beschermd stads- of dorpsgezicht volledig of gedeeltelijk te slopen, op te trekken, te plaatsen of te herbouwen wordt een toelating gevraagd conform artikel 6.3.2 tot en met 6.3.11."},{"id":"e7","sourceId":"flemish-heritage-decree-2013","passageId":"p-22bf7b174dcee510fb97a0a9","versionId":"1349502","versionStart":"2018-09-06","quote":"De Vlaamse Regering kan een toelating verlenen voor de gedeeltelijke sloop van een beschermd monument en voor de gehele of gedeeltelijke sloop of voor het optrekken, plaatsen of herbouwen van een gebouw of constructie in een beschermd stads- en dorpsgezicht als dat de erfgoedwaarde ervan niet wezenlijk aantast."},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-35603d55157c07652413cd83","versionId":"1255258","versionStart":"2015-01-01","quote":"een lijst met toelatingsplichtige handelingen opgenomen."},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-35603d55157c07652413cd83","versionId":"1255258","versionStart":"2015-01-01","quote":"Onderafdeling 2 tot en met 7 van dit hoofdstuk zijn niet van toepassing op deze beschermde goederen."},{"id":"e10","sourceId":"flemish-heritage-decree-2013","passageId":"p-2c2a89c0cfaf26f352d9526a","versionId":"1223695","versionStart":"2015-01-01","quote":"De besluiten tot bescherming als stads- of dorpsgezicht in de zin van artikel 2, 3°, tweede streepje, van het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten behouden hun rechtskracht tot zij overeenkomstig dit decreet worden gewijzigd of opgeheven."},{"id":"e11","sourceId":"flemish-heritage-decree-2013","passageId":"p-2c2a89c0cfaf26f352d9526a","versionId":"1223695","versionStart":"2015-01-01","quote":"Ten aanzien van deze beschermingsbesluiten gelden de algemene voorschriften voor instandhouding en onderhoud vastgesteld overeenkomstig artikel 6.4.2 voor zover zij niet afwijken van de bijzondere voorschriften voor de instandhouding en het onderhoud opgenomen in het beschermingsbesluit en de gevolgen die dit decreet verbindt aan een bescherming als overgangszone bij een monument."},{"id":"e12","sourceId":"flemish-heritage-decree-2013","passageId":"p-ad3177f226b021df9f48a6ff","versionId":"1223694","versionStart":"2015-01-01","quote":"De besluiten tot bescherming als stads- of dorpsgezicht in de zin van artikel 2, 3°, van het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten voor de wijziging bij het decreet van 22 februari 1995, de besluiten als stads- of dorpsgezicht in de zin van artikel 2, 3°, eerste streepje, van het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten na de wijziging bij het decreet van 22 februari 1995 behouden hun rechtskracht tot zij overeenkomstig dit decreet worden gewijzigd of opgeheven."},{"id":"e13","sourceId":"flemish-heritage-decree-2013","passageId":"p-ad3177f226b021df9f48a6ff","versionId":"1223694","versionStart":"2015-01-01","quote":"Ten aanzien van deze beschermingsbesluiten gelden de gevolgen die dit decreet verbindt aan een bescherming als stads- en dorpsgezicht."},{"id":"e14","sourceId":"flemish-heritage-decree-2013","passageId":"p-195bf4a666d85a9101e82877","versionId":"1507131","versionStart":"2026-04-01","quote":"15° beschermd goed : een beschermde archeologische site, een beschermd monument, een beschermd cultuurhistorisch landschap of een beschermd stads- of dorpsgezicht;"}],"actor":{"text":"Person planning structural works in a protected townscape or village view","evidenceIds":["e1","e2"]},"action":{"text":"Apply the Article 6.3.12 notification procedure to the listed structural-element works only where its scope conditions hold.","evidenceIds":["e1","e2","e4","e5"]},"conditions":[{"text":"Removal, replacement, alteration or strengthening of structural elements in a protected townscape or village view is visible from the public road.","evidenceIds":["e1","e2","e4"]},{"text":"No other permit or authorization listed in Heritage Decree Article 6.4.4 paragraph 1 is required.","evidenceIds":["e5"]}],"exceptions":[{"text":"The works are exempt from authorization or notification under the approved management plan specified in Article 6.3.12.","evidenceIds":["e4"]},{"text":"The notification procedure does not apply when authorization is also required because of protection as a monument, cultural-historical landscape or archaeological site.","evidenceIds":["e3"]},{"text":"If the intervention constitutes full or partial demolition, erection, placement or rebuilding of a building or construction, use the separate Article 6.3.12 authorization procedure, subject to the statutory heritage-value condition in Article 6.4.7; not every removal or replacement of a structural element necessarily constitutes demolition.","evidenceIds":["e2","e6","e7"]},{"text":"Article 6.2.5 and its list, including \"structural elements\", do not apply to a town or village view whose provisional or final protection order was made under the Heritage Decree and contains its own list of acts (Article 6.2.1). The list in that order then decides which acts are covered, and the Article 6.3.12 procedure applies to the acts in the order that are visible from the public road and not exempt.","evidenceIds":["e4","e8","e9"]},{"text":"The procedure does not apply on the basis of an old order that protected the town or village view under Article 2, 3°, second indent, of the decree of 3 March 1976. Until it is amended or lifted, such an order has the effects of a transition zone near a monument, together with the general and special maintenance rules (Article 12.3.10), and a transition zone is not in the definition of protected property to which Article 6.4.4 applies. Old orders made before the amendment by the decree of 22 February 1995, and later orders under the first indent, do have the effects of a protected town or village view (Article 12.3.9).","evidenceIds":["e5","e10","e11","e12","e13","e14"]}],"limitations":["Draft reading of archived Article 6.2.5. (Codex version 1455974; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","Consult Article 6.3.12 for the procedure and the separate authorization route for demolition, erection, placement or rebuilding; do not infer a general exemption from other permits.","Which list applies depends on the individual protection order, which was not read. Check the order of the townscape concerned first; until then the applicability of Article 6.2.5 is UNKNOWN.","Article 6.2.5 is in subdivision 4 of chapter 6, section 2, and so falls under the exclusion of subdivisions 2 to 7 in Article 6.2.1.","Negative scenario: if the order has its own list and that list does not name works on structural elements, this record does not require a notification for them.","LR5 improvement 2026-12-23: exception for protection orders with their own list of acts (Article 6.2.1) added (review claude-20261223-rv2b, package lp-3def5074889707b34fdc1415).","For a protection order under the decree of 3 March 1976, read the order and its date to see whether it rests on the first or the second indent of Article 2, 3°. Until then the applicability of this procedure is UNKNOWN. That decree is not archived, so the wording of the two indents was not read.","That an old second-indent order does not lead to this notification is a reading of Articles 2.1, 6.4.4 and 12.3.10 of the Heritage Decree together; no article says so in those words. Another protection of the same property, or special rules in the order itself, can still require something else.","Articles 6.1.3 and 6.1.4 of the Government decree waive the authorization (\"toelating\") for immediate consolidation and safety measures in an emergency, for acts imposed in a warning or formal notice under the conditions stated there, and for regular maintenance. They do not mention the notification (\"melding\"), so whether they also set aside the Article 6.3.12 notification is UNKNOWN. Damage and emergency measures must be reported to the heritage agency in writing without delay (Article 6.4.1 of the Government decree).","LR5 improvement 2026-12-23: exception for old protection orders under the second indent of Article 2, 3°, of the decree of 3 March 1976 (Articles 12.3.9 and 12.3.10) and a limitation on the exemptions of Articles 6.1.3 and 6.1.4 added (review claude-20261223-fr11, package lp-269cd11ca47018ceae65da3f)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-23","evidenceIds":["e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 6.4.4, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e7be0308-f2fe-4804-9439-681f481e2220

- inputSha256: `1ab4a241a583699f926361223de4d2495f30b68e076d1f091e42721453f589b3`
- dependencyDigests: `{"lk-2b1b9f42-439c-41db-a833-f971c3e329b2": "a462dbc47cf855c36673ffe719a8a9362dce36622b67490eb26d8d8f2055dee8"}`
- passages: flemish-heritage-government-decree-2014/p-f31a7d404c83790e195858ed (context), flemish-heritage-government-decree-2014/p-1a8ad461cfc3f39bb19ef64e (cited), flemish-heritage-government-decree-2014/p-1ed86bc489fcfbbe4bf57fa5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e7be0308-f2fe-4804-9439-681f481e2220","kind":"obligation","title":"Flemish research premium (Government decree Article 11.3.12, second and fourth paragraphs): the heritage agency pays after the management plan is approved or the prior research is found to be correctly carried out, and gives reasons for a refusal","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1a8ad461cfc3f39bb19ef64e","versionId":"1456020","versionStart":"2023-01-01","quote":"Als het beheersplan wordt goedgekeurd, of als vastgesteld wordt dat het voorafgaand onderzoek correct is uitgevoerd, gaat het agentschap over tot de uitbetaling van de onderzoekspremie."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1a8ad461cfc3f39bb19ef64e","versionId":"1456020","versionStart":"2023-01-01","quote":"Als de uitgevoerde werken of diensten niet worden aanvaard, wordt gemeld waarom de uitbetaling wordt geweigerd. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing."}],"actor":{"text":"The heritage agency","evidenceIds":["e1","e2"]},"action":{"text":"Pays the research premium.","evidenceIds":["e1"]},"conditions":[{"text":"The management plan is approved, or it is established that the prior research was correctly carried out.","evidenceIds":["e1"]}],"exceptions":[{"text":"If the works or services carried out are not accepted, payment is refused with reasons, and the agency informs the applicant of the decision in writing or through the designated digital platform.","evidenceIds":["e2"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 11.3.12, version 1456020 (publisher start 2023-01-01, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","The management plan alternative still stands in Article 11.3.12, but Article 11.3.1 covers only necessary prior research, and category 1° of Article 11.3.5 is deleted in the version with publisher start 1 January 2025. The deleted text and its transitional rules are not archived, so whether new research premiums for a management plan are still possible is UNKNOWN; the alternative may matter only for earlier premiums.","The article sets no term for the payment. Article 11.3.13 limits the works and services that count for the payment.","Two other rules can also stop or lower the payment. An incomplete payment request that is not completed in time is deemed refused: see lk-7e3920f6-021e-4191-ba28-47ac69251e36 (Article 11.3.12, third paragraph). If all public contributions together exceed 100% of the demonstrated cost, the premium is reduced: see lk-fe8546b7-f787-439d-8ec8-772d3e421692 (Article 11.1.2, second paragraph).","Negative scenario: filing the final report alone does not lead to payment; the agency must first find that the research was correctly carried out.","LR5 improvement 2026-12-23: split from lk-98744cf4-4fa4-47c3-b7b9-264b4a74ef15 (review claude-20261223-rv2a, package lp-2d95b02d727979f345a396ac).","LR5 improvement 2026-12-23: the dependency on lk-f9149052-00b4-425c-b648-9fc8858ee43c, which was split, now names its successor lk-2b1b9f42-439c-41db-a833-f971c3e329b2 (filing and payment request); references to the deemed refusal and to the reduction above 100% public contributions were added (review claude-20261223-fr5, package lp-73081c44e1cc02f2880324bd).","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-98744cf4-4fa4-47c3-b7b9-264b4a74ef15","evidenceIds":["e1"],"note":"Payment by the agency; e1 repeats its e2."},{"type":"DEPENDS_ON","target":"lk-2b1b9f42-439c-41db-a833-f971c3e329b2","evidenceIds":["e1"],"note":"The agency pays on the documents and the payment request stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.3.12, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e8bc4ec6-e06b-4e0c-a1fa-e077b9c3eb52

- inputSha256: `96bbeb2b43dc2badedcd150ac824554c7756caed7a3a766b37c32b0308347f07`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-cf34630773a7a366b970c3f7 (context), flemish-heritage-government-decree-2014/p-094aa5d3b1d12073fa2f9e18 (cited), flemish-heritage-government-decree-2014/p-1b1d244964c072d9c121ce92 (context), flemish-heritage-government-decree-2014/p-0ac0c9d5859e2ebfe4c8210b (context), flemish-heritage-government-decree-2014/p-3528b61912dac75c02e06467 (cited), flemish-heritage-government-decree-2014/p-372eff048513144bfb73cd84 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e8bc4ec6-e06b-4e0c-a1fa-e077b9c3eb52","kind":"financial","title":"Heritage operating subsidy (article 10.1.44): full withdrawal for breach of the grant conditions or use for other goals","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-094aa5d3b1d12073fa2f9e18","versionId":"1553529","versionStart":"2026-12-03","quote":"Als het agentschap vaststelt dat de begunstigde de voorwaarden in de toekenningsbeslissing niet naleeft of de werkingssubsidie, vermeld in artikel 10.1.44, aanwendt voor andere doelstellingen dan waarvoor ze is toegekend conform het toekenningsbesluit, zal de subsidie integraal worden ingetrokken, worden nog niet uitbetaalde delen ingehouden en worden reeds uitbetaalde bedragen teruggevorderd."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3528b61912dac75c02e06467","versionId":"1553519","versionStart":"2026-12-03","quote":"kan de minister op eigen initiatief een werkingssubsidie toekennen aan een stichting of vereniging met rechtspersoonlijkheid waarvan de structurele werking onder meer tot doel heeft om bij te dragen aan het Vlaamse onroerenderfgoedbeleid."}],"actor":{"text":"The authority that withdraws and recovers the operating subsidy, after a finding by the heritage agency (the text is passive on who withdraws)","evidenceIds":["e1"]},"action":{"text":"Withdraws the whole subsidy, withholds the parts not yet paid and recovers the amounts already paid. The wording is mandatory.","evidenceIds":["e1"]},"conditions":[{"text":"The subsidy is the operating subsidy of article 10.1.44, which the minister may grant on their own initiative to a foundation or association with legal personality whose regular work contributes to Flemish heritage policy.","evidenceIds":["e2"]},{"text":"The agency finds at least one of these: the beneficiary does not comply with the conditions in the grant decision, or the beneficiary uses the subsidy for goals other than those for which it was granted.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen text of the heritage government decree of 16 May 2014, article 10.1.54, second paragraph (version 1553529, publisher start 2026-12-03, no end date). The publisher dates are not a verified effective period.","The text does not name who takes the withdrawal decision and gives no exception for minor breaches. A part of the subsidy that the beneficiary cannot account for, and total proven costs below the subsidies granted, have their own rules in the third and fourth paragraphs. The act that inserted articles 10.1.44 to 10.1.55 with publisher start 3 December 2026 is not archived. Its entry into force and any transitional rule for subsidies already granted are UNKNOWN.","LR5 improvement 2026-12-23: split from the compound record lk-0b160003-a110-4e16-8016-00000000e165, which the Opus review claude-20261223-rv16a found to join separately amendable rules. This record states only the full withdrawal after a finding by the agency (article 10.1.54, second paragraph). Quotations were checked against the archived text. The original keeps its text and history.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0b160003-a110-4e16-8016-00000000e165","evidenceIds":["e1"],"note":"One-rule successor: the full withdrawal after a finding by the agency (article 10.1.54, second paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-03","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 10.1.54, Art. 10.1.44, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f523c730-4a8b-4d0a-b82d-b6f01cf85d0f

- inputSha256: `3e28684e7eae70a4e8433f67ca6543e691665abe856090b2cde76e86b00354ef`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-9cf4d27a0f8726370bccb463 (context), flemish-heritage-government-decree-2014/p-529aad8212086a9a778037f1 (cited), flemish-heritage-government-decree-2014/p-80513826d57eb928397caffd (cited), flemish-heritage-government-decree-2014/p-ceb0692427a7f212f24e3c8b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f523c730-4a8b-4d0a-b82d-b6f01cf85d0f","kind":"financial","title":"Flemish heritage premium, standard procedure (Government decree Articles 11.2.5, 1°, and 11.2.7): at most EUR 250,000 excluding VAT of the accepted cost estimate counts, unless the minister has lowered that maximum","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-529aad8212086a9a778037f1","versionId":"1413718","versionStart":"2020-12-15","quote":"de standaardprocedure, waarbij maximaal 250.000 euro, exclusief btw, van de aanvaarde kostenraming in aanmerking wordt genomen voor de berekening van de erfgoedpremie;"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-80513826d57eb928397caffd","versionId":"1413719","versionStart":"2020-12-15","quote":"De erfgoedpremie wordt berekend op basis van de aanvaarde kostenraming. Bij de standaardprocedure, vermeld in onderafdeling 8 en 9, wordt maximaal 250.000 euro, exclusief btw, van de aanvaarde kostenraming in aanmerking genomen."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-80513826d57eb928397caffd","versionId":"1413719","versionStart":"2020-12-15","quote":"De minister kan na mededeling aan de Vlaamse Regering beslissen om het maximale bedrag van de aanvaarde kostenraming, vermeld in het eerste lid, te verlagen. Het bedrag van de aanvaarde kostenraming kan niet lager zijn dan 50.000 euro, exclusief btw. De verlaging is van onbepaalde duur en geldt totdat de minister die opheft of wijzigt."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-80513826d57eb928397caffd","versionId":"1413719","versionStart":"2020-12-15","quote":"Voor ontvankelijke premieaanvragen die ingediend zijn vóór de beslissing tot verlaging of wijziging, wordt het bedrag van de maximale aanvaarde kostenraming toegepast dat gold voor de verlaging of wijziging."}],"actor":{"text":"The authority that calculates the heritage premium. The articles use the passive and name no calculating body.","evidenceIds":["e1","e2"]},"action":{"text":"Calculates the premium on the accepted cost estimate, of which at most EUR 250,000, excluding VAT, is taken into account.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The premium is requested under the standard procedure.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"After informing the Flemish Government, the minister can lower the maximum, but not below EUR 50,000 excluding VAT. The lowering applies for an indefinite time, until the minister lifts or changes it.","evidenceIds":["e3"]},{"text":"An admissible application filed before the decision to lower or change the maximum keeps the maximum that applied before that decision.","evidenceIds":["e4"]}],"quantities":[{"text":"Maximum of the accepted cost estimate taken into account: EUR 250,000, excluding VAT.","evidenceIds":["e1","e2"]},{"text":"Lowest maximum that the minister can set: EUR 50,000, excluding VAT.","evidenceIds":["e3"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 11.2.5, version 1413718 (publisher start 2020-12-15, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","Read in the archived Codex Vlaanderen consolidation: Article 11.2.7, version 1413719 (publisher start 2020-12-15, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","The EUR 250,000 is a maximum for the calculation base, not the amount of the premium. The premium percentages are in subsection 5 (Articles 11.2.9 and following).","Whether the minister has taken a decision to lower the maximum is UNKNOWN: no such decision is archived here. The maximum in force on a given date must be checked before use.","Negative scenario: the maximum does not apply to a heritage premium via call.","LR5 improvement 2026-12-23: split from lk-89c13456-a739-4959-83cc-033e6f04e107 (review claude-20261223-rv2a, package lp-2d95b02d727979f345a396ac).","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-89c13456-a739-4959-83cc-033e6f04e107","evidenceIds":["e1","e2"],"note":"Standard-procedure part of the compound record; e1 repeats its e1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-12-15","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.2.5, Art. 11.2.7, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f65f09fb-0177-49d6-b418-070033534d64

- inputSha256: `7dd8c2c577ba05ada9362b73daf4b01618ac6689f1223ed9577dbb8b99318fa5`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-c908f6d3e7f38c1ddeda3a96 (context), flemish-heritage-government-decree-2014/p-ca68509b93467a8c320c3854 (cited), flemish-heritage-government-decree-2014/p-5688819d0cb2218d1ff3f899 (context), flemish-heritage-government-decree-2014/p-e0e66d658ac1d467a329734f (context), flemish-heritage-government-decree-2014/p-41a1f0bd522afebc50b1dc80 (cited), flemish-heritage-government-decree-2014/p-9eab03632a41c60c0d8d7f41 (context), flemish-heritage-government-decree-2014/p-f13496e837d563cc313653c0 (context), flemish-heritage-government-decree-2014/p-897e00855ef8e063928ba92d (cited), flemish-heritage-government-decree-2014/p-88dd710a28962393d0a5e720 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f65f09fb-0177-49d6-b418-070033534d64","kind":"obligation","title":"Flemish heritage government decree art. 11.5.2, 2° (version from 15 December 2020): where a heritage premium above 50% via call, a research premium or a multi-year agreement premium is requested, the assignments listed there are awarded at least on a concept note, the approach to sustainability, the services offered for which fee and, where applicable, the view on site follow-up","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-ca68509b93467a8c320c3854","versionId":"1413771","versionStart":"2020-12-15","quote":"Als een erfgoedpremie van meer dan 50 % volgens de procedure via oproep of een onderzoekspremie of een premie op basis van een meerjarenpremieovereenkomst aangevraagd wordt, gelden de volgende bepalingen:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-ca68509b93467a8c320c3854","versionId":"1413771","versionStart":"2020-12-15","quote":"2° de ontwerpopdracht houdende de opmaak van beheersplannen, de voorafgaande onderzoeken, en de werken of diensten aan beschermde goederen en erfgoedlandschappen wordt minstens gegund op basis van de volgende gunningscriteria:"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-ca68509b93467a8c320c3854","versionId":"1413771","versionStart":"2020-12-15","quote":"a) een conceptnota, met omschrijving van de aanpak en de methodologie van de opdracht;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-ca68509b93467a8c320c3854","versionId":"1413771","versionStart":"2020-12-15","quote":"b) de aanpak inzake duurzaamheid;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-ca68509b93467a8c320c3854","versionId":"1413771","versionStart":"2020-12-15","quote":"c) de vermelding van welke diensten voor welk ereloon geleverd zullen worden;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-ca68509b93467a8c320c3854","versionId":"1413771","versionStart":"2020-12-15","quote":"d) als dat van toepassing is: de visie op de werfopvolging."},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-41a1f0bd522afebc50b1dc80","versionId":"1497978","versionStart":"2025-01-01","quote":"22° premienemer: elkeen die opdrachtgever is van de werken of diensten, voorafgaande onderzoeken of de opmaak van het beheersplan en die de kosten ervan draagt;"},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-897e00855ef8e063928ba92d","versionId":"1413746","versionStart":"2020-12-15","quote":"2° het toewijzingsbesluit, dat rekening houdt met de maatregelen ter bevordering van de kwaliteit, vermeld in afdeling 5;"}],"actor":{"text":"The premium beneficiary (premienemer) as client that awards the assignment; the article is written in the passive and does not name the person.","evidenceIds":["e2","e7"]},"action":{"text":"Awards the assignment at least on these award criteria: (a) a concept note describing the approach and methodology, (b) the approach to sustainability, (c) the statement of which services will be delivered for which fee, and (d) where applicable the view on site follow-up.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"One of these is requested: a heritage premium of more than 50% under the procedure via call, a research premium, or a premium under a multi-year premium agreement.","evidenceIds":["e1"]},{"text":"The assignment is one that the text lists: 'de ontwerpopdracht houdende de opmaak van beheersplannen, de voorafgaande onderzoeken, en de werken of diensten' on protected property and heritage landscapes. Whether this covers only design assignments or also contracts for execution is ambiguous (see the limitations).","evidenceIds":["e2"]}],"timing":[{"text":"At the award. For a premium via call, the award decision in the award file sent to the agency after the premium is granted takes account of these quality measures (art. 11.2.34, 2°).","evidenceIds":["e2","e8"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 11.5.2 is quoted in Codex version 1413771 (from 15 December 2020), without an end date; no future version is archived. Earlier versions are not archived. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","The 'more than 50%' is read as qualifying only the premium via call; the sentence can also be read as extending it to the other two premiums.","The scope is ambiguous: 'de ontwerpopdracht houdende …' may cover only design assignments (for management plans, preliminary studies and works), or also the award of the studies and works themselves. The singular verb 'wordt' and the word 'ereloon' (fee) point to design assignments. Whether a contract for the execution of works must be awarded on these criteria is therefore unknown and must not be assumed.","A company that offers design, or design and execution together, is concerned most directly. The criteria are a minimum; the article gives no weights.","Whether and how these criteria fit public procurement law, where the client is a contracting authority, was not examined. The consequence for the premium of awarding without them is not stated in this article.","The appointment elements of point 1° are held in lk-c3e51d94-194a-48f1-b16d-132f49b986d9.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e7"],"note":"Start of the archived Codex Vlaanderen version of Art. 2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f7b3fb8d-a5e1-41f7-9c30-e69637adbc8c

- inputSha256: `3a931208386bafbfac8cbecfe318f8e57e2dbb24bfb8d929ca9d77a30d5271bd`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-96be122a3f1783eeaaccada9 (context), flemish-heritage-government-decree-2014/p-16a66fbf8fb65b92670da869 (cited), flemish-heritage-government-decree-2014/p-6b22a87927cd505a937a3d86 (context), flemish-heritage-government-decree-2014/p-e0e66d658ac1d467a329734f (context), flemish-heritage-government-decree-2014/p-41a1f0bd522afebc50b1dc80 (cited), flemish-heritage-government-decree-2014/p-9eab03632a41c60c0d8d7f41 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f7b3fb8d-a5e1-41f7-9c30-e69637adbc8c","kind":"obligation","title":"Heritage research premium for a prior investigation: the beneficiary announces the start at least fifteen days in advance","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-16a66fbf8fb65b92670da869","versionId":"1413756","versionStart":"2020-12-15","quote":"In geval van een voorafgaand onderzoek brengt de premienemer het agentschap minstens vijftien dagen voor de aanvang ervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de start en van de vastgelegde uitvoeringstermijn ervan."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-41a1f0bd522afebc50b1dc80","versionId":"1497978","versionStart":"2025-01-01","quote":"27° voorafgaand onderzoek: elke vorm van voorbereidend onderzoek dat noodzakelijk is voor het kwaliteitsvolle beheer of de herwaardering van een beschermd goed of een erfgoedlandschap en waarvan verondersteld mag worden dat het buiten de gebruikelijke opdracht van een eventuele ontwerper valt"}],"actor":{"text":"Beneficiary of a research premium for a prior investigation","evidenceIds":["e1"]},"action":{"text":"Informs the heritage agency, in writing or through the designated digital platform, of the start of the prior investigation and of the period fixed for carrying it out.","evidenceIds":["e1"]},"conditions":[{"text":"The premium concerns a prior investigation: preparatory research that is necessary for the good management or the revaluation of a protected property or a heritage landscape and that can be assumed to fall outside the usual assignment of a designer.","evidenceIds":["e1","e2"]}],"timing":[{"text":"At least fifteen days before the investigation starts.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen text of the heritage government decree of 16 May 2014, article 11.3.10, fifth paragraph (version 1413756, publisher start 2020-12-15, no end date). The publisher dates are not a verified effective period.","The article states no consequence for a late or missing notice.","The decree of 11 December 2020 that produced the archived version, with its transitional articles, is not archived. Whether applications filed before 15 December 2020 follow older rules is UNKNOWN.","Negative scenario: this paragraph requires no notice for a research premium that does not concern a prior investigation.","LR5 improvement 2026-12-23: split from the compound record lk-754851ae-3e75-4af0-87c4-5c0cae936f48, which the Opus review claude-20261223-rv2c found to join separately amendable rules. This record states only the notice duty of the beneficiary before a prior investigation (article 11.3.10, fifth paragraph). Quotations were checked against the archived text. The original keeps its text and history.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-754851ae-3e75-4af0-87c4-5c0cae936f48","evidenceIds":["e1"],"note":"One-rule successor: the notice duty of the beneficiary before a prior investigation (article 11.3.10, fifth paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e

- inputSha256: `e5983b53dd2d84089f672ec0369a40b02b5519109296a9168fb16c6fe5c6c4ee`
- dependencyDigests: `{"lk-381c19f8-e092-4d90-8f78-8058529949c4": "041c49ae0ad0d487c2f7ffccf66b2a04dc397e1a8d49ea1b98a69f7eb4a14a94", "lk-a8c97d0c-df30-4dcf-bb6f-52bbaef1fe88": "7148de6aa828d6dde480e41ade7988b3ca200d83ed54fe798546744642708db3"}`
- passages: flemish-heritage-government-decree-2014/p-3265583087cc27982e4b2f8c (context), flemish-heritage-government-decree-2014/p-95941c6eabb820cc45d941a7 (cited), flemish-heritage-government-decree-2014/p-9ddc6951825e94bc7e019cdb (context), flemish-heritage-decree-2013/p-7e283504d6da9fccb48f70a7 (context), flemish-heritage-decree-2013/p-c8a4a3d264a87226098f1907 (cited), flemish-heritage-decree-2013/p-17d70a887ea9bba5ba202708 (context), flemish-heritage-government-decree-2014/p-25031aee02581756effd238e (context), flemish-heritage-government-decree-2014/p-49750c41df18e486690dea3e (cited), flemish-heritage-government-decree-2014/p-7286bd402b1b79438f205a89 (context), flemish-heritage-decree-2013/p-42aa173faa968871440d7e45 (context), flemish-heritage-decree-2013/p-22bf7b174dcee510fb97a0a9 (cited), flemish-heritage-decree-2013/p-1b566d6c40db3b1ec5fca8f6 (context), flemish-heritage-government-decree-2014/p-365b2b3df60c98bd525e365a (context), flemish-heritage-government-decree-2014/p-35603d55157c07652413cd83 (cited), flemish-heritage-government-decree-2014/p-bbfab584d3e0c34ec645c751 (context), flemish-heritage-government-decree-2014/p-1630428b25bdd5e30024f680 (context), flemish-heritage-government-decree-2014/p-fd3df827c718ed3bbcfbb248 (cited), flemish-heritage-government-decree-2014/p-80c3fbcd1070b220773e85f6 (context), flemish-heritage-decree-2013/p-dd1e8ee285a00447388ea706 (context), flemish-heritage-decree-2013/p-19d077540184f88d01393560 (cited), flemish-heritage-decree-2013/p-58ea3c205f885b4950db4dc7 (context), flemish-heritage-government-decree-2014/p-a00944a7b917bb42dc35ae62 (context), flemish-heritage-government-decree-2014/p-108654efafecca40f6170072 (cited), flemish-heritage-government-decree-2014/p-7b4cc0b156fd1fcdc9231c0c (context), flemish-heritage-government-decree-2014/p-e0e66d658ac1d467a329734f (context), flemish-heritage-government-decree-2014/p-41a1f0bd522afebc50b1dc80 (cited), flemish-heritage-government-decree-2014/p-9eab03632a41c60c0d8d7f41 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e","kind":"prohibition","title":"Standalone heritage authorization for listed structural works on protected monuments","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-95941c6eabb820cc45d941a7","versionId":"1455973","versionStart":"2023-01-01","quote":"De volgende handelingen aan of in beschermde monumenten kunnen niet worden aangevat zonder toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-95941c6eabb820cc45d941a7","versionId":"1455973","versionStart":"2023-01-01","quote":"1° het plaatsen, slopen, verbouwen of heropbouwen van een constructie;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-95941c6eabb820cc45d941a7","versionId":"1455973","versionStart":"2023-01-01","quote":"2° het verwijderen, vervangen, wijzigen of verstevigen van constructieve elementen;"},{"id":"e4","sourceId":"flemish-heritage-decree-2013","passageId":"p-c8a4a3d264a87226098f1907","versionId":"1546587","versionStart":"2026-07-23","quote":"Handelingen aan of in beschermde goederen die door de Vlaamse Regering opgelijst zijn of die zijn opgenomen in het beschermingsbesluit waarvoor geen omgevingsvergunning of geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, kunnen niet worden aangevat:"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-49750c41df18e486690dea3e","versionId":"1303348","versionStart":"2017-01-01","quote":"Er is geen toelating vereist voor de uitvoering van handelingen aan of in beschermde goederen, als die handelingen uitdrukkelijk van toelating zijn vrijgesteld in een daarvoor opgestelde lijst die bij een overeenkomstig artikel 8.1.1 van het Onroerenderfgoeddecreet van 12 juli 2013 goedgekeurd beheersplan hoort."},{"id":"e6","sourceId":"flemish-heritage-decree-2013","passageId":"p-22bf7b174dcee510fb97a0a9","versionId":"1349502","versionStart":"2018-09-06","quote":"De sloop van een beschermd monument is verboden."},{"id":"e7","sourceId":"flemish-heritage-decree-2013","passageId":"p-22bf7b174dcee510fb97a0a9","versionId":"1349502","versionStart":"2018-09-06","quote":"De Vlaamse Regering kan een toelating verlenen voor de gedeeltelijke sloop van een beschermd monument en voor de gehele of gedeeltelijke sloop of voor het optrekken, plaatsen of herbouwen van een gebouw of constructie in een beschermd stads- en dorpsgezicht als dat de erfgoedwaarde ervan niet wezenlijk aantast."},{"id":"e8","sourceId":"flemish-heritage-decree-2013","passageId":"p-22bf7b174dcee510fb97a0a9","versionId":"1349502","versionStart":"2018-09-06","quote":"De Vlaamse Regering kan bij een wijziging van het besluit tot definitieve bescherming wegens een verplaatsing als vermeld in artikel 6.2.1, 2°, na de vaststelling van het besluit tot voorlopige wijziging een toelating verlenen voor de gehele sloop van een beschermd goed."},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-35603d55157c07652413cd83","versionId":"1255258","versionStart":"2015-01-01","quote":"In de voorlopige en definitieve beschermingsbesluiten voor monumenten, cultuurhistorische landschappen, archeologische sites en stads- en dorpsgezichten, wordt bij de gegevens zoals bepaald in artikel 6.1.4, § 2, 8° en 9° en art. 6.1.14, 8° en 9°, van het Onroerenderfgoeddecreet van 12 juli 2013, een lijst met toelatingsplichtige handelingen opgenomen. Onderafdeling 2 tot en met 7 van dit hoofdstuk zijn niet van toepassing op deze beschermde goederen."},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"Er is geen toelating vereist voor het onmiddellijk nemen van passende consolidatie- en beveiligingsmaatregelen in geval van nood."},{"id":"e11","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"Er is geen toelating vereist voor de handelingen die zijn opgelegd in een waarschuwing als vermeld in artikel 10, §2, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, als voldaan is aan al de volgende voorwaarden:"},{"id":"e12","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"1° de waarschuwing wordt gegeven door een toezichthouder van het agentschap, door een inspecteur Onroerend Erfgoed of door een toezichthouder van een erkende onroerenderfgoedgemeente, voor het grondgebied van die gemeente;"},{"id":"e13","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"2° de handelingen worden uitgevoerd volgens de voorwaarden en termijnen die zijn bepaald in de waarschuwing;"},{"id":"e14","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"3° de waarschuwing is nog niet ingetrokken en het voorwerp ervan is niet strijdig met publieke herstelmaatregelen als vermeld in artikel 2, 23°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, of beveiligingsmaatregelen als vermeld in artikel 2, 10°, van het voormelde decreet."},{"id":"e15","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"Er is geen toelating vereist voor de handelingen die zijn opgelegd in een aanmaning als vermeld in artikel 49 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, als voldaan is aan al de volgende voorwaarden:"},{"id":"e16","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"1° de aanmaning wordt gegeven door een inspecteur Onroerend Erfgoed of een andere bevoegde herstelinstantie;"},{"id":"e17","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"2° de handelingen worden uitgevoerd volgens de voorwaarden en termijnen die zijn bepaald in de aanmaning;"},{"id":"e18","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"3° de aanmaning is nog niet ingetrokken en het voorwerp ervan is niet strijdig met publieke herstelmaatregelen als vermeld in artikel 2, 23°, van het voormelde decreet, of beveiligingsmaatregelen als vermeld in artikel 2, 10°, van het voormelde decreet."},{"id":"e19","sourceId":"flemish-heritage-decree-2013","passageId":"p-19d077540184f88d01393560","versionId":"1507133","versionStart":"2026-04-01","quote":"In aanvulling van artikel 71, §2, derde lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 is de uitvoering van publieke herstel- en beveiligings-maatregelen vrijgesteld van de vergunningen, toelatingen of machtigingen die zijn ingesteld door dit decreet of de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009."},{"id":"e20","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-108654efafecca40f6170072","versionId":"1255254","versionStart":"2015-01-01","quote":"Er is geen toelating vereist voor de uitvoering van regulier onderhoud van beschermde goederen."},{"id":"e21","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-41a1f0bd522afebc50b1dc80","versionId":"1497978","versionStart":"2025-01-01","quote":"24° regulier onderhoud: de preventieve en periodieke onderhoudswerken, gericht op het duurzaam in goede staat houden van een goed, die geen vervanging of wijziging van materiaal en uitvoeringstechniek impliceren en die geen negatieve impact op de erfgoedwaarde en geen impact op de bodem hebben;"}],"actor":{"text":"Person carrying out works on a protected monument","evidenceIds":["e1","e2","e3"]},"action":{"text":"Do not start the listed construction and structural works without authorization from the agency or the competent recognized heritage municipality, subject to the conditions and exemptions below. For demolition this authorization does not replace or override the stricter regime of Article 6.4.7 of the Heritage Decree.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"The intervention concerns a protected monument and falls within Article 6.2.4, first paragraph, point 1 (placing, demolishing, altering or rebuilding a construction) or point 2 (removing, replacing, changing or reinforcing structural elements). Demolition is listed in point 1; Article 6.4.7 adds stricter conditions to it.","evidenceIds":["e1","e2","e3","e6"]},{"text":"The protection decision for the monument does not contain its own list of acts that need authorization under Article 6.2.1 of the Government decree. If it does, subdivisions 2 to 7, which include Article 6.2.4, do not apply, and the list in that decision determines which acts need authorization (Heritage Decree Article 6.4.4, § 1).","evidenceIds":["e9","e4"]},{"text":"No environmental permit or separate permit, authorization, consent, exemption or derogation under the cited forest or nature-conservation legislation is required for the intervention.","evidenceIds":["e4"]}],"exceptions":[{"text":"No standalone heritage authorization is required where the specific intervention is expressly exempted in the list attached to an approved Article 8.1.1 management plan.","evidenceIds":["e5"]},{"text":"Regular maintenance (regulier onderhoud) of protected property needs no authorization (Government decree Article 6.1.4). It is limited to preventive and periodic works without replacement or change of material and execution technique, without negative impact on the heritage value and without impact on the soil.","evidenceIds":["e20","e21"]},{"text":"Emergency: no authorisation is required for immediately taking suitable consolidation and safety measures (Government decree Article 6.1.3, first paragraph).","evidenceIds":["e10"]},{"text":"Acts imposed in a warning (waarschuwing) under Article 10, § 2, of the Flemish Enforcement Framework Decree of 14 July 2023 need no authorisation if all conditions are met: an agency supervisor, a heritage inspector or, for its territory, a supervisor of a recognised heritage municipality gave it; the acts follow its conditions and periods; it is not withdrawn; and its object does not conflict with public restoration or safety measures.","evidenceIds":["e11","e12","e13","e14"]},{"text":"Acts imposed in a formal notice (aanmaning) under Article 49 of that Framework Decree need no authorisation if all conditions are met: a heritage inspector or another competent restoration authority gave it; the acts follow its conditions and periods; it is not withdrawn; and its object does not conflict with public restoration or safety measures.","evidenceIds":["e15","e16","e17","e18"]},{"text":"The execution of public restoration and safety measures is exempt from the authorisations created by the Immovable Heritage Decree (Article 11.1.1, § 1, second paragraph).","evidenceIds":["e19"]},{"text":"The separate Article 6.4.7 demolition regime remains applicable: partial demolition may be authorized if heritage value is not substantially impaired; whole demolition of protected property may be authorized in the specified definitive-protection modification for relocation after the preliminary modification decision. The statutory text identifies the Flemish Government; an ordinary authorization or management-plan exemption alone cannot displace this regime. Verify applicable delegation and permit procedure.","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"Obtain the applicable authorization before commencing the intervention.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived Article 6.2.4. (Codex version 1455973; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","If another permit is required, apply the integrated heritage advice procedure under Heritage Decree Article 6.4.4 paragraphs 2–3 and Heritage Government Decree Article 6.3.1; the absence of a standalone authorization requirement does not remove heritage controls. This record covers only points 1 and 2, not the rest of Article 6.2.4.","For the specific demolition prohibition and statutory exceptions see existing proposition lk-a8c97d0c-df30-4dcf-bb6f-52bbaef1fe88. The identity of any delegated decision-maker must be checked before use.","Place of Article 6.2.4 in the subdivisions: the table of contents (Inhoudstafel) in the archived Codex file puts Article 6.2.1 and 6.2.2 in subdivision 1, Article 6.2.3 in subdivision 2, Article 6.2.4 in subdivision 3 and Articles 6.2.5 to 6.2.8 in subdivisions 4 to 7 of Chapter 6, section 2. Article 6.2.1 says \"of this chapter\"; section 2 is the only section of Chapter 6 with subdivisions numbered up to 7. The table of contents is not an indexed passage and is therefore not quoted as evidence.","Older protection decisions keep their legal force (Heritage Decree Article 12.3.2). That Article 6.2.4 applies to a monument whose decision has no list of its own follows from Article 6.2.1 by inference. Whether a list in a decision from before 1 January 2015 counts as a list under Article 6.2.1 is UNKNOWN. Read the protection decision first.","After emergency measures the rights holder or user must notify the damage and the measures without delay (Government decree Article 6.4.1); that duty is outside this record. Whether the general exemptions of Articles 6.1.3 and 6.1.4 also set aside the demolition regime of Article 6.4.7 is not settled by the text.","LR5 improvement 2026-12-23: condition on the protection decision with its own list (Article 6.2.1) and the exemptions of Articles 6.1.3 and 6.1.4 of the Government decree and Article 11.1.1 of the decree added, demolition no longer excluded from point 1, and links to the demolition and regular maintenance records added, after review claude-20261223-rv2d, package lp-28bb47730e0eca583acd6d39."],"relationships":[{"type":"DEPENDS_ON","target":"lk-a8c97d0c-df30-4dcf-bb6f-52bbaef1fe88","evidenceIds":["e6"],"note":"Demolition of a protected monument is prohibited save the authorisation routes of Article 6.4.7 stated in that record."},{"type":"DEPENDS_ON","target":"lk-381c19f8-e092-4d90-8f78-8058529949c4","evidenceIds":["e20"],"note":"That record states the scope of the regular maintenance exemption of Article 6.1.4."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-23","evidenceIds":["e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 6.4.4, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-heritage-government-decree-2014 p-4bfb23d3c2d746b86d67265e (context by lk-c7a8b27b-5dcd-42e5-b10d-285c86ed75db)

```text
§12. Toezichthouders, met inbegrip van de toezichthouders vermeld in artikel 107, eerste lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, volgen bijscholing voor de onderwerpen, vermeld in paragraaf 2, eerste lid, 1° tot en met 6°, als ze daarvoor worden opgeroepen door het Agentschap Justitie en Handhaving of het agentschap.
Deze paragraaf is niet van toepassing op de personeelsleden van het operationele kader van de politiediensten, vermeld in artikel 2 van de wet op het politieambt van 5 augustus 1992.
```

### flemish-heritage-government-decree-2014 p-0ac0c9d5859e2ebfe4c8210b (cited by lk-c7a8b27b-5dcd-42e5-b10d-285c86ed75db, lk-e8bc4ec6-e06b-4e0c-a1fa-e077b9c3eb52)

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

### flemish-heritage-government-decree-2014 p-3528b61912dac75c02e06467 (cited by lk-c7a8b27b-5dcd-42e5-b10d-285c86ed75db, lk-e8bc4ec6-e06b-4e0c-a1fa-e077b9c3eb52)

```text
Binnen de perken van de kredieten die daarvoor ingeschreven zijn op de begroting van de Vlaamse Gemeenschap, kan de minister op eigen initiatief een werkingssubsidie toekennen aan een stichting of vereniging met rechtspersoonlijkheid waarvan de structurele werking onder meer tot doel heeft om bij te dragen aan het Vlaamse onroerenderfgoedbeleid.
De volgende rechtspersonen komen ongeacht hun rechtsvorm niet in aanmerking:
1° de Belgische staat, federale instellingen en andere deelstaten dan de Vlaamse overheid;
2° de Vlaamse overheid;
3° een provincie of een autonoom provinciebedrijf;
4° een gemeente;
5° de erkende Vlaamse Erfgoednetwerken die zijn erkend conform het decreet van 23 november 2023 over Vlaamse erfgoednetwerken;
6° de erkende onroerenderfgoedgemeenten, de erkende intergemeentelijke onroerenderfgoeddiensten en de erkende onroerenderfgoeddepots, die zijn erkend conform het Onroerenderfgoeddecreet van 12 juli 2013.
```

### flemish-heritage-government-decree-2014 p-d9c2c16004c48336cd251d0d (context by lk-c7a8b27b-5dcd-42e5-b10d-285c86ed75db)

```text
Na afloop van de werken of diensten bezorgt de premienemer het agentschap een gedocumenteerd overzicht van de uitgevoerde werken of diensten en vraagt hij schriftelijk of via het daarvoor voorziene digitale platform de uitbetaling van de premie. De premienemer voegt bij de aanvraag in voorkomend geval de nodige betalingsbewijzen die aantonen dat de werken of diensten die in aanmerking komen voor de premie, volledig betaald zijn.
Na controle van de ingediende stukken en van de uitgevoerde werken of diensten door het agentschap wordt de erfgoedpremie uitbetaald.
Als de aanvraag tot uitbetaling onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag tot uitbetaling is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als de uitgevoerde werken of diensten niet worden aanvaard, wordt gemeld waarom de uitbetaling wordt geweigerd. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-3641d4eee29f1692eb6fa4f5 (cited by lk-c7a8b27b-5dcd-42e5-b10d-285c86ed75db)

```text
De minister kan een erfgoedpremie via oproep toekennen. Projecten worden geselecteerd via een preselectieronde met een jury waarna de geselecteerden een premiedossier kunnen indienen.
Enkel onroerend erfgoed dat in zijn totaliteit beschermd is, komt hiervoor in aanmerking.
De erfgoedpremie via oproep wordt berekend op de aanvaardbare kostenraming met toepassing van de premiepercentages, vermeld in onderafdeling 5.
In afwijking van artikel 11.2.1, eerste lid, kunnen energiebesparende maatregelen, beveiligingswerkzaamheden en werken of diensten die opgelegd zijn door andere regelgeving of bijdragen aan de doelstelling, vermeld in de oproep ook in aanmerking komen voor een erfgoedpremie via oproep als dit bepaald is in de oproep en als voldaan is aan de voorwaarden daarin.
```

### flemish-heritage-government-decree-2014 p-f31a7d404c83790e195858ed (context by lk-c7a8b27b-5dcd-42e5-b10d-285c86ed75db, lk-e7be0308-f2fe-4804-9439-681f481e2220)

```text
Het saldo van de erfgoedpremie kan, nadat de premienemer daar schriftelijk of via het daarvoor voorziene digitale platform toe verzoekt, worden uitbetaald nadat hij het agentschap in het bezit heeft gesteld van:
1° een eindverslag dat, als dat van toepassing is, de volgende documenten bevat:
a) de werfverslagen;
b) het proces-verbaal van de oplevering, aangevuld met een evaluatief relaas van de wijze waarop de aannemers de werken of diensten hebben uitgevoerd;
c) de resultaten of verslagen van onderzoeken, analyses en controles, uitgevoerd tijdens en na de werken;
d) een vergelijkend fotografisch verslag;
e) een opgave van de ontwerper(s), de hoofdaannemer en de onderaannemers met vermelding van de uitgevoerde werken of diensten en contactgegevens;
f) de richtlijnen voor verder beheer en onderhoud met het oog op de opgelegde toestandsrapporten;
g) de as-builtattesten, vermeld in artikel 4.2.9 van de Vlaamse Codex Ruimtelijke Ordening;
h) een beknopte toelichting bij de uitgevoerde werken of diensten en de verwerkte materialen die niet in het premiedossier opgenomen waren;
i) productfiches van de aangewende materialen die niet in het premiedossier vermeld waren;
2° een afrekening, die volgens post gerelateerd is aan de kostenraming;
3° betalingsbewijzen die aantonen dat de werken of diensten die in aanmerking komen voor de erfgoedpremie volledig betaald zijn.
4° als een aanvullende premie van 10%, als vermeld in artikel 11.2.12, § 1, werd toegekend, een uittreksel van een onderhoudslogboek dat betrekking heeft op de periode tussen de aanvraag en de toekenning van de premie.
In de oproep kan de minister de nadere regels voor de inhoud van de in te dienen documenten bepalen.
Na controle van de ingediende stukken en de uitgevoerde werken of diensten door het agentschap wordt de erfgoedpremie, in geval van akkoord, uitbetaald.
Als de aanvraag tot uitbetaling onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag tot uitbetaling is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als de uitgevoerde werken of diensten niet worden aanvaard, wordt gemeld waarom de uitbetaling wordt geweigerd. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-f4a8fd9f820797d657e666aa (context by lk-c7a8b27b-5dcd-42e5-b10d-285c86ed75db)

```text
Overeenkomstig de door de Vlaamse Regering vastgelegde oproepenkalender en thema's lanceert de minister oproepen als vermeld in artikel 11.2.27. De oproep wordt minstens bekendgemaakt op de website van het agentschap.
De oproep bevat de volgende elementen:
1° het thema, de doelstelling en de doelgroep van de oproep;
2° het totaalbudget en in voorkomend geval, afwijkende premiepercentages;
3° de verdeelwijze van het totaalbudget onder de geselecteerde projecten;
4° de volgende elementen van de aanvraag- en selectieprocedure:
a) de indieningstermijnen voor het preselectie- en premiedossier;
b) de maximale uitvoeringstermijn van het project;
c) het minimumbedrag van de aanvaardbare kostenraming en, in voorkomend geval, het maximumbedrag van de aanvaardbare kostenraming;
d) de deelnemingsvoorwaarden, eventueel aangevuld met bijkomende voorwaarden;
e) de beoordelingscriteria, eventueel aangevuld met bijkomende criteria;
f) de dossiersamenstelling van het preselectiedossier, het premiedossier en de uitbetalingsaanvraag;
g) de selectieprocedure, de samenstelling en de nadere regels over de werking en organisatie van de jury.
```

### flemish-heritage-government-decree-2014 p-1215e3a1308454601fa32964 (cited by lk-c7a8b27b-5dcd-42e5-b10d-285c86ed75db)

```text
De premienemer dient uiterlijk op de indieningsdatum bepaald in de oproep een preselectiedossier schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap.
Het preselectiedossier bevat minstens al de volgende elementen:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een conceptnota waaruit blijkt dat het aanvraagdossier voldoet aan de deelnemingsvoorwaarden en beoordelingscriteria in de oproep;
3° een globale kostenraming;
4° in voorkomend geval, de bijkomende documenten opgesomd in de dossiersamenstelling in de oproep.
Het agentschap gaat na of het preselectiedossier voldoet aan de deelnemingsvoorwaarden. Als niet is voldaan aan de deelnemingsvoorwaarden brengt het agentschap de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
De preselectiedossiers die voldoen aan de deelnemingsvoorwaarden worden conform artikel 11.2.27/4 voor advies voorgelegd aan een jury.
De minister beslist op basis van het juryadvies welke projecten geselecteerd zijn om een premiedossier overeenkomstig artikel 11.2.28 in te dienen. De beslissing vermeldt de eventuele aanbevelingen of opmerkingen per project. Het agentschap brengt, na mededeling door de minister aan de Vlaamse Regering, de aanvragers schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-100a217b849bf0c86c184a95 (context by lk-c80a9f6e-c292-4ed7-a8f1-ff0d5b214e1c)

```text
Een erkende onroerenderfgoedgemeente kan een gemotiveerde aanvraag indienen om de samenwerkingsovereenkomst vervroegd te beëindigen. De aanvraag wordt schriftelijk ingediend bij het agentschap.
De minister neemt een beslissing over de aanvraag binnen een termijn van zestig dagen, die ingaat op de dag nadat de aanvraag is ingediend. Als de samenwerkingsovereenkomst vervroegd beëindigd wordt, loopt ze af op 31 december van het lopende jaar.
```

### flemish-heritage-government-decree-2014 p-dc23f07574d91d4100cc3a14 (cited by lk-c80a9f6e-c292-4ed7-a8f1-ff0d5b214e1c)

```text
Vanaf 1 januari 2023 wordt de subsidie vermeld in artikel 10.1.24, eerste lid jaarlijks geïndexeerd aan de hand van het cijfer van de gezondheidsindex van de maand december van het jaar vóór de vastlegging van de subsidie met als basisindexcijfer het cijfer van de gezondheidsindex van december 2022.
Vanaf 1 januari 2025 wordt de subsidie vermeld in artikel 10.1.38, eerste lid jaarlijks geïndexeerd aan de hand van het cijfer van de gezondheidsindex van de maand december van het jaar vóór de vastlegging van de subsidie met als basisindexcijfer het cijfer van de gezondheidsindex van december 2024.
Vanaf 1 januari 2028 wordt de subsidie vermeld in artikel 10.1.10 jaarlijks geïndexeerd aan de hand van het cijfer van de gezondheidsindex van de maand december van het jaar vóór de vastlegging van de subsidie met als basisindexcijfer het cijfer van de gezondheidsindex van december 2027.
```

### flemish-heritage-government-decree-2014 p-23f7b6b1cba91cf89d82053b (context by lk-c80a9f6e-c292-4ed7-a8f1-ff0d5b214e1c)

```text
Er worden geen premies toegekend voor:
1° werken of diensten aan of in een onroerend goed waarvan de Belgische staat, federale instellingen, andere deelstaten dan de deelstaten, vermeld in punt 2°, andere staten of hun deelgebieden zakelijkrechthouder zijn;
2° werken of diensten aan of in een onroerend goed, eigendom van de Vlaamse overheid;
3° werken of diensten aan of in een onroerend goed, eigendom van een provincie of een autonoom provinciebedrijf.
In afwijking van het eerste lid kunnen wel premies worden toegekend voor werken of diensten aan of in:
1° kathedralen, bisschoppelijke of aartsbisschoppelijke paleizen en seminaries;
2° onderwijsgebouwen;
3° onroerende goederen, in erfpacht gegeven aan de nv Participatiemaatschappij Vlaanderen of in eigendom van de nv Participatiemaatschappij Vlaanderen op voorwaarde dat de geraamde kosten van de beheerswerkzaamheden die voor de toekenning van een premie in aanmerking komen, niet meer bedragen dan een derde van de totale investeringskosten;
4° onroerende goederen, in erfpacht gegeven aan Herita vzw;
5° onroerende goederen, in erfpacht gegeven aan gemeenten;
6° onroerende goederen in het domein Bokrijk;
7° onroerende goederen of erfgoedlandschappen, die uitgevoerd worden door of in opdracht van verenigingen die het herstel en het beheer van een beschermd goed of erfgoedlandschap tot doel hebben, als het beheer over de onroerende goederen in kwestie voor een periode van minstens vijf jaar schriftelijk eraan is toegewezen.
```

### flemish-heritage-government-decree-2014 p-5c5171548188f49d7b1cf2f9 (context by lk-c8256029-bab7-4d1c-959c-d17ef2f3e2ac)

```text
De erkende onroerenderfgoedgemeente bezorgt de archeologienota's en nota's waar ze akte van neemt aan het agentschap en in voorkomend geval aan de erkende intergemeentelijke onroerenderfgoeddienst waar ze deel van uitmaakt.
Het agentschap bezorgt de archeologienota's en nota's waar het akte van neemt in voorkomend geval aan de erkende intergemeentelijke onroerenderfgoeddienst.
Als de archeologienota of de nota betrekking heeft op percelen die op het grondgebied van verschillende gemeenten liggen, bezorgt het agentschap de archeologienota of nota waarvan akte is genomen aan de erkende onroerenderfgoedgemeente.
Het agentschap stelt de resultaten van het archeologisch vooronderzoek publiek beschikbaar op zijn website.
```

### flemish-heritage-government-decree-2014 p-6a9b4efaee3e326644b3af5f (cited by lk-c8256029-bab7-4d1c-959c-d17ef2f3e2ac)

```text
De erkende archeoloog publiceert het eindverslag, vermeld in artikel 5.4.21 van het Onroerenderfgoeddecreet van 12 juli 2013, binnen een termijn van 180 dagen, die ingaat op de dag na de bezorging van het eindverslag aan het agentschap. Het eindverslag dat de erkende archeoloog publiceert, is identiek aan het eindverslag dat hij aan het agentschap heeft bezorgd, met uitzondering van de privacy- en bedrijfsgevoelige informatie.
```

### flemish-heritage-government-decree-2014 p-ede71d81db053b0529393fd1 (context by lk-c8256029-bab7-4d1c-959c-d17ef2f3e2ac)

```text
De erkende archeoloog bezorgt de aanvraag tot toelating om een archeologisch vooronderzoek met ingreep in de bodem of een archeologische opgraving met het oog op wetenschappelijke vraagstellingen uit te voeren via het digitale platform dat het agentschap daarvoor beschikbaar stelt.
```

### flemish-heritage-government-decree-2014 p-8b83b95e7963ac2c938c4ffa (context by lk-cd0315b0-0db0-48e4-8cac-220c44013513)

```text
Het agentschap beoordeelt de ontvankelijke subsidieaanvraag van de erkende onroerenderfgoedgemeente en brengt daarover advies uit aan de minister.
```

### flemish-heritage-government-decree-2014 p-e48568e1fc3795054c9f1cbb (cited by lk-cd0315b0-0db0-48e4-8cac-220c44013513)

```text
Uiterlijk op 30 april van het jaar waarin de ontvankelijke subsidieaanvraag is ingediend, beslist de minister over de toekenning van de subsidie.
Het agentschap brengt de erkende onroerenderfgoedgemeente schriftelijk op de hoogte van de beslissing, vermeld in het eerste lid.
```

### flemish-heritage-government-decree-2014 p-d8de9272c119e2af27b3cfbc (context by lk-cd0315b0-0db0-48e4-8cac-220c44013513)

```text
Uiterlijk op 1 november van het jaar waarin de subsidieaanvraag is goedgekeurd, ondertekenen het agentschap en de erkende onroerenderfgoedgemeente waaraan de subsidie is toegekend een samenwerkingsovereenkomst.
De samenwerkingsovereenkomst bevat minstens de volgende elementen:
1° het bedrag van de jaarlijkse subsidie;
2° de looptijd;
3° de rapporteringsverplichtingen met het oog op het jaarlijkse toezicht, vermeld in artikel 10.1.40;
4° de rapporteringsverplichtingen met het oog op de jaarlijkse evaluatie, vermeld in artikel 10.1.41;
5° een afsprakennota met de te bereiken doelstellingen.
```

### flemish-heritage-government-decree-2014 p-05a3d3bf92be270be885e6b8 (context by lk-d1543d87-ced5-4a05-ae7e-bf4b22288e39)

```text
Uiterlijk op 30 april van het jaar waarin de ontvankelijke subsidieaanvraag is ingediend, beslist de minister over de toekenning en het bedrag van de subsidie.
Het agentschap brengt het erkende onroerenderfgoeddepot schriftelijk op de hoogte van de beslissing, vermeld in het eerste lid.
```

### flemish-heritage-government-decree-2014 p-88d1ea528aeab3aa6e4a394b (cited by lk-d1543d87-ced5-4a05-ae7e-bf4b22288e39)

```text
Uiterlijk op 1 november van het jaar waarin de subsidieaanvraag is goedgekeurd, ondertekenen het agentschap en het erkende onroerenderfgoeddepot waaraan de subsidie is toegekend een samenwerkingsovereenkomst.
De samenwerkingsovereenkomst bevat minstens de volgende elementen:
1° het bedrag van de jaarlijkse subsidie;
2° de looptijd;
3° de rapporteringsverplichtingen met het oog op het jaarlijkse toezicht, vermeld in artikel 10.1.26;
4° de rapporteringsverplichtingen met het oog op de driejaarlijkse evaluatie, vermeld in artikel 10.1.27;
5° een afsprakennota met de te bereiken doelstellingen.
```

### flemish-heritage-government-decree-2014 p-09a3ae04210ae970cfde3361 (context by lk-d1543d87-ced5-4a05-ae7e-bf4b22288e39)

```text
De subsidie bevat personeelsmiddelen voor eigen personeel.
De jaarlijkse basissubsidie bedraagt minstens 85.000 euro en wordt vermeerderd met een bedrag dat is gekoppeld aan de volgende criteria, met als referentiedatum 1 januari van het jaar waarin de ontvankelijke subsidieaanvraag is goedgekeurd:
1° het aantal inwoners, ingeschreven in het bevolkingsregister van de gemeenten die deel uitmaken van het gebied waar het onroerenderfgoeddepot zijn receptieve diensten verleent;
2° de oppervlakte van het gebied waar het onroerenderfgoeddepot zijn receptieve diensten verleent;
3° de grootte van de collectie.
De minister stelt de eenheidsprijzen per criterium vast.
```

### flemish-heritage-government-decree-2014 p-0fd1508f81da67b19dbf755f (context by lk-d36a9547-13c6-4e5e-8baa-94fea956173f)

```text
De aanvrager kan de subsidieaanvraag gelijktijdig indienen met de aanvraag tot erkenning als onroerenderfgoedgemeente, vermeld in artikel 3.2.2.
```

### flemish-heritage-government-decree-2014 p-8fb9997e0e0af8f4e4428df2 (cited by lk-d36a9547-13c6-4e5e-8baa-94fea956173f)

```text
De subsidieaanvraag bevat minstens een actueel onroerenderfgoedbeleidsplan.
Het agentschap stelt een modelformulier ter beschikking op zijn website om een subsidie aan te vragen.
```

### flemish-heritage-government-decree-2014 p-6e303573950ab09ff9096e27 (context by lk-d36a9547-13c6-4e5e-8baa-94fea956173f)

```text
De subsidieaanvraag is ontvankelijk als ze tijdig wordt ingediend en volledig is.
Als het agentschap vaststelt dat de aanvraag niet alle vereiste elementen, vermeld in artikel 10.1.33 eerste lid, bevat, brengt het de aanvrager binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van de subsidieaanvraag schriftelijk op de hoogte van de ontbrekende elementen.
Als de aanvrager het dossier niet aanvult binnen een termijn van veertien dagen, die ingaat op de dag na de kennisgeving van het verzoek tot aanvulling, wordt de subsidieaanvraag onontvankelijk verklaard. Het agentschap brengt de aanvrager schriftelijk op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-e06504cb59f2890049f8783a (context by lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b)

```text
§8. Het agentschap of de instellingen die de opleiding of de modules, vermeld in paragraaf 2 en 5, hebben verstrekt, verlenen een attest als bewijs dat de opleidingen of modules zijn gevolgd.
```

### flemish-heritage-government-decree-2014 p-46721395f8e96006163e0385 (cited by lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b)

```text
§9. De opleidingsvereisten, vermeld in paragraaf 2, 1° tot en met 5°, en paragraaf 5 en 6, worden van toepassing één jaar nadat één of meer instellingen erkend zijn conform paragraaf 3 en 5.
De opleidingsvereisten, vermeld in paragraaf 2 en 5, gelden niet voor de personeelsleden van het operationele kader van de politiediensten, vermeld in artikel 2 van de wet op het politieambt van 5 augustus 1992.
De opleidingsvereisten, vermeld in paragraaf 2, 5 en en 6, gelden niet voor de personen, vermeld in artikel 107, eerste en tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, en artikel 12.3.17 van het Onroerenderfgoeddecreet van 12 juli 2013, of voor de personen die vanaf 1 april 2026 zijn aangesteld voordat die opleidingsvereisten van toepassing werden. Die personen volgen niettemin de modules en opleidingen, vermeld in dit artikel, als ze daarvoor worden opgeroepen door het Agentschap Justitie en Handhaving of het agentschap.
```

### flemish-heritage-government-decree-2014 p-11cbe1d587dac6ab61569ad9 (context by lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b)

```text
§10. De Vlaamse minister, bevoegd voor justitie en handhaving, kan opleidingen die zijn georganiseerd vóór de opleidingsvereisten, vermeld in paragraaf 2, 1° tot en met 5°, en paragraaf 5, van toepassing waren, gelijkstellen met alle of bepaalde opleidingen of modules, vermeld in paragraaf 2, 1° tot en met 5°, en paragraaf 5.
De Vlaamse minister, bevoegd voor justitie en handhaving, kan een lijst bepalen met gelijkwaardige diploma’s en getuigschriften, waarvan de houders vrijgesteld zijn van alle of bepaalde opleidingen of modules, vermeld in paragraaf 2, 1° tot en met 5°, en paragraaf 5.
De minister kan in dezelfde zin als in het eerste en tweede lid beslissen, voor wat betreft de module, vermeld in paragraaf 2, 6°.
```

### flemish-enforcement-framework-decree-2023-codex p-0285498894715760d7c4c60d (context by lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b)

```text
Bestuurlijke handhavingsbeslissingen die genomen zijn met toepassing van Vlaamse regelgeving voor dit decreet erop van toepassing werd, behouden hun rechtskracht en rechtsgevolgen volgens de regels die golden op het ogenblik waarop ze zijn genomen.
De uitvoerbare beslissingen, vermeld in het eerste lid, die strekken tot het opleggen van bestuurlijke sancties, worden uitgevoerd door of onder toezicht van de beboetingsinstantie die voor de Vlaamse regelgeving in kwestie bevoegd is. De uitvoerbare beslissingen, vermeld in het eerste lid, die strekken tot het opleggen van bestuurlijke herstel- of beveiligingsmaatregelen, worden uitgevoerd door de herstelinstantie die voor de Vlaamse regelgeving in kwestie bevoegd is en die van hetzelfde bestuursniveau is als het orgaan dat de beslissingen heeft genomen.
```

### flemish-enforcement-framework-decree-2023-codex p-d516645df2e616d08448ed08 (cited by lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b)

```text
Gedurende een termijn van maximum 5 jaar na de van toepassingstelling van dit decreet, en behoudens andersluidende bepalingen in Vlaamse regelgeving, verkrijgen de personen die voor de van toepassingstelling van dit decreet op basis van Vlaamse regelgeving bevoegd waren om proces-verbaal of verslag van vaststelling met betrekking tot bepaalde misdrijven, inbreuken of normschendingen op te stellen, voor deze misdrijven, inbreuken of normschendingen van rechtswege de hoedanigheid van toezichthouder, zolang zij voldoen aan de voorwaarden van dit decreet om in die functie te worden aangesteld en voor de lopende duurtijd van hun aanstelling, tot aan de opheffing ervan.
Gedurende een termijn van maximum 5 jaar na de van toepassingstelling van dit decreet, en behoudens andersluidende bepalingen in Vlaamse regelgeving, blijven de personen die voor de van toepassingsstelling van dit decreet op basis van Vlaamse regelgeving waren aangesteld als officier van gerechtelijke politie of officier van gerechtelijke politie, hulpofficier van de procureur des Konings, met betrekking tot bepaalde misdrijven, inbreuken of normschendingen op te stellen, deze hoedanigheid behouden, zolang zij voldoen aan de voorwaarden van dit decreet om in die functie te worden aangesteld en voor de lopende duurtijd van hun aanstelling, tot aan de opheffing ervan.
Gedurende een termijn van maximum 5 jaar na de van toepassingstelling van dit decreet, en behoudens andersluidende bepalingen in Vlaamse regelgeving, verkrijgen de personen of instanties die voor de van toepassingstelling van dit decreet op basis van Vlaamse regelgeving bevoegd waren om bestuurlijke sancties op te leggen aan rechtsonderhorigen wegens hun betrokkenheid bij bepaalde misdrijven, inbreuken of normschendingen, voor deze misdrijven, inbreuken of normschendingen, van rechtswege de hoedanigheid van beboetingsinstantie, zolang zij voldoen aan de voorwaarden van dit decreet om in die functie te worden aangesteld en voor de lopende duurtijd van hun aanstelling, tot aan de opheffing ervan.
Gedurende een termijn van maximum 5 jaar na de van toepassingstelling van dit decreet, en behoudens andersluidende bepalingen in Vlaamse regelgeving, verkrijgen de personen of instanties die voor de van toepassingstelling van dit decreet op basis van Vlaamse regelgeving bevoegd waren om met betrekking tot bepaalde publieke schade publieke herstelmaatregelen op te leggen of te doen opleggen, voor die publieke schade van rechtswege de hoedanigheid van herstelinstantie, zolang zij voldoen aan de voorwaarden van dit decreet om in die functie te worden aangesteld en voor de lopende duurtijd van hun aanstelling, tot aan de opheffing ervan.
```

### flemish-enforcement-framework-decree-2023-codex p-8b0209c369ef7cfc46586513 (context by lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b)

```text
Het kaderdecreet van 22 maart 2019 betreffende de bestuurlijke handhaving wordt opgeheven.
In afwijking van het eerste lid blijft het kaderdecreet van 22 maart 2019 betreffende de bestuurlijke handhaving, met uitzondering van hoofdstuk 14 en 16 van het voormelde decreet, nog gedurende maximaal drie jaar vanaf de datum van de inwerkingtreding van dit decreet, van kracht voor de Vlaamse regelgeving die het kaderdecreet van 22 maart 2019 betreffende de bestuurlijke handhaving al van toepassing had verklaard.
Zodra de Vlaamse regelgeving, vermeld in het tweede lid, dit decreet van toepassing heeft gesteld, of de van toepassingstelling van het kaderdecreet van 22 maart 2019 betreffende de bestuurlijke handhaving ongedaan heeft gemaakt, is het tweede lid er niet langer op van toepassing.
```

### flemish-heritage-decree-2013 p-a68e16dfc10b6682e503019f (context by lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b)

```text
...
```

### flemish-heritage-decree-2013 p-8adbc43841ce8955c9f547bb (cited by lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b)

```text
De personen die vóór de datum van de inwerkingtreding van artikel 90 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 zijn aangesteld als inspecteurs Onroerend Erfgoed, behouden deze hoedanigheid zolang ze voldoen aan de voorwaarden om in die functie te worden aangesteld, en dit voor de lopende duurtijd van hun aanstelling tot aan de opheffing ervan.
De personeelsleden van het agentschap die voor de datum van inwerkingtre-ding van artikel 90 van het decreet van [...] tot wijziging van diverse decreten, wat betreft de implementatie van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, bevoegd waren voor het geven van raadgevingen, verkrijgen van rechtswege de hoedanigheid van toezichthouder, niet zijnde agent van gerechtelij-ke politie, zolang zij voldoen aan de voorwaarden van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 om in die functie te worden aangesteld en voor de lopende duurtijd van hun aanstelling tot aan de opheffing ervan.
```

### flemish-heritage-decree-2013 p-dc1d6867b9b90ea6cfc3be94 (context by lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b)

```text
§1. Bepaalde handelingen aan of in werelderfgoederen of onroerende goederen geheel of gedeeltelijk in de bufferzone ervan waarvoor geen omgevingsvergunning is vereist, kunnen niet worden aangevat zonder een voorafgaande toelating van het college van burgemeester en schepenen van de gemeente waar het werelderfgoed of het onroerend goed in de bufferzone ervan ligt tenzij zij zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 is goedgekeurd.
Het college van burgemeester en schepenen gaat in voorkomend geval na of de aangevraagde handelingen rekening houden met de uitzonderlijke universele waarde van het werelderfgoed in kwestie.
De Vlaamse Regering bepaalt de toelatingsplichtige handelingen en de nadere regels voor het aanvragen en afleveren van de toelating.
```

### flemish-heritage-government-decree-2014 p-db8b6f8a68e5627f32f44734 (context by lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b)

```text
§1. In dit artikel wordt verstaan onder Agentschap Justitie en Handhaving: het agentschap, opgericht bij het besluit van de Vlaamse Regering van 3 september 2021 tot oprichting van het intern verzelfstandigd agentschap "Agentschap Justitie en Handhaving".
```

### flemish-heritage-government-decree-2014 p-4ef9199cb1359aa130dce4bf (cited by lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b)

```text
§2. Personen kunnen alleen worden aangewezen als toezichthouder, bevoegd voor de handhaving van het Onroerenderfgoeddecreet van 12 juli 2013, als ze een opleiding hebben gevolgd die al de volgende modules omvat:
1° het proportionele gebruik van de bevoegdheden voor het toezicht en de opsporing, vermeld in de hoofdstuk 2 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023;
2° processen-verbaal en verslagen van vaststelling opstellen;
3° communicatievaardigheden en conflictbeheersing;
4° verdachten en getuigen verhoren;
5° het gebruik van de bevoegdheid om beveiligingsmaatregelen op te leggen, vermeld in hoofdstuk 5 van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;
6° de kennis van het onroerend en varend erfgoed en de relevante regelgeving.
```

### flemish-heritage-government-decree-2014 p-1688a50bc23bd59c321a8563 (context by lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b)

```text
§3. De modules, vermeld in paragraaf 2, 1° tot en met 5°, worden aangeboden door instellingen die daarvoor erkend zijn door de Vlaamse minister, bevoegd voor justitie en handhaving.
```

### flemish-heritage-government-decree-2014 p-004aafcaadb25446852234b0 (context by lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b)

```text
§4. De module, vermeld in paragraaf 2, 6°, wordt aangeboden door het agentschap of door instellingen die daarvoor erkend zijn door de minister, en kan aangepast worden naargelang het profiel van de toezichthouder.
```

### flemish-heritage-government-decree-2014 p-250dc40266384d8e4073a3c0 (cited by lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b)

```text
§5. Toezichthouders kunnen alleen worden bekleed met de hoedanigheden van officier van gerechtelijke politie of van officier van gerechtelijke politie - hulpofficier van de procureur des Konings, als ze een opleiding hebben gevolgd over het gebruik van de specifieke bevoegdheden die verbonden zijn aan die hoedanigheden, die wordt aangeboden door instellingen die daarvoor erkend zijn door de Vlaamse minister, bevoegd voor justitie en handhaving.
```

### flemish-heritage-government-decree-2014 p-d3675e91c6db806c8684cd0f (cited by lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b)

```text
§6. Personeelsleden kunnen alleen als inspecteur Onroerend Erfgoed worden aangewezen als ze de opleidingen, vermeld in paragraaf 2 en 5, hebben gevolgd.
```

### flemish-heritage-government-decree-2014 p-6460d490eaf7e9a76eaad087 (context by lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b)

```text
§7. Met het oog op hun erkenning richten de instellingen, vermeld in paragraaf 3 tot en met 5, een aanvraag tot de bevoegde minister, waarin ze aantonen dat al de volgende erkenningsvoorwaarden zijn vervuld:
1° ze beschikken over gekwalificeerde medewerkers;
2° ze beschikken over de nodige lokalen en materiële uitrusting;
3° ze beschikken over leerplannen die een adequate invulling geven aan de leerdoelen van de modules, vermeld in paragraaf 2.
De bevoegde minister kan de erkenningsvoorwaarden, vermeld in het eerste lid, nader bepalen.
De bevoegde minister kan de erkenning van de instellingen, vermeld in paragraaf 3 tot en met 5, opheffen als de instelling in kwestie niet meer voldoet aan de erkenningsvoorwaarden, vermeld in het eerste lid. De besluiten van de bevoegde minister over de erkenning of opheffing van de erkenning van de voormelde instellingen worden bekendgemaakt op de website van het Agentschap Justitie en Handhaving of het agentschap.
Wijzigingen van leerplannen, als vermeld in het eerste lid, 3°, voor de modules, vermeld in paragraaf 2, 1° tot en met 5°, worden ter goedkeuring voorgelegd aan het Agentschap Justitie en Handhaving, en wijzigingen van de leerplannen, als vermeld in het eerste lid, 3°, voor de module, vermeld in paragraaf 2, 6°, worden ter goedkeuring voorgelegd aan het agentschap.
```

### flemish-heritage-government-decree-2014 p-bdd17017c1f2f5d86bccb926 (context by lk-d834f2a6-17e0-4623-90e7-124a3cdadfc5)

```text
...
```

### flemish-heritage-government-decree-2014 p-4ae70e6a17960a6029a6dd71 (cited by lk-d834f2a6-17e0-4623-90e7-124a3cdadfc5)

```text
De aanvraag van een toelating voor handelingen aan of in beschermde goederen, vermeld in artikel 6.3.1, tweede lid, wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het agentschap of, in voorkomend geval, bij het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente waar het beschermde goed ligt.
Als de aanvraag, vermeld in het eerste lid, betrekking heeft op handelingen aan of in beschermde goederen op percelen die op het grondgebied van verschillende gemeenten liggen, dient de aanvrager ze in bij het agentschap.
De aanvraag bevat minstens al de volgende elementen:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen, die in voorkomend geval uitlegt hoe die handelingen voortbouwen op het goedgekeurde beheersplan;
5° de vermelding van de vermoedelijke datum van het begin en het einde van de handelingen.
```

### flemish-heritage-government-decree-2014 p-805fbfb4f46c6145ebb86833 (context by lk-d834f2a6-17e0-4623-90e7-124a3cdadfc5)

```text
Het agentschap of, in voorkomend geval, de erkende onroerenderfgoedgemeente gaat na of voldaan is aan alle voorwaarden, vermeld in artikel 6.3.2, en of de dossiergegevens een onderzoek ten gronde toelaten.
Als de aanvraag onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap of, in voorkomend geval, de erkende onroerenderfgoedgemeente binnen een termijn van twintig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de toelating geacht te zijn geweigerd. Het agentschap of, in voorkomend geval, de erkende onroerenderfgoedgemeente brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
```

### flemish-heritage-government-decree-2014 p-e60c57b5c54c6146e56e8d18 (context by lk-d834f2a6-17e0-4623-90e7-124a3cdadfc5)

```text
Het beroepschrift wordt schriftelijk ingediend binnen een termijn van dertig dagen, die ingaat op de dag na de kennisgeving van de beslissing van het agentschap of, in voorkomend geval, van de erkende onroerenderfgoedgemeente over:
1° het weigeren van een toelating voor archeologisch vooronderzoek met ingreep in de bodem of het koppelen van voorwaarden daaraan;
2° het akte nemen van de archeologienota, het niet akte nemen daarvan of het koppelen van voorwaarden daaraan;
3° het akte nemen van de nota, het niet akte nemen daarvan of het koppelen van voorwaarden daaraan;
4° het weigeren van een toelating voor een archeologisch vooronderzoek met ingreep in de bodem of een archeologische opgraving met het oog op wetenschappelijke vraagstellingen of het koppelen van voorwaarden daaraan.
Het beroepschrift bestaat minstens uit een gemotiveerd verzoekschrift met vermelding van de datum en het referentienummer van de bestreden beslissing.
Het beroepschrift wordt gedagtekend en ondertekend door de indiener van het beroep of door zijn raadsman. Als de woonplaatskeuze wordt gedaan bij de raadsman van de indiener van het beroep, wordt dat ook in het beroepschrift aangegeven.
De indiener van het beroep kan bij het beroepschrift de bewijsstukken voegen die hij nodig acht. De bewijsstukken worden door de indiener van het beroep gebundeld en op een inventaris ingeschreven.
```

### flemish-heritage-government-decree-2014 p-0e5a990d3a474372ddb8b232 (cited by lk-d834f2a6-17e0-4623-90e7-124a3cdadfc5)

```text
Als voor de handelingen aan of in beschermde goederen een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden, een omgevingsvergunning voor de exploitatie van een gedeelde inrichting of activiteit, een vergunning, toelating, machtiging, ontheffing of afwijking overeenkomstig de bepalingen van het Bosdecreet van 13 juni 1990, het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu of het decreet van 25 april 2014 betreffende de omgevingsvergunning vereist is, wordt de aanvraag van een toelating ingediend en behandeld volgens de procedure vermeld in artikel 6.4.4, § 2 en § 3, van het Onroerenderfgoeddecreet van 12 juli 2013.
Als voor de handelingen aan of in beschermde goederen geen omgevingsvergunning, geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking zoals vermeld in het eerste lid vereist is, wordt de aanvraag van een toelating voor handelingen aan of in beschermde monumenten, beschermde cultuurhistorische landschappen of beschermde archeologische sites ingediend en behandeld volgens de procedure vermeld in artikel 6.3.2 tot en met 6.3.11 van dit besluit.
```

### flemish-heritage-government-decree-2014 p-366c27092409ec55fde17112 (context by lk-d834f2a6-17e0-4623-90e7-124a3cdadfc5)

```text
De aanvrager mag alleen gebruik maken van de toelating, als hij niet binnen een termijn van dertig dagen, die ingaat op de dag na de dag van aanplakking of op de dag na de dag waarop de laatste belanghebbende de mededeling, vermeld in artikel 6.3.7, 2°, heeft ontvangen, op de hoogte is gebracht van de instelling van een schorsend administratief beroep, als vermeld in artikel 6.3.14.
```

### flemish-heritage-government-decree-2014 p-77f01e3be6e73ec8d363d6ec (context by lk-d834f2a6-17e0-4623-90e7-124a3cdadfc5, lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
Binnen een ordetermijn van tien dagen, die ingaat op de dag na de datum van de beslissing of de dag na het verstrijken van de termijn, vermeld in artikel 6.3.20, bezorgt de minister een afschrift van de beslissing per beveiligde zending aan de indiener van het beroep en aan de aanvrager, als het beroep niet door hem is ingesteld, en neemt die beslissing op in de databank van toelatingen en adviezen, vermeld in artikel 6.5.1.
```

### flemish-heritage-government-decree-2014 p-e4e7c7b945e986d367a33cf4 (cited by lk-d834f2a6-17e0-4623-90e7-124a3cdadfc5, lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
Voor handelingen aan of in beschermde stads- of dorpsgezichten, als vermeld in artikel 6.2.5 of het beschermingsbesluit die zichtbaar zijn vanaf de openbare weg en niet zijn vrijgesteld van toelating of melding in een goedgekeurd beheersplan als vermeld in artikel 8.1.4, § 1, eerste lid, 9° wordt schriftelijk of via het daartoe voorziene digitale platform een melding ingediend bij het college van burgemeester en schepenen.
Die handelingen mogen worden aangevat vanaf de dertigste dag na de datum van de melding in het eerste lid, behalve als het college van burgemeester en schepenen de aanmelder voordien per beveiligde zending of via het daartoe voorziene digitale platform op de hoogte brengt dat de aangemelde handelingen van die aard zijn dat ze de wezenlijke eigenschappen van het beschermde stads- of dorpsgezicht verstoren.
Tenzij het gaat om een erkende onroerenderfgoedgemeente, bezorgt het college van burgemeester en schepenen onverwijld na de kennisgeving vermeld in het tweede lid de melding aan het agentschap. Het agentschap of de erkende onroerenderfgoedgemeente behandelt de melding als een toelating overeenkomstig artikel 6.3.2 tot en met 6.3.11. De termijn van behandeling vermeld in artikel 6.3.5, eerste lid gaat in op de dag waarop de melding, vermeld in het eerste lid, is doorgestuurd naar het agentschap, of in voorkomend geval, vanaf de dag waarop het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente de kennisgeving vermeld in het tweede lid heeft verstuurd aan de aanmelder. De handelingen kunnen slechts worden aangevat nadat het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente een toelating heeft verleend.
De melding, vermeld in het eerste lid, bestaat minstens uit al de volgende elementen:
1° een volledig ingevuld en ondertekend meldingsformulier dat ter beschikking wordt gesteld op de website van het agentschap of via het daartoe voorziene digitale platform;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen, die in voorkomend geval uitlegt hoe die handelingen voortbouwen op het goedgekeurde beheersplan;
5° de vermelding van de vermoedelijke datum van het begin en het einde van de handelingen.
De melding, vermeld in het eerste lid, wordt in voorkomend geval geïntegreerd in de stedenbouwkundige melding, vermeld in artikel 4.2.2 van de VCRO.
Om een gebouw of een constructie in een beschermd stads- of dorpsgezicht volledig of gedeeltelijk te slopen, op te trekken, te plaatsen of te herbouwen wordt een toelating gevraagd conform artikel 6.3.2 tot en met 6.3.11.
```

### flemish-heritage-government-decree-2014 p-f111b6cde5f7ee1fe48ea4be (context by lk-d834f2a6-17e0-4623-90e7-124a3cdadfc5, lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
Het agentschap stelt een databank van adviezen en beslissingen over aanvragen tot het verkrijgen van een toelating digitaal beschikbaar. Die databank bevat:
1° de adviezen van het agentschap over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen, waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu ook een vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd, verleend in eerste administratieve aanleg;
2° de adviezen van de Commissie over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen, waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu geen vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd, in voorkomend geval verleend in beroep;
3° de adviezen van de Commissie over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen, waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu ook een vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd, in voorkomend geval verleend in beroep;
4° de beslissingen over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu geen vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd;
5° de in beroep genomen beslissingen over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu geen vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd;
6° de beslissingen over aanvragen tot het verkrijgen van een toelating voor handelingen aan een onroerend goed dat is opgenomen in een vastgestelde inventaris als vermeld in artikel 4.1.1, eerste lid, 3° of 4°, van het Onroerenderfgoeddecreet van 12 juli 2013;
7° de adviezen vermeld in artikel 4.2.14 van dit besluit over handelingen aan een onroerend goed dat is opgenomen in een vastgestelde inventaris als vermeld in artikel 4.1.1, eerste lid, 3° of 4°, van het Onroerenderfgoeddecreet van 12 juli 2013.
```

### flemish-heritage-decree-2013 p-c8a4a3d264a87226098f1907 (cited by lk-d834f2a6-17e0-4623-90e7-124a3cdadfc5, lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b, lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
§ 1. Handelingen aan of in beschermde goederen die door de Vlaamse Regering opgelijst zijn of die zijn opgenomen in het beschermingsbesluit waarvoor geen omgevingsvergunning of geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, kunnen niet worden aangevat:
1° zonder toelating van het agentschap of, in voorkomend geval, van de erkende onroerenderfgoedgemeente waar het beschermde goed ligt, tenzij ze zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 van dit decreet is goedgekeurd;
2° in geval van handelingen aan of in beschermde stads- of dorpsgezichten, zonder een voorafgaande melding bij het college van burgemeester en schepenen van de gemeente waar het beschermde goed ligt tenzij zij zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 van dit decreet is goedgekeurd.
De Vlaamse Regering bepaalt de nadere regels voor het aanvragen en afleveren van de toelating en melding.
```

### flemish-heritage-decree-2013 p-17d70a887ea9bba5ba202708 (cited by lk-d834f2a6-17e0-4623-90e7-124a3cdadfc5, lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b, lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
§ 2. Als voor handelingen aan of in beschermde goederen een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden vereist is, wint de vergunningverlenende overheid in eerste aanleg advies in bij het agentschap overeenkomstig de procedurebepalingen van het decreet van 25 april 2014 betreffende de omgevingsvergunning. Dit advies heeft de gevolgen als omschreven in artikel 4.3.3 en 4.3.4 van de VCRO. Het advies toetst de voorliggende handelingen aan het actief- en passiefbehoudsbeginsel alsook aan de bepalingen van het individuele beschermingsbesluit van het betrokken onroerend erfgoed en in voorkomend geval aan de beheersdoelstellingen die zijn opgenomen in het goedgekeurde beheersplan van het onroerend erfgoed in kwestie.
```

### flemish-heritage-decree-2013 p-100455ed9a8bc7a3a0d9da3e (context by lk-d834f2a6-17e0-4623-90e7-124a3cdadfc5)

```text
§ 3. Als voor handelingen aan of in beschermde goederen een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of voor een wijziging van de vegetatie vereist is, wint de vergunningverlenende overheid in eerste aanleg advies in bij het agentschap overeenkomstig de procedurebepalingen van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
Als voor handelingen aan of in beschermde goederen een vergunning, toelating, machtiging, ontheffing of afwijking overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu vereist is, wint de overheid die de vergunning, toelating, machtiging, ontheffing of afwijking verleent in eerste aanleg advies in bij het agentschap overeenkomstig de procedurebepalingen van het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu.
Het advies van het agentschap, vermeld in het eerste en tweede lid, toetst de voorliggende handelingen aan het actief- en passiefbehoudsbeginsel alsook aan de bepalingen van het individuele beschermingsbesluit en in voorkomend geval aan de beheersdoelstellingen, opgenomen in het goedgekeurde beheersplan van het betrokken onroerend erfgoed.
Het advies van het agentschap, vermeld in het eerste en tweede lid, heeft de volgende rechtsgevolgen :
1° als uit het advies blijkt dat het aangevraagde strijdig is met direct werkende normen binnen het beleidsveld onroerend erfgoed of als dergelijke strijdigheid manifest reeds uit het aanvraagdossier blijkt, wordt de vergunning, toelating, machtiging, ontheffing of afwijking geweigerd of worden in de aan de vergunning, toelating, machtiging, ontheffing of afwijking verbonden voorwaarden waarborgen opgenomen met betrekking tot de naleving van de regelgeving betreffende het onroerend erfgoed. Onder « direct werkende normen » wordt verstaan : supranationale, wetskrachtige, reglementaire of beschikkende bepalingen die op zichzelf volstaan om toepasbaar te zijn, zonder dat verdere reglementering met het oog op precisering of vervollediging noodzakelijk is;
2° als uit het advies blijkt dat het aangevraagde onwenselijk is in het licht van doelstellingen of zorgplichten die gehanteerd worden binnen het beleidsveld onroerend erfgoed kan de vergunning, toelating, machtiging, ontheffing of afwijking worden geweigerd. Onder « doelstellingen of zorgplichten » wordt verstaan : internationaalrechtelijke, Europeesrechtelijke, wetskrachtige, reglementaire of beschikkende bepalingen die de overheid bij de uitvoering of de interpretatie van de regelgeving of het voeren van een beleid verplichten tot de inachtneming van een bepaalde doelstelling of van bepaalde voorzorgen, zonder dat deze op zichzelf beschouwd voldoende juridisch duidelijk zijn om onmiddellijk te kunnen worden uitgevoerd.
```

### flemish-heritage-government-decree-2014 p-e852d30840138a812c833e22 (context by lk-d89b9b77-59d6-4b76-bafc-5b9423ab9d2d)

```text
De premienemer dient de aanvraag voor de erfgoedpremie volgens de standaardprocedure schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap.
Het premiedossier bevat de volgende elementen, als die van toepassing zijn:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen, in voorkomend geval met duidelijke verwijzing naar de relevante bepalingen van het goedgekeurde beheersplan of de motivatie waarom een beheersplan niet nodig is;
5° een kostenraming met uitsplitsing per post of een gedetailleerde verwijzing naar de door de minister vastgestelde lijst met forfaitaire werken;
6° bij beschermde monumenten die bestemd zijn voor de rooms-katholieke eredienst: het actuele kerkenbeleidsplan van de gemeente in kwestie;
7° in voorkomend geval, een uittreksel van het onderhoudslogboek, vermeld in artikel 11.2.12, § 1, tweede lid;
8° in het geval, vermeld in artikel 11.2.12, § 2, de statuten van de stichting of de vereniging, een bewijs dat het beheer van het onroerend goed in kwestie schriftelijk eraan is toegewezen voor een periode van minstens vijf jaar en een overzicht van de onroerende goederen in het beheer van de stichting of vereniging.
De minister kan de nadere regels voor de inhoud van het premiedossier bepalen.
```

### flemish-heritage-government-decree-2014 p-c8860d0190905c1e2f89a303 (cited by lk-d89b9b77-59d6-4b76-bafc-5b9423ab9d2d)

```text
Een premienemer kan in hetzelfde kalenderjaar voor hetzelfde beschermde goed, een erfgoedlandschap, of een deel ervan dat een opzichzelfstaand geheel vormt in aanmerking komen voor hoogstens één onderzoekspremie binnen elk van de volgende categorieën:
1° ...
2° historisch en historisch-archivalisch, bouwtechnisch, materiaaltechnisch, of stabiliteitstechnisch voorafgaand onderzoek, of archeologisch vooronderzoek;
3° voorafgaand onderzoek naar de kwaliteit van houtige beplanting met erfgoedwaarde en de groeiplaats ervan, met inbegrip van de analyse van de impact van geplande ingrepen;
4° bestemmings- en herbestemmingsonderzoek. Voor gebouwen van de rooms-katholieke eredienst, met uitzondering van de kathedralen, kan alleen een onderzoekspremie toegekend worden als ze in een actueel kerkenbeleidsplan aangewezen zijn voor ander gebruik dan de eredienst in de vorm van neven- of herbestemming;
5° het laten uitvoeren van een energieaudit van een beschermd monument.
De minister kan de nadere regels daarvoor bepalen.
```

### flemish-heritage-government-decree-2014 p-1c5fe1719a41a30b19368126 (context by lk-d89b9b77-59d6-4b76-bafc-5b9423ab9d2d)

```text
De premienemer dient de aanvraag van de onderzoekspremie in bij het agentschap. Het aanvraagdossier bevat minstens al de volgende elementen:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een beschrijving van de geplande handelingen;
3° een motivering van de geplande handelingen;
4° een kostenraming;
5° een voorstel van toewijzing van de opdracht, dat rekening houdt met de maatregelen ter bevordering van de kwaliteit, vermeld in afdeling 5;
6° bij gebouwen van de rooms-katholieke eredienst, met uitzondering van de kathedralen: het actuele kerkenbeleidsplan van de gemeente in kwestie.
De minister kan de nadere regels voor de inhoud van het aanvraagdossier bepalen.
```

### flemish-heritage-government-decree-2014 p-9c48b2235859a31d683b88d8 (context by lk-de4332ca-e6a5-4fcb-909c-f8d335bb6214)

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

### flemish-heritage-government-decree-2014 p-292410884955fab14f0c7f0c (cited by lk-de4332ca-e6a5-4fcb-909c-f8d335bb6214)

```text
De minister kan overeenkomstig de bepalingen van dit besluit en binnen de perken van de daarvoor bestemde kredieten op de begroting van de Vlaamse Gemeenschap een subsidie toekennen aan een erkende onroerenderfgoedgemeente in het kader van een samenwerkingsovereenkomst.
```

### flemish-heritage-government-decree-2014 p-8206755bd00c21209306e2af (context by lk-de4332ca-e6a5-4fcb-909c-f8d335bb6214)

```text
De samenwerkingsovereenkomst heeft een looptijd van drie jaar of zes jaar.
De aanvrager dient de subsidieaanvraag schriftelijk in bij het agentschap uiterlijk op 15 januari van het eerste of het vierde jaar van de lokale beleidscyclus. In het eerste geval heeft de samenwerkingsovereenkomst een looptijd van zes jaar. In het tweede geval heeft de samenwerkingsovereenkomst een looptijd van drie jaar. De samenwerkingsovereenkomst vangt aan op 1 januari van het jaar dat volgt op het jaar waarin de subsidieaanvraag is goedgekeurd.
```

### flemish-heritage-government-decree-2014 p-8b57fbc51dc9ede74e036a45 (context by lk-df599afe-dc3c-4d02-bbcd-d88683037285)

```text
De financiële bijdrage van het Vlaamse Gewest in het kader van een meerjarenpremieovereenkomst wordt berekend overeenkomstig de bepalingen van de erfgoedpremie via oproep met toepassing van de premiepercentages vermeld in afdeling 2, onderafdeling 5 van dit hoofdstuk, eventueel rekening houdend met het bedrag dat in de meerjarenpremieovereenkomst voor een jaarlijkse fase als maximale berekeningsbasis vermeld wordt.
```

### flemish-heritage-government-decree-2014 p-65e93c7f5b1092360d61f2f0 (cited by lk-df599afe-dc3c-4d02-bbcd-d88683037285)

```text
Voor de premienemer start met de werken of diensten die aan een bepaalde fase verbonden zijn, dient hij een dossier in overeenkomstig de voorwaarden, vermeld in de meerjarenpremieovereenkomst.
Als het dossier onvolledig wordt bevonden of als de waarborgen voor een vakkundige uitvoering onvoldoende worden geacht, meldt het agentschap schriftelijk of via het daarvoor voorziene digitale platform in welke zin het dossier moet worden aangepast of aangevuld om voor goedkeuring in aanmerking te komen. Een nieuwe aanvraag moet aan die opmerkingen tegemoetkomen.
```

### flemish-heritage-government-decree-2014 p-09e529ee3ec0e2e28b53ae70 (context by lk-df599afe-dc3c-4d02-bbcd-d88683037285)

```text
Het dossier vermeld in artikel 11.4.8 kan gelijktijdig ingediend worden met de aanvraag van de toelating voor de geplande handelingen. Het agentschap stelt hiervoor op de website een gecombineerd aanvraagformulier ter beschikking. Een dergelijke gecombineerde aanvraag wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het agentschap.
In afwijking van artikel 6.3.5, eerste lid, wordt de behandelingstermijn verlengd tot de datum van de beslissing vermeld in het vierde lid.
In voorkomend geval stuurt het agentschap een kopie van de aanvraag en de bijhorende documenten door naar de onroerenderfgoedgemeente binnen een termijn van vijf dagen, die ingaat op de dag na de indiening van de aanvraag.
Als het agentschap akkoord gaat met het ingediende dossier, wordt dat schriftelijk of via het daarvoor voorziene digitale platform meegedeeld aan de premienemer, in voorkomend geval, samen met de beslissing van het agentschap over de toelating voor de aangevraagde werken of diensten.
```

### flemish-heritage-government-decree-2014 p-96be122a3f1783eeaaccada9 (context by lk-e0689c36-3e2f-48c8-8b50-d0b94fbd7aa8, lk-f7b3fb8d-a5e1-41f7-9c30-e69637adbc8c)

```text
De aanvraag van een onderzoekspremie kan gelijktijdig ingediend worden met de aanvraag van de toelating voor de geplande handelingen waarvoor een onderzoekspremie wordt aangevraagd. Het agentschap stelt hiervoor op de website een gecombineerd aanvraagformulier ter beschikking. Een dergelijke gecombineerde aanvraag wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het agentschap.
In afwijking van artikel 6.3.5, eerste lid, wordt de behandelingstermijn van het agentschap verlengd tot negentig dagen.
In voorkomend geval, stuurt het agentschap de aanvraag en de bijhorende documenten door naar de onroerenderfgoedgemeente binnen een termijn van vijf dagen, die ingaat de dag na de indiening van de aanvraag.
```

### flemish-heritage-government-decree-2014 p-16a66fbf8fb65b92670da869 (cited by lk-e0689c36-3e2f-48c8-8b50-d0b94fbd7aa8, lk-f7b3fb8d-a5e1-41f7-9c30-e69637adbc8c)

```text
Het agentschap onderzoekt of de aanvraag in aanmerking komt voor een onderzoekspremie, en neemt een beslissing binnen een termijn van negentig dagen, die ingaat op de dag na de indiening van de aanvraag.
In geval van akkoord wordt de onderzoekspremie vastgelegd, waarna een kopie van dit besluit schriftelijk of via het daarvoor voorziene digitale platform aan de aanvrager wordt bezorgd, in voorkomend geval samen met de beslissing van het agentschap over de toelating voor de aangevraagde handelingen.
Als de aanvraag onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. De termijn vermeld in het eerste lid wordt geschorst tijdens de voormelde termijn voor het toevoegen van ontbrekende gegevens of documenten. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als het dossier niet in aanmerking komt voor een onderzoekspremie of als de waarborgen voor een vakkundige uitvoering onvoldoende worden geacht, weigert het agentschap de aanvraag. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
In geval van een voorafgaand onderzoek brengt de premienemer het agentschap minstens vijftien dagen voor de aanvang ervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de start en van de vastgelegde uitvoeringstermijn ervan.
```

### flemish-heritage-government-decree-2014 p-6b22a87927cd505a937a3d86 (context by lk-e0689c36-3e2f-48c8-8b50-d0b94fbd7aa8, lk-f7b3fb8d-a5e1-41f7-9c30-e69637adbc8c)

```text
Een premienemer wordt geacht afstand te doen van de onderzoekspremie als hij niet, overeenkomstig artikel 11.3.12, verzoekt om de uitbetaling ervan binnen twee jaar vanaf de dag die volgt op de kennisgeving van de beslissing waarmee het agentschap de uitvoering van voorafgaand onderzoek goedkeurt.
In uitzonderlijke omstandigheden en na uitdrukkelijke toestemming van het agentschap kan de termijn, vermeld in het eerste lid, eenmalig verlengd worden. Daarvoor richt de premienemer vóór de termijn verstreken is, schriftelijk of via het daarvoor voorziene digitale platform een gemotiveerd verzoek aan het agentschap.
```

### flemish-heritage-government-decree-2014 p-24554707c56825446098b599 (context by lk-e081d3b5-40e6-41b6-a46b-54bb6ff9adda)

```text
§ 3. Een premie van 20% van de aanvaarde kostenraming, exclusief btw, wordt toegekend voor werken of diensten die gericht zijn op een verbeterde inhoudelijke of fysieke ontsluiting van het erkende open erfgoed of het onroerend erfgoed dat ontwikkeld wordt tot open erfgoed, op voorwaarde dat het gaat om ingrepen aan de locatie zelf en in de mate dat het eindproduct een fysiek en permanent karakter heeft.
```

### flemish-heritage-government-decree-2014 p-c365593bfe7aae58948ea4f0 (cited by lk-e081d3b5-40e6-41b6-a46b-54bb6ff9adda)

```text
De premienemer voert de werken of diensten volledig en volgens het goedgekeurde dossier uit. Eventuele wijzigingen moeten vooraf voorgelegd worden aan en goedgekeurd worden door het agentschap.
```

### flemish-heritage-government-decree-2014 p-d546517aea8fa571e25eedca (context by lk-e081d3b5-40e6-41b6-a46b-54bb6ff9adda)

```text
De werken of diensten waarvoor een onderzoekspremie wordt gevraagd, mogen pas worden gestart na de vastlegging van de premie.
```

### flemish-heritage-government-decree-2014 p-9ddc6951825e94bc7e019cdb (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b, lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
In het eerste lid wordt verstaan onder aard- en nagelvast: duurzaam met de grond of met gebouwen of constructies verenigd.
```

### flemish-heritage-government-decree-2014 p-c287c84370d725990e92141d (cited by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
Voor de volgende handelingen aan of in beschermde stads- en dorpsgezichten geldt de procedure van artikel 6.3.12 van dit besluit:
1° ...;
2° het verwijderen, vervangen, wijzigen of verstevigen van constructieve elementen;
3° het uitvoeren van de volgende werken aan het dak en de buitenmuren van constructies:
a) het verwijderen, vervangen of wijzigen van dakbedekking en gootconstructies;
b) het aanbrengen, verwijderen, vervangen of wijzigen van de kleur, textuur of samenstelling van de afwerkingslagen;
c) het aanbrengen, verwijderen, vervangen of wijzigen van buitenschrijnwerken, deuren, ramen, luiken, poorten, inclusief de al dan niet figuratieve beglazing, beslag, hang- en sluitwerk;
d) het aanbrengen, verwijderen, vervangen of wijzigen van aard- en nagelvaste elementen, smeedijzer en beeldhouwwerk, inclusief nieuwe toevoegingen;
e) het aanbrengen, vervangen of wijzigen van opschriften, publiciteitsinrichtingen of uithangborden, met uitzondering van verkiezingspubliciteit en met uitzondering van publiciteitsinrichtingen, waarbij wordt bekendgemaakt dat het goed te koop of te huur is, op voorwaarde dat de totale maximale oppervlakte niet meer bedraagt dan 4 m²;
4° het uitvoeren van de volgende omgevingswerken:
a) het plaatsen of wijzigen van bovengrondse nutsvoorzieningen en leidingen;
b) het plaatsen of wijzigen van afsluitingen, met uitzondering van gladde schrikdraad en prikkeldraad ten behoeve van veekering;
c) het aanleggen, wijzigen of verwijderen van wegen en paden;
d) het vellen of beschadigen van bomen en struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan, en elke handeling die een wijziging van de groeiplaats en groeivorm van de bomen en de struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan tot gevolg kan hebben;
e) het aanleggen of wijzigen van verharding met een minimale gezamenlijke grondoppervlakte van 30 m² of het uitbreiden van bestaande verhardingen met minimaal 30 m², met uitzondering van verhardingen geplaatst binnen een straal van 30 meter rond een vergund of een vergund geacht gebouw;
f) het plaatsen of wijzigen van straatmeubilair, met uitzondering van niet-aard- en niet-nagelvaste elementen en verkeersborden vermeld in artikel 65 van het Koninklijk Besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg;
g) het aanleggen van sport- en spelinfrastructuur of parkeerplaatsen;
h) het fundamenteel en structureel wijzigen van de aanleg van tuinen of parken met erfgoedwaarde en begraafplaatsen;
5° de aanmerkelijke reliëfwijziging van de bodem;
6° elke handeling die een aanzienlijke wijziging van de landschapskenmerken tot gevolg heeft, met uitzondering van cultuurgewassen, onder meer voor de landbouw, en tuinbeplanting.
```

### flemish-heritage-government-decree-2014 p-b31cb4cab469d51deb5f5793 (cited by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
In het eerste lid wordt verstaan onder aard- en nagelvast: duurzaam met de grond of met gebouwen of constructies verenigd.
Als voor de handelingen, vermeld in het eerste lid, ook een toelating vereist is omwille van een bescherming als monument, cultuurhistorisch landschap of archeologische site, geldt de meldingsprocedure, vermeld in artikel 6.3.12, niet.
```

### flemish-heritage-government-decree-2014 p-9c82bf749c3857115034677b (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
De volgende handelingen aan of in beschermde cultuurhistorische landschappen kunnen niet worden aangevat zonder toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente:
1° het plaatsen van constructies met een minimale grondoppervlakte van 6 m² en een minimale hoogte van 4 meter, met uitzondering van niet-permanente en verplaatsbare constructies binnen een straal van 30 meter rond een vergund of vergund geacht gebouw;
2° het slopen, verbouwen of heropbouwen van constructies die als erfgoedelement zijn opgenomen of als karakteristiek gebouw zijn aangegeven in beschermingsbesluit;
3° het aanbrengen, vervangen of wijzigen van opschriften, publiciteitsinrichtingen of uithangborden, met uitzondering van verkiezingspubliciteit en met uitzondering van publiciteitsinrichtingen, waarbij wordt bekendgemaakt dat het goed te koop of te huur is, op voorwaarde dat de totale maximale oppervlakte niet meer bedraagt dan 4 m²;
4° het plaatsen of wijzigen van bovengrondse nutsvoorzieningen en leidingen;
5° het plaatsen of wijzigen van afsluitingen, met uitzondering van gladde schrikdraad en prikkeldraad ten behoeve van veekering;
6° het aanleggen, structureel en fundamenteel wijzigen of verwijderen van wegen en paden;
7° het vellen of beschadigen van bomen en struiken of kleine landschapselementen die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan, en elke handeling die een wijziging van de groeiplaats en groeivorm van de bomen en de struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan tot gevolg kan hebben;
8° het aanleggen of wijzigen van verharding met een minimale gezamenlijke grondoppervlakte van 30 m² of het uitbreiden van bestaande verhardingen met minimaal 30 m²;
9° het plaatsen of wijzigen van straatmeubilair, met uitzondering van niet-aard- en niet-nagelvaste elementen en verkeersborden vermeld in artikel 65 van het Koninklijk Besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg;
10° het aanleggen van sport- en spelinfrastructuur of parkeerplaatsen;
11° het fundamenteel en structureel wijzigen van de aanleg van tuinen of parken met erfgoedwaarde en begraafplaatsen;
12° het organiseren van grote evenementen, die het normaal gebruik van het beschermd cultuurhistorisch landschap overstijgen;
13° het scheuren van grasland of het omzetten van grasland in akkerland van:
1) historisch permanent grasland: een halfnatuurlijke vegetatie die bestaat uit grasland dat gekenmerkt wordt door het langdurig grondgebruik als graasweide, hooiland of wisselweide met cultuurhistorische waarde of met een soortenrijke vegetatie van kruiden en grassoorten waarbij het milieu meestal wordt gekenmerkt door de aanwezigheid van sloten, greppels, poelen, uitgesproken microreliëf, bronnen of kwelzones;
2) overig grasland in de groengebieden, parkgebieden, buffergebieden, bosgebieden, valleigebieden, brongebieden, agrarische gebieden met ecologisch belang, agrarische gebieden met bijzondere waarde, natuurontwikkelingsgebieden, gebieden voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen met als overdruk overstromingsgebied, wachtbekkens en militaire domeinen, ontginningsgebieden die een van de bestemmingen, vermeld in dit artikel, als nabestemming hebben, op de plannen van aanleg en de ruimtelijke uitvoeringsplannen met toepassing van de VCRO;
3) overig grasland in de beschermde duingebieden, aangewezen met toepassing van het decreet van 14 juli 1993 houdende maatregelen tot bescherming van de kustduinen;
14° het plaatsen of wijzigen van oeverbeschoeiing.
```

### flemish-heritage-decree-2013 p-7e283504d6da9fccb48f70a7 (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b, lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
De Vlaamse Regering kan binnen de perken van de daartoe op de begroting van de Vlaamse Gemeenschap beschikbare kredieten :
1° subsidies toekennen aan erkende onroerenderfgoedgemeenten, erkende intergemeentelijke onroerenderfgoeddiensten, erkende onroerenderfgoeddepots en andere actoren die bijdragen aan het onroerenderfgoedbeleid;
2° beheersovereenkomsten sluiten met de zakelijkrechthouder of de beheerder van een archeologische site, monument, een of meer percelen in een cultuurhistorisch landschap, stads- of dorpsgezicht of erfgoedlandschap en in het kader van de beheersovereenkomst subsidies toekennen;
3° projectsubsidies toekennen.
De Vlaamse Regering bepaalt de nadere regels daarvoor.
```

### flemish-heritage-decree-2013 p-42aa173faa968871440d7e45 (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b, lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
§ 2. Het besluit tot voorlopige wijziging vervalt van rechtswege als:
1° er geen toelating of vergunning voor de ontmanteling, de verplaatsing en de heroprichting van het onroerend goed verleend is binnen de termijn, vermeld in artikel 6.1.9 en eventueel verlengd overeenkomstig paragraaf 1, tweede lid;
2° de verwezenlijking van de toegelaten of vergunde handelingen niet wordt gestart binnen de twee jaar na het verlenen van de toelating of vergunning.
De termijn van twee jaar, vermeld in het eerste lid, 2°, wordt geschorst in de gevallen, vermeld in artikel 101 van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
```

### flemish-heritage-decree-2013 p-22bf7b174dcee510fb97a0a9 (cited by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b, lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
De sloop van een beschermd monument is verboden.
De Vlaamse Regering kan een toelating verlenen voor de gedeeltelijke sloop van een beschermd monument en voor de gehele of gedeeltelijke sloop of voor het optrekken, plaatsen of herbouwen van een gebouw of constructie in een beschermd stads- en dorpsgezicht als dat de erfgoedwaarde ervan niet wezenlijk aantast. De toelating vermeldt de voorwaarden waaronder de sloop en het optrekken, plaatsen of herbouwen van het gebouw of de constructie worden toegelaten.
De Vlaamse Regering kan bij een wijziging van het besluit tot definitieve bescherming wegens een verplaatsing als vermeld in artikel 6.2.1, 2°, na de vaststelling van het besluit tot voorlopige wijziging een toelating verlenen voor de gehele sloop van een beschermd goed. De toelating vermeldt de voorwaarden waaronder de ontmanteling, de verplaatsing en de heroprichting worden toegelaten.
De Vlaamse Regering kan de nadere regels daarvoor bepalen.
```

### flemish-heritage-decree-2013 p-1b566d6c40db3b1ec5fca8f6 (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b, lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
Iedereen die voor eigen rekening of als tussenpersoon een beschermd goed verkoopt, verhuurt voor meer dan negen jaar, inbrengt in een vennootschap, een erfpacht of een opstalrecht vestigt of overdraagt of op andere wijze de eigendomsoverdracht met een vergeldend karakter van het goed bewerkstelligt, vermeldt in de hieraan verbonden publiciteit dat het onroerend goed beschermd is en de rechtsgevolgen die aan de bescherming verbonden zijn.
De Vlaamse Regering kan de nadere regels vaststellen voor de vorm en de modaliteiten van de vermeldingen in de publiciteit en voor de vrijstelling van deze bepalingen voor bepaalde vormen van publiciteit.
```

### flemish-heritage-government-decree-2014 p-365b2b3df60c98bd525e365a (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b, lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
De zakelijkrechthouder en de gebruiker van als monument beschermde orgels, beiaarden, klokken, klokkenspelen en uurwerken zijn verplicht zorg te dragen voor de instandhouding en het onderhoud ervan, ondermeer door:
1° gerestaureerde, bespeelbare orgels regelmatig te bespelen;
2° gerestaureerde, bespeelbare beiaarden regelmatig te bespelen;
3° gerestaureerde klokken en klokkenspelen regelmatig in werking te stellen volgens de regels van de kunst;
4° gerestaureerde uurwerken regelmatig in werking stellen volgens de regels van de kunst.
```

### flemish-heritage-government-decree-2014 p-35603d55157c07652413cd83 (cited by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b, lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
In de voorlopige en definitieve beschermingsbesluiten voor monumenten, cultuurhistorische landschappen, archeologische sites en stads- en dorpsgezichten, wordt bij de gegevens zoals bepaald in artikel 6.1.4, § 2, 8° en 9° en art. 6.1.14, 8° en 9°, van het Onroerenderfgoeddecreet van 12 juli 2013, een lijst met toelatingsplichtige handelingen opgenomen. Onderafdeling 2 tot en met 7 van dit hoofdstuk zijn niet van toepassing op deze beschermde goederen.
```

### flemish-heritage-government-decree-2014 p-bbfab584d3e0c34ec645c751 (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b, lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
De volgende handelingen aan of in beschermde monumenten, beschermde cultuurhistorische landschappen en beschermde archeologische sites kunnen niet worden aangevat zonder toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente:
1° de aanmerkelijke reliëfwijziging van de bodem;
2° elke handeling die een aanzienlijke wijziging van de landschapskenmerken tot gevolg heeft, met uitzondering van cultuurgewassen, onder meer voor de landbouw, en tuinbeplanting.
```

### flemish-heritage-decree-2013 p-ad3177f226b021df9f48a6ff (cited by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
De besluiten tot bescherming als stads- of dorpsgezicht in de zin van artikel 2, 3°, van het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten voor de wijziging bij het decreet van 22 februari 1995, de besluiten als stads- of dorpsgezicht in de zin van artikel 2, 3°, eerste streepje, van het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten na de wijziging bij het decreet van 22 februari 1995 behouden hun rechtskracht tot zij overeenkomstig dit decreet worden gewijzigd of opgeheven.
Ten aanzien van deze beschermingsbesluiten gelden de gevolgen die dit decreet verbindt aan een bescherming als stads- en dorpsgezicht.
De Vlaamse Regering kan een beschermingsbesluit als vermeld in het eerste lid omzetten in een bescherming als archeologische site, monument of cultuurhistorisch landschap en er de rechtsgevolgen van een bescherming als archeologische site, monument of cultuurhistorisch landschap overeenkomstig dit decreet aan koppelen.
De omzetting van een besluit tot definitieve bescherming gebeurt onder de voorwaarden en in de vorm vastgesteld in de artikelen 12.3.3 tot en met 12.3.7.
```

### flemish-heritage-decree-2013 p-2c2a89c0cfaf26f352d9526a (cited by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
De besluiten tot bescherming als stads- of dorpsgezicht in de zin van artikel 2, 3°, tweede streepje, van het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten behouden hun rechtskracht tot zij overeenkomstig dit decreet worden gewijzigd of opgeheven.
Ten aanzien van deze beschermingsbesluiten gelden de algemene voorschriften voor instandhouding en onderhoud vastgesteld overeenkomstig artikel 6.4.2 voor zover zij niet afwijken van de bijzondere voorschriften voor de instandhouding en het onderhoud opgenomen in het beschermingsbesluit en de gevolgen die dit decreet verbindt aan een bescherming als overgangszone bij een monument.
De Vlaamse Regering kan een beschermingsbesluit als vermeld in het eerste lid omzetten in een bescherming als cultuurhistorisch landschap en er de rechtsgevolgen van een bescherming als cultuurhistorisch landschap overeenkomstig dit decreet aan koppelen.
De omzetting van een besluit tot definitieve bescherming gebeurt onder de voorwaarden en in de vorm vastgesteld in de artikelen 12.3.3 tot en met 12.3.7.
```

### flemish-heritage-decree-2013 p-e1a07b34808f709a401ae81c (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
De besluiten tot bescherming als archeologisch monument of als archeologische zone genomen bij toepassing van het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium behouden hun rechtskracht tot zij overeenkomstig dit decreet worden gewijzigd of opgeheven.
Ten aanzien van deze beschermingsbesluiten gelden de algemene voorschriften voor instandhouding en onderhoud vastgesteld overeenkomstig artikel 6.4.2 voor zover zij niet afwijken van de bijzondere voorschriften voor de instandhouding en het onderhoud opgenomen in het beschermingsbesluit en de gevolgen die dit decreet verbindt aan een bescherming als archeologische site.
De Vlaamse Regering kan een beschermingsbesluit als vermeld in het eerste lid omzetten in een bescherming als monument, cultuurhistorisch landschap of stads- en dorpsgezicht en er de rechtsgevolgen van een bescherming als monument, cultuurhistorisch landschap of stads- en dorpsgezicht overeenkomstig dit decreet aan koppelen.
De omzetting van een besluit tot definitieve bescherming gebeurt onder de voorwaarden en in de vorm vastgesteld in de artikelen 12.3.3 tot en met 12.3.7.
```

### flemish-heritage-decree-2013 p-89fbf1022c83923fd00df44a (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
De besluiten tot bescherming als landschap genomen in toepassing van de wet van 7 augustus 1931 op het behoud van monumenten en het decreet van 16 april 1996 betreffende de landschapszorg behouden hun rechtskracht tot zij overeenkomstig dit decreet worden gewijzigd of opgeheven.
Ten aanzien van deze beschermingsbesluiten gelden de algemene voorschriften voor instandhouding en onderhoud vastgesteld overeenkomstig artikel 6.4.2 voor zover zij niet afwijken van de bijzondere voorschriften voor de instandhouding en het onderhoud opgenomen in het beschermingsbesluit en de gevolgen die dit decreet verbindt aan een bescherming als cultuurhistorisch landschap.
De Vlaamse Regering kan een beschermingsbesluit als vermeld in het eerste lid omzetten in een bescherming als archeologische site, monument of stads- en dorpsgezicht en er de rechtsgevolgen van een bescherming als archeologische site, monument of stads- en dorpsgezicht overeenkomstig dit decreet aan koppelen.
De omzetting van een besluit tot definitieve bescherming gebeurt onder de voorwaarden en in de vorm vastgesteld in de artikelen 12.3.3 tot en met 12.3.7.
```

### flemish-heritage-decree-2013 p-d0b4bff087e168931329fbce (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
De cultuurgoederen en erfgoedelementen, onroerend door bestemming in een beschermd monument, mogen niet worden verplaatst zonder toelating van het agentschap. De Vlaamse Regering kan de nadere regels daarvoor bepalen.
Voor de goederen, vermeld in het eerste lid, die ook beschermd zijn als topstuk op basis van het decreet van 24 januari 2003 houdende bescherming van het roerend cultureel erfgoed van uitzonderlijk belang:
1° is er voor handelingen aan die goederen geen toelating of advies als vermeld in artikel 6.4.4 van dit decreet vereist;
2° is er een toelating voor het verplaatsen als vermeld in het eerste lid vereist;
3° kunnen voor handelingen aan die goederen geen premies of subsidies op basis van hoofdstuk 10 van dit decreet worden toegekend en kan geen belasting-vermindering worden verleend als vermeld in artikel 145/36 van het Wetboek van de inkomstenbelastingen 1992.
```

### flemish-heritage-decree-2013 p-195bf4a666d85a9101e82877 (cited by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
In dit decreet wordt verstaan onder :
1° administratieve overheid : de federale overheidsbedrijven, het Vlaamse Gewest, de openbare instellingen die ervan afhangen, de publiekrechtelijke en privaatrechtelijke instellingen die belast zijn met taken van openbaar nut en de andere besturen die onderworpen zijn aan het administratief toezicht van het Vlaamse Gewest;
2° agentschap : de entiteit die door de Vlaamse Regering belast is met de beleidsvoorbereiding, de beleidsuitvoering, de beleidsmonitoring en de beleidsevaluatie inzake onroerend erfgoed;
3° ...;
4° archeologie : het bestuderen van overblijfselen en voorwerpen of een ander spoor van menselijk bestaan in het verleden, alsook de bestaansomgeving van de mens, waarvan het behoud en de bestudering bijdragen tot het reconstrueren van de bestaansgeschiedenis van de mensheid en haar relatie tot de natuurlijke omgeving en ten aanzien waarvan opgravingen, ontdekkingen en andere methoden van onderzoek betreffende de mensheid en haar omgeving betekenisvolle bronnen van informatie zijn;
5° archeologisch artefact : een roerend goed dat van algemeen belang is wegens de archeologische erfgoedwaarde;
6° archeologisch ensemble : het geheel van archeologische artefacten en onderzoeksdocumenten afkomstig van een archeologisch onderzoek;
7° archeologisch onderzoek : het gebruik van technieken en methoden waarmee archeologische sites, archeologische zones of delen ervan worden opgespoord en onderzocht met inbegrip van archeologisch vooronderzoek en archeologische opgravingen;
8° archeologisch vooronderzoek : het gebruik van wetenschappelijke methoden en technieken waarmee doelbewust archeologische artefacten en archeologische sites worden opgespoord en gewaardeerd zonder de erfgoedwaarden in situ wezenlijk aan te tasten, te onderscheiden in archeologisch vooronderzoek met ingreep in de bodem met mogelijks enig effect op de erfgoedwaarden in situ zoals de aanleg van proefsleuven, proefputten, vlakken of andere intrusieve methoden met grondverzet en archeologisch vooronderzoek zonder ingreep in de bodem zonder aanwending van grondwerkzaamheden of activiteiten die enig effect hebben op de erfgoedwaarden in situ. Voorbeelden van archeologisch vooronderzoek zonder ingreep in de bodem zijn veldprospectie, luchtfotografische prospectie, geofysische prospectie en archivalisch onderzoek;
9° archeologische opgraving : het gebruik van wetenschappelijke methoden en technieken waarmee doelbewust de ondergrondse, aan de oppervlakte of onder water aanwezige archeologische artefacten en archeologische sites worden opgespoord, vrijgelegd en door opgraving worden onderzocht en waarbij de archeologische artefacten en onderzoeksdocumenten archeologische ensembles vormen;
10° archeologische site : een onroerend goed dat ondergronds, aan de oppervlakte of onder water aanwezig is, met inbegrip van de archeologische artefacten die er integrerend deel van uitmaken, van algemeen belang wegens de archeologische erfgoedwaarde;
11° archeologische zone : zone waar op basis van waarnemingen en wetenschappelijke argumenten onderbouwd kan worden dat ze met hoge waarschijnlijkheid archeologische waarde heeft;
12° archeoloog : een natuurlijke persoon of rechtspersoon die archeologisch vooronderzoek of archeologische opgravingen uitvoert;
13° beheer : het geheel van maatregelen, werkzaamheden en handelingen die erop gericht zijn de erfgoedwaarden van een onroerend goed in stand te houden of te herstellen;
14° beschermd cultuurhistorisch landschap : een cultuurhistorisch landschap dat voorlopig of definitief beschermd is overeenkomstig hoofdstuk 6;
15° beschermd goed : een beschermde archeologische site, een beschermd monument, een beschermd cultuurhistorisch landschap of een beschermd stads- of dorpsgezicht;
16° beschermd monument : een monument dat voorlopig of definitief beschermd is overeenkomstig hoofdstuk 6;
17° beschermd stads- of dorpsgezicht : een stads- of dorpsgezicht dat voorlopig of definitief beschermd is overeenkomstig hoofdstuk 6;
18° beschermde archeologische site : een archeologische site die voorlopig of definitief beschermd is overeenkomstig hoofdstuk 6;
19° ...;
```

### flemish-heritage-decree-2013 p-77efab05f3a9ad6abad53142 (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
20° beveiligde zending : een van de volgende betekeningswijzen :
a) een aangetekende brief;
b) een afgifte tegen ontvangstbewijs;
c) elke andere door de Vlaamse Regering toegelaten betekeningswijze, waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;
20°/1 bufferzone: de zone, vastgelegd door het werelderfgoedcomité, rond of naast het werelderfgoed;
21° code van goede praktijk : geschreven en publiek toegankelijke regels met betrekking tot de uitvoering van en de rapportering over archeologisch vooronderzoek en archeologische opgravingen en met betrekking tot het gebruik van detectoren en de bij de betrokken beroepscategorieën algemeen aanvaarde regels van goed vakmanschap;
21° /1 cultuurgoederen: roerende goederen die omwille van hun erfgoedwaarde van algemeen belang zijn, waarvan het samen voorkomen met het gebouw een bijzondere waarde heeft en die ofwel ontworpen zijn voor of vervaardigd met het beschermd goed ofwel gerelateerd zijn aan de functie van het beschermd goed en waarvoor historische verbondenheid met het beschermd goed aangetoond kan worden. Voor beschermde onroerende goederen in eigendom van privépersonen of -rechtspersonen moeten de cultuurgoederen opgenomen zijn in een beschermingsbesluit of een goedgekeurd beheersplan, of er moet voorheen voor het beheer ervan een premie verleend zijn, opdat ze als cultuurgoederen beschouwd kunnen worden;
21°/2 cultuurhistorische landschapszorg: het stimuleren van het behoud, het herstel en de ontwikkeling van cultuurhistorische, fysisch-geografische en esthetische landschapswaarden en van typische landschapskenmerken waaronder kleine landschapselementen;
22° cultuurhistorisch landschap : een begrensde grondoppervlakte met een geringe dichtheid van bebouwing en een onderlinge samenhang waarvan de verschijningsvorm en de samenhang het resultaat zijn van natuurlijke processen en van maatschappelijke ontwikkelingen van algemeen belang wegens de erfgoedwaarde;
22° /1 datum van kennisgeving: tenzij een kennisgeving is gedaan met een beveiligde zending, worden ten aanzien van de geadresseerde de termijnen die beginnen te lopen vanaf een kennisgeving berekend:
a) als de kennisgeving is gedaan met een gewone brief: vanaf de derde werkdag die volgt op de dag waarop de brief aan de postdiensten overhandigd werd, tenzij de geadresseerde het tegendeel bewijst;
b) als de kennisgeving is gebeurd per e-mail: vanaf de datum van de verzending, tenzij de geadresseerde het tegendeel bewijst;
23° erfgoedelementen : de structurele en visuele componenten die de eigenheid van het onroerend erfgoed bepalen en die de waarden vormen die aan de grondslag liggen van een bescherming;
24° erfgoedkenmerk : typologie, stijl, cultuur, datering, materiaal, biologische soort, thema of ander kenmerk;
25° erfgoedlandschap : een gebied dat wegens de erfgoedwaarde overeenkomstig de geldende regelgeving opgenomen is in een ruimtelijk uitvoeringsplan op basis van een onroerenderfgoedrichtplan of vastgestelde inventaris;
26° erfgoedwaarde : de archeologische, architecturale, artistieke, culturele, esthetische, historische, industrieel-archeologische, technische waarde, ruimtelijk-structurerende, sociale, stedenbouwkundige, volkskundige of wetenschappelijke waarde waaraan onroerende goederen en de cultuurgoederen die er integrerend deel van uitmaken hun huidige of toekomstige maatschappelijke betekenis ontlenen;
27° gebruiker : de natuurlijke persoon of rechtspersoon die houder is van een zakelijk of persoonlijk recht, met uitsluiting van de eigenaar, blote eigenaar, erfpachthouder, opstalhouder of leasinggever;
27° /1 ...;
28° handelingen : werkzaamheden, wijzigingen of activiteiten met gevolgen voor erfgoedwaarden;
28° /1 ingreep in de bodem: elke wijziging van de eigenschappen van de ondergrond door de verwijdering of toevoeging van materie, de verhoging of verlaging van de grondwatertafel, of het samendrukken van de materialen waaruit de ondergrond bestaat. Voor de berekening van de totale oppervlakte van de ingreep in de bodem wordt rekening gehouden met de oppervlakte van de vergunningsplichtige werken of handelingen zoals opgenomen in de vergunningsaanvraag;
```

### flemish-heritage-government-decree-2014 p-1a8ad461cfc3f39bb19ef64e (cited by lk-e7be0308-f2fe-4804-9439-681f481e2220)

```text
De premienemer dient het beheersplan of het eindverslag van het voorafgaande onderzoek na oplevering van de opdracht in bij het agentschap en verzoekt schriftelijk of via het daarvoor voorziene digitale platform om de uitbetaling van de onderzoekspremie. Hij voegt ook de nodige betalingsbewijzen toe die aantonen dat de werkzaamheden of diensten die in aanmerking komen voor de premie volledig betaald zijn.
Als het beheersplan wordt goedgekeurd, of als vastgesteld wordt dat het voorafgaand onderzoek correct is uitgevoerd, gaat het agentschap over tot de uitbetaling van de onderzoekspremie.
Als de aanvraag tot uitbetaling onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag tot uitbetaling is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als de uitgevoerde werken of diensten niet worden aanvaard, wordt gemeld waarom de uitbetaling wordt geweigerd. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-1ed86bc489fcfbbe4bf57fa5 (context by lk-e7be0308-f2fe-4804-9439-681f481e2220)

```text
In de volgende gevallen wordt er geen premie voor buitensporige opgravingskosten toegekend voor archeologische opgravingen bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013:
1° het is een project in opdracht van de Vlaamse overheid, de Belgische staat, een federale instelling, een andere deelstaat, een provincie, autonoom provinciebedrijf, een provinciaal extern verzelfstandigd agentschap, een gemeente, een autonoom gemeentebedrijf, een intergemeentelijk samenwerkingsverband, een OCMW, een welzijnsvereniging, een sociale huisvestingsmaatschappij;
2° het is een project in opdracht van een nutsbedrijf of van een beheerder van distributienetten, -netwerken of infrastructuur voor openbare nutsvoorzieningen;
3° de opdrachtgever van het project behoort tot de vastgoedsector;
4° het is een project waarbij er een overeenkomst werd gesloten tot eigendomsovergang van een te bouwen, of in aanbouw zijnde huis of appartement, mits het huis of het appartement tot huisvesting of tot beroepsdoeleinden en huisvesting is bestemd en de koper of de opdrachtgever volgens de overeenkomst verplicht is vóór de voltooiing van het gebouw een of meer stortingen te doen.
```

### flemish-heritage-government-decree-2014 p-cf34630773a7a366b970c3f7 (context by lk-e8bc4ec6-e06b-4e0c-a1fa-e077b9c3eb52)

```text
De begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, verbindt zich ertoe om op elk moment, op eigen initiatief, ook buiten de rapporteringsdata en rapporteringsverplichtingen, vermeld in artikel 10.1.54 de Vlaamse overheid te informeren over dreigende afwijkingen ten opzichte van het toekenningsbesluit.
```

### flemish-heritage-government-decree-2014 p-094aa5d3b1d12073fa2f9e18 (cited by lk-e8bc4ec6-e06b-4e0c-a1fa-e077b9c3eb52)

```text
Het agentschap voert het toezicht uit op het gebruik van de werkingssubsidie, vermeld in artikel 10.1.44, en evalueert de subsidie op momenten die zijn vastgelegd in het toekenningsbesluit, vermeld in artikel 10.1.48.
Als het agentschap vaststelt dat de begunstigde de voorwaarden in de toekenningsbeslissing niet naleeft of de werkingssubsidie, vermeld in artikel 10.1.44, aanwendt voor andere doelstellingen dan waarvoor ze is toegekend conform het toekenningsbesluit, zal de subsidie integraal worden ingetrokken, worden nog niet uitbetaalde delen ingehouden en worden reeds uitbetaalde bedragen teruggevorderd.
Als de begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, geen verantwoording kan geven over een deel van die subsidie, betaalt het agentschap dat deel niet uit en vordert het agentschap de te veel uitbetaalde bedragen terug.
Als het totaal van de aangetoonde kosten in de stavingstukken lager is dan het totaal van de toegekende subsidies, wordt de werkingssubsidie, vermeld in artikel 10.1.44, met toepassing van dit besluit proportioneel verminderd ten opzichte van het totaal van de aangetoonde kosten, en worden te veel uitbetaalde bedragen teruggevorderd.
Het agentschap kan alle maatregelen nemen die het noodzakelijk acht om het toezicht en de evaluatie uit te voeren.
```

### flemish-heritage-government-decree-2014 p-1b1d244964c072d9c121ce92 (context by lk-e8bc4ec6-e06b-4e0c-a1fa-e077b9c3eb52)

```text
De opbouw van reserve met de werkingssubsidie, vermeld in artikel 10.1.44 van dit besluit, gebeurt conform artikel 72 van het besluit Vlaamse Codex Overheidsfinanciën van 17 mei 2019.
```

### flemish-heritage-government-decree-2014 p-372eff048513144bfb73cd84 (context by lk-e8bc4ec6-e06b-4e0c-a1fa-e077b9c3eb52)

```text
De werkingssubsidie, vermeld in artikel 10.1.44, kan toegekend worden voor een periode van minimaal een jaar en maximaal vijf jaar.
```

### flemish-heritage-government-decree-2014 p-9cf4d27a0f8726370bccb463 (context by lk-f523c730-4a8b-4d0a-b82d-b6f01cf85d0f)

```text
...
```

### flemish-heritage-government-decree-2014 p-529aad8212086a9a778037f1 (cited by lk-f523c730-4a8b-4d0a-b82d-b6f01cf85d0f)

```text
De erfgoedpremie kan worden aangevraagd volgens twee procedures:
1° de standaardprocedure, waarbij maximaal 250.000 euro, exclusief btw, van de aanvaarde kostenraming in aanmerking wordt genomen voor de berekening van de erfgoedpremie;
2° de procedure via oproep, waarbij de werkelijke, aanvaarde, kostenraming in aanmerking wordt genomen voor de berekening van de erfgoedpremie en waarbij de premienemer na toekenning ervan de werkzaamheden moet gunnen en de offertes moet indienen bij het agentschap.
```

### flemish-heritage-government-decree-2014 p-80513826d57eb928397caffd (cited by lk-f523c730-4a8b-4d0a-b82d-b6f01cf85d0f)

```text
De erfgoedpremie wordt berekend op basis van de aanvaarde kostenraming. Bij de standaardprocedure, vermeld in onderafdeling 8 en 9, wordt maximaal 250.000 euro, exclusief btw, van de aanvaarde kostenraming in aanmerking genomen.
De minister kan na mededeling aan de Vlaamse Regering beslissen om het maximale bedrag van de aanvaarde kostenraming, vermeld in het eerste lid, te verlagen. Het bedrag van de aanvaarde kostenraming kan niet lager zijn dan 50.000 euro, exclusief btw. De verlaging is van onbepaalde duur en geldt totdat de minister die opheft of wijzigt. Voor ontvankelijke premieaanvragen die ingediend zijn vóór de beslissing tot verlaging of wijziging, wordt het bedrag van de maximale aanvaarde kostenraming toegepast dat gold voor de verlaging of wijziging.
```

### flemish-heritage-government-decree-2014 p-ceb0692427a7f212f24e3c8b (context by lk-f523c730-4a8b-4d0a-b82d-b6f01cf85d0f)

```text
...
```

### flemish-heritage-government-decree-2014 p-c908f6d3e7f38c1ddeda3a96 (context by lk-f65f09fb-0177-49d6-b418-070033534d64)

```text
Gedurende de looptijd van een meerjarenpremieovereenkomst voor grote of langdurige werkzaamheden aan of in beschermde goederen of in erfgoedlandschappen kunnen geen andere erfgoedpremies toegekend worden voor de desbetreffende beschermde goederen of erfgoedlandschappen, of de delen ervan die het voorwerp vormen van de overeenkomst.
```

### flemish-heritage-government-decree-2014 p-ca68509b93467a8c320c3854 (cited by lk-f65f09fb-0177-49d6-b418-070033534d64)

```text
Als een erfgoedpremie van meer dan 50 % volgens de procedure via oproep of een onderzoekspremie of een premie op basis van een meerjarenpremieovereenkomst aangevraagd wordt, gelden de volgende bepalingen:
1° bij de aanstelling van ontwerpers en uitvoerders wordt minstens rekening gehouden met de volgende elementen:
a) de relevante studie- en beroepskwalificaties;
b) de algemene deskundigheid met betrekking tot de specifieke projectopdracht;
c) een vermelding van het gedeelte van de opdracht dat de ontwerper of uitvoerder minstens in eigen beheer zal uitvoeren;
2° de ontwerpopdracht houdende de opmaak van beheersplannen, de voorafgaande onderzoeken, en de werken of diensten aan beschermde goederen en erfgoedlandschappen wordt minstens gegund op basis van de volgende gunningscriteria:
a) een conceptnota, met omschrijving van de aanpak en de methodologie van de opdracht;
b) de aanpak inzake duurzaamheid;
c) de vermelding van welke diensten voor welk ereloon geleverd zullen worden;
d) als dat van toepassing is: de visie op de werfopvolging.
```

### flemish-heritage-government-decree-2014 p-5688819d0cb2218d1ff3f899 (context by lk-f65f09fb-0177-49d6-b418-070033534d64)

```text
In de meerjarenpremieovereenkomst wordt de fasering van het overheidsengagement en de termijn van indiening van het einddossier vastgelegd.
De Vlaamse Regering kan in de meerjarenpremieovereenkomst onder andere voorwaarden opleggen met betrekking tot:
1° de indiening van premiedossiers, met het oog op de periodieke uitbetaling van voorschotten, overeenkomstig de vastgelegde fasering;
2° het maximale bedrag dat jaarlijks in aanmerking kan worden genomen voor de berekening van de premie;
3° de rapportering over de voortgang van de beheersmaatregelen, werkzaamheden of diensten;
4° de publieke toegankelijkheid tijdens en na de uitvoering van de werken of diensten;
5° de uitvoering van het beheersplan.
De minister kan de voorwaarden nader omschrijven of uitbreiden.
```

### flemish-heritage-government-decree-2014 p-e0e66d658ac1d467a329734f (context by lk-f65f09fb-0177-49d6-b418-070033534d64, lk-f7b3fb8d-a5e1-41f7-9c30-e69637adbc8c, lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
5) muurbekledingen, textiel;
6) tuinen of parken met erfgoedwaarde en bomen;
7) meubilair, lambriseringen, tuin- en straatmeubilair;
8) heraldische wapens en symbolen;
9) glasramen;
10) smeedwerk;
11) archeologische ensembles of sites;
12) industrieel erfgoed met inbegrip van installaties, uitrustingsstukken en onderdelen;
13) cultuurgoederen;
b) beveiligingswerken tegen diefstal, brand en blikseminslag van beschermde monumenten en de cultuurgoederen die er integrerend deel van uitmaken;
11° /1 gezondheidsindex: het prijsindexcijfer dat berekend en benoemd wordt voor de toepassing van artikel 2, § 1, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van 's lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994;
11° /2 kerkenbeleidsplan: kerkenbeleidsplan vermeld in artikel 33/2 van het decreet van 7 mei 2004 betreffende de materiële organisatie en werking van de erkende erediensten;
12° kostenraming: een lijst met posten van de beoogde maatregelen, werkzaamheden en diensten, met aanduiding van de benodigde hoeveelheden en hun vermoedelijke kostprijs, al dan niet gebaseerd op de goedgekeurde lijst met forfaitaire werkzaamheden;
12° /1 ...;
12° /2 ...;
13° lokale beleidscyclus: de beleidscyclus van zes jaar die gekoppeld is aan de lokale bestuursperiode en die begint in het tweede jaar dat volgt op de lokale verkiezingen en eindigt op het einde van het jaar na de daaropvolgende verkiezingen;
14° meerwerken: de bijkomende werken of diensten die de vermoedelijke hoeveelheden die in de aanvaarde kostenraming worden vermeld, overschrijden;
14° /1 menselijke inhumatieresten: alle resten van personen die in de bodem of onder water worden aangetroffen, waarbij op de stoffelijke resten geen inwerking van vuur is opgetreden tussen het tijdstip van overlijden en de opname in de bodem of in het water;
15° minister: de Vlaamse minister, bevoegd voor het onroerend erfgoed;
16° ...;
```

### flemish-heritage-government-decree-2014 p-41a1f0bd522afebc50b1dc80 (cited by lk-f65f09fb-0177-49d6-b418-070033534d64, lk-f7b3fb8d-a5e1-41f7-9c30-e69637adbc8c, lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
16° /1 natuurdomein: een terrein als vermeld in artikel 2, punt 55°, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
16° /2 onderhoudslogboek: een overzicht van de maatregelen die zijn genomen om onroerend erfgoed of erfgoedlandschappen in goede staat te behouden, te verbeteren of te ontwikkelen. Het onderhoudslogboek toont aan dat het consequent wordt beheerd, fysisch gezond blijft of gunstig evolueert. Het onderhoudslogboek:
a) bevat regelmatige toestandsrapporten;
b) interageert, in voorkomend geval, met de beheersdoelstellingen geformuleerd in een goedgekeurd beheersplan, en de richtlijnen, eenmalige en terugkerende maatregelen en werkzaamheden die met het oog daarop zijn voorzien;
c) is, als er geen goedgekeurd beheersplan voorhanden is, het referentiedocument en bevat altijd een toestandsrapport dat is opgemaakt aan het begin van de periode waarover wordt gerapporteerd, en een actueel toestandsrapport;
d) omvat, in het geval van open erfgoed, indicatoren die specifiek inspelen op de erkenningsvoorwaarden voor open erfgoed;
17° onderwijsgebouw: een onroerend goed dat op grond van zijn onderwijsbestemming vrijgesteld is van de onroerende voorheffing;
18° onroerenderfgoedactoren: de betrokkenen en belanghebbenden bij de zorg voor het onroerend erfgoed op het grondgebied van de gemeente;
19° ontwerper: de natuurlijke persoon of rechtspersoon die het ontwerp maakt van de werkzaamheden of diensten aan of in beschermde goederen of in erfgoedlandschappen, en ze begeleidt en controleert of het beheersplan opmaakt;
20° open erfgoed: een beschermd goed of een erfgoedlandschap, dat geheel of gedeeltelijk opengesteld wordt en als zodanig is erkend door het agentschap;
21° post: een gedetailleerde omschrijving per onderdeel van de te leveren goederen, diensten en te verrichten werkzaamheden;
22° premienemer: elkeen die opdrachtgever is van de werken of diensten, voorafgaande onderzoeken of de opmaak van het beheersplan en die de kosten ervan draagt;
22° /1 premie voor buitensporige opgravingskosten: een premie ter financiering van de buitensporige directe kosten van de verplichte en al uitgevoerde archeologische opgraving, zoals opgenomen in de archeologienota of de nota waarvan akte is genomen ter uitvoering van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
23° premie voor archeologisch vooronderzoek met ingreep in de bodem: een premie ter financiering van verplicht uitgevoerd archeologisch vooronderzoek met ingreep in de bodem bij vergunningsplichtige ingrepen in de bodem zoals opgenomen in de toelating of in de archeologienota waarvan akte is genomen ter uitvoering van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
24° regulier onderhoud: de preventieve en periodieke onderhoudswerken, gericht op het duurzaam in goede staat houden van een goed, die geen vervanging of wijziging van materiaal en uitvoeringstechniek impliceren en die geen negatieve impact op de erfgoedwaarde en geen impact op de bodem hebben;
24° /1 terrein beheerd ten behoeve van het natuurbehoud: een terrein dat beheerd wordt conform de bepalingen van hoofdstuk IIIbis van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
25° toekenning: de officiële kennisgeving aan de premienemer van het ministerieel besluit waarbij het bedrag van de erfgoedpremie via oproep wordt vastgesteld;
25° /1 toestandsrapport: een rapport over de fysische staat van onroerend erfgoed of erfgoedlandschappen waaruit de vereiste beheersmaatregelen kunnen worden afgelezen. Een toestandsrapport kan evaluaties en beheersaanbevelingen bevatten. Het rapport wordt gestaafd met duidelijk beeldmateriaal;
26° uitvoerder: de natuurlijke persoon of rechtspersoon, die het beheer van of de werkzaamheden aan onroerend erfgoed en erfgoedlandschappen uitvoert;
27° voorafgaand onderzoek: elke vorm van voorbereidend onderzoek dat noodzakelijk is voor het kwaliteitsvolle beheer of de herwaardering van een beschermd goed of een erfgoedlandschap en waarvan verondersteld mag worden dat het buiten de gebruikelijke opdracht van een eventuele ontwerper valt, met inbegrip van de werkzaamheden die nodig zijn om dat onderzoek uit te voeren;
```

### flemish-heritage-government-decree-2014 p-9eab03632a41c60c0d8d7f41 (context by lk-f65f09fb-0177-49d6-b418-070033534d64, lk-f7b3fb8d-a5e1-41f7-9c30-e69637adbc8c, lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
27° /1 Vlaamse overheid: de Vlaamse overheid vermeld in artikel I.3, 1°, van het Bestuursdecreet van 7 december 2018;
28° ZEN-erfgoed: beschermde onroerende goederen, erfgoedlandschappen of zelfstandige onderdelen ervan, die geen doorslaggevend economisch nut kunnen hebben of waarvan het beheer geen doorslaggevend economisch nut genereert.
```

### flemish-heritage-government-decree-2014 p-f13496e837d563cc313653c0 (context by lk-f65f09fb-0177-49d6-b418-070033534d64)

```text
Na de controle van het einddossier legt het agentschap de definitieve bijdrage van het Vlaamse Gewest vast, overeenkomstig artikel 11.2.37 tot en met artikel 11.2.39 en gaat het over tot uitbetaling. Als op basis van deze controle blijkt dat de totale bijdrage van het Vlaamse Gewest lager ligt dan het oorspronkelijk geraamde bedrag, dan zal de bijdrage voor de laatste fase naar verhouding worden verminderd, of zullen eventueel te veel uitgekeerde bijdragen worden teruggevorderd.
De uiteindelijke bijdrage van het Vlaamse Gewest kan niet hoger liggen dan het bedrag dat bij de ondertekening van de meerjarenpremieovereenkomst werd overeengekomen.
Als de bijdrage van het Vlaamse Gewest wordt aangepast overeenkomstig dit artikel, wordt een afrekening schriftelijk of via het daarvoor voorziene digitale platform ter kennis gebracht van de premienemer.
```

### flemish-heritage-government-decree-2014 p-897e00855ef8e063928ba92d (cited by lk-f65f09fb-0177-49d6-b418-070033534d64)

```text
Na de kennisgeving van de toekenning van de erfgoedpremie via oproep dient de premienemer een gunningsdossier in bij het agentschap. Dat dossier omvat, als dat van toepassing is:
1° het bestek en de plannen waarop de inschrijvingen zijn gebaseerd, als de aanvraag, vermeld in artikel 11.2.28, is gewijzigd;
2° het toewijzingsbesluit, dat rekening houdt met de maatregelen ter bevordering van de kwaliteit, vermeld in afdeling 5;
3° de stedenbouwkundige vergunning of een omgevingsvergunning voor stedenbouwkundige handelingen en het verslag van de brandweer.
```

### flemish-heritage-government-decree-2014 p-88dd710a28962393d0a5e720 (context by lk-f65f09fb-0177-49d6-b418-070033534d64)

```text
De leidend ambtenaar van het agentschap bevestigt het bedrag van de erfgoedpremie of past het aan als het bedrag van de offerte op basis waarvan de werkzaamheden worden gegund, lager is dan de goedgekeurde kostenraming. Het bedrag van de erfgoedpremie wordt in dat geval herberekend op basis van de geselecteerde offerten.
```

### flemish-heritage-government-decree-2014 p-3265583087cc27982e4b2f8c (context by lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
De erkende onroerenderfgoedgemeente kan in een gemeentelijk reglement in vrijstellingen voorzien zoals vermeld in artikel 5.4.1, derde lid, 9° en artikel 5.4.2, vierde lid, 2°, van het Onroerenderfgoeddecreet van 12 juli 2013. Dat gemeentelijk reglement motiveert in het voormelde geval op basis van waarnemingen en wetenschappelijke argumenten welke percelen vrijgesteld worden omdat ze met hoge waarschijnlijkheid geen archeologische waarde hebben of waar op basis van waarnemingen en wetenschappelijke argumenten onderbouwd kan worden dat verder onderzoek van de aanwezige archeologische site en artefacten geen relevante kenniswinst oplevert. Het gemeentelijk reglement bevat in het voormelde geval ook een plan waarop die percelen nauwkeurig worden aangeduid.
De erkende onroerenderfgoedgemeente bezorgt aan het agentschap na de goedkeuring door de gemeenteraad:
1° het gemeentelijk reglement, vermeld in artikel 5.4.1, derde lid, 9°, van het Onroerenderfgoeddecreet van 12 juli 2013;
2° een geactualiseerde GIS-laag met een nauwkeurige aanduiding van alle vrijgestelde percelen binnen haar grondgebied.
Het agentschap maakt de geactualiseerde GIS-laag publiek toegankelijk op zijn website.
De gemeentelijke vrijstellingen gelden zodra ze publiek toegankelijk gemaakt zijn op een GIS-laag op de website van het agentschap.
```

### flemish-heritage-government-decree-2014 p-95941c6eabb820cc45d941a7 (cited by lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
De volgende handelingen aan of in beschermde monumenten kunnen niet worden aangevat zonder toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente:
1° het plaatsen, slopen, verbouwen of heropbouwen van een constructie;
2° het verwijderen, vervangen, wijzigen of verstevigen van constructieve elementen;
3° het verwijderen, vervangen of wijzigen van historische materialen en het toepassen van behandelingen met als doel de historische materialen te reinigen, te herstellen, te verduurzamen of te beschermen tegen verweer en aantasting;
4° het uitvoeren van de volgende werken aan het dak en de buitenmuren van constructies:
a) het verwijderen, vervangen of wijzigen van dakbedekking en gootconstructies;
b) het verwijderen van voegen en het hervoegen;
c) het aanbrengen, verwijderen, vervangen of wijzigen van de kleur, textuur of samenstelling van de afwerkingslagen;
d) het aanbrengen, verwijderen, vervangen of wijzigen van buitenschrijnwerken, deuren, ramen, luiken, poorten, inclusief de al dan niet figuratieve beglazing, beslag, hang- en sluitwerk;
e) het aanbrengen, verwijderen, vervangen of wijzigen van aard- en nagelvaste elementen, smeedijzer en beeldhouwwerk, inclusief nieuwe toevoegingen;
f) het aanbrengen, vervangen of wijzigen van opschriften, publiciteitsinrichtingen of uithangborden, met uitzondering van verkiezingspubliciteit en met uitzondering van publiciteitsinrichtingen, waarbij wordt bekendgemaakt dat het goed te koop of te huur is, op voorwaarde dat de totale maximale oppervlakte niet meer bedraagt dan 4 m²;
5° het uitvoeren van de volgende omgevingswerken:
a) het plaatsen of wijzigen van bovengrondse nutsvoorzieningen en leidingen;
b) het plaatsen of wijzigen van afsluitingen, met uitzondering van gladde schrikdraad en prikkeldraad ten behoeve van veekering;
c) het aanleggen, structureel en fundamenteel wijzigen of verwijderen van wegen en paden;
d) het vellen of beschadigen van bomen en struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan, en elke handeling die een wijziging van de groeiplaats en groeivorm van de bomen en de struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan tot gevolg kan hebben;
e) het aanleggen of wijzigen van verharding met een minimale gezamenlijke grondoppervlakte van 30 m² of het uitbreiden van bestaande verhardingen met minimaal 30 m², met uitzondering van verhardingen geplaatst binnen een straal van 30 meter rond een vergund of een vergund geacht gebouw;
f) het plaatsen of wijzigen van straatmeubilair, met uitzondering van niet-aard- en niet-nagelvaste elementen en verkeersborden vermeld in artikel 65 van het Koninklijk Besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg;
g) het aanleggen van sport- en spelinfrastructuur of parkeerplaatsen;
h) het structureel en fundamenteel wijzigen van de aanleg van tuinen of parken met erfgoedwaarde en begraafplaatsen.
```

### flemish-heritage-government-decree-2014 p-25031aee02581756effd238e (context by lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
De nota, opgemaakt overeenkomstig artikel 5.4.16 van het Onroerenderfgoeddecreet van 12 juli 2013, bevat, naast de gegevens, vermeld in het voormelde artikel, de volgende bijkomende gegevens:
1° de naam en het adres van de initiatiefnemer;
2° het erkenningsnummer van de erkende archeoloog;
3° de woonplaats of maatschappelijke zetel van de erkende archeoloog;
4° een gegeorefereerd plan waarop de betrokken percelen, de precieze plaats van het archeologisch vooronderzoek en de geplande werken nauwkeurig worden afgelijnd;
5° de aanleiding voor het archeologisch vooronderzoek;
6° de doelstellingen en de te beantwoorden onderzoeksvragen van het archeologisch vooronderzoek;
7° de uitvoeringswijze van het archeologisch vooronderzoek;
8° de naam van de andere personen dan de erkende archeoloog die bij het archeologisch vooronderzoek betrokken zijn;
9° de resultaten van het archeologisch vooronderzoek, overeenkomstig de bepalingen daarover in de code van goede praktijk;
10° de volgende gegevens van de zakelijkrechthouder en de gebruiker van het archeologisch ensemble dat het resultaat is van het archeologisch vooronderzoek:
a) de naam;
b) het adres of de maatschappelijke zetel;
11° de bewaarplaats van het archeologisch ensemble dat het resultaat is van het archeologisch vooronderzoek;
12° plannen, kaarten, tekeningen, foto's, lijsten, formulieren en ander illustratief materiaal, noodzakelijk voor een goed begrip van de archeologienota.
```

### flemish-heritage-government-decree-2014 p-49750c41df18e486690dea3e (cited by lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
Er is geen toelating vereist voor de uitvoering van handelingen aan of in beschermde goederen, als die handelingen uitdrukkelijk van toelating zijn vrijgesteld in een daarvoor opgestelde lijst die bij een overeenkomstig artikel 8.1.1 van het Onroerenderfgoeddecreet van 12 juli 2013 goedgekeurd beheersplan hoort.
Als een toelating vereist is voor de uitvoering van handelingen aan of in beschermde goederen die niet uitdrukkelijk van toelating zijn vrijgesteld in een daarvoor opgestelde lijst die bij een overeenkomstig artikel 8.1.1 of artikel 8.1.3 van het Onroerenderfgoeddecreet van 12 juli 2013 goedgekeurd beheersplan hoort, is een motivering die voortbouwt op het goedgekeurde beheersplan verplicht.
```

### flemish-heritage-government-decree-2014 p-7286bd402b1b79438f205a89 (context by lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
...
```

### flemish-heritage-government-decree-2014 p-1630428b25bdd5e30024f680 (context by lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
...
```

### flemish-heritage-government-decree-2014 p-fd3df827c718ed3bbcfbb248 (cited by lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
Er is geen toelating vereist voor het onmiddellijk nemen van passende consolidatie- en beveiligingsmaatregelen in geval van nood.
Er is geen toelating vereist voor de handelingen die zijn opgelegd in een waarschuwing als vermeld in artikel 10, §2, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, als voldaan is aan al de volgende voorwaarden:
1° de waarschuwing wordt gegeven door een toezichthouder van het agentschap, door een inspecteur Onroerend Erfgoed of door een toezichthouder van een erkende onroerenderfgoedgemeente, voor het grondgebied van die gemeente;
2° de handelingen worden uitgevoerd volgens de voorwaarden en termijnen die zijn bepaald in de waarschuwing;
3° de waarschuwing is nog niet ingetrokken en het voorwerp ervan is niet strijdig met publieke herstelmaatregelen als vermeld in artikel 2, 23°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, of beveiligingsmaatregelen als vermeld in artikel 2, 10°, van het voormelde decreet.
Er is geen toelating vereist voor de handelingen die zijn opgelegd in een aanmaning als vermeld in artikel 49 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, als voldaan is aan al de volgende voorwaarden:
1° de aanmaning wordt gegeven door een inspecteur Onroerend Erfgoed of een andere bevoegde herstelinstantie;
2° de handelingen worden uitgevoerd volgens de voorwaarden en termijnen die zijn bepaald in de aanmaning;
3° de aanmaning is nog niet ingetrokken en het voorwerp ervan is niet strijdig met publieke herstelmaatregelen als vermeld in artikel 2, 23°, van het voormelde decreet, of beveiligingsmaatregelen als vermeld in artikel 2, 10°, van het voormelde decreet.
```

### flemish-heritage-government-decree-2014 p-80c3fbcd1070b220773e85f6 (context by lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
Toezichthouders sturen een afschrift van hun processen-verbaal en verslagen van vaststelling naar het agentschap en de gemeente op het grondgebied waarvan de vaststellingen betrekking hebben.
Toezichthouders sturen een afschrift van de waarschuwing, vermeld in artikel 10, §2, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, naar het agentschap en de bevoegde herstelinstanties.
```

### flemish-heritage-decree-2013 p-dd1e8ee285a00447388ea706 (context by lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
...
```

### flemish-heritage-decree-2013 p-19d077540184f88d01393560 (cited by lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
§1. Het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 is, met inbegrip van hoofdstuk 10, afdeling 2, 3, 4, 6, 8, 9, 10, 11, 12 en 13, van toepassing op dit hoofdstuk.
In aanvulling van artikel 71, §2, derde lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 is de uitvoering van publieke herstel- en beveiligings-maatregelen vrijgesteld van de vergunningen, toelatingen of machtigingen die zijn ingesteld door dit decreet of de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009.
```

### flemish-heritage-decree-2013 p-58ea3c205f885b4950db4dc7 (context by lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
§2. De uitvoering van handelingen conform de maatregelen die zijn besloten in een herstelschikking, kan nooit leiden tot het verval van het recht om voor de voormelde handelingen een premie aan te vragen volgens de normaal geldende regels.
```

### flemish-heritage-government-decree-2014 p-a00944a7b917bb42dc35ae62 (context by lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
De minister kan richtlijnen vaststellen voor de uitvoering van het onderhoud en het gebruik van beschermde goederen.
```

### flemish-heritage-government-decree-2014 p-108654efafecca40f6170072 (cited by lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
Er is geen toelating vereist voor de uitvoering van regulier onderhoud van beschermde goederen.
```

### flemish-heritage-government-decree-2014 p-7b4cc0b156fd1fcdc9231c0c (context by lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
De zakelijkrechthouder en de gebruiker van als monument beschermd werkend industrieel erfgoed zijn verplicht zorg te dragen voor de instandhouding en het onderhoud ervan, ondermeer door:
1° de nodige maatregelen te nemen om de werking als werktuig te verzekeren;
2° de windvang voor windmolens en de watertoevoer van watermolens te vrijwaren;
3° het regelmatig in werking te stellen volgens de regels van de kunst. Met de werking wordt bedoeld het functioneren van het totale productieproces waar dat mogelijk is.
In het eerste lid wordt verstaan onder als monument beschermd werkend industrieel erfgoed: een beschermd monument waar een (semi-)industriële activiteit of een productieproces wordt uitgevoerd, of actieve machines of toestellen die mee beschermd zijn met een monument, een stads- of dorpsgezicht of een cultuurhistorisch landschap.
```

