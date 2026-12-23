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
  "seconds": 12.8,
  "detail": "run by the remote factory executor at ce29bdb9cd11a2a745613fac34d7a5d2a1d1378c"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.3,
  "detail": "run by the remote factory executor at ce29bdb9cd11a2a745613fac34d7a5d2a1d1378c"
 }
]
```

## lk-0b160003-a110-4e16-8016-00000000dacb

- inputSha256: `b997040b412e1b04f6cac26a057a5fe6cc3d8bcd54b0960ff184c37ce8acedd8`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-b372020f58867e622e9a5aab (context), flemish-heritage-government-decree-2014/p-f16daf121e88784c9277c1ae (cited), flemish-heritage-government-decree-2014/p-4316a6e3300c809ae3e128b7 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-576f7b8ec00a882e8d499a04 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-7dd6385670316275e32659bc (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-c21912fa6039338795468ed4 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-d371d3dc3db90efbb37f2f9c (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-5227b720824589aaaee1f0bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000dacb","kind":"financial","title":"Heritage project subsidy after a call (article 10.3.2): reduction for costs not justified within the period set by the agency","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f16daf121e88784c9277c1ae","versionId":"1542459","versionStart":"2026-04-15","quote":"§3. Het agentschap kan aan de begunstigde schriftelijk of via het daarvoor voorziene digitale platform op elk moment bijkomende verduidelijkingen of bewijsstukken van de gemaakte kosten vragen over het inhoudelijke en financiële eindrapport, vermeld in paragraaf 2, en de documenten die daarbij zijn gevoegd."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f16daf121e88784c9277c1ae","versionId":"1542459","versionStart":"2026-04-15","quote":"In het verzoek, vermeld in het eerste lid, bepaalt het agentschap de termijn waarin de begunstigde die verduidelijkingen of bewijstukken moet verstrekken. Als de aanvrager nalaat de gevraagde verduidelijkingen of stukken te verstrekken binnen de termijn vermeld in het verzoek kan de subsidie voor de niet-verantwoorde kosten verminderd worden."},{"id":"e3","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-7dd6385670316275e32659bc","quote":"Op projectoproepen voor een projectsubsidie als vermeld in artikel 10.3.6 van het Onroerenderfgoedbesluit van 16 mei 2014, die gelanceerd zijn vóór de datum van inwerkingtreding van dit besluit, zijn de regels die golden voorafgaand aan die datum van toepassing."},{"id":"e4","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-d371d3dc3db90efbb37f2f9c","quote":"Dit besluit treedt in werking op 15 april 2026."}],"actor":{"text":"The heritage agency, which asks; the beneficiary of a project subsidy granted after a call, who must provide","evidenceIds":["e1","e2"]},"action":{"text":"The agency may at any time ask the beneficiary, in writing or through the designated digital platform, for clarification or proof of costs concerning the final reports, and sets the period for the answer in the request. If the beneficiary does not provide them within that period, the subsidy may be reduced for the costs not justified.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The subsidy comes from a project call launched on or after 15 April 2026. A call launched before that date follows the rules that applied before it.","evidenceIds":["e3","e4"]}],"limitations":["Draft reading of archived Article 10.3.13. (Codex version 1542459; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","The text of these articles in force before 15 April 2026 is not archived, so the rule for calls launched before that date is UNKNOWN. The article does not name who decides on the reduction, and it says that the subsidy 'can' be reduced. The second sentence says 'aanvrager' (applicant) for the person who must answer; this is read as the beneficiary to whom the request is sent.","LR5 improvement 2026-12-23: after the Opus review claude-20261223-rv16a, the transitional rule of the decree of 3 April 2026 (articles 30 and 32) was added, and the title, actor and action now name the call subsidy and the period set in the request.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-0c201a87-3068-484f-9f62-e711e2b57bc3

- inputSha256: `08a4c24313fcee6870ac3cc68754ff83345bfc18746505ba4f58acf4ca273612`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-cba319dad494228b7a3cbef5 (context), flemish-heritage-government-decree-2014/p-798e391529c6e653609bad7b (cited), flemish-heritage-government-decree-2014/p-15d59917c630ae697df22b43 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0c201a87-3068-484f-9f62-e711e2b57bc3","kind":"deadline","title":"Heritage administrative restoration appeal","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"§1. De overtreder kan tegen een bestuurlijke herstelbeslissing waarin hem een publieke herstelmaatregel of inperkende maatregel wordt opgelegd, beroep aantekenen bij de minister als vermeld in artikel 98 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023. Het beroep heeft geen schorsend karakter."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"Het beroep, vermeld in het eerste lid, wordt binnen een vervaltermijn van twintig dagen vanaf de kennisgeving van de bestuurlijke herstelbeslissing ingediend via het maatregelenregister of met een beveiligde zending die gericht is aan de minister. Als de beroepsindiener gehoord wil worden, meldt die dat in het beroepschrift."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"Het beroepschrift voldoet op straffe van onontvankelijkheid aan de volgende voorwaarden:"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"1° het bevat de voor- en achternaam en de woonplaats van de beroepsindiener of de maatschappelijke benaming en de zetel van de beroepsindiener."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"2° de beroepsindiener of de raadsman van de beroepsindiener heeft het beroep ondertekend. Een schriftelijke machtiging wordt bijgevoegd, tenzij de raadsman ingeschreven is als advocaat of advocaat-stagiair;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"3° het vermeldt het voorwerp van het beroep, met een omschrijving van de ingeroepen argumenten;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"4° het bevat een kopie van de bestreden beslissing."},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"Als het beroep, vermeld in het eerste lid, wordt ingediend via het maatregelenregister, is de voorwaarde, vermeld in het derde lid, 4°, niet van toepassing."},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"Wanneer het beroepschrift niet voldoet aan de voorwaarden uit het derde lid, vraagt de minister met een beveiligde zending aan de beroepsindiener om het beroepschrift te regulariseren. De regularisatie gebeurt via het maatregelenregister of met een beveiligde zending binnen een termijn van 7 dagen na de kennisgeving van het regularisatieverzoek."}],"actor":{"text":"Offender subject to administrative public restoration or restrictive measure","evidenceIds":["e1","e2"]},"action":{"text":"May appeal to the minister within a lapse period of twenty days from notification of the decision, through the measures register or by secure delivery addressed to the minister. The appeal does not suspend the decision.","evidenceIds":["e1","e2"]},"conditions":[{"text":"On pain of inadmissibility, the notice of appeal: (1) states the appellant's first name, surname and home address, or company name and seat; (2) is signed by the appellant or their counsel, with a written authorisation unless the counsel is registered as an advocate or trainee advocate; (3) states the subject of the appeal and describes the arguments; and (4) contains a copy of the contested decision.","evidenceIds":["e3","e4","e5","e6","e7"]},{"text":"An appellant who wants to be heard says so in the notice of appeal.","evidenceIds":["e2"]}],"exceptions":[{"text":"A copy of the contested decision is not required if the appeal is filed through the measures register.","evidenceIds":["e8"]}],"timing":[{"text":"The appeal period of twenty days from notification is a lapse period: the right to appeal ends when it has passed.","evidenceIds":["e2"]},{"text":"If the notice does not meet the conditions, the minister asks by secure delivery for it to be put right. The appellant does so through the measures register or by secure delivery within 7 days after notification of that request.","evidenceIds":["e9"]}],"limitations":["Draft reading of archived Article 12.6.2. (Codex version 1538256; publisher start 2026-02-06T00:00:00, end unspecified). The publisher dates are not a verified effective period.","The article does not say how the days are counted. It also does not say what follows if the notice is not put right within 7 days; the conditions themselves apply on pain of inadmissibility. The minister's decision periods and the implied rejection in § 3 are not stated here.","LR5 improvement 2026-12-23: after the Opus review claude-20261223-rv16a, the admissibility conditions, the exception for filing through the register, the 7-day repair period and the effect of the lapse period were added from article 12.6.2, § 1.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-0f393d6f-36b7-4d03-85be-537160d11ef9

- inputSha256: `5a68ae6f900d93b626cefc6a1e8b18bce43444753debc89f1a8e3f756f3f1360`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-d1c40e98803deaf7add4df47 (context), flemish-heritage-government-decree-2014/p-75b805081738a7dd016d9f15 (cited), flemish-heritage-government-decree-2014/p-9c48b2235859a31d683b88d8 (context), flemish-heritage-government-decree-2014/p-92786868a0052424e84000c9 (context), flemish-heritage-government-decree-2014/p-85d41d0c735a9dffb9b88126 (cited), flemish-heritage-government-decree-2014/p-9a35cbd4771ae8af9758125d (context), flemish-heritage-government-decree-2014/p-f08b50d4fb362637d64f88e5 (context), flemish-heritage-government-decree-2014/p-20eeee870f79c3af01914d7e (cited), flemish-heritage-government-decree-2014/p-6fb5d991a06f3a0e0451095f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0f393d6f-36b7-4d03-85be-537160d11ef9","kind":"deadline","title":"Heritage depot subsidised under a cooperation agreement: yearly financial report on the subsidy by 30 April","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-75b805081738a7dd016d9f15","versionId":"1455995","versionStart":"2023-01-01","quote":"Het agentschap oefent het jaarlijkse toezicht uit op de aanwending van de subsidie en kan hiervoor alle initiatieven nemen die het nodig acht."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-75b805081738a7dd016d9f15","versionId":"1455995","versionStart":"2023-01-01","quote":"Met het oog op het toezicht, vermeld in het eerste lid, dient het erkende onroerenderfgoeddepot een financiële rapportering in bij het agentschap uiterlijk op 30 april."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-85d41d0c735a9dffb9b88126","versionId":"1255548","versionStart":"2015-01-01","quote":"een subsidie toekennen aan een erkend onroerenderfgoeddepot in het kader van een samenwerkingsovereenkomst."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-20eeee870f79c3af01914d7e","versionId":"1455989","versionStart":"2023-01-01","quote":"Om gesubsidieerd te worden in het kader van een samenwerkingsovereenkomst moet een onroerenderfgoeddepot voldoen aan de volgende voorwaarden:"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-20eeee870f79c3af01914d7e","versionId":"1455989","versionStart":"2023-01-01","quote":"1° het depot is erkend overeenkomstig artikel 3.4.7;"}],"actor":{"text":"Recognised heritage depot that receives a subsidy under a cooperation agreement","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Submits a financial report to the heritage agency by 30 April, for the agency's yearly supervision of the use of the subsidy.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The depot receives the subsidy for recognised heritage depots under a cooperation agreement (articles 10.1.15 and 10.1.17).","evidenceIds":["e1","e3","e4","e5"]}],"timing":[{"text":"No later than 30 April.","evidenceIds":["e2"]}],"limitations":["Draft reading of archived Article 10.1.26. (Codex version 1455995; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","The article does not say which period the report covers. A recognised depot without this subsidy does not owe this financial report under article 10.1.26; the yearly substantive report of article 3.4.11, 3°, is a separate duty of every recognised depot.","LR5 improvement 2026-12-23: after the Opus review claude-20261223-rv16a, the title, actor and conditions were limited to depots subsidised under a cooperation agreement, with articles 10.1.15 and 10.1.17 as evidence.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-0ffa9b86-08f3-4d37-bfd5-51bb4643692f

- inputSha256: `8d417889dae21150c9f93ae4826b4e5dbd0b038172f7ff58666f2612ccb9ff12`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-bf514198076aa2d8e7efceb0 (context), flemish-heritage-government-decree-2014/p-bf6b82922ffbc318adf3997a (cited), flemish-heritage-government-decree-2014/p-f08b50d4fb362637d64f88e5 (context), flemish-heritage-government-decree-2014/p-fc3ab7b818d2afec661cf9d9 (context), flemish-heritage-government-decree-2014/p-256275836e4157226e8ebedd (cited), flemish-heritage-government-decree-2014/p-46f7820c57c054bd45230458 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-31655195145a0f4e0b2e61b2 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-3cf81165dfd58070517cc72a (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-ef22941f26e87e0ccd86ac9a (context), flemish-heritage-local-policy-amendment-2022-09-02/p-01052bd88ec6c3463741d5b3 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-05a16f88647e86e770458410 (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-e9055295e3b7f4575b1199a8 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-4307bba4e6b3180e441d2cee (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-d4e0a5aac38050c91ea89027 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0ffa9b86-08f3-4d37-bfd5-51bb4643692f","kind":"deadline","title":"Intermunicipal heritage service subsidised under a cooperation agreement: yearly financial report on the subsidy by 30 April","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-bf6b82922ffbc318adf3997a","versionId":"1455987","versionStart":"2026-01-01","quote":"Het agentschap oefent het jaarlijkse toezicht uit op de aanwending van de subsidie en kan hiervoor alle initiatieven nemen die het nodig acht."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-bf6b82922ffbc318adf3997a","versionId":"1455987","versionStart":"2026-01-01","quote":"Met het oog op het toezicht, vermeld in het eerste lid, dient de erkende intergemeentelijke onroerenderfgoeddienst een financiële rapportering in bij het agentschap uiterlijk op 30 april."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-256275836e4157226e8ebedd","versionId":"1255534","versionStart":"2015-01-01","quote":"een subsidie toekennen aan een erkende intergemeentelijke onroerenderfgoeddienst in het kader van een samenwerkingsovereenkomst."},{"id":"e4","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-3cf81165dfd58070517cc72a","quote":"Tot 1 januari 2027 zijn op erkende intergemeentelijke onroerenderfgoeddiensten die zijn erkend vóór 1 januari 2026 of een lopende samenwerkingsovereenkomst hebben afgesloten vóór 1 januari 2026, de bepalingen met betrekking tot de erkenning en subsidiëring van intergemeentelijke onroerenderfgoeddiensten van toepassing zoals die golden op het moment van de erkenning of het afsluiten van de samenwerkingsovereenkomst."},{"id":"e5","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-05a16f88647e86e770458410","quote":"wordt de zinsnede \"voor 31 mei\" vervangen door de zinsnede \"uiterlijk op 30 april\"."},{"id":"e6","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-4307bba4e6b3180e441d2cee","quote":"a) artikel 11 tot en met 18 en artikel 46 tot en met 54 die in werking treden op 1 januari 2026;"}],"actor":{"text":"Recognised intermunicipal heritage service that receives a subsidy under a cooperation agreement","evidenceIds":["e1","e2","e3"]},"action":{"text":"Submits a financial report to the heritage agency by 30 April, for the agency's yearly supervision of the use of the subsidy.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The service receives the subsidy for recognised intermunicipal heritage services under a cooperation agreement.","evidenceIds":["e1","e3"]}],"exceptions":[{"text":"Until 1 January 2027, a service recognised before 1 January 2026, or with a running cooperation agreement concluded before that date, follows the subsidy rules that applied when it was recognised or concluded the agreement, not this text.","evidenceIds":["e4"]}],"timing":[{"text":"No later than 30 April. This date has been in the text since 1 January 2026; it replaced 'before 31 May'.","evidenceIds":["e2","e5","e6"]}],"limitations":["Draft reading of archived Article 10.1.12. (Codex version 1455987; publisher start 2026-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","The article does not say which period the report covers. The older versions of articles 10.1.10 and 10.1.12 are not archived as full text; only the replacement wording of the decree of 2 September 2022 was read. The exact reporting date for services under the transitional rule depends on when they were recognised or concluded the agreement and is UNKNOWN here.","LR5 improvement 2026-12-23: after the Opus review claude-20261223-rv16a, the transitional rule of article 92 of the decree of 2 September 2022 was added as an exception, and the actor was limited to services that receive the subsidy.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-122f2f2d-6bc9-49fe-bcbf-0a1c5c8166d7

- inputSha256: `b422ef4d9910431f9790d525e87f4f87590ae62f278b37e789694becd1545c91`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-798bdbf3d81c48168e9818bb (context), flemish-heritage-government-decree-2014/p-703e5af54f6932e46926809c (cited), flemish-heritage-government-decree-2014/p-bf514198076aa2d8e7efceb0 (context), flemish-heritage-government-decree-2014/p-fc3ab7b818d2afec661cf9d9 (context), flemish-heritage-government-decree-2014/p-256275836e4157226e8ebedd (cited), flemish-heritage-government-decree-2014/p-46f7820c57c054bd45230458 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-31655195145a0f4e0b2e61b2 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-3cf81165dfd58070517cc72a (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-ef22941f26e87e0ccd86ac9a (context), flemish-heritage-government-decree-2014/p-100a217b849bf0c86c184a95 (context), flemish-heritage-government-decree-2014/p-dc23f07574d91d4100cc3a14 (cited), flemish-heritage-government-decree-2014/p-23f7b6b1cba91cf89d82053b (context), flemish-heritage-local-policy-amendment-2022-09-02/p-8d3fc0bc3a7ad6aa5254d4c0 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-f1d86b3ab59316d60b44535f (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-4307bba4e6b3180e441d2cee (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-d4e0a5aac38050c91ea89027 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-122f2f2d-6bc9-49fe-bcbf-0a1c5c8166d7","kind":"financial","title":"Intermunicipal heritage service subsidy under a cooperation agreement: base amount of EUR 120,000 a year","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-703e5af54f6932e46926809c","versionId":"1455985","versionStart":"2026-01-01","quote":"De jaarlijkse subsidie bedraagt 120.000 euro en omvat personeelsmiddelen voor eigen personeel."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-256275836e4157226e8ebedd","versionId":"1255534","versionStart":"2015-01-01","quote":"een subsidie toekennen aan een erkende intergemeentelijke onroerenderfgoeddienst in het kader van een samenwerkingsovereenkomst."},{"id":"e3","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-3cf81165dfd58070517cc72a","quote":"Tot 1 januari 2027 zijn op erkende intergemeentelijke onroerenderfgoeddiensten die zijn erkend vóór 1 januari 2026 of een lopende samenwerkingsovereenkomst hebben afgesloten vóór 1 januari 2026, de bepalingen met betrekking tot de erkenning en subsidiëring van intergemeentelijke onroerenderfgoeddiensten van toepassing zoals die golden op het moment van de erkenning of het afsluiten van de samenwerkingsovereenkomst."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dc23f07574d91d4100cc3a14","versionId":"1456011","versionStart":"2023-01-01","quote":"Vanaf 1 januari 2028 wordt de subsidie vermeld in artikel 10.1.10 jaarlijks geïndexeerd aan de hand van het cijfer van de gezondheidsindex van de maand december van het jaar vóór de vastlegging van de subsidie met als basisindexcijfer het cijfer van de gezondheidsindex van december 2027."},{"id":"e5","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-f1d86b3ab59316d60b44535f","quote":"Vanaf 1 januari 2023 worden de subsidies vermeld in artikel 10.1.10 die worden toegekend op basis van samenwerkingsovereenkomsten die zijn afgesloten vóór 2026, jaarlijks geïndexeerd aan de hand van het cijfer van de gezondheidsindex van de maand december van het jaar voor de vastlegging van de subsidie met als basisindexcijfer het cijfer van de gezondheidsindex van december 2022."},{"id":"e6","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-4307bba4e6b3180e441d2cee","quote":"a) artikel 11 tot en met 18 en artikel 46 tot en met 54 die in werking treden op 1 januari 2026;"}],"actor":{"text":"Recognised intermunicipal heritage service subsidised under a cooperation agreement","evidenceIds":["e1","e2"]},"action":{"text":"Receives a yearly subsidy with a base amount of EUR 120,000, which includes staff funding for its own staff.","evidenceIds":["e1"]},"conditions":[{"text":"The minister grants the subsidy to a recognised intermunicipal heritage service under a cooperation agreement.","evidenceIds":["e2"]}],"exceptions":[{"text":"Until 1 January 2027, a service recognised before 1 January 2026, or with a running cooperation agreement concluded before that date, follows the subsidy rules that applied when it was recognised or concluded the agreement. EUR 120,000 is not established as the amount for those services.","evidenceIds":["e3"]}],"timing":[{"text":"The amount of EUR 120,000 has been in the text since 1 January 2026.","evidenceIds":["e1","e6"]},{"text":"From 1 January 2028 the subsidy is indexed every year on the health index of December of the year before the subsidy is committed, with December 2027 as base.","evidenceIds":["e4"]},{"text":"Subsidies granted under cooperation agreements concluded before 2026 are indexed every year from 1 January 2023, with the health index of December 2022 as base.","evidenceIds":["e5"]}],"quantities":[{"text":"EUR 120,000 a year, before any indexation.","evidenceIds":["e1","e4"]}],"limitations":["Draft reading of archived Article 10.1.10. (Codex version 1455985; publisher start 2026-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","The older versions of articles 10.1.10 and 10.1.12 are not archived as full text; only the replacement wording of the decree of 2 September 2022 was read. The amount for services under the transitional rule follows the earlier text and is UNKNOWN here. How article 90 (indexation of older agreements) and article 92 (transitional rule until 1 January 2027) of that decree work together after 1 January 2027 is not settled by the texts read.","The indexation of the heritage subsidies in article 10.1.43 was also recorded in lk-3e61e7b5-90b7-4a3b-839e-af70033f18ad. That record is being revised separately, so this record quotes article 10.1.43, third paragraph, itself and has no typed link to it.","LR5 improvement 2026-12-23: after the Opus review claude-20261223-rv16a, the transitional rule (article 92) and the indexation rules (article 10.1.43, third paragraph, and article 90 of the decree of 2 September 2022) were added, and EUR 120,000 is now stated as the base amount.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-21e5db3d-bbee-424c-831f-090c527c9160

- inputSha256: `262777a59ec2b4a92f4fe559e857e4f4b72db9701d38fedfba79771910176d4a`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-dfd527d85eb22ef07f06cfcd (cited), flemish-heritage-government-decree-2014/p-fcd64420a76bc80ae93d2bda (cited), flemish-heritage-government-decree-2014/p-605529a659812006b0cb54e0 (context), flemish-heritage-government-decree-2014/p-dc6ebc0dd3e5545dd9f1eda1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-21e5db3d-bbee-424c-831f-090c527c9160","kind":"deadline","title":"Heritage premium under the standard procedure: start within one year, or the premium lapses, with one possible extension","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fcd64420a76bc80ae93d2bda","versionId":"1413727","versionStart":"2020-12-15","quote":"De premienemer start op straffe van verval van de premie met de werken of diensten binnen een termijn van één jaar, die ingaat op de dag na de beslissing vermeld in artikel 11.2.20, eerste lid."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fcd64420a76bc80ae93d2bda","versionId":"1413727","versionStart":"2020-12-15","quote":"In uitzonderlijke omstandigheden en na uitdrukkelijke toestemming van het agentschap kan die termijn eenmalig verlengd worden met maximaal één jaar."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fcd64420a76bc80ae93d2bda","versionId":"1413727","versionStart":"2020-12-15","quote":"Daarvoor richt de premienemer vóór de termijn verstreken is, schriftelijk of via het daarvoor voorziene digitale platform een gemotiveerd verzoek aan het agentschap."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fcd64420a76bc80ae93d2bda","versionId":"1413727","versionStart":"2020-12-15","quote":"In geval van verval van de premie zoals vermeld in het eerste lid, kan de premienemer voor dezelfde werken of diensten geen nieuwe premie aanvragen gedurende een periode van een jaar, die ingaat op de dag na het verstrijken van de termijn van één jaar of de verlengde termijn vermeld in het eerste lid"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dfd527d85eb22ef07f06cfcd","versionId":"1413726","versionStart":"2020-12-15","quote":"De minister beslist na inhoudelijk akkoord van het agentschap met het premiedossier over de toekenning van de premie binnen een termijn van 120 dagen, die ingaat op de dag na de indiening van de aanvraag van een erfgoedpremie."},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dfd527d85eb22ef07f06cfcd","versionId":"1413726","versionStart":"2020-12-15","quote":"Als het premiedossier niet in aanmerking komt voor een erfgoedpremie volgens de standaardprocedure"}],"actor":{"text":"Beneficiary of a heritage premium under the standard procedure","evidenceIds":["e1","e5","e6"]},"action":{"text":"Start the works or services within one year, on pain of lapse of the premium.","evidenceIds":["e1"]},"conditions":[{"text":"The premium was granted by a decision under Article 11.2.20, first paragraph, in the standard procedure for heritage premiums.","evidenceIds":["e1","e5","e6"]}],"exceptions":[{"text":"In exceptional circumstances and with the explicit consent of the agency, the term can be extended once, by at most one year. The beneficiary sends the agency a reasoned request, in writing or through the designated digital platform, before the term has expired.","evidenceIds":["e2","e3"]}],"timing":[{"text":"One year beginning on the day after the decision under Article 11.2.20, first paragraph.","evidenceIds":["e1"]},{"text":"After lapse, the beneficiary may not apply for a new premium for the same works or services for one year from the day after the one-year term or the extended term expired.","evidenceIds":["e4"]}],"limitations":["Unreviewed research from archived Art. 11.2.21; version 1413727 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-20c98630f5e8c42b5c9dd62109c0a5ff. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","The rule stands in the subsection on the standard procedure (Articles 11.2.18 to 11.2.21). It is not stated for the heritage premium via call, whose articles contain no reference to this start term. The award decision is in lk-559fbc7d-6a80-42b9-9f31-c0d7914ed312 and the notice of the start in lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710.","The article does not define exceptional circumstances and sets no term for the decision on the extension. Negative scenario: a heritage premium granted via call does not lapse under this article.","LR5 improvement 2026-12-23: scope limited to the standard procedure, extension request quoted in full and the one-year bar on a new application after lapse added (review claude-20261223-rv16b, package lp-b66b36060381a050959c1fb3)."]}
```

## lk-220870bc-dd98-4463-8418-340da28c6e86

- inputSha256: `4d662dcb3f60b69989a8e83b2d47d1a373cfdc875f2eb4165e4259b9fa4e4e6f`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-78bc76eedd9c834497c1448d (context), flemish-heritage-government-decree-2014/p-3a22c9fe35168d6061fd595d (cited), flemish-heritage-government-decree-2014/p-96a7a86c085652d1ffc5e498 (context), flemish-heritage-government-decree-2014/p-8206755bd00c21209306e2af (context), flemish-heritage-government-decree-2014/p-1d4e1708303a07c48419d413 (cited), flemish-heritage-government-decree-2014/p-0fd1508f81da67b19dbf755f (context), flemish-heritage-government-decree-2014/p-9c48b2235859a31d683b88d8 (context), flemish-heritage-government-decree-2014/p-292410884955fab14f0c7f0c (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-220870bc-dd98-4463-8418-340da28c6e86","kind":"deadline","title":"Subsidised heritage municipality: yearly financial report on the use of the cooperation-agreement subsidy by 30 April","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3a22c9fe35168d6061fd595d","versionId":"1456008","versionStart":"2023-01-01","quote":"Het agentschap oefent het jaarlijkse toezicht uit op de aanwending van de subsidie en kan hiervoor alle initiatieven nemen die het nodig acht."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3a22c9fe35168d6061fd595d","versionId":"1456008","versionStart":"2023-01-01","quote":"Met het oog op het toezicht, vermeld in het eerste lid, dient de erkende onroerenderfgoedgemeente een financiële rapportering in bij het agentschap uiterlijk op 30 april."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1d4e1708303a07c48419d413","versionId":"1455999","versionStart":"2023-01-01","quote":"Om gesubsidieerd te worden in het kader van een samenwerkingsovereenkomst moet een gemeente erkend zijn overeenkomstig artikel 3.2.4."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-292410884955fab14f0c7f0c","versionId":"1455997","versionStart":"2023-01-01","quote":"een subsidie toekennen aan een erkende onroerenderfgoedgemeente in het kader van een samenwerkingsovereenkomst."}],"actor":{"text":"Recognised heritage municipality that receives a subsidy under a cooperation agreement","evidenceIds":["e1","e2","e4"]},"action":{"text":"Submit a financial report to the agency for its yearly supervision of the use of the subsidy.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The municipality receives a subsidy under a cooperation agreement. Recognition is a condition for that subsidy; the report serves the supervision of its use.","evidenceIds":["e1","e2","e3","e4"]}],"timing":[{"text":"By 30 April at the latest.","evidenceIds":["e2"]}],"limitations":["Draft reading of archived Article 10.1.40. (Codex version 1456008; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The subsidy condition follows from the purpose of the report (supervision of the use of the subsidy); the second paragraph itself names only the recognised municipality. The article does not say which financial year the report covers. The yearly report for the evaluation of the agreement (Article 10.1.41) is a separate duty.","Negative scenario: a recognised heritage municipality without a subsidy has no subsidy whose use can be supervised, so this record does not state a report duty for it.","LR5 improvement 2026-12-23: subsidy condition, purpose of the supervision and deadline made explicit (review claude-20261223-rv16b, package lp-b66b36060381a050959c1fb3)."]}
```

## lk-3d025e88-6a6d-4030-a982-7ca43277b72e

- inputSha256: `50094ce0c2550ac30a3e7f8495cd609197f0576b285d95d594369d1f2130aa35`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-88d1ea528aeab3aa6e4a394b (context), flemish-heritage-government-decree-2014/p-09a3ae04210ae970cfde3361 (cited), flemish-heritage-government-decree-2014/p-d1c40e98803deaf7add4df47 (context), flemish-heritage-government-decree-2014/p-92786868a0052424e84000c9 (context), flemish-heritage-government-decree-2014/p-85d41d0c735a9dffb9b88126 (cited), flemish-heritage-government-decree-2014/p-9a35cbd4771ae8af9758125d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3d025e88-6a6d-4030-a982-7ca43277b72e","kind":"financial","title":"Heritage depot subsidy base and adjustment criteria","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-09a3ae04210ae970cfde3361","versionId":"1455993","versionStart":"2023-01-01","quote":"De subsidie bevat personeelsmiddelen voor eigen personeel."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-09a3ae04210ae970cfde3361","versionId":"1455993","versionStart":"2023-01-01","quote":"De jaarlijkse basissubsidie bedraagt minstens 85.000 euro en wordt vermeerderd met een bedrag dat is gekoppeld aan de volgende criteria, met als referentiedatum 1 januari van het jaar waarin de ontvankelijke subsidieaanvraag is goedgekeurd:"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-09a3ae04210ae970cfde3361","versionId":"1455993","versionStart":"2023-01-01","quote":"1° het aantal inwoners, ingeschreven in het bevolkingsregister van de gemeenten die deel uitmaken van het gebied waar het onroerenderfgoeddepot zijn receptieve diensten verleent;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-09a3ae04210ae970cfde3361","versionId":"1455993","versionStart":"2023-01-01","quote":"2° de oppervlakte van het gebied waar het onroerenderfgoeddepot zijn receptieve diensten verleent;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-09a3ae04210ae970cfde3361","versionId":"1455993","versionStart":"2023-01-01","quote":"3° de grootte van de collectie."},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-09a3ae04210ae970cfde3361","versionId":"1455993","versionStart":"2023-01-01","quote":"De minister stelt de eenheidsprijzen per criterium vast."},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-85d41d0c735a9dffb9b88126","versionId":"1255548","versionStart":"2015-01-01","quote":"een subsidie toekennen aan een erkend onroerenderfgoeddepot in het kader van een samenwerkingsovereenkomst."}],"actor":{"text":"Recognised heritage depot that receives a subsidy under a cooperation agreement","evidenceIds":["e1","e2","e7"]},"action":{"text":"The yearly base subsidy is at least EUR 85,000, increased by an amount linked to the number of inhabitants and the area of the territory served and to the size of the collection. The subsidy includes staff funds for own personnel.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The minister sets the unit price per criterion.","evidenceIds":["e6"]}],"timing":[{"text":"Reference date for the criteria: 1 January of the year in which the admissible subsidy application is approved.","evidenceIds":["e2"]}],"quantities":[{"text":"Base: at least EUR 85,000 per year, before indexation.","evidenceIds":["e2"]},{"text":"Criteria: (1) inhabitants registered in the population registers of the municipalities in the territory where the depot provides its receptive services; (2) the area of that territory; (3) the size of the collection.","evidenceIds":["e3","e4","e5"]}],"limitations":["Draft reading of archived Article 10.1.24. (Codex version 1455993; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The ministerial decree with the unit prices per criterion is not archived, so the increase above EUR 85,000 is UNKNOWN and cannot be calculated.","The yearly indexation (Article 10.1.43, first paragraph) is in lk-c80a9f6e-c292-4ed7-a8f1-ff0d5b214e1c.","LR5 improvement 2026-12-23: reference date, third criterion and ministerial unit prices added with quotations; indexation record linked (review claude-20261223-rv16b, package lp-b66b36060381a050959c1fb3)."]}
```

## lk-3e2f16bf-0534-4688-98c1-b113d907d7c1

- inputSha256: `aabc3ecb4deb997e6720581d278d0bad2a037478bc17221f61cee3ecde607707`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-8c8a3b01de3da80c489e53c5 (context), flemish-heritage-government-decree-2014/p-318d73ecc59d95c4b2f64cc8 (cited), flemish-heritage-government-decree-2014/p-bd0d60ea34323f9a86625ceb (context), flemish-heritage-government-decree-2014/p-363ae16a99c394e6a4756bbe (context), flemish-heritage-government-decree-2014/p-5c209691b1bab3db6da76915 (cited), flemish-heritage-government-decree-2014/p-7edd32686a3277ee67592c08 (context), flemish-heritage-decree-2013/p-ebd1e5d501dd0751c2a0bbf4 (context), flemish-heritage-decree-2013/p-594963e020bc05018a7b2659 (cited), flemish-heritage-decree-2013/p-475cb2fe3aac6d5b45b67b93 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3e2f16bf-0534-4688-98c1-b113d907d7c1","kind":"exception","title":"Protected heritage: an exemption in an approved management plan also waives the municipal authorisation that follows from an established inventory","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-318d73ecc59d95c4b2f64cc8","versionId":"1455961","versionStart":"2023-01-01","quote":"Als voor handelingen aan een beschermd monument, cultuurhistorisch landschap, archeologische site of stads- en dorpsgezicht die zijn vrijgesteld zijn van toelating of melding in een goedgekeurd beheersplan als vermeld in artikel 8.1.4, § 1, eerste lid, 9°, van dit besluit ook een toelatingsplicht geldt omwille van een opname in een vastgestelde inventaris als vermeld artikel 4.1.1, eerste lid, 3° of 4°, van het Onroerenderfgoeddecreet van 12 juli 2013 is die handeling ook vrijgesteld van de toelating die voortvloeit uit de vaststelling."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-5c209691b1bab3db6da76915","versionId":"1361356","versionStart":"2019-01-01","quote":"9° in voorkomend geval een opsomming van de handelingen aan of in beschermde goederen die vrijgesteld zijn van toelating of melding;"},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-594963e020bc05018a7b2659","versionId":"1455621","versionStart":"2023-01-01","quote":"3° de inventaris van bouwkundig erfgoed;"},{"id":"e4","sourceId":"flemish-heritage-decree-2013","passageId":"p-594963e020bc05018a7b2659","versionId":"1455621","versionStart":"2023-01-01","quote":"4° de inventaris van landschappelijk erfgoed."},{"id":"e5","sourceId":"flemish-heritage-decree-2013","passageId":"p-594963e020bc05018a7b2659","versionId":"1455621","versionStart":"2023-01-01","quote":"voor handelingen aan bepaalde onroerende goederen die in de voormelde inventarissen opgenomen zijn toelatingsplichten opleggen."}],"actor":{"text":"Person carrying out acts on a protected monument, cultural-historical landscape, archaeological site or town or village view","evidenceIds":["e1"]},"action":{"text":"Needs no authorisation that follows from the established inventory for an act that an approved management plan exempts from authorisation or notification.","evidenceIds":["e1"]},"conditions":[{"text":"The act concerns a protected monument, a protected cultural-historical landscape, a protected archaeological site or a protected town or village view.","evidenceIds":["e1"]},{"text":"An approved management plan lists the act among the acts on or in protected property that are exempt from authorisation or notification (Article 8.1.4, § 1, first paragraph, point 9).","evidenceIds":["e1","e2"]},{"text":"The second authorisation duty exists because the property is in an established inventory of architectural heritage or of landscape heritage (Article 4.1.1, first paragraph, points 3 and 4, of the Heritage Decree), for which a recognised heritage municipality can impose authorisation duties.","evidenceIds":["e1","e3","e4","e5"]}],"limitations":["Draft reading of archived Article 4.2.5. (Codex version 1455961; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","Only the authorisation that follows from the inventory is waived. This article does not waive an environmental permit or any other permit, authorisation or notification.","Article 4.1.10/1, § 1, fourth paragraph, of the Heritage Decree separately provides that, within the boundaries of the protected property, only the authorisation or notification duties from the protection apply (read, not quoted here). How the two provisions overlap was not determined.","Negative scenario: a property that is only in an inventory and not protected does not fall under this exemption, even if a management plan exists for it.","LR5 improvement 2026-12-23: protection, management-plan listing and inventory conditions added, with the provisions they refer to; the reach towards other permits stated (review claude-20261223-rv16b, package lp-b66b36060381a050959c1fb3)."]}
```

## lk-44ea3271-b739-431b-a366-00cf24db1eda

- inputSha256: `ed2358c085a8ff35a87374943317f4eced8cef34d7805ecf013f37c01b674083`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-d57c3ca7742d064c053ee521 (context), flemish-heritage-government-decree-2014/p-a35230b04f132de00e46d92f (cited), flemish-heritage-government-decree-2014/p-8b57fbc51dc9ede74e036a45 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-44ea3271-b739-431b-a366-00cf24db1eda","kind":"financial","title":"Multi-year heritage premium extension","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-a35230b04f132de00e46d92f","versionId":"1413764","versionStart":"2020-12-15","quote":"Een meerjarenpremieovereenkomst kan eenmalig met maximaal 5 jaar verlengd worden door de Vlaamse Regering. De premienemer richt daartoe voor het verstrijken van de uitvoeringstermijn vermeld in de meerjarenpremieovereenkomst schriftelijk of via het daarvoor voorziene digitale platform een gemotiveerd verzoek aan het agentschap, samen met een aangepast premiedossier zoals vermeld in artikel 11.4.3, tweede lid"}],"actor":{"text":"Premium beneficiary, who makes the request; the Flemish Government, which can grant the extension","evidenceIds":["e1"]},"action":{"text":"The Flemish Government can extend a multi-year premium agreement once, by at most five years. To that end the beneficiary sends the agency a reasoned request, in writing or through the designated digital platform, together with an amended premium dossier as meant in Article 11.4.3, second paragraph.","evidenceIds":["e1"]},"timing":[{"text":"The request is sent before the execution period (uitvoeringstermijn) stated in the multi-year premium agreement expires.","evidenceIds":["e1"]}],"quantities":[{"text":"One extension, of at most five years.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived Article 11.4.5. (Codex version 1413764; publisher start 2020-12-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The execution period is not the same as other terms in the agreement, such as the term for the final dossier (Articles 11.4.6 and 11.4.12), which can end later. The article sets no term for the decision and gives no right to an extension.","Negative scenario: a request sent after the execution period but before the term for the final dossier is too late under this article.","LR5 improvement 2026-12-23: the term before which the request must be made identified as the execution period, with the form and addressee of the request and the deciding authority (review claude-20261223-rv16b, package lp-b66b36060381a050959c1fb3)."]}
```

## lk-4b6a3931-2a0c-420c-bd1f-ad5cca031ff6

- inputSha256: `0b84a88cdd0e5738bfe29c939b44f0bd400cd8012d6d45f6d0dea9fd4bf9feb5`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-5a9477eef7b5422f448b026e (context), flemish-heritage-government-decree-2014/p-0312a5e83c656965f9bcf6df (cited), flemish-heritage-government-decree-2014/p-93af13f9cfe0bdeea42077d5 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-31655195145a0f4e0b2e61b2 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-3cf81165dfd58070517cc72a (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-ef22941f26e87e0ccd86ac9a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4b6a3931-2a0c-420c-bd1f-ad5cca031ff6","kind":"financial","title":"Intermunicipal heritage subsidy municipal matching contribution","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0312a5e83c656965f9bcf6df","versionId":"1455981","versionStart":"2026-01-01","quote":"Om gesubsidieerd te worden in het kader van een samenwerkingsovereenkomst moet een intergemeentelijke onroerenderfgoeddienst:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0312a5e83c656965f9bcf6df","versionId":"1455981","versionStart":"2026-01-01","quote":"1° erkend zijn overeenkomstig artikel 3.3.5;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0312a5e83c656965f9bcf6df","versionId":"1455981","versionStart":"2026-01-01","quote":"2° aantonen dat de gemeenten die lid zijn van de intergemeentelijke onroerenderfgoeddienst gedurende de looptijd van de samenwerkingsovereenkomst jaarlijks gezamenlijk minstens eenzelfde bedrag als de Vlaamse subsidie bijdragen aan de werking van de intergemeentelijke onroerenderfgoeddienst."},{"id":"e4","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-3cf81165dfd58070517cc72a","quote":"Tot 1 januari 2027 zijn op erkende intergemeentelijke onroerenderfgoeddiensten die zijn erkend vóór 1 januari 2026 of een lopende samenwerkingsovereenkomst hebben afgesloten vóór 1 januari 2026, de bepalingen met betrekking tot de erkenning en subsidiëring van intergemeentelijke onroerenderfgoeddiensten van toepassing zoals die golden op het moment van de erkenning of het afsluiten van de samenwerkingsovereenkomst."}],"actor":{"text":"Intermunicipal heritage service","evidenceIds":["e1","e2","e3"]},"action":{"text":"To be subsidised under a cooperation agreement, must be recognised under Article 3.3.5 and demonstrate that its member municipalities together contribute, every year of the agreement, at least the same amount as the Flemish subsidy to the operation of the intermunicipal service.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Transitional rule (Article 92 of the Flemish Government decree of 2 September 2022): until 1 January 2027, a recognised intermunicipal heritage service that was recognised before 1 January 2026, or that concluded a still running cooperation agreement before 1 January 2026, stays under the recognition and subsidy provisions that applied when it was recognised or when the agreement was concluded. This record does not state those earlier provisions.","evidenceIds":["e4"]}],"limitations":["Draft reading of archived Article 10.1.3. (Codex version 1455981; publisher start 2026-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The earlier version of the recognition and subsidy provisions is not archived here, so its content is UNKNOWN. Article 92 does not say which moment counts for a service recognised before 2026 that concluded a new agreement in 2026; this is unresolved.","LR5 improvement 2026-12-23: transitional rule of Article 92 added; purpose of the contribution and link to the subsidy stated (review claude-20261223-rv16b, package lp-b66b36060381a050959c1fb3)."]}
```

## lk-4b7061ce-1e20-47db-91bf-c7077c9bbc57

- inputSha256: `e87f5995e854bafff59ab59d08126d8020c993b501727abf268574bcfa0f6c0b`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-09a3ae04210ae970cfde3361 (context), flemish-heritage-government-decree-2014/p-d1c40e98803deaf7add4df47 (cited), flemish-heritage-government-decree-2014/p-75b805081738a7dd016d9f15 (cited), flemish-heritage-government-decree-2014/p-9c48b2235859a31d683b88d8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4b7061ce-1e20-47db-91bf-c7077c9bbc57","kind":"financial","title":"Heritage depot annual advance and balance","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d1c40e98803deaf7add4df47","versionId":"1455994","versionStart":"2023-01-01","quote":"De subsidie wordt gedurende de looptijd van de samenwerkingsovereenkomst jaarlijks beschikbaar gesteld in de vorm van een voorschot en een saldo:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d1c40e98803deaf7add4df47","versionId":"1455994","versionStart":"2023-01-01","quote":"1° een voorschot van 80 % van het jaarlijkse subsidiebedrag wordt uitbetaald uiterlijk op 1 april van het lopende werkingsjaar;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d1c40e98803deaf7add4df47","versionId":"1455994","versionStart":"2023-01-01","quote":"2° een saldo van het jaarlijkse subsidiebedrag wordt uitbetaald na de uitvoering van het jaarlijks toezicht op de aanwending van de subsidie, vermeld in artikel 10.1.26, op basis van verantwoorde kosten."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-75b805081738a7dd016d9f15","versionId":"1455995","versionStart":"2023-01-01","quote":"Als er bij het jaarlijkse toezicht ernstige tekortkomingen worden vastgesteld, wordt het saldo niet of slechts gedeeltelijk uitbetaald."}],"actor":{"text":"Subsidised heritage depot, as recipient of the payments; the article does not name the paying authority","evidenceIds":["e1","e2","e3"]},"action":{"text":"Receives the yearly subsidy, during the term of the cooperation agreement, as an advance of 80% of the yearly amount and a balance on the basis of substantiated costs.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"If the yearly supervision finds serious shortcomings, the balance is not paid or only partly paid (Article 10.1.26, last paragraph).","evidenceIds":["e4"]}],"timing":[{"text":"Advance: by 1 April of the current operating year at the latest.","evidenceIds":["e2"]},{"text":"Balance: after the yearly supervision of the use of the subsidy under Article 10.1.26.","evidenceIds":["e3"]}],"quantities":[{"text":"Advance: 80% of the yearly subsidy amount.","evidenceIds":["e2"]}],"limitations":["Draft reading of archived Article 10.1.25. (Codex version 1455994; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The text does not define serious shortcomings and sets no date for the payment of the balance.","LR5 improvement 2026-12-23: refusal or reduction of the balance after serious shortcomings added; the recipient distinguished from the unnamed payer (review claude-20261223-rv16b, package lp-b66b36060381a050959c1fb3)."]}
```

## lk-4d016b45-4763-4d12-a10c-49e7f6586a48

- inputSha256: `ad052be38fd335d6ca546ab2814d7aa759c6b89b814461235a8fa6cb1b4901c0`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-703e5af54f6932e46926809c (context), flemish-heritage-government-decree-2014/p-bf514198076aa2d8e7efceb0 (cited), flemish-heritage-government-decree-2014/p-bf6b82922ffbc318adf3997a (cited), flemish-heritage-government-decree-2014/p-f08b50d4fb362637d64f88e5 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-31655195145a0f4e0b2e61b2 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-3cf81165dfd58070517cc72a (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-ef22941f26e87e0ccd86ac9a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4d016b45-4763-4d12-a10c-49e7f6586a48","kind":"financial","title":"Intermunicipal heritage service advance and balance","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-bf514198076aa2d8e7efceb0","versionId":"1455986","versionStart":"2026-01-01","quote":"De subsidie wordt gedurende de looptijd van de samenwerkingsovereenkomst jaarlijks beschikbaar gesteld in de vorm van een voorschot en een saldo:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-bf514198076aa2d8e7efceb0","versionId":"1455986","versionStart":"2026-01-01","quote":"1° een voorschot van 80 % van het jaarlijkse subsidiebedrag wordt uitbetaald uiterlijk op 1 april van het lopende werkingsjaar;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-bf514198076aa2d8e7efceb0","versionId":"1455986","versionStart":"2026-01-01","quote":"2° een saldo van het jaarlijkse subsidiebedrag wordt uitbetaald na de uitvoering van het jaarlijkse toezicht op de aanwending van de subsidie, vermeld in artikel 10.1.12, op basis van verantwoorde kosten."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-bf6b82922ffbc318adf3997a","versionId":"1455987","versionStart":"2026-01-01","quote":"Als er bij het jaarlijkse toezicht ernstige tekortkomingen worden vastgesteld, wordt het saldo niet of slechts gedeeltelijk uitbetaald."},{"id":"e5","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-3cf81165dfd58070517cc72a","quote":"Tot 1 januari 2027 zijn op erkende intergemeentelijke onroerenderfgoeddiensten die zijn erkend vóór 1 januari 2026 of een lopende samenwerkingsovereenkomst hebben afgesloten vóór 1 januari 2026, de bepalingen met betrekking tot de erkenning en subsidiëring van intergemeentelijke onroerenderfgoeddiensten van toepassing zoals die golden op het moment van de erkenning of het afsluiten van de samenwerkingsovereenkomst."}],"actor":{"text":"Subsidised intermunicipal heritage service, as recipient of the payments; the article does not name the paying authority","evidenceIds":["e1","e2","e3"]},"action":{"text":"Receives the yearly subsidy, during the term of the cooperation agreement, as an advance of 80% of the yearly amount and a balance on the basis of substantiated costs.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"If the yearly supervision finds serious shortcomings, the balance is not paid or only partly paid (Article 10.1.12, last paragraph).","evidenceIds":["e4"]},{"text":"Transitional rule (Article 92 of the Flemish Government decree of 2 September 2022): until 1 January 2027, a recognised intermunicipal heritage service that was recognised before 1 January 2026, or that concluded a still running cooperation agreement before 1 January 2026, stays under the recognition and subsidy provisions that applied when it was recognised or when the agreement was concluded. This record does not state those earlier provisions.","evidenceIds":["e5"]}],"timing":[{"text":"Advance: by 1 April of the current operating year at the latest.","evidenceIds":["e2"]},{"text":"Balance: after the yearly supervision of the use of the subsidy under Article 10.1.12.","evidenceIds":["e3"]}],"quantities":[{"text":"Advance: 80% of the yearly subsidy amount.","evidenceIds":["e2"]}],"limitations":["Draft reading of archived Article 10.1.11. (Codex version 1455986; publisher start 2026-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The text does not define serious shortcomings and sets no date for the payment of the balance.","The earlier version of the recognition and subsidy provisions is not archived here, so its content is UNKNOWN. Article 92 does not say which moment counts for a service recognised before 2026 that concluded a new agreement in 2026; this is unresolved.","LR5 improvement 2026-12-23: transitional rule of Article 92 added; refusal or reduction of the balance after serious shortcomings added; the recipient distinguished from the unnamed payer (review claude-20261223-rv16b, package lp-b66b36060381a050959c1fb3)."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### flemish-heritage-government-decree-2014 p-f16daf121e88784c9277c1ae (cited by lk-0b160003-a110-4e16-8016-00000000dacb)

```text
§3. Het agentschap kan aan de begunstigde schriftelijk of via het daarvoor voorziene digitale platform op elk moment bijkomende verduidelijkingen of bewijsstukken van de gemaakte kosten vragen over het inhoudelijke en financiële eindrapport, vermeld in paragraaf 2, en de documenten die daarbij zijn gevoegd.
In het verzoek, vermeld in het eerste lid, bepaalt het agentschap de termijn waarin de begunstigde die verduidelijkingen of bewijstukken moet verstrekken. Als de aanvrager nalaat de gevraagde verduidelijkingen of stukken te verstrekken binnen de termijn vermeld in het verzoek kan de subsidie voor de niet-verantwoorde kosten verminderd worden.
```

### flemish-heritage-government-decree-2014 p-4316a6e3300c809ae3e128b7 (context by lk-0b160003-a110-4e16-8016-00000000dacb)

```text
§4. De minister kan in de projectoproep de nadere regels bepalen over de uitbetaling van de subsidie en de berekening van het saldo, en de verplichte vermeldingen en documenten in het inhoudelijke eindverslag en het financiële eindrapport, vermeld in paragraaf 2.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-576f7b8ec00a882e8d499a04 (context by lk-0b160003-a110-4e16-8016-00000000dacb)

```text
Art. 29. Aan artikel 9 van hetzelfde besluit wordt een zesde lid toegevoegd, dat luidt als volgt:
"In afwijking van het eerste en tweede lid kan de samenwerkingsovereenkomst voor bijzondere opdrachten als vermeld in artikel 6, tweede lid van het decreet van 23 november 2023 specifieke subsidiepercentages en subsidiabele en niet-subsidiabele kosten bepalen.".
HOOFDSTUK 4. - Slotbepalingen
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-7dd6385670316275e32659bc (cited by lk-0b160003-a110-4e16-8016-00000000dacb)

```text
Art. 30. Op projectoproepen voor een projectsubsidie als vermeld in artikel 10.3.6 van het Onroerenderfgoedbesluit van 16 mei 2014, die gelanceerd zijn vóór de datum van inwerkingtreding van dit besluit, zijn de regels die golden voorafgaand aan die datum van toepassing.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-c21912fa6039338795468ed4 (context by lk-0b160003-a110-4e16-8016-00000000dacb)

```text
Art. 31. Ontvankelijke premieaanvragen op basis van het Varenderfgoedbesluit van 27 november 2015, ingediend vóór de datum van inwerkingtreding van dit besluit, worden behandeld conform de regels die golden voorafgaand aan die datum.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-d371d3dc3db90efbb37f2f9c (cited by lk-0b160003-a110-4e16-8016-00000000dacb)

```text
Art. 32. Dit besluit treedt in werking op 15 april 2026.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-5227b720824589aaaee1f0bc (context by lk-0b160003-a110-4e16-8016-00000000dacb)

```text
Art. 33. De Vlaamse minister, bevoegd voor het onroerend erfgoed, is belast met de uitvoering van dit besluit.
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

### flemish-heritage-government-decree-2014 p-d1c40e98803deaf7add4df47 (cited by lk-0f393d6f-36b7-4d03-85be-537160d11ef9, lk-3d025e88-6a6d-4030-a982-7ca43277b72e, lk-4b7061ce-1e20-47db-91bf-c7077c9bbc57)

```text
De subsidie wordt gedurende de looptijd van de samenwerkingsovereenkomst jaarlijks beschikbaar gesteld in de vorm van een voorschot en een saldo:
1° een voorschot van 80 % van het jaarlijkse subsidiebedrag wordt uitbetaald uiterlijk op 1 april van het lopende werkingsjaar;
2° een saldo van het jaarlijkse subsidiebedrag wordt uitbetaald na de uitvoering van het jaarlijks toezicht op de aanwending van de subsidie, vermeld in artikel 10.1.26, op basis van verantwoorde kosten.
```

### flemish-heritage-government-decree-2014 p-75b805081738a7dd016d9f15 (cited by lk-0f393d6f-36b7-4d03-85be-537160d11ef9, lk-4b7061ce-1e20-47db-91bf-c7077c9bbc57)

```text
Het agentschap oefent het jaarlijkse toezicht uit op de aanwending van de subsidie en kan hiervoor alle initiatieven nemen die het nodig acht.
Met het oog op het toezicht, vermeld in het eerste lid, dient het erkende onroerenderfgoeddepot een financiële rapportering in bij het agentschap uiterlijk op 30 april.
Met het oog op het toezicht, vermeld in het eerste lid, kan de minister nader bepalen welke kosten al dan niet in aanmerking komen voor subsidiëring.
Het agentschap brengt het erkende onroerenderfgoeddepot schriftelijk op de hoogte van de resultaten van het jaarlijkse toezicht.
Als er bij het jaarlijkse toezicht ernstige tekortkomingen worden vastgesteld, wordt het saldo niet of slechts gedeeltelijk uitbetaald.
```

### flemish-heritage-government-decree-2014 p-9c48b2235859a31d683b88d8 (context by lk-0f393d6f-36b7-4d03-85be-537160d11ef9, lk-220870bc-dd98-4463-8418-340da28c6e86, lk-4b7061ce-1e20-47db-91bf-c7077c9bbc57)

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

### flemish-heritage-government-decree-2014 p-92786868a0052424e84000c9 (context by lk-0f393d6f-36b7-4d03-85be-537160d11ef9, lk-3d025e88-6a6d-4030-a982-7ca43277b72e)

```text
Het agentschap beoordeelt de ontvankelijke subsidieaanvraag van de erkende intergemeentelijke onroerenderfgoeddienst en brengt daarover advies uit aan de minister.
```

### flemish-heritage-government-decree-2014 p-85d41d0c735a9dffb9b88126 (cited by lk-0f393d6f-36b7-4d03-85be-537160d11ef9, lk-3d025e88-6a6d-4030-a982-7ca43277b72e)

```text
De minister kan overeenkomstig de bepalingen van dit besluit en binnen de perken van de daarvoor bestemde kredieten op de begroting van de Vlaamse Gemeenschap een subsidie toekennen aan een erkend onroerenderfgoeddepot in het kader van een samenwerkingsovereenkomst.
```

### flemish-heritage-government-decree-2014 p-9a35cbd4771ae8af9758125d (context by lk-0f393d6f-36b7-4d03-85be-537160d11ef9, lk-3d025e88-6a6d-4030-a982-7ca43277b72e)

```text
De samenwerkingsovereenkomst heeft een looptijd van zes jaar.
De samenwerkingsovereenkomst vangt aan op 1 januari van het jaar dat volgt op het jaar waarin de subsidieaanvraag is goedgekeurd.
```

### flemish-heritage-government-decree-2014 p-f08b50d4fb362637d64f88e5 (context by lk-0f393d6f-36b7-4d03-85be-537160d11ef9, lk-0ffa9b86-08f3-4d37-bfd5-51bb4643692f, lk-4d016b45-4763-4d12-a10c-49e7f6586a48)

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

### flemish-heritage-government-decree-2014 p-20eeee870f79c3af01914d7e (cited by lk-0f393d6f-36b7-4d03-85be-537160d11ef9)

```text
Om gesubsidieerd te worden in het kader van een samenwerkingsovereenkomst moet een onroerenderfgoeddepot voldoen aan de volgende voorwaarden:
1° het depot is erkend overeenkomstig artikel 3.4.7;
2° het depot vervult een receptieve functie van gemeentegrensoverschrijdend belang;
3° het depot voldoet aan minstens een van de volgende voorwaarden:
a) het depot beschikt over een calamiteitennetwerk;
b) het depot heeft een interdisciplinaire werking;
c) het depot heeft een specifieke thematische werking.
Als de erkenning van een onroerenderfgoeddepot gedurende de looptijd van de samenwerkingsovereenkomst is ingetrokken overeenkomstig artikel 3.4.15 of 3.4.16, heeft het geen recht op een subsidie voor het jaar waarin de erkenning wordt ingetrokken en is het gehouden tot de onmiddellijke terugbetaling van de reeds uitbetaalde subsidie van het lopende jaar, overeenkomstig artikel 13, eerste lid, 1° , van de wet van 16 mei 2003 tot vaststelling van de algemene bepalingen die gelden voor de begrotingen, de controle op de subsidies en voor de boekhouding van de gemeenschappen en de gewesten, alsook voor de organisatie van de controle door het Rekenhof.
Als gedurende de looptijd van de samenwerkingsovereenkomst de receptieve functie van gemeentegrensoverschrijdend belang, vermeld in het eerste lid, 2°, vervalt door een fusie van de gemeente waar het erkende onroerenderfgoeddepot zich bevindt met een of meer gemeenten waarvoor het erkende onroerenderfgoeddepot een receptieve functie vervult, blijft de lopende samenwerkingsovereenkomst ongewijzigd gelden.
```

### flemish-heritage-government-decree-2014 p-6fb5d991a06f3a0e0451095f (context by lk-0f393d6f-36b7-4d03-85be-537160d11ef9)

```text
De aanvrager dient de subsidieaanvraag schriftelijk in bij het agentschap uiterlijk 15 januari van elk jaar.
De aanvrager kan de subsidieaanvraag gelijktijdig indienen met de aanvraag tot erkenning als onroerenderfgoeddepot, vermeld in artikel 3.4.3.
```

### flemish-heritage-government-decree-2014 p-bf514198076aa2d8e7efceb0 (cited by lk-0ffa9b86-08f3-4d37-bfd5-51bb4643692f, lk-122f2f2d-6bc9-49fe-bcbf-0a1c5c8166d7, lk-4d016b45-4763-4d12-a10c-49e7f6586a48)

```text
De subsidie wordt gedurende de looptijd van de samenwerkingsovereenkomst jaarlijks beschikbaar gesteld in de vorm van een voorschot en een saldo:
1° een voorschot van 80 % van het jaarlijkse subsidiebedrag wordt uitbetaald uiterlijk op 1 april van het lopende werkingsjaar;
2° een saldo van het jaarlijkse subsidiebedrag wordt uitbetaald na de uitvoering van het jaarlijkse toezicht op de aanwending van de subsidie, vermeld in artikel 10.1.12, op basis van verantwoorde kosten.
```

### flemish-heritage-government-decree-2014 p-bf6b82922ffbc318adf3997a (cited by lk-0ffa9b86-08f3-4d37-bfd5-51bb4643692f, lk-4d016b45-4763-4d12-a10c-49e7f6586a48)

```text
Het agentschap oefent het jaarlijkse toezicht uit op de aanwending van de subsidie en kan hiervoor alle initiatieven nemen die het nodig acht.
Met het oog op het toezicht, vermeld in het eerste lid, dient de erkende intergemeentelijke onroerenderfgoeddienst een financiële rapportering in bij het agentschap uiterlijk op 30 april.
Met het oog op het toezicht, vermeld in het eerste lid, kan de minister nader bepalen welke kosten al dan niet in aanmerking komen voor subsidiëring.
Het agentschap brengt de erkende intergemeentelijke onroerenderfgoeddienst schriftelijk op de hoogte van de resultaten van het jaarlijkse toezicht.
Als er bij het jaarlijkse toezicht ernstige tekortkomingen worden vastgesteld, wordt het saldo niet of slechts gedeeltelijk uitbetaald.
```

### flemish-heritage-government-decree-2014 p-fc3ab7b818d2afec661cf9d9 (context by lk-0ffa9b86-08f3-4d37-bfd5-51bb4643692f, lk-122f2f2d-6bc9-49fe-bcbf-0a1c5c8166d7)

```text
De minister stelt een wedstrijdreglement vast om de kandidaat voor deelname aan de Landschapsprijs van de Raad van Europa aan te wijzen.
```

### flemish-heritage-government-decree-2014 p-256275836e4157226e8ebedd (cited by lk-0ffa9b86-08f3-4d37-bfd5-51bb4643692f, lk-122f2f2d-6bc9-49fe-bcbf-0a1c5c8166d7)

```text
De minister kan overeenkomstig de bepalingen van dit besluit en binnen de perken van de daarvoor bestemde kredieten op de begroting van de Vlaamse Gemeenschap een subsidie toekennen aan een erkende intergemeentelijke onroerenderfgoeddienst in het kader van een samenwerkingsovereenkomst.
```

### flemish-heritage-government-decree-2014 p-46f7820c57c054bd45230458 (context by lk-0ffa9b86-08f3-4d37-bfd5-51bb4643692f, lk-122f2f2d-6bc9-49fe-bcbf-0a1c5c8166d7)

```text
De aanvrager kan de subsidieaanvraag gelijktijdig indienen met de aanvraag tot erkenning als intergemeentelijke onroerenderfgoeddienst, vermeld in artikel 3.3.3.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-31655195145a0f4e0b2e61b2 (context by lk-0ffa9b86-08f3-4d37-bfd5-51bb4643692f, lk-122f2f2d-6bc9-49fe-bcbf-0a1c5c8166d7, lk-4b6a3931-2a0c-420c-bd1f-ad5cca031ff6, lk-4d016b45-4763-4d12-a10c-49e7f6586a48)

```text
Artikel 91. ( 01/01/2023 - ... )
De bijkomende subsidiëring voor een intergemeentelijke onroerenderfgoeddienst vermeld in artikel 10.1.10, tweede lid, 3° van het Onroerenderfgoedbesluit van 16 mei 2014, zoals gewijzigd door het besluit van de Vlaamse Regering van 14 december 2018, vervalt vanaf het werkingsjaar dat een of meer onroerenderfgoedgemeenten binnen het werkingsgebied van de intergemeentelijke onroerenderfgoeddienst een subsidie ontvangen op basis van een samenwerkingsovereenkomst zoals vermeld in artikel 10.1.1, eerste lid, 1° van het Onroerenderfgoeddecreet van 12 juli 2013.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-3cf81165dfd58070517cc72a (cited by lk-0ffa9b86-08f3-4d37-bfd5-51bb4643692f, lk-122f2f2d-6bc9-49fe-bcbf-0a1c5c8166d7, lk-4b6a3931-2a0c-420c-bd1f-ad5cca031ff6, lk-4d016b45-4763-4d12-a10c-49e7f6586a48)

```text
Artikel 92. ( 01/01/2023 - ... )
Tot 1 januari 2027 zijn op erkende intergemeentelijke onroerenderfgoeddiensten die zijn erkend vóór 1 januari 2026 of een lopende samenwerkingsovereenkomst hebben afgesloten vóór 1 januari 2026, de bepalingen met betrekking tot de erkenning en subsidiëring van intergemeentelijke onroerenderfgoeddiensten van toepassing zoals die golden op het moment van de erkenning of het afsluiten van de samenwerkingsovereenkomst.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-ef22941f26e87e0ccd86ac9a (context by lk-0ffa9b86-08f3-4d37-bfd5-51bb4643692f, lk-122f2f2d-6bc9-49fe-bcbf-0a1c5c8166d7, lk-4b6a3931-2a0c-420c-bd1f-ad5cca031ff6, lk-4d016b45-4763-4d12-a10c-49e7f6586a48)

```text
Artikel 93. ( 01/01/2023 - ... )
Het decreet van 10 juni 2022 tot wijziging van het Onroerenderfgoeddecreet van 12 juli 2013, wat betreft de uitvoering van de visienota lokaal erfgoedbeleid en de toekenning van beboetingsbevoegdheid aan de gewestelijke beboetingsentiteit treedt in werking op 1 januari 2023, met uitzondering van artikel 2, 2°, artikel 41, 42, 44, 2°, artikel 45, 46, 2°, 47, 48, 49, 50, 51 en 52 die in werking treden tien dagen na de dag van de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-01052bd88ec6c3463741d5b3 (context by lk-0ffa9b86-08f3-4d37-bfd5-51bb4643692f)

```text
Artikel 52. ( 01/01/2026 - ... )
In artikel 10.1.11 van hetzelfde besluit worden de volgende wijzigingen aangebracht:
1° in punt 1° wordt de zinsnede "70%" vervangen door de zinsnede "80%";
2° in het punt 2° wordt het woord "toezicht" vervangen door de woorden "toezicht op de aanwending van de subsidie".
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-05a16f88647e86e770458410 (cited by lk-0ffa9b86-08f3-4d37-bfd5-51bb4643692f)

```text
Artikel 53. ( 01/01/2026 - ... )
In artikel 10.1.12, tweede lid van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 14 december 2018, wordt de zinsnede "voor 31 mei" vervangen door de zinsnede "uiterlijk op 30 april".
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-e9055295e3b7f4575b1199a8 (context by lk-0ffa9b86-08f3-4d37-bfd5-51bb4643692f)

```text
Artikel 54. ( 01/01/2026 - ... )
In artikel 10.1.13 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 14 december 2018, wordt tussen het eerste en het tweede lid een lid ingevoegd, dat luidt als volgt:
"De erkende intergemeentelijke onroerenderfgoeddienst bezorgt de volgende documenten aan het agentschap voor de evaluaties vermeld in het eerste lid:
1° een tussentijds inhoudelijk rapport;
2° een inhoudelijk eindrapport.".
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-4307bba4e6b3180e441d2cee (cited by lk-0ffa9b86-08f3-4d37-bfd5-51bb4643692f, lk-122f2f2d-6bc9-49fe-bcbf-0a1c5c8166d7)

```text
Artikel 94. ( 01/01/2023 - ... )
Dit besluit treedt in werking op 1 januari 2023, met uitzondering van:
a) artikel 11 tot en met 18 en artikel 46 tot en met 54 die in werking treden op 1 januari 2026;
b) artikel 80 tot en met 84 die in werking treden tien dagen na de dag van de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-d4e0a5aac38050c91ea89027 (context by lk-0ffa9b86-08f3-4d37-bfd5-51bb4643692f, lk-122f2f2d-6bc9-49fe-bcbf-0a1c5c8166d7)

```text
Artikel 95. ( 01/01/2023 - ... )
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

### flemish-heritage-government-decree-2014 p-703e5af54f6932e46926809c (cited by lk-122f2f2d-6bc9-49fe-bcbf-0a1c5c8166d7, lk-4d016b45-4763-4d12-a10c-49e7f6586a48)

```text
De jaarlijkse subsidie bedraagt 120.000 euro en omvat personeelsmiddelen voor eigen personeel.
```

### flemish-heritage-government-decree-2014 p-100a217b849bf0c86c184a95 (context by lk-122f2f2d-6bc9-49fe-bcbf-0a1c5c8166d7)

```text
Een erkende onroerenderfgoedgemeente kan een gemotiveerde aanvraag indienen om de samenwerkingsovereenkomst vervroegd te beëindigen. De aanvraag wordt schriftelijk ingediend bij het agentschap.
De minister neemt een beslissing over de aanvraag binnen een termijn van zestig dagen, die ingaat op de dag nadat de aanvraag is ingediend. Als de samenwerkingsovereenkomst vervroegd beëindigd wordt, loopt ze af op 31 december van het lopende jaar.
```

### flemish-heritage-government-decree-2014 p-dc23f07574d91d4100cc3a14 (cited by lk-122f2f2d-6bc9-49fe-bcbf-0a1c5c8166d7)

```text
Vanaf 1 januari 2023 wordt de subsidie vermeld in artikel 10.1.24, eerste lid jaarlijks geïndexeerd aan de hand van het cijfer van de gezondheidsindex van de maand december van het jaar vóór de vastlegging van de subsidie met als basisindexcijfer het cijfer van de gezondheidsindex van december 2022.
Vanaf 1 januari 2025 wordt de subsidie vermeld in artikel 10.1.38, eerste lid jaarlijks geïndexeerd aan de hand van het cijfer van de gezondheidsindex van de maand december van het jaar vóór de vastlegging van de subsidie met als basisindexcijfer het cijfer van de gezondheidsindex van december 2024.
Vanaf 1 januari 2028 wordt de subsidie vermeld in artikel 10.1.10 jaarlijks geïndexeerd aan de hand van het cijfer van de gezondheidsindex van de maand december van het jaar vóór de vastlegging van de subsidie met als basisindexcijfer het cijfer van de gezondheidsindex van december 2027.
```

### flemish-heritage-government-decree-2014 p-23f7b6b1cba91cf89d82053b (context by lk-122f2f2d-6bc9-49fe-bcbf-0a1c5c8166d7)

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

### flemish-heritage-local-policy-amendment-2022-09-02 p-8d3fc0bc3a7ad6aa5254d4c0 (context by lk-122f2f2d-6bc9-49fe-bcbf-0a1c5c8166d7)

```text
Artikel 89. ( 01/01/2023 - ... )
Onroerenderfgoedgemeenten die erkend zijn voor de inwerkingtreding van dit besluit of een erkenning aanvragen in 2023, stellen in afwijking van artikel 3.2.1, eerste lid, 10° binnen een jaar na de inwerkingtreding van dit besluit een gemeentelijke verbalisant onroerend erfgoed aan.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-f1d86b3ab59316d60b44535f (cited by lk-122f2f2d-6bc9-49fe-bcbf-0a1c5c8166d7)

```text
Artikel 90. ( 01/01/2023 - ... )
Vanaf 1 januari 2023 worden de subsidies vermeld in artikel 10.1.10 die worden toegekend op basis van samenwerkingsovereenkomsten die zijn afgesloten vóór 2026, jaarlijks geïndexeerd aan de hand van het cijfer van de gezondheidsindex van de maand december van het jaar voor de vastlegging van de subsidie met als basisindexcijfer het cijfer van de gezondheidsindex van december 2022.
```

### flemish-heritage-government-decree-2014 p-dfd527d85eb22ef07f06cfcd (cited by lk-21e5db3d-bbee-424c-831f-090c527c9160)

```text
De minister beslist na inhoudelijk akkoord van het agentschap met het premiedossier over de toekenning van de premie binnen een termijn van 120 dagen, die ingaat op de dag na de indiening van de aanvraag van een erfgoedpremie. Het agentschap heeft de delegatie om binnen dezelfde termijn te beslissen over de toekenning van premies tot en met 50.000 euro. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing, in voorkomend geval samen met de beslissing van het agentschap over de toelating voor de aangevraagde handelingen.
Als het premiedossier onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. De termijn vermeld in het eerste lid wordt geschorst tijdens de voormelde termijn voor het toevoegen van ontbrekende gegevens of documenten. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als het premiedossier niet in aanmerking komt voor een erfgoedpremie volgens de standaardprocedure of als de waarborgen voor een vakkundige uitvoering onvoldoende worden geacht, weigert het agentschap de aanvraag binnen een termijn van 120 dagen, die ingaat op de dag na de indiening van de aanvraag van een erfgoedpremie. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-fcd64420a76bc80ae93d2bda (cited by lk-21e5db3d-bbee-424c-831f-090c527c9160)

```text
De premienemer start op straffe van verval van de premie met de werken of diensten binnen een termijn van één jaar, die ingaat op de dag na de beslissing vermeld in artikel 11.2.20, eerste lid. In uitzonderlijke omstandigheden en na uitdrukkelijke toestemming van het agentschap kan die termijn eenmalig verlengd worden met maximaal één jaar. Daarvoor richt de premienemer vóór de termijn verstreken is, schriftelijk of via het daarvoor voorziene digitale platform een gemotiveerd verzoek aan het agentschap.
De premienemer brengt het agentschap minstens vijftien dagen op voorhand schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de start van de werken of diensten en van de vastgelegde uitvoeringstermijn.
In geval van verval van de premie zoals vermeld in het eerste lid, kan de premienemer voor dezelfde werken of diensten geen nieuwe premie aanvragen gedurende een periode van een jaar, die ingaat op de dag na het verstrijken van de termijn van één jaar of de verlengde termijn vermeld in het eerste lid
```

### flemish-heritage-government-decree-2014 p-605529a659812006b0cb54e0 (context by lk-21e5db3d-bbee-424c-831f-090c527c9160)

```text
Bij de uitbetaling van de erfgoedpremie volgens de standaardprocedure wordt alleen rekening gehouden met de werken of diensten die werkelijk en volgens de regels van de kunst en volgens de beslissing vermeld in artikel 11.2.20 uitgevoerd zijn, en die, in voorkomend geval, bewezen kunnen worden aan de hand van betalingsbewijzen.
```

### flemish-heritage-government-decree-2014 p-dc6ebc0dd3e5545dd9f1eda1 (context by lk-21e5db3d-bbee-424c-831f-090c527c9160)

```text
De aanvraag van een erfgoedpremie volgens de standaardprocedure kan gelijktijdig ingediend worden met de aanvraag van de toelating voor de geplande handelingen. Het agentschap stelt hiervoor op de website een gecombineerd aanvraagformulier ter beschikking. Een dergelijke gecombineerde aanvraag wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het agentschap.
In afwijking van artikel 6.3.5, eerste lid, wordt de behandelingstermijn van het agentschap verlengd tot 120 dagen.
In voorkomend geval stuurt het agentschap de aanvraag en de bijhorende documenten door naar de onroerenderfgoedgemeente binnen een termijn van vijf dagen, die ingaat op de dag na de indiening van de aanvraag.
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

### flemish-heritage-government-decree-2014 p-292410884955fab14f0c7f0c (cited by lk-220870bc-dd98-4463-8418-340da28c6e86)

```text
De minister kan overeenkomstig de bepalingen van dit besluit en binnen de perken van de daarvoor bestemde kredieten op de begroting van de Vlaamse Gemeenschap een subsidie toekennen aan een erkende onroerenderfgoedgemeente in het kader van een samenwerkingsovereenkomst.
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

### flemish-heritage-government-decree-2014 p-8c8a3b01de3da80c489e53c5 (context by lk-3e2f16bf-0534-4688-98c1-b113d907d7c1)

```text
Een erkende onroerenderfgoedgemeente kan een toelatingsplicht opleggen voor de volgende handelingen aan één of meerdere onroerende goederen in een vast te stellen inventaris als vermeld in artikel 4.1.1, eerste lid, 3° of 4°, van het Onroerenderfgoeddecreet van 12 juli 2013:
1° het uitvoeren van de volgende werken aan het dak en de buitenmuren van constructies:
a) het verwijderen, vervangen of wijzigen van dakbedekking en gootconstructies;
b) het wijzigen van de kleur van de afwerkingslagen;
c) het aanbrengen, verwijderen, vervangen of wijzigen van de textuur of samenstelling van de afwerkingslagen, inclusief het verwijderen van voegen en het hervoegen;
d) het aanbrengen, verwijderen, vervangen of wijzigen van buitenschrijnwerken, deuren, ramen, luiken, poorten, inclusief de al dan niet figuratieve beglazing, beslag, hang- en sluitwerk;
e) het aanbrengen, verwijderen, vervangen of wijzigen van aard- en nagelvaste elementen, smeedijzer en beeldhouwwerk, inclusief nieuwe toevoegingen;
2° het fundamenteel en structureel wijzigen van de aanleg van tuinen, parken en begraafplaatsen met erfgoedwaarde;
3° het uitvoeren van de volgende handelingen in het interieur :
a) het verwijderen, vervangen of wijzigen van plafonds, gewelven, vloeren, trappen, binnenschrijnwerk;
b) het verwijderen, vervangen of wijzigen van waardevolle interieurdecoratie.
```

### flemish-heritage-government-decree-2014 p-318d73ecc59d95c4b2f64cc8 (cited by lk-3e2f16bf-0534-4688-98c1-b113d907d7c1)

```text
Als voor handelingen aan een beschermd monument, cultuurhistorisch landschap, archeologische site of stads- en dorpsgezicht die zijn vrijgesteld zijn van toelating of melding in een goedgekeurd beheersplan als vermeld in artikel 8.1.4, § 1, eerste lid, 9°, van dit besluit ook een toelatingsplicht geldt omwille van een opname in een vastgestelde inventaris als vermeld artikel 4.1.1, eerste lid, 3° of 4°, van het Onroerenderfgoeddecreet van 12 juli 2013 is die handeling ook vrijgesteld van de toelating die voortvloeit uit de vaststelling.
```

### flemish-heritage-government-decree-2014 p-bd0d60ea34323f9a86625ceb (context by lk-3e2f16bf-0534-4688-98c1-b113d907d7c1)

```text
De aanvraag van een toelating als vermeld in artikel 4.1.10/1, § 1, van het Onroerenderfgoeddecreet van 12 juli 2013, wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente waar het onroerend goed ligt.
De aanvraag bevat minstens al de volgende elementen:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van de erkende onroerenderfgoedgemeente of via het daarvoor voorziene digitale platform;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen;
5° de vermelding van de vermoedelijke datum van het begin en het einde van de handelingen.
```

### flemish-heritage-government-decree-2014 p-363ae16a99c394e6a4756bbe (context by lk-3e2f16bf-0534-4688-98c1-b113d907d7c1)

```text
Een beheersplan kan een zelfstandig onderdeel van een onroerend erfgoed of erfgoedlandschap betreffen.
Een of meer zakelijkrechthouders of gebruikers kunnen een beheersplan laten indienen door een gevolmachtigde.
```

### flemish-heritage-government-decree-2014 p-5c209691b1bab3db6da76915 (cited by lk-3e2f16bf-0534-4688-98c1-b113d907d7c1)

```text
§ 1. Het beheersplan beoogt een betekenisvolle meerwaarde voor het onroerend erfgoed of het erfgoedlandschap of voor een zelfstandig onderdeel ervan en bevat ten minste de volgende elementen:
1° de identificatie en het kadasterplan met de afbakening van het onroerend erfgoed of erfgoedlandschap of het zelfstandig onderdeel ervan, waarvoor het beheersplan wordt opgesteld;
2° een historische nota, die op basis van geschreven of iconografische bronnen en van archeologische of natuurwetenschappelijke bevindingen of sporen een helder inzicht geeft in de totstandkoming en ontwikkeling van de afgebakende locatie tot de huidige toestand;
3° een inventarisatie van de erfgoedelementen binnen de afbakening en een toestandsrapport. De huidige toestand wordt geïllustreerd met recente plannen en foto's die een duidelijk beeld geven van de afgebakende locatie;
4° de situering en de beschrijving van de erfgoedwaarden en de juridische toestand van de afgebakende locatie, waarop het beheersplan betrekking heeft;
5° een onderbouwde visie, gebaseerd op de elementen vermeld in punt 1° tot en met 4°, op het beheer van de afgebakende locatie en de beheersdoelstellingen die eruit voortvloeien. Als de afgebakende locatie naast een beschermd stads- en dorpsgezicht, beschermd cultuurhistorisch landschap, erfgoedlandschap of een beschermde archeologische site ook afzonderlijk beschermde monumenten omvat en als het beheer daarvan impact heeft op het grotere beschermde geheel, dan moet het beheersplan ook een visie op het beheer van die beschermde monumenten bevatten ;
6° de opsomming en verantwoording van de concrete richtlijnen, eenmalige en terugkerende maatregelen en werkzaamheden die nodig zijn om de beoogde beheersdoelstellingen te bereiken;
7° een voorstel over hoe gerapporteerd wordt over de uitvoering van de richtlijnen, de maatregelen en de werkzaamheden, vermeld in punt 6° en over de realisatie van de beheersdoelstellingen, vermeld in punt 5°. Het voorstel houdt rekening met de rapportageverplichting, vermeld in artikel 8.1.8;
8° in voorkomend geval een identificatie van het ZEN-erfgoed;
9° in voorkomend geval een opsomming van de handelingen aan of in beschermde goederen die vrijgesteld zijn van toelating of melding;
10° als het beheersplan betrekking heeft op verschillende zakelijkrechthouders of gebruikers, een overzicht van hoe de participatie en communicatie over de opmaak van het beheersplan is verlopen.
De visie op het beheer, de beheersdoelstellingen en de richtlijnen, de maatregelen en de werkzaamheden is in voorkomend geval in overeenstemming met de geldende wet-, decreet- en regelgeving.
```

### flemish-heritage-government-decree-2014 p-7edd32686a3277ee67592c08 (context by lk-3e2f16bf-0534-4688-98c1-b113d907d7c1)

```text
§ 2. In voorkomend geval wordt in een afzonderlijk onderdeel van het beheersplan nader ingegaan op het concrete beheer en de optimalisatie van de locatie als open erfgoed overeenkomstig de voorwaarden vermeld in artikel 8.4.1. Als de locatie nog tot open erfgoed moet worden ontwikkeld, wordt dat afzonderlijk onderdeel uitgebreid met een duidelijk ontwikkelingstraject in functie van een erkenning als open erfgoed, waaruit blijkt dat na dat traject de locatie zal voldoen aan de erkenningsvoorwaarden vermeld in artikel 8.4.1.
Het beheersplan vermeldt in voorkomend geval de ingrepen die worden voorzien voor de verbeterde inhoudelijke of fysieke ontsluiting van het goed.
Als het aangewezen is om af te wijken van de openstellingsvoorwaarden, vermeld in artikel 11.2.11, § 1, 3°, wordt in dat onderdeel van het beheersplan een motivatie daarvoor opgenomen.
```

### flemish-heritage-decree-2013 p-ebd1e5d501dd0751c2a0bbf4 (context by lk-3e2f16bf-0534-4688-98c1-b113d907d7c1)

```text
De melding van het voornemen om een archeologisch onderzoek met ingreep in de bodem uit te voeren, gemeld overeenkomstig de bepalingen die golden voor de datum van de inwerkingtreding van dit artikel, en waarbij die melding niet werd geweigerd door het agentschap of in voorkomend geval de onroerenderfgoedgemeente, wordt gelijkgesteld met een toelating om een archeologisch vooronderzoek uit te voeren met ingreep in de bodem.
```

### flemish-heritage-decree-2013 p-594963e020bc05018a7b2659 (cited by lk-3e2f16bf-0534-4688-98c1-b113d907d7c1)

```text
De Vlaamse Regering kan de volgende inventarissen geheel of gedeeltelijk vaststellen:
1° de landschapsatlas;
2° de inventaris van archeologische zones;
3° de inventaris van bouwkundig erfgoed;
4° de inventaris van landschappelijk erfgoed.
De Vlaamse Regering kan de inventarissen, vermeld in het eerste lid, 3° en 4°, alleen vaststellen als die geen betrekking hebben op het grondgebied van een erkende onroerenderfgoedgemeente.
In afwijking van het eerste lid kan een erkende onroerenderfgoedgemeente voor het eigen grondgebied de inventarissen, vermeld in het eerste lid, 3° en 4°, geheel of gedeeltelijk vaststellen en voor handelingen aan bepaalde onroerende goederen die in de voormelde inventarissen opgenomen zijn toelatingsplichten opleggen. De Vlaamse Regering bepaalt een limitatieve lijst van mogelijke toelatingsplichtige handelingen zonder dat deze betrekking mogen hebben op de wijze van landbouwexploitatie en teeltkeuze.
Als de erkenning van de onroerenderfgoedgemeente wordt ingetrokken, vervallen de toelatingsplichten, vermeld in het derde lid, vanaf de dag die volgt op de dag van de bekendmaking van de intrekking van de erkenning van de onroerenderfgoedgemeente in het Belgisch Staatsblad.
```

### flemish-heritage-decree-2013 p-475cb2fe3aac6d5b45b67b93 (context by lk-3e2f16bf-0534-4688-98c1-b113d907d7c1)

```text
De Vlaamse Regering onderwerpt de vast te stellen inventaris aan een openbaar onderzoek van zestig dagen. Dat openbaar onderzoek wordt minstens op de volgende wijzen aangekondigd:
1° door een bericht op een duidelijk zichtbare plaats in elke gemeente waar een onroerend goed ligt, dat opgenomen is in de vast te stellen inventaris;
2° door een bericht op de website van elke gemeente waar een onroerend goed ligt, dat opgenomen is in de vast te stellen inventaris;
3° door een bericht in het Belgisch Staatsblad;
4° door een berichtgeving met een breed bereik in het Vlaamse Gewest;
5° door een bericht op de website van het agentschap te publiceren.
De berichten, vermeld in het eerste lid, bevatten minstens al de volgende informatie:
1° het voorwerp van het openbaar onderzoek;
2° de begin- en einddatum van het openbaar onderzoek;
3° de wijze waarop de inventaris geraadpleegd kan worden;
4° de wijze waarop opmerkingen en bezwaren over feitelijkheden kunnen worden ingediend.
Tijdens het openbaar onderzoek:
1° kan de inventaris, vermeld in het eerste lid, geraadpleegd worden;
2° kunnen opmerkingen en bezwaren over feitelijkheden worden ingediend.
De opmerkingen en bezwaren kunnen uiterlijk de laatste dag van de termijn die is opgenomen in het bericht, ingediend worden.
Er moet geen rekening worden gehouden met opmerkingen en bezwaren die te laat zijn ingediend.
De Vlaamse Regering wint over de inventaris en over de opmerkingen en bezwaren afkomstig van het openbaar onderzoek advies in bij de Vlaamse Commissie Onroerend Erfgoed. Dat advies wordt uitgebracht binnen een vervaltermijn van dertig dagen, die ingaat op de dag na de dag waarop de Vlaamse Commissie Onroerend Erfgoed de adviesvraag heeft ontvangen. Als deze termijn wordt overschreden, mag aan de adviesvereiste worden voorbijgegaan. De Vlaams Regering kan de termijn van dertig dagen één keer verlengen met dertig dagen op verzoek van de Vlaamse Commissie Onroerend Erfgoed.
De Vlaamse Regering beslist na het advies van de Vlaamse Commissie Onroerend Erfgoed over de vaststelling.
De Vlaamse Regering kan de nadere regels voor de vaststelling van de inventarissen, het openbaar onderzoek en het advies van de Vlaamse Commissie Onroerend Erfgoed bepalen.
```

### flemish-heritage-government-decree-2014 p-d57c3ca7742d064c053ee521 (context by lk-44ea3271-b739-431b-a366-00cf24db1eda)

```text
De Vlaamse Regering beslist op basis van het juryadvies vermeld in artikel 11.4.3, vierde lid uiterlijk op 1 oktober van respectievelijk het tweede of vierde jaar van de legislatuur welke projecten in aanmerking komen voor een meerjarenpremieovereenkomst. Het agentschap brengt de aanvragers schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-a35230b04f132de00e46d92f (cited by lk-44ea3271-b739-431b-a366-00cf24db1eda)

```text
Een meerjarenpremieovereenkomst kan eenmalig met maximaal 5 jaar verlengd worden door de Vlaamse Regering. De premienemer richt daartoe voor het verstrijken van de uitvoeringstermijn vermeld in de meerjarenpremieovereenkomst schriftelijk of via het daarvoor voorziene digitale platform een gemotiveerd verzoek aan het agentschap, samen met een aangepast premiedossier zoals vermeld in artikel 11.4.3, tweede lid
```

### flemish-heritage-government-decree-2014 p-8b57fbc51dc9ede74e036a45 (context by lk-44ea3271-b739-431b-a366-00cf24db1eda)

```text
De financiële bijdrage van het Vlaamse Gewest in het kader van een meerjarenpremieovereenkomst wordt berekend overeenkomstig de bepalingen van de erfgoedpremie via oproep met toepassing van de premiepercentages vermeld in afdeling 2, onderafdeling 5 van dit hoofdstuk, eventueel rekening houdend met het bedrag dat in de meerjarenpremieovereenkomst voor een jaarlijkse fase als maximale berekeningsbasis vermeld wordt.
```

### flemish-heritage-government-decree-2014 p-5a9477eef7b5422f448b026e (context by lk-4b6a3931-2a0c-420c-bd1f-ad5cca031ff6)

```text
De samenwerkingsovereenkomst heeft een looptijd van drie jaar of zes jaar.
De aanvrager dient de subsidieaanvraag schriftelijk in bij het agentschap uiterlijk op 15 januari van het eerste of het vierde jaar van de lokale beleidscyclus. In het eerste geval heeft de samenwerkingsovereenkomst een looptijd van zes jaar. In het tweede geval heeft de samenwerkingsovereenkomst een looptijd van drie jaar. De samenwerkingsovereenkomst vangt aan op 1 januari van het jaar dat volgt op het jaar waarin de subsidieaanvraag is goedgekeurd.
```

### flemish-heritage-government-decree-2014 p-0312a5e83c656965f9bcf6df (cited by lk-4b6a3931-2a0c-420c-bd1f-ad5cca031ff6)

```text
Om gesubsidieerd te worden in het kader van een samenwerkingsovereenkomst moet een intergemeentelijke onroerenderfgoeddienst:
1° erkend zijn overeenkomstig artikel 3.3.5;
2° aantonen dat de gemeenten die lid zijn van de intergemeentelijke onroerenderfgoeddienst gedurende de looptijd van de samenwerkingsovereenkomst jaarlijks gezamenlijk minstens eenzelfde bedrag als de Vlaamse subsidie bijdragen aan de werking van de intergemeentelijke onroerenderfgoeddienst.
Als de erkenning van een intergemeentelijke onroerenderfgoeddienst gedurende de looptijd van de samenwerkingsovereenkomst is ingetrokken overeenkomstig artikel 3.3.12 of 3.3.13, heeft hij geen recht op een subsidie voor het jaar waarin de erkenning wordt ingetrokken en is hij gehouden tot de onmiddellijke terugbetaling van de reeds uitbetaalde subsidie van het lopende jaar, overeenkomstig artikel 13, eerste lid, 1°, van de wet van 16 mei 2003 tot vaststelling van de algemene bepalingen die gelden voor de begrotingen, de controle op de subsidies en voor de boekhouding van de gemeenschappen en de gewesten, alsook voor de organisatie van de controle door het Rekenhof.
Als de samenstelling van een intergemeentelijke onroerenderfgoeddienst gedurende de looptijd van de samenwerkingsovereenkomst gewijzigd wordt als vermeld in artikel 3.3.17, blijft de lopende samenwerkingsovereenkomst ongewijzigd gelden.
```

### flemish-heritage-government-decree-2014 p-93af13f9cfe0bdeea42077d5 (context by lk-4b6a3931-2a0c-420c-bd1f-ad5cca031ff6)

```text
De subsidieaanvraag bevat minstens de volgende elementen:
1° een actueel onroerenderfgoedbeleidsplan. Dat onroerenderfgoedbeleidsplan richt zich op de volledige looptijd van de samenwerkingsovereenkomst en omvat ook een actuele omgevingsanalyse;
2° een meerjarenbegroting waarin alle verwachte kosten en opbrengsten van de erkende intergemeentelijke onroerenderfgoeddienst opgenomen zijn, met vermelding van de bijdragen van de gemeenten die ervan deel uitmaken, vermeld in artikel 10.1.3, eerste lid, 2° ;
3° een document waarin minstens al de volgende vragen worden beantwoord:
a) welke expertise binnen de erkende intergemeentelijke onroerenderfgoeddienst aanwezig is;
b) welke initiatieven voor draagvlakverbreding worden genomen;
c) in voorkomend geval, op welke wijze de ondersteuning van erkende onroerenderfgoedgemeenten binnen het werkingsgebied zal worden aangepakt.
Het agentschap stelt hiervoor een modelformulier ter beschikking op zijn website. Als de aanvrager gelijktijdig een erkenning als intergemeentelijke onroerenderfgoeddienst en een subsidie aanvraagt, voegt hij de elementen, vermeld in het eerste lid, bij het modelformulier, vermeld in artikel 3.3.3.
```

