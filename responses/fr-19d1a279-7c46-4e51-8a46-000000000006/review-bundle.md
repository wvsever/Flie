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
  "seconds": 8.7,
  "detail": "run by the remote factory executor at 1fcd0f86f95dc5ecb7dd0ef82795965f18ea656c"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.4,
  "detail": "run by the remote factory executor at 1fcd0f86f95dc5ecb7dd0ef82795965f18ea656c"
 }
]
```

## lk-261193a7-00e0-47cc-a040-54a927cfaccc

- inputSha256: `d2bed541d1367c0e4423a71c4447046e1c2718e28ccbdc559d08986c01642531`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999/p-086ec861b24246a8bd8064a6 (context), foreign-workers-act-1999/p-ac4635f9c9cf11d58d29efa7 (cited), foreign-workers-act-1999/p-8c702c801b37e52b62548619 (cited), foreign-workers-act-1999/p-17de30dafa592b7fe1c5fd10 (context), flemish-foreign-workers-amendment-2024-04-26-gazette/p-79f0f7668a59f1d4c16af349 (context), flemish-foreign-workers-amendment-2024-04-26-gazette/p-dfcdc5f09b1e6b0f24f24440 (cited), flemish-foreign-workers-amendment-2024-04-26-gazette/p-f3650ac01364fd62518bbbc8 (context), flemish-foreign-workers-amendment-2024-12-20/p-4772b98c8efc917e6930d370 (context), flemish-foreign-workers-amendment-2024-12-20/p-84d487f67eab8f1fb546a962 (cited), flemish-foreign-workers-amendment-2024-12-20/p-2c7a94324071413467302c5e (cited), flemish-foreign-workers-amendment-2024-12-20/p-dd93c4d1190dfdc98c4752b3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-261193a7-00e0-47cc-a040-54a927cfaccc","kind":"obligation","title":"Flemish chain liability (art. 12/4, version in force from the 2023 amendment): contractor liable for direct subcontractor's illegal employment unless written statement and due diligence","jurisdiction":"BE-VLG","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"wordt een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn rechtstreekse onderaannemer een inbreuk als vermeld in"},{"id":"e2","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"1� de aannemer en de intermediaire aannemer hebben een schriftelijke verklaring waarin hun rechtstreekse onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen"},{"id":"e3","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"2� de aannemer en de intermediaire aannemer betrachten bij de aanstelling van hun rechtstreekse onderaannemer de gepaste zorgvuldigheid"},{"id":"e4","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"1� de identificatie- en de contactgegevens van de rechtstreekse onderaannemer;"},{"id":"e5","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"Als de rechtstreekse onderaannemer niet ingaat op het verzoek om de informatiegegevens aan te brengen, brengen de aannemer en de intermediaire aannemer de sociaalrechtelijk inspecteurs daarvan onmiddellijk op de hoogte."},{"id":"e6","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"worden toch bestraft als ze voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt"},{"id":"e7","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"De geldboete wordt vermenigvuldigd met het aantal buitenlandse onderdanen op wie de inbreuk betrekking heeft. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen."},{"id":"e8","sourceId":"foreign-workers-act-1999","passageId":"p-8c702c801b37e52b62548619","quote":"(3)<DVR 2023-10-27/17, art. 6, 017; Inwerkingtreding : 01-01-2025>"},{"id":"e9","sourceId":"foreign-workers-act-1999","passageId":"p-8c702c801b37e52b62548619","quote":"worden een hoofdaannemer en een intermediaire aannemer, in het kader van een keten van onderaannemers, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als hun onrechtstreekse onderaannemer"},{"id":"e10","sourceId":"foreign-workers-act-1999","passageId":"p-8c702c801b37e52b62548619","quote":"als ze, voorafgaand aan de door hen gepleegde inbreuk, op de hoogte zijn van het feit dat hun onrechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt."},{"id":"e11","sourceId":"foreign-workers-act-1999","passageId":"p-8c702c801b37e52b62548619","quote":"1� de opdrachtgever, buiten het kader van een onderaanneming, als zijn aannemer een van de inbreuken, vermeld in"},{"id":"e12","sourceId":"flemish-foreign-workers-amendment-2024-04-26-gazette","passageId":"p-dfcdc5f09b1e6b0f24f24440","quote":"De volgende regelgevende teksten treden in werking op 1 januari 2025"},{"id":"e13","sourceId":"flemish-foreign-workers-amendment-2024-12-20","passageId":"p-84d487f67eab8f1fb546a962","versionId":"1521432","versionStart":"2024-12-31","quote":"wordt het jaartal “2025” vervangen door het jaartal “2026”"},{"id":"e14","sourceId":"flemish-foreign-workers-amendment-2024-12-20","passageId":"p-2c7a94324071413467302c5e","versionId":"1521433","versionStart":"2024-12-31","quote":"Dit besluit treedt in werking op 31 december 2024."}],"actor":{"text":"Contractor (outside a chain) or intermediate contractor (in a chain) whose direct subcontractor commits an offence of arts. 12/1, §1 or 12/2 or of art. 22, 1° of the decree of 15 October 2021; main and intermediate contractors and the principal for indirect subcontractors or their contractor when they knew.","evidenceIds":["e1","e9","e11"]},"action":{"text":"Is punished as if it committed the offence itself, unless it holds a written statement from its direct subcontractor that it does not and will not employ illegally staying third-country nationals and it exercised due diligence at appointment (having the subcontractor supply identification data and data on its foreign workers and self-employed, asking again for missing data and reporting a refusal immediately to the social inspectors).","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Main and intermediate contractors are liable for an indirect subcontractor's offence, and the principal for its contractor's, only if they knew beforehand.","evidenceIds":["e9","e10","e11"]}],"exceptions":[{"text":"Even with statement and due diligence, it is punished if it knew beforehand that its direct subcontractor employed illegally staying third-country nationals; knowledge may be proven by any means.","evidenceIds":["e6"]}],"timing":[{"text":"The 2023 wording (art. 6 of the decree of 27 October 2023) enters into force on 1 January 2026: art. 2 of the decree of 26 April 2024 first said 1 January 2025, and the decree of 20 December 2024 replaced that by 2026 before it took effect. Justel's footnote still gives 1 January 2025.","evidenceIds":["e8","e12","e13","e14"]}],"quantities":[{"text":"6 months to 3 years and/or EUR 600 to 6,000, multiplied per foreign national concerned, capped at 100 times the maximum.","evidenceIds":["e1","e7"]}],"limitations":["Research package rq-a10f6cc08d0d2c3bf99a7bd81385e6f3; Act of 30 April 1999 on the employment of foreign workers, Justel consolidated text (updated to 9 July 2026) with regional variants, Flemish variant of art. 12/4 (current version shown before the 'toekomstig recht' version).","Current applicability and effective period are unverified beyond the publisher's version metadata cited here; the authentic publication (Belgisch Staatsblad) was not read.","The archived Justel HTML contains legacy-encoded characters rendered as U+FFFD (and some numeric entities) by the extractor; quotes keep them exactly. Check the original with its declared encoding. The Flemish Region variant (Art. X_VLAAMS_GEWEST) is the text read; federal, Walloon and German-speaking variants differ. Justel prints a later 'TOEKOMSTIG RECHT' version adding the principal from 1 January 2026 (separate proposition). Which version applied on a given date depends on the conflicting start dates (open question Q-f3643870-6cd7-4451-992a-17dfcad015cf). Flie must never decide liability; it can only keep the statement and evidence the company records.","Second-reader check 2026-12-08: no claim changed. This is not the wording to apply today. In the later version in the same copy (passage p-17de30dafa592b7fe1c5fd10, not quoted here) footnote (4) dates the addition of the principal and the risk-sector limit from 1 January 2026. So the wording recorded here applied on its own during 2025 at most (if Justel's 1 January 2025 is right) or never (if art. 6 started on 1 January 2026, as art. 2 of the archived government decree of 26 April 2024 says). docs/open-questions-details.md records the question as closed on 6 December 2026 with 1 January 2026; the Gazette text of 4 June 2024 is still not archived. \"As if it committed the offence itself\" in the action is a paraphrase: the article sets its own penalty.","Update 8 December 2026: the Belgian Official Gazette of 4 June 2024 is now archived (excerpt `flemish-foreign-workers-amendment-2024-04-26-gazette`, PDF pages 33 to 36). As first published, art. 2 of the government decision of 26 April 2024 puts arts. 6 and 8, 2° of the decree of 27 October 2023 into force on 1 January 2025 (Dutch and French text), which matches Justel. The Vlaamse Codex shows art. 2 in a version starting 1 January 2026 that says 1 January 2026; no archived act explains that change. Open question Q-f3643870-6cd7-4451-992a-17dfcad015cf is reopened as a conflict between sources: the company's administrator sets the date it applies after consulting its own advisor; the default is the published text's 1 January 2025 (decision D-047877e9-2593-41f5-8123-bc55b8264a28). With the published date, the 2023 wording recorded here applied on its own during 2025.","Update 8 December 2026, later the same day: the conflict is settled. The Flemish government decree of 20 December 2024 (Gazette 10 January 2025, `flemish-foreign-workers-amendment-2024-12-20`, Codex Vlaanderen), art. 1, replaces \"2025\" by \"2026\" in art. 2 of the decree of 26 April 2024, in force 31 December 2024 (art. 2), because the reporting application would not be ready on 1 January 2025. The 1 January 2025 in the Gazette of 4 June 2024 is the original wording that never took effect; Justel's 1 January 2025 is out of date. The date is 1 January 2026 and Q-f3643870-6cd7-4451-992a-17dfcad015cf is closed again. From 1 January 2026 the later version naming the principal applies, so this 2023 wording never applied on its own.","No executable rule; empty collections do not imply absence of conditions, exceptions or timing."]}
```

## lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6

- inputSha256: `9a478a4024d23a1e9a70cff0d9f1ad101dae0d5984cb331b0c8d192d184750d6`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27/p-3f73265bba38a975990ac238 (context), programme-act-2006-12-27/p-39379c05d5e325b280478863 (cited), programme-act-2006-12-27/p-62418202d38e9469b65bb537 (context), programme-act-2006-12-27/p-e64b9a7ea280b2fc2c05d056 (context), programme-act-2006-12-27/p-6fdc9ccd29811a01a3e27779 (cited), programme-act-2006-12-27/p-e5b33c7758c2bc53eba3362a (cited), programme-act-2006-12-27/p-03792bb698542c5cca248282 (cited), programme-act-2006-12-27/p-483b8286f2733f901325bea1 (context), programme-act-2006-12-27/p-dbbbe3624ac733f12718dfd1 (context), programme-act-2006-12-27/p-dd8e00660d3be5c3fae0beae (cited), programme-act-2006-12-27/p-2447abbd8214799f21cc9463 (context), programme-act-2006-12-27/p-2580b30d47aef9daa76dee34 (context), programme-act-2006-12-27/p-ffd948d6158d0332701825ef (cited), programme-act-2006-12-27/p-94bf4ad3df8fccfbc363b83f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6","kind":"financial","title":"Programme Act (I) 2006 arts. 113 and 118-120 (Asbestos Fund): monthly flat-rate allowance for asbestos diseases with exposure in Belgium, EUR 10,000 capital for mesothelioma, survivors' capital and funeral costs; appeal within three months (from 1 April 2007)","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27","passageId":"p-39379c05d5e325b280478863","quote":"Het Asbestfonds heeft tot doel, onder de in dit hoofdstuk bepaalde voorwaarden, een vergoeding toe te kennen als schadeloosstelling voor de schade voortvloeiend uit een blootstelling aan asbest."},{"id":"e2","sourceId":"programme-act-2006-12-27","passageId":"p-6fdc9ccd29811a01a3e27779","quote":"Kunnen aanspraak maken op een tegemoetkoming door het Asbestfonds"},{"id":"e3","sourceId":"programme-act-2006-12-27","passageId":"p-6fdc9ccd29811a01a3e27779","quote":"mesothelioom;"},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-6fdc9ccd29811a01a3e27779","quote":"asbestose;"},{"id":"e5","sourceId":"programme-act-2006-12-27","passageId":"p-6fdc9ccd29811a01a3e27779","quote":"larynxkanker veroorzaakt door asbest;"},{"id":"e6","sourceId":"programme-act-2006-12-27","passageId":"p-6fdc9ccd29811a01a3e27779","quote":"longkanker veroorzaakt door asbest;"},{"id":"e7","sourceId":"programme-act-2006-12-27","passageId":"p-6fdc9ccd29811a01a3e27779","quote":"eierstokkanker veroorzaakt door asbest."},{"id":"e8","sourceId":"programme-act-2006-12-27","passageId":"p-e5b33c7758c2bc53eba3362a","quote":"De aanvragers moeten het bewijs leveren van de blootstelling in Belgi"},{"id":"e9","sourceId":"programme-act-2006-12-27","passageId":"p-e5b33c7758c2bc53eba3362a","quote":"Deze aanvragen worden schriftelijk of door middel van een elektronische techniek aan het Fonds gericht."},{"id":"e10","sourceId":"programme-act-2006-12-27","passageId":"p-03792bb698542c5cca248282","quote":"De tegemoetkoming is een maandelijkse forfaitaire rente die verschuldigd is vanaf de eerste dag van de maand waarin het bestaan van de erkende ziekte werd geobjectiveerd."},{"id":"e11","sourceId":"programme-act-2006-12-27","passageId":"p-03792bb698542c5cca248282","quote":"De schadeloosstelling kan evenwel niet eerder van start gaan dan de eerste dag van de vierde maand die voorafgaat aan de maand waarin de aanvraag werd ingediend."},{"id":"e12","sourceId":"programme-act-2006-12-27","passageId":"p-03792bb698542c5cca248282","quote":"wordt de maand volgend op de positieve beslissing een kapitaal van 10 000 euro gestort."},{"id":"e13","sourceId":"programme-act-2006-12-27","passageId":"p-03792bb698542c5cca248282","quote":"keert het Asbestfonds een vergoeding voor begrafeniskosten uit die overeenkomt met de werkelijke kosten, met een maximum van 1 000,00 euro"},{"id":"e14","sourceId":"programme-act-2006-12-27","passageId":"p-03792bb698542c5cca248282","quote":"beschikken de rechthebbenden over een termijn van zes maanden te rekenen van het overlijden van het slachtoffer om een aanvraag in te dienen"},{"id":"e15","sourceId":"programme-act-2006-12-27","passageId":"p-dd8e00660d3be5c3fae0beae","quote":"Het moet op straffe van verval binnen drie maanden na de betekening van de bestreden beslissing worden ingediend."},{"id":"e16","sourceId":"programme-act-2006-12-27","passageId":"p-ffd948d6158d0332701825ef","quote":"Dit hoofdstuk treedt in werking op 1 april 2007"},{"id":"e17","sourceId":"programme-act-2006-12-27","passageId":"p-03792bb698542c5cca248282","quote":"omgekeerd evenredig met de geleden schade verminderd."}],"actor":{"text":"Fedris, through the Asbestos Fund (Asbestfonds) set up within it, deciding on claims by persons suffering from an asbestos-related disease and their dependants.","evidenceIds":["e1","e2","e9"]},"action":{"text":"Grants compensation for damage from asbestos exposure: a monthly flat-rate allowance (rente) from the first day of the month in which the recognised disease was objectified, a one-off capital of EUR 10,000 in the month after a positive decision for mesothelioma, a capital for dependent survivors and a refund of funeral costs.","evidenceIds":["e1","e10","e12","e13"]},"conditions":[{"text":"The person suffers from mesothelioma, asbestosis, another disease designated by royal decree, or (since 1 June 2019 / 19 August 2022) asbestos-caused laryngeal, lung or ovarian cancer.","evidenceIds":["e3","e4","e5","e6","e7"]},{"text":"The applicant proves exposure to the asbestos risk in Belgium; the claim is filed in writing or electronically.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"For the diseases other than mesothelioma the monthly allowance is reduced in inverse proportion to the damage suffered, under criteria set by royal decree.","evidenceIds":["e17"]}],"timing":[{"text":"The allowance cannot start earlier than the first day of the fourth month before the month in which the application was filed.","evidenceIds":["e11"]},{"text":"Survivors of a victim who filed no application have six months from the death to apply (deaths after 31 March 2007).","evidenceIds":["e14"]},{"text":"An appeal to the labour court must be filed within three months of notification of the decision, on pain of forfeiture.","evidenceIds":["e15"]},{"text":"The chapter entered into force on 1 April 2007.","evidenceIds":["e16"]}],"quantities":[{"text":"EUR 10,000 capital for mesothelioma; funeral costs refunded up to EUR 1,000.00; allowance amounts are set by royal decree (not in this passage).","evidenceIds":["e12","e13"]}],"limitations":["Research package rq-fbf987722ea19012b386c1fe76c63551. Real articles: art. 113 (creation and purpose of the Asbestos Fund), art. 118 (diseases), art. 119 (application and proof of exposure), art. 120 (allowance, capital, survivors, funeral costs, indexation), art. 124 (appeal) and art. 133 (entry into force), all in Title IV, chapter VI.","Source: Justel consolidated Dutch text of the Programme Act (I) of 27 December 2006 (dossier 2006-12-27/30), text updated to 4 June 2024 (header of the archived copy); amendments after that date were not checked. It is legislation (an Act), so no generally-binding royal decree is involved. Amendments shown in the consolidated text include the Acts of 11 May 2007, 25 May 2017, 5 May 2019 (in force 1 June 2019), 28 February 2022 and 14 June 2022 (ovarian cancer, in force 19 August 2022) and the royal decree of 23 November 2017 (Fedris).","The monthly allowance amounts and the survivors' capital are fixed by royal decree, which is not archived; the benefits are indexed (art. 120 § 4). Not verified.","The extracted text renders accented characters and the section and degree signs as a replacement character; quotes keep it or stop before it, so article numbers such as 2° are partly paraphrased in the claims.","For Flie: this is a benefit paid by Fedris to victims, not an employer payment; relevant for construction companies only as context for asbestos exposure records and worker information. Employer contributions financing the Fund (art. 116) belong to another package.","Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-c76a76de-f1ba-43c6-a357-aa779370d306

- inputSha256: `cfe9045c3e1511e1a077a71b41e35441f439fc847e60f95f7b4d51011b3e28d6`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27/p-483b8286f2733f901325bea1 (context), programme-act-2006-12-27/p-67449a80ee99bd5ed5fc619f (cited), programme-act-2006-12-27/p-f75d55c62e8e2b079e2777b1 (cited), programme-act-2006-12-27/p-dbbbe3624ac733f12718dfd1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c76a76de-f1ba-43c6-a357-aa779370d306","kind":"financial","title":"Programme Act (I) 2006 arts. 121-122: Asbestos Fund compensation fully cumulable for mesothelioma, flat-rate reduction for other asbestos diseases when other compensation is received, and not counted as income for means-tested benefits","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27","passageId":"p-67449a80ee99bd5ed5fc619f","quote":"De tegemoetkoming van het Asbestfonds ten gunste van de slachtoffers van mestohelioom is volledig cumuleerbaar met elke andere uitkering die krachtens een Belgische of buitenlandse wetgeving wordt toegekend."},{"id":"e2","sourceId":"programme-act-2006-12-27","passageId":"p-67449a80ee99bd5ed5fc619f","quote":"maakt het voorwerp van een forfaitaire vermindering uitgedrukt in percentage van de tussenkomst van het Asbestfonds uit wanneer de slachtoffer van deze ziekte geniet van een schadeloosstelling"},{"id":"e3","sourceId":"programme-act-2006-12-27","passageId":"p-67449a80ee99bd5ed5fc619f","quote":"hetzij een schadevergoeding gestort in het kader van een gerechtelijke procedure of een dading door de onderneming verantwoordelijk voor de schade."},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-67449a80ee99bd5ed5fc619f","quote":"De Koning bepaalt de berekeningswijze van de in het tweede lid bedoelde forfaitaire vermindering."},{"id":"e5","sourceId":"programme-act-2006-12-27","passageId":"p-f75d55c62e8e2b079e2777b1","quote":"De tegemoetkoming van het Asbestfonds wordt niet in aanmerking genomen voor de bepaling van de inkomsten waarmee rekening wordt gehouden voor de toekenning van sociale prestaties afhankelijk van het inkomen"}],"actor":{"text":"Fedris (Asbestos Fund) when calculating compensation, and institutions granting means-tested social benefits.","evidenceIds":["e1","e5"]},"action":{"text":"Pays mesothelioma compensation in full alongside any other Belgian or foreign benefit; for the other asbestos diseases applies a flat-rate percentage reduction when the victim also receives compensation for the same condition; the Fund's payment is disregarded as income for means-tested benefits.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"The reduction applies where, for the same condition, the victim receives occupational-disease or work-accident compensation, sickness or invalidity benefits (Belgian or similar foreign schemes), public-sector absence pay, or damages paid in court proceedings or a settlement by the undertaking responsible for the damage.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"The percentage of the flat-rate reduction is set by royal decree.","evidenceIds":["e4"]}],"limitations":["Research package rq-fbf987722ea19012b386c1fe76c63551. Real articles: art. 121 (cumulation) and art. 122 (income disregard). Art. 121 was amended by the Acts of 5 May 2019 and 14 June 2022 to extend the reduction to the laryngeal, lung and ovarian cancers added to art. 118. The Dutch text spells 'mestohelioom'; the quote keeps the typo.","Source: Justel consolidated Dutch text of the Programme Act (I) of 27 December 2006 (dossier 2006-12-27/30), text updated to 4 June 2024 (header of the archived copy); amendments after that date were not checked. It is legislation (an Act), so no generally-binding royal decree is involved.","The royal decree setting the reduction percentage is not archived; not verified.","For Flie: background only. A settlement paid by the responsible undertaking reduces the Fund's allowance; no employer duty is created here.","Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-19502389-9964-4096-aa79-87a759e5f83c

- inputSha256: `6e0b08b3c92562982928d507eeaf347b42f5577f7ea562ff8a2416970ae08dc5`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-51a84a939bb93ef0be6dd53e (context), flemish-vlarem-ii-1995/p-e3e2f212336cc5af7e07b22e (cited), flemish-vlarem-ii-1995/p-d19519476fa43ea7b7859d92 (cited), flemish-vlarem-ii-1995/p-14f68a05ebbfc4eda9101c12 (context), flemish-vlarem-ii-1995/p-3242571d3cdc4d56eee8bb10 (context), flemish-vlarem-ii-1995/p-e69e5ce90cac69c18c5c68d3 (cited), flemish-vlarem-ii-1995/p-6443a96caf29a84e5a5ab3f1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-19502389-9964-4096-aa79-87a759e5f83c","kind":"obligation","title":"VLAREM II art. 5.2.4.1.9 §§ 5-6: asbestos-containing building material and other suitable asbestos waste may be landfilled without tests at a landfill for non-hazardous waste if stable and non-reactive and not put in cells for biodegradable waste; the receiving landfill or isolated cell accepts only such waste containing no hazardous substances other than bonded asbestos, covers it daily and before each compaction, sprinkles it when unpacked, allows no fibre-releasing work, keeps a plan of where asbestos lies after closure and restricts later use; under § 6 bonded-asbestos building waste may also go to category 1-type landfill parts with relaxed fitting-out conditions, asbestos cement without tests, and in plastic packaging that allows its content to be checked","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3e2f212336cc5af7e07b22e","versionStart":"2019-10-01","quote":"§ 5. Bouwmateriaal dat asbest bevat en ander geschikt asbestafval mogen zonder tests op stortplaatsen voor niet gevaarlijke afvalstoffen worden gestort wanneer ze in overeenstemming zijn met de bepalingen van artikel 6, c),i ii) van de EG-richtlijn 1999/31/EG die luiden als volgt :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3e2f212336cc5af7e07b22e","versionStart":"2019-10-01","quote":"1° het betreft stabiele, niet-reactieve gevaarlijke afvalstoffen met een uitlooggedrag dat gelijkwaardig is aan dat van de aanvaardingscriteria op stortplaatsen voor niet gevaarlijk afval;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3e2f212336cc5af7e07b22e","versionStart":"2019-10-01","quote":"3° deze gevaarlijke afvalstoffen worden niet gestort in cellen die zijn bestemd voor biologisch afbreekbare niet gevaarlijke afvalstoffen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3e2f212336cc5af7e07b22e","versionStart":"2019-10-01","quote":"1° het afval bevat geen andere gevaarlijke stoffen dan gebonden asbest, met inbegrip van door een bindmiddel gebonden of in kunststof verpakte asbestvezels;\n2° de stortplaats aanvaardt uitsluitend asbest bevattend bouwmateriaal en ander geschikt asbestafval; dat afval mag ook in een afzonderlijke cel van een stortplaats voor niet gevaarlijke afvalstoffen worden gestort, als die cel voldoende geïsoleerd is;\n3° om verspreiding van vezels te voorkomen, wordt het stortgebied dagelijks en voorafgaand aan elke verdichtingsbewerking met daartoe geëigend materiaal afgedekt en wordt het, als het afval niet is verpakt, regelmatig besprenkeld;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3e2f212336cc5af7e07b22e","versionStart":"2019-10-01","quote":"5° op de stortplaats/cel worden geen werkzaamheden uitgevoerd die het vrijkomen van vezels tot gevolg kunnen hebben (bv - het boren van gaten);\n6° na sluiting van de stortplaats/cel wordt een plattegrond van de locatie bewaard, waarop is aangegeven dat er asbestafval is gestort;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d19519476fa43ea7b7859d92","versionStart":"2019-10-01","quote":"§ 6. Afvalstoffen bestaande uit asbesthoudende bouwmaterialen waarbij asbestvezels in gebonden vorm aanwezig zijn, kunnen worden gestort op stortplaatsen of delen van stortplaatsen die beantwoorden aan de bepalingen voor categorie 1-stortplaatsen"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d19519476fa43ea7b7859d92","versionStart":"2019-10-01","quote":"in het geval van afvalstoffen bestaande uit asbestcement zijn de afvalstoffen aanvaardbaar zonder tests zoals bedoeld in artikel 5.2.4.1.7, § 3"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d19519476fa43ea7b7859d92","versionStart":"2019-10-01","quote":"mag het afval zowel in geval van afvalstoffen bestaande uit asbestcement, als in geval van andere asbesthoudende bouwmaterialen, worden aanvaard in een verpakking bestaande uit kunststof; de verpakking moet een vlotte controle van de inhoud ervan toelaten;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3e2f212336cc5af7e07b22e","versionStart":"2019-10-01","quote":"7° er worden passende maatregelen genomen om de mogelijkheden tot gebruik van de locatie na sluiting van de stortplaats te beperken teneinde te voorkomen dat mensen in contact met het afval komen."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3e2f212336cc5af7e07b22e","versionStart":"2019-10-01","quote":"4° uiteindelijk wordt de stortplaats/cel geheel afgedekt om verspreiding van vezels te voorkomen;"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3e2f212336cc5af7e07b22e","versionStart":"2019-10-01","quote":"2° ze moeten voldoen aan de relevante aanvaardingscriteria;"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e69e5ce90cac69c18c5c68d3","versionStart":"2019-10-01","quote":"§ 1. Onverminderd de bepalingen van artikel 5.2.4.1.2, § 1, kunnen, voorzover uitdrukkelijk bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, op een stortplaats van categorie 2, bedoeld in subrubriek 2.3.6, b).6), van de indelingslijst, ook gevaarlijke afvalstoffen worden gestort die beantwoorden aan de voorwaarden bepaald in dit artikel."}],"actor":{"text":"Operator of a landfill accepting asbestos-containing building material (subsection 5.2.4.1 on the acceptance of waste at landfills).","evidenceIds":["e1","e6"]},"action":{"text":"Accept bonded-asbestos building waste only under the listed conditions and manage the landfill or cell so that fibres do not spread.","evidenceIds":["e1","e4","e5","e9","e10"]},"conditions":[{"text":"The waste is stable, non-reactive hazardous waste with leaching behaviour equivalent to non-hazardous waste acceptance criteria, meets the relevant acceptance criteria and is not placed in cells for biodegradable non-hazardous waste.","evidenceIds":["e2","e11","e3"]},{"text":"The waste contains no hazardous substances other than bonded asbestos; the landfill or a sufficiently isolated cell accepts only asbestos building material and other suitable asbestos waste.","evidenceIds":["e4"]},{"text":"Hazardous waste meeting art. 5.2.4.1.9 may be landfilled at a category 2 landfill (subrubric 2.3.6, b), 6)) only as far as the environmental permit expressly provides, without prejudice to art. 5.2.4.1.2 § 1.","evidenceIds":["e12"]}],"exceptions":[{"text":"Under § 6, bonded-asbestos building waste may be landfilled in landfills or parts meeting category 1 provisions, with permit-relaxed fitting-out conditions; asbestos cement is acceptable without the tests of art. 5.2.4.1.7 § 3.","evidenceIds":["e6","e7"]},{"text":"By way of exception to the ban on landfilling construction plastics at inert-waste landfills, the asbestos waste may be accepted in plastic packaging that allows easy checking of the contents.","evidenceIds":["e8"]}],"timing":[{"text":"The area is covered daily and before each compaction; in the end the landfill or cell is covered completely; after closure a plan showing where asbestos waste lies is kept.","evidenceIds":["e4","e10","e5"]}],"limitations":["Archived Codex Vlaanderen plain-text VLAREM II (Flemish government decree of 1 June 1995), article version marked '(vanaf 2019-10-01)' with an open end in the archive's table of contents; whether this wording is still in force on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.","These are landfill acceptance and management rules for the landfill operator; they do not themselves impose packaging or transport duties on the contractor delivering the waste, which come from other rules (asbestos removal rules, VLAREMA, ADR) not read here.","§ 6 combines category 1 landfill provisions (with fitting-out and closure conditions, including financial security, that the permit may relax, while category 3 fitting-out conditions must in any case be met) with category 3 acceptance criteria; the exact scheme should be checked in the authentic text.","Research proposition rejected by Fable, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-25b1f61b-ba16-4536-b91b-5ceda4f5617b

- inputSha256: `ad1db7ef81132c59feb9a82bb2943b11cb00bb47ea0afbc9fb4c0f0da0347b4e`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-69e9b2cb1999c7f1260ef6d6 (context), wellbeing-at-work-code-2017/p-46ea56786f99c24dd80e85a9 (cited), wellbeing-at-work-code-2017/p-cf5ef35f1200c6b1839999de (cited), wellbeing-at-work-code-2017/p-078125df03800fbb177ac49e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-25b1f61b-ba16-4536-b91b-5ceda4f5617b","kind":"obligation","title":"Codex on well-being at work arts. VII.1-59 and VII.1-60: before vaccinating or testing, the vaccinating doctor asks whether the worker was recently vaccinated (asking for a medical statement of type and date) and checks contra-indications, and schedules vaccinations according to each vaccine's timetable so immunisation is valid","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-46ea56786f99c24dd80e85a9","quote":"de betrokken werknemers vragen of zij onlangs geen inenting hebben ondergaan"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-46ea56786f99c24dd80e85a9","quote":"zich ervan vergewissen of er geen contra-indicaties zijn."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-cf5ef35f1200c6b1839999de","quote":"voeren de artsen-inenters de inentingen of hernieuwde inentingen uit volgens het voor elk vaccin passende tijdschema"}],"actor":{"text":"The vaccinating doctor.","evidenceIds":["e1"]},"action":{"text":"Ask about recent vaccinations, check contra-indications and follow each vaccine's timetable.","evidenceIds":["e1","e2","e3"]},"limitations":["Research package rq-48642e6b823a86991b5dd6da7ca7661a (wellbeing-at-work-code-2017). Assigned passages p-46ea56786f99c24dd80e85a9, p-cf5ef35f1200c6b1839999de.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Medical matter; no Flie feature.","Research proposition rejected by Fable; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### foreign-workers-act-1999 p-086ec861b24246a8bd8064a6 (context by lk-261193a7-00e0-47cc-a040-54a927cfaccc)

```text
2&#1040; de identiteit en het adres van de werkgever die de illegaal verblijvende onderdanen van derde landen bedoeld in 1&#1040; heeft tewerkgesteld;
3&#1040; de plaats waar de illegaal verblijvende onderdanen van derde landen de prestaties bedoeld in 1&#1040; hebben geleverd;
4&#1040; de identiteit en het adres van de bestemmeling van de kennisgeving.
Een afschrift van deze kennisgeving wordt door de sociaal inspecteurs overgezonden aan de werkgever die de illegaal verblijvende onderdanen van derde landen bedoeld in het derde lid, 1&#1040;, heeft tewerkgesteld.]1
----------
(1)<Ingevoegd bij DDG 2023-03-27/17, art. 102, 015; Inwerkingtreding : 01-07-2023>
Art. 12/3_VLAAMS_GEWEST. [1 � 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek worden personen gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als ze [3 ...]3 :
1� een buitenlandse onderdaan Belgi� hebben laten binnenkomen om er te worden tewerkgesteld, of daaraan hebben bijgedragen, tenzij de buitenlandse onderdaan in het bezit is van een geldige arbeidskaart en met uitzondering van een buitenlandse onderdaan voor wie de werkgever na zijn aankomst in Belgi� een arbeidsvergunning kan verkrijgen om er te worden tewerkgesteld;
2� een buitenlandse onderdaan hebben beloofd, tegen betaling van welke vergoeding ook, hetzij een betrekking voor hem te zoeken, hetzij hem een betrekking te bezorgen, hetzij formaliteiten te vervullen voor zijn tewerkstelling in Belgi�;
3� van een buitenlandse onderdaan een vergoeding in welke vorm ook hebben [3 gevraagd]3 of aangenomen, hetzij om voor hem een betrekking te zoeken, hetzij om hem een betrekking te bezorgen, hetzij om formaliteiten te vervullen voor zijn tewerkstelling in Belgi�;
4� [5 zijn opgetreden tussen de volgende personen en autoriteiten en er daden zijn gesteld die die personen of autoriteiten op een dwaalspoor kunnen brengen:
a) een buitenlandse onderdaan en een werkgever;
b) een buitenlandse onderdaan en de autoriteiten die zijn belast met de toepassing van deze wet of de uitvoeringsbesluiten ervan of met de controle en het toezicht op deze wet of de uitvoeringsbesluiten ervan;
c) een werkgever en de autoriteiten, vermeld in punt b)]5.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
De rechter kan bovendien de straffen, vermeld in artikel 12/5 en 12/6, uitspreken.
� 2. In afwijking van artikel 42, 1�, van het Strafwetboek kan de bijzondere verbeurdverklaring, die wordt opgelegd door de rechter, ook worden toegepast op de roerende goederen en op de onroerende goederen door incorporatie of door bestemming, die het voorwerp hebben uitgemaakt van een inbreuk op dit artikel of die gediend hebben tot of bestemd waren voor het plegen van de inbreuk, zelfs als die goederen niet behoren tot de eigendom van de overtreder.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 30, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 10, 016; Inwerkingtreding : 01-01-2024>
```

### foreign-workers-act-1999 p-ac4635f9c9cf11d58d29efa7 (cited by lk-261193a7-00e0-47cc-a040-54a927cfaccc)

```text
(3)<DVR 2023-10-27/17, art. 5, 017; Inwerkingtreding : 10-12-2023>
(4)<DVR 2024-04-19/46, art. 22, 019; Inwerkingtreding : 01-08-2024>
(5)<DVR 2025-06-27/09, art. 2, 021; Inwerkingtreding : 26-07-2025>
Art. 12/3_DUITSTALIGE_GEMEENSCHAP. [1 Wordt bestraft hetzij met een strafrechtelijke geldboete van 50 tot 500 euro hetzij met een administratieve geldboete van 25 tot 250 euro, de werkgever, zijn aangestelde of zijn lasthebber die wettelijk verplicht is een woning ter beschikking te stellen van de werknemer of die deze verplichting zelf is aangegaan in het kader van de arbeidsovereenkomst, en die zich niet houdt aan de wettelijke verplichtingen die daarop van toepassing zijn.]1
----------
(1)<Ingevoegd bij DDG 2023-12-14/58, art. 72, 020; Inwerkingtreding : 16-04-2024>
Art. 12/4_VLAAMS_GEWEST.[1 � 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn rechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, � 1, en artikel 12/2 van deze wet en artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt.
[3 In afwijking van het eerste lid worden de aannemer en de intermediaire aannemer niet bestraft als aan al de volgende voorwaarden is voldaan:
1� de aannemer en de intermediaire aannemer hebben een schriftelijke verklaring waarin hun rechtstreekse onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�;
2� de aannemer en de intermediaire aannemer betrachten bij de aanstelling van hun rechtstreekse onderaannemer de gepaste zorgvuldigheid om te voorkomen dat hun rechtstreekse onderaannemer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�.
Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2�, laten de aannemer en de intermediaire aannemer de volgende categorie�n van gegevens aanbrengen door de rechtstreekse onderaannemer:
1� de identificatie- en de contactgegevens van de rechtstreekse onderaannemer;
2� de persoonlijke gegevens, de gegevens over de verblijfsrechtelijke situatie en de gegevens over de tewerkstelling van de buitenlandse werknemers en buitenlandse zelfstandigen van de rechtstreekse onderaannemer.
De Vlaamse Regering bepaalt de concrete gegevens die moeten worden aangebracht, overeenkomstig het derde lid, en de nadere modaliteiten van het opvragen ervan.
In het tweede en het derde lid wordt verstaan onder buitenlandse zelfstandigen: buitenlandse onderdanen als vermeld in artikel 2, 3�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, die een zelfstandige beroepsactiviteit uitoefenen als vermeld in artikel 2, 8�, van het voormelde decreet.]3
[3 Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2�, spreken de aannemer en de intermediaire aannemer hun rechtstreekse onderaannemer aan als blijkt dat de gegevens, vermeld in het derde lid, niet aanwezig zijn en verzoeken zij hem om deze alsnog aan te brengen. Als de rechtstreekse onderaannemer niet ingaat op het verzoek om de informatiegegevens aan te brengen, brengen de aannemer en de intermediaire aannemer de sociaalrechtelijk inspecteurs daarvan onmiddellijk op de hoogte.
De aannemer en de intermediaire aannemer die voldoen aan de voorwaarden, vermeld in het tweede lid, 1� en 2�, en in het zesde lid, worden toch bestraft als ze voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�. Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.
De geldboete wordt vermenigvuldigd met het aantal buitenlandse onderdanen op wie de inbreuk betrekking heeft. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
De aannemer, de intermediaire aannemer en de rechtstreekse onderaannemer treden op als verwerkingsverantwoordelijken als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming), voor de verwerking van persoonsgegevens in het kader van de vervulling van de voorwaarde, vermeld in het eerste tot en met het derde lid.
De persoonsgegevens, vermeld in het derde lid, worden bewaard gedurende de noodzakelijke duur voor de doeleinden, vermeld in artikel 12/4, � 1, tweede, derde en zesde lid, van deze wet, met een maximale bewaartermijn die niet meer mag bedragen dan tien jaar na de be�indiging van de aanstelling van de onderaannemer.]3
```

### foreign-workers-act-1999 p-8c702c801b37e52b62548619 (cited by lk-261193a7-00e0-47cc-a040-54a927cfaccc; excerpt; retrieve the complete passage with source.passages)

```text
� 2. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek worden een hoofdaannemer en een intermediaire aannemer, in het kader van een keten van onderaannemers, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als hun onrechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, � 1, en 12/2 van deze wet en artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt, als ze, voorafgaand aan de door hen gepleegde inbreuk, op de hoogte zijn van het feit dat hun onrechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. [3 Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.]3.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
� 3. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek worden de volgende personen gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen :
1� de opdrachtgever, buiten het kader van een onderaanneming, als zijn aannemer een van de inbreuken, vermeld in [3 artikel 12/1, � 1, en 12/2 van deze wet en artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt, en als de opdrachtgever, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat zijn aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. [3 Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.]3;
2� de opdrachtgever, binnen het kader van een onderaanneming, als de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een inbreuk als vermeld in artikel 12/2 van deze wet, pleegt, en als de opdrachtgever, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving, vermeld in artikel 12/7 van deze wet, zijn.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 31, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 11, 016; Inwerkingtreding : 01-01-2024>
(3)<DVR 2023-10-27/17, art. 6, 017; Inwerkingtreding : 01-01-2025>
Art. 12/4_VLAAMS_GEWEST. TOEKOMSTIG RECHT.
[1 � 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt [4 een opdrachtgever of]4 een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn rechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, � 1, en artikel 12/2 van deze wet en artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt.
[3 In afwijking van het eerste lid worden [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 niet bestraft als aan al de volgende voorwaarden is voldaan:
1� [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 hebben een schriftelijke verklaring waarin hun rechtstreekse [4 aannemer of]4 onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�;
2� [4 als hun rechtstreekse aannemer of onderaannemer behoort tot de risicosectoren [5 of -activiteiten]5, passen de opdrachtgever, de aannemer en de intermediaire aannemer bij de aanste
[... 1653 characters after]
```

### foreign-workers-act-1999 p-17de30dafa592b7fe1c5fd10 (context by lk-261193a7-00e0-47cc-a040-54a927cfaccc; excerpt; retrieve the complete passage with source.passages)

```text
[3 Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2�, spreken [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 hun rechtstreekse onderaannemer aan als blijkt dat de gegevens, vermeld in het derde lid, niet aanwezig zijn en verzoeken zij hem om deze alsnog aan te brengen. Als de rechtstreekse [4 aannemer of]4 onderaannemer niet ingaat op het verzoek om de informatiegegevens aan te brengen, brengen de aannemer en de intermediaire aannemer de sociaalrechtelijk inspecteurs daarvan onmiddellijk op de hoogte [4 op de wijze die de Vlaamse Regering bepaalt]4.
[4 De opdrachtgever, de aannemer en de intermediaire aannemer]4 die voldoen aan de voorwaarden, vermeld in het tweede lid, 1� en 2�, en in het zesde lid, worden toch bestraft als ze voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�. Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.
De geldboete wordt vermenigvuldigd met het aantal buitenlandse onderdanen op wie de inbreuk betrekking heeft. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
[4 De opdrachtgever, de aannemer, de intermediaire aannemer en de rechtstreekse aannemer of onderaannemer treden elk op als verwerkingsverantwoordelijken als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming), voor de verwerking van de persoonsgegevens, vermeld in het derde lid, in het kader van de vervulling van de voorwaarde, vermeld in het eerste tot en met het derde lid]4.
De persoonsgegevens, vermeld in het derde lid, worden bewaard gedurende de noodzakelijke duur voor de doeleinden, vermeld in artikel 12/4, � 1, tweede, derde en zesde lid, van deze wet, met een maximale bewaartermijn die niet meer mag bedragen dan tien jaar na de be�indiging van de aanstelling van de [4 aannemer of]4 onderaannemer.]3
[4 Deze paragraaf is niet van toepassing op de opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend priv�doeleinden.]4
� 2. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek worden [4 een opdrachtgever, een hoofdaannemer en een intermediaire aannemer]4, in het kader van een keten van onderaannemers, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als hun onrechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, � 1, en 12/2 van deze wet en artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt, als ze, voorafgaand aan de door hen gepleegde inbreuk, op de hoogte zijn van het feit dat hun onrechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. [3 Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.]3.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
� 3. [4 Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt een opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend priv�doeleinden, buiten het kader van een onderaanneming, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn aannemer een van de inbreuken, vermeld in artikel 12/1, � 1, en artikel 12/2 van deze wet, en in artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, pleegt en als de opdrachtgever-natuurlijke persoon, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat zijn aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt]4.
[4 Het bewijs van de kennis dat de aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt, vermeld in het eerste lid, kunnen de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen aantonen.]4
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 31, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 11, 016; Inwerkingtreding : 01-01-2024>
(3)<DVR 2023-10-27/17, art. 6, 017; Inwerkingtreding : 01-01-2025>
(4)<Ingevoegd bij DVR 2025-06-27/09, art. 3, 021; Inwerkingtreding : 01-01-2026>
(5)<DVR 2026-06-19/09, art. 2, 025; Inwerkingtreding : 19-07-2026>
Art. 12/4_DUITSTALIGE_GEMEENSCHAP. [1 In geval van intrekking van de vergunning met het oog op seizoenarbeid is de werkgever aansprakelijk voor de betaling van een vergoeding aan de seizoenarbeider, tenzij de intrekking toe te schrijven is aan de seizoenarbeider. De aansprakelijkheid dekt iedere verplichting die de werkgever niet heeft nageleefd en die hij had moeten nakomen indien de vergunning met het oog op seizoenarbeid niet was ingetrokken. De werkgever betaalt een ver
[... 172 more characters]
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-79f0f7668a59f1d4c16af349 (context by lk-261193a7-00e0-47cc-a040-54a927cfaccc)

```text
Art. 79/2. De aannemer en de intermediaire aannemer gaan na of de gegevens, vermeld in artikel 79/1, aanwezig
zijn in de daartoe voorziene applicatie.
De aannemer en de intermediaire aannemer vragen de gegevens, vermeld in artikel 79/1, waarvoor de applicatie,
vermeld in het eerste lid, niet voorziet in de mogelijkheid om de aanwezigheid ervan na te gaan, op bij hun
rechtstreekse onderaannemer en gaan na of die gegevens aanwezig zijn. De aannemer en de intermediaire aannemer
houden de voormelde gegevens ter beschikking van de sociale inspectiediensten.
Het tweede lid is niet van toepassing op de gegevens, vermeld in artikel 79/1, eerste lid, punt 1°, a) en punt 2°,
a). De aannemer en de intermediaire aannemer moeten de aanwezigheid van deze gegevens slechts nagaan indien de
mogelijkheid hiertoe wordt voorzien door de applicatie, vermeld in het eerste lid.
De aannemer en de intermediaire aannemer kunnen zich voor de taken, vermeld in het eerste lid, laten bijstaan
door een sociale dienstverrichter of erkend sociaal secretariaat, als vermeld in artikel 31ter, § 2, 1° en 2° van de wet van
29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.”.
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-dfcdc5f09b1e6b0f24f24440 (cited by lk-261193a7-00e0-47cc-a040-54a927cfaccc)

```text
Art. 2. De volgende regelgevende teksten treden in werking op 1 januari 2025:
1° de artikelen 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende
de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het
decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te
stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling;
2° dit besluit.
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-f3650ac01364fd62518bbbc8 (context by lk-261193a7-00e0-47cc-a040-54a927cfaccc)

```text
Art. 3. De Vlaamse minister, bevoegd voor werk, is belast met de uitvoering van dit besluit.
Brussel, 26 april 2024.
De minister-president van de Vlaamse Regering,
J. JAMBON
De Vlaamse minister van Economie, Innovatie, Werk, Sociale Economie en Landbouw,
J. BROUNS
BELGISCH STAATSBLAD — 04.06.2024 — MONITEUR BELGE 70071
TRADUCTION
AUTORITE FLAMANDE
[C − 2024/005229]
26 AVRIL 2024. — Arrêté du Gouvernement flamand modifiant l’arrêté du Gouvernement flamand du
7 décembre 2018 portant exécution de la loi du 30 avril 1999 relative à l’occupation des travailleurs étrangers,
en ce qui concerne les données à introduire en cas de sous-traitance
Fondement juridique
Le présent arrêté est fondé sur :
- la loi du 30 avril 1999 relative à l’emploi des travailleurs étrangers, article 12/4, § 1er, alinéa 4, inséré par le décret
du 23 décembre 2016 et remplacé par le décret du 27 octobre 2023 ;
- le décret du 27 octobre 2023 modifiant la loi du 30 avril 1999 relative à l’occupation des travailleurs étrangers, le
décret du 30 avril 2004 relatif au contrôle des lois sociales, le décret du 22 décembre 2017 portant une prime pour
stimuler la transition de demandeurs d’emploi à l’entrepreneuriat et le décret du 10 décembre 2010 relatif au placement
```

### flemish-foreign-workers-amendment-2024-12-20 p-4772b98c8efc917e6930d370 (context by lk-261193a7-00e0-47cc-a040-54a927cfaccc)

```text
Rechtsgrond
Dit besluit is gebaseerd op:
- het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling, artikel 15.
Vormvereisten
De volgende vormvereiste is vervuld:
- De Vlaamse minister, bevoegd voor het budgettair beleid, heeft zijn akkoord gegeven op 18 december 2024.
De volgende vormvereisten zijn niet vervuld:
- Er is geen advies gevraagd aan de SERV, gelet op de dringende noodzakelijkheid.
- Er is geen advies gevraagd aan de Raad van State, met toepassing van artikel 3, §1, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973. Er is een dringende noodzakelijkheid omdat de inwerkingtreding van artikel 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling, en het besluit van de Vlaamse Regering van 26 april 2024 tot wijziging van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, wat betreft de aan te brengen gegevens bij onderaanneming, is voorzien op 1 januari 2025. Die inwerkingtredingsdatum is om technische en operationele reden onmogelijk uitvoerbaar en handhaafbaar, en moet met het oog op de rechtszekerheid dringend worden verdaagd. Een aanpassing van het toepassingsgebied, zoals bepaald in het voormelde decreet van 27 oktober 2023, is dringend noodzakelijk. Daardoor zal de meldapplicatie nog niet operationeel kunnen zijn tegen 1 januari 2025. De regelgeving in werking laten treden op die datum zal negatieve gevolgen hebben voor de ondernemingen die aan die verplichtingen moeten voldoen en daarvoor bestraft kunnen worden. Dit ontwerp van besluit betreft alleen de aanpassing van de datum van inwerkingtreding. Voor de inhoudelijke bepalingen in het voormelde decreet en het voormelde besluit werden alle noodzakelijke adviezen ingewonnen.
Motivering
Dit besluit is gebaseerd op het volgende motief:
- De inwerkingtreding van het besluit van de Vlaamse Regering van 26 april 2024 tot wijziging van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, wat betreft de aan te brengen gegevens bij onderaanneming en artikel 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling wordt uitgesteld naar 1 januari 2026 om redenen die verband houden met de aanpassing van het toepassingsgebied, dat in het decreet is opgenomen, en de ontwikkeling van de meldapplicatie, die per 1 januari 2025 niet operationeel zal zijn.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Onderwijs, Justitie en Werk.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-foreign-workers-amendment-2024-12-20 p-84d487f67eab8f1fb546a962 (cited by lk-261193a7-00e0-47cc-a040-54a927cfaccc)

```text
In artikel 2 van het besluit van de Vlaamse Regering van 26 april 2024 tot wijziging van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, wat betreft de aan te brengen gegevens bij onderaanneming wordt het jaartal “2025” vervangen door het jaartal “2026”.
```

### flemish-foreign-workers-amendment-2024-12-20 p-2c7a94324071413467302c5e (cited by lk-261193a7-00e0-47cc-a040-54a927cfaccc)

```text
Dit besluit treedt in werking op 31 december 2024.
```

### flemish-foreign-workers-amendment-2024-12-20 p-dd93c4d1190dfdc98c4752b3 (context by lk-261193a7-00e0-47cc-a040-54a927cfaccc)

```text
De Vlaamse minister, bevoegd voor werk, is belast met de uitvoering van dit besluit.
```

### programme-act-2006-12-27 p-3f73265bba38a975990ac238 (context by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6)

```text
Art. 112. Artikel 55, tweede lid, van de programmawet van 20 juli 2006 wordt aangevuld als volgt :
" In 2007 zal een transfer zoals bedoeld in de vorige zin ten gunste van de werknemers van de private en publieke sector uitgevoerd worden en 6.717. 000 euro bedragen. "
HOOFDSTUK VI. - Schadeloosstellingfonds voor asbestslachtoffers.
Afdeling 1. - Opdracht en werking van het Asbestfonds.
```

### programme-act-2006-12-27 p-39379c05d5e325b280478863 (cited by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6)

```text
Art. 113.[2 Bij Fedris]2, bedoeld bij de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970, wordt een " Schadeloosstellingfonds voor asbestslachtoffers " opgericht, hierna " het Asbestfonds " genoemd.
Het Asbestfonds heeft tot doel, onder de in dit hoofdstuk bepaalde voorwaarden, een vergoeding toe te kennen als schadeloosstelling voor de schade voortvloeiend uit een blootstelling aan asbest.
[1 Het Asbestfonds kan eveneens, op voorstel van het Beheerscomit� voor de beroepsziekten, [3 preventieprojecten en/of projecten ter begeleiding van de slachtoffers, alsook projecten van academisch onderzoek]3 financieren die verband houden met de asbestproblematiek binnen de grenzen bedoeld in artikel 116, eerste lid, 1�.
Een forfaitair bedrag van [3 ...]3 650 000 euro, voorafgenomen op de inkomsten bedoeld in artikel 116, eerste lid, 1�, 2� en 3�, kan jaarlijks besteed worden aan deze projecten, op voorstel van het Beheerscomit� voor de beroepsziekten[3 ...]3.
[3 Op voorstel van het Beheerscomit� voor de beroepsziekten kan aan deze projecten jaarlijks meer worden besteed dan het in het vierde lid bedoelde bedrag, bij een besluit vastgesteld na overleg in de Ministerraad.]3
Het bedrag voorafgenomen op de inkomsten bedoeld in artikel 116, eerste lid, 3�, is gelijk aan 5 % van het forfaitair bedrag bedoeld in het vierde lid en mag jaarlijks 50 000 euro niet overschrijden. Dit bedrag wordt tot en met 2025 gefinancierd met de financieringsoverschotten die voortkomen uit de reserve van het Asbestfonds dat tot stand werd gebracht door het globaal financieel beheer van het sociaal statuut van de zelfstandigen, bedoeld in artikel 2, eerste lid, van het koninklijk besluit van 18 november 1996 strekkende tot invoering van een globaal financieel beheer in het sociaal statuut der zelfstandigen, met toepassing van hoofdstuk I van titel VI van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.
Op 1 januari 2019 wordt het forfaitair bedrag van 650 000 euro bedoeld in het vierde lid, gekoppeld aan het spilindexcijfer van kracht tijdens de maand december 2018.
Vanaf 2020 wordt het jaarlijks op 1 januari ge�ndexeerd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.]1
----------
(1)<W 2017-05-25/04, art. 2, 031; Inwerkingtreding : 01-01-2017>
(2)<KB 2017-11-23/22, art. 225, 032; Inwerkingtreding : 01-01-2017>
(3)<W 2019-05-05/07, art. 2, 035; Inwerkingtreding : 01-06-2019>
```

### programme-act-2006-12-27 p-62418202d38e9469b65bb537 (context by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6)

```text
Art. 114.� 1. [1 Het Asbestfonds is organiek opgenomen in [2 Fedris]2.
De administratiekosten nodig voor de opdrachten van het Asbestfonds komen ten laste van [3 ditzelfde Fonds]3.]1
� 2. [1 ...]1
----------
(1)<W 2015-07-20/13, art. 40, 024; Inwerkingtreding : 01-01-2015>
(2)<KB 2017-11-23/22, art. 226, 032; Inwerkingtreding : 01-01-2017>
(3)<KB 2024-02-08/08, art. 1, 048; Inwerkingtreding : 01-01-2017>
```

### programme-act-2006-12-27 p-e64b9a7ea280b2fc2c05d056 (context by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6)

```text
Art. 117. Dit fonds wordt buiten RSZ-globaal beheer zoals bedoeld in artikel 5, eerste lid, 2�, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders ingesteld.
Afdeling 3. - Toepassingsgebied en procedure.
```

### programme-act-2006-12-27 p-6fdc9ccd29811a01a3e27779 (cited by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6)

```text
Art. 118.Kunnen aanspraak maken op een tegemoetkoming door het Asbestfonds, onder de voorwaarden bepaald bij of krachtens deze wet de personen - alsook de rechthebbenden van deze personen - die getroffen zijn door :
1� mesothelioom;
2� asbestose;
3� andere ziekten bepaald door de Koning bij een besluit vastgesteld na overleg in de Ministerraad en waarvan is bewezen dat ze op een beslissende manier het gevolg zijn van een blootstelling aan asbest.
[1 4� larynxkanker veroorzaakt door asbest;]1
[1 5� longkanker veroorzaakt door asbest;]1
[2 6� eierstokkanker veroorzaakt door asbest.]2
[1 Aangaande de in 4� en 5�, bedoelde ziekten wordt met het oog op de tegemoetkoming van het Asbestfonds verondersteld dat het slachtoffer op gelijkaardige wijze aan asbest werd blootgesteld als vereist voor de erkenning van deze aandoeningen als beroepsziekten.]1
----------
(1)<W 2019-05-05/07, art. 3, 035; Inwerkingtreding : 01-06-2019>
(2)<W 2022-06-14/14, art. 2, 043; Inwerkingtreding : 19-08-2022>
```

### programme-act-2006-12-27 p-e5b33c7758c2bc53eba3362a (cited by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6)

```text
Art. 119.� 1. [1 Fedris]1 doet uitspraak bij toepassing van de bepalingen van deze wet over iedere aanvraag om vergoeding [2 alsmede over iedere aanvraag om herziening van reeds toegekende vergoedingen]2 ingediend door de personen bedoeld in artikel 118. Deze aanvragen worden schriftelijk of door middel van een elektronische techniek aan het Fonds gericht.
[2 De Koning stelt de nadere regels vast volgens dewelke de aanvragen om vergoeding of herziening worden ingediend en onderzocht, alsmede de nadere regels volgens dewelke Fedris de herziening ambtshalve kan uitvoeren.]2
� 2. De aanvragers moeten het bewijs leveren van de blootstelling in Belgi� aan het asbestrisico. Behoudens indien de aanvrager door een mesothelioom getroffen is, moet het bewijs geleverd worden ten aanzien van de criteria van blootstelling aan het asbestrisico of de diagnostische criteria zoals bepaald door [1 Fedris]1.
De Koning kan voor de toepassing van dit hoofdstuk, bij een besluit vastgesteld na overleg in de Ministerraad, na advies van het Beheerscomit�, de in het vorige lid bedoelde criteria bepalen. De blootstellingcriteria kunnen verschillen volgens het type van blootstelling aan het risico.
----------
(1)<KB 2017-11-23/22, art. 226, 032; Inwerkingtreding : 01-01-2017>
(2)<W 2022-02-28/04, art. 30, 041; Inwerkingtreding : 19-03-2022>
Afdeling 4. - De tegemoetkoming van het Asbestfonds.
```

### programme-act-2006-12-27 p-03792bb698542c5cca248282 (cited by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6)

```text
Art. 120.� 1. Het Asbestfonds komt tegemoet ten voordele van iedere persoon getroffen door een ziekte die verband houdt met asbest en wiens aanvraag uitmondt op een positieve beslissing.
[2 De tegemoetkoming is een maandelijkse forfaitaire rente die verschuldigd is vanaf de eerste dag van de maand waarin het bestaan van de erkende ziekte werd geobjectiveerd. De schadeloosstelling kan evenwel niet eerder van start gaan dan de eerste dag van de vierde maand die voorafgaat aan de maand waarin de aanvraag werd ingediend.]2
[2 Onder de voorwaarden en volgens de criteria die de Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad, wordt de maandelijkse forfaitaire rente voor de in artikel 118, 2�, 3�, [3 4�, 5� en 6�]3, bedoelde ziekten omgekeerd evenredig met de geleden schade verminderd.]2
Bij een besluit vastgesteld na overleg in de Ministerraad bepaalt de Koning de bedragen, de voorwaarden en de nadere regels voor de toekenning en de betaling van deze rente.
[1 Het Asbestfonds betaalt het aandeel van de met de in het artikel 118 bedoelde ziekte verband houdende kosten voor geneeskundige verzorging terug dat, volgens de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen geco�rdineerd op 14 juli 1994 en na de krachtens deze laatste wet toegekende tegemoetkoming, ten laste is van de persoon die getroffen wordt door deze ziekte voor zover de persoon niet geniet van de terugbetaling van de gezondheidszorgen voor dezelfde aandoening op grond van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970, of van de wet van 3 juli 1967 betreffende de preventie van of de schadevergoeding voor arbeidsongevallen, voor ongevallen op de weg naar en van het werk en voor beroepsziekten in de overheidssector.
Indien de toestand van de persoon die door de in artikel 118 bedoelde ziekte getroffen wordt, de geregelde hulp van een andere persoon volstrekt noodzakelijk maakt, kan hij vanaf de dag van de aanvraag aanspraak maken op een bijkomende vergoeding, vastgesteld in functie van de noodzakelijkheid van deze hulp, op basis van het gewaarborgd gemiddeld maandelijks minimumloon, zoals voor een voltijds werknemer is vastgesteld bij collectieve arbeidsovereenkomst gesloten in de schoot van de Nationale Arbeidsraad en van toepassing is op de datum waarop de bijkomende vergoeding wordt toegekend, voor zover die persoon geen vergoeding geniet voor dezelfde aandoening op grond van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970, of van de wet van 3 juli 1967 betreffende de preventie van of de schadevergoeding voor arbeidsongevallen, voor ongevallen op de weg naar en van het werk en voor beroepsziekten in de overheidssector.]1
[2 In geval van een in artikel 118, 1�, bedoelde ziekte wordt de maand volgend op de positieve beslissing een kapitaal van 10 000 euro gestort.]2
� 2. (Indien het slachtoffer overlijdt ingevolge de in artikel 118 bedoelde ziekte, komt het Asbestfonds tegemoet ten voordele van de rechthebbenden van het slachtoffer die op het tijdstip van zijn overlijden te zijnen laste zijn. Onder rechthebbende ten laste van het slachtoffer moet worden verstaan :
1� de echtgenoot die op het tijdstip van het overlijden noch uit de echt, noch van tafel en bed gescheiden is, dan wel de partner die op het tijdstip van het overlijden van het slachtoffer wettelijk met hem samenwoonde en, overeenkomstig artikel 1478 van het Burgerlijk Wetboek, met hem een overeenkomst had gesloten die beide partijen tot wederzijdse bijstand verplicht en die, zelfs na een eventuele breuk, financi�le gevolgen kan hebben, alsook op voorwaarde dat :
a) het huwelijk werd gesloten of de wettelijke samenwoning is aangevangen op een tijdstip dat het slachtoffer nog geen aanspraak maakte op de bij deze wet georganiseerde schadeloosstelling, of
b) het huwelijk werd gesloten of de wettelijke samenwoning aanving na het tijdstip waarop het slachtoffer aanspraak is beginnen te maken op de bij deze wet georganiseerde schadeloosstelling, voor zover dat huwelijk is gesloten of die wettelijke samenwoning is aangevangen ten minste 365 dagen v��r het overlijden van het slachtoffer, of
c) uit het huwelijk of de wettelijke samenwoning een kind geboren is, of
d) de echtgenoten of de wettelijk samenwonenden op het tijdstip van het overlijden een kind ten laste hadden, voor wie een van beiden kinderbijslag ontving;
2� de langstlevende echtgenoot die uit de echt of van tafel en bed is gescheiden en die wettelijk of conventioneel onderhoudsgeld genoot ten laste van het slachtoffer, alsook, in het kader van een ontbonden wettelijke samenwoning, de langstlevende partner die conventioneel onderhoudsgeld genoot ten laste van het slachtoffer;
3� de kinderen, zolang ze recht hebben op kinderbijslag en in elk geval tot de leeftijd van 18 jaar.
De tegemoetkoming is een kapitaal. Bij een besluit vastgesteld na overleg in de Ministerraad bepaalt de Koning de nadere regels voor de betaling en het bedrag van dat kapitaal, dat kan vari�ren naar gelang van de ziekte waaraan het slachtoffer leed, alsook naar gelang van de categorie waaronder de begunstigde rechthebbende ressorteert.
Indien het slachtoffer geen aanvraag heeft ingediend met toepassing van deze wet, beschikken de rechthebbenden over een termijn van zes maanden te rekenen van het overlijden van het slachtoffer om een aanvraag in te dienen, voor zover het overlijden na 31 maart 2007 heeft plaatsgevonden.) <W 2007-05-11/53, art. 18, 003; Inwerkingtreding : 01-04-2007>
[2 � 3. Indien het slachtoffer overlijdt ingevolge de in artikel 118 bedoelde ziekte, keert het Asbestfonds een vergoeding voor begrafeniskosten uit die overeenkomt met de werkelijke kosten, met een maximum van 1 000,00 euro, aan de persoon die deze heeft gedragen, op voorwaarde dat geen enkele vergoeding als dusdanig werd toegekend krachtens de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970, noch krachtens de wet van 3 juli 1967 betreffende de preventie van of de schadevergoeding voor arbeidsongevallen, voor ongevallen op de weg naar en van het werk en voor beroepsziekten in de overheidssector.]2
[2 � 4. oud � 3]2 [2 De in de � � 1, 2 en 3 bedoelde tegemoetkomingen]2 van het Asbestfonds worden ge�ndexeerd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.
----------
```

### programme-act-2006-12-27 p-483b8286f2733f901325bea1 (context by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6, lk-c76a76de-f1ba-43c6-a357-aa779370d306)

```text
(1)<W 2014-02-26/08, art. 2, 019; Inwerkingtreding : 01-04-2014>
(2)<W 2019-05-05/07, art. 4, 035; Inwerkingtreding : 01-06-2019>
(3)<W 2022-06-14/14, art. 3, 043; Inwerkingtreding : 19-08-2022>
```

### programme-act-2006-12-27 p-dbbbe3624ac733f12718dfd1 (context by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6, lk-c76a76de-f1ba-43c6-a357-aa779370d306)

```text
Art. 123. Ingeval van overlijden van een gerechtigde op een in dit hoofdstuk voorziene uitkering, worden de vervallen en niet uitgekeerde termijnen uitbetaald overeenkomstig artikel 64bis van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970.
Afdeling 5. - Geschillen en verjaring.
```

### programme-act-2006-12-27 p-dd8e00660d3be5c3fae0beae (cited by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6)

```text
Art. 124. Tegen de beslissingen betreffende de toepassing van dit hoofdstuk kan bij de arbeidsrechtbank beroep worden ingesteld. Het moet op straffe van verval binnen drie maanden na de betekening van de bestreden beslissing worden ingediend.
```

### programme-act-2006-12-27 p-2447abbd8214799f21cc9463 (context by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6)

```text
Art. 125.� 1. Het slachtoffer en zijn rechthebbenden die schadeloos werden gesteld bij toepassing van dit hoofdstuk of van een gelijkaardige buitenlandse wetgeving voor ��n van de ziekten bedoeld in [3 artikel 118]3, kunnen geen beroep instellen tegen de aansprakelijke derde voor de schade, en dit met inbegrip van zijn eventuele aangestelden of lasthebbers, met als doel een integrale schadeloosstelling daarvoor te verkrijgen voor zover dat deze laatste onder het toepassingsgebied van de uitvoeringsbesluiten van artikel 116, 2� en 3�, valt.
� 2. In afwijking van � 1, blijft de burgerlijke rechtsvordering mogelijk ten voordele van het slachtoffer of zijn rechthebbenden tegen de aansprakelijke derde wanneer laatstgenoemde de ziekte opzettelijk heeft veroorzaakt.
Iedere derde aansprakelijke die het slachtoffer heeft blijven blootstellen aan het risico van bloostelling aan asbest terwijl een Belgische overheid hem een bevel met betrekking tot asbest of met een weerslag op de blootstelling aan asbest heeft gegeven en waaraan geen gevolg wordt gegeven of waarnaar hij zich niet strikt voegt en dit binnen de vastgestelde termijn, wordt beschouwd als een persoon die de ziekte opzettelijk heeft veroorzaakt.
� 3. Voor het bedrag van de tussenkomsten van het Asbestfonds, treedt [1 Fedris]1 in de rechten van het slachtoffer of zijn rechthebbenden ten opzichte van de bedoelde aansprakelijke derde voor de schade.
� 4. Het slachtoffer en zijn rechthebbenden dienen [2 Fedris]2 alle voor de uitoefening van dit recht nodige informatie te verstrekken. De Koning kan de nadere regels van deze verplichting bepalen. Het slachtoffer moet het Fonds vooraf elke overeenkomst tussen hem en de schuldenaar van de schadeloosstelling voor akkoord voorleggen.
[3 � 5. In de gevallen waarin voor het slachtoffer, op grond van de � � 1er en 2, een burgerlijke-aansprakelijkheidsvordering openstaat, verjaart de vordering tot vergoeding van de schade door letsel of overlijden door het verstrijken van vijf jaren te rekenen van de dag volgend op die waarop het slachtoffer zowel met de schade als met de daarvoor aansprakelijke persoon bekend is geworden.]3
----------
(1)<KB 2017-11-23/22, art. 226, 032; Inwerkingtreding : 01-01-2017>
(2)<KB 2017-11-23/22, art. 227, 032; Inwerkingtreding : 01-01-2017>
(3)<W 2019-05-05/07, art. 6, 035; Inwerkingtreding : 01-06-2019>
Afdeling 6. - Diverse bepalingen.
```

### programme-act-2006-12-27 p-2580b30d47aef9daa76dee34 (context by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6)

```text
Art. 132. In artikel 6 van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970, wordt een 10� ingelast, luidende :
" 10� een tegemoetkoming te betalen aan de slachtoffers van asbest overeenkomstig Titel IV, Hoofdstuk VI, van de programmawet (I) van 27 december 2006 ".
Afdeling 7. - Slotbepaling.
```

### programme-act-2006-12-27 p-ffd948d6158d0332701825ef (cited by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6)

```text
Art. 133. Dit hoofdstuk treedt in werking op 1 april 2007 met uitzondering van de artikelen 116, 2� en 3�, en 125, �� 1 en 2.
De artikelen 116, 2� en 3�, en 125, �� 1 en 2 treden gelijktijdig in werking op een, door de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, bepaalde datum.
(NOTA : Inwerkingtreding van artikelen 116, 2� en 3�, en 125, �� 1 en 2, vastgesteld op 01-04-2007 door KB 2007-05-11/35, art. 19)
HOOFDSTUK VII. - Dagbedrag van de minimum invaliditeitsuitkering.
```

### programme-act-2006-12-27 p-94bf4ad3df8fccfbc363b83f (context by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6)

```text
Art. 134. In artikel 87, laatste lid, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, geco�rdineerd op 14 juli 1994, ingevoegd bij de wet van 24 december 2002, worden de woorden " 93 en 93bis " "vervangen door de woorden " 93, 93bis en 93ter ".
```

### programme-act-2006-12-27 p-67449a80ee99bd5ed5fc619f (cited by lk-c76a76de-f1ba-43c6-a357-aa779370d306)

```text
Art. 121.De tegemoetkoming van het Asbestfonds ten gunste van de slachtoffers van mestohelioom is volledig cumuleerbaar met elke andere uitkering die krachtens een Belgische of buitenlandse wetgeving wordt toegekend.
De tussenkomst van het Asbestfonds ten gunste van de slachtoffers van een ziekte bedoeld in of krachtens [1 artikel 118, 2�, 3�, [2 4�, 5� en 6�]2]1 maakt het voorwerp van een forfaitaire vermindering uitgedrukt in percentage van de tussenkomst van het Asbestfonds uit wanneer de slachtoffer van deze ziekte geniet van een schadeloosstelling, uitgezonderd deze die op de terugbetaling van gezondheidszorgen betrekking hebben, voor dezelfde aandoening krachtens :
- hetzij de wetten betreffende de schadeloosstelling voor beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970 of van de wet van 3 juli 1967 betreffende de preventie van of de schadevergoeding voor arbeidsongevallen, voor ongevallen op de weg naar en van het werk en voor beroepsziekten in de overheidssector of van een gelijkaardige buitenlandse wetgeving;
- hetzij de vergoedingen wegens primaire arbeidsongeschiktheid of invaliditeit toegekend in het kader van de verplichte verzekering gezondheidszorgen en invaliditeit of in een gelijkaardige buitenlandse wetgeving;
- hetzij elke wetgeving of reglementering met betrekking tot afwezigheden wegens ziekte of invaliditeit van toepassing in de overheidssector;
- hetzij een schadevergoeding gestort in het kader van een gerechtelijke procedure of een dading door de onderneming verantwoordelijk voor de schade.
De Koning bepaalt de berekeningswijze van de in het tweede lid bedoelde forfaitaire vermindering.
----------
(1)<W 2019-05-05/07, art. 5, 035; Inwerkingtreding : 01-06-2019>
(2)<W 2022-06-14/14, art. 4, 043; Inwerkingtreding : 19-08-2022>
```

### programme-act-2006-12-27 p-f75d55c62e8e2b079e2777b1 (cited by lk-c76a76de-f1ba-43c6-a357-aa779370d306)

```text
Art. 122. De tegemoetkoming van het Asbestfonds wordt niet in aanmerking genomen voor de bepaling van de inkomsten waarmee rekening wordt gehouden voor de toekenning van sociale prestaties afhankelijk van het inkomen van een begunstigde, zijn partner, samenwonende, huishouden of persoon ten laste.
Dat beginsel geldt inzonderheid voor :
1� de vergoeding voor primaire arbeidsongeschiktheid of voor invaliditeit, toegekend in het kader van de verplichte verzekering voor geneeskundige verzorging en uitkeringen;
2� de tegemoetkomingen voor personen met een handicap;
3� het leefloon;
4� de sociale bijstand;
5� de inkomensgarantie voor ouderen.
```

### flemish-vlarem-ii-1995 p-51a84a939bb93ef0be6dd53e (context by lk-19502389-9964-4096-aa79-87a759e5f83c)

```text
§ 4.Als overige criteria gelden :
1° behalve aan de onder § 3, 1° vermelde grenswaarden voor uitloging dient korrelvormig afval aan de volgende aanvullende criteria te voldoen :
Parameter | Waarde
TOC (totaal organisch koolstof) | 5 % (*)
pH | Minimaal 6
ZBV (zuurbindend vermogen) | Moet worden gecontroleerd (**)
(*) Als deze waarde wordt overschreden kan in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit een hogere grenswaarde worden toegelaten, mits voor de DOC een waarde van 800 mg/kg niet wordt overschreden bij L/S = 10 l/kg en de pH-waarde van het materiaal zelf dan wel een pH tussen 7,5 en 8.
(**) het zuurbindend vermogen van de afvalstof moet worden gecontroleerd. Meer bepaald moet het bufferend vermogen van de afvalstof voldoende zijn opdat ook in contact met het infiltrerend neerslagwater het voldoen aan de grenswaarden voor uitloging verzekerd blijft.
2° behalve aan de onder § 3, 2° vermelde grenswaarden voor uitloging, dient monolitisch afval aan het volgende aanvullende criterium te voldoen : de exploitant waakt er over dat gevaarlijke monolitische afvalstoffen stabiel en niet-reactief zijn voordat ze op stortplaatsen voor niet gevaarlijke afvalstoffen worden aanvaard; ter zake kunnen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit nadere criteria worden vastgesteld;
3° het afval moet een voldoende fysieke stabiliteit en draagvermogen hebben; in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen ter zake nadere criteria worden vastgesteld.
```

### flemish-vlarem-ii-1995 p-e3e2f212336cc5af7e07b22e (cited by lk-19502389-9964-4096-aa79-87a759e5f83c)

```text
§ 5. Bouwmateriaal dat asbest bevat en ander geschikt asbestafval mogen zonder tests op stortplaatsen voor niet gevaarlijke afvalstoffen worden gestort wanneer ze in overeenstemming zijn met de bepalingen van artikel 6, c),i ii) van de EG-richtlijn 1999/31/EG die luiden als volgt :
1° het betreft stabiele, niet-reactieve gevaarlijke afvalstoffen met een uitlooggedrag dat gelijkwaardig is aan dat van de aanvaardingscriteria op stortplaatsen voor niet gevaarlijk afval;
2° ze moeten voldoen aan de relevante aanvaardingscriteria;
3° deze gevaarlijke afvalstoffen worden niet gestort in cellen die zijn bestemd voor biologisch afbreekbare niet gevaarlijke afvalstoffen.
Voor stortplaatsen die asbest bevattend bouwmateriaal en ander geschikt asbestafval ontvangen, moet aan de volgende eisen zijn voldaan :
1° het afval bevat geen andere gevaarlijke stoffen dan gebonden asbest, met inbegrip van door een bindmiddel gebonden of in kunststof verpakte asbestvezels;
2° de stortplaats aanvaardt uitsluitend asbest bevattend bouwmateriaal en ander geschikt asbestafval; dat afval mag ook in een afzonderlijke cel van een stortplaats voor niet gevaarlijke afvalstoffen worden gestort, als die cel voldoende geïsoleerd is;
3° om verspreiding van vezels te voorkomen, wordt het stortgebied dagelijks en voorafgaand aan elke verdichtingsbewerking met daartoe geëigend materiaal afgedekt en wordt het, als het afval niet is verpakt, regelmatig besprenkeld;
4° uiteindelijk wordt de stortplaats/cel geheel afgedekt om verspreiding van vezels te voorkomen;
5° op de stortplaats/cel worden geen werkzaamheden uitgevoerd die het vrijkomen van vezels tot gevolg kunnen hebben (bv - het boren van gaten);
6° na sluiting van de stortplaats/cel wordt een plattegrond van de locatie bewaard, waarop is aangegeven dat er asbestafval is gestort;
7° er worden passende maatregelen genomen om de mogelijkheden tot gebruik van de locatie na sluiting van de stortplaats te beperken teneinde te voorkomen dat mensen in contact met het afval komen.
```

### flemish-vlarem-ii-1995 p-d19519476fa43ea7b7859d92 (cited by lk-19502389-9964-4096-aa79-87a759e5f83c)

```text
§ 6. Afvalstoffen bestaande uit asbesthoudende bouwmaterialen waarbij asbestvezels in gebonden vorm aanwezig zijn, kunnen worden gestort op stortplaatsen of delen van stortplaatsen die beantwoorden aan de bepalingen voor categorie 1-stortplaatsen, behalve voor wat betreft de voorwaarden inzake inrichting en afwerking met inbegrip van de financiële zekerheid, meer bepaald zoals bedoeld in artikel 5.2.4.3.3, artikel 5.2.4.5.2 en artikel 5.2.4.7.1, waarvoor in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mits naleving van de hierna vermelde voorwaarden inzake inrichting en afwerking die gelden voor categorie 1-stortplaatsen, kunnen worden afgezwakt. Aan de voorwaarden die gelden voor de inrichting en afwerking van categorie 3-stortplaatsen moet in ieder geval worden voldaan.
Voorwaarden waaronder voor de inrichting en afwerking van stortplaatsen die asbest bevattend bouwmateriaal ontvangen, de voorwaarden die gelden voor categorie 1-stortplaatsen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen worden afgezwakt :
1° het afval bevat geen andere gevaarlijke stoffen dan gebonden asbest, meer bepaald asbestcement in de vorm van dakleien, golfplaten, buizen, ..., of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is;
2° de afvalstoffen dienen te voldoen aan de criteria voor het storten van afvalstoffen op categorie 3-stortplaatsen zoals bedoeld in artikel 5.2.4.1.7, § 4; in het geval van afvalstoffen bestaande uit asbestcement zijn de afvalstoffen aanvaardbaar zonder tests zoals bedoeld in artikel 5.2.4.1.7, § 3; andere asbesthoudende materialen moeten worden onderworpen aan de procedure bepaald in punt A van deze subafdeling om te bepalen of ze voldoen aan de criteria voor afvalstoffen die aanvaardbaar zijn op categorie 3-stortplaatsen zoals bepaald onder artikel 5.2.4.1.7, § 4; als uitzondering op het verbod om plastiek en andere kunststoffen gebruikt in de bouwsector te storten op een stortplaats voor inert afval, mag het afval zowel in geval van afvalstoffen bestaande uit asbestcement, als in geval van andere asbesthoudende bouwmaterialen, worden aanvaard in een verpakking bestaande uit kunststof; de verpakking moet een vlotte controle van de inhoud ervan toelaten;
3° de stortplaats aanvaardt uitsluitend asbest bevattend bouwmateriaal; dit afval mag ook in een afzonderlijke cel van een stortplaats worden gestort, als deze cel voldoende geïsoleerd is;
4° om verspreiding van vezels te voorkomen, wordt het stortgebied dagelijks en voorafgaand aan elke verdichtingsbewerking met daartoe geëigend materiaal afgedekt en wordt het, als het afval niet is verpakt, regelmatig besprenkeld; voor de dagelijkse afdek wordt bij voorkeur gebruik gemaakt van daartoe geschikte inerte afvalstoffen; indien dergelijke afvalstoffen niet beschikbaar zijn, worden bodemmaterialen aangewend; het gebruik van afvalstoffen als afdek wordt in het werkplan bepaald;
5° uiteindelijk wordt de stortplaats/cel geheel afgedekt om verspreiding van vezels te voorkomen;
6° op de stortplaats/cel worden geen werkzaamheden uitgevoerd die het vrijkomen van vezels tot gevolg kunnen hebben; (bvb het boren van gaten);
7° na sluiting van de stortplaats/cel wordt een plattegrond van de locatie bewaard waarop is aangegeven waar er asbestafval is gestort;
8° er worden passende maatregelen genomen om de mogelijkheden tot gebruik van de locatie na sluiting van de stortplaats te beperken ten einde te voorkomen dat mensen in contact met het afval komen.
```

### flemish-vlarem-ii-1995 p-14f68a05ebbfc4eda9101c12 (context by lk-19502389-9964-4096-aa79-87a759e5f83c)

```text
ART. 5.2.4.1.10. (vanaf 2019-10-01)
Criteria voor afval dat aanvaardbaar is op stortplaatsen voor gevaarlijke afvalstoffen
```

### flemish-vlarem-ii-1995 p-3242571d3cdc4d56eee8bb10 (context by lk-19502389-9964-4096-aa79-87a759e5f83c)

```text
ART. 5.2.4.1.9. (vanaf 2019-10-01)
Criteria voor gevaarlijke afvalstoffen die aanvaardbaar zijn op stortplaatsen voor niet gevaarlijke afvalstoffen
```

### flemish-vlarem-ii-1995 p-e69e5ce90cac69c18c5c68d3 (cited by lk-19502389-9964-4096-aa79-87a759e5f83c)

```text
§ 1. Onverminderd de bepalingen van artikel 5.2.4.1.2, § 1, kunnen, voorzover uitdrukkelijk bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, op een stortplaats van categorie 2, bedoeld in subrubriek 2.3.6, b).6), van de indelingslijst, ook gevaarlijke afvalstoffen worden gestort die beantwoorden aan de voorwaarden bepaald in dit artikel.
```

### flemish-vlarem-ii-1995 p-6443a96caf29a84e5a5ab3f1 (context by lk-19502389-9964-4096-aa79-87a759e5f83c)

```text
§ 2. Stabiel, niet-reactief betekent dat het uitlooggedrag van het afval op lange termijn onder de ontwerpomstandigheden van de stortplaats of bij voorzienbare calamiteiten niet in ongunstige zin verandert :
1° in het afval zelf (bijvoorbeeld door biologische afbraak);
2° onder invloed van omgevingsomstandigheden op lange termijn (bijvoorbeeld water, lucht, temperatuur, mechanische invloeden);
3° onder invloed van andere afvalstoffen (met inbegrip van afvalproducten zoals percolaat en gas).
```

### wellbeing-at-work-code-2017 p-69e9b2cb1999c7f1260ef6d6 (context by lk-25b1f61b-ba16-4536-b91b-5ceda4f5617b)

```text
Art. VII.1-58. De keuzemogelijkheid bedoeld in artikel VII.1-57 is evenwel afhankelijk van de voorwaarde dat de andere arts zich volkomen richt naar de in dit hoofdstuk opgelegde verplichtingen en formaliteiten.
Wanneer de werknemers van deze mogelijkheid gebruik maken, moeten zij zelf de kosten van bovengenoemde handelingen dragen en mag de tijd die zij er gedurende de werktijd aan besteden, worden afgetrokken van hun effectieve werkuren en moet die geenszins worden bezoldigd of vergoed.
```

### wellbeing-at-work-code-2017 p-46ea56786f99c24dd80e85a9 (cited by lk-25b1f61b-ba16-4536-b91b-5ceda4f5617b)

```text
Art. VII.1-59. Vooraleer zij de inentingen of testen verrichten, moeten de artsen-inenters:
1� de betrokken werknemers vragen of zij onlangs geen inenting hebben ondergaan en, zo ja, hen om een geneeskundige verklaring verzoeken waarin de aard en de datum van die inenting is vermeld;
2� zich ervan vergewissen of er geen contra-indicaties zijn.
```

### wellbeing-at-work-code-2017 p-cf5ef35f1200c6b1839999de (cited by lk-25b1f61b-ba16-4536-b91b-5ceda4f5617b)

```text
Art. VII.1-60. Wanneer de werknemers onlangs een inenting hebben ondergaan of wanneer zij aan verplichte inentingen of hernieuwde inentingen tegen verschillende ziekten moeten worden onderworpen, voeren de artsen-inenters de inentingen of hernieuwde inentingen uit volgens het voor elk vaccin passende tijdschema, zodat de verwerving van immunisatie geldig is.
```

### wellbeing-at-work-code-2017 p-078125df03800fbb177ac49e (context by lk-25b1f61b-ba16-4536-b91b-5ceda4f5617b)

```text
Art. VII.1-61. Werknemers aan wie wordt ontraden een inenting of test te ondergaan, mogen, zolang die tijdelijke contra-indicatie er is, het in dit hoofdstuk bedoelde werk verrichten of blijven verrichten zonder zich aan die medische handelingen te moeten onderwerpen.
De arts-inenter moet de betrokken werknemer te gepasten tijde opnieuw ontbieden om hem zo spoedig mogelijk de gewenste immuniteit te verstrekken.
Art. VII.[2 Zodra hij de gevraagde handelingen heeft verricht, bezorgt de door de werknemer gekozen arts-inenter die niet de preventieadviseur-arbeidsarts is het "Bewijs van inenting en tuberculinetest" aan de preventieadviseur-arbeidsarts, op een manier die de vertrouwelijkheid van de medische en persoonsgegevens waarborgt.]2
Bij contra-indicatie geeft hij in het vak "Opmerkingen" van dat document, de reden van zijn beslissing. Hij vermeldt eveneens de datum waarop hij de betrokken werknemer zal weerzien.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2024-05-12/20, art. 122, 029; Inwerkingtreding : 20-06-2024>
```

