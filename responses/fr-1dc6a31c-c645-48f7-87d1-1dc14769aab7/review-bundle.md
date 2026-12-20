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
  "seconds": 10.4,
  "detail": "run by the remote factory executor at d73553c3ba5363303ed2734d15ce4fdbb106b7ab"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.4,
  "detail": "run by the remote factory executor at d73553c3ba5363303ed2734d15ce4fdbb106b7ab"
 }
]
```

## lk-830a6449-8678-4c52-84fc-25b64953de63

- inputSha256: `ebe9fe4b1837cd546c2b69ad46b03a7432cbda70d7146834bde3576f858ae472`
- dependencyDigests: `{}`
- passages: unemployment-ministerial-decree-1991/p-114333a0e050918ec60f96d0 (context), unemployment-ministerial-decree-1991/p-0ac04d47e12198612b14d4dc (cited), unemployment-ministerial-decree-1991/p-1673668ef490b1c9506693d0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-830a6449-8678-4c52-84fc-25b64953de63","kind":"deadline","title":"Late or incomplete unemployment dossier shifts the start of benefits to the date the complete dossier arrives","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-0ac04d47e12198612b14d4dc","quote":"Het recht op uitkeringen wordt toegekend vanaf de datum van de uitkeringsaanvraag wanneer :"},{"id":"e2","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-0ac04d47e12198612b14d4dc","quote":"het volledig dossier toekomt op het werkloosheidsbureau binnen de termijnen bepaald in artikel 92, "},{"id":"e3","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-0ac04d47e12198612b14d4dc","quote":"Het recht op uitkeringen wordt toegekend vanaf de datum waarop het volledig dossier toekomt op het werkloosheidsbureau wanneer :"},{"id":"e4","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-0ac04d47e12198612b14d4dc","quote":"de directeur niet erkent dat het tijdelijk of blijvend onmogelijk is het dossier te vervolledigen."},{"id":"e5","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-0ac04d47e12198612b14d4dc","quote":"de directeur erkent dat het blijvend onmogelijk is het te vervolledigen."},{"id":"e6","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-0ac04d47e12198612b14d4dc","quote":"In afwijking van het tweede lid wordt het recht op uitkeringen toegekend vanaf de datum waarop het onvolledig dossier toegekomen is op het werkloosheidsbureau buiten de termijn bedoeld in artikel 92,"}],"actor":{"text":"The unemployment office (director) deciding the start date of the right to benefits.","evidenceIds":["e1","e3"]},"action":{"text":"Benefits are granted from the date of the application when the complete dossier arrives within the article 92/93 periods; otherwise from the date the complete dossier arrives.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Benefits start only on the date the complete dossier arrives in the two cases the article lists: 1° the periods of article 92, § 2, or article 93 are not respected; 2° the director does not recognise a temporary or permanent impossibility to complete the dossier.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"An incomplete dossier filed in time also gives rights from the application date if the director recognises a permanent impossibility to complete it.","evidenceIds":["e1","e5"]},{"text":"By derogation (third paragraph), where an incomplete dossier arrived outside the article 92, § 2 period, the right starts on the date that incomplete dossier arrived when the complete dossier arrives within the article 93 period or the director recognises a permanent impossibility to complete it.","evidenceIds":["e6","e5"]}],"limitations":["Archived consolidated Justel text of the ministerial decree of 26 November 1991 (text updated to 23-10-2026); the passage has no recorded versionId. Verify the current consolidated version, later amendments and transitional rules (including those of the Law of 18 July 2025 in force 1 March 2026) and the authentic Belgian Official Gazette publication before relying on it.","Shows why timely employer documents matter to workers, but the passage imposes no employer obligation; employer documentation duties sit in the royal decree and RVA/ONEM instructions, not verified here.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or deadlines.","Second-reader check 2026-12-08: the condition read the article's two listed cases (periods not respected; no recognition of impossibility) as cumulative ('combined with'); the text lists them as 1° and 2° without saying they must both be met, in the same form as the first paragraph's two alternative cases, so the condition now restates the list. Whether the two are alternative or cumulative is not said in the text and stays open. The third paragraph's derogation (incomplete dossier that arrived late) was missing and is added with evidence e6."]}
```

## lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0

- inputSha256: `8478ec386220f7ac5ed6ef54b609b625b37e70d1d919de47d2e44f8230efb932`
- dependencyDigests: `{}`
- passages: unemployment-ministerial-decree-1991/p-a71f82bd3849de776a360dda (context), unemployment-ministerial-decree-1991/p-b98241ff51f7bb12884055a5 (cited), unemployment-ministerial-decree-1991/p-ad94885eadd790de933548ef (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0","kind":"obligation","title":"Unemployed worker must complete, sign and submit the control card to the payment institution at month end","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-b98241ff51f7bb12884055a5","quote":"De werkloze moet ten laatste de eerste effectieve werkloosheidsdag van de maand op zijn controlekaart zijn identiteit vermelden en de betreffende maand, behalve indien deze gegevens reeds werden ingevuld door de uitbetalingsinstelling of de werkgever."},{"id":"e2","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-b98241ff51f7bb12884055a5","quote":"De werkloze moet zijn kaart invullen overeenkomstig de richtlijnen verstrekt door de Rijksdienst, ondertekenen en ten vroegste op het einde van de maand overmaken aan zijn uitbetalingsinstelling."}],"actor":{"text":"The unemployed worker holding a control card (controlekaart).","evidenceIds":["e1"]},"action":{"text":"Must state their identity and the month on the control card, complete it according to RVA/ONEM instructions, sign it and hand it to the payment institution.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Identity and month need not be entered if already filled in by the payment institution or the employer.","evidenceIds":["e1"]}],"timing":[{"text":"Identity and month at the latest on the first effective day of unemployment of the month.","evidenceIds":["e1"]},{"text":"The card is handed to the payment institution at the earliest at the end of the month.","evidenceIds":["e2"]}],"limitations":["Archived consolidated Justel text of the ministerial decree of 26 November 1991 (text updated to 23-10-2026); the passage has no recorded versionId. Verify the current consolidated version, later amendments and transitional rules (including those of the Law of 18 July 2025 in force 1 March 2026) and the authentic Belgian Official Gazette publication before relying on it.","The passage does not say whether this card is the C3.2A of temporarily unemployed blue-collar workers or the card of fully unemployed persons; chapter IX implements article 71 of the royal decree, which was not verified, nor electronic control cards.","Worker-side obligation. Flie may at most remind or export internal data; it must not complete or sign control cards for workers.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or deadlines."]}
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

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### unemployment-ministerial-decree-1991 p-114333a0e050918ec60f96d0 (context by lk-830a6449-8678-4c52-84fc-25b64953de63)

```text
Art. 94. De directeur in wiens ambtsgebied de werknemer laatst zijn gewone verblijfplaats had, neemt alle beslissingen over het recht op uitkeringen ten aanzien van de werknemer die geen gekende (hoofdverblijfplaats) in Belgi� meer heeft. <MB 2003-02-06/38, art. 5, 062; Inwerkingtreding : 01-04-2003>
De directeur bevoegd voor het ambtsgebied waarin respectievelijk Moeskroen, Turnhout, Verviers of Aarlen gelegen is, neemt alle beslissingen over het recht op uitkeringen ten aanzien van de werknemer die werkzaam is in Belgi�, tijdelijk werkloos wordt gesteld en zijn (hoofdverblijfplaats) heeft, respectievelijk in Frankrijk, Nederland, de Duitse Bondsrepubliek of het Groothertogdom Luxemburg. <MB 2003-02-06/38, art. 5, 062; Inwerkingtreding : 01-04-2003>
(De directeur in wiens ambtsgebied de haven is gelegen, neemt alle beslissingen over het recht op uitkeringen ten aanzien van de werknemers bedoeld in artikel 28, � 3, 1� van het koninklijk besluit.) <MB 1994-12-23/43, art. 3, 025; Inwerkingtreding : 14-11-1994>.
(De directeur in wiens ambtsgebied Gent gelegen is, neemt alle beslissingen over het recht op uitkeringen ten aanzien van de werknemers bedoeld in artikel 28, � 3, 3� van het koninklijk besluit.) <MB 1997-12-22/54, art. 3, 040; Inwerkingtreding : 01-01-1998>
(De directeur in wiens ambtsgebied Brugge gelegen is, neemt alle beslissingen over het recht op uitkeringen ten aanzien van de werknemers bedoeld artikel 28, � 3, 4� van het koninklijk besluit.) <MB 2004-07-05/31, art. 1, 066; Inwerkingtreding : 01-09-2004>
```

### unemployment-ministerial-decree-1991 p-0ac04d47e12198612b14d4dc (cited by lk-830a6449-8678-4c52-84fc-25b64953de63)

```text
Art. 95. Het recht op uitkeringen wordt toegekend vanaf de datum van de uitkeringsaanvraag wanneer :
1� het volledig dossier toekomt op het werkloosheidsbureau binnen de termijnen bepaald in artikel 92, � 2, of artikel 93;
2� het onvolledig dossier toekomt op het werkloosheidsbureau binnen de termijnen bepaald in artikel 92, � 2, en artikel 93 en de directeur erkent dat het blijvend onmogelijk is het te vervolledigen.
Het recht op uitkeringen wordt toegekend vanaf de datum waarop het volledig dossier toekomt op het werkloosheidsbureau wanneer :
1� de termijnen bepaald in artikel 92, � 2, of artikel 93 niet worden nageleefd;
2� de directeur niet erkent dat het tijdelijk of blijvend onmogelijk is het dossier te vervolledigen.
In afwijking van het tweede lid wordt het recht op uitkeringen toegekend vanaf de datum waarop het onvolledig dossier toegekomen is op het werkloosheidsbureau buiten de termijn bedoeld in artikel 92, � 2, wanneer :
1� het volledig dossier toekomt op het werkloosheidsbureau binnen de termijn bepaald in artikel 93;
2� de directeur erkent dat het blijvend onmogelijk is het dossier te vervolledigen.
De uitkeringskaart draagt als geldigheidsdatum de datum vanaf dewelke het recht op uitkeringen wordt toegekend.
```

### unemployment-ministerial-decree-1991 p-1673668ef490b1c9506693d0 (context by lk-830a6449-8678-4c52-84fc-25b64953de63)

```text
Art. 96. � 1. De wijzigende gebeurtenis die zicht heeft voorgedaan gedurende de werkloosheid en die niet tot gevolg heeft dat de werkloze het recht op uitkeringen verliest of recht heeft op een bedrag dat lager is dan datgene waarop hij voorheen aanspraak kon maken, heeft invloed op de uitkering vanaf de dag waarop deze gebeurtenis zich heeft voorgedaan wanneer :
1� het volledig dossier toekomt op het werkloosheidsbureau binnen de termijnen bepaald in artikel 92, � 3, of artikel 93;
2� het onvolledig dossier toekomt op het werkloosheidsbureau binnen de termijnen bepaald in artikel 92, � 3, of artikel 93 en de directeur erkent dat het blijvend onmogelijk is het dossier te vervolledigen.
De wijzigende gebeurtenis heeft invloed op de uitkering vanaf de dag waarop het volledig dossier toekomt op het werkloosheidsbureau wanneer :
1� de termijnen bepaald in artikel 92, � 3, e artikel 93 niet worden nageleefd;
2� de directeur niet erkent dat het tijdelijk of blijvend onmogelijk is het dossier te vervolledigen.
In afwijking van het tweede lid heeft deze wijzigende gebeurtenis invloed op de uitkering vanaf de dag waarop het onvolledig dossier toegekomen is op het werkloosheidsbureau buiten de termijn bedoeld in artikel 92, � 3, wanneer :
1� het volledig dossier toekomt op het werkloosheidsbureau binnen de termijn bepaald in artikel 93;
2� de directeur erkent dat het blijvend onmogelijk is het dossier te vervolledigen.
De uitkeringskaart draagt als geldigheidsdatum de datum vanaf dewelke de wijzigende gebeurtenis invloed heeft op de uitkering.
� 2. De wijzigende gebeurtenis die zich heeft voorgedaan gedurende de werkloosheid en die tot gevolg heeft dat de werkloze het recht op uitkeringen verliest of recht heeft op een bedrag dat lager is dan datgene waarop hij voorheen aanspraak kon maken heeft invloed op de uitkering vanaf de dag waarop deze gebeurtenis zich heeft voorgedaan.
De uitkeringskaart draagt als geldigheidsdatum de datum vanaf dewelke de wijzigende gebeurtenis invloed heeft op de uitkering.
Nochtans, wanneer de uitbetalingsinstelling aan het werkloosheidsbureau meedeelt dat zij betalingen heeft verricht voor de periode gelegen tussen de dag waarop de gebeurtenis plaatsvond en de dag waarop zij ervan in kennis werd gesteld, draagt de uitkeringskaart ten aanzien van de uitbetalingsinstelling als geldigheidsdatum de eerste van de maand waarin de uitbetalingsinstelling in kennis werd gesteld van de gebeurtenis.
HOOFDSTUK XVIIbis. - (Bepalingen ter uitvoering van artikel 164 van het koninklijk besluit, betreffende de verificatie van de uitgaven). <MB 1999-01-27/31, art. 1; Inwerkingtreding : 01-01-1999>
```

### unemployment-ministerial-decree-1991 p-a71f82bd3849de776a360dda (context by lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0)

```text
Art. 40. <MB 2006-03-05/37, art. , 074; Inwerkingtreding : 15-12-2005> De inhoud en het model van de controlekaart worden door het beheerscomit� vastgesteld.
```

### unemployment-ministerial-decree-1991 p-b98241ff51f7bb12884055a5 (cited by lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0)

```text
Art. 41. <MB 2006-03-05/37, art. 5, � 3, 074; Inwerkingtreding : 15-12-2005> De werkloze moet ten laatste de eerste effectieve werkloosheidsdag van de maand op zijn controlekaart zijn identiteit vermelden en de betreffende maand, behalve indien deze gegevens reeds werden ingevuld door de uitbetalingsinstelling of de werkgever.
De werkloze moet zijn kaart invullen overeenkomstig de richtlijnen verstrekt door de Rijksdienst, ondertekenen en ten vroegste op het einde van de maand overmaken aan zijn uitbetalingsinstelling.
```

### unemployment-ministerial-decree-1991 p-ad94885eadd790de933548ef (context by lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0)

```text
Art. 42. (Opgeheven) <MB 2006-03-05/37, art. 5, � 4, 074; Inwerkingtreding : 15-12-2005>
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

